import {defaultSport,validateSport,validPlannedExercise,type SportState} from './sport-model.ts';
export type Exercise = { id: string; name: string; group: string; type: 'weight'|'bodyweight'|'time'; cue?:string; };
export type PlanExercise = {exerciseId: string; sets: number; reps: number; rest: number; load?:number|null; cue?:string};
export type Routine = {id:string; name:string; description:string; exercises:PlanExercise[]; plannedDate?:string};
export type SetEntry = {id:string; reps:number|null; weight:number|null; done:boolean};
export type WorkoutExercise = {exerciseId:string; name:string; type:Exercise['type']; rest:number; sets:SetEntry[]; group?:string; cue?:string};
export type Workout = {id:string; routineId?:string; name:string; date:string; start:number; end?:number; notes:string; exercises:WorkoutExercise[]; plannedDate?:string; rpe?:number|null; discomfort?:string; bodyWeightAtStart?:number};
export type BodyEntry = {id:string; date:string; weight:number|null; waist:number|null; chest:number|null; arm:number|null; notes:string};
export type Photo = {id:string; date:string; title:string; image:string};
export type Meal = {id:string; date:string; name:string; calories:number|null; protein:number|null; carbs:number|null; fat:number|null; notes:string};
export type Goal = {id:string; title:string; details:string; date:string; done:boolean};
export type Data = {schema:2; sport:SportState; profile:{name:string}; exercises:Exercise[]; routines:Routine[]; workouts:Workout[]; active:Workout|null; body:BodyEntry[]; photos:Photo[]; meals:Meal[]; goals:Goal[]};
export const uid = () => crypto.randomUUID();
export function dateKey(d = new Date()) {return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function formatDate(d:string, options:Intl.DateTimeFormatOptions={day:'numeric',month:'short'}) {return new Date(d+'T12:00:00').toLocaleDateString('es-ES',options)}
export function number(v:number, max=1){return v.toLocaleString('es-ES',{maximumFractionDigits:max})}
export function normalizeNumber(value:string) {const n=Number(value.replace(',','.'));return value.trim()!==''&&Number.isFinite(n)&&n>=0?n:null;}
export const catalog:Exercise[] = [
  ['bench','Press banca','Pecho','weight'],['incline','Press inclinado con mancuernas','Pecho','weight'],['fly','Aperturas','Pecho','weight'],['pulldown','Jalón al pecho','Espalda','weight'],['row','Remo con barra','Espalda','weight'],['rowcable','Remo en polea','Espalda','weight'],['pullup','Dominadas','Espalda','bodyweight'],['shoulder','Press militar','Hombro','weight'],['lateral','Elevaciones laterales','Hombro','weight'],['rear','Pájaros con mancuernas','Hombro','weight'],['curl','Curl de bíceps','Bíceps','weight'],['hammer','Curl martillo','Bíceps','weight'],['triceps','Extensión de tríceps en polea','Tríceps','weight'],['dips','Fondos','Tríceps','bodyweight'],['squat','Sentadilla','Pierna','weight'],['press','Prensa de piernas','Pierna','weight'],['rdl','Peso muerto rumano','Pierna','weight'],['legcurl','Curl femoral','Pierna','weight'],['legext','Extensión de cuádriceps','Pierna','weight'],['calf','Elevación de gemelos','Pierna','weight'],['hip','Hip thrust','Glúteos','weight'],['lunge','Zancadas','Pierna','weight'],['plank','Plancha','Core','time'],['crunch','Crunch abdominal','Core','bodyweight'],['pushup','Flexiones','Pecho','bodyweight'],['bike','Bicicleta estática','Cardio','time'],['treadmill','Cinta de correr','Cardio','time'],['jump','Saltos al cajón','Explosividad','bodyweight'],
].map(([id,name,group,type])=>({id,name,group,type:type as Exercise['type']}));
export const goalkeeperCatalog:Exercise[]=[
 {id:'gk-goblet',name:'Sentadilla goblet',group:'Pierna',type:'weight',cue:'Sujeta la carga cerca del pecho. Baja de forma controlada y mantén los pies firmes; usa una profundidad cómoda.'},
 {id:'gk-split',name:'Sentadilla dividida',group:'Pierna',type:'bodyweight',cue:'Apoya ambos pies, baja de forma controlada y mantén el equilibrio. Repeticiones por lado.'},
 {id:'gk-pallof',name:'Press Pallof en polea',group:'Core',type:'weight',cue:'Coloca la polea a la altura del pecho; extiende los brazos sin girar el tronco. Repeticiones por lado.'},
 {id:'gk-deadbug',name:'Dead bug',group:'Core',type:'bodyweight',cue:'Tumbado boca arriba, extiende brazo y pierna contraria sin arquear la espalda; alterna lados.'},
 {id:'gk-sideplank',name:'Plancha lateral',group:'Core',type:'time',cue:'Apoya antebrazo y rodillas o pies. Mantén el cuerpo alineado. Tiempo por cada lado.'},
 {id:'gk-balance',name:'Equilibrio a una pierna',group:'Estabilidad',type:'time',cue:'Cerca de un apoyo estable, mantén el equilibrio con la rodilla ligeramente flexionada. Tiempo por lado.'},
 {id:'gk-lateral',name:'Desplazamiento lateral técnico',group:'Agilidad',type:'time',cue:'En espacio despejado, pasos cortos laterales a intensidad cómoda, sin frenadas bruscas.'},
 {id:'gk-react',name:'Reacción con pelota',group:'Coordinación',type:'time',cue:'Con un compañero o una pared segura, recibe lanzamientos suaves y controlados, sin lanzarte al suelo.'},
 {id:'gk-ankle',name:'Movilidad de tobillo',group:'Movilidad',type:'bodyweight',cue:'Avanza la rodilla suavemente sobre el pie sin despegar el talón. Repeticiones por lado, sin dolor.'},
 {id:'gk-thoracic',name:'Rotación torácica suave',group:'Movilidad',type:'bodyweight',cue:'Gira el tronco dentro de un rango cómodo y respira con tranquilidad. Repeticiones por lado.'},
 {id:'gk-hip',name:'Puente de glúteos',group:'Glúteos',type:'bodyweight',cue:'Desde el suelo eleva la pelvis de forma controlada, sin arquear la zona lumbar.'},
 {id:'gk-rotation',name:'Rotación externa con banda',group:'Hombro',type:'bodyweight',cue:'Usa resistencia ligera, codo cerca del cuerpo y movimiento controlado. Repeticiones por lado.'},
 {id:'gk-march',name:'Marcha suave y movilidad',group:'Movilidad',type:'time',cue:'Camina a ritmo cómodo; mantén una respiración tranquila. No fuerces el movimiento.'},
 {id:'gk-jump',name:'Salto vertical de baja amplitud',group:'Explosividad',type:'bodyweight',cue:'Solo con técnica aprendida y supervisión: salta bajo, aterriza suave y descansa. Detén la serie si pierdes control.'},
 {id:'gk-throw',name:'Pase de balón medicinal ligero',group:'Explosividad',type:'bodyweight',cue:'Solo con espacio y supervisión adecuados: pase controlado y rápido desde el pecho, sin buscar carga máxima.'}
];
export const exerciseCues:Record<string,string>={bench:'Pies apoyados, baja la barra con control. Emplea soportes de seguridad o un compañero.',rowcable:'Mantén el tronco estable, lleva los codos hacia atrás sin tirar con la espalda baja.',pulldown:'Tira hacia la parte alta del pecho sin balancearte; sube despacio.',rdl:'Bisagra de cadera con espalda neutra y carga próxima al cuerpo. No fuerces el rango.',press:'Ajusta el respaldo y controla el recorrido; no bloquees las rodillas.',hip:'Mantén la pelvis estable y evita arquear la espalda.',lateral:'Eleva las mancuernas suavemente con una carga que controles.',pushup:'Mantén el tronco alineado y usa una variante elevada si lo necesitas.',bike:'Pedalea a un ritmo cómodo durante el tiempo previsto.',calf:'Sube y baja los talones con control, cerca de un apoyo estable.'};
export function mergedCatalog(existing:Exercise[]):Exercise[]{const extra=[...catalog,...goalkeeperCatalog].map(e=>({...e,cue:e.cue||exerciseCues[e.id]}));return [...existing.map(e=>({...e,cue:e.cue||extra.find(x=>x.id===e.id)?.cue})),...extra.filter(e=>!existing.some(x=>x.id===e.id))]}
export function initialData():Data {return {schema:2,sport:defaultSport(),profile:{name:'Javier'},exercises:mergedCatalog([]),routines:[],workouts:[],active:null,body:[],photos:[],meals:[],goals:[]}}
export const groups=['Pecho','Espalda','Hombro','Bíceps','Tríceps','Pierna','Glúteos','Core','Cardio','Explosividad','Movilidad','Estabilidad','Agilidad','Coordinación','Otro'];
export function profileWeight(data:Data){const last=[...data.body].filter(x=>x.weight!==null&&x.date<=dateKey()).sort((a,b)=>b.date.localeCompare(a.date))[0];const p=data.sport.profile;return last&&(!p.weightUpdated||last.date>p.weightUpdated)?last.weight!:p.weight;}
export function makeWorkout(routine:Routine|undefined,data:Data):Workout {
 const exercises=(routine?.exercises||[]).flatMap(plan=>{const e=data.exercises.find(item=>item.id===plan.exerciseId);if(!e)return [];
 const previous=data.workouts.slice().sort((a,b)=>(b.end||0)-(a.end||0)).find(w=>w.exercises.some(x=>x.exerciseId===e.id))?.exercises.find(x=>x.exerciseId===e.id);
 return [{exerciseId:e.id,name:e.name,type:e.type,rest:plan.rest,group:e.group,cue:[e.cue,plan.cue].filter(Boolean).join(' '),sets:Array.from({length:plan.sets},(_,i)=>({id:uid(),reps:routine?.plannedDate?plan.reps:(previous?.sets[i]?.reps??plan.reps),weight:e.type==='weight'?(routine?.plannedDate?(plan.load??null):(previous?.sets[i]?.weight??null)):null,done:false}))}];
 });
 return {id:uid(),routineId:routine?.id,name:routine?.name||'Entrenamiento libre',date:dateKey(),start:Date.now(),notes:'',plannedDate:routine?.plannedDate,bodyWeightAtStart:profileWeight(data)||undefined,exercises};
}
export function volume(w:Workout){return w.exercises.reduce((total,e)=>total+e.sets.filter(s=>s.done).reduce((sum,s)=>sum+(s.weight??0)*(s.reps??0),0),0)}
export function setsCount(w:Workout){return w.exercises.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0)}
export function bestWeight(w:Workout,exerciseId:string){const weights=w.exercises.filter(e=>e.exerciseId===exerciseId).flatMap(e=>e.sets.filter(s=>s.done&&s.weight!==null).map(s=>s.weight!));return weights.length?Math.max(...weights):null}
export function weekDates(){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return Array.from({length:7},(_,i)=>{const copy=new Date(d);copy.setDate(d.getDate()+i);return dateKey(copy)})}
export const downloadData=(data:Data)=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='javier-training-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
const isObject=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const str=(v:unknown):v is string=>typeof v==='string';
const integer=(v:unknown,min:number,max:number)=>Number.isInteger(v)&&Number(v)>=min&&Number(v)<=max;
const nullableNumber=(v:unknown)=>v===null||(typeof v==='number'&&Number.isFinite(v)&&v>=0);
const validDate=(v:unknown)=>str(v)&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(new Date(v+'T12:00:00').getTime());
const validType=(v:unknown)=>v==='weight'||v==='bodyweight'||v==='time';
const arrayOf=(v:unknown,fn:(x:unknown)=>boolean)=>Array.isArray(v)&&v.every(fn);
const validSet=(v:unknown)=>isObject(v)&&str(v.id)&&nullableNumber(v.reps)&&nullableNumber(v.weight)&&typeof v.done==='boolean';
const validWExercise=(v:unknown)=>isObject(v)&&str(v.exerciseId)&&str(v.name)&&validType(v.type)&&integer(v.rest,0,3600)&&arrayOf(v.sets,validSet)&&(v.cue===undefined||str(v.cue))&&(v.group===undefined||str(v.group));
const validWorkout=(v:unknown)=>isObject(v)&&str(v.id)&&str(v.name)&&validDate(v.date)&&typeof v.start==='number'&&Number.isFinite(v.start)&&(v.end===undefined||typeof v.end==='number'&&Number.isFinite(v.end))&&str(v.notes)&&arrayOf(v.exercises,validWExercise)&&(v.plannedDate===undefined||validDate(v.plannedDate))&&(v.rpe===undefined||v.rpe===null||integer(v.rpe,1,10))&&(v.discomfort===undefined||str(v.discomfort))&&(v.bodyWeightAtStart===undefined||nullableNumber(v.bodyWeightAtStart));
export function validateData(input:unknown):Data {
 if(!isObject(input)||(input.schema!==1&&input.schema!==2)||!isObject(input.profile)||!str(input.profile.name)||
 !arrayOf(input.exercises,x=>isObject(x)&&str(x.id)&&str(x.name)&&str(x.group)&&validType(x.type)&&(x.cue===undefined||str(x.cue)))||
 !arrayOf(input.routines,x=>isObject(x)&&str(x.id)&&str(x.name)&&str(x.description)&&arrayOf(x.exercises,validPlannedExercise)&&(x.plannedDate===undefined||validDate(x.plannedDate)))||
 !arrayOf(input.workouts,validWorkout)||!(input.active===null||validWorkout(input.active))||
 !arrayOf(input.body,x=>isObject(x)&&str(x.id)&&validDate(x.date)&&nullableNumber(x.weight)&&nullableNumber(x.waist)&&nullableNumber(x.chest)&&nullableNumber(x.arm)&&str(x.notes))||
 !arrayOf(input.photos,x=>isObject(x)&&str(x.id)&&validDate(x.date)&&str(x.title)&&str(x.image)&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x.image)&&x.image.length<600000)||
 !arrayOf(input.meals,x=>isObject(x)&&str(x.id)&&validDate(x.date)&&str(x.name)&&nullableNumber(x.calories)&&nullableNumber(x.protein)&&nullableNumber(x.carbs)&&nullableNumber(x.fat)&&str(x.notes))||
 !arrayOf(input.goals,x=>isObject(x)&&str(x.id)&&str(x.title)&&str(x.details)&&validDate(x.date)&&typeof x.done==='boolean'))throw new Error('El archivo no tiene el formato de copia de Javier Training.');
 const original=input as unknown as Data;return {...original,schema:2,sport:input.schema===1?defaultSport():validateSport(input.sport),exercises:mergedCatalog(original.exercises)};
}
export async function compressPhoto(file:File):Promise<string>{
 if(!file.type.startsWith('image/')||file.size>25*1024*1024)throw new Error('Selecciona una imagen de hasta 25 MB.');
 const url=URL.createObjectURL(file);
 try {const img=new Image();img.src=url;await img.decode();const canvas=document.createElement('canvas'),scale=Math.min(1,1000/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));const ctx=canvas.getContext('2d');if(!ctx)throw new Error('No se pudo procesar la foto.');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);let quality=.82,result=canvas.toDataURL('image/jpeg',quality);while(result.length>480000&&quality>.35){quality-=.1;result=canvas.toDataURL('image/jpeg',quality)}if(result.length>480000)throw new Error('La imagen es demasiado compleja. Prueba con otra.');return result;}finally{URL.revokeObjectURL(url);}
}
