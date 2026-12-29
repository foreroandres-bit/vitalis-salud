# VITALIS Salud — versión 2
Proyecto académico de Programación Web, CUN Digital. Tema único: salud. Educación y organización personal, no una clínica, servicio de atención ni dispositivo médico.

## Abrir el proyecto
1. Extraer el ZIP completo conservando la carpeta images.
2. Abrir index.html en Chrome, Edge o Firefox de escritorio actualizado. Si el navegador restringe recursos en modo archivo, abrir la carpeta en VS Code con Live Server y visitar su dirección local; también puede ejecutarse python -m http.server 8000 desde la carpeta.
3. Usar la navegación o los botones. La página no requiere instalar librerías, servidor de datos ni iniciar sesión.

## Herramientas
- Selector de públicos (jóvenes, adultos, adultos mayores): cambia tres guías, cinco pasos de preparación y preguntas contextualizadas.
- Planificador de consulta: registrar y revisar fecha, hora y tipo de una cita YA confirmada por el prestador; no hay agenda clínica ni cupos.
- Horarios: referencias A–E y horas prescritas; registrar, marcar manualmente y eliminar. No es un método para decidir dosis ni un recordatorio fiable; no emite alarmas ni da indicaciones médicas.
- Rutina de organización: cuatro marcas, progreso y reinicio.
- Registro de actividad y descanso: datos que introduce el usuario en los últimos 14 días. La gráfica está vacía al comenzar; los valores se calculan localmente por periodo. Un valor por fecha/indicador; no confundir datos ausentes con cero. Las estadísticas no definen salud.
- Cronómetro: inicio, pausa, reinicio y transferencia de minutos completos al formulario de movimiento (requiere revisión y confirmación del usuario).
- Reto: cuatro preguntas de un conjunto de ocho por etapa, distractores aleatorios, corrección, puntuación y rotación del conjunto al iniciar otra partida.
- Lectura ampliable (100 %, 112,5 %, 125 %), contraste, controles nativos, tabla alternativa al Canvas.
- Impresión privada del plan, horarios por referencia, tareas y registros; el diálogo de impresión permite guardar PDF en el dispositivo.

## Alcance y privacidad
La aplicación conserva datos solamente en memoria de la sesión. **Al recargar o cerrar se pierden los registros.** Si necesitas conservarlos, usa la función de impresión antes de abandonar la página. Evita ingresar identidades, nombres de medicamentos o diagnósticos; la aplicación admite solo referencias genéricas. No sincroniza datos, no ofrece consultas, no acredita tomas, no prescribe ni diagnostica y no reemplaza instrucciones médicas. Los intervalos de los campos son restricciones de datos, no recomendaciones clínicas. Las fotografías ilustrativas son generadas con asistencia de IA y no representan personal de salud real.

## Código
- index.html: estructura semántica, navegación, formularios y contenido.
- styles.css: diseño hospitalario, cuadrículas, accesibilidad, responsividad e impresión.
- script.js: eventos, validación, datos de sesión, cálculos, cronómetro y contenido dinámico.
- images: dos ilustraciones fotográficas locales WebP optimizadas.
- SEGURIDAD.md: alcance y medidas.
- PRUEBAS.md: verificación funcional.

## Fuentes de educación para la salud
- Organización Mundial de la Salud. (2025). [Alfabetización en materia de salud](https://www.who.int/es/news-room/fact-sheets/detail/health-literacy).
- Organización Mundial de la Salud. (2026). [Actividad física](https://www.who.int/es/news-room/fact-sheets/detail/physical-activity).
- MedlinePlus. (s. f.). [Hablando con su doctor](https://medlineplus.gov/spanish/talkingwithyourdoctor.html).
- MedlinePlus. (s. f.). [Mantener sus medicamentos organizados](https://medlineplus.gov/spanish/ency/patientinstructions/000600.htm).

Los recursos apoyan la alfabetización y la organización. El proyecto no ha sido validado clínicamente; no afirma eficacia médica ni resultados sanitarios.
