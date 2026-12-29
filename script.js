'use strict';

/* 01. Utilidades pequeñas: DOM seguro, validación local y formato de fechas. */
const $ = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
function make(tag, value = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}
function feedback(id, message, type = '') {
  const node = $(id); node.textContent = message;
  node.classList.remove('success', 'error');
  if (type) node.classList.add(type);
}
function setSelected(selector, active) {
  all(selector).forEach(node => node.setAttribute('aria-pressed', String(node === active)));
}
const num = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 });
const dateText = new Intl.DateTimeFormat('es-CO', { dateStyle: 'long' });
const dayText = new Intl.DateTimeFormat('es-CO', { day:'numeric', month:'short' });
function localISO(date) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}
function shiftDate(delta) {
  const date = new Date(); date.setDate(date.getDate() + delta); return localISO(date);
}
function validDate(value, min, max) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= min && value <= max &&
    Number.isFinite(Date.parse(value+'T00:00:00')) && localISO(new Date(value+'T00:00:00')) === value;
}
function validTime(value) { return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value); }
function formatDate(value) { return dateText.format(new Date(value+'T00:00:00')); }
function markError(control, id, text) {
  control.setAttribute('aria-invalid','true'); feedback(id,text,'error'); control.focus();
}
function clearFieldErrors(controls) { controls.forEach(control => control.removeAttribute('aria-invalid')); }

/* 02. Accesibilidad: aumento de letra y contraste sin almacenar preferencias. */
const root = document.documentElement;
const fonts = ['normal','large','extra'];
$('font-toggle').addEventListener('click', () => {
  const next = fonts[(fonts.indexOf(root.dataset.font)+1)%fonts.length];
  root.dataset.font = next;
  const percentages = {normal:'100%',large:'112%',extra:'125%'};
  $('font-label').textContent = 'Texto '+percentages[next];
  $('font-toggle').setAttribute('aria-label','Cambiar tamaño del texto; actual '+percentages[next]);
});
$('contrast-toggle').addEventListener('click', () => {
  const high = root.dataset.contrast !== 'high';
  root.dataset.contrast = high ? 'high' : 'normal';
  $('contrast-toggle').setAttribute('aria-pressed', String(high));
  drawChart();
});

/* 03. Etapas de vida y contenidos basados en alfabetización sanitaria,
   preparación de consultas y organización segura de medicamentos. */
const profiles = {
  young: {
    label:'Jóvenes',
    lessons:[
      ['?', 'Haz preguntas sin miedo', 'Participar en una consulta es una oportunidad para comprender tu salud.', ['Anota las dudas que quieras aclarar.', 'Pide que expliquen las palabras que no reconoces.', 'Solicita apoyo de una persona de confianza si lo deseas.']],
      ['↗','Movimiento en tu vida diaria','La actividad física incluye maneras diferentes de moverte según tus capacidades.', ['Explora actividades que disfrutes.', 'Registra lo que realmente hiciste, sin competir con otros.', 'Si tienes una condición de salud, consulta qué actividad es adecuada.']],
      ['✓','Información que merece confianza','No todos los videos, mensajes o publicaciones ofrecen información comprobada.', ['Identifica quién publicó la información.', 'Contrasta con fuentes oficiales.', 'Pregunta a un profesional antes de cambiar cuidados o tratamientos.']]
    ],
    checks:['Preparé las preguntas que quiero hacer.','Sé cuándo y dónde es mi cita.','Identifiqué los temas que no entiendo.','Consideré si quiero apoyo de alguien de confianza.','Recordé pedir instrucciones claras.']
  },
  adult: {
    label:'Adultos',
    lessons:[
      ['?','Llega preparado a tu consulta','Organizar tus preguntas facilita la comunicación con el profesional.', ['Anota tus inquietudes en un medio privado.', 'Lleva la información que tu prestador te haya solicitado.', 'Pide explicaciones y anota los pasos acordados.']],
      ['+','Organiza los horarios de medicación','Si tienes tratamiento prescrito, un horario puede ayudarte a organizarlo.', ['Conserva las instrucciones del profesional.', 'Consulta si no entiendes una indicación o si olvidaste una toma.', 'No cambies tu tratamiento a partir de este portal.']],
      ['↗','Conoce tus hábitos','Registrar actividad y descanso ayuda a observar tus propios patrones.', ['Introduce únicamente los valores que observaste.', 'Compara periodos sin concluir un diagnóstico.', 'Consulta a un profesional si tienes inquietudes.']]
    ],
    checks:['Revisé cuándo y dónde es mi cita.','Preparé mis preguntas en un medio privado.','Tengo disponible la información que mi prestador solicitó.','Revisé las indicaciones que ya me dieron.','Planeé pedir explicaciones para los siguientes pasos.']
  },
  senior: {
    label:'Adultos mayores',
    lessons:[
      ['♥','Comunicación clara y accesible','Tienes derecho a expresar tus dudas y solicitar una explicación comprensible.', ['Pide que el equipo hable con claridad.', 'Solicita instrucciones escritas si las necesitas.', 'Considera apoyo de alguien de confianza si lo prefieres.']],
      ['+','Horarios sin confusiones','Organizar indicaciones ya prescritas puede facilitar tu conversación con el equipo de atención.', ['Lleva tu lista de medicamentos real a la consulta, en un medio privado.', 'Revisa las instrucciones con tu profesional o farmacéutico.', 'Si dudas de una toma, consulta antes de decidir.']],
      ['↗','Actividad según tus capacidades','El movimiento puede adoptar formas distintas según cada persona.', ['Registra aquello que realmente hayas realizado.', 'Consulta al equipo de salud si tienes limitaciones o dudas.', 'No utilices el gráfico como una evaluación médica.']]
    ],
    checks:['Confirmé la fecha, hora y ubicación de la cita.','Decidí si necesito acompañamiento o apoyo accesible.','Preparé mi lista privada de preguntas.','Tengo a mano las indicaciones que ya me entregó el equipo de salud.','Planeé pedir instrucciones escritas y claras.']
  }
};
let profile = 'adult';
function renderProfile() {
  const current=profiles[profile];
  $('learning-title').textContent='Contenidos para '+current.label.toLowerCase();
  $('profile-status').textContent='3 temas · '+current.label;
  const cards=current.lessons.map(([icon,title,description,points])=>{
    const article=make('article','','lesson-card');
    const symbol=make('span',icon,'lesson-icon'); symbol.setAttribute('aria-hidden','true');
    const details=make('details'); const summary=make('summary','Leer guía');
    const content=make('div'); const list=make('ul');
    points.forEach(point=>list.append(make('li',point))); content.append(list); details.append(summary,content);
    article.append(symbol,make('h3',title),make('p',description),details); return article;
  });
  $('lesson-grid').replaceChildren(...cards);
  $('checklist-subtitle').textContent='Para '+current.label.toLowerCase()+' · 5 pasos';
  const rows=current.checks.map((text,index)=>{
    const label=make('label','','check-row');
    const check=document.createElement('input'); check.type='checkbox'; check.id='check-'+index;
    check.addEventListener('change',updateChecklist);
    label.append(check,make('span',text)); return label;
  });
  $('checklist').replaceChildren(...rows); updateChecklist();
  $('quiz-profile').textContent=current.label;
  startQuiz();
}
all('[data-profile]').forEach(button=>button.addEventListener('click',()=>{
  if (!Object.hasOwn(profiles,button.dataset.profile) || profile===button.dataset.profile) return;
  profile=button.dataset.profile; setSelected('[data-profile]',button); renderProfile();
}));

/* 04. Listas de preparación y hábitos: progreso de tareas, no indicador clínico. */
function updateChecklist() {
  const values=all('#checklist input'); const count=values.filter(item=>item.checked).length;
  $('check-progress').max=values.length; $('check-progress').value=count;
  $('check-count').textContent=count+'/'+values.length;
  $('check-percent').textContent=Math.round(count/values.length*100)+' %';
  $('check-status').textContent=count===0?'No hay pasos marcados.':count===values.length?'Lista completada.':count+' tareas preparadas.';
}
$('reset-check').addEventListener('click',()=>{all('#checklist input').forEach(input=>input.checked=false);updateChecklist();});
function updateDaily() {
  const values=all('#daily-checks input');const count=values.filter(input=>input.checked).length;
  $('daily-progress').value=count;
  $('daily-status').textContent=count+' de '+values.length+' tareas';
  $('daily-percent').textContent=Math.round(count/values.length*100)+' %';
}
all('#daily-checks input').forEach(input=>input.addEventListener('change',updateDaily));
$('reset-daily').addEventListener('click',()=>{all('#daily-checks input').forEach(input=>input.checked=false);updateDaily();});

/* 05. Planificador de cita confirmada: registrar, revisar, volver y añadir al plan.
   No solicita identidad, no consulta disponibilidad y no envía reservas. */
const appointmentForm=$('appointment-form');
const service=$('service'), appointmentDate=$('appointment-date'), appointmentTime=$('appointment-time'), consent=$('demo-consent');
const serviceNames={general:'Medicina general',wellness:'Enfermería',prevention:'Control preventivo',access:'Otro servicio'};
let draft=null, appointment=null;
function appointmentBounds() {
  appointmentDate.min=shiftDate(0); appointmentDate.max=shiftDate(365);
}
appointmentBounds();
function showStage(number) {
  [1,2,3].forEach(n=>{
    const node=$('stage-'+n);node.classList.toggle('active',n===number);node.classList.toggle('done',n<number);
    if(n===number)node.setAttribute('aria-current','step');else node.removeAttribute('aria-current');
  });
  appointmentForm.hidden=number!==1; $('review-panel').hidden=number!==2; $('success-panel').hidden=number!==3;
}
appointmentForm.addEventListener('submit',event=>{
  event.preventDefault(); clearFieldErrors([service,appointmentDate,appointmentTime,consent]); appointmentBounds();
  if(!Object.hasOwn(serviceNames,service.value))return markError(service,'form-feedback','Selecciona el tipo de atención.');
  if(!validDate(appointmentDate.value,appointmentDate.min,appointmentDate.max))return markError(appointmentDate,'form-feedback','Elige una fecha válida dentro del intervalo indicado.');
  if(!validTime(appointmentTime.value))return markError(appointmentTime,'form-feedback','Indica una hora válida.');
  if(!consent.checked)return markError(consent,'form-feedback','Confirma que tu cita ya fue asignada.');
  draft={service:serviceNames[service.value],date:appointmentDate.value,time:appointmentTime.value};
  const values=[['Atención',draft.service],['Fecha',formatDate(draft.date)],['Hora',draft.time]];
  $('review-details').replaceChildren(...values.flatMap(([label,value])=>[make('dt',label),make('dd',value)]));
  showStage(2);$('review-panel').focus();
});
$('edit-demo').addEventListener('click',()=>{showStage(1);service.focus();});
$('confirm-demo').addEventListener('click',()=>{
  if(!draft)return;
  appointment={...draft}; draft=null;
  $('success-details').textContent=appointment.service+' · '+formatDate(appointment.date)+' · '+appointment.time+'.';
  showStage(3);$('success-panel').focus();
});
$('new-demo').addEventListener('click',()=>{appointment=null;draft=null;appointmentForm.reset();showStage(1);service.focus();});
appointmentForm.addEventListener('reset',()=>{draft=null;clearFieldErrors([service,appointmentDate,appointmentTime,consent]);feedback('form-feedback','Completa los campos para continuar.');appointmentBounds();});
[service,appointmentDate,appointmentTime,consent].forEach(control=>control.addEventListener('change',()=>control.removeAttribute('aria-invalid')));

/* 06. Horarios de medicación: referencias genéricas y horas ya prescritas.
   Marcas voluntarias, sin inferir dosis, retrasos, indicaciones o adherencia clínica. */
const medications=[];
function renderMedication() {
  const sorted=[...medications].sort((a,b)=>a.time.localeCompare(b.time));
  $('med-count').textContent=medications.filter(item=>item.marked).length+'/'+medications.length+' marcados';
  $('med-list').replaceChildren(...sorted.map(item=>{
    const row=make('li','','med-row');
    const label=make('label');
    const input=document.createElement('input');input.type='checkbox';input.checked=item.marked;
    input.setAttribute('aria-label','Marcar referencia '+item.alias+' de las '+item.time+' como registrada');
    input.addEventListener('change',()=>{item.marked=input.checked;$('med-count').textContent=medications.filter(entry=>entry.marked).length+'/'+medications.length+' marcados';});
    const text=make('span','Medicamento '+item.alias);text.append(make('small',item.time+' · Marca manual'));
    label.append(input,text);
    const remove=make('button','Eliminar','mini-button');remove.type='button';remove.setAttribute('aria-label','Eliminar horario '+item.alias+' de las '+item.time);
    remove.addEventListener('click',()=>{medications.splice(medications.indexOf(item),1);renderMedication();feedback('med-feedback','Horario eliminado.');$('med-alias').focus();});
    row.append(label,remove);return row;
  }));
}
$('med-form').addEventListener('submit',event=>{
  event.preventDefault(); const alias=$('med-alias'), time=$('med-time');clearFieldErrors([alias,time]);
  if(!['A','B','C','D','E'].includes(alias.value))return markError(alias,'med-feedback','Elige una referencia privada.');
  if(!validTime(time.value))return markError(time,'med-feedback','Indica el horario que te prescribieron.');
  if(medications.some(item=>item.alias===alias.value&&item.time===time.value))return feedback('med-feedback','Ese horario ya está registrado.','error');
  if(medications.length>=20)return feedback('med-feedback','El plan admite hasta 20 horarios por sesión.','error');
  medications.push({alias:alias.value,time:time.value,marked:false});
  $('med-form').reset();renderMedication();feedback('med-feedback','Horario añadido a esta sesión. Sigue las indicaciones del profesional.','success');
});

/* 07. Registros de actividad y descanso: valores introducidos por el usuario.
   Un registro por fecha e indicador, sin tratar ausencias como cero. */
const metrics={
  movement:{title:'Movimiento diario',unit:'min',field:'Minutos que realizaste',max:1440,step:1,placeholder:'Ej. 25',base:20,color:'#087c72'},
  rest:{title:'Horas de descanso',unit:'h',field:'Horas que registraste',max:24,step:.25,placeholder:'Ej. 7.5',base:4,color:'#3174aa'}
};
const records={movement:new Map(),rest:new Map()};
let metric='movement',period=7;
const recordDate=$('record-date'),recordValue=$('record-value');
function updateRecordBounds(){recordDate.min=shiftDate(-13);recordDate.max=shiftDate(0);}
updateRecordBounds();recordDate.value=shiftDate(0);
function datesForPeriod(){return Array.from({length:period},(_,index)=>shiftDate(index-period+1));}
function activeEntries(){return datesForPeriod().map(date=>({date,value:records[metric].get(date)}));}
const canvas=$('wellness-chart'), context=canvas.getContext('2d');
function drawChart() {
  if(!context)return;
  const width=Math.max(200,canvas.clientWidth),height=Math.max(150,canvas.clientHeight);
  const scale=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);context.setTransform(scale,0,0,scale,0,0);
  const config=metrics[metric],entries=activeEntries(),numbers=entries.filter(item=>item.value!==undefined).map(item=>item.value);
  const maxValue=Math.max(config.base,...numbers);
  const stepUnit=metric==='movement'?5:1;
  const ymax=Math.ceil(maxValue/(stepUnit*4))*stepUnit*4;
  const x0=38,y0=12,x1=width-12,y1=height-37,graphWidth=x1-x0,graphHeight=y1-y0;
  context.clearRect(0,0,width,height);context.font='12px system-ui,sans-serif';
  context.textAlign='right';context.textBaseline='middle';
  const high=root.dataset.contrast==='high';
  for(let i=0;i<=4;i++){
    const y=y1-graphHeight*i/4;context.strokeStyle=high?'#778e88':'#dce8e3';context.beginPath();context.moveTo(x0,y);context.lineTo(x1,y);context.stroke();
    context.fillStyle=high?'#223b34':'#526868';context.fillText(num.format(ymax*i/4),x0-7,y);
  }
  const step=graphWidth/entries.length,barWidth=Math.min(42,step*.62);
  entries.forEach((item,index)=>{
    const x=x0+index*step+(step-barWidth)/2;
    if(item.value!==undefined){
      const h=item.value/ymax*graphHeight;context.fillStyle=config.color;
      if(item.value===0){context.fillRect(x,y1-2,barWidth,2);}else{context.fillRect(x,y1-h,barWidth,h);}
    }else{
      context.strokeStyle='#a2b4af';context.setLineDash([3,3]);context.strokeRect(x,y1-8,barWidth,8);context.setLineDash([]);
    }
    if(entries.length<=7 || index%2===0){context.fillStyle=high?'#223b34':'#526868';context.textAlign='center';context.textBaseline='top';context.fillText(dayText.format(new Date(item.date+'T00:00:00')),x+barWidth/2,y1+9);}
  });
  if(!numbers.length){context.save();context.fillStyle='#526868';context.textAlign='center';context.textBaseline='middle';context.font='600 14px system-ui,sans-serif';context.fillText('Sin registros en este periodo',x0+graphWidth/2,y0+graphHeight/2);context.restore();}
}
function renderRecords() {
  const config=metrics[metric],entries=activeEntries(),numbers=entries.filter(item=>item.value!==undefined).map(item=>item.value);
  $('chart-title').textContent=config.title;
  $('chart-subtitle').textContent=period+' días · '+numbers.length+' con registro';
  $('record-label').textContent=config.field;recordValue.max=config.max;recordValue.step=config.step;recordValue.placeholder=config.placeholder;
  $('average').textContent=numbers.length?num.format(numbers.reduce((sum,value)=>sum+value,0)/numbers.length)+' '+config.unit:'—';
  $('maximum').textContent=numbers.length?num.format(Math.max(...numbers))+' '+config.unit:'—';
  $('minimum').textContent=numbers.length?num.format(Math.min(...numbers))+' '+config.unit:'—';
  $('table-unit').textContent='Valor ('+config.unit+')';
  $('series-body').replaceChildren(...entries.map(({date,value})=>{
    const row=make('tr');const day=make('th',dayText.format(new Date(date+'T00:00:00')));day.scope='row';
    const valueCell=make('td',value===undefined?'Sin registro':num.format(value));
    const action=make('td');
    if(value!==undefined){
      const button=make('button','Eliminar','mini-button');button.type='button';button.setAttribute('aria-label','Eliminar registro del '+formatDate(date));
      button.addEventListener('click',()=>{records[metric].delete(date);renderRecords();feedback('record-feedback','Registro eliminado.');recordDate.focus();});action.append(button);
    }else action.textContent='—';
    row.append(day,valueCell,action);return row;
  }));
  const sum=numbers.reduce((total,value)=>total+value,0);
  $('chart-summary').textContent=numbers.length?'Promedio calculado sobre '+numbers.length+' días con datos. Total: '+num.format(sum)+' '+config.unit+'. Los días sin registro no se cuentan como cero.':'Aún no has registrado valores en este periodo. Las barras vacías indican datos no registrados.';
  $('interpret-question').textContent=numbers.length?'Observa el promedio y los extremos. ¿Cómo cambia el resumen al seleccionar otro periodo?':'Añade un valor real y selecciona 7 o 14 días para comparar el resumen.';
  $('clear-records').disabled=records[metric].size===0;drawChart();
}
all('[data-metric]').forEach(button=>button.addEventListener('click',()=>{
  if(!Object.hasOwn(metrics,button.dataset.metric))return;
  metric=button.dataset.metric;recordValue.value='';setSelected('[data-metric]',button);renderRecords();
  feedback('record-feedback','Añade o actualiza un registro de '+metrics[metric].title.toLowerCase()+'.');
}));
all('[data-period]').forEach(button=>button.addEventListener('click',()=>{
  const val=Number(button.dataset.period);if(![7,14].includes(val))return;period=val;setSelected('[data-period]',button);renderRecords();
}));
$('record-form').addEventListener('submit',event=>{
  event.preventDefault();clearFieldErrors([recordDate,recordValue]);updateRecordBounds();
  if(!validDate(recordDate.value,recordDate.min,recordDate.max))return markError(recordDate,'record-feedback','Elige una fecha de los últimos 14 días, incluido hoy.');
  const config=metrics[metric];const value=Number(recordValue.value);
  if(recordValue.value.trim()===''||!Number.isFinite(value)||value<0||value>config.max||Math.abs(value/config.step-Math.round(value/config.step))>1e-8)
    return markError(recordValue,'record-feedback','Introduce un valor válido entre 0 y '+config.max+' '+config.unit+' en incrementos de '+config.step+'.');
  const replaced=records[metric].has(recordDate.value);records[metric].set(recordDate.value,value);
  if(recordDate.value<shiftDate(-period+1)){period=14;setSelected('[data-period]',all('[data-period]').find(button=>button.dataset.period==='14'));}
  recordValue.value='';renderRecords();feedback('record-feedback',replaced?'Registro actualizado.':'Registro añadido. Gráfica y estadísticas actualizadas.','success');
});
$('clear-records').addEventListener('click',()=>{records[metric].clear();renderRecords();feedback('record-feedback','Se borraron los registros de este indicador.');});
if('ResizeObserver' in window)new ResizeObserver(drawChart).observe(canvas.parentElement);
else window.addEventListener('resize',drawChart);

/* 08. Cronómetro de actividad: el usuario inicia, pausa y elige registrar.
   El cálculo es tiempo transcurrido, no una recomendación de ejercicio. */
let timerStarted=null,timerElapsed=0,timerInterval=null;
function elapsedTime(){return timerElapsed+(timerStarted===null?0:Math.max(0,Date.now()-timerStarted));}
function renderTimer(){
  const seconds=Math.floor(elapsedTime()/1000);
  const minutes=Math.floor(seconds/60);
  $('timer-display').textContent=String(minutes).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  $('timer-use').disabled=timerStarted!==null||minutes<1||minutes>1440;
}
$('timer-toggle').addEventListener('click',()=>{
  if(timerStarted===null){timerStarted=Date.now();timerInterval=setInterval(renderTimer,250);$('timer-toggle').textContent='Pausar';$('timer-status').textContent='Cronómetro en marcha; puedes pausarlo cuando quieras.';}
  else{timerElapsed=elapsedTime();timerStarted=null;clearInterval(timerInterval);timerInterval=null;$('timer-toggle').textContent='Continuar';$('timer-status').textContent='Tiempo pausado. Los minutos completos se pueden transferir al registro.';}
  renderTimer();
});
$('timer-reset').addEventListener('click',()=>{clearInterval(timerInterval);timerInterval=null;timerStarted=null;timerElapsed=0;$('timer-toggle').textContent='Iniciar';$('timer-status').textContent='Cronómetro reiniciado.';renderTimer();});
$('timer-use').addEventListener('click',()=>{
  const minutes=Math.floor(elapsedTime()/60000);
  if(timerStarted!==null||minutes<1||minutes>1440)return;
  metric='movement';setSelected('[data-metric]',all('[data-metric]').find(button=>button.dataset.metric==='movement'));
  updateRecordBounds();recordDate.value=shiftDate(0);recordValue.value=String(minutes);renderRecords();recordValue.focus();
  feedback('record-feedback','Minutos transferidos. Revisa el valor y pulsa Registrar para guardarlo o ajustarlo.');
});
renderTimer();

/* 09. Retos situacionales. Banco común y por perfil; respuestas y preguntas varían.
   No se interpreta la puntuación como evaluación clínica. */
const common=[
  {q:'Un video promete curar una enfermedad. ¿Qué conviene hacer?',a:['Comprobar la fuente y consultar a un profesional.','Compartirlo antes de verificarlo.','Cambiar el tratamiento siguiendo el video.'],c:0,n:'La popularidad de un mensaje no demuestra que sea fiable.'},
  {q:'El gráfico muestra tres días con registro y cuatro vacíos. ¿Qué representan los vacíos?',a:['Días sin datos registrados.','Días en los que necesariamente no hubo movimiento.','Una calificación negativa de salud.'],c:0,n:'Un dato ausente no equivale a cero ni indica un resultado clínico.'},
  {q:'¿Qué debe ocurrir para que una cita sea real?',a:['El prestador debe confirmarla por un canal oficial.','Marcarla en este portal es suficiente.','Publicarla en un comentario.'],c:0,n:'El plan personal no comunica solicitudes a un prestador.'},
  {q:'Si no entiendes una indicación médica, ¿qué alternativa conviene?',a:['Solicitar una explicación clara al profesional.','Adivinar la indicación.','Seguir consejos anónimos.'],c:0,n:'Pedir explicaciones ayuda a comprender y participar en el cuidado.'},
  {q:'Tienes dudas sobre una toma de medicamento. ¿Qué haces?',a:['Consultar al profesional o farmacéutico que orienta el tratamiento.','Doblar la dosis por mi cuenta.','Cambiar el tratamiento según la gráfica.'],c:0,n:'El horario de este portal no reemplaza instrucciones profesionales.'},
  {q:'¿Qué expresa el porcentaje de tareas marcadas?',a:['La proporción de actividades de organización completadas.','El porcentaje de salud de una persona.','La probabilidad de una enfermedad.'],c:0,n:'Es un indicador de tareas, no una medición de salud.'}
];
const personal={
  young:[
    {q:'En una consulta tienes una duda que te da vergüenza. ¿Qué opción es apropiada?',a:['Expresarla o pedir ayuda de alguien de confianza.','Ocultarla siempre.','Buscar una respuesta al azar.'],c:0,n:'Una comunicación respetuosa permite pedir aclaraciones.'},
    {q:'Tu amigo practica otra actividad física. ¿Qué conclusión puedes sacar?',a:['Las actividades pueden variar según capacidades y preferencias.','Debes hacer exactamente lo mismo.','Su actividad determina tu estado de salud.'],c:0,n:'El movimiento puede adoptar formas distintas sin comparaciones obligatorias.'}
  ],
  adult:[
    {q:'Vas a una consulta de seguimiento. ¿Qué te ayuda a aprovecharla?',a:['Preparar preguntas y llevar las indicaciones solicitadas.','Recordarlo todo sin organizar nada.','Compartir tus datos clínicos en una web pública.'],c:0,n:'Preparar la conversación facilita la comunicación y protege tu privacidad.'},
    {q:'Registras dos veces el mismo día de actividad en VITALIS. ¿Qué ocurre?',a:['Se actualiza el dato de ese día.','Se crean dos personas diferentes.','Se envía automáticamente al hospital.'],c:0,n:'El registro es local y conserva un valor por fecha e indicador.'}
  ],
  senior:[
    {q:'Necesitas una letra más grande para leer el portal. ¿Qué opción puedes usar?',a:['El control A+ del encabezado.','Cambiar tu tratamiento.','Compartir una contraseña.'],c:0,n:'El tamaño de texto permite adaptar la lectura sin modificar tu información.'},
    {q:'No escuchaste o comprendiste parte de la consulta. ¿Qué puedes hacer?',a:['Pedir una explicación escrita o un apoyo accesible.','Aceptar sin entender.','Elegir al azar una indicación.'],c:0,n:'Una comunicación accesible es parte de una atención comprensible.'}
  ]
};
function shuffle(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
let quiz=[],quizIndex=0,score=0,answered=false,priorSet='';
function startQuiz(){
  const pool=[...common,...personal[profile]];
  let chosen=shuffle(pool).slice(0,4);
  // Evita repetir exactamente el mismo conjunto en una nueva partida.
  const signature=items=>items.map(item=>item.q).sort().join('|');
  if(signature(chosen)===priorSet){const other=pool.find(item=>!chosen.includes(item));chosen=[...chosen.slice(0,3),other];}
  priorSet=signature(chosen);quiz=chosen.map(item=>({...item,options:shuffle(item.a.map((value,index)=>({value,correct:index===item.c})))}));
  quizIndex=0;score=0;renderQuiz();
}
function renderQuiz(){
  answered=false;const question=quiz[quizIndex];
  $('quiz-counter').textContent='Pregunta '+(quizIndex+1)+' de '+quiz.length;
  $('quiz-score').textContent=score+' aciertos';$('quiz-progress').value=quizIndex;
  $('quiz-question').textContent=question.q;
  $('quiz-options').replaceChildren(...question.options.map((option,index)=>{
    const button=make('button','','quiz-option');button.type='button';
    button.append(make('span',String.fromCharCode(65+index),'option-letter'),make('span',option.value));
    button.addEventListener('click',()=>answerQuiz(index));return button;
  }));
  feedback('quiz-feedback','Selecciona la respuesta que consideres más adecuada.');
  $('quiz-next').disabled=true;$('quiz-next').textContent='Siguiente pregunta →';
}
function answerQuiz(index){
  if(answered||!Number.isInteger(index)||index<0||index>=quiz[quizIndex].options.length)return;
  answered=true;const question=quiz[quizIndex],choice=question.options[index];if(choice.correct)score++;
  Array.from($('quiz-options').children).forEach((button,i)=>{
    button.disabled=true;if(question.options[i].correct){button.classList.add('correct');button.append(make('span','✓'));}else if(i===index){button.classList.add('incorrect');button.append(make('span','×'));}
  });
  $('quiz-score').textContent=score+' aciertos';$('quiz-progress').value=quizIndex+1;
  feedback('quiz-feedback',(choice.correct?'Correcto: ':'Revisa esta situación: ')+question.n+(choice.correct?'':' Respuesta esperada: '+question.options.find(item=>item.correct).value),choice.correct?'success':'error');
  $('quiz-next').disabled=false;$('quiz-next').textContent=quizIndex===quiz.length-1?'Ver resultado →':'Siguiente pregunta →';$('quiz-next').focus();
}
$('quiz-next').addEventListener('click',()=>{
  if(!answered)return;
  if(quizIndex<quiz.length-1){quizIndex++;renderQuiz();$('quiz-question').focus();}
  else{$('quiz-counter').textContent='Reto completado';$('quiz-question').textContent='Lograste '+score+' de '+quiz.length+' aciertos';$('quiz-options').replaceChildren();feedback('quiz-feedback','Puedes comenzar otro reto y practicar con nuevas preguntas. El resultado no evalúa tu salud.','success');$('quiz-next').disabled=true;$('quiz-next').textContent='Reto finalizado';$('quiz-reset').focus();}
});
$('quiz-reset').addEventListener('click',()=>{startQuiz();$('quiz-question').focus();});

/* 10. Guía imprimible; solo datos facilitados y marcas de esta sesión. */
function printPlan(){
  $('print-profile').textContent='Etapa: '+profiles[profile].label;
  $('print-list').replaceChildren(...all('#checklist label').map(label=>make('li',(label.querySelector('input').checked?'[✓] ':'[ ] ')+label.querySelector('span').textContent)));
  $('print-appointment').textContent=appointment?appointment.service+' · '+formatDate(appointment.date)+' · '+appointment.time:'Sin cita organizada.';
  $('print-med').replaceChildren(...(medications.length?medications.map(item=>make('li','Referencia '+item.alias+' · '+item.time+' · '+(item.marked?'Marca registrada':'Sin marca'))):[make('li','Sin horarios.')]));
  $('print-daily').replaceChildren(...all('#daily-checks label').map(label=>make('li',(label.querySelector('input').checked?'[✓] ':'[ ] ')+label.querySelector('span').textContent)));
  const exported=Object.entries(records).flatMap(([key,values])=>Array.from(values.entries()).sort((a,b)=>a[0].localeCompare(b[0])).map(([date,value])=>make('li',formatDate(date)+' · '+metrics[key].title+': '+num.format(value)+' '+metrics[key].unit)));
  $('print-records-list').replaceChildren(...(exported.length?exported:[make('li','Sin registros de actividad o descanso.')]));
  window.print();
}
['print-guide','print-records','print-daily-plan'].forEach(id=>$(id).addEventListener('click',printPlan));
renderProfile();updateDaily();renderMedication();renderRecords();
