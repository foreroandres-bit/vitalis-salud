# VITALIS 2 — revisión de seguridad y privacidad

## Decisiones de arquitectura
HTML, CSS y JavaScript nativos; recursos locales. No hay backend, cuentas, autenticación, secretos, tokens, API, pagos, base de datos, panel administrativo, subida de archivos ni rastreadores. Los formularios no llevan nombres, correos, documentos, nombres de medicamentos o síntomas. Referencias A–E, opciones cerradas, fechas, horas y valores numéricos restringidos. Los valores se mantienen en memoria JavaScript; se pierden al recargar o cerrar. La impresión se realiza en el equipo de la persona.

| Riesgo | Control y límite |
|---|---|
| XSS | DOM construido con textContent, createElement y replaceChildren; no innerHTML, eval ni handlers inline. CSP restrictiva: scripts, CSS e imágenes locales, sin conexiones, formularios remotos ni objetos. |
| SQLi, CSRF, IDOR | No hay consultas SQL, sesiones, identificadores de usuarios ni operaciones de escritura remotas. Una ampliación con backend tendría que evaluarlos nuevamente. |
| Formularios | Validaciones de opciones, fechas y rangos, horas, consentimiento de cita ya confirmada y máximo de 20 horarios. Bloqueo de horarios duplicados; un valor por fecha e indicador; reinicio o eliminación. |
| Fuerza bruta / rate limiting | No hay login ni endpoint; una respuesta por pregunta protege el funcionamiento de la actividad, no es un límite de servidor. |
| Dependencias | No hay bibliotecas de ejecución ni descargas externas automáticas. Los enlaces oficiales son voluntarios y utilizan rel=noopener noreferrer. |
| HTTPS | Se debe exigir en el alojamiento después de publicar. La prueba local utiliza HTTP. No habilitado ni verificado todavía en un dominio público. |
| Claves | No se requieren ni se incluyen claves, contraseñas, datos de acceso o archivos .env. |
| Copia | El código estático se entrega al navegador y puede inspeccionarse o copiarse. Conservar repositorio, historial y créditos; no prometer protección absoluta. |
| Uso sanitario | Sin conexión a prestadores, historias clínicas, alarmas fiables, dosis, recomendaciones personalizadas ni decisiones clínicas. No evaluado como dispositivo médico. |

Política CSP en meta como defensa complementaria. Para alojar, añadir cabeceras HTTP cuando el proveedor las permita (frame-ancestors 'none', nosniff, Referrer-Policy), configurar HTTPS, proteger la cuenta de alojamiento con MFA y comprobar repositorio sin credenciales. La CSP en meta no admite frame-ancestors. No se efectuó auditoría de penetración exhaustiva.

Nota: el usuario que opte por guardar la guía impresa debe custodiar su archivo privado. El prototipo no conserva historial ni copias en el servidor. 
