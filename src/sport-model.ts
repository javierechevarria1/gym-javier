/** Persisted sports data. Day indices are Monday=0 ... Sunday=6. */
export type SportGoal='muscle'|'goalkeeper'|'combined';
export type Experience='beginner'|'intermediate'|'advanced';
export type PlanKind='strength'|'power'|'activation'|'recovery'|'rest'|'football'|'match';
export type MatchDay=5|6|null;
export type SportProfile={weight:number;height:number;sport:string;position:string;goal:SportGoal;experience:Experience;footballDays:number[];gymDays:number[];defaultMatchDay:MatchDay;sessionMinutes:number;weightUpdated:string;footballTimes?:Record<string,string>;gymTimes?:Record<string,string>};
export type CheckIn={date:string;sleep:number|null;energy:number;fatigue:number;soreness:number;pain:boolean;notes:string};
export type SportLog={id:string;date:string;type:'football'|'match';minutes:number;rpe:number|null;rating:number|null;saves:number|null;conceded:number|null;notes:string;discomfort:string};
export type PlannedExercise={exerciseId:string;sets:number;reps:number;rest:number;load?:number|null;cue?:string};
export type PlanOverride={date:string;kind:PlanKind;title:string;notes:string;exercises:PlannedExercise[]};
export type SportState={profile:SportProfile;matches:Record<string,MatchDay>;matchTimes?:Record<string,string>;checkIns:CheckIn[];logs:SportLog[];overrides:PlanOverride[]};
export const defaultSport=():SportState=>({profile:{weight:0,height:0,sport:'Fútbol',position:'Portero',goal:'combined',experience:'beginner',footballDays:[],gymDays:[],defaultMatchDay:null,sessionMinutes:45,weightUpdated:''},matches:{},checkIns:[],logs:[],overrides:[]});
const object=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const text=(x:unknown):x is string=>typeof x==='string';
const between=(x:unknown,a:number,b:number)=>typeof x==='number'&&Number.isFinite(x)&&x>=a&&x<=b;
const int=(x:unknown,a:number,b:number)=>between(x,a,b)&&Number.isInteger(x);
const date=(x:unknown)=>text(x)&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(Date.parse(x+'T12:00:00Z'));
const dayList=(x:unknown)=>Array.isArray(x)&&x.every(d=>int(d,0,6))&&new Set(x).size===x.length;
const time=(x:unknown)=>text(x)&&(x===''||/^([01]\d|2[0-3]):[0-5]\d$/.test(x));
const times=(x:unknown)=>x===undefined||(object(x)&&Object.entries(x).every(([d,v])=>/^[0-6]$/.test(d)&&time(v)));
const match=(x:unknown)=>x===5||x===6||x===null;
const kinds=['strength','power','activation','recovery','rest','football','match'];
const arr=(x:unknown,p:(v:unknown)=>boolean)=>Array.isArray(x)&&x.every(p);
const optNumber=(x:unknown,a:number,b:number)=>x===null||between(x,a,b);
export const validPlannedExercise=(x:unknown)=>object(x)&&text(x.exerciseId)&&int(x.sets,1,30)&&int(x.reps,1,3600)&&int(x.rest,0,3600)&&(x.load===undefined||optNumber(x.load,0,10000))&&(x.cue===undefined||text(x.cue));
export function validateSport(x:unknown):SportState {
 if(!object(x)||!object(x.profile)||!object(x.matches))throw Error('Perfil deportivo no válido.');
 const p=x.profile;
 if(!(p.weight===0||between(p.weight,1,500))||!(p.height===0||between(p.height,50,260))||!text(p.sport)||!text(p.position)||!['muscle','goalkeeper','combined'].includes(String(p.goal))||!['beginner','intermediate','advanced'].includes(String(p.experience))||!dayList(p.footballDays)||!dayList(p.gymDays)||!match(p.defaultMatchDay)||!times(p.footballTimes)||!times(p.gymTimes)||!int(p.sessionMinutes,10,180)||!(p.weightUpdated===''||date(p.weightUpdated))||
 (x.matchTimes!==undefined&&(!object(x.matchTimes)||!Object.entries(x.matchTimes).every(([d,v])=>date(d)&&time(v))))||
 !Object.entries(x.matches).every(([d,v])=>date(d)&&new Date(d+'T12:00:00Z').getUTCDay()===1&&match(v))||
 !arr(x.checkIns,c=>object(c)&&date(c.date)&&optNumber(c.sleep,0,24)&&int(c.energy,1,5)&&int(c.fatigue,1,5)&&int(c.soreness,1,5)&&typeof c.pain==='boolean'&&text(c.notes))||
 !arr(x.logs,l=>object(l)&&text(l.id)&&date(l.date)&&(l.type==='football'||l.type==='match')&&int(l.minutes,1,360)&&optNumber(l.rpe,1,10)&&optNumber(l.rating,1,5)&&optNumber(l.saves,0,1000)&&optNumber(l.conceded,0,1000)&&text(l.notes)&&text(l.discomfort))||
 !arr(x.overrides,o=>object(o)&&date(o.date)&&kinds.includes(String(o.kind))&&text(o.title)&&text(o.notes)&&arr(o.exercises,validPlannedExercise)))throw Error('Los datos deportivos de la copia no son válidos.');
 return x as SportState;
}
