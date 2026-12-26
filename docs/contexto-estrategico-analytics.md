# Ludier System · Contexto para analizar GA4 y Search Console

## Qué hace Ludier y qué buscamos medir

Construcciones Generales Ludier E.I.R.L. fabrica e instala soluciones metálicas para obras. El sitio público, **grupoludier.com**, presenta servicios y proyectos con foco en Lima, Perú. Atiende consultas de constructoras, inmobiliarias, empresas y otros clientes con proyectos residenciales, comerciales o industriales.

El sitio capta solicitudes para cotizar trabajos a medida. El valor comercial se confirma en etapas posteriores, cuando el equipo recibe y califica la consulta, arma una propuesta y, si se aprueba, la convierte en una obra. Para tomar decisiones de marketing, conviene medir cuántas consultas pertinentes genera cada servicio, cuántas llegan a cotización y qué obras generan facturación, cobros y margen cuando esos datos estén disponibles.

## Cómo funciona el sistema

| Área | Qué hace | Para qué sirve al analizar |
| --- | --- | --- |
| **Web pública** | La portada presenta a Ludier. Los servicios explican qué se fabrica e instala. Las fichas especializadas atienden necesidades concretas. Los proyectos muestran trabajos realizados. El blog y las preguntas frecuentes resuelven dudas. El visitante puede usar el formulario de contacto o abrir WhatsApp. | La página de entrada revela qué atrajo al visitante. La página donde interactúa y la ubicación del botón ayudan a entender qué contenido contribuyó a la consulta. |
| **CRM** | Tiene pantallas para clientes, contactos y cotizaciones. Las propuestas incluyen partidas, cantidades, precios, moneda, impuestos y vigencia. Hay estados y seguimiento. Una cotización aprobada se puede convertir en una obra activa vinculada a la propuesta. | Permite distinguir a la persona o empresa interesada, la propuesta comercial y la obra. Una misma empresa puede tener varias consultas o propuestas. |
| **ERP** | Gestiona obras, contratos, valorizaciones, costos, compras, inventario, personal, producción, calidad, documentos, fotos, alertas y reportes. La producción registra órdenes ligadas a obras, con etapas de fabricación e instalación. Existe una integración de facturación electrónica con Nubefact desde valorizaciones. | Permite analizar el monto contratado, lo facturado, lo cobrado, los costos y la capacidad para atender demanda. Cada monto debe conservar su definición, fecha, moneda y tratamiento del IGV. |
| **Portal del cliente** | Un usuario con rol de cliente consulta la obra que tiene asociada, sus fotos, hitos, valorizaciones y órdenes. El progreso financiero se calcula sobre lo cobrado y el monto de contratos, con el monto de la obra como alternativa. El avance de producción se estima a partir del estado de las órdenes. | El uso del portal corresponde al seguimiento de obras existentes. Sus visitas deben distinguirse de la captación pública. |

El sistema usa Next.js, TypeScript, NextAuth y PostgreSQL en Supabase, con Prisma y el cliente de Supabase para acceder a datos. Los permisos dependen del rol. El CRM web está orientado a fundador y administradores. El ERP también tiene vistas para ingenieros de campo. Las rutas privadas principales son `/crm/`, `/erp/`, `/cliente/` y `/login`.

## Qué páginas comparar

| Grupo | Rutas y ejemplos | Intención que conviene comprobar |
| --- | --- | --- |
| Marca y contacto | `/`, `/nosotros`, `/contacto` | Búsquedas de Ludier, validación de la empresa y contacto. |
| Catálogo y categorías | `/servicios`, `/servicios/estructuras-metalicas`, `barandas-pasamanos`, `escaleras-metalicas`, `puertas-portones`, `cercos-cerramientos`, `fabricacion-medida` | Exploración de soluciones y búsqueda de proveedor. |
| Fichas comerciales | Bajo `/servicios/`: `empresas-estructuras-metalicas`, `estructuras-metalicas-para-techos`, `barandas-acero-inoxidable`, `chutes-metalicos-para-construccion`, `cercos-perimetrales-para-obras` | Necesidad específica, licitación o solicitud de presupuesto. Comparar cada ficha con su categoría y con las consultas que realmente la activan. |
| Obras publicadas | `/proyectos/` y fichas como `qantua`, `hilton`, `catalina-tower` y `eucaliptos-248` | Evidencia de experiencia. Una ficha también puede atraer búsquedas por el nombre del edificio y debe evaluarse según esa intención. |
| Contenido informativo | `/blog/` y guías sobre chutes, barandas, escaleras, portones, cercos, seguridad y fabricación. También `/faq`. | Investigación técnica, precios o modelos. Revisar si el contenido conduce a servicios, proyectos y consultas pertinentes. |

Trata esos grupos como punto de partida y valida la intención con las consultas de Search Console. Para el análisis orgánico usa el sitemap y la URL canónica observada en Search Console. Separa, por ejemplo, la guía de chutes, la ficha comercial de chutes y un caso real de instalación. Cumplen funciones distintas aunque compartan palabras clave.

## Qué mide hoy el sitio

| Evento de GA4 | Cuándo se dispara en el código | Qué permite afirmar |
| --- | --- | --- |
| `form_submit` | El formulario de contacto pasa la validación del navegador y está por hacer la petición. | Hubo un intento de envío instrumentado. |
| `generate_lead` | El navegador recibe la respuesta de éxito del endpoint. El éxito requiere que Resend acepte el correo comercial. | El formulario recibió confirmación. La aceptación del correo, su entrega, el guardado en base y la calificación son comprobaciones distintas. El evento lleva `value: 0` en PEN. |
| `form_error` | Falla la petición o la respuesta del formulario. | Hubo un fallo registrado. `errorType` ayuda a distinguir red, respuesta inválida o código HTTP. |
| `whatsapp_click` | Se pulsa un enlace instrumentado. Algunos enlaces directos, como los de portada y pie, quedan fuera de este evento personalizado. | Hubo intención de contacto. La recepción del mensaje se comprueba en WhatsApp o en el registro comercial. |
| `cta_cotizar_click` y `foto_view` | Se pulsa «cotizar» en una galería de servicio o se visualiza una foto en una galería instrumentada. | Hubo interacción con contenido. Son señales para analizar navegación y consideración. |

- **Formulario.** Un `leadId` identifica el envío y aparece en el evento y en el correo. El endpoint intenta guardar el registro en `Lead` antes de enviar el correo. Si falla el guardado, continúa. Por eso puede haber confirmaciones en GA4 sin fila en la base, o filas sin confirmación si falla posteriormente el correo. GA4 también puede omitir eventos cuando la etiqueta está bloqueada o aún no está lista. Si existe medición automática de formularios, comprueba si añade otro `form_submit`.
- **Procedencia.** En los eventos del formulario, `source` es la primera ruta pública guardada en la pestaña, `currentPath` es la ruta donde ocurre el envío y `ctaSource` se toma de `?from=` cuando el enlace lo aporta. La primera coincide con la landing de GA4 en algunos casos y tiene su propia duración. Para comparar canales usa la fuente y el medio **de la sesión** de GA4. Un `ctaSource` vacío significa que falta esa referencia.
- **WhatsApp.** Los enlaces instrumentados pueden añadir una etiqueta como `[ref:floating]` al texto. La referencia identifica la ubicación del botón y puede perderse al editar el mensaje. Un usuario puede pulsar varias veces, usar el formulario también o iniciar una conversación desde fuera de la web.
- **Continuidad comercial.** El esquema contempla asociar un `Lead` a una cotización y la conversión de cotización a obra está implementada. El repositorio no muestra una asociación automática del formulario a la cotización, captura automática de conversaciones de WhatsApp ni envío de etapas comerciales a GA4. Revisa la cobertura real del registro comercial antes de estimar ventas por canal, servicio o página.

El diagnóstico se basa en el código del repositorio. Queda por validar qué versión está desplegada, qué eventos llegan a la propiedad, cuáles están marcados como eventos clave, qué dimensiones personalizadas están disponibles y cuántos leads se enlazan con cotizaciones.

## Datos para compartir con ChatGPT

| Fuente | Exportación sugerida |
| --- | --- |
| **Search Console** | Rendimiento de búsqueda web con fecha, página canónica, consulta, clics, impresiones, CTR, posición media, país y dispositivo según disponibilidad. Si las tablas se exportan por separado, identifícalas como tales. Para un problema de cobertura, añade indexación, sitemaps o inspección de las URLs afectadas. |
| **GA4** | Página de destino, fuente/medio de la sesión, dispositivo, país, sesiones y sesiones con interacción. Añade un desglose de los eventos anteriores por fecha, landing o página del evento y, si existen en el informe, `location`, `ctaSource` y `errorType`. Distingue recuento de eventos y sesiones con al menos un evento. |
| **CRM / WhatsApp** | Si existe el registro, comparte fecha, identificadores internos anonimizados, canal de entrada, primera página o referencia, servicio solicitado, tipo de cliente, estado de calificación, motivo de descarte, fecha de cotización y de aprobación. Conserva los casos de origen desconocido. |
| **ERP y costos de captación** | Por obra y servicio, cuando corresponda, monto contratado, facturación, cobros, costos y moneda. Añade inversión en pauta, SEO o contenido si quieres estimar costo por lead o retorno. Comparte fechas de cambios web, campañas y periodos atípicos para interpretar variaciones. |

Para una primera lectura, usa los últimos **28 días completos frente a los 28 previos** y revisa unos 90 días si hay poco volumen o ciclos de venta largos. Alinea las fechas y declara la zona horaria de cada fuente. En Search Console usa búsqueda web y revisa Perú y dispositivo cuando haya volumen. Para comparar ese tráfico con GA4, usa `google / organic` con el mismo alcance geográfico. Excluye del análisis de captación las rutas privadas y el tráfico interno identificable. Evita compartir nombres, correos, teléfonos o contenido de mensajes.

Cruza **Search Console y GA4 por página y periodo**, alineando URL canónica, host, variantes y parámetros cuando corresponda. Conserva el desglose por consulta dentro de Search Console. Clics orgánicos y sesiones son métricas de sistemas distintos, y los datos agregados no permiten asignar un lead a una consulta individual. Enlaza CRM y ERP por identificadores comprobados, o compara agregados e indica el porcentaje con origen conocido. Para evitar duplicar sesiones, agrega primero cada tabla al nivel del cruce. [Ayuda de Search Console sobre clics y URL canónica](https://support.google.com/webmasters/answer/7042828) · [Informe de páginas de destino en GA4](https://support.google.com/analytics/answer/12931766)

## Indicadores para decidir

- **Visibilidad orgánica.** Usa clics, impresiones y CTR por página y consulta. Separa búsquedas de marca, proveedor, producto, precio e investigación según el texto observado. Compara el CTR con consultas de posición, dispositivo e intención similares.
- **Contacto digital.** Calcula sesiones con formulario confirmado / sesiones públicas y sesiones con clic en WhatsApp / sesiones públicas, por separado. Si el archivo solo tiene recuento de eventos, informa eventos por cada 100 sesiones y conserva el nombre de esa unidad.
- **Calidad comercial.** Calcula consultas calificadas / consultas únicas recibidas y consultas cotizadas / consultas calificadas. Define con el equipo qué cuenta como calificada, por ejemplo, servicio compatible, ubicación atendida y alcance suficiente para avanzar. Deduplica según el registro comercial.
- **Resultado de propuestas.** Mide cotizaciones aprobadas o convertidas / cotizaciones emitidas de una misma cohorte, deduplicando las que pasan por ambos estados. Expón cuántas siguen abiertas para interpretar periodos recientes. Si se analiza el paso a obra, usa las cotizaciones convertidas y verifica el vínculo con el proyecto.
- **Valor económico.** Mantén por separado presupuesto, monto contratado, facturación, cobros y margen. Calcula retorno por canal solo si hay costos, resultados y atribución suficiente. Mide también la cobertura de atribución, por ejemplo, porcentaje de consultas únicas con canal conocido.

## Cómo transformar un hallazgo en una acción

| Señal | Comprobación y decisión |
| --- | --- |
| Muchas impresiones y pocos clics en una ficha comercial | Confirma intención, posición, dispositivo, URL canónica y qué resultado muestra Google. Prueba un título o una descripción más específicos si la ficha corresponde a esa necesidad. Mide la variación de CTR y clics en el segmento comparable. |
| Una guía atrae visitas y pocas personas llegan al servicio | Revisa la ruta hacia la ficha y los enlaces. Prueba un CTA contextual y un caso de obra pertinente. Mide el paso hacia la ficha y las consultas confirmadas o calificadas cuando se puedan atribuir. |
| Una landing recibe tráfico pertinente y hay muchos errores de formulario | Segmenta por dispositivo y `errorType`. Comprueba el formulario, el guardado y el correo antes de invertir para atraer más tráfico a esa página. |
| Muchos clics a WhatsApp y pocas conversaciones registradas | Comprueba la cobertura del evento y el uso de referencias en el equipo. Revisa el mensaje inicial, la respuesta comercial y la calidad de las consultas recibidas. |
| Un servicio trae consultas y genera obras rentables | Confirma volumen, margen, capacidad operativa y calidad de atribución. Prioriza la mejora de su ficha, proyectos relacionados o inversión de captación si hay capacidad para atender ese servicio. |

## Prompt para usar con los archivos

> Usa este documento como contexto de Ludier y analiza las exportaciones adjuntas de GA4, Search Console y, cuando estén disponibles, CRM y ERP. Indica periodo, alcance, unidad de análisis y cobertura de cada fuente. Compara por familia de servicio, página, intención de búsqueda, canal y dispositivo donde haya suficiente volumen. Señala qué observaste, qué hipótesis requieren validación y qué datos faltan. Distingue clics a WhatsApp, formularios confirmados, consultas recibidas, consultas calificadas, cotizaciones, obras, facturación y cobros. Prioriza hasta cinco acciones según su impacto comercial esperado, evidencia y esfuerzo. Para cada acción indica la URL o proceso, el cambio concreto, el responsable sugerido, la métrica y la fecha de revisión. Si falta evidencia para atribuir ventas o margen, prioriza cómo medirlos.

## Referencias del repositorio

- Catálogo y visibilidad orgánica · [servicios SEO](../lib/servicios-seo.ts), [proyectos](../lib/proyectos-data.ts), [blog](../lib/blog-posts.ts), [sitemap](../app/sitemap.ts) y [robots](../app/robots.ts).
- Flujo comercial y clientes · [modelo de datos](../prisma/schema.prisma), [CRM](../app/crm), [ERP](../app/erp) y [API del portal](../app/api/cliente/dashboard/route.ts).
- Medición · [formulario](../components/public/Contacto.tsx), [procesamiento de consultas](../app/api/contacto/route.ts), [envío de eventos](../lib/analytics.ts) y [enlaces de WhatsApp](../components/public/WhatsAppLink.tsx).
