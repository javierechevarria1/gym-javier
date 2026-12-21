import {useCallback,useEffect,useRef,useState} from 'react';
import {initialData,validateData,type Data} from './model';
import {supabase} from './supabase';
const TABLE='gym_state';
type Remote={revision:number;data:unknown};
type Conflict={remote:Data;revision:number};
async function db(){return new Promise<IDBDatabase>((resolve,reject)=>{const open=indexedDB.open('javier-training',1);open.onupgradeneeded=()=>open.result.createObjectStore('state');open.onsuccess=()=>resolve(open.result);open.onerror=()=>reject(open.error);})}
async function localGet(){const database=await db();return new Promise<Data|null>((resolve,reject)=>{const tx=database.transaction('state','readonly');const req=tx.objectStore('state').get('local');req.onsuccess=()=>{try{resolve(req.result?validateData(req.result):null)}catch(e){reject(e)}};req.onerror=()=>reject(req.error);tx.oncomplete=()=>database.close();})}
async function localSet(value:Data){const database=await db();return new Promise<void>((resolve,reject)=>{const tx=database.transaction('state','readwrite');tx.objectStore('state').put(value,'local');tx.oncomplete=()=>{database.close();resolve()};tx.onerror=()=>{database.close();reject(tx.error)}})}
async function fetchRemote(userId:string){const {data,error}=await supabase!.from(TABLE).select('revision,data').eq('user_id',userId).maybeSingle();if(error)throw error;return data as Remote|null;}
export type Status='loading'|'local'|'saved'|'saving'|'error'|'conflict';
const errorText=(e:unknown)=>typeof e==='object'&&e&&'message' in e?String(e.message):String(e);
export function useGymData(userId:string|null){
 const [data,setData]=useState<Data>(initialData),[status,setStatus]=useState<Status>('loading'),[message,setMessage]=useState(''),[conflict,setConflict]=useState<Conflict|null>(null),[ready,setReady]=useState(false);
 const current=useRef(data),revision=useRef(0),dirty=useRef(false),busy=useRef(false),conflicted=useRef(false),serial=useRef(0),mounted=useRef(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const replace=useCallback((value:Data)=>{current.current=value;setData(value)},[]);
 const load=useCallback(async()=>{setStatus('loading');setReady(false);setMessage('');try{
   if(userId){let remote=await fetchRemote(userId);if(!remote){const value=initialData();const {error}=await supabase!.from(TABLE).insert({user_id:userId,revision:0,data:value});if(error&&error.code!=='23505')throw error;remote=await fetchRemote(userId);if(!remote)throw new Error('No se pudo crear tu espacio privado.');}
    if(!mounted.current)return;revision.current=remote.revision;replace(validateData(remote.data));setStatus('saved');
   }else{const value=await localGet();if(!mounted.current)return;replace(value??initialData());setStatus('local');}
   dirty.current=false;conflicted.current=false;setConflict(null);setReady(true);
 }catch(e){if(mounted.current){setStatus('error');setMessage(errorText(e));}}},[userId,replace]);
 const flush=useCallback(async()=>{if(!mounted.current||busy.current||!dirty.current||conflicted.current)return;busy.current=true;const snapshot=current.current,version=serial.current;setStatus('saving');try{
   if(userId){const next=revision.current+1;const {data:updated,error}=await supabase!.from(TABLE).update({data:snapshot,revision:next,updated_at:new Date().toISOString()}).eq('user_id',userId).eq('revision',revision.current).select('revision').maybeSingle();if(error)throw error;
    if(!updated){const remote=await fetchRemote(userId);if(!remote)throw new Error('No se encontró la copia en la nube.');if(!mounted.current)return;conflicted.current=true;setConflict({remote:validateData(remote.data),revision:remote.revision});setStatus('conflict');return;}revision.current=next;
   }else await localSet(snapshot);
   if(!mounted.current)return;if(version===serial.current){dirty.current=false;setStatus(userId?'saved':'local');setMessage('');}else setStatus('saving');
 }catch(e){if(mounted.current){setStatus('error');setMessage(errorText(e));}}finally{busy.current=false;if(mounted.current&&dirty.current&&!conflicted.current&&version!==serial.current){if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>void flush(),300);}}},[userId]);
 const refresh=useCallback(async()=>{if(!userId||!mounted.current||busy.current||dirty.current||conflicted.current)return;busy.current=true;const before=serial.current;try{const remote=await fetchRemote(userId);if(remote&&mounted.current&&!dirty.current&&serial.current===before){if(remote.revision>revision.current){revision.current=remote.revision;replace(validateData(remote.data));}setStatus('saved');setMessage('');}}catch(e){if(mounted.current){setStatus('error');setMessage(errorText(e));}}finally{busy.current=false;if(dirty.current&&!conflicted.current&&mounted.current)void flush();}},[userId,replace,flush]);
 useEffect(()=>{mounted.current=true;void load();return()=>{mounted.current=false;if(timer.current)clearTimeout(timer.current)}},[load]);
 useEffect(()=>{if(!ready)return;const tick=()=>{if(dirty.current&&!conflicted.current)void flush();else void refresh()};const interval=setInterval(tick,12000);window.addEventListener('focus',tick);window.addEventListener('online',tick);const exit=(e:BeforeUnloadEvent)=>{if(dirty.current){e.preventDefault();e.returnValue=''}};window.addEventListener('beforeunload',exit);return()=>{clearInterval(interval);window.removeEventListener('focus',tick);window.removeEventListener('online',tick);window.removeEventListener('beforeunload',exit)}},[ready,flush,refresh]);
 function mutate(update:Data|((d:Data)=>Data)){const next=typeof update==='function'?update(current.current):update;replace(next);dirty.current=true;serial.current++;if(!conflicted.current){setStatus('saving');if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>void flush(),250)}}
 function resolveConflict(keepLocal:boolean){if(!conflict)return;revision.current=conflict.revision;conflicted.current=false;setConflict(null);if(keepLocal){serial.current++;dirty.current=true;void flush()}else{replace(conflict.remote);dirty.current=false;setStatus('saved');setMessage('')}}
 return {data,status,message,conflict,ready,mutate,resolveConflict,load,flush,retry:()=>dirty.current?flush():refresh(),hasUnsaved:()=>dirty.current};
}
