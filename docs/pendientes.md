# Pendientes

## Fase 1 (publicada, en prueba)
- [x] App PWA con cuestionario, perfil Baumann, fotos, simulación, rutina y asistente a los 2 días.
- [x] Funciona sin conexión y permite borrar todos los datos.
- [x] Las 7 pruebas del motor pasan.
- [x] Caty probó y aprobó (27/11/2026).

## Fase 2 (terminada y probada)
- [x] Supabase «glow» (organización «Glow by Caty», plan gratuito, Frankfurt), acceso anónimo activado.
- [x] Decisión de Caty: sin login por email en el piloto. El acceso queda en el móvil; si cambia de móvil, Caty lo pasa (ver `docs/fase2.md`).
- [x] Tablas `suscripciones` y `eventos_stripe` con RLS (`supabase/migrations/001_suscripciones.sql`).
- [x] Función `stripe-webhook` desplegada, sin JWT, con verificación de firma (pruebas en `tests/webhook.test.mjs`).
- [x] Stripe: destino de webhook «Glow app (Supabase)» con 3 eventos, redirección tras el pago en los dos enlaces, portal de clientes activado.
- [x] App: pagos reales, bloqueo de rutina y mensajes, portal, «Ya pagué», código para cambiar de móvil.
- [x] Caty pegó el secreto de firma del webhook en Supabase (`STRIPE_WEBHOOK_SECRET`).
- [x] Compra real de Caty (27/11): alta registrada y rutina desbloqueada; reembolsada y cancelada, y la baja llegó al servidor.
- [ ] Más adelante: captcha para el acceso anónimo si hay abuso.

## Prueba con 10 amigas (27/11 a 4/12)
- [x] Enlace de invitación: 7 días de Glow Esencial, 10 usos, canjeable hasta el 4/12.
- [x] Formulario de opinión en la app (tabla `opiniones`).
- [ ] Leer las opiniones y decidir mejoras con Caty.

## Fase 3 (publicada, pendiente de prueba con Caty)
- [x] Chat con Caty con límite de 10 al mes y perfil compartido con consentimiento.
- [x] Avisos push: asistente a los 2 días, respuesta de Caty y mensaje nuevo para Caty.
- [x] Panel `admin.html`: mensajes, uso, opiniones, invitaciones, suscripciones y pasar acceso.
- [x] Contador anónimo de uso (`eventos_uso`).
- [ ] Caty entra en su panel por primera vez (queda como administradora).
- [ ] Caty activa los avisos en su móvil y prueba una conversación.

## Hombres y mujeres (27/11, a partir de las opiniones de las testers)
- [x] Primera pregunta «¿eres mujer u hombre?» (con «Prefiero no decirlo»).
- [x] Hombres: sin etapa hormonal ni terapia hormonal o anticonceptivos; el motor ignora la etapa hormonal.
- [x] Textos neutros («¿Cuántos pasos quieres hacer cada día?», «Te damos la bienvenida»).
- [x] Preguntas de afeitado para hombres, aprobadas por Caty (27/11): «¿Cómo te afeitas?» y «Después de afeitarte, ¿qué te pasa?».
- [x] Rutina: consejo de afeitado (PMID 34254359), paso «Después del afeitado» con sérum de barrera, exfoliante glicólico para pelos enquistados (PMID 8261811; Caty eligió glicólico) y alertas de dermatólogo (PMID 36840647) y de melanoma en hombres de 40+ (PMID 32346751).
- [x] Catálogo: categoría «Ácido glicólico» con The Ordinary Glycolic 7 %, COSRX AHA 7 y Pixi Glow Tonic (lleva perfume), elegidos por Caty.
- [x] Pixi quitado (27/11, a petición de Caty). The Ordinary Glycolic 7 % ya va con su ASIN (B071914GGL).
- [x] La portada mantiene el libro de Caty: es su autoridad (decisión de Caty).

## Catálogo ampliado (27/11, a petición de Caty)
- [x] Limpiadores: Anua Quercetinol (gel), La Roche-Posay Toleriane Crema Limpiadora (suave), heimish All Clean Balm (lleva perfume) y Anua Cleansing Oil Mild (primera limpieza).
- [x] Ceramidas y ectoína: The Ordinary Soothing & Barrier Support y Elizabeth Arden Advanced Ceramide Capsules.
- [x] Hidratantes con ceramidas: Aestura Atobarrier 365, Illiyoon Ceramide Ato y Dr.Jart+ Ceramidin. Ligera: The Ordinary Rice Lipids + Ectoin.
- [x] Protectores: ISDIN Fusion Water Magic, SKIN1004 Hyalu-Cica, Round Lab Birch; con color: ISDIN Fusion Water Magic Color Medium.
- [x] Azelaico coreano: Anua Azelaic Acid 10 y Nineless A-Control 10 %.
- [x] Tranexámico (paso despigmentante): Paula's Choice Discoloration Repair, Anua Niacinamide 10 + TXA 4, Cos De BAHA TT 10.
- [x] Contorno: ISDIN K-Ox Eyes (ojeras, bolsas) y Elizabeth Arden Ceramide Eye (líneas, bolsas). El motor prioriza el contorno según la preocupación.
- [ ] Caty: revisar si ISDIN Fusion Water Magic lleva perfume (no lo pude confirmar) y si le parece bien la niacinamida al 10 % del sérum de Anua con TXA.
- [ ] Caty: decidir si separar «Ojeras o bolsas» en dos opciones y si mostrar el contorno también a quien solo marca líneas finas.
- [ ] Sin ASIN en Amazon España (van por búsqueda): La Roche-Posay Toleriane Crema Limpiadora. Sin ASIN de EE. UU.: ISDIN Fusion Water Magic y Magic Color.
- [ ] Revisar: La Roche-Posay Mela B3 está marcado con retinoide en el catálogo (se oculta en embarazo y en noches sin retinoide). Confirmar con Caty si es correcto.

## Promoción GLOW20 (28/11, pedida por Caty)
- [x] Cupón en Stripe: 20 % solo el primer mes, solo para Glow Esencial y Glow con Caty, caduca el 5/12/2026 a las 23:59. Código GLOW20 con la misma caducidad.
- [x] «Permitir códigos promocionales» activado en los dos enlaces de pago. Probado sin pagar: 8 € y 12 € el primer mes.
- [x] Aviso en la pantalla de planes y código ya puesto al pagar; desaparece solo el 6/12. Las testers no lo ven.
- [x] Alargado hasta el 12/12/2026 23:59 (1/12, pedido por Caty): cupón nuevo «GLOW20 · 20 % el primer mes (hasta 12 dic)» con el mismo código; el código antiguo quedó archivado sin canjes.
- [ ] Después del 12/12: quitar `PROMO` de index.html (opcional, ya no se muestra).

## Fase 4: legal y lanzamiento (empezada 28/11)
- [x] `legal.html`: aviso legal, privacidad, condiciones y cookies, marcado como borrador. Enlazado en portada, planes y Ajustes.
- [x] Manrope servida desde la app (sin Google Fonts).
- [x] «Borrar todos mis datos» también borra en el servidor (email, mensajes, perfil, avisos). La suscripción se conserva por obligación legal.
- [x] Contactos con consentimiento (pedido por Caty): email y nombre opcional en «Tu piel», hasta qué paso llegó, baja en Ajustes. Panel: pestaña «Contactos» con filtros, copiar emails y CSV. Migración `004_contactos_borrado.sql` aplicada.
- [x] Domicilio en el aviso legal: «Calle Valeria, 28007 Madrid» sin número ni piso, por decisión de Caty (30/11). Que la abogada confirme si basta; alternativa: domiciliación profesional.
- [x] Caty no está colegiada (30/11): el aviso legal no lleva colegio ni número.
- [x] Limpieza automática del contador de uso a los 2 años, aprobada por Caty (30/11): tarea `glow-limpieza-uso` en Supabase.
- [x] 10 invitaciones nuevas de un solo uso (AMIGA-…, 7 días de Glow Esencial, se pueden abrir hasta el 14/12). La de la primera tanda ya está agotada (10 de 10).
- [x] Invitación AMIGA-7THAK7 (3/12): un solo uso, 15 días de Glow Esencial, se puede abrir hasta el 18/12.
- [x] Packs (4/12, aprobados por Caty): 3 meses −15 % (Esencial 25,50 €, Caty 38,25 €) y 6 meses −25 % (Esencial 45 €, Caty 67,50 €). Precios recurrentes en los mismos productos, IVA incluido; 4 enlaces nuevos (Esencial con Managed Payments, Caty sin). GLOW20 vale en el primer pago de cualquier plan hasta el 12/12 (cupón renombrado «GLOW20 · 20 % en el primer pago»). Webhook redesplegado con los 4 enlaces. Selector Mensual/3/6 meses en la app; condiciones legales y tabla de IVA actualizadas.
- [x] Al duplicar enlaces en Stripe se crearon 6 productos «(Copy) Glow…» sin uso: archivados el 4/12 (no se borran).
- [x] 8/12: algunas clientas llegaron a la página de pago sin el descuento GLOW20 aplicado (sesión del 6/12 a 67,50 € en vez de 54 €). Aviso en la pantalla de planes para escribir GLOW20 en «Añadir código» y el código se copia al pulsar «Elegir» (v1.10.1).
- [x] 8/12 (aprobado por Caty): sin pagar se ve gratis el paso 1 de la mañana (limpieza) con sus productos; el resto bloqueado. Opiniones de las primeras testers (5/5) en la pantalla de planes, sin nombres (v1.11).
- [x] 9/12: la rutina de ejemplo ya no enseña ningún paso ni producto a quien no paga; invita a hacer el test (el paso gratis solo sale con el test propio). Botón «Ver un ejemplo» (v1.11.1).
- [ ] Investigar por qué el código precargado no se aplica en algunos móviles (¿navegador de Instagram?).
- [x] Opiniones con perfil básico (sexo, rango de edad, país, tipo de piel, plan, pasos, presupuesto; nombre y email si los dejó), desmarcable. Panel: columna «Quién» y filtros por sexo. Migración `005_opiniones_perfil.sql` aplicada.
- [x] Cuestionario de hombres más corto (30/11, Caty lo dejó a mi criterio): fuera plazo, productos concretos, tipo de cosmética y «¿algo más?». Se mantiene «Tu día a día» (consejos de tabaco y sueño con evidencia). 30 → 26 pantallas como máximo.
- [ ] Revisión de los textos por una abogada. Decisiones a confirmar: desistimiento con devolución íntegra en 14 días, edad mínima 18 años.
- [x] QR definitivo (1/12): `docs/qr/` (imprimir 20×25 cm a 300 ppp, historia de Instagram, QR solo en PNG y SVG). Comprobado que se lee.
- [x] Amazon: web de la app añadida en las cuentas de España y EE. UU. (Caty, 1/12).
- [x] Cuestionario más claro (2/12, por comentarios de una amiga: «unas se quedan colgadas y otras pasan rápido»): aviso «Puedes marcar varias. Luego pulsa Siguiente», «Ninguna» avanza sola, «Tu día a día» dice cuántas faltan y baja sola a la siguiente, las de texto opcional dicen «Saltar», y un doble toque ya no salta la pregunta siguiente. Sin cambios en preguntas ni opciones (Caty: la de enfermedades se queda igual).
- [x] Correcciones de Caty (2/12): las preferencias de cosmética mandan (si solo un producto encaja, se muestra uno); más hidratantes coreanas y de alta gama (Purito, Centellian24 Hydra Calming, Sulwhasoo, Clinique, Elizabeth Arden); contorno de ojos antes de los sérums; paso «Aceite sellante» en pieles maduras (40+ o peri/menopausia, no grasas) con rutina de 6 o más pasos (PubMed 38312314, 29280987); protector Meisani Aloe-lujah con ectoína.
- [x] Caty (2/12): aceite Erborian Skin Therapy; alta gama de Perricone MD (Cold Plasma Plus+ Intensive, Triple Retinol, CCC+ Ferulic, Cold Plasma Plus+ Eye) y Medik8 (Advanced Night Restore, Advanced Day Ultimate Protect SPF50+, Crystal Retinal 1, Crystal Retinal Ceramide Eye 3). No se añadieron protectores FPS 30 (la Tinted de Perricone, Advanced Day Total Protect) porque el paso pide FPS 50, ni el tónico DMAE.
- [x] El «tarrito azul» es la Pyunkang Yul Nutrition Cream (Caty, 3/12): sustituye a la belif, que era una suposición.
- [ ] Sin enlace directo (van por búsqueda): Clinique DD Gel, Elizabeth Arden Lift and Firm Day Cream, Clarins Blue Orchid, Meisani Aloe-lujah (comprobar que Meisani está en Amazon).
- [ ] La Madeca Cream Time Reverse de Centellian24 lleva retinol: no se añadió como hidratante. Si Caty la quiere, habría que tratarla como retinoide.
- [ ] Lanzamiento.

## Lo que tiene que hacer Caty
- Añadir `https://caty0deoliveira-bit.github.io/glow/` como sitio web en Amazon Afiliados España y EE. UU.
- Confirmar en el panel de YesStyle que las compras con `?rco=CATYSKIN1` se atribuyen.
- Conseguir con SiteStripe los ASIN de EE. UU. que faltan (ahora usan búsqueda).
- Revisión de los textos legales por abogada y domicilio profesional.
- IVA de Glow con Caty: lo declara Caty; tiene la hoja «Glow con Caty - control de IVA.xlsx» (28/11).

## Mejora de conversión (12/12, aprobado por Caty)
- [x] Portada: «En 5 minutos sabrás tu tipo de piel y verás gratis el primer paso de tu rutina» y la primera pregunta (mujer u hombre) en la misma portada (v1.12).
- [x] Aviso a quien abre desde Instagram o Facebook: abrir Glow en Safari o Chrome antes de empezar (evento `abrir_navegador`).
- [x] Planes con GLOW20: precio completo tachado, precio con descuento y precio en el botón. Línea «Pago seguro con Stripe · Cancelas cuando quieras desde la app · Si no te convence, escríbeme» (enlace al Instagram de Caty).
- [x] 12/12: email «hoy es el último día de tu 20 %» enviado desde el Gmail de Caty a las 2 contactas que no pagaron (la que pagó, excluida).
- [x] Prueba gratis decidida por Caty (12/12): 3 días, solo en Glow con Caty (mensual y packs de 3 y 6 meses), con tarjeta obligatoria, sin límite de personas, desde el lunes 14/12.
- [x] App preparada y apagada (`PRUEBA_CATY` en index.html, v1.12.1) y párrafo de la prueba en las condiciones.
- [x] (Hecho el 15/12) Lunes 14/12: añadir la prueba de 3 días a los 3 enlaces de pago de Glow con Caty en Stripe (los mismos enlaces, así el webhook no cambia), activar `PRUEBA_CATY.desde` y publicar. Revisar el aviso de Stripe antes de que termine la prueba.

## Mejoras del primer informe semanal (15/12, las 5 aprobadas por Caty)
- [x] Ejemplo: «Haz el tuyo gratis» fijo en todas las pestañas y «Ver un ejemplo» más discreto en la portada (v1.13).
- [x] Final del test: «Ya casi está» en Preferencias y Fotos, y botón «Ver mi resultado ahora, fotos después».
- [x] «¿Qué te frenó?» al volver del pago sin terminar (evento anónimo `freno`; `freno_visto` = la vio). Se ve en el panel, en Uso → Pagos.
- [x] El contador registra también las secciones que avanzan solas (antes faltaban la 2, 3, 5, 6 y parte de la 9: no comparar esas secciones con la primera semana).
- [x] Webhook preparado para la prueba gratis: un pago `no_payment_required` se guarda como `trialing` y da acceso. Antes quedaba como `incomplete`, sin acceso.
- [x] Prueba gratis encendida (v1.13.1): webhook desplegado en Supabase, 3 días con tarjeta obligatoria en los 3 enlaces de Glow con Caty (mensual, 3 y 6 meses) y `PRUEBA_CATY.desde` activado. Comprobado en las páginas de pago: 0 € hoy. Para apagarla: quitar la prueba en los 3 enlaces y poner `desde:null`.
- [ ] Caty: decidir si activa en Stripe el recordatorio por email de fin de prueba (ahora apagado; es para toda la cuenta).
