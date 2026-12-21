import {useCallback,useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import type {Session} from '@supabase/supabase-js';
import {App} from './app';
import {cloudConfigured,supabase} from './supabase';
import {Button,Field,Form,Logo} from './components';
import {LockKeyhole,LoaderCircle} from 'lucide-react';
import './style.css';
function Auth(){const [session,setSession]=useState<Session|null>(null),[loading,setLoading]=useState(cloudConfigured),[pending,setPending]=useState(false),[error,setError]=useState('');useEffect(()=>{if(!supabase)return;let active=true;supabase.auth.getSession().then(({data,error})=>{if(active){setSession(data.session);setLoading(false);if(error)setError(error.message)}});const {data:sub}=supabase.auth.onAuthStateChange((_event,s)=>{setSession(s);setLoading(false)});return()=>{active=false;sub.subscription.unsubscribe()}},[]);
const logout=useCallback(async()=>{if(supabase){const {error}=await supabase.auth.signOut({scope:'local'});if(error)alert(error.message)}},[]);
if(!cloudConfigured)return <App key="local" userId={null} onLogout={()=>{}}/>;
if(loading)return <div className="auth-page"><LoaderCircle className="spin" size={32}/></div>;
if(session)return <App key={session.user.id} userId={session.user.id} userEmail={session.user.email} onLogout={logout}/>;
return <div className="auth-page"><div className="auth-card"><Logo/><div className="auth-heading"><div className="list-icon"><LockKeyhole size={24}/></div><h1>Tu espacio privado</h1><p>Inicia sesión con tu cuenta personal para ver y sincronizar tus entrenamientos.</p></div><Form onSubmit={async e=>{e.preventDefault();setError('');setPending(true);const fd=new FormData(e.currentTarget);try{const {error}=await supabase!.auth.signInWithPassword({email:String(fd.get('email')),password:String(fd.get('password'))});if(error)setError(error.message==='Invalid login credentials'?'Correo o contraseña incorrectos.':error.message)}catch(err){setError(String(err))}finally{setPending(false)}}}><Field label="Correo electrónico"><input name="email" type="email" required autoComplete="email" placeholder="tu@email.com"/></Field><Field label="Contraseña"><input name="password" type="password" required autoComplete="current-password" placeholder="Tu contraseña"/></Field>{error&&<p className="error" role="alert">{error}</p>}<Button type="submit" disabled={pending}>{pending?'Entrando…':'Iniciar sesión'}</Button></Form><p className="muted auth-note">Acceso reservado a la cuenta creada en Supabase. No hay registro público.</p></div></div>}
createRoot(document.getElementById('root')!).render(<Auth/>);
if(import.meta.env.PROD&&'serviceWorker' in navigator){window.addEventListener('load',async()=>{try{const reg=await navigator.serviceWorker.register('./sw.js');const ready=await navigator.serviceWorker.ready;const urls=performance.getEntriesByType('resource').map(e=>e.name).filter(u=>u.includes('/assets/'));(ready.active||reg.active)?.postMessage({type:'CACHE_ASSETS',urls});}catch{}})}
