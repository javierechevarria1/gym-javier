# Javier Training 2.0

Versión ampliada con un planificador para porteros de fútbol. Mantiene las rutinas, el registro de sesiones, el historial y todas las pantallas de la versión 1.0.

## PRIMERO: carga tu perfil deportivo privado

Este ZIP contiene dos elementos: la carpeta **gym-javier** con el proyecto y un archivo JSON de perfil personal separado. **Sube a GitHub solo el contenido de gym-javier, nunca el archivo de perfil privado ni tus copias de seguridad**. No se incluyen los valores corporales de tu perfil en el código público de la web.

1. Abre la app local (o inicia sesión en Supabase tras desplegarla).
2. En la pestaña **Planificador**, pulsa **Importar perfil personal**.
3. Selecciona el archivo de perfil JSON incluido al lado de la carpeta gym-javier. El perfil contiene los datos personales que proporcionaste. Confirma los ajustes y cambia el día del partido de la semana cuando lo sepas.
4. Si necesitas modificar datos más adelante, usa **Editar perfil**. También puedes registrar tu peso desde Progreso > Medidas.
5. El objetivo combinado, el nivel inicial, los días disponibles para gimnasio (lunes y jueves), la cita habitual de partido (sábado) y la duración de sesión (45 min) son decisiones iniciales conservadoras y editables; no representan una evaluación de tu nivel ni de tu disponibilidad. Cambia las que correspondan.

## NUEVO: planificador inteligente

- El calendario semanal combina fútbol, partido, fuerza, potencia, activación y recuperación. Selecciona sábado, domingo o sin partido, y la planificación se recalcula. Se tiene en cuenta también el partido de la semana anterior. Puedes navegar a la semana previa y configurar su fecha real. Las horas de fútbol, gimnasio y partido son opcionales.
- El perfil permite editar tu peso, altura, deporte, posición, objetivo principal, experiencia, disponibilidad y horario. Si actualizas tu peso, se conserva como contexto desde ese momento en las nuevas sesiones.
- Las sesiones sugeridas son editables por fecha: nombre, notas, ejercicios, series, repeticiones/segundos, descansos, carga orientativa e indicaciones. Puedes sustituir ejercicios o añadir/quitar ejercicios. El catálogo incluye ejercicios de estabilidad, coordinación, movilidad y potencia adaptables al nivel.
- Las cargas se proponen a partir de series completadas, esfuerzo y molestias registradas. No se calculan multiplicando el peso corporal; si cambia respecto a una sesión anterior, se sugiere revisar la carga y la técnica antes de progresar.
- Registra sensaciones antes de entrenar (sueño, energía, fatiga, carga muscular y dolor/molestias). Ante fatiga alta o registros exigentes recientes se ofrece trabajo más ligero; ante dolor nuevo o creciente, no se propone gimnasio adicional y se recomienda valoración profesional.
- Inicia una propuesta en la fecha prevista; al terminar podrás registrar tu esfuerzo percibido RPE (escala de 1 a 10), molestias y notas.
- Registra fútbol y partidos: duración, RPE, rendimiento percibido, paradas, goles recibidos (opcionales) y comentarios. En Mi rendimiento verás minutos, carga percibida (minutos × RPE, unidades arbitrarias), sueño, fatiga y gráficas de actividades registradas.
- La planificación se calcula con reglas transparentes y conservadoras; no requiere IA externa ni envía registros a terceros. No demuestra disponibilidad física, no diagnostica lesiones y no garantiza su prevención. El entrenador/preparador físico debe adaptar los esfuerzos y validar los ejercicios, especialmente saltos o lanzamientos. Las cifras de esfuerzo son autovaloraciones y no sustituyen medidas clínicas.

## Compatibilidad con la versión anterior

El JSON evoluciona al esquema 2. Se migran las copias del esquema 1 al abrirlas, sin borrar los registros existentes; se añaden los nuevos campos deportivos. No hay que cambiar la estructura SQL de Supabase porque continúa utilizando el campo privado data (JSONB). Haz una copia de seguridad antes de reemplazar el código, actualiza el repositorio y vuelve a desplegar. Cierra las pestañas de la versión anterior para que no escriban datos antiguos y verifica el login. Importa el perfil por separado; **no hace falta reiniciar tu historial**.

Orientación técnica de planificación: FIFA Training Centre, [preparación semanal del portero](https://www.fifatrainingcentre.com/en/environment/good-practice/goalkeeper-practice-liverpool.php) y [calentamiento específico](https://inside.fifa.com/news/a-goalkeeper-s-guide-to-warming-up); ACSM, [principios de progresión en entrenamiento de fuerza](https://pubmed.ncbi.nlm.nih.gov/19204579/). Las reglas de esta aplicación son propuestas conservadoras propias para uso personal; no reproducen un programa de élite ni prescriben una rehabilitación.

Aplicación web progresiva (PWA) personal de gimnasio, en español, adaptada a móvil y ordenador. Código hecho con React, TypeScript, Vite, Tailwind CSS y Supabase. No lleva publicidad, suscripciones ni datos personales de ejemplo.

## 1. Qué puedes hacer

- Crear, modificar y borrar rutinas; añadir ejercicios personalizados y especificar series, repeticiones/segundos y descansos.
- Registrar entrenamientos con peso, repeticiones, series completadas, temporizador, duración y notas. Se recuperan los valores del último entrenamiento del ejercicio.
- Consultar calendario, historial, volumen levantado (peso × repeticiones), cargas máximas y récords.
- Registrar peso corporal, cintura, pecho y brazo; ver gráficas según la fecha.
- Guardar fotos de progreso privadas, comprimidas al subirlas.
- Llevar un diario de alimentación con notas y valores nutricionales opcionales, sin objetivos dietéticos automáticos.
- Crear objetivos y marcarlos como completados.
- Exportar e importar una copia JSON de todos tus datos, incluidas las fotos.

## 2. Pruébala primero en tu PC

Necesitas Node.js 22 (última versión de la rama 22) o 24, y npm. Descomprime este ZIP y abre la carpeta en VS Code o IntelliJ.

En una terminal dentro de la carpeta que contiene package.json:

    npm ci
    npm run dev

Abre la dirección que aparece (normalmente http://127.0.0.1:5173).

Para usarla desde el móvil conectado a la misma red Wi-Fi, abre la dirección LAN que muestra Vite (por ejemplo, http://192.168.1.50:5173). Si el móvil no puede conectar, permite Node/Vite a través del firewall de Windows en redes privadas. El acceso por IP HTTP funciona para desarrollo, pero la instalación PWA se recomienda en HTTPS (como Vercel) o localhost.

Si todavía no configuraste Supabase, el modo local guarda los datos solo en tu navegador con IndexedDB. No hay inicio de sesión ni sincronización en ese modo. Pruébalo en tu propio dispositivo, no en un ordenador compartido. Puedes exportar una copia desde Ajustes antes de activar la nube.

Comprobaciones del proyecto:

    npm run test
    npm run build
    npm run preview

La última orden sirve dist/ mediante un servidor local. Para probar la instalación PWA, utiliza el build de producción.

## 3. Configura Supabase (necesario para sincronizar entre móvil y PC)

1. Crea un proyecto en https://supabase.com/dashboard. Conserva la contraseña de su base de datos en un lugar seguro; no la necesitas en la app.
2. En SQL Editor, ejecuta el contenido de **supabase/schema.sql**. Crea la tabla gym_state y habilita Row Level Security (RLS): solo el usuario autenticado propietario de una fila puede leerla o guardarla.
3. En Authentication, asegúrate de que Email/Password está habilitado. Desactiva los registros públicos de usuarios (Allow new users to sign up). Consulta la configuración de autenticación en el panel. Crea tu cuenta en Authentication > Users > Add user / Create user, con tu email y una contraseña fuerte. Marca la cuenta como confirmada si el panel ofrece esa opción. Comprueba que eres el único usuario creado y que no hay registro público.
4. En los datos de conexión/API de tu proyecto, copia:
   - Project URL (https://...supabase.co).
   - Publishable key (sb_publishable_...) o la antigua anon public key.
   **Nunca uses service_role, secret key ni la contraseña de la BD en el frontend.**
5. Copia .env.example como .env.local (en Windows puedes crear ese fichero a mano). Sustituye sus dos valores:

    VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
    VITE_SUPABASE_ANON_KEY=TU_CLAVE_PUBLICA_ANON_O_PUBLISHABLE

6. Reinicia npm run dev. Aparecerá la pantalla privada de acceso. Inicia sesión con tu usuario.
7. Si habías probado la versión local y guardaste una copia, entra en Ajustes > Importar copia y selecciona el JSON. No se mezcla automáticamente para evitar sobrescribir registros.
8. En dos navegadores/dispositivos con la misma cuenta, registra una actividad, espera a que indique «Sincronizado» y comprueba que aparece en el otro al volver a enfocarlo o tras unos segundos.

**Privacidad:** el código frontend puede contener la clave pública de Supabase una vez compilado. Es normal: la seguridad depende de la autenticación y de las políticas RLS incluidas. El registro de usuarios debe permanecer desactivado; la app no incluye registro público. El código no incluye tus datos ni contraseña. La app no guarda permanentemente en el dispositivo una copia del perfil en modo nube, pero la sesión de acceso se conserva en ese navegador; cierra sesión en dispositivos compartidos. Las fotos y los datos están en la propia tabla privada, como datos JSON; no se suben a un bucket público.

**Sincronización:** se envían cambios tras un breve intervalo y se consulta la nube aproximadamente cada 12 segundos o al recuperar el foco/conexión. Si dos dispositivos guardan cambios al mismo tiempo, el control de revisión detecta el conflicto y pide elegir la versión; exporta tu versión antes si quieres conservarla. No se fusionan automáticamente. Si no hay internet y la sesión ya está abierta, puedes seguir registrando mientras la app permanezca abierta y reintentar al recuperar conexión. No cierres la pestaña con cambios pendientes: exporta una copia. En modo nube no está garantizada la reapertura offline. La PWA almacena sus archivos estáticos, no la base de datos privada.

Las imágenes se convierten a JPEG (hasta 1.000 px, alrededor de 360 KB máximo por imagen) y se incluyen en la copia JSON. Es una arquitectura pensada para uso personal con un número moderado de fotos. Si acumulas muchas, conviene migrarlas a un bucket privado de Supabase Storage. Los límites y tarifas de alojamiento dependen de tu plan.

## 4. Sube el código a tu GitHub

Recomendación: repositorio privado llamado javier-training. No subas .env.local, node_modules ni dist; .gitignore ya los excluye. Nunca publiques una copia JSON personal.

Crea el repositorio vacío en https://github.com/new, con la opción Private. Ejecuta las órdenes desde gym-javier, no desde la carpeta que contiene el archivo de perfil privado. En la terminal dentro de la carpeta descomprimida, ejecuta:

    git init
    git add .
    git commit -m "Primera versión de Javier Training"
    git branch -M main
    git remote add origin https://github.com/TU_USUARIO/javier-training.git
    git push -u origin main

Si usas GitHub Desktop, puedes añadir esa carpeta como repositorio y publicarla como privada. Alternativamente, carga los archivos del proyecto desde GitHub, incluyendo las carpetas src, public, supabase y los archivos de configuración (no solo package.json).

## 5. Publica en internet: Vercel recomendado

GitHub guarda el código. Vercel aloja y sirve la web; Supabase autentica y conserva datos.

1. En https://vercel.com importa tu repositorio de GitHub. Autoriza el acceso únicamente al repositorio de la app si el flujo lo permite.
2. El framework es Vite. El build es npm run build y el directorio de salida es dist. Está incluido vercel.json.
3. Antes de desplegar, añade las siguientes variables de entorno de proyecto, con los valores públicos de la sección 3:
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
4. Pulsa Deploy. Cuando termine, copia la URL HTTPS; es la misma que debes abrir desde el móvil y el PC.
5. Si añadiste o cambiaste variables después del despliegue, vuelve a desplegar. Debería aparecer la pantalla de login y no el modo local.

La URL de la pantalla de login puede ser accesible desde internet, pero tus registros no lo son si las políticas RLS y la cuenta están correctamente configuradas.

### Alternativa: GitHub Pages

El repositorio incluye .github/workflows/deploy.yml. Esta vía solo funciona si tu cuenta/repo admite Pages y la configuración de despliegue.

En Settings > Secrets and variables > Actions, añade los dos Repository secrets con los nombres anteriores. En Settings > Pages, selecciona GitHub Actions como Source. Ejecuta el workflow Deploy to GitHub Pages desde Actions (workflow_dispatch) o vuelve a hacer push a main. Abre la URL que aparece al finalizar.

GitHub Pages no proporciona una base de datos: Supabase sigue siendo imprescindible. En GitHub Free, Pages suele requerir un repositorio público, mientras que los privados necesitan un plan compatible. Si quieres conservar el código en un repo privado, utiliza Vercel u otro alojamiento compatible. No debes confiar en que el código estático sea imposible de inspeccionar; la seguridad de registros viene del backend.

## 6. Instala en el móvil y PC

Abre la URL HTTPS publicada e inicia sesión con la misma cuenta en todos tus dispositivos.

- Android, Chrome: menú ⋮ > Instalar aplicación o Añadir a pantalla de inicio.
- iPhone, Safari: botón Compartir > Añadir a pantalla de inicio.
- Ordenador, Chrome/Edge: icono de instalación en la barra de direcciones o menú de instalación de sitios/aplicaciones.

El nombre y el icono serán Javier Training / JT Gym. No hace falta publicar en Google Play ni App Store.

## 7. Estructura

    src/                 Aplicación React y estilos
      model.ts            Tipos, funciones, catálogo y validación de copias
      persistence.ts      Guardado local, sincronización y conflictos
      supabase.ts         Cliente Supabase
      main.tsx            Acceso privado y arranque PWA
      app.tsx             Navegación y estado de la aplicación
      pages.tsx           Pantallas y formularios
      components.tsx      Componentes compartidos
      style.css           Diseño adaptable
    public/              Iconos, manifest y service worker
    supabase/schema.sql   Base de datos y permisos
    tests/               Pruebas automáticas del modelo
    .github/workflows/    Despliegue opcional con GitHub Pages

## 8. Documentación oficial

- Supabase, gestión de usuarios y RLS: https://supabase.com/docs/guides/auth/managing-user-data
- Supabase, autenticación por contraseña: https://supabase.com/docs/guides/auth/passwords
- Vercel, variables de entorno: https://vercel.com/docs/environment-variables/managing-environment-variables
- GitHub Pages, publicación: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Verificación y alcance

Se incluyen 12 pruebas automáticas: datos iniciales, generación de sesiones, volumen, marcas, recuperación de datos previos, validación de importaciones, migración del esquema, calendario, transición de partido, fatiga y molestias, cargas y sesiones planificadas, y estadísticas deportivas. El proyecto compila con TypeScript y Vite. También se comprobó el flujo de rutinas, entrenamiento, medidas, nutrición, objetivos y almacenamiento local en una simulación DOM. El navegador gráfico disponible en el entorno de creación no pudo iniciar, por lo que la prueba integral visual debe realizarse en tu dispositivo. La sincronización real solo puede validarse tras crear tu proyecto Supabase y configurar las dos variables. El repositorio y el alojamiento son responsabilidad de tu cuenta; no se han creado por ti.
