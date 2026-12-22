(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=a(s);fetch(s.href,o)}})();const ye={APP_VERSION:"1.0.0",SCHEMA_VERSION:2,SUPABASE_URL:"https://orgkaqcxqgrxmcvvatxc.supabase.co",SUPABASE_ANON_KEY:"sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO",INTERNAL_EMAIL_DOMAIN:"oneto.local"};function Ln(){return ye.SUPABASE_URL.startsWith("https://")&&!ye.SUPABASE_URL.includes("INSERISCI_QUI")&&!0&&ye.SUPABASE_ANON_KEY.length>20&&!ye.SUPABASE_ANON_KEY.includes("INSERISCI_QUI")}const ma=[{id:"cat_sonno",name:"Sonno & Riposo",icon:"🌙",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#818CF8",sort_order:1},{id:"cat_energia",name:"Energia & Focus",icon:"⚡",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#F59E0B",sort_order:2},{id:"cat_alimentazione",name:"Alimentazione",icon:"🥗",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#34D399",sort_order:3},{id:"cat_lettura",name:"Lettura / Studio",icon:"📖",type:"numeric",frequency:"daily",unit:"min",step:5,quick_chips:[15,30],target:30,color:"#60A5FA",sort_order:4},{id:"cat_sport",name:"Sport / Movimento",icon:"🏃",type:"numeric",frequency:"flexible",unit:"min",step:5,quick_chips:[20,45],target:45,color:"#46B882",sort_order:5},{id:"cat_tempo_me",name:"Tempo per me",icon:"🌿",type:"semaphore",frequency:"flexible",unit:"",step:1,quick_chips:[],target:null,color:"#D98A6C",sort_order:6}],An=ye.SCHEMA_VERSION,Wt="__arch__:",kt={schema_version:An,theme:"light",sound_enabled:!0,reminder_enabled:!0,reminder_time:"21:30",reminder_personality:"gentile",demo_active:!1};function je(e){const n=(e==null?void 0:e.target)!==null&&(e==null?void 0:e.target)!==void 0&&(e==null?void 0:e.target)!==""&&Number.isFinite(Number(e.target))&&Number(e.target)>0?Number(e.target):null,a=Array.isArray(e==null?void 0:e.quick_chips)?e.quick_chips.map(Number).filter(o=>Number.isFinite(o)&&o>0):[];let i=n,s=null;return a.length===2&&a[0]<a[1]&&(s=a[0],i===null&&(i=a[1])),i===null&&(i=30),(s===null||s>=i)&&(s=Math.max(1,Math.round(i*.5))),{yellowMin:s,greenMin:i}}function be(e,n){if(n==null||n==="")return null;const a=Number(n);if(!Number.isFinite(a)||a<=0)return null;const{yellowMin:i,greenMin:s}=je(e);return a>=s?"green":a>=i?"yellow":"red"}function rt(e,n=0){const a=e.type==="numeric"?"numeric":"semaphore",i=e.frequency==="flexible"?"flexible":"daily",s=a==="numeric"?5:1,{yellowMin:o,greenMin:r}=a==="numeric"?je(e):{yellowMin:null,greenMin:null},l=String(e.icon||"").trim(),c=l.startsWith(Wt),f=c?l.slice(Wt.length).trim():l,m=typeof e.archived=="boolean"?e.archived:c;return{id:String(e.id||`cat_${Date.now()}_${n}`),name:String(e.name||"Nuova abitudine").trim(),icon:f||(a==="numeric"?"📊":"●"),type:a,frequency:i,unit:a==="numeric"?String(e.unit||"min").trim():"",step:s,quick_chips:a==="numeric"?[o,r]:[],target:a==="numeric"?r:null,color:String(e.color||"#60A5FA"),sort_order:Number.isFinite(Number(e.sort_order))?Number(e.sort_order):n+1,archived:m}}const ln={1:e=>(e.settings={...kt,...e.settings||{},schema_version:1},e.categories=(e.categories||[]).map((n,a)=>rt(n,a)).sort((n,a)=>n.sort_order-a.sort_order),e),2:e=>(e.categories=(e.categories||[]).map((n,a)=>rt(n,a)).sort((n,a)=>n.sort_order-a.sort_order),e.settings={...kt,...e.settings||{},schema_version:2},e)};function ga(e){const n={settings:{...kt,...e.settings||{}},categories:Array.isArray(e.categories)?[...e.categories]:[],entries:Array.isArray(e.entries)?[...e.entries]:[],notes:Array.isArray(e.notes)?[...e.notes]:[]};let i=Number(n.settings.schema_version)||0,s=!1;for(;i<An;){const o=i+1;typeof ln[o]=="function"&&ln[o](n),i=o,n.settings.schema_version=i,s=!0}return n.categories=n.categories.map((o,r)=>rt(o,r)).sort((o,r)=>o.sort_order-r.sort_order),{state:n,migrated:s}}let Bt=null,bt=null;function ya(e){if(!e)return!1;const n=String(e.message||"").toLowerCase();return e.code==="PGRST204"||n.includes("archived")&&(n.includes("column")||n.includes("schema"))}function va(e,n,a,i){const s=rt(n,a);if(i)return{user_id:e,...s};const{archived:o,...r}=s;return{user_id:e,...r,icon:o?`${Wt}${s.icon}`:s.icon}}async function Zt(e,n,a,{single:i=!1,ignoreDuplicates:s=!1}={}){const o=bt!==!1,r=f=>a.map((m,p)=>va(n,m,m.sort_order??p,f)),l=async f=>{const m=i?r(f)[0]:r(f);let p=e.from("categories").upsert(m,{onConflict:"user_id,id",...s?{ignoreDuplicates:!0}:{}});return i&&(p=p.select().single()),p};let c=await l(o);if(c.error&&o&&ya(c.error)?(bt=!1,c=await l(!1)):!c.error&&o&&(bt=!0),c.error)throw c.error;return c.data}function ue(){if(!Ln())throw new Error("Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.");if(!Bt){if(!window.supabase||typeof window.supabase.createClient!="function")throw new Error("SDK Supabase non caricato. Verifica la connessione internet.");Bt=window.supabase.createClient(ye.SUPABASE_URL,ye.SUPABASE_ANON_KEY,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})}return Bt}async function Cn(){const e=ue(),{data:n,error:a}=await e.rpc("get_public_profiles");if(a)throw a;return n||[]}async function ba(e,n){const a=ue(),{data:i,error:s}=await a.auth.signUp({email:e,password:n});if(s)throw s;return i}async function $n(e,n){const a=ue(),{data:i,error:s}=await a.auth.signInWithPassword({email:e,password:n});if(s)throw s;return i}async function wa(e){const n=ue(),{data:a,error:i}=await n.rpc("activate_profile",{p_slug:e});if(i)throw i;return Array.isArray(a)?a[0]:a}async function xa(){const e=ue(),{data:n,error:a}=await e.auth.getSession();if(a)throw a;return n.session}async function Rn(e){const n=ue(),{data:a,error:i}=await n.from("app_profiles").select("slug, display_name, avatar_color, activated").eq("user_id",e).maybeSingle();if(i)throw i;return a}async function ka(){const e=ue(),{error:n}=await e.auth.signOut();if(n)throw n}async function Dn(e){const n=ue(),{error:a}=await n.from("user_settings").upsert({user_id:e,...kt,updated_at:new Date().toISOString()},{onConflict:"user_id",ignoreDuplicates:!0});if(a)throw a;const{count:i,error:s}=await n.from("categories").select("id",{count:"exact",head:!0}).eq("user_id",e);if(s)throw s;(!i||i===0)&&await Zt(n,e,ma,{ignoreDuplicates:!0})}async function Bn(e){const n=ue(),[a,i,s,o]=await Promise.all([n.from("user_settings").select("*").eq("user_id",e).maybeSingle(),n.from("categories").select("*").eq("user_id",e).order("sort_order",{ascending:!0}),n.from("daily_entries").select("*").eq("user_id",e).order("entry_date",{ascending:!1}),n.from("daily_notes").select("*").eq("user_id",e).order("entry_date",{ascending:!1})]);if(a.error)throw a.error;if(i.error)throw i.error;if(s.error)throw s.error;if(o.error)throw o.error;if(!a.data)return await Dn(e),Bn(e);Array.isArray(i.data)&&i.data.length>0&&(bt=Object.prototype.hasOwnProperty.call(i.data[0],"archived"));const{state:r,migrated:l}=ga({settings:a.data,categories:i.data||[],entries:s.data||[],notes:o.data||[]});if(l)try{await Xt(e,{schema_version:r.settings.schema_version})}catch(c){console.warn("Aggiornamento schema_version rimandato:",c)}return r}async function Xt(e,n){const a=ue(),{data:i,error:s}=await a.from("user_settings").upsert({user_id:e,...n,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select().single();if(s)throw s;return i}async function _n(e,n){const a=ue(),i=await Zt(a,e,[n],{single:!0});return rt(i,i.sort_order)}async function Fn(e,n){const a=ue(),i=n.map((s,o)=>({...s,sort_order:o+1}));await Zt(a,e,i)}async function Ta(e,n){const a=ue(),{error:i}=await a.from("categories").delete().eq("user_id",e).eq("id",n);if(i)throw i}async function Ma(e,{entry_date:n,category_id:a,value_color:i=null,value_num:s=null,is_demo:o=!1}){const r=ue(),{data:l,error:c}=await r.from("daily_entries").upsert({user_id:e,entry_date:n,category_id:a,value_color:i,value_num:s,is_demo:o,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date,category_id"}).select().single();if(c)throw c;return l}async function Sa(e,n,a){const i=ue(),{error:s}=await i.from("daily_entries").delete().eq("user_id",e).eq("entry_date",n).eq("category_id",a);if(s)throw s}async function Pn(e,n,a,i=!1){const s=ue(),o=a.trim();if(!o){const{error:c}=await s.from("daily_notes").delete().eq("user_id",e).eq("entry_date",n);if(c)throw c;return null}const{data:r,error:l}=await s.from("daily_notes").upsert({user_id:e,entry_date:n,note:o,is_demo:i,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date"}).select().single();if(l)throw l;return r}function On(e){return`${String(e).trim().toLowerCase()}@${ye.INTERNAL_EMAIL_DOMAIN}`}async function Ea(){const e=await xa();if(!e||!e.user)return{authenticated:!1,profiles:await Cn()};let n=await Rn(e.user.id);if(!n){const a=(e.user.email||"Utente").split("@")[0];n={slug:a,display_name:a.charAt(0).toUpperCase()+a.slice(1),avatar_color:"#D98A6C",activated:!0}}return{authenticated:!0,user:e.user,profile:n}}async function Ia(){return Cn()}async function La(e,n,a){if(!n||n.length<6)throw new Error("La password deve avere almeno 6 caratteri.");if(n!==a)throw new Error("Le due password non coincidono.");const i=On(e);let s;try{s=await ba(i,n)}catch(r){if(r.message&&r.message.toLowerCase().includes("already registered"))s=await $n(i,n);else throw new Error(Nn(r))}if(!(s!=null&&s.user))throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');const o=await wa(e);return await Dn(s.user.id),{user:s.user,profile:o}}async function Aa(e,n){if(!n)throw new Error("Inserisci la tua password personale.");const a=On(e);try{const i=await $n(a,n),s=await Rn(i.user.id);return{user:i.user,profile:s||{slug:e,display_name:e.charAt(0).toUpperCase()+e.slice(1),avatar_color:"#D98A6C",activated:!0}}}catch(i){throw new Error(Nn(i))}}async function Ca(){await ka()}function Nn(e){const n=((e==null?void 0:e.message)||"").toLowerCase();return n.includes("invalid login credentials")?"Password non corretta. Riprova.":n.includes("password should be at least")?"Usa almeno 6 caratteri per la password.":n.includes("rate limit")?"Troppi tentativi ravvicinati: attendi un minuto.":(e==null?void 0:e.message)||"Errore durante l'accesso."}function qn(e){return`
        <defs>
            <radialGradient id="${e}_head" cx="30%" cy="24%" r="76%">
                <stop offset="0%" stop-color="#9A5344"/>
                <stop offset="54%" stop-color="#7B3E33"/>
                <stop offset="100%" stop-color="#532821"/>
            </radialGradient>
            <linearGradient id="${e}_body" x1="18%" y1="4%" x2="86%" y2="96%">
                <stop offset="0%" stop-color="#7E4034"/>
                <stop offset="56%" stop-color="#643027"/>
                <stop offset="100%" stop-color="#48211B"/>
            </linearGradient>
            <linearGradient id="${e}_chest" x1="25%" y1="0%" x2="75%" y2="100%">
                <stop offset="0%" stop-color="#8F4C3E"/>
                <stop offset="100%" stop-color="#6B342A"/>
            </linearGradient>
            <linearGradient id="${e}_leg" x1="14%" y1="0%" x2="88%" y2="0%">
                <stop offset="0%" stop-color="#433D39"/>
                <stop offset="50%" stop-color="#302B28"/>
                <stop offset="100%" stop-color="#211D1B"/>
            </linearGradient>
            <radialGradient id="${e}_muzzle" cx="34%" cy="26%" r="74%">
                <stop offset="0%" stop-color="#F2E6DA"/>
                <stop offset="65%" stop-color="#E2CEBC"/>
                <stop offset="100%" stop-color="#C5AB97"/>
            </radialGradient>
            <linearGradient id="${e}_earIn" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stop-color="#D4AA99"/>
                <stop offset="100%" stop-color="#A67667"/>
            </linearGradient>
            <radialGradient id="${e}_tip" cx="35%" cy="30%" r="68%">
                <stop offset="0%" stop-color="#F5ECE2"/>
                <stop offset="100%" stop-color="#CFB7A3"/>
            </radialGradient>
            <radialGradient id="${e}_ground" cx="46%" cy="50%" r="54%">
                <stop offset="0%" stop-color="rgba(42,31,24,0.34)"/>
                <stop offset="58%" stop-color="rgba(42,31,24,0.16)"/>
                <stop offset="100%" stop-color="rgba(42,31,24,0)"/>
            </radialGradient>
        </defs>
    `}function Wn(e="on"){return`
        <!-- Corpo + zampe cilindriche ancorate (respirazione gestita su GPU dal wrapper HTML) -->
        <g class="oneto-body">
            <g>
                <rect x="56" y="114" width="72" height="53" rx="22" fill="url(#${e}_body)"/>
                <ellipse cx="92" cy="120" rx="28" ry="8" fill="rgba(26,11,8,0.30)"/>
                <rect x="82" y="128" width="20" height="27" rx="10" fill="url(#${e}_chest)"/>
            </g>

            <g class="oneto-leg-l">
                <rect x="61" y="131" width="20" height="39" rx="9" fill="url(#${e}_leg)"/>
                <path d="M62.5 141 Q71 142.8 79.5 141" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M62.5 150 Q71 151.8 79.5 150" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M62.5 159 Q71 160.8 79.5 159" fill="none" stroke="#EDE2D6" stroke-width="3.4" stroke-linecap="round"/>
            </g>
            <g class="oneto-leg-r">
                <rect x="103" y="131" width="20" height="39" rx="9" fill="url(#${e}_leg)"/>
                <path d="M104.5 141 Q113 142.8 121.5 141" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M104.5 150 Q113 151.8 121.5 150" fill="none" stroke="#F4ECE2" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M104.5 159 Q113 160.8 121.5 159" fill="none" stroke="#EDE2D6" stroke-width="3.4" stroke-linecap="round"/>
            </g>
        </g>

        <!-- Testa, orecchie e occhi con pivot in coordinate esatte -->
        <g class="oneto-head-pivot">
            <g>
                <line x1="74" y1="46" x2="66" y2="24" stroke="#7E382E" stroke-width="7.6" stroke-linecap="round"/>
                <line x1="73" y1="45" x2="65.5" y2="24" stroke="rgba(255,236,220,0.22)" stroke-width="2" stroke-linecap="round"/>
                <circle cx="65" cy="22" r="4.9" fill="url(#${e}_tip)"/>

                <line x1="110" y1="46" x2="118" y2="24" stroke="#743228" stroke-width="7.6" stroke-linecap="round"/>
                <line x1="109" y1="45" x2="116.8" y2="24" stroke="rgba(255,236,220,0.16)" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="119" cy="22" r="4.9" fill="url(#${e}_tip)"/>
            </g>

            <g class="oneto-ear-left">
                <rect x="24" y="48" width="40" height="22" rx="11" transform="rotate(-22 44 59)" fill="url(#${e}_head)"/>
                <rect x="33" y="53" width="23" height="11" rx="5.5" transform="rotate(-22 44 59)" fill="url(#${e}_earIn)"/>
            </g>
            <g class="oneto-ear-right">
                <rect x="120" y="48" width="40" height="22" rx="11" transform="rotate(22 140 59)" fill="url(#${e}_body)"/>
                <rect x="128" y="53" width="23" height="11" rx="5.5" transform="rotate(22 140 59)" fill="url(#${e}_earIn)"/>
            </g>

            <rect x="50" y="42" width="84" height="78" rx="38" fill="url(#${e}_head)"/>
            <path d="M64 53 Q86 43 110 49" fill="none" stroke="rgba(246,236,224,0.16)" stroke-width="2.8" stroke-linecap="round"/>

            <ellipse class="oneto-cheek" cx="62" cy="90" rx="6" ry="3.8" fill="#BD7052"/>
            <ellipse class="oneto-cheek" cx="122" cy="90" rx="6" ry="3.8" fill="#BD7052"/>

            <!-- Occhi con sguardo mobile fluido e palpebre a pivot centrato esatto -->
            <g class="oneto-eye-lid oneto-eye-l">
                <g class="oneto-pupils">
                    <circle cx="71" cy="79" r="5" fill="#201A18"/>
                    <circle cx="69.4" cy="77.2" r="1.8" fill="#FAF5EE"/>
                    <circle cx="72.6" cy="80.6" r="0.8" fill="#FAF5EE" opacity="0.55"/>
                </g>
            </g>
            <g class="oneto-eye-lid oneto-eye-r">
                <g class="oneto-pupils">
                    <circle cx="113" cy="79" r="5" fill="#201A18"/>
                    <circle cx="111.4" cy="77.2" r="1.8" fill="#FAF5EE"/>
                    <circle cx="114.6" cy="80.6" r="0.8" fill="#FAF5EE" opacity="0.55"/>
                </g>
            </g>

            <!-- Muso 3D sabbia calda -->
            <ellipse cx="92" cy="117" rx="22" ry="4.5" fill="rgba(34,14,10,0.20)"/>
            <rect x="68" y="85" width="48" height="32" rx="16" fill="url(#${e}_muzzle)"/>
            <path d="M77 90 Q92 86.5 107 90" fill="none" stroke="rgba(255,252,248,0.45)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="83" cy="95.5" r="2.1" fill="#5A2A23"/>
            <circle cx="101" cy="95.5" r="2.1" fill="#5A2A23"/>
            <path class="oneto-smile" d="M84 104 Q92 108.2 100 104" fill="none" stroke="#5A2A23" stroke-width="2.8" stroke-linecap="round"/>
        </g>
    `}function Lt(e=82){const n=`oa_${e}`;return`
    <svg class="oneto-svg" width="${e}" height="${e}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${qn(n)}
        <circle cx="92" cy="94" r="78" fill="rgba(189,112,82,0.12)"/>
        ${Wn(n)}
    </svg>`}function $a(){return`
    <svg class="oneto-sprite-svg" viewBox="10 12 166 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${qn("osp")}
        <!-- Ombra morbida proiettata verso destra-basso (coerente con la luce del semaforo) + AO zoccoli -->
        <ellipse cx="101" cy="172.8" rx="48" ry="6.8" fill="url(#osp_ground)"/>
        <ellipse cx="71" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        <ellipse cx="113" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        ${Wn("osp")}
    </svg>`}function Ra(){return`
    <div class="semaphore-pedestal" aria-hidden="true">
        <svg class="ped-collar-svg" viewBox="0 0 80 22" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="spCollar" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#1E1B1A"/>
                    <stop offset="26%" stop-color="#3C3734"/>
                    <stop offset="46%" stop-color="#534D49"/>
                    <stop offset="76%" stop-color="#2A2624"/>
                    <stop offset="100%" stop-color="#1A1716"/>
                </linearGradient>
                <linearGradient id="spMetalTop" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#221F1D"/>
                    <stop offset="22%" stop-color="#3A3532"/>
                    <stop offset="40%" stop-color="#56504C"/>
                    <stop offset="58%" stop-color="#3E3936"/>
                    <stop offset="84%" stop-color="#282422"/>
                    <stop offset="100%" stop-color="#1D1A19"/>
                </linearGradient>
                <linearGradient id="spTopShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="rgba(12,10,9,0.72)"/>
                    <stop offset="100%" stop-color="rgba(12,10,9,0)"/>
                </linearGradient>
            </defs>
            <rect x="31.2" y="10" width="17.6" height="12" fill="url(#spMetalTop)"/>
            <path d="M24.5 0 H55.5 V8.5 C55.5 11.4 53 12.6 49.5 12.6 H30.5 C27 12.6 24.5 11.4 24.5 8.5 Z"
                  fill="url(#spCollar)" stroke="rgba(255,246,236,0.12)" stroke-width="0.6"/>
            <rect x="24.5" y="0" width="31" height="9" fill="url(#spTopShadow)"/>
            <rect x="31.2" y="12.4" width="17.6" height="9.6" fill="url(#spTopShadow)"/>
        </svg>
        <div class="ped-shaft"></div>
        <svg class="ped-base-svg" viewBox="0 0 80 34" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="spMetalBot" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#221F1D"/>
                    <stop offset="22%" stop-color="#3A3532"/>
                    <stop offset="40%" stop-color="#56504C"/>
                    <stop offset="58%" stop-color="#3E3936"/>
                    <stop offset="84%" stop-color="#282422"/>
                    <stop offset="100%" stop-color="#1D1A19"/>
                </linearGradient>
                <linearGradient id="spPlateTop" x1="12%" y1="0%" x2="88%" y2="100%">
                    <stop offset="0%" stop-color="#57514D"/>
                    <stop offset="45%" stop-color="#3B3633"/>
                    <stop offset="100%" stop-color="#24201E"/>
                </linearGradient>
                <radialGradient id="spFloorAO" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="rgba(34,24,18,0.44)"/>
                    <stop offset="58%" stop-color="rgba(34,24,18,0.22)"/>
                    <stop offset="100%" stop-color="rgba(34,24,18,0)"/>
                </radialGradient>
            </defs>
            <ellipse cx="42" cy="26.5" rx="34" ry="6.2" fill="url(#spFloorAO)"/>
            <ellipse cx="40" cy="25.4" rx="25" ry="3.8" fill="rgba(26,18,14,0.34)"/>
            <path d="M15 19.5 C15 25 65 25 65 19.5 L65 22.8 C65 28.2 15 28.2 15 22.8 Z" fill="#1F1C1A"/>
            <ellipse cx="40" cy="19.5" rx="25" ry="5.2" fill="url(#spPlateTop)" stroke="rgba(255,246,236,0.16)" stroke-width="0.7"/>
            <ellipse cx="40" cy="18.8" rx="18" ry="3.1" fill="rgba(20,17,15,0.45)"/>
            <path d="M31.2 0 C31.2 8 25.5 13 23 17.6 C23 20.2 57 20.2 57 17.6 C54.5 13 48.8 8 48.8 0 Z"
                  fill="url(#spMetalBot)"/>
            <path d="M24.2 17.4 C29 19.6 51 19.6 55.8 17.4" fill="none" stroke="rgba(255,246,236,0.16)" stroke-width="0.8"/>
        </svg>
    </div>`}function Qt({isLight:e=!0}){const n=e?"rgba(68,55,45,0.40)":"rgba(242,232,220,0.32)";return`
    <svg class="wall-tech-svg" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g stroke="${n}" stroke-width="0.9" opacity="0.6">
            <path d="M195 120 H205 M200 115 V125"/>
            <path d="M195 280 H205 M200 275 V285"/>
        </g>
        <g font-family="IBM Plex Mono, monospace" fill="${n}">
            <text x="26" y="34" font-size="7" font-weight="600" letter-spacing="1.5">HAB-01</text>
            <text x="26" y="45" font-size="5.8" font-weight="500" letter-spacing="1.2" opacity="0.75">UNIT / OKAPI</text>
            <text x="378" y="124" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">+1.20</text>
            <text x="378" y="284" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">+0.40</text>
            <text x="378" y="406" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">±0.00</text>
        </g>
    </svg>`}const We=5,_t=22,xe=["today","history","settings"],Ye=.185,Da=.235,Xn=.24,zt=["D","L","M","M","G","V","S"],zn=["dom","lun","mar","mer","gio","ven","sab"],Ut=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],Un=["GENNAIO","FEBBRAIO","MARZO","APRILE","MAGGIO","GIUGNO","LUGLIO","AGOSTO","SETTEMBRE","OTTOBRE","NOVEMBRE","DICEMBRE"];function Hn(e){const n=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${n}-${a}-${i}`}function de(){return Hn(new Date)}function gt(e){return new Date(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))}function At(e,n){const a=gt(e);return a.setDate(a.getDate()+n),Hn(a)}function Ba(e,n){const a=[];for(let i=n-1;i>=0;i--)a.push(At(e,-i));return a}function Gn(e){const n=de();if(e===n)return"Oggi";if(e===At(n,-1))return"Ieri";const a=gt(e);return`${zn[a.getDay()]} ${a.getDate()} ${Ut[a.getMonth()]}`}function _a(e){const n=Number(e.slice(5,7))-1;return`${Un[n]||""} ${e.slice(0,4)}`}function Fa(e){return zt[gt(e).getDay()]}function Pa(e){return String(Number(e.slice(8,10)))}function Oa(e,n){const a=de(),i=new Date(e,n+1,0).getDate(),s=`${e}-${String(n+1).padStart(2,"0")}`,o=[];for(let r=1;r<=i;r++){const l=`${s}-${String(r).padStart(2,"0")}`,c=new Date(e,n,r).getDay();o.push({iso:l,day:r,weekday:c,isMonday:c===1&&r>1,isToday:l===a,isFuture:l>a})}return o}function Na(e,n){const a=new Date;return e===a.getFullYear()&&n===a.getMonth()}const h={mounted:!1,shellEl:null,trackEl:null,wallSeamsEl:null,floorTrackEl:null,tilesEl:null,activeBarEl:null,tileBtns:[],panes:{today:null,history:null,settings:null},paneList:[],dirty:{history:!0,settings:!0},tileW:120,lastActiveBtnIdx:-1,isGliding:!1,tabPos:0,tabTarget:0,tabVel:0,tabRafId:null,tabLastTs:0,scrubRafId:null,scrubActive:!1,suppressTileClick:!1,idleWarmId:null,idleWarmIsRic:!1,cleanupListeners:[]},t={mounted:!1,layerEl:null,walker:null,dodgeEl:null,leanEl:null,spriteBtn:null,headPivot:null,pupils:[],earLeft:null,earRight:null,stageW:390,walkerW:96,spotRatioByTab:[.78,.72,.68],x:.65,targetX:.65,targetTab:0,walking:!1,isTravel:!1,dir:0,visibleSpeed:Da,offscreenSpeed:Xn,peekX:null,peekDone:!1,isPeeking:!1,lastTripPeeked:!1,lastMood:"",lastTapKind:"",lastArrivalKind:"",lastTs:0,walkRafId:null,wakeTimer:null,startTimer:null,peekTimer:null,peekBlinkTimer:null,tapStrollTimer:null,lookTimer:null,happyTimer:null,isOffscreen:!1,visibleWalkActive:!1,visibleWalkDir:0,blinkTimer:null,blinkOffTimer:null,spontaneousTimer:null,gazeResetTimer:null,lastSpontaneousKind:"",dodgeMode:"none",dodgeSide:1,dodgeGoal:null,manualEdgeLock:!1,isUserScrolling:!1,scrollCheckRafId:null,scrollIdleTimer:null,dodgeReenterTimer:null,walkPauseX:null,walkPauseDone:!1,isWalkPaused:!1,walkPauseTimer:null,scrollCleanupFns:[],obstacleCache:new WeakMap,chronoButtonActive:!1,chronoButtonX:.51,pendingAction:null},P={running:!1,categoryId:null,entryDate:null,baseSeconds:0,startedAtMs:0,lastRenderedSec:-1,lastSemColor:null,tickTimer:null,secondsByKey:new Map},d={authenticated:!1,user:null,profile:null,profiles:[],selectedLoginSlug:null,activeTab:"today",selectedDate:de(),activeCategoryIndex:0,settings:null,categories:[],entries:[],notes:[],entriesMap:new Map,notesMap:new Map,historyView:"7d",historyYear:new Date().getFullYear(),historyMonth:new Date().getMonth(),chartCategoryId:null,chartType:"line",showArchivedSettings:!1},u={mounted:!1,stageEl:null,refs:null,splitflap:null,chronoSplitflap:null,chamberW:390,chamberH:560,dialH:200,stageW:390,stageH:720,lastMonthLabel:"",lastTimelineDate:"",lastTimelineToday:"",lastTimelineIsos:[],wheelPos:0,wheelTarget:0,wheelVel:0,wheelRafId:null,wheelLastTs:0,wheelDragRafId:null,pendingWheelRawPos:null,pendingWheelLiveSwitch:!1,wheelSpinning:!1,wheelItems:[],wheelListSig:"",wheelDragActive:!1,suppressWheelClick:!1,lastNoteDateRendered:null,noteSaveTimer:null,pendingNoteDate:null,pendingNoteText:null,dragRafId:null,pendingDragX:0,pendingDragY:0,currentDragX:0,currentDragY:0,cleanupListeners:[]};function Ft(e){const n=new Date,a=n.getFullYear()*12+n.getMonth(),i=Math.min(a,d.historyYear*12+d.historyMonth+e),s=Math.floor(i/12),o=i%12;return s===d.historyYear&&o===d.historyMonth?!1:(d.historyYear=s,d.historyMonth=o,!0)}function U(e){return String(e??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function qa(){const e=new Map;for(const a of d.entries)e.set(`${a.entry_date}::${a.category_id}`,a);d.entriesMap=e;const n=new Map;for(const a of d.notes)n.set(a.entry_date,a);d.notesMap=n}function ee(){return d.categories.filter(e=>!e.archived)}function Yn(){return d.categories.filter(e=>!!e.archived)}function Ee(e,n){return d.entriesMap.get(`${e}::${n}`)}function Jt(e){return d.notesMap.get(e)}function Ie(e,n){return n?e.type==="semaphore"?!!n.value_color:n.value_num!==null&&n.value_num!==void 0&&Number(n.value_num)>0:!1}const cn=new WeakMap;let Qe=null,Ht=null;const se={get rootEl(){return typeof document<"u"?document.getElementById("app-root"):null},get modalBackdrop(){return typeof document<"u"?document.getElementById("modal-backdrop"):null},get modalBox(){return typeof document<"u"?document.getElementById("modal-box"):null},get popoverBackdrop(){return typeof document<"u"?document.getElementById("cell-popover-backdrop"):null},get popoverEl(){return typeof document<"u"?document.getElementById("cell-popover"):null}};function te(){return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function Ce(e,n,a){if(!e||typeof e.animate!="function"||te())return null;const i=cn.get(e);if(i)try{i.cancel()}catch{}const s=e.animate(n,a);return cn.set(e,s),s}function lt(){try{return localStorage.getItem("oneto_tech_marks")==="1"}catch{return!1}}function Wa(e){try{localStorage.setItem("oneto_tech_marks",e?"1":"0")}catch{}const n=document.getElementById("hab-tech-layer");if(n){const a=d.settings.theme==="light";n.innerHTML=e?Qt({isLight:a}):""}}function Xa(){if(Qe!==null)return Qe;try{const n=document.createElement("canvas");n.width=128,n.height=128;const a=n.getContext("2d"),i=a.createImageData(128,128),s=i.data;let o=1337;for(let r=0;r<s.length;r+=4){o=o*16807%2147483647;const l=o&255;s[r]=l,s[r+1]=l,s[r+2]=l,s[r+3]=255}a.putImageData(i,0,0),a.fillStyle="rgba(40, 32, 26, 0.55)";for(let r=8;r<128;r+=16)for(let l=8;l<128;l+=16)a.fillRect(l,r,1,1);Qe=n.toDataURL("image/png")}catch{Qe=""}return Qe}function Vn(e){const n=e==="light"?"light":"dark",a=n==="light";document.documentElement.setAttribute("data-theme",n);const i=document.getElementById("meta-theme-color");i&&i.setAttribute("content",a?"#F2EBE0":"#25211D");try{localStorage.setItem("oneto_theme",n)}catch{}const s=document.getElementById("hab-tech-layer");s&&lt()&&(s.innerHTML=Qt({isLight:a}))}function za(){try{const e=document.createElement("canvas");e.width=180,e.height=180;const n=e.getContext("2d"),a=`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${Lt(184).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`,i=new Image;i.onload=()=>{n.drawImage(i,0,0,180,180);const s=document.getElementById("apple-touch-icon-link");s&&(s.href=e.toDataURL("image/png"))},i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}catch{}}function ke(e){const n=document.getElementById("toast-container");if(!n)return;const a=document.createElement("div");a.className="toast",a.textContent=e,n.appendChild(a),setTimeout(()=>a.remove(),2500)}function en(e=null){var n;Ht=e,(n=se.modalBackdrop)==null||n.classList.remove("hidden")}function Me(){var n;const e=Ht;Ht=null,(n=se.modalBackdrop)==null||n.classList.add("hidden"),typeof e=="function"&&e()}function ct(){var e,n;(e=se.popoverBackdrop)==null||e.classList.add("hidden"),(n=se.popoverEl)==null||n.classList.add("hidden")}function Ua(){var e,n;(e=se.popoverBackdrop)==null||e.addEventListener("click",ct),(n=se.modalBackdrop)==null||n.addEventListener("click",a=>{a.target===se.modalBackdrop&&Me()})}function Ha(e,n,a){const i=e instanceof Blob?e:new Blob([e],{type:a}),s=URL.createObjectURL(i),o=document.createElement("a");o.href=s,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}const dn={detent:{web:6,native:{kind:"selection"},minGapMs:26},tap:{web:8,native:{kind:"impact",style:"LIGHT"},minGapMs:24},toggle:{web:10,native:{kind:"impact",style:"LIGHT"},minGapMs:30},step:{web:9,native:{kind:"impact",style:"LIGHT"},minGapMs:24},lens:{web:14,native:{kind:"impact",style:"MEDIUM"},minGapMs:36},clear:{web:7,native:{kind:"impact",style:"LIGHT"},minGapMs:30},grab:{web:12,native:{kind:"impact",style:"MEDIUM"},minGapMs:40},drop:{web:[7,22,9],native:{kind:"impact",style:"LIGHT"},minGapMs:40},flap:{web:5,native:{kind:"impact",style:"LIGHT"},minGapMs:45},happy:{web:[8,34,11],native:{kind:"notification",type:"SUCCESS"},minGapMs:70},confirm:{web:[9,28,12],native:{kind:"notification",type:"SUCCESS"},minGapMs:60},warning:{web:[14,36,14],native:{kind:"notification",type:"WARNING"},minGapMs:70}},un=new Map;function Ga(){var e,n;return typeof window>"u"?null:((n=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:n.Haptics)||null}function Ya(){var e;return!!((e=d.settings)!=null&&e.sound_enabled)}function Va(e,n){if(!e||!n)return!1;const{native:a,web:i}=n;try{let s;if((a==null?void 0:a.kind)==="selection"&&typeof e.selectionChanged=="function")s=e.selectionChanged();else if((a==null?void 0:a.kind)==="notification"&&typeof e.notification=="function")s=e.notification({type:a.type||"SUCCESS"});else if(typeof e.impact=="function")s=e.impact({style:(a==null?void 0:a.style)||"LIGHT"});else if(typeof e.vibrate=="function"){const o=Array.isArray(i)?i.reduce((r,l)=>r+l,0):Number(i)||10;s=e.vibrate({duration:o})}else return!1;return s&&typeof s.catch=="function"&&s.catch(()=>{}),!0}catch{return!1}}function ja(e="tap"){if(!Ya())return!1;const n=dn[e]||dn.tap,a=typeof performance<"u"?performance.now():Date.now(),i=un.get(e)||0;if(a-i<(n.minGapMs||24))return!1;un.set(e,a);const s=Ga();if(s&&Va(s,n))return!0;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{return navigator.vibrate(n.web),!0}catch{return!1}return!1}let Je=null,yt=null;const fn=new Map,Ka={wheel:"detent",tick:"detent",day:"tap",tap:"tap",action:"tap","lens-red":"lens","lens-yellow":"lens","lens-green":"lens",clear:"clear","chrono-up":"step","chrono-down":"step","chrono-start":"lens","chrono-stop":"drop","toggle-on":"toggle","toggle-off":"toggle","drag-grab":"grab","drag-step":"detent","drag-drop":"drop",flap:"flap",happy:"happy",confirm:"confirm",warning:"warning"},Za={wheel:28,tick:24,"drag-step":28,flap:40};function Qa(){const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!e)return null;if(Je||(Je=new e),Je.state==="suspended")try{Je.resume()}catch{}return Je}function Ja(e){if(yt&&yt.sampleRate===e.sampleRate)return yt;const n=Math.max(1,Math.floor(e.sampleRate*.024)),a=e.createBuffer(1,n,e.sampleRate),i=a.getChannelData(0);for(let s=0;s<n;s++)i[s]=(Math.random()*2-1)*Math.exp(-s/(n*.26));return yt=a,a}function re(e,n,{freq:a=1600,q:i=2.4,duration:s=.018,vol:o=.018,offsetSec:r=0}={}){const l=n+r,c=e.createBufferSource();c.buffer=Ja(e);const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(a,l),f.Q.setValueAtTime(i,l);const m=e.createGain();m.gain.setValueAtTime(1e-4,l),m.gain.linearRampToValueAtTime(o,l+.0025),m.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(f),f.connect(m),m.connect(e.destination),c.start(l),c.stop(l+s+.008)}function ne(e,n,{freq:a=440,endFreq:i=null,duration:s=.06,vol:o=.022,type:r="sine",attack:l=.008,offsetSec:c=0}={}){const f=n+c,m=e.createOscillator(),p=e.createGain();m.type=r,m.frequency.setValueAtTime(a,f),i!==null&&i!==a&&m.frequency.exponentialRampToValueAtTime(Math.max(40,i),f+s),p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(o,f+Math.min(l,s*.45)),p.gain.exponentialRampToValueAtTime(1e-4,f+s),m.connect(p),p.connect(e.destination),m.start(f),m.stop(f+s+.015)}function Ct(e="tap"){var a;if(!((a=d.settings)!=null&&a.sound_enabled))return!1;const n=Za[e]||0;if(n>0){const i=typeof performance<"u"?performance.now():Date.now(),s=fn.get(e)||0;if(i-s<n)return!1;fn.set(e,i)}try{const i=Qa();if(!i)return!1;const s=i.currentTime;switch(e){case"flap":re(i,s,{freq:1550,q:2.4,duration:.022,vol:.022});break;case"wheel":re(i,s,{freq:2150,q:3.1,duration:.013,vol:.014}),ne(i,s,{freq:310,endFreq:235,duration:.028,vol:.017,attack:.004});break;case"lens-red":re(i,s,{freq:1120,q:2,duration:.015,vol:.016}),ne(i,s,{freq:392,endFreq:384,duration:.072,vol:.026,attack:.007});break;case"lens-yellow":re(i,s,{freq:1220,q:2.1,duration:.015,vol:.016}),ne(i,s,{freq:440,endFreq:432,duration:.072,vol:.026,attack:.007});break;case"lens-green":re(i,s,{freq:1320,q:2.2,duration:.015,vol:.016}),ne(i,s,{freq:523.25,endFreq:516,duration:.076,vol:.026,attack:.007});break;case"clear":re(i,s,{freq:920,q:1.8,duration:.013,vol:.011}),ne(i,s,{freq:335,endFreq:255,duration:.068,vol:.022,attack:.006});break;case"chrono-up":re(i,s,{freq:2450,q:3.4,duration:.011,vol:.013}),ne(i,s,{freq:590,endFreq:640,duration:.042,vol:.02,attack:.005});break;case"chrono-down":re(i,s,{freq:2150,q:3.2,duration:.011,vol:.013}),ne(i,s,{freq:500,endFreq:450,duration:.042,vol:.019,attack:.005});break;case"chrono-start":re(i,s,{freq:1380,q:2.3,duration:.016,vol:.017}),ne(i,s,{freq:440,endFreq:554.37,duration:.058,vol:.023,attack:.006});break;case"chrono-stop":re(i,s,{freq:1120,q:2.1,duration:.016,vol:.016}),ne(i,s,{freq:493.88,endFreq:392,duration:.068,vol:.023,attack:.006});break;case"day":re(i,s,{freq:1750,q:2.6,duration:.012,vol:.011}),ne(i,s,{freq:515,endFreq:475,duration:.044,vol:.019,attack:.005});break;case"toggle-on":re(i,s,{freq:1850,q:2.6,duration:.011,vol:.012}),ne(i,s,{freq:390,endFreq:530,duration:.044,vol:.021,attack:.005});break;case"toggle-off":re(i,s,{freq:1350,q:2.2,duration:.011,vol:.011}),ne(i,s,{freq:455,endFreq:335,duration:.044,vol:.019,attack:.005});break;case"drag-grab":re(i,s,{freq:1200,q:2,duration:.014,vol:.014}),ne(i,s,{freq:270,endFreq:345,duration:.042,vol:.02,attack:.005});break;case"drag-step":re(i,s,{freq:1950,q:3,duration:.012,vol:.012}),ne(i,s,{freq:375,endFreq:340,duration:.026,vol:.016,attack:.004});break;case"drag-drop":re(i,s,{freq:1050,q:1.9,duration:.015,vol:.014}),ne(i,s,{freq:330,endFreq:245,duration:.052,vol:.022,attack:.006});break;case"action":ne(i,s,{freq:485,endFreq:515,duration:.048,vol:.02,attack:.006});break;case"confirm":ne(i,s,{freq:466.16,duration:.055,vol:.018,attack:.006,offsetSec:0}),ne(i,s,{freq:587.33,duration:.085,vol:.021,attack:.007,offsetSec:.055});break;case"warning":ne(i,s,{freq:280,duration:.052,vol:.019,attack:.006,offsetSec:0}),ne(i,s,{freq:250,duration:.062,vol:.018,attack:.006,offsetSec:.068});break;case"tick":re(i,s,{freq:1900,q:2.8,duration:.011,vol:.01}),ne(i,s,{freq:440,duration:.036,vol:.017,attack:.005});break;case"happy":ne(i,s,{freq:523.25,duration:.085,vol:.021,attack:.009,offsetSec:0}),ne(i,s,{freq:659.25,duration:.12,vol:.024,attack:.01,offsetSec:.072});break;case"tap":default:ne(i,s,{freq:560,duration:.068,vol:.024,attack:.007});break}return!0}catch{return!1}}function D(e="tap",{haptic:n=!0,sound:a=!0}={}){var i;if((i=d.settings)!=null&&i.sound_enabled&&(a&&Ct(e),n)){const s=typeof n=="string"?n:Ka[e]||"tap";ja(s)}}const ei=["button","label.btn","a","input","select",".cat-manage-item",".toggle-row",".settings-account-row",".settings-data-actions",".settings-kicker",".subview-title",".hist-section-kicker",".hist-month-nav",".hist-matrix",".chart-wrap",".chart-stat",".empty-state"].join(", "),ti=/^(BUTTON|A|INPUT|SELECT|LABEL)$/;function H(e,n){return e+Math.random()*(n-e)}function tn(e,n=.24){for(let a=0;a<7;a++){const i=H(.05,.95);if(Math.abs(i-e)>=n)return i}return e>.5?H(.06,.34):H(.66,.94)}function Ke(e){const n=Math.min(.34,Math.max(.14,t.walkerW/Math.max(1,t.stageW)));if(e===0){const s=Math.max(.47,.94-n),o=t.chronoButtonActive?Math.min(s,Math.max(.66,(t.chronoButtonX||.51)+.16)):.43;return{minX:o,maxX:Math.max(o,s),wf:n}}const a=e+.06,i=e+Math.max(.54,.94-n);return{minX:a,maxX:i,wf:n}}function qe(e){const{minX:n,maxX:a}=Ke(e),i=t.spotRatioByTab[e]??.72;return n+Math.max(0,Math.min(1,i))*(a-n)}function Gt(e,n){const a=Math.min(.34,Math.max(.14,t.walkerW/Math.max(1,t.stageW)));return n>0?e+1-a*.48:e-a*.52}function $t(){clearTimeout(t.walkPauseTimer),t.walkPauseTimer=null,t.walkPauseX=null,t.walkPauseDone=!1,t.isWalkPaused=!1}function jn(e,n){$t();const a=Math.abs(n-e);if(a<.18||te())return;const i=a>=.48?.72:.45;Math.random()<i&&(t.walkPauseX=e+(n-e)*H(.32,.65),t.walkPauseDone=!1)}function $e(e){if(!t.walker)return;const n=Math.round(Math.max(295,Math.min(485,88/Math.max(.14,e))));t.walker.style.setProperty("--oneto-stride-ms",`${n}ms`)}function we(){var e;clearTimeout(t.peekTimer),clearTimeout(t.peekBlinkTimer),t.peekTimer=null,t.peekBlinkTimer=null,t.peekX=null,t.peekDone=!1,t.isPeeking&&(t.isPeeking=!1,(e=t.walker)==null||e.classList.remove("is-peeking","lean-left","lean-right"))}function pe(){t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),clearTimeout(t.wakeTimer),t.wakeTimer=null,clearTimeout(t.startTimer),t.startTimer=null,clearTimeout(t.tapStrollTimer),t.tapStrollTimer=null,$t()}function Ze(e){var n,a;return e==="history"?((n=h.panes)==null?void 0:n.history)||null:e==="settings"&&((a=h.panes)==null?void 0:a.settings)||null}function ni(e){if(!e)return null;const n=e.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;const a=e.scrollTop||0,i=e.querySelectorAll(ei),s=[];for(let r=0;r<i.length;r++){const l=i[r],c=l.getBoundingClientRect();!c||c.width<2||c.height<2||s.push({x0:c.left-n.left,x1:c.right-n.left,y0:c.top-n.top+a,y1:c.bottom-n.top+a,interactive:ti.test(l.tagName)})}const o={paneW:n.width,paneH:n.height,scrollHeight:e.scrollHeight||0,boxes:s};return t.obstacleCache.set(e,o),o}function Rt(e){if(!e)return null;const n=t.obstacleCache.get(e),a=e.scrollHeight||0;return n&&n.scrollHeight===a&&n.paneW>0&&n.paneH>0?n:ni(e)}function Te(e,n=1){const a=t.walker,i=t.dodgeEl;if(!a||!i)return;const s=a.classList.contains("is-dodging-crouch");a.classList.toggle("is-dodging-crouch",e),e?(a.classList.remove("is-dodging-edge","dodge-left","dodge-right"),i.style.setProperty("--dodge-sx","1.04"),i.style.setProperty("--dodge-sy","0.80"),a.style.setProperty("--dodge-rot",`${n*2.6}deg`),s||(J(n<0?"right":"left"),j({gazeX:-n*1.1,gazeY:-1.6,headRot:n*3,headTy:5.5,holdMs:0}))):(i.style.setProperty("--dodge-sx","1"),i.style.setProperty("--dodge-sy","1"),a.style.setProperty("--dodge-rot","0deg"),s&&!t.walking&&!t.isPeeking&&(J(n<0?"left":"right"),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:650})))}function Kn(e=1){const n=t.walker;n&&(Te(!1,e),t.dodgeMode="edge",t.dodgeSide=e,n.classList.remove("lean-left","lean-right","dodge-left","dodge-right"),n.classList.add("is-dodging-edge",e<0?"dodge-left":"dodge-right"),J(e>0?"left":"right"),j({gazeX:-e*2.2,gazeY:-.45,headRot:-e*4.8,headTy:0,holdMs:0}))}function dt(){var e;(e=t.walker)==null||e.classList.remove("is-dodging-edge","dodge-left","dodge-right")}function Tt(e,n,{allowMidPause:a=!0}={}){if(!t.mounted||!t.walker)return;Te(!1,n),dt(),t.dodgeMode="edge",t.dodgeSide=n;const i=Gt(e,n);if(Math.abs(i-t.x)<.015||te()){pe(),we(),t.dodgeGoal=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.x=i,t.targetX=i,Q(),Kn(n);return}pe(),we(),t.dodgeGoal="edge",t.targetTab=e,t.targetX=i,t.dir=i>=t.x?1:-1,t.isTravel=!1;const o=H(Ye*.8,Ye*1.04);t.visibleSpeed=o,$e(o),a&&jn(t.x,i),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function pn(e){if(!t.mounted||!t.walker)return;const n=Ze(xe[e]),a=n?Rt(n):null,{minX:i,maxX:s}=Ke(e);let o=qe(e);if(a&&a.boxes.length>0){const c=ut(n,a,o,e);if(c.hitInteractive||c.maxOverlap>0){let f=null;for(let m=0;m<5;m++){const p=tn(t.spotRatioByTab[e]??.5,.22),g=i+p*(s-i),v=ut(n,a,g,e);if(!v.hitInteractive&&v.maxOverlap===0){t.spotRatioByTab[e]=p,f=g;break}}if(f===null)return;o=f}}if(dt(),Te(!1),t.dodgeMode="none",t.manualEdgeLock=!1,Math.abs(o-t.x)<.015||te()){pe(),t.dodgeGoal=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.x=o,t.targetX=o,Q(),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:500});return}pe(),we(),t.dodgeGoal="reenter",t.targetTab=e,t.targetX=o,t.dir=o>=t.x?1:-1,t.isTravel=!1;const l=H(Ye*.8,Ye*1.04);t.visibleSpeed=l,$e(l),jn(t.x,o),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function ai(){if(!t.mounted||!t.walker)return;t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.x=t.walkPauseX,t.walking=!1,t.isWalkPaused=!0,t.walkPauseDone=!0,t.lastTs=0,Q();const e=Math.random();let n;e<.55?(Xe(),J("both"),t.walker.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>{var a;return(a=t.walker)==null?void 0:a.classList.remove("is-happy")},720),j({gazeX:0,gazeY:-.9,headRot:H(-3,3),headTy:0,holdMs:650}),n=Math.round(H(540,860))):e<.8?(Ve(!0),J(t.dir>0?"right":"left"),j({gazeX:t.dir*1.6,gazeY:-1.1,headRot:t.dir*3.2,headTy:0,holdMs:750}),setTimeout(()=>{t.isWalkPaused&&t.mounted&&Xe()},280),n=Math.round(H(760,1080))):(J("both"),j({gazeX:-t.dir*1.8,gazeY:-.4,headRot:-t.dir*2.5,headTy:0,holdMs:650}),n=Math.round(H(620,960))),clearTimeout(t.walkPauseTimer),t.walkPauseTimer=setTimeout(()=>{t.walkPauseTimer=null,!(!t.mounted||!t.isWalkPaused)&&(t.isWalkPaused=!1,t.walking=!0,t.lastTs=performance.now(),Q(),fe())},n)}function ut(e,n,a,i,s=0){const o=t.stageW||n.paneW||390,r=t.walkerW||88,l=a-i;if(l<-.5||l>1.35)return{inView:!1,hitInteractive:!1,maxOverlap:0,bodyH:r*.86,nearestSide:1};const c=l*o,f=c+r*.1-8-s,m=c+r*.9+8+s,p=Math.max(42,r*.86),g=e.scrollTop||0,v=n.paneH-p-14-s+g,b=n.paneH+6+g;let y=!1,S=0;const T=n.boxes;for(let F=0;F<T.length;F++){const A=T[F];if(A.x1<=f||A.x0>=m||A.y1<=v||A.y0>=b)continue;const O=Math.min(A.y1,b)-Math.max(A.y0,v);O>S&&(S=O),A.interactive&&(y=!0)}const $=c+r*.5<o*.5?-1:1;return{inView:!0,hitInteractive:y,maxOverlap:S,bodyH:p,nearestSide:$}}function Dt({allowReenter:e=!0,immediateReenter:n=!1}={}){if(!t.mounted||!t.walker||!t.dodgeEl)return;const a=d.activeTab;if(a!=="history"&&a!=="settings"){clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.manualEdgeLock=!1,t.dodgeGoal=null,t.dodgeMode!=="none"&&(t.dodgeMode="none",dt(),Te(!1));return}const i=xe.indexOf(a),s=Ze(a);if(!s||t.isOffscreen&&t.dodgeMode==="none"||t.isPeeking||t.dodgeGoal==="edge"&&(t.walking||t.isWalkPaused)||t.manualEdgeLock&&t.dodgeMode==="edge")return;const o=Rt(s);if(!o||o.boxes.length===0){e&&!t.isUserScrolling&&t.dodgeMode!=="none"&&(t.dodgeMode==="crouch"?(t.dodgeMode="none",Te(!1)):pn(i));return}const r=t.dodgeMode==="edge"?qe(i):t.x,l=ut(s,o,r,i);if(!l.inView){t.dodgeMode!=="none"&&(t.dodgeMode="none",dt(),Te(!1));return}if(l.hitInteractive||l.maxOverlap>0){if(clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.dodgeMode==="edge")return;if(l.hitInteractive||l.maxOverlap>=l.bodyH*.55){Tt(i,l.nearestSide,{allowMidPause:!0});return}if(t.dodgeMode==="crouch")return;Math.random()<.28?(t.walking&&!t.isTravel&&(pe(),t.walking=!1,t.dir=0,Q()),t.dodgeMode="crouch",t.dodgeSide=l.nearestSide,Te(!0,l.nearestSide)):Tt(i,l.nearestSide,{allowMidPause:!0});return}if(e&&!t.isUserScrolling&&t.dodgeMode!=="none"){if(n||te()){clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.dodgeMode==="crouch"?(t.dodgeMode="none",Te(!1,l.nearestSide)):pn(i);return}if(!t.dodgeReenterTimer){const c=Math.round(H(320,520));t.dodgeReenterTimer=setTimeout(()=>{t.dodgeReenterTimer=null,!(!t.mounted||t.isUserScrolling||t.manualEdgeLock)&&Dt({allowReenter:!0,immediateReenter:!0})},c)}}}function Re({fromScroll:e=!1}={}){t.mounted&&(e&&(t.manualEdgeLock=!1,t.isUserScrolling=!0,clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,clearTimeout(t.scrollIdleTimer),t.scrollIdleTimer=setTimeout(()=>{t.scrollIdleTimer=null,t.isUserScrolling=!1,Re({fromScroll:!1})},300)),!t.scrollCheckRafId&&(t.scrollCheckRafId=requestAnimationFrame(()=>{t.scrollCheckRafId=null,Dt({allowReenter:!t.isUserScrolling})})))}function hn(e=null){if(t.mounted){if(e){const n=Ze(e);n&&t.obstacleCache.delete(n)}else t.obstacleCache=new WeakMap;(!e||e===d.activeTab)&&Re({fromScroll:!1})}}function ii(){for(const e of t.scrollCleanupFns)try{e()}catch{}t.scrollCleanupFns=[];for(const e of["history","settings"]){const n=Ze(e);if(!n)continue;const a=()=>{d.activeTab===e&&Re({fromScroll:!0})};n.addEventListener("scroll",a,{passive:!0}),t.scrollCleanupFns.push(()=>n.removeEventListener("scroll",a))}}function Yt(){var n;if(!t.mounted)return;const e=((n=h.shellEl)==null?void 0:n.clientWidth)||u.stageW||390;if(e>0&&(t.stageW=e),u.chamberW>0&&u.chamberH>0&&t.layerEl){const a=Math.min(u.chamberW*.225,u.chamberH*.192);a>24&&(t.layerEl.style.setProperty("--oneto-world-size",`${a.toFixed(2)}px`),t.walkerW=a)}else if(t.walker){const a=t.walker.clientWidth;a>0&&(t.walkerW=a)}if(!t.walking&&!t.startTimer&&!t.isPeeking&&!t.isWalkPaused){const a=t.dodgeMode==="edge"?Gt(t.targetTab,t.dodgeSide):qe(t.targetTab);t.x=a,t.targetX=a}else t.dodgeGoal==="edge"?t.targetX=Gt(t.targetTab,t.dodgeSide):t.targetX=qe(t.targetTab);t.obstacleCache=new WeakMap,Q(),Re({fromScroll:!1})}function si(){pe(),we(),t.scrollCheckRafId&&(cancelAnimationFrame(t.scrollCheckRafId),t.scrollCheckRafId=null),clearTimeout(t.scrollIdleTimer),clearTimeout(t.dodgeReenterTimer),t.scrollIdleTimer=null,t.dodgeReenterTimer=null;for(const e of t.scrollCleanupFns)try{e()}catch{}t.scrollCleanupFns=[],t.obstacleCache=new WeakMap,t.dodgeMode="none",t.dodgeSide=1,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,t.chronoButtonActive=!1,t.pendingAction=null,clearTimeout(t.happyTimer),clearTimeout(t.lookTimer),clearTimeout(t.blinkTimer),clearTimeout(t.blinkOffTimer),clearTimeout(t.spontaneousTimer),clearTimeout(t.gazeResetTimer),t.happyTimer=null,t.lookTimer=null,t.blinkTimer=null,t.blinkOffTimer=null,t.spontaneousTimer=null,t.gazeResetTimer=null,t.mounted=!1,t.layerEl=null,t.walker=null,t.dodgeEl=null,t.leanEl=null,t.spriteBtn=null,t.headPivot=null,t.pupils=[],t.earLeft=null,t.earRight=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.lastTs=0,t.isOffscreen=!1,t.visibleWalkActive=!1,t.visibleWalkDir=0}function oi(){if(!t.mounted||!t.walker)return;if(t.isPeeking){J("both"),D("happy"),Zn({boosted:!0});return}const e=d.activeTab==="history"||d.activeTab==="settings";if(e&&t.dodgeMode==="edge"){const s=xe.indexOf(d.activeTab),o=t.walker,r=t.dodgeSide>0?-1:1;t.manualEdgeLock=!0,t.lastTapKind="edge-swap",o.classList.add("is-happy"),J("both"),Ve(!0),D("tap"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),1100),Tt(s,r,{allowMidPause:!0});return}if(e){const s=xe.indexOf(d.activeTab),o=Ze(d.activeTab),r=o?Rt(o):null,l=r?ut(o,r,t.x,s,24):null;if(t.dodgeMode==="crouch"||!!(l&&(l.hitInteractive||l.maxOverlap>0))){const f=t.walker,m=l?l.nearestSide:t.dodgeSide||1;t.manualEdgeLock=!0,t.lastTapKind="tap-to-edge",f.classList.add("is-happy"),J("both"),D("tap"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>f.classList.remove("is-happy"),1050),Tt(s,m,{allowMidPause:!0});return}}if(t.isWalkPaused){const s=t.walker;clearTimeout(t.walkPauseTimer),t.walkPauseTimer=null,t.isWalkPaused=!1,s.classList.add("is-happy"),t.lastTapKind="walk-hop",Xe(),J("both"),D("happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),950),t.walking=!0,t.lastTs=performance.now(),Q(),fe();return}if(t.walking){const s=t.walker;s.classList.add("is-happy"),t.lastTapKind="walk-hop",Xe(),J("both"),D("happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),950);return}const n=["ears","hop","shy-tilt","look-around"];let a=n[Math.floor(Math.random()*n.length)];if(a===t.lastTapKind&&(a=n[(n.indexOf(a)+1)%n.length]),t.lastTapKind=a,a==="ears"){const s=(Math.random()<.5?-1:1)*H(1.8,3.2);J("both"),j({gazeX:H(-.9,.9),gazeY:-.9,headRot:s,holdMs:950}),D("tap")}else if(a==="hop"){const s=t.walker;s.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),1050),Xe(),J("both"),j({gazeX:0,gazeY:-.7,headRot:H(-2.4,2.4),holdMs:1e3}),D("happy")}else if(a==="shy-tilt"){const s=Math.random()<.5?-1:1;Ve(!0),J(s<0?"left":"right"),j({gazeX:s*1.1,gazeY:-.4,headRot:s*4,holdMs:1200}),D("tap")}else{const s=Math.random()<.5?-1:1;J(s<0?"left":"right"),j({gazeX:s*2.1,gazeY:-.2,headRot:s*2.2,holdMs:0}),clearTimeout(t.lookTimer),t.lookTimer=setTimeout(()=>{t.lookTimer=null,!(!t.mounted||t.walking)&&j({gazeX:-s*1.8,gazeY:-.3,headRot:-s*1.8,holdMs:650})},360),D("tap")}!t.walking&&!t.startTimer&&!t.isTravel&&!h.isGliding&&t.dodgeMode==="none"&&Math.random()<.24&&(clearTimeout(t.tapStrollTimer),t.tapStrollTimer=setTimeout(()=>{t.tapStrollTimer=null,!(!t.mounted||t.walking||t.isTravel||t.isPeeking||t.dodgeMode!=="none")&&Jn()},Math.round(H(240,440)))),Le()}function ri(e=0){var i;const n=document.getElementById("oneto-world-layer"),a=document.getElementById("oneto-walker");if(!(!n||!a)){if(t.mounted=!0,t.layerEl=n,t.walker=a,t.dodgeEl=document.getElementById("oneto-dodge"),t.leanEl=document.getElementById("oneto-lean"),t.spriteBtn=document.getElementById("oneto-sprite-btn"),t.headPivot=a.querySelector(".oneto-head-pivot")||null,t.pupils=Array.from(a.querySelectorAll(".oneto-pupils")),t.earLeft=a.querySelector(".oneto-ear-left")||null,t.earRight=a.querySelector(".oneto-ear-right")||null,t.targetTab=e,t.spotRatioByTab=[H(.28,.88),H(.18,.88),H(.18,.88)],t.walking=!1,t.isTravel=!1,t.isOffscreen=!1,t.isPeeking=!1,t.peekX=null,t.peekDone=!1,t.visibleWalkActive=!1,t.visibleWalkDir=0,t.dodgeMode="none",t.dodgeSide=1,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,$t(),t.chronoButtonActive=!1,t.pendingAction=null,t.obstacleCache=new WeakMap,(i=t.spriteBtn)==null||i.addEventListener("click",oi),ii(),typeof ResizeObserver=="function"&&h.shellEl){const s=new ResizeObserver(Yt);s.observe(h.shellEl),h.cleanupListeners.push(()=>s.disconnect())}requestAnimationFrame(()=>{if(!t.mounted)return;Yt();const s=qe(e);t.x=s,t.targetX=s,Q(),pi(),Re({fromScroll:!1})})}}function li(){if(!t.mounted||!t.walker)return;t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.x=t.peekX,t.walking=!1,t.isPeeking=!0,t.peekDone=!0,t.lastTs=0,Q();const e=t.dir||1,n=t.walker;n.classList.remove("lean-left","lean-right","is-traveling","is-walking"),n.classList.add("is-peeking",e>0?"lean-right":"lean-left"),j({gazeX:e*2.4,gazeY:-.55,headRot:e*6.4,holdMs:0}),J(e>0?"right":"left"),clearTimeout(t.peekBlinkTimer),t.peekBlinkTimer=setTimeout(()=>{t.peekBlinkTimer=null,t.isPeeking&&Ve(Math.random()<.35)},Math.round(H(260,480))),clearTimeout(t.peekTimer),t.peekTimer=setTimeout(()=>{t.peekTimer=null,t.isPeeking&&Zn()},Math.round(H(780,1420)))}function Zn({boosted:e=!1}={}){var a;if(!t.mounted||!t.isPeeking)return;clearTimeout(t.peekTimer),clearTimeout(t.peekBlinkTimer),t.peekTimer=null,t.peekBlinkTimer=null,t.isPeeking=!1,(a=t.walker)==null||a.classList.remove("is-peeking","lean-left","lean-right");const n=e?1.24:1.12;t.visibleSpeed=Math.min(.32,t.visibleSpeed*n),$e(t.visibleSpeed),t.walker&&Math.round(h.tabPos)===t.targetTab&&t.walker.classList.add("is-happy"),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function Mt(e){if(!t.walking||!t.mounted)return;if(!t.lastTs){t.lastTs=e;return}const n=Math.min(15,Math.max(0,(e-t.lastTs)/1e3));if(t.lastTs=e,n<=0)return;const a=t.targetX-t.x,i=Math.abs(a);if(i<.002){gn();return}const o=(t.isTravel&&t.isOffscreen?t.offscreenSpeed:t.visibleSpeed)*n,r=Math.sign(a);if(t.peekX!==null&&!t.peekDone&&Math.round(h.tabPos)===t.targetTab){const l=(t.peekX-t.x)*r;if(l>=-.02&&o>=Math.max(0,l)){li();return}}if(t.walkPauseX!==null&&!t.walkPauseDone&&!t.isOffscreen&&!t.pendingAction){const l=(t.walkPauseX-t.x)*r;if(l>=-.02&&o>=Math.max(0,l)){ai();return}}o>=i?gn():t.x+=r*o}function Q(){if(!t.mounted||!t.walker)return;const e=t.x-h.tabPos,n=t.walkerW/Math.max(1,t.stageW),a=e>-(n+.04)&&e<1.04;if(a!==!t.isOffscreen&&(t.isOffscreen=!a,t.walker.classList.toggle("is-offscreen",!a)),a){const s=e*t.stageW;t.walker.style.transform=`translate3d(${s.toFixed(1)}px, 0, 0)`}const i=t.walking&&a;if(i!==t.visibleWalkActive||i&&t.visibleWalkDir!==t.dir)if(t.visibleWalkActive=i,t.visibleWalkDir=i?t.dir:0,t.walker.classList.toggle("is-walking",i),i){const s=t.dir<0?"lean-left":"lean-right";t.walker.classList.remove("lean-left","lean-right","is-peeking"),t.walker.classList.add(s),t.walker.classList.toggle("is-traveling",t.isTravel),j({gazeX:t.dir<0?-1.9:1.9,gazeY:t.isTravel?-.35:.2,headRot:t.dir<0?-2:2,holdMs:0});const o=t.peekX!==null&&!t.peekDone;t.isTravel&&!o&&Math.round(h.tabPos)===t.targetTab&&t.walker.classList.add("is-happy")}else t.isPeeking||t.walker.classList.remove("lean-left","lean-right","is-traveling"),!a&&t.walking&&t.walker.classList.remove("is-happy")}function fe(){if(!t.mounted||!t.walking)return;const e=t.walkerW/Math.max(1,t.stageW),n=t.x-h.tabPos;if(n>-(e+.04)&&n<1.04){if(clearTimeout(t.wakeTimer),t.wakeTimer=null,t.walkRafId)return;const i=s=>{t.walkRafId=null,!(!t.mounted||!t.walking)&&(Mt(s),Q(),t.walking&&fe())};t.walkRafId=requestAnimationFrame(i)}else{if(t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.wakeTimer)return;const i=t.isTravel?t.offscreenSpeed:t.visibleSpeed;let s=Math.abs(t.targetX-t.x);if(t.dir>0){const r=h.tabPos-e-.03;t.x<r&&(s=Math.min(s,r-t.x))}else if(t.dir<0){const r=h.tabPos+1.03;t.x>r&&(s=Math.min(s,t.x-r))}const o=Math.max(24,Math.min(12e3,Math.round(s/Math.max(.05,i)*1e3)));t.wakeTimer=setTimeout(()=>{t.wakeTimer=null,!(!t.mounted||!t.walking)&&(Mt(performance.now()),Q(),t.walking&&fe())},o)}}function ci(){!t.leanEl||te()||Ce(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -7px, 0) scaleY(1.045)",offset:.26},{transform:"translate3d(0, 0, 0) scaleY(0.955)",offset:.5},{transform:"translate3d(0, -3.5px, 0) scaleY(1.025)",offset:.74},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Xe(){!t.leanEl||te()||Ce(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -5.5px, 0) scaleY(1.04)",offset:.38},{transform:"translate3d(0, 0, 0) scaleY(0.965)",offset:.72},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Pt(e=-1){if(!t.mounted||!t.walker)return;const n=t.walker;n.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>n.classList.remove("is-happy"),850),J("both"),j({gazeX:e*2.1,gazeY:1.4,headRot:e*4.6,holdMs:420}),t.leanEl&&!te()&&Ce(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"},{transform:`translate3d(${e*1.5}px, -4px, 0) scaleY(1.03) rotate(${e*2}deg)`,offset:.24},{transform:`translate3d(${e*4.5}px, 4px, 0) scaleY(0.91) rotate(${e*6.5}deg)`,offset:.56},{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function mn(e,n=.51){const a=!!e;if(t.chronoButtonX=n,t.chronoButtonActive===a||(t.chronoButtonActive=a,!a||!t.mounted||d.activeTab!=="today"||t.walking||t.isTravel||t.isPeeking||t.pendingAction))return;const{minX:i,maxX:s}=Ke(0);if(t.x<i-.01){const o=Math.min(s,i+H(.01,Math.max(.02,s-i)));if(t.spotRatioByTab[0]=(o-i)/Math.max(.01,s-i),te()){t.x=o,t.targetX=o,Q();return}pe(),t.targetTab=0,t.targetX=o,t.dir=1,t.isTravel=!1,t.visibleSpeed=.34,$e(.34),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}}function di(e){const n=()=>{typeof e=="function"&&e()};if(t.pendingAction){const p=t.pendingAction;t.pendingAction=null,pe(),t.walking=!1,t.dir=0,Q(),Pt(-1),typeof p.onPress=="function"&&p.onPress();return}const a=t.mounted&&!t.isOffscreen&&d.activeTab==="today"&&Math.floor(Math.max(0,Math.min(2.99,t.x)))===0;if(!a||te()){a&&Pt(-1),n();return}const i=t.chronoButtonX||.51,{minX:s,maxX:o,wf:r}=Ke(0),l=Math.max(.42,Math.min(o,i-r*.14)),c=Math.max(s,Math.min(o,i+.18)),f=Math.abs(l-t.x),m=()=>{const p=t.x>=i-r*.35?-1:1;Pt(p),n(),Math.abs(c-t.x)>.04&&(clearTimeout(t.tapStrollTimer),t.tapStrollTimer=setTimeout(()=>{t.tapStrollTimer=null,!(!t.mounted||t.walking||t.pendingAction||d.activeTab!=="today")&&(t.targetTab=0,t.targetX=c,t.dir=c>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=.28,$e(.28),t.walking=!0,t.lastTs=performance.now(),Q(),fe())},340))};if(f<.04){m();return}pe(),we(),t.pendingAction={type:"chrono-press",onPress:m},t.targetTab=0,t.targetX=l,t.dir=l>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=.68,$e(.68),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function ui(){if(!t.mounted||!t.walker)return;const e=t.walker;e.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>{e.classList.remove("is-happy")},Math.round(H(1450,2100)));const n=["double-hop","soft-hop","warm-greet"];let a=n[Math.floor(Math.random()*n.length)];if(a===t.lastArrivalKind&&(a=n[(n.indexOf(a)+1)%n.length]),t.lastArrivalKind=a,!te()){const i=(Math.random()<.5?-1:1)*H(1.8,3.2);a==="double-hop"?(ci(),J("both"),j({gazeX:0,gazeY:-.75,headRot:i,holdMs:1550})):a==="soft-hop"?(Xe(),J(Math.random()<.5?"left":"right"),j({gazeX:H(-.8,.8),gazeY:-.85,headRot:i*1.15,holdMs:1450})):(J("both"),Ve(!0),j({gazeX:0,gazeY:-.6,headRot:i,holdMs:1650}))}a!=="warm-greet"&&Ct("happy")}function gn(){const e=t.isTravel,n=!t.isOffscreen,a=t.pendingAction,i=t.dodgeGoal;if(t.pendingAction=null,t.dodgeGoal=null,pe(),we(),t.x=t.targetX,t.walking=!1,t.isTravel=!1,t.dir=0,t.lastTs=0,Q(),a&&typeof a.onPress=="function"){a.onPress(),Le();return}if(i==="edge"){Kn(t.dodgeSide),Le(),!t.manualEdgeLock&&!t.isUserScrolling&&(clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=setTimeout(()=>{t.dodgeReenterTimer=null,t.mounted&&!t.manualEdgeLock&&!t.isUserScrolling&&Re({fromScroll:!1})},650));return}Dt({allowReenter:!0}),e&&n&&t.dodgeMode==="none"?ui():t.walker&&t.dodgeMode==="none"&&(t.walker.classList.remove("is-happy"),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:0})),Le()}function fi(e){if(!t.mounted)return;const n=Math.max(0,Math.min(2,e)),a=t.targetTab;if(t.pendingAction){const B=t.pendingAction;t.pendingAction=null,typeof B.onPress=="function"&&B.onPress()}clearTimeout(t.dodgeReenterTimer),clearTimeout(t.scrollIdleTimer),t.dodgeReenterTimer=null,t.scrollIdleTimer=null,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,$t(),t.dodgeMode!=="none"&&(t.dodgeMode="none",dt(),Te(!1));const i=performance.now();t.walking&&Mt(i);const s=Math.floor(Math.max(0,Math.min(2.99,t.x)));(n!==a||s!==n)&&(t.spotRatioByTab[n]=tn(t.spotRatioByTab[n],.26));const r=qe(n);t.targetTab=n;const l=Math.abs(r-t.x);if(l<.015){we(),t.x=r,t.targetX=r,Q(),Re({fromScroll:!1});return}if(te()){pe(),we(),t.walking=!1,t.isTravel=!1,t.x=r,t.targetX=r,Q(),Re({fromScroll:!1});return}const c=t.walking&&t.isTravel||t.isPeeking,f=s===n;we(),t.targetX=r,t.dir=r>=t.x?1:-1,t.isTravel=c||!f||l>.45;const m=["eager","eager","casual","casual","dreamy"];let p=m[Math.floor(Math.random()*m.length)];p===t.lastMood&&(p=p==="eager"?"casual":p==="dreamy"?"eager":"dreamy"),t.lastMood=p;let g,v;p==="eager"?(g=Math.round(H(120,440)),v=H(.255,.295)):p==="casual"?(g=Math.round(H(1150,2650)),v=H(.215,.25)):(g=Math.round(H(3e3,4800)),v=H(.185,.222)),t.visibleSpeed=v,$e(v);const{wf:b}=Ke(n);let y=0;t.dir>0?y=Math.max(0,n-b-t.x):y=Math.max(0,t.x-(n+1));const S=H(1.02,1.28),T=y>1.3?y/H(4.1,5.1):0;if(t.offscreenSpeed=Math.max(Xn*.9,Math.min(.39,Math.max(v*S,T))),!f){const B=t.lastTripPeeked?.26:.46;if(Math.random()<B){const $=t.dir>0?n-b*H(.48,.6):n+1-b*H(.38,.5),F=($-t.x)*t.dir>.08,A=(r-$)*t.dir>b*.42;F&&A?(t.peekX=$,t.peekDone=!1,t.lastTripPeeked=!0):t.lastTripPeeked=!1}else t.lastTripPeeked=!1}if(clearTimeout(t.wakeTimer),t.wakeTimer=null,c){t.walking=!0,t.lastTs=i,Q(),fe();return}pe(),t.walking=!1,Q(),t.startTimer=setTimeout(()=>{t.startTimer=null,t.mounted&&(t.walking=!0,t.lastTs=performance.now(),Q(),fe())},g)}function j({gazeX:e=0,gazeY:n=0,headRot:a=0,headTy:i=0,holdMs:s=0}={}){if(!(!t.mounted||te())){t.headPivot&&(t.headPivot.style.transform=`rotate(${a.toFixed(2)}deg) translateY(${i.toFixed(2)}px)`);for(const o of t.pupils)o.style.transform=`translate(${e.toFixed(2)}px, ${n.toFixed(2)}px)`;clearTimeout(t.gazeResetTimer),s>0&&(t.gazeResetTimer=setTimeout(()=>{if(!(!t.mounted||t.walking||t.isPeeking||t.dodgeMode!=="none")){t.headPivot&&(t.headPivot.style.transform="rotate(0deg) translateY(0px)");for(const o of t.pupils)o.style.transform="translate(0px, 0px)"}},s))}}function Ve(e=!1){const n=t.walker;!n||t.isOffscreen||te()||(n.classList.add("is-blinking"),clearTimeout(t.blinkOffTimer),t.blinkOffTimer=setTimeout(()=>{n.classList.remove("is-blinking"),e&&(t.blinkOffTimer=setTimeout(()=>{n.classList.add("is-blinking"),t.blinkOffTimer=setTimeout(()=>{n.classList.remove("is-blinking")},95)},140))},105))}function J(e="both"){if(!t.mounted||t.isOffscreen||te())return;const n={duration:460,easing:"cubic-bezier(0.4, 0, 0.2, 1)"};(e==="left"||e==="both")&&t.earLeft&&Ce(t.earLeft,[{transform:"rotate(0deg)"},{transform:"rotate(-8.5deg)",offset:.36},{transform:"rotate(2.2deg)",offset:.72},{transform:"rotate(0deg)"}],n),(e==="right"||e==="both")&&t.earRight&&Ce(t.earRight,[{transform:"rotate(0deg)"},{transform:"rotate(8.5deg)",offset:.36},{transform:"rotate(-2.2deg)",offset:.72},{transform:"rotate(0deg)"}],n)}function pi(){te()||(Qn(),Le())}function Qn(){if(clearTimeout(t.blinkTimer),!t.mounted||te())return;const e=H(2400,7200);t.blinkTimer=setTimeout(()=>{t.mounted&&(!t.isOffscreen&&!t.isPeeking&&Ve(Math.random()<.17),Qn())},e)}function Le(){if(clearTimeout(t.spontaneousTimer),!t.mounted||te())return;const e=Math.random()<.32?H(2500,4200):H(4800,9200);t.spontaneousTimer=setTimeout(()=>{if(!t.mounted)return;if(t.walking||t.isPeeking||t.isWalkPaused||t.startTimer||t.isOffscreen||h.isGliding||t.dodgeMode!=="none"){Le();return}const n=t.walker;if(!n)return;const i=d.activeTab==="today"&&Math.floor(t.x)===0?["still","still","ear-l","ear-r","ears-both","glance-sem","glance-up","look-around","head-tilt","posture","stroll","stroll"]:["still","still","still","ear-l","ear-r","glance-up","look-around","head-tilt","posture","stroll"];let s=i[Math.floor(Math.random()*i.length)];if(s===t.lastSpontaneousKind&&s!=="still"&&(s="still"),t.lastSpontaneousKind=s,s==="ear-l")J("left");else if(s==="ear-r")J("right");else if(s==="ears-both")J("both");else if(s==="glance-sem")j({gazeX:-1.9,gazeY:-.5,headRot:-1.9,holdMs:Math.round(H(1400,2200))});else if(s==="glance-up"){const o=H(-1.4,1.4);j({gazeX:o,gazeY:-1.35,headRot:o*.9,holdMs:Math.round(H(1500,2300))})}else if(s==="look-around"){const o=Math.random()<.5?-1:1;j({gazeX:o*2,gazeY:-.2,headRot:o*1.9,holdMs:0}),clearTimeout(t.lookTimer),t.lookTimer=setTimeout(()=>{t.lookTimer=null,!(!t.mounted||t.walking||t.isPeeking||t.dodgeMode!=="none")&&j({gazeX:-o*1.8,gazeY:-.3,headRot:-o*1.6,holdMs:950})},Math.round(H(520,820)))}else if(s==="head-tilt"){const o=Math.random()<.5?-1:1;j({gazeX:o*.8,gazeY:.2,headRot:o*H(2.4,3.8),holdMs:Math.round(H(1800,2600))})}else s==="posture"?(n.classList.add("posture-shift"),setTimeout(()=>n.classList.remove("posture-shift"),Math.round(H(1800,2600)))):s==="stroll"&&Jn();Le()},e)}function Jn(){if(!t.mounted||t.isTravel||t.isPeeking||t.dodgeMode!=="none")return;const e=Math.max(0,xe.indexOf(d.activeTab));if(Math.floor(Math.max(0,Math.min(2.99,t.x)))!==e)return;const{minX:a,maxX:i}=Ke(e),s=Ze(d.activeTab),o=s?Rt(s):null;let r=null;for(let c=0;c<5;c++){const f=tn(t.spotRatioByTab[e]??.5,.24),m=a+f*(i-a);if(!o||o.boxes.length===0){r=f;break}const p=ut(s,o,m,e);if(!p.hitInteractive&&p.maxOverlap===0){r=f;break}}if(r===null)return;t.spotRatioByTab[e]=r;const l=qe(e);if(!(Math.abs(l-t.x)<.025)){if(te()){t.x=l,t.targetX=l,Q(),Dt({allowReenter:!0});return}pe(),we(),t.targetTab=e,t.targetX=l,t.dir=l>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=H(Ye*.82,Ye*1.18),$e(t.visibleSpeed),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}}const Z={mountHabitat:null,updateHabitat:null,teardownHabitat:null,flushHabitatNote:null,renderHistory:null,syncHistorySelectedDay:null,renderSettings:null};function hi(e){Object.assign(Z,e)}function Pe(e){var a;const n=!!e;h.isGliding!==n&&(h.isGliding=n,(a=h.shellEl)==null||a.classList.toggle("is-gliding",n))}function nt(){h.tabRafId&&(cancelAnimationFrame(h.tabRafId),h.tabRafId=null),h.tabLastTs=0}function at(){h.scrubRafId&&(cancelAnimationFrame(h.scrubRafId),h.scrubRafId=null)}function Ot(){h.scrubRafId||(h.scrubRafId=requestAnimationFrame(()=>{h.scrubRafId=null,Oe()}))}function nn(){h.idleWarmId!==null&&(h.idleWarmIsRic&&typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(h.idleWarmId):clearTimeout(h.idleWarmId),h.idleWarmId=null,h.idleWarmIsRic=!1)}function ft(){if(!h.mounted||h.scrubActive||!h.dirty.history&&!h.dirty.settings)return;nn();const e=()=>{if(h.idleWarmId=null,h.idleWarmIsRic=!1,!(!h.mounted||h.scrubActive||h.tabRafId)){if(h.dirty.history){he("history"),h.dirty.settings&&ft();return}h.dirty.settings&&he("settings")}};typeof window.requestIdleCallback=="function"?(h.idleWarmIsRic=!0,h.idleWarmId=window.requestIdleCallback(e,{timeout:1100})):(h.idleWarmIsRic=!1,h.idleWarmId=setTimeout(e,220))}function ea(){var e;nt(),at(),nn(),Pe(!1),si(),(e=Z.teardownHabitat)==null||e.call(Z);for(const n of h.cleanupListeners)try{n()}catch{}h.cleanupListeners=[],h.mounted=!1,h.shellEl=null,h.trackEl=null,h.wallSeamsEl=null,h.floorTrackEl=null,h.tilesEl=null,h.activeBarEl=null,h.tileBtns=[],h.panes={today:null,history:null,settings:null},h.paneList=[],h.dirty={history:!0,settings:!0},h.tileW=120,h.lastActiveBtnIdx=-1,h.isGliding=!1,h.scrubActive=!1,h.suppressTileClick=!1}function Oe(){if(!h.mounted)return;const e=h.tabPos;if(h.trackEl&&(h.trackEl.style.transform=`translate3d(${(-e*33.333333).toFixed(4)}%, 0, 0)`),h.wallSeamsEl){const i=(e*3%1+1)%1;h.wallSeamsEl.style.transform=`translate3d(${(-i*24).toFixed(3)}%, 0, 0)`}h.floorTrackEl&&(h.floorTrackEl.style.transform=`rotateX(60deg) translate3d(${(-e*20).toFixed(4)}%, 0, 0)`),h.activeBarEl&&(h.activeBarEl.style.transform=`translate3d(${(e*100).toFixed(2)}%, 0, 0)`);const n=h.paneList;for(let i=0;i<n.length;i++){const s=n[i];if(!s)continue;const o=Math.abs(i-e)<.999?"visible":"hidden";s.style.visibility!==o&&(s.style.visibility=o)}t.mounted&&(t.walking&&Mt(performance.now()),Q(),t.walking&&!t.isOffscreen&&!t.walkRafId&&fe());const a=Math.max(0,Math.min(2,Math.round(e)));if(a!==h.lastActiveBtnIdx){h.lastActiveBtnIdx=a;for(let i=0;i<h.tileBtns.length;i++)h.tileBtns[i].classList.toggle("active",i===a)}}function he(e){var n,a,i,s,o;if(h.mounted)if(e==="today"){const r=h.panes.today;if(!r)return;u.mounted?(a=Z.updateHabitat)==null||a.call(Z,{}):(n=Z.mountHabitat)==null||n.call(Z,r)}else e==="history"?h.dirty.history&&h.panes.history?(h.dirty.history=!1,(i=Z.renderHistory)==null||i.call(Z,h.panes.history),hn("history")):h.panes.history&&((s=Z.syncHistorySelectedDay)==null||s.call(Z,h.panes.history)):e==="settings"&&h.dirty.settings&&h.panes.settings&&(h.dirty.settings=!1,(o=Z.renderSettings)==null||o.call(Z,h.panes.settings),hn("settings"))}function Nt(){nn(),he("today"),he("history"),he("settings")}function qt(e){return e<0?e*.22:e>2?2+(e-2)*.22:e}function _e(e,{immediate:n=!1,initialVelocity:a=null}={}){var c,f,m;const i=typeof e=="number"?Math.max(0,Math.min(2,e)):Math.max(0,xe.indexOf(e)),s=xe[i],o=d.activeTab;ct(),he(s),Math.abs(i-h.tabPos)>1.05&&he("history"),o==="today"&&s!=="today"&&((c=Z.flushHabitatNote)==null||c.call(Z,{playAudio:!1}),(f=u.splitflap)==null||f.blur()),d.activeTab=s,document.body.classList.toggle("mode-habitat",s==="today"),s==="today"&&u.mounted&&((m=Z.updateHabitat)==null||m.call(Z,{})),fi(i),h.tabTarget=i;const r=a!==null?a:h.tabVel;if(n||te()||!h.tabRafId&&Math.abs(i-h.tabPos)<.002&&Math.abs(r)<.015){nt(),at(),h.tabPos=i,h.tabVel=0,Oe(),Pe(!1);return}if(a!==null&&(h.tabVel=a),Pe(!0),h.tabRafId)return;h.tabLastTs=0;const l=p=>{if(!h.mounted||h.scrubActive){h.tabRafId=null,h.tabLastTs=0;return}const g=h.tabLastTs?Math.min(.032,(p-h.tabLastTs)/1e3):.016;h.tabLastTs=p;const v=h.tabTarget-h.tabPos,b=v*340-h.tabVel*35;if(h.tabVel+=b*g,h.tabPos+=h.tabVel*g,Math.abs(v)<.002&&Math.abs(h.tabVel)<.015){h.tabPos=h.tabTarget,h.tabVel=0,h.tabRafId=null,h.tabLastTs=0,Oe(),Pe(!1);return}Oe(),h.tabRafId=requestAnimationFrame(l)};h.tabRafId=requestAnimationFrame(l)}function mi(){const e=h.tilesEl;if(!e)return;const n=()=>{const k=e.clientWidth;k>0&&(h.tileW=Math.max(60,k/3))};if(n(),typeof ResizeObserver=="function"){const k=new ResizeObserver(n);k.observe(e),h.cleanupListeners.push(()=>k.disconnect())}h.tileBtns.forEach((k,x)=>{k.addEventListener("click",()=>{if(h.suppressTileClick){h.suppressTileClick=!1;return}x===xe.indexOf(d.activeTab)&&Math.abs(h.tabPos-x)<.02||(D("tick"),_e(x))})});let a=!1,i=!1,s=0,o=0,r=0,l=0,c=0,f=0,m=120,p=0;const g=k=>{if(k.touches.length!==1)return;const x=k.touches[0];a=!0,i=!1,s=x.clientX,o=x.clientY,r=x.clientX,l=performance.now(),c=0,f=h.tabPos,m=h.tileW,p=Math.max(0,Math.min(2,Math.round(h.tabPos)))},v=k=>{var R;if(!a||k.touches.length!==1)return;const x=k.touches[0],N=x.clientX-s,L=x.clientY-o;if(!i){if(Math.hypot(N,L)<6)return;if(Math.abs(L)>Math.abs(N)*1.4){a=!1;return}i=!0,h.scrubActive=!0,nt(),Nt(),Pe(!0),ct(),(R=u.splitflap)!=null&&R.isFocused()&&u.splitflap.blur()}k.preventDefault();const _=performance.now(),z=Math.max(1,_-l);c=(x.clientX-r)/z,r=x.clientX,l=_,h.tabPos=qt(f+N/m),Ot();const M=Math.max(0,Math.min(2,Math.round(h.tabPos)));M!==p&&(p=M,D("tick"))},b=()=>{if(!a||(a=!1,!i))return;i=!1,h.scrubActive=!1,at(),Oe(),h.suppressTileClick=!0,setTimeout(()=>{h.suppressTileClick=!1},80);const k=c*1e3/m,x=Math.max(-.55,Math.min(.55,k*.085)),N=Math.max(0,Math.min(2,Math.round(h.tabPos+x)));_e(N,{initialVelocity:Math.max(-10,Math.min(10,k))})};e.addEventListener("touchstart",g,{passive:!0}),e.addEventListener("touchmove",v,{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0});let y=!1,S=!1,T=0,B=0,$=0,F=0,A=0,O=120,G=0;const w=k=>{k.pointerType!=="mouse"||k.button!==0||(y=!0,S=!1,T=k.clientX,B=k.clientX,$=performance.now(),F=0,A=h.tabPos,O=h.tileW,G=Math.max(0,Math.min(2,Math.round(h.tabPos))))},E=k=>{if(!y)return;const x=k.clientX-T;if(!S&&Math.abs(x)<6)return;S||(S=!0,h.scrubActive=!0,nt(),Nt(),Pe(!0),ct());const N=performance.now(),L=Math.max(1,N-$);F=(k.clientX-B)/L,B=k.clientX,$=N,h.tabPos=qt(A+x/O),Ot();const _=Math.max(0,Math.min(2,Math.round(h.tabPos)));_!==G&&(G=_,D("tick"))},I=()=>{if(!y||(y=!1,!S))return;S=!1,h.scrubActive=!1,at(),Oe(),h.suppressTileClick=!0,setTimeout(()=>{h.suppressTileClick=!1},80);const k=F*1e3/O,x=Math.max(-.55,Math.min(.55,k*.085)),N=Math.max(0,Math.min(2,Math.round(h.tabPos+x)));_e(N,{initialVelocity:Math.max(-10,Math.min(10,k))})};e.addEventListener("pointerdown",w),window.addEventListener("pointermove",E),window.addEventListener("pointerup",I),window.addEventListener("pointercancel",I);let q=0,W=!1,C=0,Y=null;const ae=k=>{k.preventDefault(),k.stopPropagation();const x=Math.abs(k.deltaX)>=Math.abs(k.deltaY)?k.deltaX:k.deltaY;if(Math.abs(x)<1)return;if(clearTimeout(Y),Y=setTimeout(()=>{q=0,W=!1,_e(d.activeTab)},140),W){if(performance.now()-C<240)return;W=!1}Nt(),Pe(!0),q+=x;const N=38,L=xe.indexOf(d.activeTab),_=Math.max(-.42,Math.min(.42,q/N*.38));if(nt(),h.tabPos=qt(L+_),Ot(),Math.abs(q)>=N){const z=q>0?1:-1,M=Math.max(0,Math.min(2,L+z));q=0,W=!0,C=performance.now(),at(),M!==L&&D("tick"),_e(M)}};e.addEventListener("wheel",ae,{passive:!1}),h.cleanupListeners.push(()=>{clearTimeout(Y),e.removeEventListener("touchstart",g),e.removeEventListener("touchmove",v),e.removeEventListener("touchend",b),e.removeEventListener("touchcancel",b),e.removeEventListener("pointerdown",w),e.removeEventListener("wheel",ae),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",I),window.removeEventListener("pointercancel",I)})}function ta(){ea();const e=se.rootEl;if(!e)return;e.classList.add("has-shell");const n=Math.max(0,xe.indexOf(d.activeTab));document.body.classList.toggle("mode-habitat",d.activeTab==="today");const a=Xa(),i=a?`background-image:url(${a})`:"",s='<span class="sidewalk-slab"></span>'.repeat(15);e.innerHTML=`
        <div class="app-device-frame">
            <div class="app-stage-shell" id="app-stage-shell">
                <div class="ios-status-cap" aria-hidden="true"></div>
                <!-- 1. Parete modulare continua in cemento caldo (scorre saldata al pavimento) -->
                <div class="app-wall-backdrop" aria-hidden="true">
                    <div class="wall-v-seams" id="wall-v-seams">
                        <div class="wall-v-seam s0"></div>
                        <div class="wall-v-seam s1"></div>
                        <div class="wall-v-seam s2"></div>
                        <div class="wall-v-seam s3"></div>
                        <div class="wall-v-seam s4"></div>
                        <div class="wall-v-seam s5"></div>
                    </div>
                    <div class="app-wall-grain" style="${i}"></div>
                </div>

                <!-- 2. Piano calpestabile superiore del marciapiede 3D scorrevole (15 lastre in prospettiva esatta) -->
                <div class="sidewalk-ledge-layer" aria-hidden="true">
                    <div class="sidewalk-floor-track" id="sidewalk-floor-track">
                        ${s}
                        <div class="sidewalk-floor-grain" style="${i}"></div>
                    </div>
                    <div class="sidewalk-ledge-shade"></div>
                </div>

                <!-- 3. Pista orizzontale continua appoggiata sul marciapiede: [Habitat | Storico | Impostazioni] -->
                <div class="app-views-viewport">
                    <div class="app-views-track" id="app-views-track">
                        <main class="app-view-pane pane-habitat" id="pane-today"></main>
                        <section class="app-view-pane pane-scroll" id="pane-history" aria-label="Storico"></section>
                        <section class="app-view-pane pane-scroll" id="pane-settings" aria-label="Impostazioni"></section>
                    </div>
                </div>

                <!-- 4. Oneto nel mondo continuo del marciapiede (cammina da una schermata all'altra per raggiungerti) -->
                <div class="oneto-world-layer" id="oneto-world-layer">
                    <div class="oneto-walker" id="oneto-walker">
                        <div class="oneto-dodge" id="oneto-dodge">
                            <div class="oneto-lean" id="oneto-lean">
                                <button class="oneto-sprite-btn" id="oneto-sprite-btn" aria-label="Oneto">
                                    ${$a()}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 5. Facciata frontale del marciapiede a 3 mattonelle uguali (i 3 menù al centro delle mattonelle) -->
                <nav class="sidewalk-dock" id="sidewalk-dock" aria-label="Navigazione principale">
                    <div class="sidewalk-face-bg" aria-hidden="true">
                        <div class="sidewalk-tile-seam t1"></div>
                        <div class="sidewalk-tile-seam t2"></div>
                        <div class="sidewalk-face-grain" style="${i}"></div>
                    </div>
                    <div class="sidewalk-active-bar" id="sidewalk-active-bar" aria-hidden="true">
                        <span></span>
                    </div>
                    <div class="sidewalk-tiles" id="sidewalk-tiles">
                        <button class="nav-tile ${n===0?"active":""}" data-tab="today">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="7" y="2.5" width="10" height="19" rx="5"/>
                                <circle cx="12" cy="7.5" r="1.5" fill="currentColor"/>
                                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                                <circle cx="12" cy="16.5" r="1.5" fill="currentColor"/>
                            </svg>
                            <span>Habitat</span>
                        </button>
                        <button class="nav-tile ${n===1?"active":""}" data-tab="history">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 3v18h18"/>
                                <path d="M7 14l4-4 3 3 5-6"/>
                            </svg>
                            <span>Storico</span>
                        </button>
                        <button class="nav-tile ${n===2?"active":""}" data-tab="settings">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="3"/>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                        </svg>
                        <span>Impostazioni</span>
                    </button>
                    </div>
                </nav>
            </div>
        </div>
    `,h.mounted=!0,h.shellEl=document.getElementById("app-stage-shell"),h.trackEl=document.getElementById("app-views-track"),h.wallSeamsEl=document.getElementById("wall-v-seams"),h.floorTrackEl=document.getElementById("sidewalk-floor-track"),h.tilesEl=document.getElementById("sidewalk-tiles"),h.activeBarEl=document.getElementById("sidewalk-active-bar"),h.tileBtns=Array.from(h.tilesEl.querySelectorAll(".nav-tile"));const o=document.getElementById("pane-today"),r=document.getElementById("pane-history"),l=document.getElementById("pane-settings");h.panes={today:o,history:r,settings:l},h.paneList=[o,r,l],h.dirty={history:!0,settings:!0},h.lastActiveBtnIdx=-1,h.isGliding=!1,h.tabPos=n,h.tabTarget=n,h.tabVel=0,mi(),ri(n),he("today"),d.activeTab!=="today"&&he(d.activeTab),Oe(),ft()}function ce(){var e;h.mounted&&(h.dirty.history=!0,h.dirty.settings=!0,u.mounted&&((e=Z.updateHabitat)==null||e.call(Z,{})),d.activeTab==="history"?he("history"):d.activeTab==="settings"&&he("settings"),ft())}const Vt=3,Be=22,gi=new Set([".",",","!","?",":",";","-","'",'"',"(",")","/","+","&","%","·","…"]);function yi(e){if(!e||e==="	"||e==="\r")return" ";if(e==="’"||e==="‘"||e==="`")return"'";if(e==="“"||e==="”")return'"';if(e==="–"||e==="—")return"-";const n=e.toUpperCase();if(/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(n)||gi.has(n))return n;const a=n.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/^[A-Z0-9]$/.test(a)?a:" "}function yn(e,{rows:n=Vt,cols:a=Be,caretOffset:i=-1,focused:s=!1}={}){const o=String(e??""),r=Array.from({length:n},()=>Array(a).fill(" "));if(!o.trim()){if(!s){const T="NOTA",B=Math.floor(n/2),$=Math.floor((a-T.length)/2);for(let F=0;F<T.length;F++)r[B][$+F]=T[F];return{grid:r,isPlaceholder:!0,overflow:!1,caret:null}}return{grid:r,isPlaceholder:!1,overflow:!1,caret:{row:0,col:0}}}let c=0,f=0,m=!1,p=null;const g=s&&i>=0,v=(T,B)=>{if(!g||p!==null)return;const $=Math.min(n-1,Math.max(0,T)),F=Math.min(a-1,Math.max(0,B));p={row:$,col:F}},b=o.length;let y=0,S=!1;for(;y<b;){const T=o[y];if(T===`
`){if(g&&i===y&&v(c,f),y++,S=!1,c++,f=0,c>=n){o.slice(y).trim().length>0&&(m=!0);break}continue}if(T===" "||T==="	"||T==="\r"){const O=y;for(;y<b&&(o[y]===" "||o[y]==="	"||o[y]==="\r");)g&&i===y&&v(c,Math.min(a-1,f+(f>0?1:0))),y++;f>0&&y>O&&(S=!0);continue}const B=y;for(;y<b&&o[y]!==" "&&o[y]!==`
`&&o[y]!=="	"&&o[y]!=="\r";)y++;const $=o.slice(B,y),F=S&&f>0,A=F?1:0;if(f>0&&$.length<=a&&f+A+$.length>a){if(c++,f=0,S=!1,c>=n){m=!0;break}}else if(F){if(f+1<a)f+=1;else if(c++,f=0,c>=n){m=!0;break}S=!1}for(let O=0;O<$.length;O++){const G=B+O;if(f>=a&&(c++,f=0,c>=n)){m=!0;break}g&&i===G&&v(c,f),r[c][f]=yi($[O]),f++}if(g&&i===y&&(f<a?v(c,f):c+1<n?v(c+1,0):v(n-1,a-1)),m)break}if(g&&p===null)if(c<n)if(S&&f>=a-1&&c+1<n)p={row:c+1,col:0};else{const T=Math.min(a-1,f+(S&&f>0&&f<a-1?1:0));p={row:c,col:T}}else p={row:n-1,col:a-1};return m&&(r[n-1][a-1]="…"),{grid:r,isPlaceholder:!1,overflow:m,caret:p}}function na(e,n=" "){return{el:e,topGlyph:e.querySelector(".sf-top .sf-glyph"),botGlyph:e.querySelector(".sf-bot .sf-glyph"),ch:n,placeholder:!1,animTop:null,animBot:null,leafTop:null,leafTopGlyph:null,leafBot:null,leafBotGlyph:null}}function vi(e){if(e.leafTop&&e.leafBot)return;const n=document.createElement("span");n.className="sf-leaf sf-leaf-top";const a=document.createElement("span");a.className="sf-glyph",n.appendChild(a);const i=document.createElement("span");i.className="sf-leaf sf-leaf-bot";const s=document.createElement("span");s.className="sf-glyph",i.appendChild(s),e.el.appendChild(n),e.el.appendChild(i),e.leafTop=n,e.leafTopGlyph=a,e.leafBot=i,e.leafBotGlyph=s}function pt(e){if(e.animTop){try{e.animTop.cancel()}catch{}e.animTop=null}if(e.animBot){try{e.animBot.cancel()}catch{}e.animBot=null}e.el.classList.remove("is-flipping")}function it(e,n,a=!1){pt(e),e.ch=n,e.placeholder=a,e.topGlyph.textContent=n,e.botGlyph.textContent=n,e.el.classList.toggle("is-empty",n===" "),e.el.classList.toggle("is-placeholder",a&&n!==" ")}function aa(e,n,a,i,s,o=68){if(s()||a===" "||typeof e.el.animate!="function")return it(e,a,i),!1;pt(e),vi(e),e.ch=a,e.placeholder=i,e.topGlyph.textContent=a,e.botGlyph.textContent=n,e.leafTopGlyph.textContent=n,e.leafBotGlyph.textContent=a,e.el.classList.remove("is-empty"),e.el.classList.toggle("is-placeholder",i),e.el.classList.add("is-flipping");const r=e.leafTop.animate([{transform:"perspective(220px) rotateX(0deg)",opacity:1},{transform:"perspective(220px) rotateX(-90deg)",opacity:.78}],{duration:o,easing:"cubic-bezier(0.55, 0.05, 0.85, 0.45)",fill:"forwards"}),l=e.leafBot.animate([{transform:"perspective(220px) rotateX(90deg)",opacity:.78},{transform:"perspective(220px) rotateX(0deg)",opacity:1}],{delay:o,duration:o,easing:"cubic-bezier(0.18, 0.72, 0.35, 1)",fill:"forwards"});return e.animTop=r,e.animBot=l,l.onfinish=()=>{e.animBot===l&&(e.botGlyph.textContent=a,pt(e))},!0}function bi(e,{prefersReducedMotion:n=()=>!1,onInput:a=()=>{},onFocusChange:i=()=>{},onBlurFlush:s=()=>{},onDayFlipSound:o=()=>{},onOpenOverflow:r=()=>{}}={}){if(!e)return null;const l=Vt*Be,c=Array.from({length:l},(x,N)=>{const L=Math.floor(N/Be),_=N%Be;return`<span class="sf-cell is-empty" data-r="${L}" data-c="${_}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`}).join("");e.innerHTML=`
        <div class="splitflap-housing" id="splitflap-housing">
            <span class="sf-screw tl" aria-hidden="true"></span>
            <span class="sf-screw tr" aria-hidden="true"></span>
            <span class="sf-screw bl" aria-hidden="true"></span>
            <span class="sf-screw br" aria-hidden="true"></span>

            <div class="splitflap-grid" id="splitflap-grid" aria-hidden="true">${c}</div>

            <textarea id="splitflap-textarea"
                      class="sf-input-overlay"
                      rows="3"
                      spellcheck="true"
                      autocomplete="off"
                      autocapitalize="sentences"
                      aria-label="Pensiero del giorno"></textarea>

            <button type="button" class="sf-done-btn" id="sf-done-btn"
                    title="Chiudi tastiera" aria-label="Fine">Fine</button>

            <button type="button" class="sf-overflow-btn hidden" id="sf-overflow-btn"
                    title="Apri nota completa" aria-label="Apri nota completa">…</button>
        </div>
    `;const f=e.querySelector("#splitflap-housing"),m=e.querySelector("#splitflap-textarea"),p=e.querySelector("#sf-done-btn"),g=e.querySelector("#sf-overflow-btn"),b=Array.from(e.querySelectorAll(".sf-cell")).map(x=>na(x," "));let y=!1,S="",T=-1,B=null,$=null,F=[];const A=()=>{clearTimeout(B),B=null,$&&(cancelAnimationFrame($),$=null),F=[]},O=(x,N,L,_)=>{aa(x,N,L,_,n,68)},G=x=>{const N=x?x.row*Be+x.col:-1;T!==N&&(T>=0&&b[T]&&b[T].el.classList.remove("is-caret"),T=N,T>=0&&b[T]&&b[T].el.classList.add("is-caret"))},w=(x,{mode:N="instant"}={})=>{const L=y?m.selectionStart??x.length:-1,_=yn(x,{caretOffset:L,focused:y});g==null||g.classList.toggle("hidden",!_.overflow),G(_.caret);const z=[];for(let M=0;M<Vt;M++)for(let R=0;R<Be;R++){const X=M*Be+R,V=b[X],K=_.grid[M][R];(V.ch!==K||V.placeholder!==_.isPlaceholder)&&z.push({cell:V,prevCh:V.ch,nextCh:K,r:M,c:R})}if(z.length===0)return!1;if(N==="instant"||n()){for(const M of z)it(M.cell,M.nextCh,_.isPlaceholder);return N==="day"&&n()&&typeof f.animate=="function"&&f.animate([{opacity:.72},{opacity:1}],{duration:140,easing:"ease-out"}),!0}if(N==="type"){for(const M of z)M.nextCh===" "?it(M.cell," ",_.isPlaceholder):O(M.cell,M.prevCh,M.nextCh,_.isPlaceholder);return!0}if(N==="day"){const M=performance.now(),R=[];for(const X of z){if(X.nextCh===" "){it(X.cell," ",_.isPlaceholder);continue}const V=Math.min(220,Math.round((X.r*2.2+X.c*.65)*15));R.push({cell:X.cell,prevCh:X.prevCh,nextCh:X.nextCh,isPlaceholder:_.isPlaceholder,due:M+V})}if(R.length>0){R.sort((V,K)=>V.due-K.due),F=R,o();const X=V=>{for(;F.length>0&&F[0].due<=V;){const K=F.shift();O(K.cell,K.prevCh,K.nextCh,K.isPlaceholder)}F.length>0?$=requestAnimationFrame(X):$=null};$=requestAnimationFrame(X)}return!0}return!1},E=()=>{if(!y)return;const x=m.selectionStart??m.value.length,N=yn(m.value,{caretOffset:x,focused:!0});G(N.caret)},I=()=>{A(),S=m.value,w(S,{mode:"type"}),a(S)},q=()=>{A(),y=!0,f.classList.add("is-focused"),w(m.value,{mode:"instant"}),i(!0)},W=()=>{y=!1,f.classList.remove("is-focused"),w(m.value,{mode:"instant"}),i(!1),s(m.value)},C=x=>{x.key==="Escape"&&m.blur()},Y=x=>{x.preventDefault(),x.stopPropagation(),m.blur()},ae=x=>{x.stopPropagation(),m.blur()},k=x=>{x.stopPropagation(),m.blur(),r()};return m.addEventListener("input",I),m.addEventListener("focus",q),m.addEventListener("blur",W),m.addEventListener("keydown",C),m.addEventListener("keyup",E),m.addEventListener("click",E),p==null||p.addEventListener("mousedown",Y),p==null||p.addEventListener("click",ae),g==null||g.addEventListener("click",k),w("",{mode:"instant"}),{setValue(x,{animateDay:N=!1}={}){const L=String(x??"");if(A(),S=L,document.activeElement!==m&&(m.value=L),!N){w(L,{mode:"instant"});return}B=setTimeout(()=>{B=null,w(S,{mode:"day"})},115)},focus(){m.focus();try{const x=m.value.length;m.setSelectionRange(x,x),E()}catch{}},blur(){m.blur()},isFocused(){return y},getValue(){return m.value},setSaveIndicator(x){f.classList.toggle("is-saving",x==="saving")},destroy(){A();for(const x of b)pt(x);m.removeEventListener("input",I),m.removeEventListener("focus",q),m.removeEventListener("blur",W),m.removeEventListener("keydown",C),m.removeEventListener("keyup",E),m.removeEventListener("click",E),p==null||p.removeEventListener("mousedown",Y),p==null||p.removeEventListener("click",ae),g==null||g.removeEventListener("click",k)}}}function wi(e){const n=Math.max(0,Math.min(359999,Math.floor(Number(e)||0))),a=Math.floor(n/3600),i=Math.floor(n%3600/60),s=n%60,o=String(a).padStart(2,"0"),r=String(i).padStart(2,"0"),l=String(s).padStart(2,"0"),c=a>0;return{showHours:c,digits:[o[0],o[1],r[0],r[1],l[0],l[1]],text:c?`${o}:${r}:${l}`:`${r}:${l}`}}function xi(e,{prefersReducedMotion:n=()=>!1,onInputFocus:a=()=>{},onInputPreview:i=()=>{},onInputCommit:s=()=>{},onInputCancel:o=()=>{}}={}){if(!e)return null;const r=(O,G=!1)=>`
        <span class="sf-cell chrono-sf-cell${G?" is-hour-slot":""}" data-chrono-digit="${O}">
            <span class="sf-half sf-top"><span class="sf-glyph">0</span></span>
            <span class="sf-half sf-bot"><span class="sf-glyph">0</span></span>
        </span>
    `;e.innerHTML=`
        <div class="chrono-sf-housing" id="chrono-sf-housing" role="timer" aria-live="off" aria-label="Cronometro 00:00">
            <span class="sf-screw tl" aria-hidden="true"></span>
            <span class="sf-screw tr" aria-hidden="true"></span>
            <span class="sf-screw bl" aria-hidden="true"></span>
            <span class="sf-screw br" aria-hidden="true"></span>
            <span class="chrono-sf-led" aria-hidden="true"></span>

            <div class="chrono-sf-digits" aria-hidden="true">
                ${r(0,!0)}
                ${r(1,!0)}
                <span class="chrono-sf-colon is-hour-slot">:</span>
                ${r(2)}
                ${r(3)}
                <span class="chrono-sf-colon">:</span>
                ${r(4)}
                ${r(5)}
            </div>

            <input id="hab-time-input"
                   class="chrono-sf-input-overlay"
                   type="text"
                   inputmode="decimal"
                   autocomplete="off"
                   aria-label="Tocca per modificare i minuti">
        </div>
    `;const l=e.querySelector("#chrono-sf-housing"),c=e.querySelector("#hab-time-input"),m=Array.from(e.querySelectorAll(".chrono-sf-cell")).map(O=>na(O,"0"));let p=0,g="00:00",v=0,b=!1,y=!1,S=!1;const T=()=>{y=!0,S=!1,l.classList.add("is-focused"),a(c);try{c.select()}catch{}},B=()=>{S=!0,i(c.value)},$=O=>{O.key==="Enter"?(O.preventDefault(),c.blur()):O.key==="Escape"&&(O.preventDefault(),S=!1,o(c),c.blur())},F=()=>{y=!1,l.classList.remove("is-focused"),S&&(S=!1,s(c.value))},A=()=>{(!y&&S||y)&&(S=!1,s(c.value))};return c==null||c.addEventListener("focus",T),c==null||c.addEventListener("input",B),c==null||c.addEventListener("keydown",$),c==null||c.addEventListener("blur",F),c==null||c.addEventListener("change",A),{setSeconds(O,{animate:G=!0}={}){const w=Math.max(0,Math.floor(Number(O)||0)),E=wi(w);p=w,g=E.text,E.showHours!==b&&(b=E.showHours,l.classList.toggle("is-hours",b));let I=0;const q=E.showHours?0:2;for(let W=0;W<6;W++){const C=m[W],Y=E.digits[W];C.ch!==Y&&(I++,G&&W>=q?aa(C,C.ch,Y,!1,n,62):it(C,Y,!1))}return v=I,I>0&&l.setAttribute("aria-label",`Cronometro ${E.text}`),I},setInputValue(O,G=null){c&&(y||(c.value=String(O??"")),G&&c.setAttribute("aria-label",G))},setRunning(O){l.classList.toggle("is-running",!!O)},isFocused(){return y},blur(){c==null||c.blur()},getInputEl(){return c},getSeconds(){return p},getFormattedText(){return g},getLastChangedCount(){return v},destroy(){for(const O of m)pt(O);c==null||c.removeEventListener("focus",T),c==null||c.removeEventListener("input",B),c==null||c.removeEventListener("keydown",$),c==null||c.removeEventListener("blur",F),c==null||c.removeEventListener("change",A)}}}async function ia(e,n,{playAudio:a=!1}={}){var f,m,p;if(!d.user||!e)return;const i=String(n??"").trim(),s=Jt(e),o=((s==null?void 0:s.note)||"").trim();if(i===o){(f=u.splitflap)==null||f.setSaveIndicator("idle");return}const r=d.notes,l=d.notesMap.get(e)||null,c=r.filter(g=>g.entry_date!==e);if(i){const g={entry_date:e,note:i,is_demo:!1};c.unshift(g),d.notesMap.set(e,g)}else d.notesMap.delete(e);d.notes=c,h.dirty.history=!0;try{const g=await Pn(d.user.id,e,i,!1);d.notes=d.notes.filter(v=>v.entry_date!==e),g?(d.notes.unshift(g),d.notesMap.set(e,g)):d.notesMap.delete(e),(m=u.splitflap)==null||m.setSaveIndicator("idle"),a&&Ct("flap")}catch{d.notes=r,l?d.notesMap.set(e,l):d.notesMap.delete(e),(p=u.splitflap)==null||p.setSaveIndicator("idle"),D("warning"),ke("Impossibile salvare la nota.")}}function ki(e,n){var a;u.pendingNoteDate=e,u.pendingNoteText=n,(a=u.splitflap)==null||a.setSaveIndicator("saving"),clearTimeout(u.noteSaveTimer),u.noteSaveTimer=setTimeout(()=>{const i=u.pendingNoteDate,s=u.pendingNoteText;u.noteSaveTimer=null,u.pendingNoteDate=null,u.pendingNoteText=null,i!==null&&ia(i,s,{playAudio:!0})},550)}function De({playAudio:e=!0}={}){if(clearTimeout(u.noteSaveTimer),u.noteSaveTimer=null,u.pendingNoteDate===null)return;const n=u.pendingNoteDate,a=u.pendingNoteText;u.pendingNoteDate=null,u.pendingNoteText=null,ia(n,a,{playAudio:e})}let st=null;function ze(e,n){return`${e}::${n}`}function ve(e,n){return!!(P.running&&P.entryDate===e&&P.categoryId===n)}function Ae(e,n){if(ve(e,n)){const r=Math.max(0,Math.floor((Date.now()-P.startedAtMs)/1e3));return Math.max(0,P.baseSeconds+r)}const a=ze(e,n),i=Ee(e,n),s=i&&i.value_num!==null&&i.value_num!==void 0?Number(i.value_num):0,o=Math.max(0,Math.round(s*60));if(P.secondsByKey.has(a)){const r=P.secondsByKey.get(a);if(Math.abs(r-o)<=1)return r}return o}function sa(e){const n=Math.max(0,Math.round(Number(e)||0));return n<=0?null:Math.max(.02,Number((n/60).toFixed(2)))}function vn(e){const n=String(e??"").trim().replace(",",".");if(!n)return 0;if(n.includes(":")){const i=n.split(":").map(s=>Number(s.trim()));if(i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[1]>=0)return Math.min(359999,Math.round(i[0]*60+i[1]));if(i.length===3&&i.every(s=>Number.isFinite(s)&&s>=0))return Math.min(359999,Math.round(i[0]*3600+i[1]*60+i[2]))}const a=Number(n);return!Number.isFinite(a)||a<=0?0:Math.min(359999,Math.round(a*60))}function St(e){if(e<=0)return"";const n=Number((e/60).toFixed(2));return String(n)}function an(e,n,a){if(!(e!=null&&e.thresholdBands)||!n)return;const{yellowMin:i,greenMin:s}=je(n),o=s-1;e.thRedLabel&&(e.thRedLabel.textContent=`<${i}`),e.thYellowLabel&&(e.thYellowLabel.textContent=o>i?`${i}–${o}`:`${i}`),e.thGreenLabel&&(e.thGreenLabel.textContent=`≥${s}`);for(const r of e.thresholdBands)r.classList.toggle("is-reached",r.dataset.band===a)}function sn(e,n,{isNumeric:a=!1,isChronoLive:i=!1}={}){var s,o,r,l;(s=e.chassis)==null||s.classList.toggle("is-auto",a),(o=e.chassis)==null||o.classList.toggle("is-chrono-live",i),(r=e.semCap)==null||r.classList.toggle("is-auto",a),(l=e.semCap)==null||l.classList.toggle("is-chrono-live",i),["red","yellow","green"].forEach(c=>{var p,g,v,b,y;const f=e.lenses[c];if(!f)return;const m=n===c;(p=f.btn)==null||p.classList.toggle("active",m),(g=f.btn)==null||g.setAttribute("aria-pressed",String(m)),(v=f.btn)==null||v.setAttribute("aria-disabled",String(a)),(b=f.unit)==null||b.classList.toggle("is-lit",m),(y=f.wash)==null||y.classList.toggle("is-on",m)})}function Fe({animateFlip:e=!0}={}){var l,c,f,m;if(!P.running||!u.mounted||!u.refs)return;const n=u.refs,a=ee()[d.activeCategoryIndex];if(!!!(a&&a.type==="numeric"&&ve(d.selectedDate,a.id)))return;const s=Ae(d.selectedDate,a.id);if(s===P.lastRenderedSec)return;P.lastRenderedSec=s,(l=u.chronoSplitflap)!=null&&l.isFocused()||((c=u.chronoSplitflap)==null||c.setSeconds(s,{animate:e}),(f=u.chronoSplitflap)==null||f.setInputValue(St(s))),(m=u.chronoSplitflap)==null||m.setRunning(!0);const o=s/60,r=s>0?be(a,o):null;sn(n,r,{isNumeric:!0,isChronoLive:!0}),an(n,a,r),n.timeMinus&&(n.timeMinus.disabled=s<=0),r!==P.lastSemColor&&(P.lastSemColor=r,r&&(Ct(`lens-${r}`),j({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1100}),J("left")))}async function on({silent:e=!1}={}){if(!P.running)return null;const n=P.entryDate,a=P.categoryId,i=Math.max(0,Math.round((Date.now()-P.startedAtMs)/1e3)),s=Math.max(0,P.baseSeconds+i);clearInterval(P.tickTimer),P.tickTimer=null,P.running=!1,P.categoryId=null,P.entryDate=null,P.startedAtMs=0,P.lastRenderedSec=-1,P.lastSemColor=null,P.secondsByKey.set(ze(n,a),s);const o=sa(s);return e||D("chrono-stop"),await Ge(n,a,{value_color:null,value_num:o,silentFeedback:!0}),{totalSec:s,savedMin:o}}async function Ti(e,n){if(!n||n.type!=="numeric")return;P.running&&await on({silent:!0});const a=Ae(e,n.id);P.running=!0,P.categoryId=n.id,P.entryDate=e,P.baseSeconds=a,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,P.lastSemColor=a>0?be(n,a/60):null,clearInterval(P.tickTimer),P.tickTimer=setInterval(()=>{Fe({animateFlip:!0})},250),D("chrono-start"),u.mounted&&(oe({syncWheel:!1}),Fe({animateFlip:!1}))}function wt(e=null){var a;const n=e||((a=u.refs)==null?void 0:a.chronoFloorBtn);n&&(n.classList.add("is-pressing"),clearTimeout(st),st=setTimeout(()=>{st=null,n.classList.remove("is-pressing")},180))}function Mi(){const e=ee()[d.activeCategoryIndex];if(!e||e.type!=="numeric")return;const n=d.selectedDate,a=e;D("tick"),di(()=>{wt(),ve(n,a.id)?on({silent:!1}):Ti(n,a)})}function Si(){if(De({playAudio:!1}),P.running&&on({silent:!0}),clearInterval(P.tickTimer),P.tickTimer=null,clearTimeout(st),st=null,u.splitflap){try{u.splitflap.destroy()}catch{}u.splitflap=null}if(u.chronoSplitflap){try{u.chronoSplitflap.destroy()}catch{}u.chronoSplitflap=null}u.dragRafId&&cancelAnimationFrame(u.dragRafId),u.wheelRafId&&cancelAnimationFrame(u.wheelRafId),u.wheelDragRafId&&cancelAnimationFrame(u.wheelDragRafId),u.dragRafId=null,u.wheelRafId=null,u.wheelDragRafId=null,u.pendingWheelRawPos=null,u.pendingWheelLiveSwitch=!1,u.wheelSpinning=!1,u.wheelLastTs=0,u.wheelVel=0,u.wheelItems=[],u.wheelListSig="",u.wheelDragActive=!1,u.suppressWheelClick=!1;for(const e of u.cleanupListeners)try{e()}catch{}u.cleanupListeners=[],u.mounted=!1,u.stageEl=null,u.refs=null,u.lastMonthLabel="",u.lastTimelineDate="",u.lastTimelineToday="",u.lastTimelineIsos=[],u.lastNoteDateRendered=null}function Ei(e){const n=d.settings.theme==="light",a=lt(),i=Array.from({length:7},(r,l)=>`
        <button class="day-slot" data-slot-idx="${l}" data-jump-day="">
            <span class="day-slot-frame">
                <span class="day-slot-wk"></span>
                <span class="day-slot-num"></span>
            </span>
            <span class="day-slot-dot" aria-hidden="true"></span>
        </button>
    `).join("");e.innerHTML=`
        <section class="habitat-stage" id="habitat-stage">
            <!-- 1. INTESTAZIONE MENSILE + TIMELINE ORIZZONTALE DIRETTAMENTE SULLA PARETE -->
            <div class="timeline-zone">
                <div class="timeline-month-row">
                    <span class="timeline-month-label" id="timeline-month-label"></span>
                    <button class="day-jump-today hidden" id="day-jump-today">Oggi</button>
                </div>
                <div class="timeline-viewport">
                    <div class="day-ruler-track" id="day-ruler-track">${i}</div>
                </div>
            </div>

            <!-- 2. CARTELLONE SPLIT-FLAP "PENSIERO DEL GIORNO" MONTATO SULLA PARETE -->
            <div class="splitflap-zone" id="splitflap-zone"></div>

            <!-- 3. CAMERA HABITAT: SEMAFORO 3D FISSO SX + SELETTORE CATEGORIE & ONETO DX -->
            <div class="hab-chamber" id="hab-chamber">
                <!-- Marchi tecnici opzionali (attivi solo se abilitati in Impostazioni) -->
                <div class="hab-tech-layer" id="hab-tech-layer" aria-hidden="true">
                    ${a?Qt({isLight:n}):""}
                </div>

                <!-- Bagliore GPU-only (3 layer statici crossfaded solo con opacity) -->
                <div class="hab-light-wash" aria-hidden="true">
                    <div class="hab-wash-layer wash-red" id="wash-red"></div>
                    <div class="hab-wash-layer wash-yellow" id="wash-yellow"></div>
                    <div class="hab-wash-layer wash-green" id="wash-green"></div>
                </div>

                <!-- Cartellone Cronometro Split-Flap (unico display cliccabile e modificabile, centrato sopra il semaforo) -->
                <div class="hab-time-bar is-hidden" id="hab-time-bar" role="group" aria-label="Cronometro e soglie">
                    <div class="chrono-sf-mount" id="chrono-splitflap-mount"></div>
                    <div class="hab-time-thresholds" id="hab-time-thresholds" aria-label="Soglie semaforo">
                        <span class="chrono-th-band" data-band="red"><i class="chrono-th-dot red"></i><span id="th-red-label">&lt;15</span></span>
                        <span class="chrono-th-band" data-band="yellow"><i class="chrono-th-dot yellow"></i><span id="th-yellow-label">15–29</span></span>
                        <span class="chrono-th-band" data-band="green"><i class="chrono-th-dot green"></i><span id="th-green-label">≥30</span></span>
                    </div>
                </div>

                <!-- COLONNA SINISTRA: SEMAFORO 3D SEMPRE VISIBILE SU PALO TORNITO CON BASE A PAVIMENTO -->
                <div class="semaphore-tower-anchor" id="semaphore-tower-anchor">
                    <div class="semaphore-head-wrap">
                        <div class="semaphore-cap" id="semaphore-cap" aria-hidden="true"></div>
                        <div class="semaphore-chassis" id="semaphore-chassis" role="group" aria-label="Semaforo giornaliero">
                            <span class="chassis-rivet tl" aria-hidden="true"></span>
                            <span class="chassis-rivet tr" aria-hidden="true"></span>
                            <span class="chassis-rivet bl" aria-hidden="true"></span>
                            <span class="chassis-rivet br" aria-hidden="true"></span>

                            <div class="chassis-lenses">
                                <div class="tower-lens-unit" id="unit-red">
                                    <div class="lens-bloom bloom-red" aria-hidden="true"></div>
                                    <div class="tower-lens-well">
                                        <button class="tower-lens" id="lens-red" data-color="red" aria-label="Luce rossa">
                                            <span class="lens-lit" aria-hidden="true"></span>
                                        </button>
                                    </div>
                                </div>
                                <div class="tower-lens-unit" id="unit-yellow">
                                    <div class="lens-bloom bloom-yellow" aria-hidden="true"></div>
                                    <div class="tower-lens-well">
                                        <button class="tower-lens" id="lens-yellow" data-color="yellow" aria-label="Luce gialla">
                                            <span class="lens-lit" aria-hidden="true"></span>
                                        </button>
                                    </div>
                                </div>
                                <div class="tower-lens-unit" id="unit-green">
                                    <div class="lens-bloom bloom-green" aria-hidden="true"></div>
                                    <div class="tower-lens-well">
                                        <button class="tower-lens" id="lens-green" data-color="green" aria-label="Luce verde">
                                            <span class="lens-lit" aria-hidden="true"></span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ${Ra()}
                    </div>
                </div>

                <!-- COLONNA DESTRA: RUOTA INVISIBILE CATEGORIE (ELEMENTO COMPLETAMENTE TRASPARENTE) -->
                <div class="hab-right-panel" id="hab-right-panel">
                    <span class="cat-wheel-needle" aria-hidden="true"></span>
                    <div class="cat-wheel-dial" id="cat-wheel-dial" role="listbox" aria-label="Ruota categorie"></div>
                </div>

                <!-- PULSANTIERA INDUSTRIALE A 3 TASTI CHE EMERGE DAL MARCIAPIEDE (−5 | PLAY/PAUSA | +5) -->
                <div class="chrono-floor-dock is-retracted" id="chrono-floor-dock" role="group" aria-label="Comandi cronometro">
                    <div class="chrono-floor-mask">
                        <div class="chrono-floor-deck">
                            <span class="deck-rivet l" aria-hidden="true"></span>
                            <span class="deck-rivet r" aria-hidden="true"></span>

                            <button type="button" class="chrono-key chrono-key-step" id="hab-time-minus" aria-label="Diminuisci di 5 minuti">
                                <span class="chrono-key-cap">
                                    <span class="chrono-key-glyph">−5</span>
                                </span>
                            </button>

                            <button type="button" class="chrono-key chrono-key-play" id="chrono-floor-btn"
                                    aria-label="Avvia cronometro" aria-pressed="false">
                                <span class="chrono-key-cap">
                                    <span class="chrono-play-icon" aria-hidden="true"></span>
                                </span>
                            </button>

                            <button type="button" class="chrono-key chrono-key-step" id="hab-time-plus" aria-label="Aumenta di 5 minuti">
                                <span class="chrono-key-cap">
                                    <span class="chrono-key-glyph">+5</span>
                                </span>
                            </button>
                        </div>
                    </div>
                    <div class="chrono-floor-slot" aria-hidden="true"></div>
                </div>
            </div>
        </section>
    `,u.mounted=!0,u.stageEl=document.getElementById("habitat-stage"),u.lastMonthLabel="",u.wheelListSig="",u.wheelItems=[],u.wheelPos=d.activeCategoryIndex,u.wheelTarget=d.activeCategoryIndex,u.wheelVel=0,u.lastNoteDateRendered=null;const s=document.getElementById("day-ruler-track"),o=s?Array.from(s.querySelectorAll(".day-slot")).map(r=>({btn:r,wk:r.querySelector(".day-slot-wk"),num:r.querySelector(".day-slot-num"),dot:r.querySelector(".day-slot-dot")})):[];u.refs={chamber:document.getElementById("hab-chamber"),rightPanel:document.getElementById("hab-right-panel"),dayTrack:s,daySlots:o,catWheelDial:document.getElementById("cat-wheel-dial"),monthLabel:document.getElementById("timeline-month-label"),jumpTodayBtn:document.getElementById("day-jump-today"),semCap:document.getElementById("semaphore-cap"),chassis:document.getElementById("semaphore-chassis"),timeBar:document.getElementById("hab-time-bar"),timeMinus:document.getElementById("hab-time-minus"),timePlus:document.getElementById("hab-time-plus"),thRedLabel:document.getElementById("th-red-label"),thYellowLabel:document.getElementById("th-yellow-label"),thGreenLabel:document.getElementById("th-green-label"),thresholdBands:Array.from(document.querySelectorAll("#hab-time-thresholds .chrono-th-band")),chronoFloorDock:document.getElementById("chrono-floor-dock"),chronoFloorBtn:document.getElementById("chrono-floor-btn"),lenses:{red:{unit:document.getElementById("unit-red"),btn:document.getElementById("lens-red"),wash:document.getElementById("wash-red")},yellow:{unit:document.getElementById("unit-yellow"),btn:document.getElementById("lens-yellow"),wash:document.getElementById("wash-yellow")},green:{unit:document.getElementById("unit-green"),btn:document.getElementById("lens-green"),wash:document.getElementById("wash-green")}}},u.splitflap=bi(document.getElementById("splitflap-zone"),{prefersReducedMotion:te,onInput:r=>{ki(d.selectedDate,r)},onBlurFlush:()=>{De({playAudio:!0})},onDayFlipSound:()=>{D("flap")},onOpenOverflow:()=>{De({playAudio:!1}),D("action"),Di()}}),u.chronoSplitflap=xi(document.getElementById("chrono-splitflap-mount"),{prefersReducedMotion:te,onInputFocus:r=>{D("tick");const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ae(d.selectedDate,l.id);r.value=St(c)},onInputPreview:r=>{var m;const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=vn(r);(m=u.chronoSplitflap)==null||m.setSeconds(c,{animate:!0});const f=c>0?be(l,c/60):null;sn(u.refs,f,{isNumeric:!0,isChronoLive:ve(d.selectedDate,l.id)}),an(u.refs,l,f)},onInputCancel:r=>{var f;const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ae(d.selectedDate,l.id);r.value=St(c),(f=u.chronoSplitflap)==null||f.setSeconds(c,{animate:!1}),oe({syncWheel:!1})},onInputCommit:async r=>{const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ae(d.selectedDate,l.id),f=vn(r),m=sa(f);if(ve(d.selectedDate,l.id)){P.baseSeconds=f,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,D(f===0?"clear":f>=c?"chrono-up":"chrono-down"),Fe({animateFlip:!0});return}if(f===c){oe({syncWheel:!1});return}P.secondsByKey.set(ze(d.selectedDate,l.id),f),await Ge(d.selectedDate,l.id,{value_color:null,value_num:m,feedbackKind:m===null?"clear":f>=c?"chrono-up":"chrono-down"})}}),Li(),Ai(u.stageEl),requestAnimationFrame(()=>{oa(),Ne()}),oe({})}function oa(){const e=u.refs;if(e!=null&&e.chamber){const n=e.chamber.clientWidth,a=e.chamber.clientHeight;n>0&&(u.chamberW=n),a>0&&(u.chamberH=a)}if(e!=null&&e.catWheelDial){const n=e.catWheelDial.clientHeight;n>0&&(u.dialH=n)}if(u.stageEl){const n=u.stageEl.clientWidth,a=u.stageEl.clientHeight;n>0&&(u.stageW=n),a>0&&(u.stageH=a)}Yt()}function ht(){const e=u.chamberW||390,n=u.chamberH||580,a=e/Math.max(1,n)>1.15,i=u.dialH||(a?Math.max(88,Math.min(160,n*.54)):Math.max(168,Math.min(480,n*.65))),s=a?Math.max(54,i*.52):Math.max(105,i*.58),o=s*2.15,r=a?44:34,l=a?76:86,c=r*Math.PI/180,f=Math.max(54,Math.min(118,s*c*.84));return{chW:e,chH:n,dialH:i,isShort:a,radius:s,perspective:o,stepDeg:r,maxAngleDeg:l,slotSpan:f}}function Ue(e){var a,i,s,o;const n=!!e;u.wheelSpinning!==n&&(u.wheelSpinning=n,(i=(a=u.refs)==null?void 0:a.catWheelDial)==null||i.classList.toggle("is-spinning",n),(o=(s=u.refs)==null?void 0:s.rightPanel)==null||o.classList.toggle("is-spinning",n))}function Ne(){const e=u.wheelItems;if(!e||e.length===0)return;const{radius:n,perspective:a,stepDeg:i,maxAngleDeg:s}=ht(),o=u.wheelPos,r=d.activeCategoryIndex,l=a.toFixed(1),c=n.toFixed(1),f=s>80?16:20,m=s-f;for(let p=0;p<e.length;p++){const g=e[p],{el:v,metaEl:b,dotEl:y}=g,S=p-o,T=-S*i,B=Math.abs(T);if(B>=s){g.hidden||(v.style.opacity="0",v.style.visibility="hidden",v.style.pointerEvents="none",g.hidden=!0);continue}const $=T*Math.PI/180,F=Math.max(0,Math.cos($)),A=Math.abs(S),O=B>m?Math.max(0,(s-B)/f):1,G=Math.pow(F,1.25)*(.55+.45*Math.pow(F,5))*O,w=Math.max(0,1-A*2.2),E=10-Math.min(9,Math.round(A*3));let I=0;g.dotColor&&A>.42&&A<1.65&&(A<.78?I=(A-.42)/.36:A<=1.25?I=1:I=(1.65-A)/.4),g.hidden&&(v.style.visibility="visible",g.hidden=!1),v.style.opacity=G.toFixed(3),g.zLayer!==E&&(v.style.zIndex=String(E),g.zLayer=E);const q=G>.12;g.canTap!==q&&(v.style.pointerEvents=q?"auto":"none",g.canTap=q),v.style.transform=`translate3d(0, -50%, 0) perspective(${l}px) translateZ(-${c}px) rotateX(${T.toFixed(2)}deg) translateZ(${c}px)`;const W=A<.32;g.centered!==W&&(v.classList.toggle("is-centered",W),g.centered=W);const C=p===r;if(g.selected!==C&&(v.setAttribute("aria-selected",String(C)),g.selected=C),b&&(b.style.opacity=w.toFixed(3)),y){const Y=I.toFixed(3);g.dotOpacityStr!==Y&&(y.style.opacity=Y,g.dotOpacityStr=Y)}}}function mt(){u.wheelRafId&&(cancelAnimationFrame(u.wheelRafId),u.wheelRafId=null),u.wheelLastTs=0}function xt(){u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos=null}function ra(){if(u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos===null)return;const e=u.pendingWheelRawPos,n=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,ua(e,n)}function jt(e,n=!0){u.pendingWheelRawPos=e,u.pendingWheelLiveSwitch=n,!u.wheelDragRafId&&(u.wheelDragRafId=requestAnimationFrame(()=>{if(u.wheelDragRafId=null,u.pendingWheelRawPos===null)return;const a=u.pendingWheelRawPos,i=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,ua(a,i)}))}function He(e,{immediate:n=!1,initialVelocity:a=null}={}){const i=Math.max(0,ee().length-1),s=Math.max(0,Math.min(i,e));u.wheelTarget=s;const o=a!==null?a:u.wheelVel;if(n||te()||!u.wheelRafId&&Math.abs(s-u.wheelPos)<.002&&Math.abs(o)<.015){mt(),xt(),u.wheelPos=s,u.wheelVel=0,Ne(),Ue(!1);return}if(a!==null&&(u.wheelVel=a),Ue(!0),u.wheelRafId)return;u.wheelLastTs=0;const r=l=>{if(!u.mounted||u.wheelDragActive){u.wheelRafId=null,u.wheelLastTs=0;return}const c=u.wheelLastTs?Math.min(.032,(l-u.wheelLastTs)/1e3):.016;u.wheelLastTs=l;const f=u.wheelTarget-u.wheelPos,m=f*205-u.wheelVel*26;if(u.wheelVel+=m*c,u.wheelPos+=u.wheelVel*c,Math.abs(f)<.002&&Math.abs(u.wheelVel)<.015){u.wheelPos=u.wheelTarget,u.wheelVel=0,u.wheelRafId=null,u.wheelLastTs=0,Ne(),Ue(!1);return}Ne(),u.wheelRafId=requestAnimationFrame(r)};u.wheelRafId=requestAnimationFrame(r)}function Ii(e,n){return e<0?e*.28:e>n?n+(e-n)*.28:e}function la(e){var r;const n=u.stageEl,a=(r=n==null?void 0:n.getBoundingClientRect)==null?void 0:r.call(n),i=a&&a.width>0?a.width:u.stageW||window.innerWidth||390,s=a&&a.width>0?a.left:0,o=(e-s)/Math.max(1,i);return o<.25||o>.75}function ca(e,n,a){const i=-(n/a),s=Math.abs(i),o=s>.75?Math.sign(i)*(.75+Math.tanh((s-.75)*1.1)*.35):i;return e+o}function da(e,n,a,i,s){const o=Math.max(22,i*.34),r=Math.abs(a)>.26&&Math.abs(n)>=14,c=Math.abs(n)>=o||r?n<0?1:-1:0;return Math.max(0,Math.min(s,e+c))}function ua(e,n=!0){const a=Math.max(0,ee().length-1);if(mt(),Ue(!0),u.wheelVel=0,u.wheelPos=Ii(e,a),Ne(),!n)return;const i=Math.max(0,Math.min(a,Math.round(u.wheelPos)));if(i!==d.activeCategoryIndex){const s=i>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=i,D("wheel"),oe({reaction:s>0?"cat-down":"cat-up",syncWheel:!1,fastDrag:!0})}}function Li(){var T,B,$,F,A,O,G;const e=u.refs;(T=e.jumpTodayBtn)==null||T.addEventListener("click",()=>{var w;d.selectedDate!==de()&&(De({playAudio:!1}),(w=u.splitflap)==null||w.blur(),d.selectedDate=de(),D("day"),oe({slideAxis:"x",slideDir:1,reaction:"day-right",animateNoteDay:!0}))}),(B=e.catWheelDial)==null||B.addEventListener("click",w=>{if(u.suppressWheelClick){u.suppressWheelClick=!1;return}if(w.target.closest("[data-wheel-empty]")){D("action"),_e("settings");return}const I=w.target.closest("[data-cat-idx]");if(!I)return;w.stopPropagation();const q=Number(I.dataset.catIdx);Number.isFinite(q)&&(q===d.activeCategoryIndex?(D("action"),Ri(I)):fa(q))});let n=!1,a=0,i=0,s=0,o=!1,r=0,l=0,c=0,f=!1;const m=w=>{w.pointerType!=="mouse"||w.button!==0||ee().length<=1||(n=!0,f=!1,a=w.clientY,r=w.clientY,l=performance.now(),c=0,i=u.wheelPos,s=Math.round(u.wheelPos),o=la(w.clientX),u.wheelDragActive=!0,mt())},p=w=>{if(!n)return;const E=w.clientY-a;if(!f&&Math.abs(E)<6)return;f=!0;const I=performance.now(),q=Math.max(1,I-l),W=(w.clientY-r)/q;c=c*.42+W*.58,r=w.clientY,l=I;const{slotSpan:C}=ht(),Y=o?ca(s,E,C):i-E/C;jt(Y,!0)},g=()=>{if(n)if(n=!1,u.wheelDragActive=!1,ra(),f){u.suppressWheelClick=!0,setTimeout(()=>{u.suppressWheelClick=!1},60);const{slotSpan:w}=ht(),E=-(c*1e3)/w,I=Math.max(0,ee().length-1),q=r-a;let W;if(o)W=da(s,q,c,w,I);else{const Y=Math.round(u.wheelPos+Math.max(-2.1,Math.min(2.1,E*.17)));W=Math.max(0,Math.min(I,Y))}if(W!==d.activeCategoryIndex){const Y=W>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=W,D("wheel"),oe({reaction:Y>0?"cat-down":"cat-up",syncWheel:!1})}else oe({syncWheel:!1});const C=o?4.5:11;He(W,{initialVelocity:Math.max(-C,Math.min(C,E))})}else He(d.activeCategoryIndex)};($=e.catWheelDial)==null||$.addEventListener("pointerdown",m),window.addEventListener("pointermove",p),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g),u.cleanupListeners.push(()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g)}),(F=e.dayTrack)==null||F.addEventListener("click",w=>{const E=w.target.closest("[data-jump-day]");E&&!E.disabled&&E.dataset.jumpDay&&Ci(E.dataset.jumpDay)}),["red","yellow","green"].forEach(w=>{var E,I;(I=(E=e.lenses[w])==null?void 0:E.btn)==null||I.addEventListener("click",()=>{vt(w)})}),(A=e.chronoFloorBtn)==null||A.addEventListener("click",w=>{w.stopPropagation(),Mi()});const v=()=>{document.visibilityState==="visible"&&P.running&&Fe({animateFlip:!1})};typeof document.addEventListener=="function"&&(document.addEventListener("visibilitychange",v),u.cleanupListeners.push(()=>{var w;return(w=document.removeEventListener)==null?void 0:w.call(document,"visibilitychange",v)}));const b=()=>{const w=ee()[d.activeCategoryIndex];if(!w||w.type!=="numeric")return null;const E=Ee(d.selectedDate,w.id),I=E&&E.value_num!==null&&E.value_num!==void 0?Number(E.value_num):0;return{cat:w,curr:I}};(O=e.timeMinus)==null||O.addEventListener("click",async w=>{w.stopPropagation();const E=b();if(!E)return;if(ve(d.selectedDate,E.cat.id)){const W=Ae(d.selectedDate,E.cat.id);if(W<=0)return;wt(e.timeMinus);const C=Math.max(0,W-We*60);P.baseSeconds=C,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,D(C===0?"clear":"chrono-down"),Fe({animateFlip:!0});return}if(E.curr<=0)return;wt(e.timeMinus);const I=Number((E.curr-We).toFixed(2)),q=I<=0?null:I;P.secondsByKey.set(ze(d.selectedDate,E.cat.id),Math.max(0,Math.round((q||0)*60))),await Ge(d.selectedDate,E.cat.id,{value_color:null,value_num:q,feedbackKind:q===null?"clear":"chrono-down"})}),(G=e.timePlus)==null||G.addEventListener("click",async w=>{w.stopPropagation();const E=b();if(!E)return;if(wt(e.timePlus),ve(d.selectedDate,E.cat.id)){const q=Ae(d.selectedDate,E.cat.id);P.baseSeconds=q+We*60,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,D("chrono-up"),Fe({animateFlip:!0});return}const I=Number((E.curr+We).toFixed(2));P.secondsByKey.set(ze(d.selectedDate,E.cat.id),Math.round(I*60)),await Ge(d.selectedDate,E.cat.id,{value_color:null,value_num:I,feedbackKind:"chrono-up"})});const y=w=>{var I,q,W,C,Y;if(d.activeTab!=="today"||!d.authenticated||!((I=se.modalBackdrop)!=null&&I.classList.contains("hidden"))||!((q=se.popoverEl)!=null&&q.classList.contains("hidden")))return;const E=(W=document.activeElement)==null?void 0:W.tagName;if(!(E==="INPUT"||E==="TEXTAREA"||E==="SELECT")){if(w.key==="ArrowDown")w.preventDefault(),Kt(1);else if(w.key==="ArrowUp")w.preventDefault(),Kt(-1);else if(w.key==="ArrowLeft")w.preventDefault(),Et(-1);else if(w.key==="ArrowRight")w.preventDefault(),Et(1);else if(w.key==="1")vt("red");else if(w.key==="2")vt("yellow");else if(w.key==="3")vt("green");else if(w.key==="+"||w.key==="=")(C=e.timePlus)==null||C.click();else if(w.key==="-")(Y=e.timeMinus)==null||Y.click();else if(w.key==="Backspace"||w.key==="Delete"){const ae=b();ae&&(ae.curr>0||ve(d.selectedDate,ae.cat.id))&&(ve(d.selectedDate,ae.cat.id)?(P.baseSeconds=0,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,D("clear"),Fe({animateFlip:!0})):(P.secondsByKey.delete(ze(d.selectedDate,ae.cat.id)),Ge(d.selectedDate,ae.cat.id,{value_color:null,value_num:null,feedbackKind:"clear"})))}}};window.addEventListener("keydown",y),u.cleanupListeners.push(()=>window.removeEventListener("keydown",y));const S=()=>{u.mounted&&(oa(),Ne())};if(window.addEventListener("resize",S),u.cleanupListeners.push(()=>window.removeEventListener("resize",S)),typeof ResizeObserver=="function"&&e.chamber){const w=new ResizeObserver(S);w.observe(e.chamber),u.cleanupListeners.push(()=>w.disconnect())}}function Ai(e){if(!e)return;const n=()=>{var k,x;return!((k=se.modalBackdrop)!=null&&k.classList.contains("hidden"))||!((x=se.popoverEl)!=null&&x.classList.contains("hidden"))},a=k=>{var x;return!!((x=k==null?void 0:k.closest)!=null&&x.call(k,"input, textarea, select"))},i=k=>{const x=u.refs;if(!x)return;u.currentDragX=k;const N=k===0?"":`translate3d(${k.toFixed(1)}px, 0, 0)`;x.dayTrack&&(x.dayTrack.style.transform=N)},s=k=>{u.pendingDragX=k,!u.dragRafId&&(u.dragRafId=requestAnimationFrame(()=>{u.dragRafId=null,i(u.pendingDragX)}))},o=()=>{u.dragRafId&&(cancelAnimationFrame(u.dragRafId),u.dragRafId=null),u.pendingDragX=0,u.pendingDragY=0,i(0)},r=()=>{const k=u.currentDragX,x=u.refs;o(),!(!x||te())&&Math.abs(k)>1&&Ce(x.dayTrack,[{transform:`translate3d(${k}px,0,0)`},{transform:"translate3d(0,0,0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})};let l=0,c=0,f=0,m=0,p=0,g=0,v=0,b=0,y=!1,S=null,T=0,B=0,$=!1,F=12;const A=k=>{var L,_,z,M;if(k.touches.length!==1||n()||a(k.target))return;(L=u.splitflap)!=null&&L.isFocused()&&u.splitflap.blur(),(_=u.chronoSplitflap)!=null&&_.isFocused()&&u.chronoSplitflap.blur();const x=k.touches[0];l=x.clientX,c=x.clientY,m=x.clientY,f=performance.now(),p=f,g=0,v=u.wheelPos,b=Math.round(u.wheelPos),y=la(x.clientX),S=null,T=0,B=0;const N=Math.min(u.stageW,u.stageH)||360;F=(M=(z=k.target)==null?void 0:z.closest)!=null&&M.call(z,"#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock")?Math.max(12,N*.045):Math.max(8,N*.03),$=!0},O=k=>{if(!$||k.touches.length!==1)return;const x=k.touches[0];if(T=x.clientX-l,B=x.clientY-c,!S){if(Math.hypot(T,B)<F)return;S=Math.abs(T)>Math.abs(B)*1.12?"x":"y",S==="y"&&(u.wheelDragActive=!0,v=u.wheelPos,b=Math.round(u.wheelPos),mt(),Ue(!0))}if(k.preventDefault(),S==="x"){const L=d.selectedDate>=de()&&T<0?.14:.42,_=Math.max(24,u.stageW*.115),z=Math.max(-_,Math.min(_,T*L));s(z)}else{const N=performance.now(),L=Math.max(1,N-p),_=(x.clientY-m)/L;g=g*.42+_*.58,m=x.clientY,p=N;const{slotSpan:z}=ht(),M=y?ca(b,B,z):v-B/z;jt(M,!0)}},G=()=>{if(!$)return;if($=!1,!S){o();return}const k=Math.max(1,performance.now()-f);if(S==="x"){let x=!1;const N=Math.abs(T)/k,L=Math.max(24,u.stageW*.095),_=Math.max(14,u.stageW*.05);if(Math.abs(T)>=L||N>.34&&Math.abs(T)>=_){const z=T>0?-1:1;z>0&&d.selectedDate>=de()||(o(),Et(z),x=!0)}x||r()}else{u.wheelDragActive=!1,ra();const{slotSpan:x}=ht(),N=Math.max(0,ee().length-1),L=-(g*1e3)/x;let _;if(y)_=da(b,B,g,x,N);else{const M=Math.max(-2.1,Math.min(2.1,L*.17));_=Math.round(u.wheelPos+M),_===Math.round(v)&&Math.abs(g)>.32&&Math.abs(B)>=14&&(_=Math.round(v)+(B<0?1:-1)),_=Math.max(0,Math.min(N,_))}if(_!==d.activeCategoryIndex){const M=_>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=_,D("wheel"),oe({reaction:M>0?"cat-down":"cat-up",syncWheel:!1})}else oe({syncWheel:!1});const z=y?4.5:11;He(_,{initialVelocity:Math.max(-z,Math.min(z,L))})}S=null};e.addEventListener("touchstart",A,{passive:!0}),e.addEventListener("touchmove",O,{passive:!1}),e.addEventListener("touchend",G,{passive:!0}),e.addEventListener("touchcancel",G,{passive:!0});let w=null,E=0,I=0,q=!1,W=0,C=0,Y=null;const ae=k=>{if(n()||a(k.target))return;k.preventDefault(),clearTimeout(Y),Y=setTimeout(()=>{const z=!q&&Math.abs(u.currentDragX)>1,M=!q&&Math.abs(I)>1;w=null,E=0,I=0,q=!1,C=0,z?r():o(),M&&(xt(),He(d.activeCategoryIndex))},145);const x=Math.abs(k.deltaX),N=Math.abs(k.deltaY),L=Math.max(x,N);if(L<1)return;if(q)if(performance.now()-W>260&&L>C*1.65+6)q=!1,w=null,E=0,I=0;else{C=L;return}C=L,w||(w=x>N*1.15?"x":"y");const _=Math.max(32,Math.min(54,(u.stageW||380)*.11));if(w==="x"){E+=k.deltaX;const M=d.selectedDate>=de()&&E>0?.14:.42,R=Math.max(20,u.stageW*.09);if(s(Math.max(-R,Math.min(R,-E*M))),Math.abs(E)>=_){const X=E>0?1:-1;q=!0,W=performance.now(),E=0,X>0&&d.selectedDate>=de()?r():(o(),Et(X))}}else{I+=k.deltaY;const z=Math.max(-.45,Math.min(.45,I/_*.42));if(jt(d.activeCategoryIndex+z,!1),Math.abs(I)>=_){const M=I>0?1:-1;q=!0,W=performance.now(),I=0,xt();const R=d.activeCategoryIndex+M;R<0||R>=ee().length?He(d.activeCategoryIndex):Kt(M)}}};e.addEventListener("wheel",ae,{passive:!1}),u.cleanupListeners.push(()=>{clearTimeout(Y),o(),xt(),mt(),Ue(!1),e.removeEventListener("touchstart",A),e.removeEventListener("touchmove",O),e.removeEventListener("touchend",G),e.removeEventListener("touchcancel",G),e.removeEventListener("wheel",ae)})}function Kt(e){const n=ee();if(n.length<=1)return;const a=d.activeCategoryIndex+e;a<0||a>=n.length||(d.activeCategoryIndex=a,D("wheel"),oe({slideAxis:"y",slideDir:e,reaction:e>0?"cat-down":"cat-up"}))}function fa(e){const n=ee();if(e<0||e>=n.length||e===d.activeCategoryIndex)return;const a=e>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=e,D("wheel"),oe({slideAxis:"y",slideDir:a,reaction:a>0?"cat-down":"cat-up"})}function Et(e){var a;const n=At(d.selectedDate,e);n>de()||(De({playAudio:!1}),(a=u.splitflap)==null||a.blur(),d.selectedDate=n,D("day"),oe({slideAxis:"x",slideDir:e,reaction:e<0?"day-left":"day-right",animateNoteDay:!0}))}function Ci(e){var a;if(e>de()||e===d.selectedDate)return;De({playAudio:!1}),(a=u.splitflap)==null||a.blur();const n=e>d.selectedDate?1:-1;d.selectedDate=e,D("day"),oe({slideAxis:"x",slideDir:n,reaction:n<0?"day-left":"day-right",animateNoteDay:!0})}async function vt(e){const n=ee()[d.activeCategoryIndex];if(!n||n.type!=="semaphore")return;const a=Ee(d.selectedDate,n.id),i=(a==null?void 0:a.value_color)===e?null:e;await Ge(d.selectedDate,n.id,{value_color:i,value_num:null,feedbackKind:i?`lens-${i}`:"clear"})}function $i(e,n){const a=u.refs;if(!a||!n||te())return;const i="cubic-bezier(0.22, 1, 0.36, 1)";if(e==="y"){const s=n>0?"18%":"-18%";a.timeBar&&!a.timeBar.classList.contains("is-hidden")&&Ce(a.timeBar,[{opacity:.25,transform:`translate3d(-50%, ${s}, 0)`},{opacity:1,transform:"translate3d(-50%, 0, 0)"}],{duration:240,easing:i})}else if(e==="x"){const s=n>0?"6%":"-6%";Ce(a.dayTrack,[{opacity:.65,transform:`translate3d(${s}, 0, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,easing:i})}}function oe({slideAxis:e=null,slideDir:n=0,reaction:a=null,animateNoteDay:i=!1,syncWheel:s=!0,fastDrag:o=!1}={}){var F,A,O,G,w,E,I,q,W,C,Y,ae,k,x,N;const r=u.refs;if(!u.mounted||!r)return;const l=d.selectedDate,c=ee(),f=d.categories;d.activeCategoryIndex>=c.length&&(d.activeCategoryIndex=Math.max(0,c.length-1));const m=c[d.activeCategoryIndex]||null;if(!o){const L=de(),_=l===L,z=_a(l);if(r.monthLabel&&z!==u.lastMonthLabel&&(u.lastMonthLabel=z,r.monthLabel.textContent=z),r.daySlots&&r.daySlots.length===7){const R=l!==u.lastTimelineDate||L!==u.lastTimelineToday||u.lastTimelineIsos.length!==7;R&&(u.lastTimelineDate=l,u.lastTimelineToday=L,u.lastTimelineIsos=new Array(7));for(let X=0;X<7;X++){const V=R?At(l,X-3):u.lastTimelineIsos[X];R&&(u.lastTimelineIsos[X]=V);const K=r.daySlots[X],me=V>L;if(R){const le=V===l;K.btn.dataset.jumpDay=V,K.btn.disabled=me,K.btn.classList.toggle("is-active",le),K.btn.classList.toggle("is-future",me),K.wk.textContent=Fa(V),K.num.textContent=Pa(V)}let ie="";if(!me){if(m){const le=Ee(V,m.id);m.type==="semaphore"&&(le!=null&&le.value_color)?ie=le.value_color:m.type==="numeric"&&Ie(m,le)&&(ie=be(m,le.value_num)||"")}if(!ie){for(let le=0;le<f.length;le++)if(Ie(f[le],Ee(V,f[le].id))){ie="other";break}}}const Se=ie?`day-slot-dot ${ie}`:"day-slot-dot";K.dot.className!==Se&&(K.dot.className=Se)}}(F=r.jumpTodayBtn)==null||F.classList.toggle("hidden",_);const M=u.pendingNoteDate===l?u.pendingNoteText:((A=Jt(l))==null?void 0:A.note)||"";if(u.splitflap&&(i||u.lastNoteDateRendered!==l||!u.splitflap.isFocused())){const R=i&&u.lastNoteDateRendered!==null&&u.lastNoteDateRendered!==l;u.lastNoteDateRendered=l,u.splitflap.setValue(M,{animateDay:R})}}if(!m){r.catWheelDial&&u.wheelListSig!=="__empty__"&&(u.wheelListSig="__empty__",u.wheelItems=[],r.catWheelDial.innerHTML=`
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `),(O=r.timeBar)==null||O.classList.add("is-hidden"),(G=r.chronoFloorDock)==null||G.classList.add("is-retracted"),mn(!1);return}const p=Ee(l,m.id),g=c.map(L=>`${L.id}|${L.name}|${L.type}|${L.frequency}`).join(";;"),v=g!==u.wheelListSig;if(v&&r.catWheelDial&&(u.wheelListSig=g,r.catWheelDial.innerHTML=c.map((L,_)=>{const z=(L.name||"").trim(),M=z.length,R=z?Math.max(...z.split(/\s+/).map(K=>K.length)):0,X=M>20||R>=16?" is-xlong":M>11||R>=12?" is-long":"",V=L.type==="numeric"?"A tempo":L.frequency==="daily"?"Quotidiana":"Flessibile";return`
            <button type="button" class="cat-wheel-item" data-cat-idx="${_}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-status-dot" aria-hidden="true"></span>
                    <span class="cat-wheel-title${X}">${U(L.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${c.length>1?`<span class="cat-code">${_+1}/${c.length}</span><span>·</span>`:""}
                    <span class="${L.type==="numeric"?"cat-mode-time":""}">${V}</span>
                </span>
            </button>
        `}).join(""),u.wheelItems=Array.from(r.catWheelDial.querySelectorAll(".cat-wheel-item")).map(L=>({el:L,metaEl:L.querySelector(".cat-wheel-meta"),dotEl:L.querySelector(".cat-wheel-status-dot"),dotColor:"",dotOpacityStr:"",hidden:!1,canTap:null,centered:null,selected:null,zLayer:null}))),(!o||v)&&u.wheelItems.length===c.length)for(let L=0;L<c.length;L++){const _=c[L],z=u.wheelItems[L],M=Ee(l,_.id);let R="";_.type==="semaphore"&&(M!=null&&M.value_color)?R=M.value_color:_.type==="numeric"&&Ie(_,M)&&(R=be(_,M.value_num)||""),z.dotColor!==R&&(z.dotColor=R,z.dotEl&&(z.dotEl.className=R?`cat-wheel-status-dot ${R}`:"cat-wheel-status-dot"))}s?He(d.activeCategoryIndex,{immediate:v}):o||Ne();const b=m.type==="numeric",y=b&&ve(l,m.id),S=b&&p&&p.value_num!==null&&p.value_num!==void 0&&Number(p.value_num)>0?Number(p.value_num):0,T=b?Ae(l,m.id):0,B=y?T/60:S,$=b?B>0?be(m,B):null:(p==null?void 0:p.value_color)||null;sn(r,$,{isNumeric:b,isChronoLive:y}),(w=r.timeBar)==null||w.classList.toggle("is-hidden",!b),(E=r.timeBar)==null||E.classList.toggle("is-running",y),(I=r.chronoFloorDock)==null||I.classList.toggle("is-retracted",!b),(q=r.chronoFloorBtn)==null||q.classList.toggle("is-running",y),(W=r.chronoFloorBtn)==null||W.setAttribute("aria-pressed",String(y)),(C=r.chronoFloorBtn)==null||C.setAttribute("aria-label",y?"Metti in pausa cronometro":"Avvia cronometro"),r.chronoFloorBtn&&(r.chronoFloorBtn.disabled=!b),r.timePlus&&(r.timePlus.disabled=!b),mn(b,.51),b?((Y=u.chronoSplitflap)!=null&&Y.isFocused()||((ae=u.chronoSplitflap)==null||ae.setSeconds(T,{animate:!o}),(k=u.chronoSplitflap)==null||k.setInputValue(St(T),`${m.name} (${m.unit||"min"}) — tocca per modificare`)),(x=u.chronoSplitflap)==null||x.setRunning(y),an(r,m,$),r.timeMinus&&(r.timeMinus.disabled=y?T<=0:S<=0)):(N=u.chronoSplitflap)!=null&&N.isFocused()&&u.chronoSplitflap.blur(),e&&n!==0&&$i(e,n),a&&(a==="signal"?(j({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1150}),J("left")):a==="cleared"?j({gazeX:-1.4,gazeY:0,headRot:-1.2,holdMs:700}):a==="cat-down"?j({gazeX:0,gazeY:1.5,headRot:2,holdMs:680}):a==="cat-up"?j({gazeX:0,gazeY:-1.5,headRot:-2,holdMs:680}):a==="day-left"?j({gazeX:-2.2,gazeY:0,headRot:-1.2,holdMs:620}):a==="day-right"&&j({gazeX:2.2,gazeY:0,headRot:1.2,holdMs:620}),Le())}function Ri(e){const n=se.popoverEl,a=se.popoverBackdrop;if(!n||!a)return;const i=d.selectedDate,s=ee();n.innerHTML=`
        <div class="popover-title">Categorie · ${U(Gn(i))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${s.map((g,v)=>{const b=Ee(i,g.id);let y="—";return g.type==="semaphore"&&(b!=null&&b.value_color)?y=`<span class="table-dot ${b.value_color}" style="width:11px;height:11px"></span>`:g.type==="numeric"&&Ie(g,b)&&(y=`<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${be(g,b.value_num)}" style="width:10px;height:10px"></span><span>${b.value_num} ${U(g.unit)}</span></span>`),`
                    <button class="cat-index-item ${v===d.activeCategoryIndex?"active":""}" data-pick-idx="${v}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${U(g.name)}</span>
                        </span>
                        <span class="cat-index-val">${y}</span>
                    </button>
                `}).join("")}
        </div>
    `,a.classList.remove("hidden"),n.classList.remove("hidden");const o=e.getBoundingClientRect(),r=n.getBoundingClientRect(),l=Math.max(8,window.innerWidth*.03),c=Math.max(10,window.innerHeight*.02),f=Math.max(6,window.innerHeight*.01),m=Math.max(l,Math.min(window.innerWidth-r.width-l,o.left));let p=o.bottom+f;p+r.height>window.innerHeight-c&&(p=Math.max(c,o.top-r.height-f)),n.style.left=`${(m/Math.max(1,window.innerWidth)*100).toFixed(2)}%`,n.style.top=`${(p/Math.max(1,window.innerHeight)*100).toFixed(2)}%`,n.querySelectorAll("[data-pick-idx]").forEach(g=>{g.addEventListener("click",()=>{const v=Number(g.dataset.pickIdx);ct(),fa(v)})})}function Di(){var l,c,f;const e=se.modalBox;if(!e)return;const n=d.selectedDate,a=((l=Jt(n))==null?void 0:l.note)||"";e.innerHTML=`
        <div class="modal-header">
            <h3>Nota serale · ${U(Gn(n))}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <div class="field" style="margin-bottom:8px">
            <label for="daily-note-modal-input">Appunto veloce del giorno (salvataggio automatico)</label>
            <textarea id="daily-note-modal-input" class="note-textarea"
                      placeholder="Un pensiero veloce su questa giornata…">${U(a)}</textarea>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span id="note-save-status" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted)">
                ${a?"Salvata":"Pronta"}
            </span>
            <button id="note-done-btn" class="btn btn-primary btn-sm">Chiudi</button>
        </div>
    `;let i=null;const s=document.getElementById("daily-note-modal-input"),o=document.getElementById("note-save-status"),r=async()=>{clearTimeout(i),i=null;try{const m=await Pn(d.user.id,n,s.value,!1);d.notes=d.notes.filter(p=>p.entry_date!==n),m?(d.notes.unshift(m),d.notesMap.set(n,m)):d.notesMap.delete(n),o&&(o.textContent="Salvata"),h.dirty.history=!0,d.activeTab==="today"&&oe({})}catch{o&&(o.textContent="Errore salvataggio"),ke("Impossibile salvare la nota.")}};en(()=>{i&&r()}),s==null||s.addEventListener("input",()=>{o&&(o.textContent="Salvataggio…"),clearTimeout(i),i=setTimeout(r,480)}),(c=document.getElementById("modal-close-btn"))==null||c.addEventListener("click",Me),(f=document.getElementById("note-done-btn"))==null||f.addEventListener("click",Me),s==null||s.focus()}async function Ge(e,n,{value_color:a,value_num:i,feedbackKind:s=null,silentFeedback:o=!1}){const r=a===null&&i==null,l=`${e}::${n}`,c=d.entries,f=d.entriesMap.get(l)||null,m=c.filter(g=>!(g.entry_date===e&&g.category_id===n));if(r)d.entriesMap.delete(l);else{const g={entry_date:e,category_id:n,value_color:a,value_num:i,is_demo:!1};m.unshift(g),d.entriesMap.set(l,g)}d.entries=m;const p=r?"cleared":"signal";if(!o){const g=s||(r?"clear":a?`lens-${a}`:"chrono-up");D(g)}d.activeTab==="today"&&u.mounted?(h.dirty.history=!0,oe({reaction:p}),ft()):ce();try{r?await Sa(d.user.id,e,n):await Ma(d.user.id,{entry_date:e,category_id:n,value_color:a,value_num:i,is_demo:!1})}catch{d.entries=c,f?d.entriesMap.set(l,f):d.entriesMap.delete(l),d.activeTab==="today"&&u.mounted?(h.dirty.history=!0,oe({}),ft()):ce(),D("warning"),ke("Errore di sincronizzazione con Supabase.")}}function et(e){return String(e).replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function bn(e){const[,n,a]=e.split("-");return`${Number(a)}/${Number(n)}`}function tt(e){return Number.isFinite(e)?Number.isInteger(e)?String(e):e.toFixed(1).replace(".",","):"—"}function wn(e,n){return e==="green"?"var(--sem-green)":e==="yellow"?"var(--sem-yellow)":e==="red"?"var(--sem-red)":n}function Bi(e,{category:n,dateSeries:a,entriesMap:i,chartType:s="line"}){if(!n){e.innerHTML='<div class="empty-state">Aggiungi una categoria a tempo dalle Impostazioni per vedere il grafico.</div>';return}const o=a.map((M,R)=>{const X=i.get(`${M}::${n.id}`),V=X&&X.value_num!==null&&X.value_num!==void 0&&Number(X.value_num)>0?Number(X.value_num):null;return{dateStr:M,idx:R,value:Number.isFinite(V)?V:null}}),r=o.filter(M=>M.value!==null),l=r.length,c=r.map(M=>M.value),f=c.reduce((M,R)=>M+R,0),m=l>0?f/l:NaN,p=l>0?Math.min(...c):NaN,g=l>0?Math.max(...c):NaN;if(l===0){e.innerHTML=`
            <div class="empty-state">
                Nessun tempo registrato per <strong>${et(n.name)}</strong> in questo periodo.
            </div>
        `;return}const v=620,b=220,y={top:22,right:16,bottom:32,left:42},S=v-y.left-y.right,T=b-y.top-y.bottom,{yellowMin:B,greenMin:$}=je(n),F=Math.max(...c,$,1),A=Math.ceil(F*1.15),O=o.length,G=M=>O===1?y.left+S/2:y.left+M/(O-1)*S,w=M=>y.top+T-M/A*T,E=[0,.33,.66,1].map(M=>{const R=Math.round(A*M),X=w(R);return`
            <line x1="${y.left}" y1="${X}" x2="${v-y.right}" y2="${X}"
                  stroke="var(--border-subtle)" stroke-dasharray="${M===0?"0":"3 4"}"/>
            <text x="${y.left-8}" y="${X+4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${R}</text>
        `}).join(""),I=Math.max(1,Math.ceil(O/6)),q=o.map((M,R)=>R!==0&&R!==O-1&&R%I!==0?"":`<text x="${G(R)}" y="${b-8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${bn(M.dateStr)}</text>`).join(""),W=w($),C=w(B),Y=Math.abs(C-W)>=15,ae=`
        <line x1="${y.left}" y1="${C}" x2="${v-y.right}" y2="${C}"
              stroke="var(--sem-yellow)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>
        ${Y?`<text x="${v-y.right}" y="${C-4}" text-anchor="end"
              font-size="9.5" font-weight="600" fill="var(--sem-yellow)">Giallo ${B}</text>`:""}
        <line x1="${y.left}" y1="${W}" x2="${v-y.right}" y2="${W}"
              stroke="var(--sem-green)" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.82"/>
        <text x="${v-y.right}" y="${W-5}" text-anchor="end"
              font-size="10" font-weight="600" fill="var(--sem-green)">Verde ${$} ${et(n.unit)}</text>
    `,k=n.color||"#BD7052";let x="";if(s==="bar"){const M=Math.max(6,Math.min(28,S/Math.max(O,1)*.62));x=o.map((R,X)=>{if(R.value===null)return"";const V=G(X),K=w(R.value),me=Math.max(3,y.top+T-K),ie=wn(be(n,R.value),k);return`
                <rect class="chart-hit" data-idx="${X}"
                      x="${V-M/2}" y="${K}" width="${M}" height="${me}"
                      rx="${Math.min(6,M/2)}" fill="${ie}" opacity="0.9"/>
            `}).join("")}else{const M=r.map((ie,Se)=>`${Se===0?"M":"L"}${G(ie.idx).toFixed(1)},${w(ie.value).toFixed(1)}`).join(" "),R=r[0],X=r[r.length-1],V=r.length>1?`${M} L${G(X.idx).toFixed(1)},${(y.top+T).toFixed(1)} L${G(R.idx).toFixed(1)},${(y.top+T).toFixed(1)} Z`:"",K=`grad_${n.id.replace(/[^a-zA-Z0-9]/g,"")}`,me=r.map(ie=>{const Se=wn(be(n,ie.value),k);return`
                <circle cx="${G(ie.idx)}" cy="${w(ie.value)}" r="5"
                        fill="var(--bg-canvas)" stroke="${Se}" stroke-width="2.8"/>
                <circle class="chart-hit" data-idx="${ie.idx}" cx="${G(ie.idx)}" cy="${w(ie.value)}"
                        r="16" fill="transparent" style="cursor:pointer"/>
            `}).join("");x=`
            <defs>
                <linearGradient id="${K}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${k}" stop-opacity="0.26"/>
                    <stop offset="100%" stop-color="${k}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${V?`<path d="${V}" fill="url(#${K})"/>`:""}
            ${r.length>1?`<path d="${M}" fill="none" stroke="${k}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:""}
            ${me}
        `}e.innerHTML=`
        <div class="chart-wrap">
            <svg class="chart-svg" viewBox="0 0 ${v} ${b}" role="img" aria-label="Grafico ${et(n.name)}">
                ${E}
                ${ae}
                ${x}
                ${q}
            </svg>
            <div class="chart-tooltip hidden"></div>
        </div>
        <div class="chart-stats-grid">
            <div class="chart-stat">
                <div class="chart-stat-val">${tt(m)} <small>${et(n.unit)}</small></div>
                <div class="chart-stat-lbl">Media (${l}g)</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${tt(p)}</div>
                <div class="chart-stat-lbl">Minimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${tt(g)}</div>
                <div class="chart-stat-lbl">Massimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${tt(f)}</div>
                <div class="chart-stat-lbl">Totale</div>
            </div>
        </div>
    `;const N=e.querySelector(".chart-wrap"),L=e.querySelector(".chart-tooltip"),_=e.querySelector(".chart-svg"),z=M=>{const R=o[M];if(!R||R.value===null)return;const X=_.getBoundingClientRect(),V=G(M)/v*X.width,K=w(R.value)/b*X.height,me=X.width*.16,ie=X.height*.15,Se=Math.max(me,Math.min(X.width-me,V)),le=Math.max(ie,K);L.innerHTML=`<strong>${bn(R.dateStr)}</strong> · ${tt(R.value)} ${et(n.unit)}`,L.style.left=`${(Se/Math.max(1,X.width)*100).toFixed(2)}%`,L.style.top=`${(le/Math.max(1,X.height)*100).toFixed(2)}%`,L.classList.remove("hidden")};N.querySelectorAll(".chart-hit").forEach(M=>{const R=Number(M.dataset.idx);M.addEventListener("mouseenter",()=>z(R)),M.addEventListener("pointerdown",X=>{X.stopPropagation(),z(R)})}),N.addEventListener("mouseleave",()=>L.classList.add("hidden"))}function _i(e,n){return n?e.type==="semaphore"?n.value_color||null:Ie(e,n)&&be(e,n.value_num)||null:null}function Fi(e){if(!e)return;const n=d.selectedDate;e.querySelectorAll("[data-open-day]").forEach(a=>{a.classList.toggle("is-selected",a.dataset.openDay===n)})}function Pi(e){var n;!e||e>de()||(De({playAudio:!1}),(n=u.splitflap)==null||n.blur(),d.selectedDate=e,D("day"),_e("today"))}function Oi(e,n,a){const i=de(),s=d.selectedDate,o=d.notesMap;return e?a.map(r=>{var l,c;return{iso:r.iso,day:r.day,month:d.historyMonth,wk:zt[r.weekday],isOdd:r.day%2===1,isToday:r.isToday,isFuture:r.isFuture,isSelected:r.iso===s,hasNote:!!((c=(l=o.get(r.iso))==null?void 0:l.note)!=null&&c.trim())}}):n.map(r=>{var c,f;const l=gt(r);return{iso:r,day:l.getDate(),month:l.getMonth(),wk:zt[l.getDay()],isOdd:l.getDate()%2===1,isToday:r===i,isFuture:r>i,isSelected:r===s,hasNote:!!((f=(c=o.get(r))==null?void 0:c.note)!=null&&f.trim())}})}function Ni(e,n){return d.categories.filter(a=>a.archived?e.some(i=>!i.isFuture&&Ie(a,n.get(`${i.iso}::${a.id}`))):!0)}function qi({isMonth:e,dayItems:n,entriesMap:a}){const i=Ni(n,a);if(i.length===0)return`<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;const s=e?`style="--m-days:${n.length}"`:"";return`
        <div class="hist-matrix ${e?"is-month":"is-7d"}" ${s} role="region" aria-label="${e?"Storico mensile":"Ultimi 7 giorni"}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${i.map(o=>`
                    <div class="hist-habit-name ${o.archived?"is-archived":""}" title="${U(o.name)}${o.archived?" (archiviata)":""}">
                        <span class="hist-habit-text">${U(o.name)}</span>
                    </div>
                `).join("")}
            </div>

            <div class="hist-days-area">
                <div class="hist-days-head">
                    ${n.map(o=>`
                            <button type="button"
                                    class="${["hist-day-btn",o.isToday?"is-today":"",o.isFuture?"is-future":"",o.isSelected?"is-selected":"",o.hasNote?"has-note":"",e?o.isOdd?"is-odd":"is-even":""].filter(Boolean).join(" ")}"
                                    data-open-day="${o.iso}"
                                    ${o.isFuture?"disabled":""}
                                    title="Apri ${o.day} ${Ut[o.month]} nell'Habitat"
                                    aria-label="Apri ${o.day} ${Ut[o.month]} nell'Habitat">
                                ${e?"":`<span class="hist-day-wk">${o.wk}</span>`}
                                <span class="hist-day-num">${o.day}</span>
                            </button>
                        `).join("")}
                </div>

                ${i.map(o=>`
                    <div class="hist-dot-row" aria-label="${U(o.name)}">
                        ${n.map(r=>{const l=r.isFuture?null:a.get(`${r.iso}::${o.id}`),c=r.isFuture?null:_i(o,l);return`
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${r.isFuture?"is-future":c||"empty"}" aria-hidden="true"></span>
                                </span>
                            `}).join("")}
                    </div>
                `).join("")}
            </div>
        </div>
    `}function Wi(e){const n=d.entriesMap,a=d.historyView==="month",i=de(),s=Ba(i,7),o=a?Oa(d.historyYear,d.historyMonth):[],r=a&&Na(d.historyYear,d.historyMonth),l=Oi(a,s,o),c=a?o.filter(p=>!p.isFuture).map(p=>p.iso):s,f=d.categories.filter(p=>p.type!=="numeric"?!1:p.archived?c.some(g=>Ie(p,n.get(`${g}::${p.id}`))):!0),m=f.find(p=>p.id===d.chartCategoryId)||f[0]||null;if(m&&(d.chartCategoryId=m.id),e.innerHTML=`
        <div class="subview-header">
            <div class="subview-title-group">
                <span class="subview-kicker">Archivio</span>
                <h2 class="subview-title">Storico</h2>
            </div>
            <div class="segmented" role="tablist" aria-label="Vista storico">
                <button class="seg-btn ${a?"":"active"}" data-hist-view="7d" role="tab" aria-selected="${!a}">7g</button>
                <button class="seg-btn ${a?"active":""}" data-hist-view="month" role="tab" aria-selected="${a}">Mese</button>
            </div>
        </div>

        <!-- SEZIONE 1: GRIGLIA DI PALLINI SENZA LINEE DIRETTAMENTE SULLA PARETE -->
        <section class="hist-section ${a?"is-month-section":""}" id="hist-section" aria-label="Recap abitudini">
            ${a?`
                <div class="hist-month-nav" id="hist-month-nav">
                    <button type="button" class="hist-month-arrow" id="hist-prev-month" aria-label="Mese precedente">‹</button>
                    <div class="hist-month-center">
                        <span class="hist-month-title">${Un[d.historyMonth]} ${d.historyYear}</span>
                        ${r?"":'<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>'}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${r?"disabled":""}>›</button>
                </div>
            `:""}

            ${qi({isMonth:a,dayItems:l,entriesMap:n})}
        </section>

        ${f.length>0?`
            <!-- SEZIONE 2: ANDAMENTO CATEGORIE A TEMPO (INTEGRATO SULLA PARETE) -->
            <section class="chart-section" aria-label="Andamento categorie a tempo">
                <span class="hist-section-kicker">Andamento tempo</span>
                <div class="chart-controls">
                    <select id="chart-cat-select" class="select chart-select">
                        ${f.map(p=>`<option value="${U(p.id)}" ${p.id===(m==null?void 0:m.id)?"selected":""}>${U(p.name)}${p.unit?` (${U(p.unit)})`:""}${p.archived?" · archiviata":""}</option>`).join("")}
                    </select>
                    <div class="segmented">
                        <button class="seg-btn ${d.chartType==="line"?"active":""}" data-chart-type="line">Linea</button>
                        <button class="seg-btn ${d.chartType==="bar"?"active":""}" data-chart-type="bar">Barre</button>
                    </div>
                </div>
                <div id="quant-chart-mount"></div>
            </section>
        `:""}
    `,f.length>0){const p=document.getElementById("quant-chart-mount");Bi(p,{category:m,dateSeries:c.length>0?c:s,entriesMap:n,chartType:d.chartType})}Xi(a)}function Xi(e){var a,i,s,o;document.querySelectorAll("#pane-history [data-hist-view]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.histView;l!==d.historyView&&(d.historyView=l,D("toggle-on"),ce())})}),(a=document.getElementById("hist-prev-month"))==null||a.addEventListener("click",()=>{Ft(-1)&&(D("tick"),ce())}),(i=document.getElementById("hist-next-month"))==null||i.addEventListener("click",()=>{Ft(1)&&(D("tick"),ce())}),(s=document.getElementById("hist-today-month"))==null||s.addEventListener("click",()=>{const r=new Date;d.historyYear=r.getFullYear(),d.historyMonth=r.getMonth(),D("day"),ce()});const n=e?document.getElementById("hist-section"):null;if(n){let r=0,l=0;n.addEventListener("touchstart",c=>{c.touches.length===1&&(r=c.touches[0].clientX,l=c.touches[0].clientY)},{passive:!0}),n.addEventListener("touchend",c=>{if(c.changedTouches.length!==1)return;const f=c.changedTouches[0].clientX-r,m=c.changedTouches[0].clientY-l;if(Math.abs(f)>=48&&Math.abs(f)>Math.abs(m)*1.45){const p=f>0?-1:1;Ft(p)&&(D("tick"),ce())}},{passive:!0})}document.querySelectorAll("#pane-history [data-open-day]").forEach(r=>{r.addEventListener("click",()=>{r.disabled||Pi(r.dataset.openDay)})}),(o=document.getElementById("chart-cat-select"))==null||o.addEventListener("change",r=>{d.chartCategoryId=r.target.value,D("tick"),ce()}),document.querySelectorAll("#pane-history [data-chart-type]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.chartType;l!==d.chartType&&(d.chartType=l,D("toggle-on"),ce())})})}const xn=new TextEncoder,zi=(()=>{const e=new Uint32Array(256);for(let n=0;n<256;n++){let a=n;for(let i=0;i<8;i++)a=a&1?3988292384^a>>>1:a>>>1;e[n]=a>>>0}return e})();function Ui(e){let n=4294967295;for(let a=0;a<e.length;a++)n=zi[(n^e[a])&255]^n>>>8;return(n^4294967295)>>>0}function pa(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function kn(e){let n=e+1,a="";for(;n>0;){const i=(n-1)%26;a=String.fromCharCode(65+i)+a,n=Math.floor((n-1)/26)}return a}function Hi(e){const n=[],a=[];let i=0;const s=0,o=23585;for(const v of e){const b=xn.encode(v.name),y=typeof v.content=="string"?xn.encode(v.content):v.content,S=Ui(y),T=y.length,B=new Uint8Array(30+b.length),$=new DataView(B.buffer);$.setUint32(0,67324752,!0),$.setUint16(4,20,!0),$.setUint16(6,2048,!0),$.setUint16(8,0,!0),$.setUint16(10,s,!0),$.setUint16(12,o,!0),$.setUint32(14,S,!0),$.setUint32(18,T,!0),$.setUint32(22,T,!0),$.setUint16(26,b.length,!0),$.setUint16(28,0,!0),B.set(b,30),n.push(B,y);const F=new Uint8Array(46+b.length),A=new DataView(F.buffer);A.setUint32(0,33639248,!0),A.setUint16(4,20,!0),A.setUint16(6,20,!0),A.setUint16(8,2048,!0),A.setUint16(10,0,!0),A.setUint16(12,s,!0),A.setUint16(14,o,!0),A.setUint32(16,S,!0),A.setUint32(20,T,!0),A.setUint32(24,T,!0),A.setUint16(28,b.length,!0),A.setUint16(30,0,!0),A.setUint16(32,0,!0),A.setUint16(34,0,!0),A.setUint16(36,0,!0),A.setUint32(38,0,!0),A.setUint32(42,i,!0),F.set(b,46),a.push(F),i+=B.length+y.length}const r=i;let l=0;for(const v of a)l+=v.length;const c=new Uint8Array(22),f=new DataView(c.buffer);f.setUint32(0,101010256,!0),f.setUint16(4,0,!0),f.setUint16(6,0,!0),f.setUint16(8,e.length,!0),f.setUint16(10,e.length,!0),f.setUint32(12,l,!0),f.setUint32(16,r,!0),f.setUint16(20,0,!0);const m=r+l+c.length,p=new Uint8Array(m);let g=0;for(const v of n)p.set(v,g),g+=v.length;for(const v of a)p.set(v,g),g+=v.length;return p.set(c,g),p}function Gi(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="5">
    <font><sz val="11"/><color rgb="FF332821"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF332821"/><name val="Calibri"/></font>
    <font><sz val="11"/><color rgb="FF1F5E3F"/><name val="Calibri"/></font>
    <font><sz val="11"/><color rgb="FF7C5810"/><name val="Calibri"/></font>
    <font><sz val="11"/><color rgb="FF86382E"/><name val="Calibri"/></font>
  </fonts>
  <fills count="6">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFEFE8DD"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2F2E9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFBF0D4"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF7E3DF"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border><left/><right/><top/><bottom style="thin"><color rgb="FFB9ABA0"/></bottom><diagonal/></border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="5" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`}function Yi({headers:e,rows:n}){const a=Math.max(1,e.length),i=n.length+1,o=`A1:${kn(a-1)}${i}`,l=e.map((p,g)=>{let v=String(p??"").length;for(let b=0;b<n.length;b++){const y=n[b][g],T=String(y&&typeof y=="object"?y.v??"":y??"").split(`
`)[0].length;T>v&&(v=T)}return Math.max(10,Math.min(44,v+4))}).map((p,g)=>`<col min="${g+1}" max="${g+1}" width="${p}" customWidth="1"/>`).join(""),c=(p,g,v)=>{const b=`${kn(p)}${g}`;if(v==null||v==="")return"";const y=typeof v=="object",S=y?v.v:v;if(S==null||S==="")return"";const T=y&&Number.isInteger(v.s)?v.s:0;if(typeof S=="number"&&Number.isFinite(S)){const F=y&&Number.isInteger(v.s)?v.s:3;return`<c r="${b}" s="${F}"><v>${S}</v></c>`}const B=pa(String(S)),$=/^\s|\s$|\n/.test(String(S))?' xml:space="preserve"':"";return`<c r="${b}" t="inlineStr" s="${T}"><is><t${$}>${B}</t></is></c>`},f=e.map((p,g)=>c(g,1,{v:String(p??""),s:1})).join(""),m=n.map((p,g)=>{const v=g+2,b=p.map((y,S)=>c(S,v,y)).join("");return`<row r="${v}">${b}</row>`}).join("");return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${o}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${l}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${f}</row>
    ${m}
  </sheetData>
  <autoFilter ref="${o}"/>
</worksheet>`}function Vi({sheetName:e="Oneto",headers:n=[],rows:a=[]}={}){const i=pa(String(e||"Oneto").replace(/[:\\/?*[\]]/g,"").slice(0,31)||"Oneto"),s=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`,o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,r=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${i}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;return Hi([{name:"[Content_Types].xml",content:s},{name:"_rels/.rels",content:o},{name:"xl/workbook.xml",content:r},{name:"xl/_rels/workbook.xml.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`},{name:"xl/styles.xml",content:Gi()},{name:"xl/worksheets/sheet1.xml",content:Yi({headers:n,rows:a})}])}function ji(e){const n=Vi(e);return new Blob([n],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}const ge={onReloadUserState:null,onSignedOut:null};let ot=null;function Ki(e){Object.assign(ge,e)}const Zi={green:{v:"Verde",s:4},yellow:{v:"Giallo",s:5},red:{v:"Rosso",s:6}};function Qi(){const e=d.entriesMap,n=d.notesMap,a=[...new Set([...d.entries.map(l=>l.entry_date),...d.notes.map(l=>l.entry_date)])].sort().reverse(),i=d.categories.filter(l=>!l.archived||a.some(c=>Ie(l,e.get(`${c}::${l.id}`)))),s=["Data","Giorno",...i.map(l=>{const c=l.type==="numeric"&&l.unit?`${l.name} (${l.unit})`:l.name;return l.archived?`${c} [arch.]`:c}),"Nota"],o=a.map(l=>{var g;const c=gt(l),f=zn[c.getDay()]||"",m=i.map(v=>{const b=e.get(`${l}::${v.id}`);if(!b)return null;if(v.type==="semaphore")return Zi[b.value_color]||null;const y=b.value_num!==null&&b.value_num!==void 0?Number(b.value_num):NaN;return Number.isFinite(y)&&y>0?{v:y,s:3}:null}),p=(((g=n.get(l))==null?void 0:g.note)||"").trim();return[{v:l,s:2},{v:f,s:2},...m,p?{v:p,s:0}:null]}),r=ji({sheetName:"Oneto",headers:s,rows:o});Ha(r,`oneto-${d.profile.slug}-${de()}.xlsx`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),D("confirm"),ke("Tabella Excel esportata.")}function Tn(e){const n=e.type==="numeric"?je(e):null;return`${e.type==="semaphore"?"Semaforo":`A tempo (${U(e.unit||"min")} · G ${n.yellowMin} · V ${n.greenMin})`} · ${e.frequency==="daily"?"Quotidiana":"Flessibile"}`}function Ji(e){ot&&(ot(),ot=null);const n=d.settings,a=ee(),i=Yn(),s=!!d.showArchivedSettings&&i.length>0,o=p=>`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,r='<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>',l=o('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'),c=o('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),f=o('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),m=o('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');e.innerHTML=`
        <div class="subview-header">
            <div class="subview-title-group">
                <span class="subview-kicker">Sistema</span>
                <h2 class="subview-title">Impostazioni</h2>
            </div>
            <button id="add-cat-btn" class="btn btn-primary btn-sm">+ Nuova</button>
        </div>

        <!-- SEZIONE 1: ABITUDINI ATTIVE (RIORDINO DRAG-AND-DROP) + ARCHIVIATE -->
        <section class="settings-section" aria-label="Gestione abitudini">
            <div class="settings-section-head">
                <h3 class="settings-kicker">Le tue abitudini (${a.length})</h3>
                ${a.length>1?'<span class="settings-drag-hint">Trascina per ordinare</span>':""}
            </div>

            ${a.length===0?`
                <div class="empty-state" style="padding:16px 8px">
                    Nessuna abitudine attiva. Tocca <strong>+ Nuova</strong> o ripristina un'abitudine archiviata.
                </div>
            `:`
                <div class="cat-manage-list" id="active-cats-list" role="list">
                    ${a.map((p,g)=>`
                        <div class="cat-manage-item" data-cat-id="${U(p.id)}" data-idx="${g}" role="listitem">
                            ${a.length>1?`
                                <button type="button" class="cat-drag-handle"
                                        data-drag-handle="1"
                                        aria-label="Trascina ${U(p.name)} per riordinare"
                                        title="Trascina per riordinare">${r}</button>
                            `:""}
                            <div class="cat-manage-info">
                                <div class="cat-manage-title">${U(p.name)}</div>
                                <div class="cat-manage-sub">${Tn(p)}</div>
                            </div>
                            <div class="cat-manage-actions">
                                <button type="button" class="mini-icon-btn" data-edit-cat-id="${U(p.id)}" title="Modifica" aria-label="Modifica ${U(p.name)}">${f}</button>
                                <button type="button" class="mini-icon-btn" data-archive-cat-id="${U(p.id)}" title="Archivia" aria-label="Archivia ${U(p.name)}">${l}</button>
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${U(p.id)}" title="Elimina" aria-label="Elimina ${U(p.name)}">${m}</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            `}

            ${i.length>0?`
                <div class="archived-block">
                    <button type="button" id="toggle-archived-btn" class="archived-toggle-btn ${s?"is-open":""}"
                            aria-expanded="${s}">
                        <span>Archiviate (${i.length})</span>
                        <svg class="archived-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9"/>
                        </svg>
                    </button>

                    ${s?`
                        <div class="archived-list" role="list">
                            ${i.map(p=>`
                                <div class="cat-manage-item is-archived" role="listitem">
                                    <div class="cat-manage-info">
                                        <div class="cat-manage-title">${U(p.name)}</div>
                                        <div class="cat-manage-sub">${Tn(p)}</div>
                                    </div>
                                    <div class="cat-manage-actions">
                                        <button type="button" class="restore-cat-btn" data-restore-cat-id="${U(p.id)}" aria-label="Ripristina ${U(p.name)}">
                                            ${c}
                                            <span>Ripristina</span>
                                        </button>
                                        <button type="button" class="mini-icon-btn danger" data-del-cat-id="${U(p.id)}" title="Elimina definitivamente" aria-label="Elimina ${U(p.name)}">${m}</button>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `:""}
                </div>
            `:""}
        </section>

        <!-- SEZIONE 2: PREFERENZE -->
        <section class="settings-section" aria-label="Preferenze">
            <h3 class="settings-kicker">Preferenze</h3>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Tema scuro</div>
                    <div class="toggle-sub">Passa tra habitat chiaro e notturno</div>
                </div>
                <button id="set-theme-switch" class="switch ${n.theme!=="light"?"on":""}" role="switch" aria-checked="${n.theme!=="light"}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Suoni discreti</div>
                    <div class="toggle-sub">Suoni e vibrazioni leggere al tocco</div>
                </div>
                <button id="set-sound-switch" class="switch ${n.sound_enabled?"on":""}" role="switch" aria-checked="${n.sound_enabled}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Dettagli tecnici parete</div>
                    <div class="toggle-sub">Mostra codici e quote sull'habitat</div>
                </div>
                <button id="set-tech-marks-switch" class="switch ${lt()?"on":""}" role="switch" aria-checked="${lt()}"></button>
            </div>
        </section>

        <!-- SEZIONE 3: PROFILO & DATI -->
        <section class="settings-section" aria-label="Profilo e dati">
            <h3 class="settings-kicker">Profilo & Dati</h3>

            <div class="settings-account-row">
                <div class="settings-account-info">
                    <span class="profile-dot" style="background:${U(d.profile.avatar_color||"#BD7052")}">
                        ${U(d.profile.display_name.charAt(0).toUpperCase())}
                    </span>
                    <div>
                        <div class="settings-account-name">${U(d.profile.display_name)}</div>
                        <div class="settings-account-ver">v${ye.APP_VERSION} · schema ${ye.SCHEMA_VERSION}</div>
                    </div>
                </div>
                <button id="settings-logout-btn" class="btn btn-danger btn-sm">Cambia profilo</button>
            </div>

            <div class="actions-grid settings-data-actions">
                <button id="export-excel-btn" class="btn btn-recessed btn-sm">Esporta Excel (.xlsx)</button>
            </div>
        </section>
    `,ts()}async function Mn(e){var r;const a=((r=ee()[d.activeCategoryIndex])==null?void 0:r.id)||null,i=Yn(),s=[...e,...i].map((l,c)=>({...l,sort_order:c+1})),o=d.categories;if(d.categories=s,a){const l=e.findIndex(c=>c.id===a);l>=0&&(d.activeCategoryIndex=l)}ce();try{await Fn(d.user.id,d.categories)}catch{d.categories=o,ce(),D("warning"),ke("Impossibile salvare il nuovo ordine.")}}async function Sn(e,n){var m;const a=d.categories.find(p=>p.id===e);if(!a||!!a.archived===n)return;const i=d.categories,o=((m=ee()[d.activeCategoryIndex])==null?void 0:m.id)||null,r={...a,archived:n},l=d.categories.filter(p=>p.id!==e&&!p.archived),c=d.categories.filter(p=>p.id!==e&&!!p.archived);n?c.unshift(r):l.push(r);const f=[...l,...c].map((p,g)=>({...p,sort_order:g+1}));if(d.categories=f,o&&o!==e){const p=l.findIndex(g=>g.id===o);d.activeCategoryIndex=p>=0?p:Math.max(0,Math.min(d.activeCategoryIndex,l.length-1))}else d.activeCategoryIndex=Math.max(0,Math.min(d.activeCategoryIndex,l.length-1));c.length===0&&(d.showArchivedSettings=!1),D(n?"toggle-off":"confirm"),ce();try{const p=f.find(g=>g.id===e)||r;await _n(d.user.id,p),await Fn(d.user.id,f),ke(n?`"${a.name}" archiviata. Lo storico resta intatto.`:`"${a.name}" ripristinata nell'Habitat.`)}catch{d.categories=i,ce(),D("warning"),ke("Errore di sincronizzazione con Supabase.")}}function es(e){if(!e)return;const n=Array.from(e.querySelectorAll(".cat-manage-item"));if(n.length<=1)return;n.forEach((s,o)=>{const r=s.querySelector("[data-drag-handle]");r==null||r.addEventListener("keydown",async l=>{if(l.key!=="ArrowUp"&&l.key!=="ArrowDown")return;l.preventDefault();const c=l.key==="ArrowUp"?-1:1,f=o+c,m=ee();if(f<0||f>=m.length)return;const p=[...m];[p[o],p[f]]=[p[f],p[o]],D("drag-step"),await Mn(p)})});let a=null;const i=s=>{var G,w,E;if(s.pointerType==="mouse"&&s.button!==0)return;const o=(w=(G=s.target).closest)==null?void 0:w.call(G,"[data-drag-handle]");if(!o)return;const r=o.closest(".cat-manage-item");if(!r)return;const l=Array.from(e.querySelectorAll(".cat-manage-item")),c=l.indexOf(r);if(c<0||l.length<=1)return;s.preventDefault();try{(E=o.setPointerCapture)==null||E.call(o,s.pointerId)}catch{}const f=l.map(I=>I.getBoundingClientRect()),m=f[c].height||54,p=f.map(I=>I.top+I.height/2),g=s.clientY,v=f[0].top-f[c].top-8,b=f[f.length-1].bottom-f[c].bottom+8;e.classList.add("is-reordering"),r.classList.add("is-dragging"),D("drag-grab");let y=c,S=0,T=null;const B=()=>{if(T=null,!a)return;const I=Math.max(v,Math.min(b,S));r.style.transform=`translate3d(0, ${I.toFixed(1)}px, 0) scale(1.015)`;const q=p[c]+I;let W=c;if(I<0)for(let C=c-1;C>=0;C--)q<p[C]&&(W=C);else if(I>0)for(let C=c+1;C<p.length;C++)q>p[C]&&(W=C);if(W!==y){y=W,D("drag-step");for(let C=0;C<l.length;C++){if(C===c)continue;let Y=0;c<y&&C>c&&C<=y?Y=-m:c>y&&C>=y&&C<c&&(Y=m),l[C].style.transform=Y?`translate3d(0, ${Y.toFixed(1)}px, 0)`:""}}},$=I=>{!a||I.pointerId!==a.pointerId||(I.preventDefault(),S=I.clientY-g,T||(T=requestAnimationFrame(B)))},F=async(I=!1)=>{var W;if(!a)return;const q=y;T&&(cancelAnimationFrame(T),T=null),window.removeEventListener("pointermove",$),window.removeEventListener("pointerup",A),window.removeEventListener("pointercancel",O);try{(W=o.releasePointerCapture)==null||W.call(o,a.pointerId)}catch{}a=null,ot=null,e.classList.remove("is-reordering"),r.classList.remove("is-dragging");for(const C of l)C.style.transform="";if(!I&&q!==c){const C=ee();if(c<C.length&&q<C.length){const Y=[...C],[ae]=Y.splice(c,1);Y.splice(q,0,ae),D("drag-drop"),await Mn(Y)}}},A=I=>{!a||I.pointerId!==a.pointerId||F(!1)},O=I=>{!a||I.pointerId!==a.pointerId||F(!0)};a={pointerId:s.pointerId},ot=()=>F(!0),window.addEventListener("pointermove",$,{passive:!1}),window.addEventListener("pointerup",A),window.addEventListener("pointercancel",O)};e.addEventListener("pointerdown",i)}function ts(){var i,s,o,r;(i=document.getElementById("add-cat-btn"))==null||i.addEventListener("click",()=>{D("action"),En(null)}),es(document.getElementById("active-cats-list")),document.querySelectorAll("#pane-settings [data-edit-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(f=>f.id===l.dataset.editCatId);c&&(D("action"),En(c))})}),document.querySelectorAll("#pane-settings [data-archive-cat-id]").forEach(l=>{l.addEventListener("click",()=>{Sn(l.dataset.archiveCatId,!0)})}),document.querySelectorAll("#pane-settings [data-restore-cat-id]").forEach(l=>{l.addEventListener("click",()=>{Sn(l.dataset.restoreCatId,!1)})}),(s=document.getElementById("toggle-archived-btn"))==null||s.addEventListener("click",()=>{d.showArchivedSettings=!d.showArchivedSettings,D(d.showArchivedSettings?"toggle-on":"toggle-off"),ce()}),document.querySelectorAll("#pane-settings [data-del-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(f=>f.id===l.dataset.delCatId);c&&(D("warning"),ns({title:`Elimina "${c.name}"`,message:"Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.",confirmLabel:"Elimina",danger:!0,onConfirm:async()=>{var f;D("clear"),await Ta(d.user.id,c.id),await((f=ge.onReloadUserState)==null?void 0:f.call(ge)),ce(),ke("Abitudine eliminata.")}}))})});const e=document.getElementById("set-theme-switch");e==null||e.addEventListener("click",async()=>{const l=d.settings.theme==="light"?"dark":"light",c=l!=="light";d.settings.theme=l,Vn(l),e.classList.toggle("on",c),e.setAttribute("aria-checked",String(c)),D(c?"toggle-on":"toggle-off");try{await Xt(d.user.id,{theme:l})}catch{}});const n=document.getElementById("set-sound-switch");n==null||n.addEventListener("click",async()=>{const l=!d.settings.sound_enabled;d.settings.sound_enabled=l,n.classList.toggle("on",l),n.setAttribute("aria-checked",String(l)),l&&D("toggle-on");try{await Xt(d.user.id,{sound_enabled:l})}catch{}});const a=document.getElementById("set-tech-marks-switch");a==null||a.addEventListener("click",()=>{const l=!lt();Wa(l),a.classList.toggle("on",l),a.setAttribute("aria-checked",String(l)),D(l?"toggle-on":"toggle-off")}),(o=document.getElementById("settings-logout-btn"))==null||o.addEventListener("click",async()=>{var l;D("action"),await Ca(),d.authenticated=!1,d.user=null,d.profile=null,d.profiles=await Ia(),(l=ge.onSignedOut)==null||l.call(ge)}),(r=document.getElementById("export-excel-btn"))==null||r.addEventListener("click",Qi)}function En(e){const n=se.modalBox;if(!n)return;const a=!!e,i=e||{id:`cat_${Date.now()}`,name:"",icon:"●",type:"semaphore",frequency:"daily",unit:"min",quick_chips:[15,30],target:30,color:"#BD7052",sort_order:ee().length+1,archived:!1},{yellowMin:s,greenMin:o}=je(i);n.innerHTML=`
        <div class="modal-header">
            <h3>${a?"Modifica abitudine":"Nuova abitudine"}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome (max ${_t} caratteri)</label>
                <input id="cat-name" class="input" required maxlength="${_t}" value="${U(i.name)}" placeholder="Es. Lettura">
            </div>

            <div class="field-row">
                <div class="field">
                    <label for="cat-type">Tipo</label>
                    <select id="cat-type" class="select">
                        <option value="semaphore" ${i.type==="semaphore"?"selected":""}>Semaforo (3 colori)</option>
                        <option value="numeric" ${i.type==="numeric"?"selected":""}>A tempo (target semaforo)</option>
                    </select>
                </div>
                <div class="field">
                    <label for="cat-freq">Frequenza</label>
                    <select id="cat-freq" class="select">
                        <option value="daily" ${i.frequency==="daily"?"selected":""}>Quotidiana</option>
                        <option value="flexible" ${i.frequency==="flexible"?"selected":""}>Flessibile</option>
                    </select>
                </div>
            </div>

            <div id="quant-extra-fields" class="${i.type==="numeric"?"":"hidden"}">
                <div class="field-row">
                    <div class="field">
                        <label for="cat-target-yellow">Target Giallo (da)</label>
                        <input id="cat-target-yellow" class="input" type="number" min="1" step="any" value="${s}" placeholder="15">
                    </div>
                    <div class="field">
                        <label for="cat-target-green">Target Verde (da)</label>
                        <input id="cat-target-green" class="input" type="number" min="2" step="any" value="${o}" placeholder="30">
                    </div>
                </div>

                <div class="target-preview" id="cat-target-preview"></div>

                <div class="field-row">
                    <div class="field">
                        <label for="cat-unit">Unità di misura</label>
                        <input id="cat-unit" class="input" value="${U(i.unit||"min")}" placeholder="min, ore, pag">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${U(i.color||"#BD7052")}">
                    </div>
                </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:16px">
                <button type="button" id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Salva</button>
            </div>
        </form>
    `,en();const r=document.getElementById("cat-type"),l=document.getElementById("quant-extra-fields"),c=document.getElementById("cat-target-yellow"),f=document.getElementById("cat-target-green"),m=document.getElementById("cat-unit"),p=document.getElementById("cat-target-preview"),g=()=>{if(!p)return;const v=Math.max(1,Number(c==null?void 0:c.value)||15),b=Math.max(v+1,Number(f==null?void 0:f.value)||v*2),y=U(((m==null?void 0:m.value)||"min").trim()||"min");p.innerHTML=`
            <span class="target-band"><i class="target-dot red"></i>&lt; ${v} ${y}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${v}–${b-1} ${y}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${b} ${y}</span>
        `};g(),r.addEventListener("change",()=>{l.classList.toggle("hidden",r.value!=="numeric"),D("tick")}),c==null||c.addEventListener("input",g),f==null||f.addEventListener("input",g),m==null||m.addEventListener("input",g),document.getElementById("modal-close-btn").addEventListener("click",Me),document.getElementById("modal-cancel-btn").addEventListener("click",Me),document.getElementById("cat-form").addEventListener("submit",async v=>{var F;v.preventDefault();const b=r.value==="numeric",y=Number(c.value),S=Number(f.value),T=Number.isFinite(y)&&y>=1?y:15,B=Number.isFinite(S)&&S>T?S:T+We,$={id:i.id,name:document.getElementById("cat-name").value.trim().slice(0,_t),icon:i.icon||"●",type:r.value,frequency:document.getElementById("cat-freq").value,unit:b?m.value.trim()||"min":"",step:b?We:1,target:b?B:null,color:document.getElementById("cat-color").value||"#BD7052",quick_chips:b?[T,B]:[],sort_order:i.sort_order,archived:!!i.archived};Me(),D("confirm"),await _n(d.user.id,$),await((F=ge.onReloadUserState)==null?void 0:F.call(ge)),ce(),ke(a?"Abitudine aggiornata.":"Abitudine aggiunta.")})}function ns({title:e,message:n,confirmLabel:a="Conferma",danger:i=!1,onConfirm:s}){const o=se.modalBox;o&&(o.innerHTML=`
        <div class="modal-header">
            <h3>${U(e)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${U(n)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${i?"btn-danger":"btn-primary"}" style="flex:1">${U(a)}</button>
        </div>
    `,en(),document.getElementById("modal-close-btn").addEventListener("click",Me),document.getElementById("modal-cancel-btn").addEventListener("click",Me),document.getElementById("modal-confirm-btn").addEventListener("click",async()=>{Me(),await s()}))}hi({mountHabitat:Ei,updateHabitat:oe,teardownHabitat:Si,flushHabitatNote:De,renderHistory:Wi,syncHistorySelectedDay:Fi,renderSettings:Ji});Ki({onReloadUserState:rn,onSignedOut:()=>It()});Ua();function In(e,n=12e3,a="Timeout connessione a Supabase."){let i=null;return Promise.race([e.finally(()=>clearTimeout(i)),new Promise((s,o)=>{i=setTimeout(()=>o(new Error(a)),n)})])}async function ha(){var e;if(typeof window<"u"&&(window.__onetoBooted=!0),za(),!Ln()){as();return}try{const n=await In(Ea(),12e3,"Supabase non risponde. Controlla la connessione e riprova.");n.authenticated?(d.authenticated=!0,d.user=n.user,d.profile=n.profile,await In(rn(),12e3,"Caricamento dati troppo lento. Riprova."),ta()):(d.authenticated=!1,d.profiles=n.profiles,It())}catch(n){console.error(n),document.body.classList.remove("mode-habitat");const a=se.rootEl;if(!a)return;a.classList.remove("has-shell"),a.innerHTML=`
            <div class="login-screen">
                <div class="login-hero">
                    ${Lt(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${U(n.message||"Impossibile raggiungere Supabase.")}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `,(e=document.getElementById("retry-boot-btn"))==null||e.addEventListener("click",ha)}}async function rn(){const e=await Bn(d.user.id);d.settings=e.settings,d.categories=e.categories,d.entries=e.entries,d.notes=e.notes,qa(),Vn(d.settings.theme);const n=ee();d.activeCategoryIndex>=n.length&&(d.activeCategoryIndex=Math.max(0,n.length-1));const a=n.find(i=>i.type==="numeric")||d.categories.find(i=>i.type==="numeric");(!d.chartCategoryId||!d.categories.some(i=>i.id===d.chartCategoryId))&&(d.chartCategoryId=a?a.id:null)}function as(){document.body.classList.remove("mode-habitat");const e=se.rootEl;e&&(e.classList.remove("has-shell"),e.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Lt(100)}
                <h1>Oneto</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `)}function It(e=""){ea(),document.body.classList.remove("mode-habitat");const n=se.rootEl;if(!n)return;n.classList.remove("has-shell");const a=d.profiles.find(s=>s.slug===d.selectedLoginSlug)||null;n.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Lt(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${d.profiles.map(s=>`
                    <button class="profile-card ${s.slug===d.selectedLoginSlug?"selected":""}"
                            data-slug="${U(s.slug)}">
                        <div class="profile-avatar-lg" style="background:${U(s.avatar_color)}">
                            ${U(s.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${U(s.display_name)}</div>
                        <span class="status-badge ${s.activated?"":"new"}">
                            ${s.activated?"Accedi":"Primo accesso"}
                        </span>
                    </button>
                `).join("")}
            </div>

            ${a?is(a,e):""}
        </div>
    `,n.querySelectorAll(".profile-card").forEach(s=>{s.addEventListener("click",()=>{d.selectedLoginSlug=s.dataset.slug,It(),setTimeout(()=>{var o;return(o=document.getElementById("auth-password"))==null?void 0:o.focus()},50)})});const i=document.getElementById("auth-form");i&&a&&i.addEventListener("submit",async s=>{var c;s.preventDefault();const o=document.getElementById("auth-submit-btn"),r=document.getElementById("auth-password").value,l=((c=document.getElementById("auth-confirm"))==null?void 0:c.value)||"";o.disabled=!0,o.textContent="Accesso in corso…";try{const f=a.activated?await Aa(a.slug,r):await La(a.slug,r,l);d.authenticated=!0,d.user=f.user,d.profile=f.profile,d.selectedLoginSlug=null,await rn(),ta(),ke(`Bentornato, ${d.profile.display_name}`)}catch(f){It(f.message)}})}function is(e,n){const a=!e.activated;return`
        <form id="auth-form" class="auth-panel">
            <h2>${a?`Ciao ${U(e.display_name)}`:`Bentornato, ${U(e.display_name)}`}</h2>
            <p class="auth-subtitle">
                ${a?"Primo accesso: crea la tua password personale per proteggere il tuo spazio.":"Inserisci la tua password personale. Resterai connesso fino al logout."}
            </p>

            <div class="field">
                <label for="auth-password">${a?"Crea password (min. 6 caratteri)":"Password"}</label>
                <input id="auth-password" class="input" type="password" required minlength="6"
                       autocomplete="${a?"new-password":"current-password"}" placeholder="••••••••">
            </div>

            ${a?`
                <div class="field">
                    <label for="auth-confirm">Conferma password</label>
                    <input id="auth-confirm" class="input" type="password" required minlength="6"
                           autocomplete="new-password" placeholder="Ripeti la password">
                </div>
            `:""}

            ${n?`<div class="error-text">${U(n)}</div>`:""}

            <button id="auth-submit-btn" type="submit" class="btn btn-primary btn-block">
                ${a?"Attiva profilo ed entra":"Entra"}
            </button>
        </form>
    `}ha();
