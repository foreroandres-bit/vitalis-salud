# VITALIS Salud 2 — pruebas de ejecución
Fecha de verificación: 29 de diciembre de 2026. Navegador Chromium, servidor local HTTP. Los datos ingresados para las comprobaciones son valores de prueba, no información de pacientes ni metas médicas.

| Prueba | Resultado observado |
|---|---|
| Carga inicial | Tres guías del perfil y dos imágenes locales cargadas durante los recorridos; navegación a las secciones. |
| Perfil | Adultos mayores y jóvenes muestran guías diferentes; apertura de detalle funcional. |
| Preparación de consulta | Dos de cinco tareas = 40 %; reiniciar = 0 %. |
| Rutina diaria | Dos de cuatro tareas = 50 %; reiniciar = 0 %. |
| Lectura | Aumento de texto al 112,5 % y 125 %; contraste activado y desactivado. |
| Planificador | Rechazo de servicio vacío, fecha anterior, falta de confirmación; revisión, edición y confirmación local correctas. |
| Horarios | Rechazo de campo vacío, bloqueo de referencia/horario duplicados, alta de dos horarios, marca manual y eliminación. |
| Registro de movimiento | Rechazo de campo vacío; valores de 30 y 50 min, media 40 min; actualización a 60 min, media 45 min sin duplicar día. |
| Registro de descanso | Serie independiente: 7,5 h ingresadas, promedio 7,5 h. |
| Gráfica de registros | 7 y 14 días; tabla con 14 filas en periodo largo; datos ausentes diferenciados. Segunda prueba: 20 y 40 min, media 30 min. |
| Cronómetro | Corrió durante más de un minuto; pausa a 01:32, transferencia de 1 min completo al campo, confirmación de registro y reinicio a 00:00. |
| Cuestionario | Cuatro preguntas con identificación de respuesta correcta, bloqueo por turno, resultado final y reinicio. |
| Adaptación | Vistas de 390 px (375 px útiles), 768 px (753 px útiles) y escritorio (1348 px útiles); sin desbordamiento del documento. Se corrigió el desbordamiento de etapas de cita con fuente al 125 % y se confirmó 375/375 px. |
| Seguridad local | Sin persistencia tras recarga; consola sin errores procedentes del origen de la página durante recorridos. |
| Sintaxis y estructura | node --check sin errores; análisis HTML local sin errores del parser, IDs duplicados, enlaces internos rotos, etiquetas no relacionadas ni recursos faltantes. |
| Impresión | Generación de contenido y CSS de impresión implementados; la impresión física y sus opciones dependen del navegador y del dispositivo. No se comprobó una impresión física. |

El análisis local de HTML no equivale a validación oficial W3C. No se ha hecho validación clínica, auditoría de penetración, despliegue HTTPS ni pruebas en todas las combinaciones de dispositivos y navegadores. Antes de entregar, validar HTML según la guía del profesor cuando esté disponible el servicio W3C y probar la URL definitiva.
