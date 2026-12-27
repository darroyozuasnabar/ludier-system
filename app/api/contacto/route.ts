import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactRateLimit } from '@/lib/rate-limit';
import { validateBody } from '@/lib/validate';
import { contactoSchema } from '@/lib/validations';
import { prisma } from '@/lib/prisma';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limiting
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anonymous';
    const { success, limit, reset, remaining } = await contactRateLimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { 
          error: 'Has enviado demasiados mensajes. Por favor, espera una hora antes de intentar nuevamente.',
          retryAfter: Math.ceil((reset - Date.now()) / 1000 / 60),
        },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
            'X-RateLimit-Reset': new Date(reset).toISOString(),
            'Retry-After': Math.ceil((reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    // 2. Validación con Zod
    const validated = await validateBody(req, contactoSchema);
    if (validated instanceof NextResponse) return validated;

    const { nombre, telefono, asunto, mensaje } = validated;
    const email = validated.email ?? "";
    // FIX TRACKING F5: defaults compatibles con el tipo de entrada de Zod y clientes antiguos.
    const leadId = validated.leadId ?? crypto.randomUUID();
    const source = validated.source ?? { landingPath: "/contacto", currentPath: "/contacto", ctaSource: "" };
    // FIX TRACKING F5: escapar la procedencia antes de insertarla en el correo HTML.
    const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[char]!));

    // 3. Sanitizar (capa extra de seguridad)
    const sanitizedNombre = nombre.replace(/[<>]/g, '');
    const sanitizedAsunto = asunto.replace(/[<>]/g, '');
    const sanitizedMensaje = mensaje.replace(/[<>]/g, '');

    // FIX TRACKING F5: persistir antes del correo; un fallo de BD no bloquea el envío.
    let leadPersisted = false;
    try {
      await prisma.lead.create({
        data: {
          id: leadId,
          nombre,
          email,
          telefono: telefono ?? "",
          empresa: validated.empresa || null,
          mensaje,
          landingPath: source.landingPath,
          currentPath: source.currentPath,
          ctaSource: source.ctaSource || null,
        },
      });
      leadPersisted = true;
    } catch (error) {
      // No volcar consultas ni datos personales del cliente en los logs.
      const code = error && typeof error === "object" && "code" in error
        ? String(error.code) : "UNKNOWN";
      console.error("No se pudo guardar Lead; se continúa con el correo.", { leadId, code });
    }

    // 4. Correo al cliente
    // FIX MOBILE F1: el acuse es secundario; su fallo no debe impedir captar el lead.
    try {
    if (email) {
    const clientEmail = await resend.emails.send({
      from: 'LUDIER <contacto@grupoludier.com>',
      to: email,
      subject: `Hemos recibido tu mensaje - ${sanitizedAsunto}`,
      html: `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #F7F7F4; border-radius: 8px;">
          <div style="background: #14161A; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: #FF5A1F; font-family: 'Oswald', sans-serif; font-size: 28px; margin: 0;">LUDIER</h1>
            <p style="color: #8A8F96; margin: 0; font-size: 14px;">Construcciones Generales</p>
          </div>
          <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #E3E1D8; border-top: none;">
            <h2 style="color: #1E2126; font-size: 20px; margin-top: 0;">¡Hola ${sanitizedNombre}!</h2>
            <!-- FIX TRACKING F5: referencia visible también en el acuse. -->
            <p>Ref: ${leadId}</p>
            <p style="color: #565C63; font-size: 16px; line-height: 1.6;">
              Hemos recibido tu mensaje con el asunto: <strong>"${sanitizedAsunto}"</strong>.
            </p>
            <p style="color: #565C63; font-size: 16px; line-height: 1.6;">
              Tu mensaje ha sido enviado a nuestro equipo y te responderemos en menos de 24 horas.
            </p>
            <div style="background: #F7F7F4; padding: 16px; border-radius: 4px; margin: 20px 0; border-left: 4px solid #FF5A1F;">
              <p style="margin: 0; color: #565C63; font-size: 15px; font-style: italic;">
                "${sanitizedMensaje}"
              </p>
            </div>
            <p style="color: #565C63; font-size: 14px; line-height: 1.6;">
              Si tienes alguna urgencia, no dudes en llamarnos al <strong>+51 930 747 399</strong> o escribirnos por WhatsApp.
            </p>
            <hr style="border: none; border-top: 1px solid #E3E1D8; margin: 24px 0;" />
            <p style="color: #8B8F86; font-size: 12px; text-align: center; margin: 0;">
              Este es un correo automático de confirmación. Por favor, no respondas a este mensaje.
            </p>
          </div>
        </div>
      `,
    });

    if (clientEmail.error) console.error(clientEmail.error.message);
    }
    } catch (error) {
      console.error(error instanceof Error ? error.message : 'Error al enviar el acuse');
    }

    // 5. Correo a la empresa
    const empresaEmail = await resend.emails.send({
      from: 'LUDIER <contacto@grupoludier.com>',
      to: 'ernestoarroyo1969@hotmail.com',
      subject: `Nuevo mensaje de contacto - ${sanitizedAsunto}`,
      html: `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: #F7F7F4; border-radius: 8px;">
          <div style="background: #14161A; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: #FF5A1F; font-family: 'Oswald', sans-serif; font-size: 28px; margin: 0;">Nuevo mensaje de contacto</h1>
          </div>
          <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #E3E1D8; border-top: none;">
            <p style="color: #565C63; font-size: 16px;">
              Has recibido un nuevo mensaje desde el formulario de contacto de LUDIER.
            </p>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <!-- FIX TRACKING F5: referencia y procedencia sin alterar los campos comerciales. -->
              <tr><td style="padding: 8px 0; font-weight: bold;">Ref:</td><td>${leadId}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Landing:</td><td>${escapeHtml(source.landingPath)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">Formulario:</td><td>${escapeHtml(source.currentPath)}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold;">CTA:</td><td>${escapeHtml(source.ctaSource || "directo")}</td></tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1E2126; width: 100px;">Nombre:</td>
                <td style="padding: 8px 0; color: #565C63;">${sanitizedNombre}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1E2126;">Email:</td>
                <td style="padding: 8px 0; color: #565C63;">${email ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` : "No dejó correo"}</td>
              </tr>
              ${telefono ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #1E2126;">Teléfono:</td><td style="padding: 8px 0; color: #565C63;">${escapeHtml(telefono)}</td></tr>` : ''}
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1E2126;">Asunto:</td>
                <td style="padding: 8px 0; color: #565C63;">${sanitizedAsunto}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1E2126; vertical-align: top;">Mensaje:</td>
                <td style="padding: 8px 0; color: #565C63;">${sanitizedMensaje}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #1E2126;">IP:</td>
                <td style="padding: 8px 0; color: #565C63; font-family: monospace; font-size: 12px;">${ip}</td>
              </tr>
            </table>
            <hr style="border: none; border-top: 1px solid #E3E1D8; margin: 24px 0;" />
            <p style="color: #8B8F86; font-size: 12px; text-align: center; margin: 0;">
              Este correo fue enviado automáticamente desde el formulario de contacto de ludier.com.
            </p>
          </div>
        </div>
      `,
    });

    // FIX MOBILE F1: solo confirmar cuando el proveedor acepta el lead comercial.
    if (empresaEmail.error) {
      console.error(empresaEmail.error.message);
      return NextResponse.json(
        { error: 'No pudimos enviar tu consulta. Inténtalo nuevamente.', leadId },
        { status: 502 }
      );
    }

    // FIX TRACKING F5: distinguir persistencia real de correo aceptado por el proveedor.
    console.info("lead_received", { leadId, source, persistence: leadPersisted ? "saved" : "failed" });
    return NextResponse.json(
      { success: true, leadId },
      { status: 200 }
    );
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Error en contacto');
    return NextResponse.json(
      { error: 'Error al enviar el mensaje. Inténtalo nuevamente.' },
      { status: 500 }
    );
  }
}
