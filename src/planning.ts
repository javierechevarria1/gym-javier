import {dateKey,formatDate,number,profileWeight,type Data,type Routine,type Workout} from './model.ts';
import {type PlanKind,type PlannedExercise,type SportProfile,type CheckIn,type SportLog,type MatchDay,type PlanOverride} from './sport-model.ts';
export const dayNames=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
export const kindLabels:Record<PlanKind,string>={strength:'Fuerza',power:'Potencia y coordinación',activation:'Activación',recovery:'Recuperación',rest:'Descanso',football:'Fútbol',match:'Partido'};
export const goalLabels={muscle:'Ganar masa muscular',goalkeeper:'Rendimiento como portero',combined:'Fuerza y rendimiento'};
export type Readiness={level:'unknown'|'good'|'caution'|'stop';label:string;reasons:string[];check?:CheckIn};
export type PlanDay={date:string;index:number;kind:PlanKind;title:string;reason:string;notes:string;minutes:number;exercises:PlannedExercise[];readiness:Readiness;beforeMatch:number|null;afterMatch:number|null;custom:boolean;hiddenOverride:boolean;completed:boolean;time:string|null;};
export const addDays=(date:string,n:number)=>{const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)};
export function monday(date=dateKey()){const d=new Date(date+'T12:00:00');return addDays(date,-((d.getDay()+6)%7))}
const daysBetween=(a:string,b:string)=>Math.round((Date.parse(b+'T12:00:00Z')-Date.parse(a+'T12:00:00Z'))/86400000);
export function matchFor(data:Data,week:string):MatchDay{const value=data.sport.matches[week];return value===undefined?data.sport.profile.defaultMatchDay:value}
export function matchDates(data:Data,week:string){return [-7,0,7].flatMap(n=>{const wk=addDays(week,n),d=matchFor(data,wk);return d===null?[]:[addDays(wk,d)]})}
export const currentWeight=profileWeight;
export function readiness(data:Data,date:string):Readiness {
 const check=data.sport.checkIns.filter(c=>c.date===date).at(-1);
 const reasons:string[]=[];
 if(check?.pain)return {level:'stop',label:'Revisar molestias',reasons:['Has indicado dolor o una molestia nueva. No se propone trabajo físico adicional; consulta con tu entrenador o profesional sanitario antes de retomarlo.'],check};
 const recent=data.sport.logs.filter(l=>l.date<=date&&daysBetween(l.date,date)<=2);
 const gym=data.workouts.filter(w=>w.date<=date&&daysBetween(w.date,date)<=2);
 const demanding=recent.some(l=>(l.rpe??0)>=8)||gym.some(w=>(w.rpe??0)>=8);
 // A recent high-effort session only influences the following day(s), not the whole week.
 if(recent.some(l=>l.discomfort.trim())||gym.some(w=>w.discomfort?.trim()))reasons.push('Has anotado molestias en una actividad reciente; comprueba cómo estás antes de añadir trabajo.');
 if(data.sport.checkIns.some(c=>c.pain&&c.date<date&&daysBetween(c.date,date)<=1)&&!check)reasons.push('Hay una molestia anotada ayer sin una nueva valoración.');
 if(demanding)reasons.push('Sesión exigente registrada en las últimas 48 horas.');
 if(check){if(check.sleep!==null&&check.sleep<6)reasons.push('Has anotado poco descanso nocturno.');if(check.energy<=2)reasons.push('Energía baja.');if(check.fatigue>=4)reasons.push('Fatiga elevada.');if(check.soreness>=4)reasons.push('Carga muscular elevada.');}
 if(reasons.length)return {level:'caution',label:'Reducir carga',reasons,check};
 if(!check)return {level:'unknown',label:'Sin valoración',reasons:['Registra tus sensaciones antes de entrenar; no se propone incrementar cargas.']};
 return {level:'good',label:'Sensaciones favorables',reasons:['Registro subjetivo sin señales de alerta introducidas. No es una autorización médica.'],check};
}
const pl=(exerciseId:string,sets:number,reps:number,rest=60,load?:number|null,cue?:string):PlannedExercise=>({exerciseId,sets,reps,rest,load,cue});
export function progression(data:Data,e:PlannedExercise,when:string,allowIncrease:boolean):{load:number|null;note:string} {
 const exercise=data.exercises.find(x=>x.id===e.exerciseId);
 const previousBody=data.workouts.filter(w=>w.date<=when&&w.bodyWeightAtStart&&w.exercises.some(x=>x.exerciseId===e.exerciseId)).sort((a,b)=>b.date.localeCompare(a.date)||(b.end??b.start)-(a.end??a.start))[0]?.bodyWeightAtStart;
 const weightChanged=!!previousBody&&currentWeight(data)>0&&Math.abs(currentWeight(data)-previousBody)>.5;
 if(exercise?.type!=='weight')return {load:null,note:weightChanged?'Tu peso corporal ha cambiado desde este ejercicio: revisa las sensaciones y ajusta la variante o repeticiones antes de progresar.':'Prioriza técnica y control del movimiento.'};
 const previous=data.workouts.filter(w=>w.date<when||w.date===when&&w.end!==undefined).sort((a,b)=>b.date.localeCompare(a.date)||(b.end??b.start)-(a.end??a.start)).flatMap(w=>{
  const sets=w.exercises.filter(x=>x.exerciseId===e.exerciseId).flatMap(x=>x.sets.filter(s=>s.done&&s.weight!==null&&s.reps!==null));
  return sets.length?[{w,sets}]:[];
 }).slice(0,2);
 if(!previous.length)return {load:null,note:'Sin historial: elige una carga ligera que controles con técnica, con ayuda del entrenador si es nuevo para ti.'};
 const last=previous[0],lastLoad=Math.min(...last.sets.map(s=>s.weight!));
 if(weightChanged)return {load:lastLoad,note:'Tu peso corporal ha cambiado desde este ejercicio: conserva la referencia anterior y comprueba técnica y sensaciones antes de subir carga.'};
 if(!allowIncrease||previous.length<2)return {load:lastLoad,note:'Mantener como referencia la carga anterior; reduce si lo necesitas. No hay evidencia suficiente para subirla.'};
 const good=previous.every(({w,sets})=>w.rpe!==undefined&&w.rpe!==null&&w.rpe<=7&&!w.discomfort?.trim()&&sets.length>=e.sets&&sets.every(s=>s.reps!>=e.reps+1&&s.weight!>=lastLoad));
 const increase=Math.floor(lastLoad*1.025*4)/4;
 if(good&&lastLoad>0&&increase>lastLoad)return {load:increase,note:'Opción de pequeño aumento (aprox. 2,5 %), solo si la técnica y las sensaciones siguen siendo buenas. Redondea al material disponible.'};
 return {load:lastLoad,note:'Repite la carga anterior como referencia; no se sugiere subir todavía.'};
}
function template(kind:PlanKind,p:SportProfile):PlannedExercise[]{
 const sets=p.experience==='beginner'?2:3;
 if(kind==='strength'){
  const basic=[pl('gk-goblet',sets,p.goal==='muscle'?10:8,120),pl('rowcable',sets,10,90),pl('gk-hip',2,10,60),pl('pushup',2,8,90),pl('gk-pallof',2,8,60)];
  if(p.goal==='muscle')basic.splice(2,0,pl('bench',sets,8,120));
  if(p.goal==='goalkeeper'&&p.experience!=='beginner')basic.splice(2,0,pl('gk-split',2,6,90));
  return basic.slice(0,p.sessionMinutes<=25?3:p.sessionMinutes<=35?4:6);
 }
 if(kind==='power'){
  const skill=[pl('gk-lateral',2,20,60),pl('gk-react',2,20,60),pl('gk-balance',2,20,45),pl('gk-deadbug',2,6,60)];
  if(p.experience!=='beginner'&&p.sessionMinutes>=30){skill.unshift(pl('gk-jump',2,3,120),pl('gk-throw',2,4,90));}
  return skill.slice(0,p.sessionMinutes<=25?3:6);
 }
 if(kind==='activation')return [pl('gk-ankle',1,6,30),pl('gk-balance',1,20,30),pl('gk-rotation',1,8,30),pl('gk-react',1,20,45)];
 if(kind==='recovery')return [pl('gk-march',1,240,30),pl('gk-ankle',1,6,30),pl('gk-thoracic',1,6,30)];
 return [];
}
const titles:Record<PlanKind,string>={strength:'Fuerza de cuerpo completo',power:'Potencia y coordinación de portero',activation:'Activación ligera',recovery:'Recuperación opcional',rest:'Descanso',football:'Entrenamiento de fútbol',match:'Día de partido'};
const isDemanding=(k:PlanKind)=>k==='strength'||k==='power';
export function buildWeek(data:Data,week:string):PlanDay[]{
 const p=data.sport.profile,fixtures=matchDates(data,week);let previousGym=-10,gymCount=0;
 const today=dateKey();
 return Array.from({length:7},(_,i)=>{
  const date=addDays(week,i),read=readiness(data,date),before=fixtures.filter(d=>d>=date).sort()[0],after=fixtures.filter(d=>d<=date).sort().at(-1);
  const md=before?daysBetween(date,before):null,post=after?daysBetween(after,date):null;
  const available=p.gymDays.includes(i),football=p.footballDays.includes(i);
  let kind:PlanKind='rest',reason='',notes='';
  if(md===0){kind='match';reason='Partido programado. No se añade gimnasio.';notes='Coordina calentamiento y participación con tu cuerpo técnico.'}
  else if(football){kind='football';reason='Entrenamiento con el equipo. No se añade una sesión de gimnasio.';notes=md!==null&&md<=2?'Cerca del partido: confirma la intensidad y el volumen con el entrenador.':'Registra minutos, esfuerzo y sensaciones tras la sesión.'}
  else if(read.level==='stop'){kind='rest';reason='Molestias notificadas: se evita proponer una sesión adicional.';notes='No entrenes a través del dolor. Consulta con el entrenador o un profesional sanitario.'}
  else if(post!==null&&post<=1){kind='recovery';reason='Día posterior al partido. Prioridad a recuperar.';notes='Movilidad o paseo cómodo solo si te encuentras bien, o descanso completo.'}
  else if(md===1){kind='rest';reason='Víspera del partido: preservar frescura.';notes='Sin gimnasio añadido. La activación del equipo tiene prioridad.'}
  else if(!available){kind='rest';reason='Día no disponible para gimnasio.';notes='Descanso o actividades cotidianas a tu ritmo.'}
  else if(read.level==='caution'){kind='recovery';reason=read.reasons.join(' ');notes='Reduce trabajo extra. Si no te encuentras bien, descansa.'}
  else if(md===2){kind='activation';reason='A dos días del partido: activación breve sin fatiga añadida.';notes='Trabajo cómodo, sin llegar al fallo.'}
  else if(i-previousGym<2||gymCount>=2){kind='recovery';reason='Se conserva espacio entre sesiones de gimnasio.';notes='Este día no necesita trabajo intenso adicional.'}
  else if(md===3){
   kind=p.goal==='muscle'?'activation':'power';reason='A tres días del partido: énfasis en calidad de movimiento, sin cargas altas.';notes='Sesión conservadora, sin saltos intensos ni esfuerzos máximos.';
  }else{
   kind=gymCount===0||p.goal==='muscle'?'strength':'power';reason='Ventana disponible alejada del partido y sin sesión de fútbol.';notes=kind==='strength'?'Calentamiento progresivo y carga cómoda; termina con repeticiones en reserva.':'Calidad antes que cantidad: técnica, pausas amplias y descansos.';
  }
  if(isDemanding(kind)){previousGym=i;gymCount++}
  if((kind==='football'||kind==='match')&&read.level==='stop')notes+=' Has indicado molestias: informa al cuerpo técnico y valora la participación con un profesional sanitario.';
  if((kind==='football'||kind==='match')&&read.level==='caution')notes+=' Has registrado fatiga o esfuerzo alto: comunica tus sensaciones al cuerpo técnico.';
  const allowIncrease=read.level==='good'&&kind==='strength'&&(md===null||md>=4)&&date<=today;
  const base=template(kind,p).filter(e=>data.exercises.some(x=>x.id===e.exerciseId)).map(e=>{const rec=progression(data,e,date,allowIncrease);return {...e,load:kind==='strength'?rec.load:undefined,cue:rec.note}});
  const override=data.sport.overrides.find(o=>o.date===date);
  const applies=!!override&&override.kind===kind&&['strength','power','activation','recovery'].includes(kind)&&read.level!=='stop';
  const minutes=kind==='strength'?Math.min(p.sessionMinutes,50):kind==='power'?Math.min(p.sessionMinutes,30):kind==='activation'?15:kind==='recovery'?10:0;
  // Do not display a historical suggestion as completed if the workout log was a different session.
  const completed=data.workouts.some(w=>w.plannedDate===date&&w.end!==undefined)||data.sport.logs.some(l=>l.date===date&&(kind==='football'&&l.type==='football'||kind==='match'&&l.type==='match'));
  return {date,index:i,kind,title:applies?override!.title:titles[kind],reason,notes:applies?override!.notes:notes,minutes,exercises:applies?override!.exercises:base,readiness:read,beforeMatch:md,afterMatch:post,custom:applies,hiddenOverride:!!override&&!applies,completed,time:kind==='match'?(data.sport.matchTimes?.[week]||null):kind==='football'?(p.footballTimes?.[i]||null):['strength','power','activation','recovery'].includes(kind)?(p.gymTimes?.[i]||null):null};
 });
}
export function asRoutine(day:PlanDay):Routine{return {id:'plan-'+day.date,name:day.title,description:day.notes,plannedDate:day.date,exercises:day.exercises.map(x=>({...x}))}}
export function sportSummary(data:Data,week:string){
 const end=addDays(week,6),inWeek=(d:string)=>d>=week&&d<=end,logs=data.sport.logs.filter(l=>inWeek(l.date)),gym=data.workouts.filter(w=>inWeek(w.date)),checks=data.sport.checkIns.filter(c=>inWeek(c.date));
 const minutes=logs.reduce((n,l)=>n+l.minutes,0),rated=logs.filter(l=>l.rpe!==null),gymRated=gym.filter(w=>w.rpe!=null&&w.end!==undefined),load=rated.reduce((n,l)=>n+l.minutes*l.rpe!,0)+gymRated.reduce((n,w)=>n+Math.round(Math.max(0,(w.end!-w.start)/60000))*w.rpe!,0);
 const ratings=logs.filter(l=>l.rating!==null),sleep=checks.filter(c=>c.sleep!==null);
 return {logs,gym,checks,minutes,load,loadCount:rated.length+gymRated.length,rating:ratings.length?ratings.reduce((n,l)=>n+l.rating!,0)/ratings.length:null,sleep:sleep.length?sleep.reduce((n,c)=>n+c.sleep!,0)/sleep.length:null};
}
