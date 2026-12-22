(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=a(o);fetch(o.href,s)}})();const ye={APP_VERSION:"1.0.0",SCHEMA_VERSION:2,SUPABASE_URL:"https://orgkaqcxqgrxmcvvatxc.supabase.co",SUPABASE_ANON_KEY:"sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO",INTERNAL_EMAIL_DOMAIN:"oneto.local"};function Cn(){return ye.SUPABASE_URL.startsWith("https://")&&!ye.SUPABASE_URL.includes("INSERISCI_QUI")&&!0&&ye.SUPABASE_ANON_KEY.length>20&&!ye.SUPABASE_ANON_KEY.includes("INSERISCI_QUI")}const ya=[{id:"cat_sonno",name:"Sonno & Riposo",icon:"🌙",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#818CF8",sort_order:1},{id:"cat_energia",name:"Energia & Focus",icon:"⚡",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#F59E0B",sort_order:2},{id:"cat_alimentazione",name:"Alimentazione",icon:"🥗",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#34D399",sort_order:3},{id:"cat_lettura",name:"Lettura / Studio",icon:"📖",type:"numeric",frequency:"daily",unit:"min",step:5,quick_chips:[15,30],target:30,color:"#60A5FA",sort_order:4},{id:"cat_sport",name:"Sport / Movimento",icon:"🏃",type:"numeric",frequency:"flexible",unit:"min",step:5,quick_chips:[20,45],target:45,color:"#46B882",sort_order:5},{id:"cat_tempo_me",name:"Tempo per me",icon:"🌿",type:"semaphore",frequency:"flexible",unit:"",step:1,quick_chips:[],target:null,color:"#D98A6C",sort_order:6}],$n=ye.SCHEMA_VERSION,Xt="__arch__:",kt={schema_version:$n,theme:"light",sound_enabled:!0,reminder_enabled:!0,reminder_time:"21:30",reminder_personality:"gentile",demo_active:!1};function je(e){const n=(e==null?void 0:e.target)!==null&&(e==null?void 0:e.target)!==void 0&&(e==null?void 0:e.target)!==""&&Number.isFinite(Number(e.target))&&Number(e.target)>0?Number(e.target):null,a=Array.isArray(e==null?void 0:e.quick_chips)?e.quick_chips.map(Number).filter(s=>Number.isFinite(s)&&s>0):[];let i=n,o=null;return a.length===2&&a[0]<a[1]&&(o=a[0],i===null&&(i=a[1])),i===null&&(i=30),(o===null||o>=i)&&(o=Math.max(1,Math.round(i*.5))),{yellowMin:o,greenMin:i}}function be(e,n){if(n==null||n==="")return null;const a=Number(n);if(!Number.isFinite(a)||a<=0)return null;const{yellowMin:i,greenMin:o}=je(e);return a>=o?"green":a>=i?"yellow":"red"}function rt(e,n=0){const a=e.type==="numeric"?"numeric":"semaphore",i=e.frequency==="flexible"?"flexible":"daily",o=a==="numeric"?5:1,{yellowMin:s,greenMin:r}=a==="numeric"?je(e):{yellowMin:null,greenMin:null},l=String(e.icon||"").trim(),c=l.startsWith(Xt),f=c?l.slice(Xt.length).trim():l,h=typeof e.archived=="boolean"?e.archived:c;return{id:String(e.id||`cat_${Date.now()}_${n}`),name:String(e.name||"Nuova abitudine").trim(),icon:f||(a==="numeric"?"📊":"●"),type:a,frequency:i,unit:a==="numeric"?String(e.unit||"min").trim():"",step:o,quick_chips:a==="numeric"?[s,r]:[],target:a==="numeric"?r:null,color:String(e.color||"#60A5FA"),sort_order:Number.isFinite(Number(e.sort_order))?Number(e.sort_order):n+1,archived:h}}const dn={1:e=>(e.settings={...kt,...e.settings||{},schema_version:1},e.categories=(e.categories||[]).map((n,a)=>rt(n,a)).sort((n,a)=>n.sort_order-a.sort_order),e),2:e=>(e.categories=(e.categories||[]).map((n,a)=>rt(n,a)).sort((n,a)=>n.sort_order-a.sort_order),e.settings={...kt,...e.settings||{},schema_version:2},e)};function va(e){const n={settings:{...kt,...e.settings||{}},categories:Array.isArray(e.categories)?[...e.categories]:[],entries:Array.isArray(e.entries)?[...e.entries]:[],notes:Array.isArray(e.notes)?[...e.notes]:[]};let i=Number(n.settings.schema_version)||0,o=!1;for(;i<$n;){const s=i+1;typeof dn[s]=="function"&&dn[s](n),i=s,n.settings.schema_version=i,o=!0}return n.categories=n.categories.map((s,r)=>rt(s,r)).sort((s,r)=>s.sort_order-r.sort_order),{state:n,migrated:o}}let Bt=null,bt=null;function ba(e){if(!e)return!1;const n=String(e.message||"").toLowerCase();return e.code==="PGRST204"||n.includes("archived")&&(n.includes("column")||n.includes("schema"))}function wa(e,n,a,i){const o=rt(n,a);if(i)return{user_id:e,...o};const{archived:s,...r}=o;return{user_id:e,...r,icon:s?`${Xt}${o.icon}`:o.icon}}async function Jt(e,n,a,{single:i=!1,ignoreDuplicates:o=!1}={}){const s=bt!==!1,r=f=>a.map((h,p)=>wa(n,h,h.sort_order??p,f)),l=async f=>{const h=i?r(f)[0]:r(f);let p=e.from("categories").upsert(h,{onConflict:"user_id,id",...o?{ignoreDuplicates:!0}:{}});return i&&(p=p.select().single()),p};let c=await l(s);if(c.error&&s&&ba(c.error)?(bt=!1,c=await l(!1)):!c.error&&s&&(bt=!0),c.error)throw c.error;return c.data}function ue(){if(!Cn())throw new Error("Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.");if(!Bt){if(!window.supabase||typeof window.supabase.createClient!="function")throw new Error("SDK Supabase non caricato. Verifica la connessione internet.");Bt=window.supabase.createClient(ye.SUPABASE_URL,ye.SUPABASE_ANON_KEY,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})}return Bt}async function Rn(){const e=ue(),{data:n,error:a}=await e.rpc("get_public_profiles");if(a)throw a;return n||[]}async function xa(e,n){const a=ue(),{data:i,error:o}=await a.auth.signUp({email:e,password:n});if(o)throw o;return i}async function Dn(e,n){const a=ue(),{data:i,error:o}=await a.auth.signInWithPassword({email:e,password:n});if(o)throw o;return i}async function ka(e){const n=ue(),{data:a,error:i}=await n.rpc("activate_profile",{p_slug:e});if(i)throw i;return Array.isArray(a)?a[0]:a}async function Ta(){const e=ue(),{data:n,error:a}=await e.auth.getSession();if(a)throw a;return n.session}async function Bn(e){const n=ue(),{data:a,error:i}=await n.from("app_profiles").select("slug, display_name, avatar_color, activated").eq("user_id",e).maybeSingle();if(i)throw i;return a}async function Ma(){const e=ue(),{error:n}=await e.auth.signOut();if(n)throw n}async function _n(e){const n=ue(),{error:a}=await n.from("user_settings").upsert({user_id:e,...kt,updated_at:new Date().toISOString()},{onConflict:"user_id",ignoreDuplicates:!0});if(a)throw a;const{count:i,error:o}=await n.from("categories").select("id",{count:"exact",head:!0}).eq("user_id",e);if(o)throw o;(!i||i===0)&&await Jt(n,e,ya,{ignoreDuplicates:!0})}async function Pn(e){const n=ue(),[a,i,o,s]=await Promise.all([n.from("user_settings").select("*").eq("user_id",e).maybeSingle(),n.from("categories").select("*").eq("user_id",e).order("sort_order",{ascending:!0}),n.from("daily_entries").select("*").eq("user_id",e).order("entry_date",{ascending:!1}),n.from("daily_notes").select("*").eq("user_id",e).order("entry_date",{ascending:!1})]);if(a.error)throw a.error;if(i.error)throw i.error;if(o.error)throw o.error;if(s.error)throw s.error;if(!a.data)return await _n(e),Pn(e);Array.isArray(i.data)&&i.data.length>0&&(bt=Object.prototype.hasOwnProperty.call(i.data[0],"archived"));const{state:r,migrated:l}=va({settings:a.data,categories:i.data||[],entries:o.data||[],notes:s.data||[]});if(l)try{await Ut(e,{schema_version:r.settings.schema_version})}catch(c){console.warn("Aggiornamento schema_version rimandato:",c)}return r}async function Ut(e,n){const a=ue(),{data:i,error:o}=await a.from("user_settings").upsert({user_id:e,...n,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select().single();if(o)throw o;return i}async function Fn(e,n){const a=ue(),i=await Jt(a,e,[n],{single:!0});return rt(i,i.sort_order)}async function On(e,n){const a=ue(),i=n.map((o,s)=>({...o,sort_order:s+1}));await Jt(a,e,i)}async function Sa(e,n){const a=ue(),{error:i}=await a.from("categories").delete().eq("user_id",e).eq("id",n);if(i)throw i}async function Ea(e,{entry_date:n,category_id:a,value_color:i=null,value_num:o=null,is_demo:s=!1}){const r=ue(),{data:l,error:c}=await r.from("daily_entries").upsert({user_id:e,entry_date:n,category_id:a,value_color:i,value_num:o,is_demo:s,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date,category_id"}).select().single();if(c)throw c;return l}async function Ia(e,n,a){const i=ue(),{error:o}=await i.from("daily_entries").delete().eq("user_id",e).eq("entry_date",n).eq("category_id",a);if(o)throw o}async function Nn(e,n,a,i=!1){const o=ue(),s=a.trim();if(!s){const{error:c}=await o.from("daily_notes").delete().eq("user_id",e).eq("entry_date",n);if(c)throw c;return null}const{data:r,error:l}=await o.from("daily_notes").upsert({user_id:e,entry_date:n,note:s,is_demo:i,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date"}).select().single();if(l)throw l;return r}function qn(e){return`${String(e).trim().toLowerCase()}@${ye.INTERNAL_EMAIL_DOMAIN}`}async function La(){const e=await Ta();if(!e||!e.user)return{authenticated:!1,profiles:await Rn()};let n=await Bn(e.user.id);if(!n){const a=(e.user.email||"Utente").split("@")[0];n={slug:a,display_name:a.charAt(0).toUpperCase()+a.slice(1),avatar_color:"#D98A6C",activated:!0}}return{authenticated:!0,user:e.user,profile:n}}async function Aa(){return Rn()}async function Ca(e,n,a){if(!n||n.length<6)throw new Error("La password deve avere almeno 6 caratteri.");if(n!==a)throw new Error("Le due password non coincidono.");const i=qn(e);let o;try{o=await xa(i,n)}catch(r){if(r.message&&r.message.toLowerCase().includes("already registered"))o=await Dn(i,n);else throw new Error(Wn(r))}if(!(o!=null&&o.user))throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');const s=await ka(e);return await _n(o.user.id),{user:o.user,profile:s}}async function $a(e,n){if(!n)throw new Error("Inserisci la tua password personale.");const a=qn(e);try{const i=await Dn(a,n),o=await Bn(i.user.id);return{user:i.user,profile:o||{slug:e,display_name:e.charAt(0).toUpperCase()+e.slice(1),avatar_color:"#D98A6C",activated:!0}}}catch(i){throw new Error(Wn(i))}}async function Ra(){await Ma()}function Wn(e){const n=((e==null?void 0:e.message)||"").toLowerCase();return n.includes("invalid login credentials")?"Password non corretta. Riprova.":n.includes("password should be at least")?"Usa almeno 6 caratteri per la password.":n.includes("rate limit")?"Troppi tentativi ravvicinati: attendi un minuto.":(e==null?void 0:e.message)||"Errore durante l'accesso."}function zn(e){return`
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
    `}function Xn(e="on"){return`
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
        ${zn(n)}
        <circle cx="92" cy="94" r="78" fill="rgba(189,112,82,0.12)"/>
        ${Xn(n)}
    </svg>`}function Da(){return`
    <svg class="oneto-sprite-svg" viewBox="10 12 166 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${zn("osp")}
        <!-- Ombra morbida proiettata verso destra-basso (coerente con la luce del semaforo) + AO zoccoli -->
        <ellipse cx="101" cy="172.8" rx="48" ry="6.8" fill="url(#osp_ground)"/>
        <ellipse cx="71" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        <ellipse cx="113" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        ${Xn("osp")}
    </svg>`}function Ba(){return`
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
    </div>`}function en({isLight:e=!0}){const n=e?"rgba(68,55,45,0.40)":"rgba(242,232,220,0.32)";return`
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
    </svg>`}const We=5,_t=22,xe=["today","history","settings"],Ve=.185,_a=.235,Un=.24,Ht=["D","L","M","M","G","V","S"],Hn=["dom","lun","mar","mer","gio","ven","sab"],Gt=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],Gn=["GENNAIO","FEBBRAIO","MARZO","APRILE","MAGGIO","GIUGNO","LUGLIO","AGOSTO","SETTEMBRE","OTTOBRE","NOVEMBRE","DICEMBRE"];function Vn(e){const n=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${n}-${a}-${i}`}function de(){return Vn(new Date)}function gt(e){return new Date(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))}function At(e,n){const a=gt(e);return a.setDate(a.getDate()+n),Vn(a)}function Pa(e,n){const a=[];for(let i=n-1;i>=0;i--)a.push(At(e,-i));return a}function Yn(e){const n=de();if(e===n)return"Oggi";if(e===At(n,-1))return"Ieri";const a=gt(e);return`${Hn[a.getDay()]} ${a.getDate()} ${Gt[a.getMonth()]}`}function Fa(e){const n=Number(e.slice(5,7))-1;return`${Gn[n]||""} ${e.slice(0,4)}`}function Oa(e){return Ht[gt(e).getDay()]}function Na(e){return String(Number(e.slice(8,10)))}function qa(e,n){const a=de(),i=new Date(e,n+1,0).getDate(),o=`${e}-${String(n+1).padStart(2,"0")}`,s=[];for(let r=1;r<=i;r++){const l=`${o}-${String(r).padStart(2,"0")}`,c=new Date(e,n,r).getDay();s.push({iso:l,day:r,weekday:c,isMonday:c===1&&r>1,isToday:l===a,isFuture:l>a})}return s}function Wa(e,n){const a=new Date;return e===a.getFullYear()&&n===a.getMonth()}const m={mounted:!1,shellEl:null,trackEl:null,wallConcreteEl:null,floorTrackEl:null,tilesEl:null,activeBarEl:null,tileBtns:[],panes:{today:null,history:null,settings:null},paneList:[],dirty:{history:!0,settings:!0},tileW:120,lastActiveBtnIdx:-1,isGliding:!1,tabPos:0,tabTarget:0,tabVel:0,tabRafId:null,tabLastTs:0,scrubRafId:null,scrubActive:!1,suppressTileClick:!1,idleWarmId:null,idleWarmIsRic:!1,cleanupListeners:[]},t={mounted:!1,layerEl:null,walker:null,dodgeEl:null,leanEl:null,spriteBtn:null,headPivot:null,pupils:[],earLeft:null,earRight:null,stageW:390,walkerW:96,spotRatioByTab:[.78,.72,.68],x:.65,targetX:.65,targetTab:0,walking:!1,isTravel:!1,dir:0,visibleSpeed:_a,offscreenSpeed:Un,peekX:null,peekDone:!1,isPeeking:!1,lastTripPeeked:!1,lastMood:"",lastTapKind:"",lastArrivalKind:"",lastTs:0,walkRafId:null,wakeTimer:null,startTimer:null,peekTimer:null,peekBlinkTimer:null,tapStrollTimer:null,lookTimer:null,happyTimer:null,isOffscreen:!1,visibleWalkActive:!1,visibleWalkDir:0,blinkTimer:null,blinkOffTimer:null,spontaneousTimer:null,gazeResetTimer:null,lastSpontaneousKind:"",dodgeMode:"none",dodgeSide:1,dodgeGoal:null,manualEdgeLock:!1,isUserScrolling:!1,scrollCheckRafId:null,scrollIdleTimer:null,dodgeReenterTimer:null,walkPauseX:null,walkPauseDone:!1,isWalkPaused:!1,walkPauseTimer:null,scrollCleanupFns:[],obstacleCache:new WeakMap,chronoButtonActive:!1,chronoButtonX:.51,pendingAction:null},F={running:!1,categoryId:null,entryDate:null,baseSeconds:0,startedAtMs:0,lastRenderedSec:-1,lastSemColor:null,tickTimer:null,secondsByKey:new Map},d={authenticated:!1,user:null,profile:null,profiles:[],selectedLoginSlug:null,activeTab:"today",selectedDate:de(),activeCategoryIndex:0,settings:null,categories:[],entries:[],notes:[],entriesMap:new Map,notesMap:new Map,historyView:"7d",historyYear:new Date().getFullYear(),historyMonth:new Date().getMonth(),chartCategoryId:null,chartType:"line",showArchivedSettings:!1},u={mounted:!1,stageEl:null,refs:null,splitflap:null,chronoSplitflap:null,chamberW:390,chamberH:560,dialH:200,stageW:390,stageH:720,lastMonthLabel:"",lastTimelineDate:"",lastTimelineToday:"",lastTimelineIsos:[],wheelPos:0,wheelTarget:0,wheelVel:0,wheelRafId:null,wheelLastTs:0,wheelDragRafId:null,pendingWheelRawPos:null,pendingWheelLiveSwitch:!1,wheelSpinning:!1,wheelItems:[],wheelListSig:"",wheelDragActive:!1,suppressWheelClick:!1,lastNoteDateRendered:null,noteSaveTimer:null,pendingNoteDate:null,pendingNoteText:null,dragRafId:null,pendingDragX:0,pendingDragY:0,currentDragX:0,currentDragY:0,cleanupListeners:[]};function Pt(e){const n=new Date,a=n.getFullYear()*12+n.getMonth(),i=Math.min(a,d.historyYear*12+d.historyMonth+e),o=Math.floor(i/12),s=i%12;return o===d.historyYear&&s===d.historyMonth?!1:(d.historyYear=o,d.historyMonth=s,!0)}function U(e){return String(e??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function za(){const e=new Map;for(const a of d.entries)e.set(`${a.entry_date}::${a.category_id}`,a);d.entriesMap=e;const n=new Map;for(const a of d.notes)n.set(a.entry_date,a);d.notesMap=n}function ee(){return d.categories.filter(e=>!e.archived)}function jn(){return d.categories.filter(e=>!!e.archived)}function Ee(e,n){return d.entriesMap.get(`${e}::${n}`)}function tn(e){return d.notesMap.get(e)}function Ie(e,n){return n?e.type==="semaphore"?!!n.value_color:n.value_num!==null&&n.value_num!==void 0&&Number(n.value_num)>0:!1}const un=new WeakMap;let Qe=null,Vt=null;const oe={get rootEl(){return typeof document<"u"?document.getElementById("app-root"):null},get modalBackdrop(){return typeof document<"u"?document.getElementById("modal-backdrop"):null},get modalBox(){return typeof document<"u"?document.getElementById("modal-box"):null},get popoverBackdrop(){return typeof document<"u"?document.getElementById("cell-popover-backdrop"):null},get popoverEl(){return typeof document<"u"?document.getElementById("cell-popover"):null}};function te(){return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function Ce(e,n,a){if(!e||typeof e.animate!="function"||te())return null;const i=un.get(e);if(i)try{i.cancel()}catch{}const o=e.animate(n,a);return un.set(e,o),o}function lt(){try{return localStorage.getItem("oneto_tech_marks")==="1"}catch{return!1}}function Xa(e){try{localStorage.setItem("oneto_tech_marks",e?"1":"0")}catch{}const n=document.getElementById("hab-tech-layer");if(n){const a=d.settings.theme==="light";n.innerHTML=e?en({isLight:a}):""}}function Ft(e,n,a){const i=e*n,o=new Float32Array(i);let s=a>>>0;for(let r=0;r<i;r++)s=Math.imul(s,1664525)+1013904223>>>0,o[r]=s/4294967296*2-1;return o}function Ot(e,n,a,i,o){let s=(i-Math.floor(i))*n,r=(o-Math.floor(o))*a;const l=Math.floor(s),c=Math.floor(r),f=(l+1)%n,h=(c+1)%a,p=s-l,g=r-c,v=p*p*p*(p*(p*6-15)+10),b=g*g*g*(g*(g*6-15)+10),y=c*n,T=h*n,k=e[y+l]+(e[y+f]-e[y+l])*v,L=e[T+l]+(e[T+f]-e[T+l])*v;return k+(L-k)*b}function Ua(){if(Qe!==null)return Qe;try{const n=document.createElement("canvas");n.width=256,n.height=256;const a=n.getContext("2d"),i=a.createImageData(256,256),o=i.data,s=Ft(2,2,13371),r=Ft(48,48,51827),l=Ft(112,112,94117);for(let h=0;h<256;h++){const p=h/256;for(let g=0;g<256;g++){const v=g/256,b=Ot(s,2,2,v,p),y=Ot(r,48,48,v,p),T=Ot(l,112,112,v,p),k=b*.2+y*.38+T*.42,L=(h*256+g)*4;k<0?(o[L]=44,o[L+1]=36,o[L+2]=30,o[L+3]=Math.min(140,Math.round(-k*195))):(o[L]=255,o[L+1]=251,o[L+2]=245,o[L+3]=Math.min(115,Math.round(k*155)))}}a.putImageData(i,0,0);let c=88213;const f=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296);a.fillStyle="rgba(42, 34, 28, 0.26)";for(let h=0;h<14;h++){const p=Math.round(f()*252)+2,g=Math.round(f()*252)+2;a.fillRect(p,g,1,1)}Qe=n.toDataURL("image/png")}catch{Qe=""}return Qe}function Kn(e){const n=e==="light"?"light":"dark",a=n==="light";document.documentElement.setAttribute("data-theme",n);const i=document.getElementById("meta-theme-color");i&&i.setAttribute("content",a?"#F2EBE0":"#25211D");try{localStorage.setItem("oneto_theme",n)}catch{}const o=document.getElementById("hab-tech-layer");o&&lt()&&(o.innerHTML=en({isLight:a}))}function Ha(){try{const e=document.createElement("canvas");e.width=180,e.height=180;const n=e.getContext("2d"),a=`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${Lt(184).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`,i=new Image;i.onload=()=>{n.drawImage(i,0,0,180,180);const o=document.getElementById("apple-touch-icon-link");o&&(o.href=e.toDataURL("image/png"))},i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}catch{}}function ke(e){const n=document.getElementById("toast-container");if(!n)return;const a=document.createElement("div");a.className="toast",a.textContent=e,n.appendChild(a),setTimeout(()=>a.remove(),2500)}function nn(e=null){var n;Vt=e,(n=oe.modalBackdrop)==null||n.classList.remove("hidden")}function Me(){var n;const e=Vt;Vt=null,(n=oe.modalBackdrop)==null||n.classList.add("hidden"),typeof e=="function"&&e()}function ct(){var e,n;(e=oe.popoverBackdrop)==null||e.classList.add("hidden"),(n=oe.popoverEl)==null||n.classList.add("hidden")}function Ga(){var e,n;(e=oe.popoverBackdrop)==null||e.addEventListener("click",ct),(n=oe.modalBackdrop)==null||n.addEventListener("click",a=>{a.target===oe.modalBackdrop&&Me()})}function Va(e,n,a){const i=e instanceof Blob?e:new Blob([e],{type:a}),o=URL.createObjectURL(i),s=document.createElement("a");s.href=o,s.download=n,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}const fn={detent:{web:6,native:{kind:"selection"},minGapMs:26},tap:{web:8,native:{kind:"impact",style:"LIGHT"},minGapMs:24},toggle:{web:10,native:{kind:"impact",style:"LIGHT"},minGapMs:30},step:{web:9,native:{kind:"impact",style:"LIGHT"},minGapMs:24},lens:{web:14,native:{kind:"impact",style:"MEDIUM"},minGapMs:36},clear:{web:7,native:{kind:"impact",style:"LIGHT"},minGapMs:30},grab:{web:12,native:{kind:"impact",style:"MEDIUM"},minGapMs:40},drop:{web:[7,22,9],native:{kind:"impact",style:"LIGHT"},minGapMs:40},flap:{web:5,native:{kind:"impact",style:"LIGHT"},minGapMs:45},happy:{web:[8,34,11],native:{kind:"notification",type:"SUCCESS"},minGapMs:70},confirm:{web:[9,28,12],native:{kind:"notification",type:"SUCCESS"},minGapMs:60},warning:{web:[14,36,14],native:{kind:"notification",type:"WARNING"},minGapMs:70}},pn=new Map;function Ya(){var e,n;return typeof window>"u"?null:((n=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:n.Haptics)||null}function ja(){var e;return!!((e=d.settings)!=null&&e.sound_enabled)}function Ka(e,n){if(!e||!n)return!1;const{native:a,web:i}=n;try{let o;if((a==null?void 0:a.kind)==="selection"&&typeof e.selectionChanged=="function")o=e.selectionChanged();else if((a==null?void 0:a.kind)==="notification"&&typeof e.notification=="function")o=e.notification({type:a.type||"SUCCESS"});else if(typeof e.impact=="function")o=e.impact({style:(a==null?void 0:a.style)||"LIGHT"});else if(typeof e.vibrate=="function"){const s=Array.isArray(i)?i.reduce((r,l)=>r+l,0):Number(i)||10;o=e.vibrate({duration:s})}else return!1;return o&&typeof o.catch=="function"&&o.catch(()=>{}),!0}catch{return!1}}function Za(e="tap"){if(!ja())return!1;const n=fn[e]||fn.tap,a=typeof performance<"u"?performance.now():Date.now(),i=pn.get(e)||0;if(a-i<(n.minGapMs||24))return!1;pn.set(e,a);const o=Ya();if(o&&Ka(o,n))return!0;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{return navigator.vibrate(n.web),!0}catch{return!1}return!1}let Je=null,yt=null;const hn=new Map,Qa={wheel:"detent",tick:"detent",day:"tap",tap:"tap",action:"tap","lens-red":"lens","lens-yellow":"lens","lens-green":"lens",clear:"clear","chrono-up":"step","chrono-down":"step","chrono-start":"lens","chrono-stop":"drop","toggle-on":"toggle","toggle-off":"toggle","drag-grab":"grab","drag-step":"detent","drag-drop":"drop",flap:"flap",happy:"happy",confirm:"confirm",warning:"warning"},Ja={wheel:28,tick:24,"drag-step":28,flap:40};function ei(){const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!e)return null;if(Je||(Je=new e),Je.state==="suspended")try{Je.resume()}catch{}return Je}function ti(e){if(yt&&yt.sampleRate===e.sampleRate)return yt;const n=Math.max(1,Math.floor(e.sampleRate*.024)),a=e.createBuffer(1,n,e.sampleRate),i=a.getChannelData(0);for(let o=0;o<n;o++)i[o]=(Math.random()*2-1)*Math.exp(-o/(n*.26));return yt=a,a}function re(e,n,{freq:a=1600,q:i=2.4,duration:o=.018,vol:s=.018,offsetSec:r=0}={}){const l=n+r,c=e.createBufferSource();c.buffer=ti(e);const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(a,l),f.Q.setValueAtTime(i,l);const h=e.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(s,l+.0025),h.gain.exponentialRampToValueAtTime(1e-4,l+o),c.connect(f),f.connect(h),h.connect(e.destination),c.start(l),c.stop(l+o+.008)}function ne(e,n,{freq:a=440,endFreq:i=null,duration:o=.06,vol:s=.022,type:r="sine",attack:l=.008,offsetSec:c=0}={}){const f=n+c,h=e.createOscillator(),p=e.createGain();h.type=r,h.frequency.setValueAtTime(a,f),i!==null&&i!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(40,i),f+o),p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(s,f+Math.min(l,o*.45)),p.gain.exponentialRampToValueAtTime(1e-4,f+o),h.connect(p),p.connect(e.destination),h.start(f),h.stop(f+o+.015)}function Ct(e="tap"){var a;if(!((a=d.settings)!=null&&a.sound_enabled))return!1;const n=Ja[e]||0;if(n>0){const i=typeof performance<"u"?performance.now():Date.now(),o=hn.get(e)||0;if(i-o<n)return!1;hn.set(e,i)}try{const i=ei();if(!i)return!1;const o=i.currentTime;switch(e){case"flap":re(i,o,{freq:1550,q:2.4,duration:.022,vol:.022});break;case"wheel":re(i,o,{freq:2150,q:3.1,duration:.013,vol:.014}),ne(i,o,{freq:310,endFreq:235,duration:.028,vol:.017,attack:.004});break;case"lens-red":re(i,o,{freq:1120,q:2,duration:.015,vol:.016}),ne(i,o,{freq:392,endFreq:384,duration:.072,vol:.026,attack:.007});break;case"lens-yellow":re(i,o,{freq:1220,q:2.1,duration:.015,vol:.016}),ne(i,o,{freq:440,endFreq:432,duration:.072,vol:.026,attack:.007});break;case"lens-green":re(i,o,{freq:1320,q:2.2,duration:.015,vol:.016}),ne(i,o,{freq:523.25,endFreq:516,duration:.076,vol:.026,attack:.007});break;case"clear":re(i,o,{freq:920,q:1.8,duration:.013,vol:.011}),ne(i,o,{freq:335,endFreq:255,duration:.068,vol:.022,attack:.006});break;case"chrono-up":re(i,o,{freq:2450,q:3.4,duration:.011,vol:.013}),ne(i,o,{freq:590,endFreq:640,duration:.042,vol:.02,attack:.005});break;case"chrono-down":re(i,o,{freq:2150,q:3.2,duration:.011,vol:.013}),ne(i,o,{freq:500,endFreq:450,duration:.042,vol:.019,attack:.005});break;case"chrono-start":re(i,o,{freq:1380,q:2.3,duration:.016,vol:.017}),ne(i,o,{freq:440,endFreq:554.37,duration:.058,vol:.023,attack:.006});break;case"chrono-stop":re(i,o,{freq:1120,q:2.1,duration:.016,vol:.016}),ne(i,o,{freq:493.88,endFreq:392,duration:.068,vol:.023,attack:.006});break;case"day":re(i,o,{freq:1750,q:2.6,duration:.012,vol:.011}),ne(i,o,{freq:515,endFreq:475,duration:.044,vol:.019,attack:.005});break;case"toggle-on":re(i,o,{freq:1850,q:2.6,duration:.011,vol:.012}),ne(i,o,{freq:390,endFreq:530,duration:.044,vol:.021,attack:.005});break;case"toggle-off":re(i,o,{freq:1350,q:2.2,duration:.011,vol:.011}),ne(i,o,{freq:455,endFreq:335,duration:.044,vol:.019,attack:.005});break;case"drag-grab":re(i,o,{freq:1200,q:2,duration:.014,vol:.014}),ne(i,o,{freq:270,endFreq:345,duration:.042,vol:.02,attack:.005});break;case"drag-step":re(i,o,{freq:1950,q:3,duration:.012,vol:.012}),ne(i,o,{freq:375,endFreq:340,duration:.026,vol:.016,attack:.004});break;case"drag-drop":re(i,o,{freq:1050,q:1.9,duration:.015,vol:.014}),ne(i,o,{freq:330,endFreq:245,duration:.052,vol:.022,attack:.006});break;case"action":ne(i,o,{freq:485,endFreq:515,duration:.048,vol:.02,attack:.006});break;case"confirm":ne(i,o,{freq:466.16,duration:.055,vol:.018,attack:.006,offsetSec:0}),ne(i,o,{freq:587.33,duration:.085,vol:.021,attack:.007,offsetSec:.055});break;case"warning":ne(i,o,{freq:280,duration:.052,vol:.019,attack:.006,offsetSec:0}),ne(i,o,{freq:250,duration:.062,vol:.018,attack:.006,offsetSec:.068});break;case"tick":re(i,o,{freq:1900,q:2.8,duration:.011,vol:.01}),ne(i,o,{freq:440,duration:.036,vol:.017,attack:.005});break;case"happy":ne(i,o,{freq:523.25,duration:.085,vol:.021,attack:.009,offsetSec:0}),ne(i,o,{freq:659.25,duration:.12,vol:.024,attack:.01,offsetSec:.072});break;case"tap":default:ne(i,o,{freq:560,duration:.068,vol:.024,attack:.007});break}return!0}catch{return!1}}function B(e="tap",{haptic:n=!0,sound:a=!0}={}){var i;if((i=d.settings)!=null&&i.sound_enabled&&(a&&Ct(e),n)){const o=typeof n=="string"?n:Qa[e]||"tap";Za(o)}}const ni=["button","label.btn","a","input","select",".cat-manage-item",".toggle-row",".settings-account-row",".settings-data-actions",".settings-kicker",".subview-title",".hist-section-kicker",".hist-month-nav",".hist-matrix",".chart-wrap",".chart-stat",".empty-state"].join(", "),ai=/^(BUTTON|A|INPUT|SELECT|LABEL)$/;function H(e,n){return e+Math.random()*(n-e)}function an(e,n=.24){for(let a=0;a<7;a++){const i=H(.05,.95);if(Math.abs(i-e)>=n)return i}return e>.5?H(.06,.34):H(.66,.94)}function Ke(e){const n=Math.min(.34,Math.max(.14,t.walkerW/Math.max(1,t.stageW)));if(e===0){const o=Math.max(.47,.94-n),s=t.chronoButtonActive?Math.min(o,Math.max(.66,(t.chronoButtonX||.51)+.16)):.43;return{minX:s,maxX:Math.max(s,o),wf:n}}const a=e+.06,i=e+Math.max(.54,.94-n);return{minX:a,maxX:i,wf:n}}function qe(e){const{minX:n,maxX:a}=Ke(e),i=t.spotRatioByTab[e]??.72;return n+Math.max(0,Math.min(1,i))*(a-n)}function Yt(e,n){const a=Math.min(.34,Math.max(.14,t.walkerW/Math.max(1,t.stageW)));return n>0?e+1-a*.48:e-a*.52}function $t(){clearTimeout(t.walkPauseTimer),t.walkPauseTimer=null,t.walkPauseX=null,t.walkPauseDone=!1,t.isWalkPaused=!1}function Zn(e,n){$t();const a=Math.abs(n-e);if(a<.18||te())return;const i=a>=.48?.72:.45;Math.random()<i&&(t.walkPauseX=e+(n-e)*H(.32,.65),t.walkPauseDone=!1)}function $e(e){if(!t.walker)return;const n=Math.round(Math.max(295,Math.min(485,88/Math.max(.14,e))));t.walker.style.setProperty("--oneto-stride-ms",`${n}ms`)}function we(){var e;clearTimeout(t.peekTimer),clearTimeout(t.peekBlinkTimer),t.peekTimer=null,t.peekBlinkTimer=null,t.peekX=null,t.peekDone=!1,t.isPeeking&&(t.isPeeking=!1,(e=t.walker)==null||e.classList.remove("is-peeking","lean-left","lean-right"))}function pe(){t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),clearTimeout(t.wakeTimer),t.wakeTimer=null,clearTimeout(t.startTimer),t.startTimer=null,clearTimeout(t.tapStrollTimer),t.tapStrollTimer=null,$t()}function Ze(e){var n,a;return e==="history"?((n=m.panes)==null?void 0:n.history)||null:e==="settings"&&((a=m.panes)==null?void 0:a.settings)||null}function ii(e){if(!e)return null;const n=e.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;const a=e.scrollTop||0,i=e.querySelectorAll(ni),o=[];for(let r=0;r<i.length;r++){const l=i[r],c=l.getBoundingClientRect();!c||c.width<2||c.height<2||o.push({x0:c.left-n.left,x1:c.right-n.left,y0:c.top-n.top+a,y1:c.bottom-n.top+a,interactive:ai.test(l.tagName)})}const s={paneW:n.width,paneH:n.height,scrollHeight:e.scrollHeight||0,boxes:o};return t.obstacleCache.set(e,s),s}function Rt(e){if(!e)return null;const n=t.obstacleCache.get(e),a=e.scrollHeight||0;return n&&n.scrollHeight===a&&n.paneW>0&&n.paneH>0?n:ii(e)}function Te(e,n=1){const a=t.walker,i=t.dodgeEl;if(!a||!i)return;const o=a.classList.contains("is-dodging-crouch");a.classList.toggle("is-dodging-crouch",e),e?(a.classList.remove("is-dodging-edge","dodge-left","dodge-right"),i.style.setProperty("--dodge-sx","1.04"),i.style.setProperty("--dodge-sy","0.80"),a.style.setProperty("--dodge-rot",`${n*2.6}deg`),o||(J(n<0?"right":"left"),j({gazeX:-n*1.1,gazeY:-1.6,headRot:n*3,headTy:5.5,holdMs:0}))):(i.style.setProperty("--dodge-sx","1"),i.style.setProperty("--dodge-sy","1"),a.style.setProperty("--dodge-rot","0deg"),o&&!t.walking&&!t.isPeeking&&(J(n<0?"left":"right"),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:650})))}function Qn(e=1){const n=t.walker;n&&(Te(!1,e),t.dodgeMode="edge",t.dodgeSide=e,n.classList.remove("lean-left","lean-right","dodge-left","dodge-right"),n.classList.add("is-dodging-edge",e<0?"dodge-left":"dodge-right"),J(e>0?"left":"right"),j({gazeX:-e*2.2,gazeY:-.45,headRot:-e*4.8,headTy:0,holdMs:0}))}function dt(){var e;(e=t.walker)==null||e.classList.remove("is-dodging-edge","dodge-left","dodge-right")}function Tt(e,n,{allowMidPause:a=!0}={}){if(!t.mounted||!t.walker)return;Te(!1,n),dt(),t.dodgeMode="edge",t.dodgeSide=n;const i=Yt(e,n);if(Math.abs(i-t.x)<.015||te()){pe(),we(),t.dodgeGoal=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.x=i,t.targetX=i,Q(),Qn(n);return}pe(),we(),t.dodgeGoal="edge",t.targetTab=e,t.targetX=i,t.dir=i>=t.x?1:-1,t.isTravel=!1;const s=H(Ve*.8,Ve*1.04);t.visibleSpeed=s,$e(s),a&&Zn(t.x,i),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function mn(e){if(!t.mounted||!t.walker)return;const n=Ze(xe[e]),a=n?Rt(n):null,{minX:i,maxX:o}=Ke(e);let s=qe(e);if(a&&a.boxes.length>0){const c=ut(n,a,s,e);if(c.hitInteractive||c.maxOverlap>0){let f=null;for(let h=0;h<5;h++){const p=an(t.spotRatioByTab[e]??.5,.22),g=i+p*(o-i),v=ut(n,a,g,e);if(!v.hitInteractive&&v.maxOverlap===0){t.spotRatioByTab[e]=p,f=g;break}}if(f===null)return;s=f}}if(dt(),Te(!1),t.dodgeMode="none",t.manualEdgeLock=!1,Math.abs(s-t.x)<.015||te()){pe(),t.dodgeGoal=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.x=s,t.targetX=s,Q(),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:500});return}pe(),we(),t.dodgeGoal="reenter",t.targetTab=e,t.targetX=s,t.dir=s>=t.x?1:-1,t.isTravel=!1;const l=H(Ve*.8,Ve*1.04);t.visibleSpeed=l,$e(l),Zn(t.x,s),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function oi(){if(!t.mounted||!t.walker)return;t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.x=t.walkPauseX,t.walking=!1,t.isWalkPaused=!0,t.walkPauseDone=!0,t.lastTs=0,Q();const e=Math.random();let n;e<.55?(ze(),J("both"),t.walker.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>{var a;return(a=t.walker)==null?void 0:a.classList.remove("is-happy")},720),j({gazeX:0,gazeY:-.9,headRot:H(-3,3),headTy:0,holdMs:650}),n=Math.round(H(540,860))):e<.8?(Ye(!0),J(t.dir>0?"right":"left"),j({gazeX:t.dir*1.6,gazeY:-1.1,headRot:t.dir*3.2,headTy:0,holdMs:750}),setTimeout(()=>{t.isWalkPaused&&t.mounted&&ze()},280),n=Math.round(H(760,1080))):(J("both"),j({gazeX:-t.dir*1.8,gazeY:-.4,headRot:-t.dir*2.5,headTy:0,holdMs:650}),n=Math.round(H(620,960))),clearTimeout(t.walkPauseTimer),t.walkPauseTimer=setTimeout(()=>{t.walkPauseTimer=null,!(!t.mounted||!t.isWalkPaused)&&(t.isWalkPaused=!1,t.walking=!0,t.lastTs=performance.now(),Q(),fe())},n)}function ut(e,n,a,i,o=0){const s=t.stageW||n.paneW||390,r=t.walkerW||88,l=a-i;if(l<-.5||l>1.35)return{inView:!1,hitInteractive:!1,maxOverlap:0,bodyH:r*.86,nearestSide:1};const c=l*s,f=c+r*.1-8-o,h=c+r*.9+8+o,p=Math.max(42,r*.86),g=e.scrollTop||0,v=n.paneH-p-14-o+g,b=n.paneH+6+g;let y=!1,T=0;const k=n.boxes;for(let P=0;P<k.length;P++){const C=k[P];if(C.x1<=f||C.x0>=h||C.y1<=v||C.y0>=b)continue;const O=Math.min(C.y1,b)-Math.max(C.y0,v);O>T&&(T=O),C.interactive&&(y=!0)}const R=c+r*.5<s*.5?-1:1;return{inView:!0,hitInteractive:y,maxOverlap:T,bodyH:p,nearestSide:R}}function Dt({allowReenter:e=!0,immediateReenter:n=!1}={}){if(!t.mounted||!t.walker||!t.dodgeEl)return;const a=d.activeTab;if(a!=="history"&&a!=="settings"){clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.manualEdgeLock=!1,t.dodgeGoal=null,t.dodgeMode!=="none"&&(t.dodgeMode="none",dt(),Te(!1));return}const i=xe.indexOf(a),o=Ze(a);if(!o||t.isOffscreen&&t.dodgeMode==="none"||t.isPeeking||t.dodgeGoal==="edge"&&(t.walking||t.isWalkPaused)||t.manualEdgeLock&&t.dodgeMode==="edge")return;const s=Rt(o);if(!s||s.boxes.length===0){e&&!t.isUserScrolling&&t.dodgeMode!=="none"&&(t.dodgeMode==="crouch"?(t.dodgeMode="none",Te(!1)):mn(i));return}const r=t.dodgeMode==="edge"?qe(i):t.x,l=ut(o,s,r,i);if(!l.inView){t.dodgeMode!=="none"&&(t.dodgeMode="none",dt(),Te(!1));return}if(l.hitInteractive||l.maxOverlap>0){if(clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.dodgeMode==="edge")return;if(l.hitInteractive||l.maxOverlap>=l.bodyH*.55){Tt(i,l.nearestSide,{allowMidPause:!0});return}if(t.dodgeMode==="crouch")return;Math.random()<.28?(t.walking&&!t.isTravel&&(pe(),t.walking=!1,t.dir=0,Q()),t.dodgeMode="crouch",t.dodgeSide=l.nearestSide,Te(!0,l.nearestSide)):Tt(i,l.nearestSide,{allowMidPause:!0});return}if(e&&!t.isUserScrolling&&t.dodgeMode!=="none"){if(n||te()){clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.dodgeMode==="crouch"?(t.dodgeMode="none",Te(!1,l.nearestSide)):mn(i);return}if(!t.dodgeReenterTimer){const c=Math.round(H(320,520));t.dodgeReenterTimer=setTimeout(()=>{t.dodgeReenterTimer=null,!(!t.mounted||t.isUserScrolling||t.manualEdgeLock)&&Dt({allowReenter:!0,immediateReenter:!0})},c)}}}function Re({fromScroll:e=!1}={}){t.mounted&&(e&&(t.manualEdgeLock=!1,t.isUserScrolling=!0,clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,clearTimeout(t.scrollIdleTimer),t.scrollIdleTimer=setTimeout(()=>{t.scrollIdleTimer=null,t.isUserScrolling=!1,Re({fromScroll:!1})},300)),!t.scrollCheckRafId&&(t.scrollCheckRafId=requestAnimationFrame(()=>{t.scrollCheckRafId=null,Dt({allowReenter:!t.isUserScrolling})})))}function gn(e=null){if(t.mounted){if(e){const n=Ze(e);n&&t.obstacleCache.delete(n)}else t.obstacleCache=new WeakMap;(!e||e===d.activeTab)&&Re({fromScroll:!1})}}function si(){for(const e of t.scrollCleanupFns)try{e()}catch{}t.scrollCleanupFns=[];for(const e of["history","settings"]){const n=Ze(e);if(!n)continue;const a=()=>{d.activeTab===e&&Re({fromScroll:!0})};n.addEventListener("scroll",a,{passive:!0}),t.scrollCleanupFns.push(()=>n.removeEventListener("scroll",a))}}function jt(){var n;if(!t.mounted)return;const e=((n=m.shellEl)==null?void 0:n.clientWidth)||u.stageW||390;if(e>0&&(t.stageW=e),u.chamberW>0&&u.chamberH>0&&t.layerEl){const a=Math.min(u.chamberW*.225,u.chamberH*.192);a>24&&(t.layerEl.style.setProperty("--oneto-world-size",`${a.toFixed(2)}px`),t.walkerW=a)}else if(t.walker){const a=t.walker.clientWidth;a>0&&(t.walkerW=a)}if(!t.walking&&!t.startTimer&&!t.isPeeking&&!t.isWalkPaused){const a=t.dodgeMode==="edge"?Yt(t.targetTab,t.dodgeSide):qe(t.targetTab);t.x=a,t.targetX=a}else t.dodgeGoal==="edge"?t.targetX=Yt(t.targetTab,t.dodgeSide):t.targetX=qe(t.targetTab);t.obstacleCache=new WeakMap,Q(),Re({fromScroll:!1})}function ri(){pe(),we(),t.scrollCheckRafId&&(cancelAnimationFrame(t.scrollCheckRafId),t.scrollCheckRafId=null),clearTimeout(t.scrollIdleTimer),clearTimeout(t.dodgeReenterTimer),t.scrollIdleTimer=null,t.dodgeReenterTimer=null;for(const e of t.scrollCleanupFns)try{e()}catch{}t.scrollCleanupFns=[],t.obstacleCache=new WeakMap,t.dodgeMode="none",t.dodgeSide=1,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,t.chronoButtonActive=!1,t.pendingAction=null,clearTimeout(t.happyTimer),clearTimeout(t.lookTimer),clearTimeout(t.blinkTimer),clearTimeout(t.blinkOffTimer),clearTimeout(t.spontaneousTimer),clearTimeout(t.gazeResetTimer),t.happyTimer=null,t.lookTimer=null,t.blinkTimer=null,t.blinkOffTimer=null,t.spontaneousTimer=null,t.gazeResetTimer=null,t.mounted=!1,t.layerEl=null,t.walker=null,t.dodgeEl=null,t.leanEl=null,t.spriteBtn=null,t.headPivot=null,t.pupils=[],t.earLeft=null,t.earRight=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.lastTs=0,t.isOffscreen=!1,t.visibleWalkActive=!1,t.visibleWalkDir=0}function li(){if(!t.mounted||!t.walker)return;if(t.isPeeking){J("both"),B("happy"),Jn({boosted:!0});return}const e=d.activeTab==="history"||d.activeTab==="settings";if(e&&t.dodgeMode==="edge"){const o=xe.indexOf(d.activeTab),s=t.walker,r=t.dodgeSide>0?-1:1;t.manualEdgeLock=!0,t.lastTapKind="edge-swap",s.classList.add("is-happy"),J("both"),Ye(!0),B("tap"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),1100),Tt(o,r,{allowMidPause:!0});return}if(e){const o=xe.indexOf(d.activeTab),s=Ze(d.activeTab),r=s?Rt(s):null,l=r?ut(s,r,t.x,o,24):null;if(t.dodgeMode==="crouch"||!!(l&&(l.hitInteractive||l.maxOverlap>0))){const f=t.walker,h=l?l.nearestSide:t.dodgeSide||1;t.manualEdgeLock=!0,t.lastTapKind="tap-to-edge",f.classList.add("is-happy"),J("both"),B("tap"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>f.classList.remove("is-happy"),1050),Tt(o,h,{allowMidPause:!0});return}}if(t.isWalkPaused){const o=t.walker;clearTimeout(t.walkPauseTimer),t.walkPauseTimer=null,t.isWalkPaused=!1,o.classList.add("is-happy"),t.lastTapKind="walk-hop",ze(),J("both"),B("happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),950),t.walking=!0,t.lastTs=performance.now(),Q(),fe();return}if(t.walking){const o=t.walker;o.classList.add("is-happy"),t.lastTapKind="walk-hop",ze(),J("both"),B("happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),950);return}const n=["ears","hop","shy-tilt","look-around"];let a=n[Math.floor(Math.random()*n.length)];if(a===t.lastTapKind&&(a=n[(n.indexOf(a)+1)%n.length]),t.lastTapKind=a,a==="ears"){const o=(Math.random()<.5?-1:1)*H(1.8,3.2);J("both"),j({gazeX:H(-.9,.9),gazeY:-.9,headRot:o,holdMs:950}),B("tap")}else if(a==="hop"){const o=t.walker;o.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),1050),ze(),J("both"),j({gazeX:0,gazeY:-.7,headRot:H(-2.4,2.4),holdMs:1e3}),B("happy")}else if(a==="shy-tilt"){const o=Math.random()<.5?-1:1;Ye(!0),J(o<0?"left":"right"),j({gazeX:o*1.1,gazeY:-.4,headRot:o*4,holdMs:1200}),B("tap")}else{const o=Math.random()<.5?-1:1;J(o<0?"left":"right"),j({gazeX:o*2.1,gazeY:-.2,headRot:o*2.2,holdMs:0}),clearTimeout(t.lookTimer),t.lookTimer=setTimeout(()=>{t.lookTimer=null,!(!t.mounted||t.walking)&&j({gazeX:-o*1.8,gazeY:-.3,headRot:-o*1.8,holdMs:650})},360),B("tap")}!t.walking&&!t.startTimer&&!t.isTravel&&!m.isGliding&&t.dodgeMode==="none"&&Math.random()<.24&&(clearTimeout(t.tapStrollTimer),t.tapStrollTimer=setTimeout(()=>{t.tapStrollTimer=null,!(!t.mounted||t.walking||t.isTravel||t.isPeeking||t.dodgeMode!=="none")&&ta()},Math.round(H(240,440)))),Le()}function ci(e=0){var i;const n=document.getElementById("oneto-world-layer"),a=document.getElementById("oneto-walker");if(!(!n||!a)){if(t.mounted=!0,t.layerEl=n,t.walker=a,t.dodgeEl=document.getElementById("oneto-dodge"),t.leanEl=document.getElementById("oneto-lean"),t.spriteBtn=document.getElementById("oneto-sprite-btn"),t.headPivot=a.querySelector(".oneto-head-pivot")||null,t.pupils=Array.from(a.querySelectorAll(".oneto-pupils")),t.earLeft=a.querySelector(".oneto-ear-left")||null,t.earRight=a.querySelector(".oneto-ear-right")||null,t.targetTab=e,t.spotRatioByTab=[H(.28,.88),H(.18,.88),H(.18,.88)],t.walking=!1,t.isTravel=!1,t.isOffscreen=!1,t.isPeeking=!1,t.peekX=null,t.peekDone=!1,t.visibleWalkActive=!1,t.visibleWalkDir=0,t.dodgeMode="none",t.dodgeSide=1,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,$t(),t.chronoButtonActive=!1,t.pendingAction=null,t.obstacleCache=new WeakMap,(i=t.spriteBtn)==null||i.addEventListener("click",li),si(),typeof ResizeObserver=="function"&&m.shellEl){const o=new ResizeObserver(jt);o.observe(m.shellEl),m.cleanupListeners.push(()=>o.disconnect())}requestAnimationFrame(()=>{if(!t.mounted)return;jt();const o=qe(e);t.x=o,t.targetX=o,Q(),mi(),Re({fromScroll:!1})})}}function di(){if(!t.mounted||!t.walker)return;t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.x=t.peekX,t.walking=!1,t.isPeeking=!0,t.peekDone=!0,t.lastTs=0,Q();const e=t.dir||1,n=t.walker;n.classList.remove("lean-left","lean-right","is-traveling","is-walking"),n.classList.add("is-peeking",e>0?"lean-right":"lean-left"),j({gazeX:e*2.4,gazeY:-.55,headRot:e*6.4,holdMs:0}),J(e>0?"right":"left"),clearTimeout(t.peekBlinkTimer),t.peekBlinkTimer=setTimeout(()=>{t.peekBlinkTimer=null,t.isPeeking&&Ye(Math.random()<.35)},Math.round(H(260,480))),clearTimeout(t.peekTimer),t.peekTimer=setTimeout(()=>{t.peekTimer=null,t.isPeeking&&Jn()},Math.round(H(780,1420)))}function Jn({boosted:e=!1}={}){var a;if(!t.mounted||!t.isPeeking)return;clearTimeout(t.peekTimer),clearTimeout(t.peekBlinkTimer),t.peekTimer=null,t.peekBlinkTimer=null,t.isPeeking=!1,(a=t.walker)==null||a.classList.remove("is-peeking","lean-left","lean-right");const n=e?1.24:1.12;t.visibleSpeed=Math.min(.32,t.visibleSpeed*n),$e(t.visibleSpeed),t.walker&&Math.round(m.tabPos)===t.targetTab&&t.walker.classList.add("is-happy"),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function Mt(e){if(!t.walking||!t.mounted)return;if(!t.lastTs){t.lastTs=e;return}const n=Math.min(15,Math.max(0,(e-t.lastTs)/1e3));if(t.lastTs=e,n<=0)return;const a=t.targetX-t.x,i=Math.abs(a);if(i<.002){vn();return}const s=(t.isTravel&&t.isOffscreen?t.offscreenSpeed:t.visibleSpeed)*n,r=Math.sign(a);if(t.peekX!==null&&!t.peekDone&&Math.round(m.tabPos)===t.targetTab){const l=(t.peekX-t.x)*r;if(l>=-.02&&s>=Math.max(0,l)){di();return}}if(t.walkPauseX!==null&&!t.walkPauseDone&&!t.isOffscreen&&!t.pendingAction){const l=(t.walkPauseX-t.x)*r;if(l>=-.02&&s>=Math.max(0,l)){oi();return}}s>=i?vn():t.x+=r*s}function Q(){if(!t.mounted||!t.walker)return;const e=t.x-m.tabPos,n=t.walkerW/Math.max(1,t.stageW),a=e>-(n+.04)&&e<1.04;if(a!==!t.isOffscreen&&(t.isOffscreen=!a,t.walker.classList.toggle("is-offscreen",!a)),a){const o=e*t.stageW;t.walker.style.transform=`translate3d(${o.toFixed(1)}px, 0, 0)`}const i=t.walking&&a;if(i!==t.visibleWalkActive||i&&t.visibleWalkDir!==t.dir)if(t.visibleWalkActive=i,t.visibleWalkDir=i?t.dir:0,t.walker.classList.toggle("is-walking",i),i){const o=t.dir<0?"lean-left":"lean-right";t.walker.classList.remove("lean-left","lean-right","is-peeking"),t.walker.classList.add(o),t.walker.classList.toggle("is-traveling",t.isTravel),j({gazeX:t.dir<0?-1.9:1.9,gazeY:t.isTravel?-.35:.2,headRot:t.dir<0?-2:2,holdMs:0});const s=t.peekX!==null&&!t.peekDone;t.isTravel&&!s&&Math.round(m.tabPos)===t.targetTab&&t.walker.classList.add("is-happy")}else t.isPeeking||t.walker.classList.remove("lean-left","lean-right","is-traveling"),!a&&t.walking&&t.walker.classList.remove("is-happy")}function fe(){if(!t.mounted||!t.walking)return;const e=t.walkerW/Math.max(1,t.stageW),n=t.x-m.tabPos;if(n>-(e+.04)&&n<1.04){if(clearTimeout(t.wakeTimer),t.wakeTimer=null,t.walkRafId)return;const i=o=>{t.walkRafId=null,!(!t.mounted||!t.walking)&&(Mt(o),Q(),t.walking&&fe())};t.walkRafId=requestAnimationFrame(i)}else{if(t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.wakeTimer)return;const i=t.isTravel?t.offscreenSpeed:t.visibleSpeed;let o=Math.abs(t.targetX-t.x);if(t.dir>0){const r=m.tabPos-e-.03;t.x<r&&(o=Math.min(o,r-t.x))}else if(t.dir<0){const r=m.tabPos+1.03;t.x>r&&(o=Math.min(o,t.x-r))}const s=Math.max(24,Math.min(12e3,Math.round(o/Math.max(.05,i)*1e3)));t.wakeTimer=setTimeout(()=>{t.wakeTimer=null,!(!t.mounted||!t.walking)&&(Mt(performance.now()),Q(),t.walking&&fe())},s)}}function ui(){!t.leanEl||te()||Ce(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -7px, 0) scaleY(1.045)",offset:.26},{transform:"translate3d(0, 0, 0) scaleY(0.955)",offset:.5},{transform:"translate3d(0, -3.5px, 0) scaleY(1.025)",offset:.74},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function ze(){!t.leanEl||te()||Ce(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -5.5px, 0) scaleY(1.04)",offset:.38},{transform:"translate3d(0, 0, 0) scaleY(0.965)",offset:.72},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Nt(e=-1){if(!t.mounted||!t.walker)return;const n=t.walker;n.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>n.classList.remove("is-happy"),850),J("both"),j({gazeX:e*2.1,gazeY:1.4,headRot:e*4.6,holdMs:420}),t.leanEl&&!te()&&Ce(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"},{transform:`translate3d(${e*1.5}px, -4px, 0) scaleY(1.03) rotate(${e*2}deg)`,offset:.24},{transform:`translate3d(${e*4.5}px, 4px, 0) scaleY(0.91) rotate(${e*6.5}deg)`,offset:.56},{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function yn(e,n=.51){const a=!!e;if(t.chronoButtonX=n,t.chronoButtonActive===a||(t.chronoButtonActive=a,!a||!t.mounted||d.activeTab!=="today"||t.walking||t.isTravel||t.isPeeking||t.pendingAction))return;const{minX:i,maxX:o}=Ke(0);if(t.x<i-.01){const s=Math.min(o,i+H(.01,Math.max(.02,o-i)));if(t.spotRatioByTab[0]=(s-i)/Math.max(.01,o-i),te()){t.x=s,t.targetX=s,Q();return}pe(),t.targetTab=0,t.targetX=s,t.dir=1,t.isTravel=!1,t.visibleSpeed=.34,$e(.34),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}}function fi(e){const n=()=>{typeof e=="function"&&e()};if(t.pendingAction){const p=t.pendingAction;t.pendingAction=null,pe(),t.walking=!1,t.dir=0,Q(),Nt(-1),typeof p.onPress=="function"&&p.onPress();return}const a=t.mounted&&!t.isOffscreen&&d.activeTab==="today"&&Math.floor(Math.max(0,Math.min(2.99,t.x)))===0;if(!a||te()){a&&Nt(-1),n();return}const i=t.chronoButtonX||.51,{minX:o,maxX:s,wf:r}=Ke(0),l=Math.max(.42,Math.min(s,i-r*.14)),c=Math.max(o,Math.min(s,i+.18)),f=Math.abs(l-t.x),h=()=>{const p=t.x>=i-r*.35?-1:1;Nt(p),n(),Math.abs(c-t.x)>.04&&(clearTimeout(t.tapStrollTimer),t.tapStrollTimer=setTimeout(()=>{t.tapStrollTimer=null,!(!t.mounted||t.walking||t.pendingAction||d.activeTab!=="today")&&(t.targetTab=0,t.targetX=c,t.dir=c>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=.28,$e(.28),t.walking=!0,t.lastTs=performance.now(),Q(),fe())},340))};if(f<.04){h();return}pe(),we(),t.pendingAction={type:"chrono-press",onPress:h},t.targetTab=0,t.targetX=l,t.dir=l>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=.68,$e(.68),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function pi(){if(!t.mounted||!t.walker)return;const e=t.walker;e.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>{e.classList.remove("is-happy")},Math.round(H(1450,2100)));const n=["double-hop","soft-hop","warm-greet"];let a=n[Math.floor(Math.random()*n.length)];if(a===t.lastArrivalKind&&(a=n[(n.indexOf(a)+1)%n.length]),t.lastArrivalKind=a,!te()){const i=(Math.random()<.5?-1:1)*H(1.8,3.2);a==="double-hop"?(ui(),J("both"),j({gazeX:0,gazeY:-.75,headRot:i,holdMs:1550})):a==="soft-hop"?(ze(),J(Math.random()<.5?"left":"right"),j({gazeX:H(-.8,.8),gazeY:-.85,headRot:i*1.15,holdMs:1450})):(J("both"),Ye(!0),j({gazeX:0,gazeY:-.6,headRot:i,holdMs:1650}))}a!=="warm-greet"&&Ct("happy")}function vn(){const e=t.isTravel,n=!t.isOffscreen,a=t.pendingAction,i=t.dodgeGoal;if(t.pendingAction=null,t.dodgeGoal=null,pe(),we(),t.x=t.targetX,t.walking=!1,t.isTravel=!1,t.dir=0,t.lastTs=0,Q(),a&&typeof a.onPress=="function"){a.onPress(),Le();return}if(i==="edge"){Qn(t.dodgeSide),Le(),!t.manualEdgeLock&&!t.isUserScrolling&&(clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=setTimeout(()=>{t.dodgeReenterTimer=null,t.mounted&&!t.manualEdgeLock&&!t.isUserScrolling&&Re({fromScroll:!1})},650));return}Dt({allowReenter:!0}),e&&n&&t.dodgeMode==="none"?pi():t.walker&&t.dodgeMode==="none"&&(t.walker.classList.remove("is-happy"),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:0})),Le()}function hi(e){if(!t.mounted)return;const n=Math.max(0,Math.min(2,e)),a=t.targetTab;if(t.pendingAction){const L=t.pendingAction;t.pendingAction=null,typeof L.onPress=="function"&&L.onPress()}clearTimeout(t.dodgeReenterTimer),clearTimeout(t.scrollIdleTimer),t.dodgeReenterTimer=null,t.scrollIdleTimer=null,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,$t(),t.dodgeMode!=="none"&&(t.dodgeMode="none",dt(),Te(!1));const i=performance.now();t.walking&&Mt(i);const o=Math.floor(Math.max(0,Math.min(2.99,t.x)));(n!==a||o!==n)&&(t.spotRatioByTab[n]=an(t.spotRatioByTab[n],.26));const r=qe(n);t.targetTab=n;const l=Math.abs(r-t.x);if(l<.015){we(),t.x=r,t.targetX=r,Q(),Re({fromScroll:!1});return}if(te()){pe(),we(),t.walking=!1,t.isTravel=!1,t.x=r,t.targetX=r,Q(),Re({fromScroll:!1});return}const c=t.walking&&t.isTravel||t.isPeeking,f=o===n;we(),t.targetX=r,t.dir=r>=t.x?1:-1,t.isTravel=c||!f||l>.45;const h=["eager","eager","casual","casual","dreamy"];let p=h[Math.floor(Math.random()*h.length)];p===t.lastMood&&(p=p==="eager"?"casual":p==="dreamy"?"eager":"dreamy"),t.lastMood=p;let g,v;p==="eager"?(g=Math.round(H(120,440)),v=H(.255,.295)):p==="casual"?(g=Math.round(H(1150,2650)),v=H(.215,.25)):(g=Math.round(H(3e3,4800)),v=H(.185,.222)),t.visibleSpeed=v,$e(v);const{wf:b}=Ke(n);let y=0;t.dir>0?y=Math.max(0,n-b-t.x):y=Math.max(0,t.x-(n+1));const T=H(1.02,1.28),k=y>1.3?y/H(4.1,5.1):0;if(t.offscreenSpeed=Math.max(Un*.9,Math.min(.39,Math.max(v*T,k))),!f){const L=t.lastTripPeeked?.26:.46;if(Math.random()<L){const R=t.dir>0?n-b*H(.48,.6):n+1-b*H(.38,.5),P=(R-t.x)*t.dir>.08,C=(r-R)*t.dir>b*.42;P&&C?(t.peekX=R,t.peekDone=!1,t.lastTripPeeked=!0):t.lastTripPeeked=!1}else t.lastTripPeeked=!1}if(clearTimeout(t.wakeTimer),t.wakeTimer=null,c){t.walking=!0,t.lastTs=i,Q(),fe();return}pe(),t.walking=!1,Q(),t.startTimer=setTimeout(()=>{t.startTimer=null,t.mounted&&(t.walking=!0,t.lastTs=performance.now(),Q(),fe())},g)}function j({gazeX:e=0,gazeY:n=0,headRot:a=0,headTy:i=0,holdMs:o=0}={}){if(!(!t.mounted||te())){t.headPivot&&(t.headPivot.style.transform=`rotate(${a.toFixed(2)}deg) translateY(${i.toFixed(2)}px)`);for(const s of t.pupils)s.style.transform=`translate(${e.toFixed(2)}px, ${n.toFixed(2)}px)`;clearTimeout(t.gazeResetTimer),o>0&&(t.gazeResetTimer=setTimeout(()=>{if(!(!t.mounted||t.walking||t.isPeeking||t.dodgeMode!=="none")){t.headPivot&&(t.headPivot.style.transform="rotate(0deg) translateY(0px)");for(const s of t.pupils)s.style.transform="translate(0px, 0px)"}},o))}}function Ye(e=!1){const n=t.walker;!n||t.isOffscreen||te()||(n.classList.add("is-blinking"),clearTimeout(t.blinkOffTimer),t.blinkOffTimer=setTimeout(()=>{n.classList.remove("is-blinking"),e&&(t.blinkOffTimer=setTimeout(()=>{n.classList.add("is-blinking"),t.blinkOffTimer=setTimeout(()=>{n.classList.remove("is-blinking")},95)},140))},105))}function J(e="both"){if(!t.mounted||t.isOffscreen||te())return;const n={duration:460,easing:"cubic-bezier(0.4, 0, 0.2, 1)"};(e==="left"||e==="both")&&t.earLeft&&Ce(t.earLeft,[{transform:"rotate(0deg)"},{transform:"rotate(-8.5deg)",offset:.36},{transform:"rotate(2.2deg)",offset:.72},{transform:"rotate(0deg)"}],n),(e==="right"||e==="both")&&t.earRight&&Ce(t.earRight,[{transform:"rotate(0deg)"},{transform:"rotate(8.5deg)",offset:.36},{transform:"rotate(-2.2deg)",offset:.72},{transform:"rotate(0deg)"}],n)}function mi(){te()||(ea(),Le())}function ea(){if(clearTimeout(t.blinkTimer),!t.mounted||te())return;const e=H(2400,7200);t.blinkTimer=setTimeout(()=>{t.mounted&&(!t.isOffscreen&&!t.isPeeking&&Ye(Math.random()<.17),ea())},e)}function Le(){if(clearTimeout(t.spontaneousTimer),!t.mounted||te())return;const e=Math.random()<.32?H(2500,4200):H(4800,9200);t.spontaneousTimer=setTimeout(()=>{if(!t.mounted)return;if(t.walking||t.isPeeking||t.isWalkPaused||t.startTimer||t.isOffscreen||m.isGliding||t.dodgeMode!=="none"){Le();return}const n=t.walker;if(!n)return;const i=d.activeTab==="today"&&Math.floor(t.x)===0?["still","still","ear-l","ear-r","ears-both","glance-sem","glance-up","look-around","head-tilt","posture","stroll","stroll"]:["still","still","still","ear-l","ear-r","glance-up","look-around","head-tilt","posture","stroll"];let o=i[Math.floor(Math.random()*i.length)];if(o===t.lastSpontaneousKind&&o!=="still"&&(o="still"),t.lastSpontaneousKind=o,o==="ear-l")J("left");else if(o==="ear-r")J("right");else if(o==="ears-both")J("both");else if(o==="glance-sem")j({gazeX:-1.9,gazeY:-.5,headRot:-1.9,holdMs:Math.round(H(1400,2200))});else if(o==="glance-up"){const s=H(-1.4,1.4);j({gazeX:s,gazeY:-1.35,headRot:s*.9,holdMs:Math.round(H(1500,2300))})}else if(o==="look-around"){const s=Math.random()<.5?-1:1;j({gazeX:s*2,gazeY:-.2,headRot:s*1.9,holdMs:0}),clearTimeout(t.lookTimer),t.lookTimer=setTimeout(()=>{t.lookTimer=null,!(!t.mounted||t.walking||t.isPeeking||t.dodgeMode!=="none")&&j({gazeX:-s*1.8,gazeY:-.3,headRot:-s*1.6,holdMs:950})},Math.round(H(520,820)))}else if(o==="head-tilt"){const s=Math.random()<.5?-1:1;j({gazeX:s*.8,gazeY:.2,headRot:s*H(2.4,3.8),holdMs:Math.round(H(1800,2600))})}else o==="posture"?(n.classList.add("posture-shift"),setTimeout(()=>n.classList.remove("posture-shift"),Math.round(H(1800,2600)))):o==="stroll"&&ta();Le()},e)}function ta(){if(!t.mounted||t.isTravel||t.isPeeking||t.dodgeMode!=="none")return;const e=Math.max(0,xe.indexOf(d.activeTab));if(Math.floor(Math.max(0,Math.min(2.99,t.x)))!==e)return;const{minX:a,maxX:i}=Ke(e),o=Ze(d.activeTab),s=o?Rt(o):null;let r=null;for(let c=0;c<5;c++){const f=an(t.spotRatioByTab[e]??.5,.24),h=a+f*(i-a);if(!s||s.boxes.length===0){r=f;break}const p=ut(o,s,h,e);if(!p.hitInteractive&&p.maxOverlap===0){r=f;break}}if(r===null)return;t.spotRatioByTab[e]=r;const l=qe(e);if(!(Math.abs(l-t.x)<.025)){if(te()){t.x=l,t.targetX=l,Q(),Dt({allowReenter:!0});return}pe(),we(),t.targetTab=e,t.targetX=l,t.dir=l>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=H(Ve*.82,Ve*1.18),$e(t.visibleSpeed),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}}const Z={mountHabitat:null,updateHabitat:null,teardownHabitat:null,flushHabitatNote:null,renderHistory:null,syncHistorySelectedDay:null,renderSettings:null};function gi(e){Object.assign(Z,e)}function Fe(e){var a;const n=!!e;m.isGliding!==n&&(m.isGliding=n,(a=m.shellEl)==null||a.classList.toggle("is-gliding",n))}function nt(){m.tabRafId&&(cancelAnimationFrame(m.tabRafId),m.tabRafId=null),m.tabLastTs=0}function at(){m.scrubRafId&&(cancelAnimationFrame(m.scrubRafId),m.scrubRafId=null)}function qt(){m.scrubRafId||(m.scrubRafId=requestAnimationFrame(()=>{m.scrubRafId=null,Oe()}))}function on(){m.idleWarmId!==null&&(m.idleWarmIsRic&&typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(m.idleWarmId):clearTimeout(m.idleWarmId),m.idleWarmId=null,m.idleWarmIsRic=!1)}function ft(){if(!m.mounted||m.scrubActive||!m.dirty.history&&!m.dirty.settings)return;on();const e=()=>{if(m.idleWarmId=null,m.idleWarmIsRic=!1,!(!m.mounted||m.scrubActive||m.tabRafId)){if(m.dirty.history){he("history"),m.dirty.settings&&ft();return}m.dirty.settings&&he("settings")}};typeof window.requestIdleCallback=="function"?(m.idleWarmIsRic=!0,m.idleWarmId=window.requestIdleCallback(e,{timeout:1100})):(m.idleWarmIsRic=!1,m.idleWarmId=setTimeout(e,220))}function na(){var e;nt(),at(),on(),Fe(!1),ri(),(e=Z.teardownHabitat)==null||e.call(Z);for(const n of m.cleanupListeners)try{n()}catch{}m.cleanupListeners=[],m.mounted=!1,m.shellEl=null,m.trackEl=null,m.wallConcreteEl=null,m.floorTrackEl=null,m.tilesEl=null,m.activeBarEl=null,m.tileBtns=[],m.panes={today:null,history:null,settings:null},m.paneList=[],m.dirty={history:!0,settings:!0},m.tileW=120,m.lastActiveBtnIdx=-1,m.isGliding=!1,m.scrubActive=!1,m.suppressTileClick=!1}function Oe(){if(!m.mounted)return;const e=m.tabPos;m.trackEl&&(m.trackEl.style.transform=`translate3d(${(-e*33.333333).toFixed(4)}%, 0, 0)`),m.wallConcreteEl&&(m.wallConcreteEl.style.transform=`translate3d(${(-e*24).toFixed(3)}%, 0, 0)`),m.floorTrackEl&&(m.floorTrackEl.style.transform=`rotateX(60deg) translate3d(${(-e*20).toFixed(4)}%, 0, 0)`),m.activeBarEl&&(m.activeBarEl.style.transform=`translate3d(${(e*100).toFixed(2)}%, 0, 0)`);const n=m.paneList;for(let i=0;i<n.length;i++){const o=n[i];if(!o)continue;const s=Math.abs(i-e)<.999?"visible":"hidden";o.style.visibility!==s&&(o.style.visibility=s)}t.mounted&&(t.walking&&Mt(performance.now()),Q(),t.walking&&!t.isOffscreen&&!t.walkRafId&&fe());const a=Math.max(0,Math.min(2,Math.round(e)));if(a!==m.lastActiveBtnIdx){m.lastActiveBtnIdx=a;for(let i=0;i<m.tileBtns.length;i++)m.tileBtns[i].classList.toggle("active",i===a)}}function he(e){var n,a,i,o,s;if(m.mounted)if(e==="today"){const r=m.panes.today;if(!r)return;u.mounted?(a=Z.updateHabitat)==null||a.call(Z,{}):(n=Z.mountHabitat)==null||n.call(Z,r)}else e==="history"?m.dirty.history&&m.panes.history?(m.dirty.history=!1,(i=Z.renderHistory)==null||i.call(Z,m.panes.history),gn("history")):m.panes.history&&((o=Z.syncHistorySelectedDay)==null||o.call(Z,m.panes.history)):e==="settings"&&m.dirty.settings&&m.panes.settings&&(m.dirty.settings=!1,(s=Z.renderSettings)==null||s.call(Z,m.panes.settings),gn("settings"))}function Wt(){on(),he("today"),he("history"),he("settings")}function zt(e){return e<0?e*.22:e>2?2+(e-2)*.22:e}function _e(e,{immediate:n=!1,initialVelocity:a=null}={}){var c,f,h;const i=typeof e=="number"?Math.max(0,Math.min(2,e)):Math.max(0,xe.indexOf(e)),o=xe[i],s=d.activeTab;ct(),he(o),Math.abs(i-m.tabPos)>1.05&&he("history"),s==="today"&&o!=="today"&&((c=Z.flushHabitatNote)==null||c.call(Z,{playAudio:!1}),(f=u.splitflap)==null||f.blur()),d.activeTab=o,document.body.classList.toggle("mode-habitat",o==="today"),o==="today"&&u.mounted&&((h=Z.updateHabitat)==null||h.call(Z,{})),hi(i),m.tabTarget=i;const r=a!==null?a:m.tabVel;if(n||te()||!m.tabRafId&&Math.abs(i-m.tabPos)<.002&&Math.abs(r)<.015){nt(),at(),m.tabPos=i,m.tabVel=0,Oe(),Fe(!1);return}if(a!==null&&(m.tabVel=a),Fe(!0),m.tabRafId)return;m.tabLastTs=0;const l=p=>{if(!m.mounted||m.scrubActive){m.tabRafId=null,m.tabLastTs=0;return}const g=m.tabLastTs?Math.min(.032,(p-m.tabLastTs)/1e3):.016;m.tabLastTs=p;const v=m.tabTarget-m.tabPos,b=v*340-m.tabVel*35;if(m.tabVel+=b*g,m.tabPos+=m.tabVel*g,Math.abs(v)<.002&&Math.abs(m.tabVel)<.015){m.tabPos=m.tabTarget,m.tabVel=0,m.tabRafId=null,m.tabLastTs=0,Oe(),Fe(!1);return}Oe(),m.tabRafId=requestAnimationFrame(l)};m.tabRafId=requestAnimationFrame(l)}function yi(){const e=m.tilesEl;if(!e)return;const n=()=>{const M=e.clientWidth;M>0&&(m.tileW=Math.max(60,M/3))};if(n(),typeof ResizeObserver=="function"){const M=new ResizeObserver(n);M.observe(e),m.cleanupListeners.push(()=>M.disconnect())}m.tileBtns.forEach((M,x)=>{M.addEventListener("click",()=>{if(m.suppressTileClick){m.suppressTileClick=!1;return}x===xe.indexOf(d.activeTab)&&Math.abs(m.tabPos-x)<.02||(B("tick"),_e(x))})});let a=!1,i=!1,o=0,s=0,r=0,l=0,c=0,f=0,h=120,p=0;const g=M=>{if(M.touches.length!==1)return;const x=M.touches[0];a=!0,i=!1,o=x.clientX,s=x.clientY,r=x.clientX,l=performance.now(),c=0,f=m.tabPos,h=m.tileW,p=Math.max(0,Math.min(2,Math.round(m.tabPos)))},v=M=>{var D;if(!a||M.touches.length!==1)return;const x=M.touches[0],N=x.clientX-o,A=x.clientY-s;if(!i){if(Math.hypot(N,A)<6)return;if(Math.abs(A)>Math.abs(N)*1.4){a=!1;return}i=!0,m.scrubActive=!0,nt(),Wt(),Fe(!0),ct(),(D=u.splitflap)!=null&&D.isFocused()&&u.splitflap.blur()}M.preventDefault();const _=performance.now(),X=Math.max(1,_-l);c=(x.clientX-r)/X,r=x.clientX,l=_,m.tabPos=zt(f+N/h),qt();const S=Math.max(0,Math.min(2,Math.round(m.tabPos)));S!==p&&(p=S,B("tick"))},b=()=>{if(!a||(a=!1,!i))return;i=!1,m.scrubActive=!1,at(),Oe(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const M=c*1e3/h,x=Math.max(-.55,Math.min(.55,M*.085)),N=Math.max(0,Math.min(2,Math.round(m.tabPos+x)));_e(N,{initialVelocity:Math.max(-10,Math.min(10,M))})};e.addEventListener("touchstart",g,{passive:!0}),e.addEventListener("touchmove",v,{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0});let y=!1,T=!1,k=0,L=0,R=0,P=0,C=0,O=120,G=0;const w=M=>{M.pointerType!=="mouse"||M.button!==0||(y=!0,T=!1,k=M.clientX,L=M.clientX,R=performance.now(),P=0,C=m.tabPos,O=m.tileW,G=Math.max(0,Math.min(2,Math.round(m.tabPos))))},E=M=>{if(!y)return;const x=M.clientX-k;if(!T&&Math.abs(x)<6)return;T||(T=!0,m.scrubActive=!0,nt(),Wt(),Fe(!0),ct());const N=performance.now(),A=Math.max(1,N-R);P=(M.clientX-L)/A,L=M.clientX,R=N,m.tabPos=zt(C+x/O),qt();const _=Math.max(0,Math.min(2,Math.round(m.tabPos)));_!==G&&(G=_,B("tick"))},I=()=>{if(!y||(y=!1,!T))return;T=!1,m.scrubActive=!1,at(),Oe(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const M=P*1e3/O,x=Math.max(-.55,Math.min(.55,M*.085)),N=Math.max(0,Math.min(2,Math.round(m.tabPos+x)));_e(N,{initialVelocity:Math.max(-10,Math.min(10,M))})};e.addEventListener("pointerdown",w),window.addEventListener("pointermove",E),window.addEventListener("pointerup",I),window.addEventListener("pointercancel",I);let q=0,W=!1,$=0,V=null;const ae=M=>{M.preventDefault(),M.stopPropagation();const x=Math.abs(M.deltaX)>=Math.abs(M.deltaY)?M.deltaX:M.deltaY;if(Math.abs(x)<1)return;if(clearTimeout(V),V=setTimeout(()=>{q=0,W=!1,_e(d.activeTab)},140),W){if(performance.now()-$<240)return;W=!1}Wt(),Fe(!0),q+=x;const N=38,A=xe.indexOf(d.activeTab),_=Math.max(-.42,Math.min(.42,q/N*.38));if(nt(),m.tabPos=zt(A+_),qt(),Math.abs(q)>=N){const X=q>0?1:-1,S=Math.max(0,Math.min(2,A+X));q=0,W=!0,$=performance.now(),at(),S!==A&&B("tick"),_e(S)}};e.addEventListener("wheel",ae,{passive:!1}),m.cleanupListeners.push(()=>{clearTimeout(V),e.removeEventListener("touchstart",g),e.removeEventListener("touchmove",v),e.removeEventListener("touchend",b),e.removeEventListener("touchcancel",b),e.removeEventListener("pointerdown",w),e.removeEventListener("wheel",ae),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",I),window.removeEventListener("pointercancel",I)})}function aa(){na();const e=oe.rootEl;if(!e)return;e.classList.add("has-shell");const n=Math.max(0,xe.indexOf(d.activeTab));document.body.classList.toggle("mode-habitat",d.activeTab==="today");const a=Ua(),i=a?`background-image:url(${a})`:"";e.innerHTML=`
        <div class="app-device-frame">
            <div class="app-stage-shell" id="app-stage-shell">
                <div class="ios-status-cap" aria-hidden="true"></div>
                <!-- 1. Parete continua in cemento architettonico gettato (zero piastrelle) -->
                <div class="app-wall-backdrop" aria-hidden="true">
                    <div class="wall-concrete-track" id="wall-concrete-track" style="${i}"></div>
                </div>

                <!-- 2. Piano calpestabile superiore del marciapiede in cemento continuo scorrevole -->
                <div class="sidewalk-ledge-layer" aria-hidden="true">
                    <div class="sidewalk-floor-track" id="sidewalk-floor-track">
                        <div class="sidewalk-floor-concrete" style="${i}"></div>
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
                                    ${Da()}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 5. Facciata frontale continua del marciapiede in cemento (navigazione scorrevole) -->
                <nav class="sidewalk-dock" id="sidewalk-dock" aria-label="Navigazione principale">
                    <div class="sidewalk-face-bg" aria-hidden="true">
                        <div class="sidewalk-face-concrete" style="${i}"></div>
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
    `,m.mounted=!0,m.shellEl=document.getElementById("app-stage-shell"),m.trackEl=document.getElementById("app-views-track"),m.wallConcreteEl=document.getElementById("wall-concrete-track"),m.floorTrackEl=document.getElementById("sidewalk-floor-track"),m.tilesEl=document.getElementById("sidewalk-tiles"),m.activeBarEl=document.getElementById("sidewalk-active-bar"),m.tileBtns=Array.from(m.tilesEl.querySelectorAll(".nav-tile"));const o=document.getElementById("pane-today"),s=document.getElementById("pane-history"),r=document.getElementById("pane-settings");m.panes={today:o,history:s,settings:r},m.paneList=[o,s,r],m.dirty={history:!0,settings:!0},m.lastActiveBtnIdx=-1,m.isGliding=!1,m.tabPos=n,m.tabTarget=n,m.tabVel=0,yi(),ci(n),he("today"),d.activeTab!=="today"&&he(d.activeTab),Oe(),ft()}function ce(){var e;m.mounted&&(m.dirty.history=!0,m.dirty.settings=!0,u.mounted&&((e=Z.updateHabitat)==null||e.call(Z,{})),d.activeTab==="history"?he("history"):d.activeTab==="settings"&&he("settings"),ft())}const Kt=3,Be=22,vi=new Set([".",",","!","?",":",";","-","'",'"',"(",")","/","+","&","%","·","…"]);function bi(e){if(!e||e==="	"||e==="\r")return" ";if(e==="’"||e==="‘"||e==="`")return"'";if(e==="“"||e==="”")return'"';if(e==="–"||e==="—")return"-";const n=e.toUpperCase();if(/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(n)||vi.has(n))return n;const a=n.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/^[A-Z0-9]$/.test(a)?a:" "}function bn(e,{rows:n=Kt,cols:a=Be,caretOffset:i=-1,focused:o=!1}={}){const s=String(e??""),r=Array.from({length:n},()=>Array(a).fill(" "));if(!s.trim()){if(!o){const k="NOTA",L=Math.floor(n/2),R=Math.floor((a-k.length)/2);for(let P=0;P<k.length;P++)r[L][R+P]=k[P];return{grid:r,isPlaceholder:!0,overflow:!1,caret:null}}return{grid:r,isPlaceholder:!1,overflow:!1,caret:{row:0,col:0}}}let c=0,f=0,h=!1,p=null;const g=o&&i>=0,v=(k,L)=>{if(!g||p!==null)return;const R=Math.min(n-1,Math.max(0,k)),P=Math.min(a-1,Math.max(0,L));p={row:R,col:P}},b=s.length;let y=0,T=!1;for(;y<b;){const k=s[y];if(k===`
`){if(g&&i===y&&v(c,f),y++,T=!1,c++,f=0,c>=n){s.slice(y).trim().length>0&&(h=!0);break}continue}if(k===" "||k==="	"||k==="\r"){const O=y;for(;y<b&&(s[y]===" "||s[y]==="	"||s[y]==="\r");)g&&i===y&&v(c,Math.min(a-1,f+(f>0?1:0))),y++;f>0&&y>O&&(T=!0);continue}const L=y;for(;y<b&&s[y]!==" "&&s[y]!==`
`&&s[y]!=="	"&&s[y]!=="\r";)y++;const R=s.slice(L,y),P=T&&f>0,C=P?1:0;if(f>0&&R.length<=a&&f+C+R.length>a){if(c++,f=0,T=!1,c>=n){h=!0;break}}else if(P){if(f+1<a)f+=1;else if(c++,f=0,c>=n){h=!0;break}T=!1}for(let O=0;O<R.length;O++){const G=L+O;if(f>=a&&(c++,f=0,c>=n)){h=!0;break}g&&i===G&&v(c,f),r[c][f]=bi(R[O]),f++}if(g&&i===y&&(f<a?v(c,f):c+1<n?v(c+1,0):v(n-1,a-1)),h)break}if(g&&p===null)if(c<n)if(T&&f>=a-1&&c+1<n)p={row:c+1,col:0};else{const k=Math.min(a-1,f+(T&&f>0&&f<a-1?1:0));p={row:c,col:k}}else p={row:n-1,col:a-1};return h&&(r[n-1][a-1]="…"),{grid:r,isPlaceholder:!1,overflow:h,caret:p}}function ia(e,n=" "){return{el:e,topGlyph:e.querySelector(".sf-top .sf-glyph"),botGlyph:e.querySelector(".sf-bot .sf-glyph"),ch:n,placeholder:!1,animTop:null,animBot:null,leafTop:null,leafTopGlyph:null,leafBot:null,leafBotGlyph:null}}function wi(e){if(e.leafTop&&e.leafBot)return;const n=document.createElement("span");n.className="sf-leaf sf-leaf-top";const a=document.createElement("span");a.className="sf-glyph",n.appendChild(a);const i=document.createElement("span");i.className="sf-leaf sf-leaf-bot";const o=document.createElement("span");o.className="sf-glyph",i.appendChild(o),e.el.appendChild(n),e.el.appendChild(i),e.leafTop=n,e.leafTopGlyph=a,e.leafBot=i,e.leafBotGlyph=o}function pt(e){if(e.animTop){try{e.animTop.cancel()}catch{}e.animTop=null}if(e.animBot){try{e.animBot.cancel()}catch{}e.animBot=null}e.el.classList.remove("is-flipping")}function it(e,n,a=!1){pt(e),e.ch=n,e.placeholder=a,e.topGlyph.textContent=n,e.botGlyph.textContent=n,e.el.classList.toggle("is-empty",n===" "),e.el.classList.toggle("is-placeholder",a&&n!==" ")}function oa(e,n,a,i,o,s=68){if(o()||a===" "||typeof e.el.animate!="function")return it(e,a,i),!1;pt(e),wi(e),e.ch=a,e.placeholder=i,e.topGlyph.textContent=a,e.botGlyph.textContent=n,e.leafTopGlyph.textContent=n,e.leafBotGlyph.textContent=a,e.el.classList.remove("is-empty"),e.el.classList.toggle("is-placeholder",i),e.el.classList.add("is-flipping");const r=e.leafTop.animate([{transform:"perspective(220px) rotateX(0deg)",opacity:1},{transform:"perspective(220px) rotateX(-90deg)",opacity:.78}],{duration:s,easing:"cubic-bezier(0.55, 0.05, 0.85, 0.45)",fill:"forwards"}),l=e.leafBot.animate([{transform:"perspective(220px) rotateX(90deg)",opacity:.78},{transform:"perspective(220px) rotateX(0deg)",opacity:1}],{delay:s,duration:s,easing:"cubic-bezier(0.18, 0.72, 0.35, 1)",fill:"forwards"});return e.animTop=r,e.animBot=l,l.onfinish=()=>{e.animBot===l&&(e.botGlyph.textContent=a,pt(e))},!0}function xi(e,{prefersReducedMotion:n=()=>!1,onInput:a=()=>{},onFocusChange:i=()=>{},onBlurFlush:o=()=>{},onDayFlipSound:s=()=>{},onOpenOverflow:r=()=>{}}={}){if(!e)return null;const l=Kt*Be,c=Array.from({length:l},(x,N)=>{const A=Math.floor(N/Be),_=N%Be;return`<span class="sf-cell is-empty" data-r="${A}" data-c="${_}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`}).join("");e.innerHTML=`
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
    `;const f=e.querySelector("#splitflap-housing"),h=e.querySelector("#splitflap-textarea"),p=e.querySelector("#sf-done-btn"),g=e.querySelector("#sf-overflow-btn"),b=Array.from(e.querySelectorAll(".sf-cell")).map(x=>ia(x," "));let y=!1,T="",k=-1,L=null,R=null,P=[];const C=()=>{clearTimeout(L),L=null,R&&(cancelAnimationFrame(R),R=null),P=[]},O=(x,N,A,_)=>{oa(x,N,A,_,n,68)},G=x=>{const N=x?x.row*Be+x.col:-1;k!==N&&(k>=0&&b[k]&&b[k].el.classList.remove("is-caret"),k=N,k>=0&&b[k]&&b[k].el.classList.add("is-caret"))},w=(x,{mode:N="instant"}={})=>{const A=y?h.selectionStart??x.length:-1,_=bn(x,{caretOffset:A,focused:y});g==null||g.classList.toggle("hidden",!_.overflow),G(_.caret);const X=[];for(let S=0;S<Kt;S++)for(let D=0;D<Be;D++){const z=S*Be+D,Y=b[z],K=_.grid[S][D];(Y.ch!==K||Y.placeholder!==_.isPlaceholder)&&X.push({cell:Y,prevCh:Y.ch,nextCh:K,r:S,c:D})}if(X.length===0)return!1;if(N==="instant"||n()){for(const S of X)it(S.cell,S.nextCh,_.isPlaceholder);return N==="day"&&n()&&typeof f.animate=="function"&&f.animate([{opacity:.72},{opacity:1}],{duration:140,easing:"ease-out"}),!0}if(N==="type"){for(const S of X)S.nextCh===" "?it(S.cell," ",_.isPlaceholder):O(S.cell,S.prevCh,S.nextCh,_.isPlaceholder);return!0}if(N==="day"){const S=performance.now(),D=[];for(const z of X){if(z.nextCh===" "){it(z.cell," ",_.isPlaceholder);continue}const Y=Math.min(220,Math.round((z.r*2.2+z.c*.65)*15));D.push({cell:z.cell,prevCh:z.prevCh,nextCh:z.nextCh,isPlaceholder:_.isPlaceholder,due:S+Y})}if(D.length>0){D.sort((Y,K)=>Y.due-K.due),P=D,s();const z=Y=>{for(;P.length>0&&P[0].due<=Y;){const K=P.shift();O(K.cell,K.prevCh,K.nextCh,K.isPlaceholder)}P.length>0?R=requestAnimationFrame(z):R=null};R=requestAnimationFrame(z)}return!0}return!1},E=()=>{if(!y)return;const x=h.selectionStart??h.value.length,N=bn(h.value,{caretOffset:x,focused:!0});G(N.caret)},I=()=>{C(),T=h.value,w(T,{mode:"type"}),a(T)},q=()=>{C(),y=!0,f.classList.add("is-focused"),w(h.value,{mode:"instant"}),i(!0)},W=()=>{y=!1,f.classList.remove("is-focused"),w(h.value,{mode:"instant"}),i(!1),o(h.value)},$=x=>{x.key==="Escape"&&h.blur()},V=x=>{x.preventDefault(),x.stopPropagation(),h.blur()},ae=x=>{x.stopPropagation(),h.blur()},M=x=>{x.stopPropagation(),h.blur(),r()};return h.addEventListener("input",I),h.addEventListener("focus",q),h.addEventListener("blur",W),h.addEventListener("keydown",$),h.addEventListener("keyup",E),h.addEventListener("click",E),p==null||p.addEventListener("mousedown",V),p==null||p.addEventListener("click",ae),g==null||g.addEventListener("click",M),w("",{mode:"instant"}),{setValue(x,{animateDay:N=!1}={}){const A=String(x??"");if(C(),T=A,document.activeElement!==h&&(h.value=A),!N){w(A,{mode:"instant"});return}L=setTimeout(()=>{L=null,w(T,{mode:"day"})},115)},focus(){h.focus();try{const x=h.value.length;h.setSelectionRange(x,x),E()}catch{}},blur(){h.blur()},isFocused(){return y},getValue(){return h.value},setSaveIndicator(x){f.classList.toggle("is-saving",x==="saving")},destroy(){C();for(const x of b)pt(x);h.removeEventListener("input",I),h.removeEventListener("focus",q),h.removeEventListener("blur",W),h.removeEventListener("keydown",$),h.removeEventListener("keyup",E),h.removeEventListener("click",E),p==null||p.removeEventListener("mousedown",V),p==null||p.removeEventListener("click",ae),g==null||g.removeEventListener("click",M)}}}function ki(e){const n=Math.max(0,Math.min(359999,Math.floor(Number(e)||0))),a=Math.floor(n/3600),i=Math.floor(n%3600/60),o=n%60,s=String(a).padStart(2,"0"),r=String(i).padStart(2,"0"),l=String(o).padStart(2,"0"),c=a>0;return{showHours:c,digits:[s[0],s[1],r[0],r[1],l[0],l[1]],text:c?`${s}:${r}:${l}`:`${r}:${l}`}}function Ti(e,{prefersReducedMotion:n=()=>!1,onInputFocus:a=()=>{},onInputPreview:i=()=>{},onInputCommit:o=()=>{},onInputCancel:s=()=>{}}={}){if(!e)return null;const r=(O,G=!1)=>`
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
    `;const l=e.querySelector("#chrono-sf-housing"),c=e.querySelector("#hab-time-input"),h=Array.from(e.querySelectorAll(".chrono-sf-cell")).map(O=>ia(O,"0"));let p=0,g="00:00",v=0,b=!1,y=!1,T=!1;const k=()=>{y=!0,T=!1,l.classList.add("is-focused"),a(c);try{c.select()}catch{}},L=()=>{T=!0,i(c.value)},R=O=>{O.key==="Enter"?(O.preventDefault(),c.blur()):O.key==="Escape"&&(O.preventDefault(),T=!1,s(c),c.blur())},P=()=>{y=!1,l.classList.remove("is-focused"),T&&(T=!1,o(c.value))},C=()=>{(!y&&T||y)&&(T=!1,o(c.value))};return c==null||c.addEventListener("focus",k),c==null||c.addEventListener("input",L),c==null||c.addEventListener("keydown",R),c==null||c.addEventListener("blur",P),c==null||c.addEventListener("change",C),{setSeconds(O,{animate:G=!0}={}){const w=Math.max(0,Math.floor(Number(O)||0)),E=ki(w);p=w,g=E.text,E.showHours!==b&&(b=E.showHours,l.classList.toggle("is-hours",b));let I=0;const q=E.showHours?0:2;for(let W=0;W<6;W++){const $=h[W],V=E.digits[W];$.ch!==V&&(I++,G&&W>=q?oa($,$.ch,V,!1,n,62):it($,V,!1))}return v=I,I>0&&l.setAttribute("aria-label",`Cronometro ${E.text}`),I},setInputValue(O,G=null){c&&(y||(c.value=String(O??"")),G&&c.setAttribute("aria-label",G))},setRunning(O){l.classList.toggle("is-running",!!O)},isFocused(){return y},blur(){c==null||c.blur()},getInputEl(){return c},getSeconds(){return p},getFormattedText(){return g},getLastChangedCount(){return v},destroy(){for(const O of h)pt(O);c==null||c.removeEventListener("focus",k),c==null||c.removeEventListener("input",L),c==null||c.removeEventListener("keydown",R),c==null||c.removeEventListener("blur",P),c==null||c.removeEventListener("change",C)}}}async function sa(e,n,{playAudio:a=!1}={}){var f,h,p;if(!d.user||!e)return;const i=String(n??"").trim(),o=tn(e),s=((o==null?void 0:o.note)||"").trim();if(i===s){(f=u.splitflap)==null||f.setSaveIndicator("idle");return}const r=d.notes,l=d.notesMap.get(e)||null,c=r.filter(g=>g.entry_date!==e);if(i){const g={entry_date:e,note:i,is_demo:!1};c.unshift(g),d.notesMap.set(e,g)}else d.notesMap.delete(e);d.notes=c,m.dirty.history=!0;try{const g=await Nn(d.user.id,e,i,!1);d.notes=d.notes.filter(v=>v.entry_date!==e),g?(d.notes.unshift(g),d.notesMap.set(e,g)):d.notesMap.delete(e),(h=u.splitflap)==null||h.setSaveIndicator("idle"),a&&Ct("flap")}catch{d.notes=r,l?d.notesMap.set(e,l):d.notesMap.delete(e),(p=u.splitflap)==null||p.setSaveIndicator("idle"),B("warning"),ke("Impossibile salvare la nota.")}}function Mi(e,n){var a;u.pendingNoteDate=e,u.pendingNoteText=n,(a=u.splitflap)==null||a.setSaveIndicator("saving"),clearTimeout(u.noteSaveTimer),u.noteSaveTimer=setTimeout(()=>{const i=u.pendingNoteDate,o=u.pendingNoteText;u.noteSaveTimer=null,u.pendingNoteDate=null,u.pendingNoteText=null,i!==null&&sa(i,o,{playAudio:!0})},550)}function De({playAudio:e=!0}={}){if(clearTimeout(u.noteSaveTimer),u.noteSaveTimer=null,u.pendingNoteDate===null)return;const n=u.pendingNoteDate,a=u.pendingNoteText;u.pendingNoteDate=null,u.pendingNoteText=null,sa(n,a,{playAudio:e})}let ot=null;function Xe(e,n){return`${e}::${n}`}function ve(e,n){return!!(F.running&&F.entryDate===e&&F.categoryId===n)}function Ae(e,n){if(ve(e,n)){const r=Math.max(0,Math.floor((Date.now()-F.startedAtMs)/1e3));return Math.max(0,F.baseSeconds+r)}const a=Xe(e,n),i=Ee(e,n),o=i&&i.value_num!==null&&i.value_num!==void 0?Number(i.value_num):0,s=Math.max(0,Math.round(o*60));if(F.secondsByKey.has(a)){const r=F.secondsByKey.get(a);if(Math.abs(r-s)<=1)return r}return s}function ra(e){const n=Math.max(0,Math.round(Number(e)||0));return n<=0?null:Math.max(.02,Number((n/60).toFixed(2)))}function wn(e){const n=String(e??"").trim().replace(",",".");if(!n)return 0;if(n.includes(":")){const i=n.split(":").map(o=>Number(o.trim()));if(i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[1]>=0)return Math.min(359999,Math.round(i[0]*60+i[1]));if(i.length===3&&i.every(o=>Number.isFinite(o)&&o>=0))return Math.min(359999,Math.round(i[0]*3600+i[1]*60+i[2]))}const a=Number(n);return!Number.isFinite(a)||a<=0?0:Math.min(359999,Math.round(a*60))}function St(e){if(e<=0)return"";const n=Number((e/60).toFixed(2));return String(n)}function sn(e,n,a){if(!(e!=null&&e.thresholdBands)||!n)return;const{yellowMin:i,greenMin:o}=je(n),s=o-1;e.thRedLabel&&(e.thRedLabel.textContent=`<${i}`),e.thYellowLabel&&(e.thYellowLabel.textContent=s>i?`${i}–${s}`:`${i}`),e.thGreenLabel&&(e.thGreenLabel.textContent=`≥${o}`);for(const r of e.thresholdBands)r.classList.toggle("is-reached",r.dataset.band===a)}function rn(e,n,{isNumeric:a=!1,isChronoLive:i=!1}={}){var o,s,r,l;(o=e.chassis)==null||o.classList.toggle("is-auto",a),(s=e.chassis)==null||s.classList.toggle("is-chrono-live",i),(r=e.semCap)==null||r.classList.toggle("is-auto",a),(l=e.semCap)==null||l.classList.toggle("is-chrono-live",i),["red","yellow","green"].forEach(c=>{var p,g,v,b,y;const f=e.lenses[c];if(!f)return;const h=n===c;(p=f.btn)==null||p.classList.toggle("active",h),(g=f.btn)==null||g.setAttribute("aria-pressed",String(h)),(v=f.btn)==null||v.setAttribute("aria-disabled",String(a)),(b=f.unit)==null||b.classList.toggle("is-lit",h),(y=f.wash)==null||y.classList.toggle("is-on",h)})}function Pe({animateFlip:e=!0}={}){var l,c,f,h;if(!F.running||!u.mounted||!u.refs)return;const n=u.refs,a=ee()[d.activeCategoryIndex];if(!!!(a&&a.type==="numeric"&&ve(d.selectedDate,a.id)))return;const o=Ae(d.selectedDate,a.id);if(o===F.lastRenderedSec)return;F.lastRenderedSec=o,(l=u.chronoSplitflap)!=null&&l.isFocused()||((c=u.chronoSplitflap)==null||c.setSeconds(o,{animate:e}),(f=u.chronoSplitflap)==null||f.setInputValue(St(o))),(h=u.chronoSplitflap)==null||h.setRunning(!0);const s=o/60,r=o>0?be(a,s):null;rn(n,r,{isNumeric:!0,isChronoLive:!0}),sn(n,a,r),n.timeMinus&&(n.timeMinus.disabled=o<=0),r!==F.lastSemColor&&(F.lastSemColor=r,r&&(Ct(`lens-${r}`),j({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1100}),J("left")))}async function ln({silent:e=!1}={}){if(!F.running)return null;const n=F.entryDate,a=F.categoryId,i=Math.max(0,Math.round((Date.now()-F.startedAtMs)/1e3)),o=Math.max(0,F.baseSeconds+i);clearInterval(F.tickTimer),F.tickTimer=null,F.running=!1,F.categoryId=null,F.entryDate=null,F.startedAtMs=0,F.lastRenderedSec=-1,F.lastSemColor=null,F.secondsByKey.set(Xe(n,a),o);const s=ra(o);return e||B("chrono-stop"),await Ge(n,a,{value_color:null,value_num:s,silentFeedback:!0}),{totalSec:o,savedMin:s}}async function Si(e,n){if(!n||n.type!=="numeric")return;F.running&&await ln({silent:!0});const a=Ae(e,n.id);F.running=!0,F.categoryId=n.id,F.entryDate=e,F.baseSeconds=a,F.startedAtMs=Date.now(),F.lastRenderedSec=-1,F.lastSemColor=a>0?be(n,a/60):null,clearInterval(F.tickTimer),F.tickTimer=setInterval(()=>{Pe({animateFlip:!0})},250),B("chrono-start"),u.mounted&&(se({syncWheel:!1}),Pe({animateFlip:!1}))}function wt(e=null){var a;const n=e||((a=u.refs)==null?void 0:a.chronoFloorBtn);n&&(n.classList.add("is-pressing"),clearTimeout(ot),ot=setTimeout(()=>{ot=null,n.classList.remove("is-pressing")},180))}function Ei(){const e=ee()[d.activeCategoryIndex];if(!e||e.type!=="numeric")return;const n=d.selectedDate,a=e;B("tick"),fi(()=>{wt(),ve(n,a.id)?ln({silent:!1}):Si(n,a)})}function Ii(){if(De({playAudio:!1}),F.running&&ln({silent:!0}),clearInterval(F.tickTimer),F.tickTimer=null,clearTimeout(ot),ot=null,u.splitflap){try{u.splitflap.destroy()}catch{}u.splitflap=null}if(u.chronoSplitflap){try{u.chronoSplitflap.destroy()}catch{}u.chronoSplitflap=null}u.dragRafId&&cancelAnimationFrame(u.dragRafId),u.wheelRafId&&cancelAnimationFrame(u.wheelRafId),u.wheelDragRafId&&cancelAnimationFrame(u.wheelDragRafId),u.dragRafId=null,u.wheelRafId=null,u.wheelDragRafId=null,u.pendingWheelRawPos=null,u.pendingWheelLiveSwitch=!1,u.wheelSpinning=!1,u.wheelLastTs=0,u.wheelVel=0,u.wheelItems=[],u.wheelListSig="",u.wheelDragActive=!1,u.suppressWheelClick=!1;for(const e of u.cleanupListeners)try{e()}catch{}u.cleanupListeners=[],u.mounted=!1,u.stageEl=null,u.refs=null,u.lastMonthLabel="",u.lastTimelineDate="",u.lastTimelineToday="",u.lastTimelineIsos=[],u.lastNoteDateRendered=null}function Li(e){const n=d.settings.theme==="light",a=lt(),i=Array.from({length:7},(r,l)=>`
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
                    ${a?en({isLight:n}):""}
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
                        ${Ba()}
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
    `,u.mounted=!0,u.stageEl=document.getElementById("habitat-stage"),u.lastMonthLabel="",u.wheelListSig="",u.wheelItems=[],u.wheelPos=d.activeCategoryIndex,u.wheelTarget=d.activeCategoryIndex,u.wheelVel=0,u.lastNoteDateRendered=null;const o=document.getElementById("day-ruler-track"),s=o?Array.from(o.querySelectorAll(".day-slot")).map(r=>({btn:r,wk:r.querySelector(".day-slot-wk"),num:r.querySelector(".day-slot-num"),dot:r.querySelector(".day-slot-dot")})):[];u.refs={chamber:document.getElementById("hab-chamber"),rightPanel:document.getElementById("hab-right-panel"),dayTrack:o,daySlots:s,catWheelDial:document.getElementById("cat-wheel-dial"),monthLabel:document.getElementById("timeline-month-label"),jumpTodayBtn:document.getElementById("day-jump-today"),semCap:document.getElementById("semaphore-cap"),chassis:document.getElementById("semaphore-chassis"),timeBar:document.getElementById("hab-time-bar"),timeMinus:document.getElementById("hab-time-minus"),timePlus:document.getElementById("hab-time-plus"),thRedLabel:document.getElementById("th-red-label"),thYellowLabel:document.getElementById("th-yellow-label"),thGreenLabel:document.getElementById("th-green-label"),thresholdBands:Array.from(document.querySelectorAll("#hab-time-thresholds .chrono-th-band")),chronoFloorDock:document.getElementById("chrono-floor-dock"),chronoFloorBtn:document.getElementById("chrono-floor-btn"),lenses:{red:{unit:document.getElementById("unit-red"),btn:document.getElementById("lens-red"),wash:document.getElementById("wash-red")},yellow:{unit:document.getElementById("unit-yellow"),btn:document.getElementById("lens-yellow"),wash:document.getElementById("wash-yellow")},green:{unit:document.getElementById("unit-green"),btn:document.getElementById("lens-green"),wash:document.getElementById("wash-green")}}},u.splitflap=xi(document.getElementById("splitflap-zone"),{prefersReducedMotion:te,onInput:r=>{Mi(d.selectedDate,r)},onBlurFlush:()=>{De({playAudio:!0})},onDayFlipSound:()=>{B("flap")},onOpenOverflow:()=>{De({playAudio:!1}),B("action"),_i()}}),u.chronoSplitflap=Ti(document.getElementById("chrono-splitflap-mount"),{prefersReducedMotion:te,onInputFocus:r=>{B("tick");const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ae(d.selectedDate,l.id);r.value=St(c)},onInputPreview:r=>{var h;const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=wn(r);(h=u.chronoSplitflap)==null||h.setSeconds(c,{animate:!0});const f=c>0?be(l,c/60):null;rn(u.refs,f,{isNumeric:!0,isChronoLive:ve(d.selectedDate,l.id)}),sn(u.refs,l,f)},onInputCancel:r=>{var f;const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ae(d.selectedDate,l.id);r.value=St(c),(f=u.chronoSplitflap)==null||f.setSeconds(c,{animate:!1}),se({syncWheel:!1})},onInputCommit:async r=>{const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ae(d.selectedDate,l.id),f=wn(r),h=ra(f);if(ve(d.selectedDate,l.id)){F.baseSeconds=f,F.startedAtMs=Date.now(),F.lastRenderedSec=-1,B(f===0?"clear":f>=c?"chrono-up":"chrono-down"),Pe({animateFlip:!0});return}if(f===c){se({syncWheel:!1});return}F.secondsByKey.set(Xe(d.selectedDate,l.id),f),await Ge(d.selectedDate,l.id,{value_color:null,value_num:h,feedbackKind:h===null?"clear":f>=c?"chrono-up":"chrono-down"})}}),Ci(),$i(u.stageEl),requestAnimationFrame(()=>{la(),Ne()}),se({})}function la(){const e=u.refs;if(e!=null&&e.chamber){const n=e.chamber.clientWidth,a=e.chamber.clientHeight;n>0&&(u.chamberW=n),a>0&&(u.chamberH=a)}if(e!=null&&e.catWheelDial){const n=e.catWheelDial.clientHeight;n>0&&(u.dialH=n)}if(u.stageEl){const n=u.stageEl.clientWidth,a=u.stageEl.clientHeight;n>0&&(u.stageW=n),a>0&&(u.stageH=a)}jt()}function ht(){const e=u.chamberW||390,n=u.chamberH||580,a=e/Math.max(1,n)>1.15,i=u.dialH||(a?Math.max(88,Math.min(160,n*.54)):Math.max(168,Math.min(480,n*.65))),o=a?Math.max(54,i*.52):Math.max(105,i*.58),s=o*2.15,r=a?44:34,l=a?76:86,c=r*Math.PI/180,f=Math.max(54,Math.min(118,o*c*.84));return{chW:e,chH:n,dialH:i,isShort:a,radius:o,perspective:s,stepDeg:r,maxAngleDeg:l,slotSpan:f}}function Ue(e){var a,i,o,s;const n=!!e;u.wheelSpinning!==n&&(u.wheelSpinning=n,(i=(a=u.refs)==null?void 0:a.catWheelDial)==null||i.classList.toggle("is-spinning",n),(s=(o=u.refs)==null?void 0:o.rightPanel)==null||s.classList.toggle("is-spinning",n))}function Ne(){const e=u.wheelItems;if(!e||e.length===0)return;const{radius:n,perspective:a,stepDeg:i,maxAngleDeg:o}=ht(),s=u.wheelPos,r=d.activeCategoryIndex,l=a.toFixed(1),c=n.toFixed(1),f=o>80?16:20,h=o-f;for(let p=0;p<e.length;p++){const g=e[p],{el:v,metaEl:b,dotEl:y}=g,T=p-s,k=-T*i,L=Math.abs(k);if(L>=o){g.hidden||(v.style.opacity="0",v.style.visibility="hidden",v.style.pointerEvents="none",g.hidden=!0);continue}const R=k*Math.PI/180,P=Math.max(0,Math.cos(R)),C=Math.abs(T),O=L>h?Math.max(0,(o-L)/f):1,G=Math.pow(P,1.25)*(.55+.45*Math.pow(P,5))*O,w=Math.max(0,1-C*2.2),E=10-Math.min(9,Math.round(C*3));let I=0;g.dotColor&&C>.42&&C<1.65&&(C<.78?I=(C-.42)/.36:C<=1.25?I=1:I=(1.65-C)/.4),g.hidden&&(v.style.visibility="visible",g.hidden=!1),v.style.opacity=G.toFixed(3),g.zLayer!==E&&(v.style.zIndex=String(E),g.zLayer=E);const q=G>.12;g.canTap!==q&&(v.style.pointerEvents=q?"auto":"none",g.canTap=q),v.style.transform=`translate3d(0, -50%, 0) perspective(${l}px) translateZ(-${c}px) rotateX(${k.toFixed(2)}deg) translateZ(${c}px)`;const W=C<.32;g.centered!==W&&(v.classList.toggle("is-centered",W),g.centered=W);const $=p===r;if(g.selected!==$&&(v.setAttribute("aria-selected",String($)),g.selected=$),b&&(b.style.opacity=w.toFixed(3)),y){const V=I.toFixed(3);g.dotOpacityStr!==V&&(y.style.opacity=V,g.dotOpacityStr=V)}}}function mt(){u.wheelRafId&&(cancelAnimationFrame(u.wheelRafId),u.wheelRafId=null),u.wheelLastTs=0}function xt(){u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos=null}function ca(){if(u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos===null)return;const e=u.pendingWheelRawPos,n=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,pa(e,n)}function Zt(e,n=!0){u.pendingWheelRawPos=e,u.pendingWheelLiveSwitch=n,!u.wheelDragRafId&&(u.wheelDragRafId=requestAnimationFrame(()=>{if(u.wheelDragRafId=null,u.pendingWheelRawPos===null)return;const a=u.pendingWheelRawPos,i=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,pa(a,i)}))}function He(e,{immediate:n=!1,initialVelocity:a=null}={}){const i=Math.max(0,ee().length-1),o=Math.max(0,Math.min(i,e));u.wheelTarget=o;const s=a!==null?a:u.wheelVel;if(n||te()||!u.wheelRafId&&Math.abs(o-u.wheelPos)<.002&&Math.abs(s)<.015){mt(),xt(),u.wheelPos=o,u.wheelVel=0,Ne(),Ue(!1);return}if(a!==null&&(u.wheelVel=a),Ue(!0),u.wheelRafId)return;u.wheelLastTs=0;const r=l=>{if(!u.mounted||u.wheelDragActive){u.wheelRafId=null,u.wheelLastTs=0;return}const c=u.wheelLastTs?Math.min(.032,(l-u.wheelLastTs)/1e3):.016;u.wheelLastTs=l;const f=u.wheelTarget-u.wheelPos,h=f*205-u.wheelVel*26;if(u.wheelVel+=h*c,u.wheelPos+=u.wheelVel*c,Math.abs(f)<.002&&Math.abs(u.wheelVel)<.015){u.wheelPos=u.wheelTarget,u.wheelVel=0,u.wheelRafId=null,u.wheelLastTs=0,Ne(),Ue(!1);return}Ne(),u.wheelRafId=requestAnimationFrame(r)};u.wheelRafId=requestAnimationFrame(r)}function Ai(e,n){return e<0?e*.28:e>n?n+(e-n)*.28:e}function da(e){var r;const n=u.stageEl,a=(r=n==null?void 0:n.getBoundingClientRect)==null?void 0:r.call(n),i=a&&a.width>0?a.width:u.stageW||window.innerWidth||390,o=a&&a.width>0?a.left:0,s=(e-o)/Math.max(1,i);return s<.25||s>.75}function ua(e,n,a){const i=-(n/a),o=Math.abs(i),s=o>.75?Math.sign(i)*(.75+Math.tanh((o-.75)*1.1)*.35):i;return e+s}function fa(e,n,a,i,o){const s=Math.max(22,i*.34),r=Math.abs(a)>.26&&Math.abs(n)>=14,c=Math.abs(n)>=s||r?n<0?1:-1:0;return Math.max(0,Math.min(o,e+c))}function pa(e,n=!0){const a=Math.max(0,ee().length-1);if(mt(),Ue(!0),u.wheelVel=0,u.wheelPos=Ai(e,a),Ne(),!n)return;const i=Math.max(0,Math.min(a,Math.round(u.wheelPos)));if(i!==d.activeCategoryIndex){const o=i>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=i,B("wheel"),se({reaction:o>0?"cat-down":"cat-up",syncWheel:!1,fastDrag:!0})}}function Ci(){var k,L,R,P,C,O,G;const e=u.refs;(k=e.jumpTodayBtn)==null||k.addEventListener("click",()=>{var w;d.selectedDate!==de()&&(De({playAudio:!1}),(w=u.splitflap)==null||w.blur(),d.selectedDate=de(),B("day"),se({slideAxis:"x",slideDir:1,reaction:"day-right",animateNoteDay:!0}))}),(L=e.catWheelDial)==null||L.addEventListener("click",w=>{if(u.suppressWheelClick){u.suppressWheelClick=!1;return}if(w.target.closest("[data-wheel-empty]")){B("action"),_e("settings");return}const I=w.target.closest("[data-cat-idx]");if(!I)return;w.stopPropagation();const q=Number(I.dataset.catIdx);Number.isFinite(q)&&(q===d.activeCategoryIndex?(B("action"),Bi(I)):ha(q))});let n=!1,a=0,i=0,o=0,s=!1,r=0,l=0,c=0,f=!1;const h=w=>{w.pointerType!=="mouse"||w.button!==0||ee().length<=1||(n=!0,f=!1,a=w.clientY,r=w.clientY,l=performance.now(),c=0,i=u.wheelPos,o=Math.round(u.wheelPos),s=da(w.clientX),u.wheelDragActive=!0,mt())},p=w=>{if(!n)return;const E=w.clientY-a;if(!f&&Math.abs(E)<6)return;f=!0;const I=performance.now(),q=Math.max(1,I-l),W=(w.clientY-r)/q;c=c*.42+W*.58,r=w.clientY,l=I;const{slotSpan:$}=ht(),V=s?ua(o,E,$):i-E/$;Zt(V,!0)},g=()=>{if(n)if(n=!1,u.wheelDragActive=!1,ca(),f){u.suppressWheelClick=!0,setTimeout(()=>{u.suppressWheelClick=!1},60);const{slotSpan:w}=ht(),E=-(c*1e3)/w,I=Math.max(0,ee().length-1),q=r-a;let W;if(s)W=fa(o,q,c,w,I);else{const V=Math.round(u.wheelPos+Math.max(-2.1,Math.min(2.1,E*.17)));W=Math.max(0,Math.min(I,V))}if(W!==d.activeCategoryIndex){const V=W>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=W,B("wheel"),se({reaction:V>0?"cat-down":"cat-up",syncWheel:!1})}else se({syncWheel:!1});const $=s?4.5:11;He(W,{initialVelocity:Math.max(-$,Math.min($,E))})}else He(d.activeCategoryIndex)};(R=e.catWheelDial)==null||R.addEventListener("pointerdown",h),window.addEventListener("pointermove",p),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g),u.cleanupListeners.push(()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g)}),(P=e.dayTrack)==null||P.addEventListener("click",w=>{const E=w.target.closest("[data-jump-day]");E&&!E.disabled&&E.dataset.jumpDay&&Ri(E.dataset.jumpDay)}),["red","yellow","green"].forEach(w=>{var E,I;(I=(E=e.lenses[w])==null?void 0:E.btn)==null||I.addEventListener("click",()=>{vt(w)})}),(C=e.chronoFloorBtn)==null||C.addEventListener("click",w=>{w.stopPropagation(),Ei()});const v=()=>{document.visibilityState==="visible"&&F.running&&Pe({animateFlip:!1})};typeof document.addEventListener=="function"&&(document.addEventListener("visibilitychange",v),u.cleanupListeners.push(()=>{var w;return(w=document.removeEventListener)==null?void 0:w.call(document,"visibilitychange",v)}));const b=()=>{const w=ee()[d.activeCategoryIndex];if(!w||w.type!=="numeric")return null;const E=Ee(d.selectedDate,w.id),I=E&&E.value_num!==null&&E.value_num!==void 0?Number(E.value_num):0;return{cat:w,curr:I}};(O=e.timeMinus)==null||O.addEventListener("click",async w=>{w.stopPropagation();const E=b();if(!E)return;if(ve(d.selectedDate,E.cat.id)){const W=Ae(d.selectedDate,E.cat.id);if(W<=0)return;wt(e.timeMinus);const $=Math.max(0,W-We*60);F.baseSeconds=$,F.startedAtMs=Date.now(),F.lastRenderedSec=-1,B($===0?"clear":"chrono-down"),Pe({animateFlip:!0});return}if(E.curr<=0)return;wt(e.timeMinus);const I=Number((E.curr-We).toFixed(2)),q=I<=0?null:I;F.secondsByKey.set(Xe(d.selectedDate,E.cat.id),Math.max(0,Math.round((q||0)*60))),await Ge(d.selectedDate,E.cat.id,{value_color:null,value_num:q,feedbackKind:q===null?"clear":"chrono-down"})}),(G=e.timePlus)==null||G.addEventListener("click",async w=>{w.stopPropagation();const E=b();if(!E)return;if(wt(e.timePlus),ve(d.selectedDate,E.cat.id)){const q=Ae(d.selectedDate,E.cat.id);F.baseSeconds=q+We*60,F.startedAtMs=Date.now(),F.lastRenderedSec=-1,B("chrono-up"),Pe({animateFlip:!0});return}const I=Number((E.curr+We).toFixed(2));F.secondsByKey.set(Xe(d.selectedDate,E.cat.id),Math.round(I*60)),await Ge(d.selectedDate,E.cat.id,{value_color:null,value_num:I,feedbackKind:"chrono-up"})});const y=w=>{var I,q,W,$,V;if(d.activeTab!=="today"||!d.authenticated||!((I=oe.modalBackdrop)!=null&&I.classList.contains("hidden"))||!((q=oe.popoverEl)!=null&&q.classList.contains("hidden")))return;const E=(W=document.activeElement)==null?void 0:W.tagName;if(!(E==="INPUT"||E==="TEXTAREA"||E==="SELECT")){if(w.key==="ArrowDown")w.preventDefault(),Qt(1);else if(w.key==="ArrowUp")w.preventDefault(),Qt(-1);else if(w.key==="ArrowLeft")w.preventDefault(),Et(-1);else if(w.key==="ArrowRight")w.preventDefault(),Et(1);else if(w.key==="1")vt("red");else if(w.key==="2")vt("yellow");else if(w.key==="3")vt("green");else if(w.key==="+"||w.key==="=")($=e.timePlus)==null||$.click();else if(w.key==="-")(V=e.timeMinus)==null||V.click();else if(w.key==="Backspace"||w.key==="Delete"){const ae=b();ae&&(ae.curr>0||ve(d.selectedDate,ae.cat.id))&&(ve(d.selectedDate,ae.cat.id)?(F.baseSeconds=0,F.startedAtMs=Date.now(),F.lastRenderedSec=-1,B("clear"),Pe({animateFlip:!0})):(F.secondsByKey.delete(Xe(d.selectedDate,ae.cat.id)),Ge(d.selectedDate,ae.cat.id,{value_color:null,value_num:null,feedbackKind:"clear"})))}}};window.addEventListener("keydown",y),u.cleanupListeners.push(()=>window.removeEventListener("keydown",y));const T=()=>{u.mounted&&(la(),Ne())};if(window.addEventListener("resize",T),u.cleanupListeners.push(()=>window.removeEventListener("resize",T)),typeof ResizeObserver=="function"&&e.chamber){const w=new ResizeObserver(T);w.observe(e.chamber),u.cleanupListeners.push(()=>w.disconnect())}}function $i(e){if(!e)return;const n=()=>{var M,x;return!((M=oe.modalBackdrop)!=null&&M.classList.contains("hidden"))||!((x=oe.popoverEl)!=null&&x.classList.contains("hidden"))},a=M=>{var x;return!!((x=M==null?void 0:M.closest)!=null&&x.call(M,"input, textarea, select"))},i=M=>{const x=u.refs;if(!x)return;u.currentDragX=M;const N=M===0?"":`translate3d(${M.toFixed(1)}px, 0, 0)`;x.dayTrack&&(x.dayTrack.style.transform=N)},o=M=>{u.pendingDragX=M,!u.dragRafId&&(u.dragRafId=requestAnimationFrame(()=>{u.dragRafId=null,i(u.pendingDragX)}))},s=()=>{u.dragRafId&&(cancelAnimationFrame(u.dragRafId),u.dragRafId=null),u.pendingDragX=0,u.pendingDragY=0,i(0)},r=()=>{const M=u.currentDragX,x=u.refs;s(),!(!x||te())&&Math.abs(M)>1&&Ce(x.dayTrack,[{transform:`translate3d(${M}px,0,0)`},{transform:"translate3d(0,0,0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})};let l=0,c=0,f=0,h=0,p=0,g=0,v=0,b=0,y=!1,T=null,k=0,L=0,R=!1,P=12;const C=M=>{var A,_,X,S;if(M.touches.length!==1||n()||a(M.target))return;(A=u.splitflap)!=null&&A.isFocused()&&u.splitflap.blur(),(_=u.chronoSplitflap)!=null&&_.isFocused()&&u.chronoSplitflap.blur();const x=M.touches[0];l=x.clientX,c=x.clientY,h=x.clientY,f=performance.now(),p=f,g=0,v=u.wheelPos,b=Math.round(u.wheelPos),y=da(x.clientX),T=null,k=0,L=0;const N=Math.min(u.stageW,u.stageH)||360;P=(S=(X=M.target)==null?void 0:X.closest)!=null&&S.call(X,"#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock")?Math.max(12,N*.045):Math.max(8,N*.03),R=!0},O=M=>{if(!R||M.touches.length!==1)return;const x=M.touches[0];if(k=x.clientX-l,L=x.clientY-c,!T){if(Math.hypot(k,L)<P)return;T=Math.abs(k)>Math.abs(L)*1.12?"x":"y",T==="y"&&(u.wheelDragActive=!0,v=u.wheelPos,b=Math.round(u.wheelPos),mt(),Ue(!0))}if(M.preventDefault(),T==="x"){const A=d.selectedDate>=de()&&k<0?.14:.42,_=Math.max(24,u.stageW*.115),X=Math.max(-_,Math.min(_,k*A));o(X)}else{const N=performance.now(),A=Math.max(1,N-p),_=(x.clientY-h)/A;g=g*.42+_*.58,h=x.clientY,p=N;const{slotSpan:X}=ht(),S=y?ua(b,L,X):v-L/X;Zt(S,!0)}},G=()=>{if(!R)return;if(R=!1,!T){s();return}const M=Math.max(1,performance.now()-f);if(T==="x"){let x=!1;const N=Math.abs(k)/M,A=Math.max(24,u.stageW*.095),_=Math.max(14,u.stageW*.05);if(Math.abs(k)>=A||N>.34&&Math.abs(k)>=_){const X=k>0?-1:1;X>0&&d.selectedDate>=de()||(s(),Et(X),x=!0)}x||r()}else{u.wheelDragActive=!1,ca();const{slotSpan:x}=ht(),N=Math.max(0,ee().length-1),A=-(g*1e3)/x;let _;if(y)_=fa(b,L,g,x,N);else{const S=Math.max(-2.1,Math.min(2.1,A*.17));_=Math.round(u.wheelPos+S),_===Math.round(v)&&Math.abs(g)>.32&&Math.abs(L)>=14&&(_=Math.round(v)+(L<0?1:-1)),_=Math.max(0,Math.min(N,_))}if(_!==d.activeCategoryIndex){const S=_>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=_,B("wheel"),se({reaction:S>0?"cat-down":"cat-up",syncWheel:!1})}else se({syncWheel:!1});const X=y?4.5:11;He(_,{initialVelocity:Math.max(-X,Math.min(X,A))})}T=null};e.addEventListener("touchstart",C,{passive:!0}),e.addEventListener("touchmove",O,{passive:!1}),e.addEventListener("touchend",G,{passive:!0}),e.addEventListener("touchcancel",G,{passive:!0});let w=null,E=0,I=0,q=!1,W=0,$=0,V=null;const ae=M=>{if(n()||a(M.target))return;M.preventDefault(),clearTimeout(V),V=setTimeout(()=>{const X=!q&&Math.abs(u.currentDragX)>1,S=!q&&Math.abs(I)>1;w=null,E=0,I=0,q=!1,$=0,X?r():s(),S&&(xt(),He(d.activeCategoryIndex))},145);const x=Math.abs(M.deltaX),N=Math.abs(M.deltaY),A=Math.max(x,N);if(A<1)return;if(q)if(performance.now()-W>260&&A>$*1.65+6)q=!1,w=null,E=0,I=0;else{$=A;return}$=A,w||(w=x>N*1.15?"x":"y");const _=Math.max(32,Math.min(54,(u.stageW||380)*.11));if(w==="x"){E+=M.deltaX;const S=d.selectedDate>=de()&&E>0?.14:.42,D=Math.max(20,u.stageW*.09);if(o(Math.max(-D,Math.min(D,-E*S))),Math.abs(E)>=_){const z=E>0?1:-1;q=!0,W=performance.now(),E=0,z>0&&d.selectedDate>=de()?r():(s(),Et(z))}}else{I+=M.deltaY;const X=Math.max(-.45,Math.min(.45,I/_*.42));if(Zt(d.activeCategoryIndex+X,!1),Math.abs(I)>=_){const S=I>0?1:-1;q=!0,W=performance.now(),I=0,xt();const D=d.activeCategoryIndex+S;D<0||D>=ee().length?He(d.activeCategoryIndex):Qt(S)}}};e.addEventListener("wheel",ae,{passive:!1}),u.cleanupListeners.push(()=>{clearTimeout(V),s(),xt(),mt(),Ue(!1),e.removeEventListener("touchstart",C),e.removeEventListener("touchmove",O),e.removeEventListener("touchend",G),e.removeEventListener("touchcancel",G),e.removeEventListener("wheel",ae)})}function Qt(e){const n=ee();if(n.length<=1)return;const a=d.activeCategoryIndex+e;a<0||a>=n.length||(d.activeCategoryIndex=a,B("wheel"),se({slideAxis:"y",slideDir:e,reaction:e>0?"cat-down":"cat-up"}))}function ha(e){const n=ee();if(e<0||e>=n.length||e===d.activeCategoryIndex)return;const a=e>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=e,B("wheel"),se({slideAxis:"y",slideDir:a,reaction:a>0?"cat-down":"cat-up"})}function Et(e){var a;const n=At(d.selectedDate,e);n>de()||(De({playAudio:!1}),(a=u.splitflap)==null||a.blur(),d.selectedDate=n,B("day"),se({slideAxis:"x",slideDir:e,reaction:e<0?"day-left":"day-right",animateNoteDay:!0}))}function Ri(e){var a;if(e>de()||e===d.selectedDate)return;De({playAudio:!1}),(a=u.splitflap)==null||a.blur();const n=e>d.selectedDate?1:-1;d.selectedDate=e,B("day"),se({slideAxis:"x",slideDir:n,reaction:n<0?"day-left":"day-right",animateNoteDay:!0})}async function vt(e){const n=ee()[d.activeCategoryIndex];if(!n||n.type!=="semaphore")return;const a=Ee(d.selectedDate,n.id),i=(a==null?void 0:a.value_color)===e?null:e;await Ge(d.selectedDate,n.id,{value_color:i,value_num:null,feedbackKind:i?`lens-${i}`:"clear"})}function Di(e,n){const a=u.refs;if(!a||!n||te())return;const i="cubic-bezier(0.22, 1, 0.36, 1)";if(e==="y"){const o=n>0?"18%":"-18%";a.timeBar&&!a.timeBar.classList.contains("is-hidden")&&Ce(a.timeBar,[{opacity:.25,transform:`translate3d(-50%, ${o}, 0)`},{opacity:1,transform:"translate3d(-50%, 0, 0)"}],{duration:240,easing:i})}else if(e==="x"){const o=n>0?"6%":"-6%";Ce(a.dayTrack,[{opacity:.65,transform:`translate3d(${o}, 0, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,easing:i})}}function se({slideAxis:e=null,slideDir:n=0,reaction:a=null,animateNoteDay:i=!1,syncWheel:o=!0,fastDrag:s=!1}={}){var P,C,O,G,w,E,I,q,W,$,V,ae,M,x,N;const r=u.refs;if(!u.mounted||!r)return;const l=d.selectedDate,c=ee(),f=d.categories;d.activeCategoryIndex>=c.length&&(d.activeCategoryIndex=Math.max(0,c.length-1));const h=c[d.activeCategoryIndex]||null;if(!s){const A=de(),_=l===A,X=Fa(l);if(r.monthLabel&&X!==u.lastMonthLabel&&(u.lastMonthLabel=X,r.monthLabel.textContent=X),r.daySlots&&r.daySlots.length===7){const D=l!==u.lastTimelineDate||A!==u.lastTimelineToday||u.lastTimelineIsos.length!==7;D&&(u.lastTimelineDate=l,u.lastTimelineToday=A,u.lastTimelineIsos=new Array(7));for(let z=0;z<7;z++){const Y=D?At(l,z-3):u.lastTimelineIsos[z];D&&(u.lastTimelineIsos[z]=Y);const K=r.daySlots[z],me=Y>A;if(D){const le=Y===l;K.btn.dataset.jumpDay=Y,K.btn.disabled=me,K.btn.classList.toggle("is-active",le),K.btn.classList.toggle("is-future",me),K.wk.textContent=Oa(Y),K.num.textContent=Na(Y)}let ie="";if(!me){if(h){const le=Ee(Y,h.id);h.type==="semaphore"&&(le!=null&&le.value_color)?ie=le.value_color:h.type==="numeric"&&Ie(h,le)&&(ie=be(h,le.value_num)||"")}if(!ie){for(let le=0;le<f.length;le++)if(Ie(f[le],Ee(Y,f[le].id))){ie="other";break}}}const Se=ie?`day-slot-dot ${ie}`:"day-slot-dot";K.dot.className!==Se&&(K.dot.className=Se)}}(P=r.jumpTodayBtn)==null||P.classList.toggle("hidden",_);const S=u.pendingNoteDate===l?u.pendingNoteText:((C=tn(l))==null?void 0:C.note)||"";if(u.splitflap&&(i||u.lastNoteDateRendered!==l||!u.splitflap.isFocused())){const D=i&&u.lastNoteDateRendered!==null&&u.lastNoteDateRendered!==l;u.lastNoteDateRendered=l,u.splitflap.setValue(S,{animateDay:D})}}if(!h){r.catWheelDial&&u.wheelListSig!=="__empty__"&&(u.wheelListSig="__empty__",u.wheelItems=[],r.catWheelDial.innerHTML=`
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `),(O=r.timeBar)==null||O.classList.add("is-hidden"),(G=r.chronoFloorDock)==null||G.classList.add("is-retracted"),yn(!1);return}const p=Ee(l,h.id),g=c.map(A=>`${A.id}|${A.name}|${A.type}|${A.frequency}`).join(";;"),v=g!==u.wheelListSig;if(v&&r.catWheelDial&&(u.wheelListSig=g,r.catWheelDial.innerHTML=c.map((A,_)=>{const X=(A.name||"").trim(),S=X.length,D=X?Math.max(...X.split(/\s+/).map(K=>K.length)):0,z=S>20||D>=16?" is-xlong":S>11||D>=12?" is-long":"",Y=A.type==="numeric"?"A tempo":A.frequency==="daily"?"Quotidiana":"Flessibile";return`
            <button type="button" class="cat-wheel-item" data-cat-idx="${_}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-status-dot" aria-hidden="true"></span>
                    <span class="cat-wheel-title${z}">${U(A.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${c.length>1?`<span class="cat-code">${_+1}/${c.length}</span><span>·</span>`:""}
                    <span class="${A.type==="numeric"?"cat-mode-time":""}">${Y}</span>
                </span>
            </button>
        `}).join(""),u.wheelItems=Array.from(r.catWheelDial.querySelectorAll(".cat-wheel-item")).map(A=>({el:A,metaEl:A.querySelector(".cat-wheel-meta"),dotEl:A.querySelector(".cat-wheel-status-dot"),dotColor:"",dotOpacityStr:"",hidden:!1,canTap:null,centered:null,selected:null,zLayer:null}))),(!s||v)&&u.wheelItems.length===c.length)for(let A=0;A<c.length;A++){const _=c[A],X=u.wheelItems[A],S=Ee(l,_.id);let D="";_.type==="semaphore"&&(S!=null&&S.value_color)?D=S.value_color:_.type==="numeric"&&Ie(_,S)&&(D=be(_,S.value_num)||""),X.dotColor!==D&&(X.dotColor=D,X.dotEl&&(X.dotEl.className=D?`cat-wheel-status-dot ${D}`:"cat-wheel-status-dot"))}o?He(d.activeCategoryIndex,{immediate:v}):s||Ne();const b=h.type==="numeric",y=b&&ve(l,h.id),T=b&&p&&p.value_num!==null&&p.value_num!==void 0&&Number(p.value_num)>0?Number(p.value_num):0,k=b?Ae(l,h.id):0,L=y?k/60:T,R=b?L>0?be(h,L):null:(p==null?void 0:p.value_color)||null;rn(r,R,{isNumeric:b,isChronoLive:y}),(w=r.timeBar)==null||w.classList.toggle("is-hidden",!b),(E=r.timeBar)==null||E.classList.toggle("is-running",y),(I=r.chronoFloorDock)==null||I.classList.toggle("is-retracted",!b),(q=r.chronoFloorBtn)==null||q.classList.toggle("is-running",y),(W=r.chronoFloorBtn)==null||W.setAttribute("aria-pressed",String(y)),($=r.chronoFloorBtn)==null||$.setAttribute("aria-label",y?"Metti in pausa cronometro":"Avvia cronometro"),r.chronoFloorBtn&&(r.chronoFloorBtn.disabled=!b),r.timePlus&&(r.timePlus.disabled=!b),yn(b,.51),b?((V=u.chronoSplitflap)!=null&&V.isFocused()||((ae=u.chronoSplitflap)==null||ae.setSeconds(k,{animate:!s}),(M=u.chronoSplitflap)==null||M.setInputValue(St(k),`${h.name} (${h.unit||"min"}) — tocca per modificare`)),(x=u.chronoSplitflap)==null||x.setRunning(y),sn(r,h,R),r.timeMinus&&(r.timeMinus.disabled=y?k<=0:T<=0)):(N=u.chronoSplitflap)!=null&&N.isFocused()&&u.chronoSplitflap.blur(),e&&n!==0&&Di(e,n),a&&(a==="signal"?(j({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1150}),J("left")):a==="cleared"?j({gazeX:-1.4,gazeY:0,headRot:-1.2,holdMs:700}):a==="cat-down"?j({gazeX:0,gazeY:1.5,headRot:2,holdMs:680}):a==="cat-up"?j({gazeX:0,gazeY:-1.5,headRot:-2,holdMs:680}):a==="day-left"?j({gazeX:-2.2,gazeY:0,headRot:-1.2,holdMs:620}):a==="day-right"&&j({gazeX:2.2,gazeY:0,headRot:1.2,holdMs:620}),Le())}function Bi(e){const n=oe.popoverEl,a=oe.popoverBackdrop;if(!n||!a)return;const i=d.selectedDate,o=ee();n.innerHTML=`
        <div class="popover-title">Categorie · ${U(Yn(i))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${o.map((g,v)=>{const b=Ee(i,g.id);let y="—";return g.type==="semaphore"&&(b!=null&&b.value_color)?y=`<span class="table-dot ${b.value_color}" style="width:11px;height:11px"></span>`:g.type==="numeric"&&Ie(g,b)&&(y=`<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${be(g,b.value_num)}" style="width:10px;height:10px"></span><span>${b.value_num} ${U(g.unit)}</span></span>`),`
                    <button class="cat-index-item ${v===d.activeCategoryIndex?"active":""}" data-pick-idx="${v}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${U(g.name)}</span>
                        </span>
                        <span class="cat-index-val">${y}</span>
                    </button>
                `}).join("")}
        </div>
    `,a.classList.remove("hidden"),n.classList.remove("hidden");const s=e.getBoundingClientRect(),r=n.getBoundingClientRect(),l=Math.max(8,window.innerWidth*.03),c=Math.max(10,window.innerHeight*.02),f=Math.max(6,window.innerHeight*.01),h=Math.max(l,Math.min(window.innerWidth-r.width-l,s.left));let p=s.bottom+f;p+r.height>window.innerHeight-c&&(p=Math.max(c,s.top-r.height-f)),n.style.left=`${(h/Math.max(1,window.innerWidth)*100).toFixed(2)}%`,n.style.top=`${(p/Math.max(1,window.innerHeight)*100).toFixed(2)}%`,n.querySelectorAll("[data-pick-idx]").forEach(g=>{g.addEventListener("click",()=>{const v=Number(g.dataset.pickIdx);ct(),ha(v)})})}function _i(){var l,c,f;const e=oe.modalBox;if(!e)return;const n=d.selectedDate,a=((l=tn(n))==null?void 0:l.note)||"";e.innerHTML=`
        <div class="modal-header">
            <h3>Nota serale · ${U(Yn(n))}</h3>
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
    `;let i=null;const o=document.getElementById("daily-note-modal-input"),s=document.getElementById("note-save-status"),r=async()=>{clearTimeout(i),i=null;try{const h=await Nn(d.user.id,n,o.value,!1);d.notes=d.notes.filter(p=>p.entry_date!==n),h?(d.notes.unshift(h),d.notesMap.set(n,h)):d.notesMap.delete(n),s&&(s.textContent="Salvata"),m.dirty.history=!0,d.activeTab==="today"&&se({})}catch{s&&(s.textContent="Errore salvataggio"),ke("Impossibile salvare la nota.")}};nn(()=>{i&&r()}),o==null||o.addEventListener("input",()=>{s&&(s.textContent="Salvataggio…"),clearTimeout(i),i=setTimeout(r,480)}),(c=document.getElementById("modal-close-btn"))==null||c.addEventListener("click",Me),(f=document.getElementById("note-done-btn"))==null||f.addEventListener("click",Me),o==null||o.focus()}async function Ge(e,n,{value_color:a,value_num:i,feedbackKind:o=null,silentFeedback:s=!1}){const r=a===null&&i==null,l=`${e}::${n}`,c=d.entries,f=d.entriesMap.get(l)||null,h=c.filter(g=>!(g.entry_date===e&&g.category_id===n));if(r)d.entriesMap.delete(l);else{const g={entry_date:e,category_id:n,value_color:a,value_num:i,is_demo:!1};h.unshift(g),d.entriesMap.set(l,g)}d.entries=h;const p=r?"cleared":"signal";if(!s){const g=o||(r?"clear":a?`lens-${a}`:"chrono-up");B(g)}d.activeTab==="today"&&u.mounted?(m.dirty.history=!0,se({reaction:p}),ft()):ce();try{r?await Ia(d.user.id,e,n):await Ea(d.user.id,{entry_date:e,category_id:n,value_color:a,value_num:i,is_demo:!1})}catch{d.entries=c,f?d.entriesMap.set(l,f):d.entriesMap.delete(l),d.activeTab==="today"&&u.mounted?(m.dirty.history=!0,se({}),ft()):ce(),B("warning"),ke("Errore di sincronizzazione con Supabase.")}}function et(e){return String(e).replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function xn(e){const[,n,a]=e.split("-");return`${Number(a)}/${Number(n)}`}function tt(e){return Number.isFinite(e)?Number.isInteger(e)?String(e):e.toFixed(1).replace(".",","):"—"}function kn(e,n){return e==="green"?"var(--sem-green)":e==="yellow"?"var(--sem-yellow)":e==="red"?"var(--sem-red)":n}function Pi(e,{category:n,dateSeries:a,entriesMap:i,chartType:o="line"}){if(!n){e.innerHTML='<div class="empty-state">Aggiungi una categoria a tempo dalle Impostazioni per vedere il grafico.</div>';return}const s=a.map((S,D)=>{const z=i.get(`${S}::${n.id}`),Y=z&&z.value_num!==null&&z.value_num!==void 0&&Number(z.value_num)>0?Number(z.value_num):null;return{dateStr:S,idx:D,value:Number.isFinite(Y)?Y:null}}),r=s.filter(S=>S.value!==null),l=r.length,c=r.map(S=>S.value),f=c.reduce((S,D)=>S+D,0),h=l>0?f/l:NaN,p=l>0?Math.min(...c):NaN,g=l>0?Math.max(...c):NaN;if(l===0){e.innerHTML=`
            <div class="empty-state">
                Nessun tempo registrato per <strong>${et(n.name)}</strong> in questo periodo.
            </div>
        `;return}const v=620,b=220,y={top:22,right:16,bottom:32,left:42},T=v-y.left-y.right,k=b-y.top-y.bottom,{yellowMin:L,greenMin:R}=je(n),P=Math.max(...c,R,1),C=Math.ceil(P*1.15),O=s.length,G=S=>O===1?y.left+T/2:y.left+S/(O-1)*T,w=S=>y.top+k-S/C*k,E=[0,.33,.66,1].map(S=>{const D=Math.round(C*S),z=w(D);return`
            <line x1="${y.left}" y1="${z}" x2="${v-y.right}" y2="${z}"
                  stroke="var(--border-subtle)" stroke-dasharray="${S===0?"0":"3 4"}"/>
            <text x="${y.left-8}" y="${z+4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${D}</text>
        `}).join(""),I=Math.max(1,Math.ceil(O/6)),q=s.map((S,D)=>D!==0&&D!==O-1&&D%I!==0?"":`<text x="${G(D)}" y="${b-8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${xn(S.dateStr)}</text>`).join(""),W=w(R),$=w(L),V=Math.abs($-W)>=15,ae=`
        <line x1="${y.left}" y1="${$}" x2="${v-y.right}" y2="${$}"
              stroke="var(--sem-yellow)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>
        ${V?`<text x="${v-y.right}" y="${$-4}" text-anchor="end"
              font-size="9.5" font-weight="600" fill="var(--sem-yellow)">Giallo ${L}</text>`:""}
        <line x1="${y.left}" y1="${W}" x2="${v-y.right}" y2="${W}"
              stroke="var(--sem-green)" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.82"/>
        <text x="${v-y.right}" y="${W-5}" text-anchor="end"
              font-size="10" font-weight="600" fill="var(--sem-green)">Verde ${R} ${et(n.unit)}</text>
    `,M=n.color||"#BD7052";let x="";if(o==="bar"){const S=Math.max(6,Math.min(28,T/Math.max(O,1)*.62));x=s.map((D,z)=>{if(D.value===null)return"";const Y=G(z),K=w(D.value),me=Math.max(3,y.top+k-K),ie=kn(be(n,D.value),M);return`
                <rect class="chart-hit" data-idx="${z}"
                      x="${Y-S/2}" y="${K}" width="${S}" height="${me}"
                      rx="${Math.min(6,S/2)}" fill="${ie}" opacity="0.9"/>
            `}).join("")}else{const S=r.map((ie,Se)=>`${Se===0?"M":"L"}${G(ie.idx).toFixed(1)},${w(ie.value).toFixed(1)}`).join(" "),D=r[0],z=r[r.length-1],Y=r.length>1?`${S} L${G(z.idx).toFixed(1)},${(y.top+k).toFixed(1)} L${G(D.idx).toFixed(1)},${(y.top+k).toFixed(1)} Z`:"",K=`grad_${n.id.replace(/[^a-zA-Z0-9]/g,"")}`,me=r.map(ie=>{const Se=kn(be(n,ie.value),M);return`
                <circle cx="${G(ie.idx)}" cy="${w(ie.value)}" r="5"
                        fill="var(--bg-canvas)" stroke="${Se}" stroke-width="2.8"/>
                <circle class="chart-hit" data-idx="${ie.idx}" cx="${G(ie.idx)}" cy="${w(ie.value)}"
                        r="16" fill="transparent" style="cursor:pointer"/>
            `}).join("");x=`
            <defs>
                <linearGradient id="${K}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${M}" stop-opacity="0.26"/>
                    <stop offset="100%" stop-color="${M}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${Y?`<path d="${Y}" fill="url(#${K})"/>`:""}
            ${r.length>1?`<path d="${S}" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:""}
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
                <div class="chart-stat-val">${tt(h)} <small>${et(n.unit)}</small></div>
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
    `;const N=e.querySelector(".chart-wrap"),A=e.querySelector(".chart-tooltip"),_=e.querySelector(".chart-svg"),X=S=>{const D=s[S];if(!D||D.value===null)return;const z=_.getBoundingClientRect(),Y=G(S)/v*z.width,K=w(D.value)/b*z.height,me=z.width*.16,ie=z.height*.15,Se=Math.max(me,Math.min(z.width-me,Y)),le=Math.max(ie,K);A.innerHTML=`<strong>${xn(D.dateStr)}</strong> · ${tt(D.value)} ${et(n.unit)}`,A.style.left=`${(Se/Math.max(1,z.width)*100).toFixed(2)}%`,A.style.top=`${(le/Math.max(1,z.height)*100).toFixed(2)}%`,A.classList.remove("hidden")};N.querySelectorAll(".chart-hit").forEach(S=>{const D=Number(S.dataset.idx);S.addEventListener("mouseenter",()=>X(D)),S.addEventListener("pointerdown",z=>{z.stopPropagation(),X(D)})}),N.addEventListener("mouseleave",()=>A.classList.add("hidden"))}function Fi(e,n){return n?e.type==="semaphore"?n.value_color||null:Ie(e,n)&&be(e,n.value_num)||null:null}function Oi(e){if(!e)return;const n=d.selectedDate;e.querySelectorAll("[data-open-day]").forEach(a=>{a.classList.toggle("is-selected",a.dataset.openDay===n)})}function Ni(e){var n;!e||e>de()||(De({playAudio:!1}),(n=u.splitflap)==null||n.blur(),d.selectedDate=e,B("day"),_e("today"))}function qi(e,n,a){const i=de(),o=d.selectedDate,s=d.notesMap;return e?a.map(r=>{var l,c;return{iso:r.iso,day:r.day,month:d.historyMonth,wk:Ht[r.weekday],isOdd:r.day%2===1,isToday:r.isToday,isFuture:r.isFuture,isSelected:r.iso===o,hasNote:!!((c=(l=s.get(r.iso))==null?void 0:l.note)!=null&&c.trim())}}):n.map(r=>{var c,f;const l=gt(r);return{iso:r,day:l.getDate(),month:l.getMonth(),wk:Ht[l.getDay()],isOdd:l.getDate()%2===1,isToday:r===i,isFuture:r>i,isSelected:r===o,hasNote:!!((f=(c=s.get(r))==null?void 0:c.note)!=null&&f.trim())}})}function Wi(e,n){return d.categories.filter(a=>a.archived?e.some(i=>!i.isFuture&&Ie(a,n.get(`${i.iso}::${a.id}`))):!0)}function zi({isMonth:e,dayItems:n,entriesMap:a}){const i=Wi(n,a);if(i.length===0)return`<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;const o=e?`style="--m-days:${n.length}"`:"";return`
        <div class="hist-matrix ${e?"is-month":"is-7d"}" ${o} role="region" aria-label="${e?"Storico mensile":"Ultimi 7 giorni"}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${i.map(s=>`
                    <div class="hist-habit-name ${s.archived?"is-archived":""}" title="${U(s.name)}${s.archived?" (archiviata)":""}">
                        <span class="hist-habit-text">${U(s.name)}</span>
                    </div>
                `).join("")}
            </div>

            <div class="hist-days-area">
                <div class="hist-days-head">
                    ${n.map(s=>`
                            <button type="button"
                                    class="${["hist-day-btn",s.isToday?"is-today":"",s.isFuture?"is-future":"",s.isSelected?"is-selected":"",s.hasNote?"has-note":"",e?s.isOdd?"is-odd":"is-even":""].filter(Boolean).join(" ")}"
                                    data-open-day="${s.iso}"
                                    ${s.isFuture?"disabled":""}
                                    title="Apri ${s.day} ${Gt[s.month]} nell'Habitat"
                                    aria-label="Apri ${s.day} ${Gt[s.month]} nell'Habitat">
                                ${e?"":`<span class="hist-day-wk">${s.wk}</span>`}
                                <span class="hist-day-num">${s.day}</span>
                            </button>
                        `).join("")}
                </div>

                ${i.map(s=>`
                    <div class="hist-dot-row" aria-label="${U(s.name)}">
                        ${n.map(r=>{const l=r.isFuture?null:a.get(`${r.iso}::${s.id}`),c=r.isFuture?null:Fi(s,l);return`
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${r.isFuture?"is-future":c||"empty"}" aria-hidden="true"></span>
                                </span>
                            `}).join("")}
                    </div>
                `).join("")}
            </div>
        </div>
    `}function Xi(e){const n=d.entriesMap,a=d.historyView==="month",i=de(),o=Pa(i,7),s=a?qa(d.historyYear,d.historyMonth):[],r=a&&Wa(d.historyYear,d.historyMonth),l=qi(a,o,s),c=a?s.filter(p=>!p.isFuture).map(p=>p.iso):o,f=d.categories.filter(p=>p.type!=="numeric"?!1:p.archived?c.some(g=>Ie(p,n.get(`${g}::${p.id}`))):!0),h=f.find(p=>p.id===d.chartCategoryId)||f[0]||null;if(h&&(d.chartCategoryId=h.id),e.innerHTML=`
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
                        <span class="hist-month-title">${Gn[d.historyMonth]} ${d.historyYear}</span>
                        ${r?"":'<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>'}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${r?"disabled":""}>›</button>
                </div>
            `:""}

            ${zi({isMonth:a,dayItems:l,entriesMap:n})}
        </section>

        ${f.length>0?`
            <!-- SEZIONE 2: ANDAMENTO CATEGORIE A TEMPO (INTEGRATO SULLA PARETE) -->
            <section class="chart-section" aria-label="Andamento categorie a tempo">
                <span class="hist-section-kicker">Andamento tempo</span>
                <div class="chart-controls">
                    <select id="chart-cat-select" class="select chart-select">
                        ${f.map(p=>`<option value="${U(p.id)}" ${p.id===(h==null?void 0:h.id)?"selected":""}>${U(p.name)}${p.unit?` (${U(p.unit)})`:""}${p.archived?" · archiviata":""}</option>`).join("")}
                    </select>
                    <div class="segmented">
                        <button class="seg-btn ${d.chartType==="line"?"active":""}" data-chart-type="line">Linea</button>
                        <button class="seg-btn ${d.chartType==="bar"?"active":""}" data-chart-type="bar">Barre</button>
                    </div>
                </div>
                <div id="quant-chart-mount"></div>
            </section>
        `:""}
    `,f.length>0){const p=document.getElementById("quant-chart-mount");Pi(p,{category:h,dateSeries:c.length>0?c:o,entriesMap:n,chartType:d.chartType})}Ui(a)}function Ui(e){var a,i,o,s;document.querySelectorAll("#pane-history [data-hist-view]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.histView;l!==d.historyView&&(d.historyView=l,B("toggle-on"),ce())})}),(a=document.getElementById("hist-prev-month"))==null||a.addEventListener("click",()=>{Pt(-1)&&(B("tick"),ce())}),(i=document.getElementById("hist-next-month"))==null||i.addEventListener("click",()=>{Pt(1)&&(B("tick"),ce())}),(o=document.getElementById("hist-today-month"))==null||o.addEventListener("click",()=>{const r=new Date;d.historyYear=r.getFullYear(),d.historyMonth=r.getMonth(),B("day"),ce()});const n=e?document.getElementById("hist-section"):null;if(n){let r=0,l=0;n.addEventListener("touchstart",c=>{c.touches.length===1&&(r=c.touches[0].clientX,l=c.touches[0].clientY)},{passive:!0}),n.addEventListener("touchend",c=>{if(c.changedTouches.length!==1)return;const f=c.changedTouches[0].clientX-r,h=c.changedTouches[0].clientY-l;if(Math.abs(f)>=48&&Math.abs(f)>Math.abs(h)*1.45){const p=f>0?-1:1;Pt(p)&&(B("tick"),ce())}},{passive:!0})}document.querySelectorAll("#pane-history [data-open-day]").forEach(r=>{r.addEventListener("click",()=>{r.disabled||Ni(r.dataset.openDay)})}),(s=document.getElementById("chart-cat-select"))==null||s.addEventListener("change",r=>{d.chartCategoryId=r.target.value,B("tick"),ce()}),document.querySelectorAll("#pane-history [data-chart-type]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.chartType;l!==d.chartType&&(d.chartType=l,B("toggle-on"),ce())})})}const Tn=new TextEncoder,Hi=(()=>{const e=new Uint32Array(256);for(let n=0;n<256;n++){let a=n;for(let i=0;i<8;i++)a=a&1?3988292384^a>>>1:a>>>1;e[n]=a>>>0}return e})();function Gi(e){let n=4294967295;for(let a=0;a<e.length;a++)n=Hi[(n^e[a])&255]^n>>>8;return(n^4294967295)>>>0}function ma(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Mn(e){let n=e+1,a="";for(;n>0;){const i=(n-1)%26;a=String.fromCharCode(65+i)+a,n=Math.floor((n-1)/26)}return a}function Vi(e){const n=[],a=[];let i=0;const o=0,s=23585;for(const v of e){const b=Tn.encode(v.name),y=typeof v.content=="string"?Tn.encode(v.content):v.content,T=Gi(y),k=y.length,L=new Uint8Array(30+b.length),R=new DataView(L.buffer);R.setUint32(0,67324752,!0),R.setUint16(4,20,!0),R.setUint16(6,2048,!0),R.setUint16(8,0,!0),R.setUint16(10,o,!0),R.setUint16(12,s,!0),R.setUint32(14,T,!0),R.setUint32(18,k,!0),R.setUint32(22,k,!0),R.setUint16(26,b.length,!0),R.setUint16(28,0,!0),L.set(b,30),n.push(L,y);const P=new Uint8Array(46+b.length),C=new DataView(P.buffer);C.setUint32(0,33639248,!0),C.setUint16(4,20,!0),C.setUint16(6,20,!0),C.setUint16(8,2048,!0),C.setUint16(10,0,!0),C.setUint16(12,o,!0),C.setUint16(14,s,!0),C.setUint32(16,T,!0),C.setUint32(20,k,!0),C.setUint32(24,k,!0),C.setUint16(28,b.length,!0),C.setUint16(30,0,!0),C.setUint16(32,0,!0),C.setUint16(34,0,!0),C.setUint16(36,0,!0),C.setUint32(38,0,!0),C.setUint32(42,i,!0),P.set(b,46),a.push(P),i+=L.length+y.length}const r=i;let l=0;for(const v of a)l+=v.length;const c=new Uint8Array(22),f=new DataView(c.buffer);f.setUint32(0,101010256,!0),f.setUint16(4,0,!0),f.setUint16(6,0,!0),f.setUint16(8,e.length,!0),f.setUint16(10,e.length,!0),f.setUint32(12,l,!0),f.setUint32(16,r,!0),f.setUint16(20,0,!0);const h=r+l+c.length,p=new Uint8Array(h);let g=0;for(const v of n)p.set(v,g),g+=v.length;for(const v of a)p.set(v,g),g+=v.length;return p.set(c,g),p}function Yi(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`}function ji({headers:e,rows:n}){const a=Math.max(1,e.length),i=n.length+1,s=`A1:${Mn(a-1)}${i}`,l=e.map((p,g)=>{let v=String(p??"").length;for(let b=0;b<n.length;b++){const y=n[b][g],k=String(y&&typeof y=="object"?y.v??"":y??"").split(`
`)[0].length;k>v&&(v=k)}return Math.max(10,Math.min(44,v+4))}).map((p,g)=>`<col min="${g+1}" max="${g+1}" width="${p}" customWidth="1"/>`).join(""),c=(p,g,v)=>{const b=`${Mn(p)}${g}`;if(v==null||v==="")return"";const y=typeof v=="object",T=y?v.v:v;if(T==null||T==="")return"";const k=y&&Number.isInteger(v.s)?v.s:0;if(typeof T=="number"&&Number.isFinite(T)){const P=y&&Number.isInteger(v.s)?v.s:3;return`<c r="${b}" s="${P}"><v>${T}</v></c>`}const L=ma(String(T)),R=/^\s|\s$|\n/.test(String(T))?' xml:space="preserve"':"";return`<c r="${b}" t="inlineStr" s="${k}"><is><t${R}>${L}</t></is></c>`},f=e.map((p,g)=>c(g,1,{v:String(p??""),s:1})).join(""),h=n.map((p,g)=>{const v=g+2,b=p.map((y,T)=>c(T,v,y)).join("");return`<row r="${v}">${b}</row>`}).join("");return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${s}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${l}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${f}</row>
    ${h}
  </sheetData>
  <autoFilter ref="${s}"/>
</worksheet>`}function Ki({sheetName:e="Oneto",headers:n=[],rows:a=[]}={}){const i=ma(String(e||"Oneto").replace(/[:\\/?*[\]]/g,"").slice(0,31)||"Oneto"),o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`,s=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,r=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${i}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;return Vi([{name:"[Content_Types].xml",content:o},{name:"_rels/.rels",content:s},{name:"xl/workbook.xml",content:r},{name:"xl/_rels/workbook.xml.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`},{name:"xl/styles.xml",content:Yi()},{name:"xl/worksheets/sheet1.xml",content:ji({headers:n,rows:a})}])}function Zi(e){const n=Ki(e);return new Blob([n],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}const ge={onReloadUserState:null,onSignedOut:null};let st=null;function Qi(e){Object.assign(ge,e)}const Ji={green:{v:"Verde",s:4},yellow:{v:"Giallo",s:5},red:{v:"Rosso",s:6}};function eo(){const e=d.entriesMap,n=d.notesMap,a=[...new Set([...d.entries.map(l=>l.entry_date),...d.notes.map(l=>l.entry_date)])].sort().reverse(),i=d.categories.filter(l=>!l.archived||a.some(c=>Ie(l,e.get(`${c}::${l.id}`)))),o=["Data","Giorno",...i.map(l=>{const c=l.type==="numeric"&&l.unit?`${l.name} (${l.unit})`:l.name;return l.archived?`${c} [arch.]`:c}),"Nota"],s=a.map(l=>{var g;const c=gt(l),f=Hn[c.getDay()]||"",h=i.map(v=>{const b=e.get(`${l}::${v.id}`);if(!b)return null;if(v.type==="semaphore")return Ji[b.value_color]||null;const y=b.value_num!==null&&b.value_num!==void 0?Number(b.value_num):NaN;return Number.isFinite(y)&&y>0?{v:y,s:3}:null}),p=(((g=n.get(l))==null?void 0:g.note)||"").trim();return[{v:l,s:2},{v:f,s:2},...h,p?{v:p,s:0}:null]}),r=Zi({sheetName:"Oneto",headers:o,rows:s});Va(r,`oneto-${d.profile.slug}-${de()}.xlsx`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),B("confirm"),ke("Tabella Excel esportata.")}function Sn(e){const n=e.type==="numeric"?je(e):null;return`${e.type==="semaphore"?"Semaforo":`A tempo (${U(e.unit||"min")} · G ${n.yellowMin} · V ${n.greenMin})`} · ${e.frequency==="daily"?"Quotidiana":"Flessibile"}`}function to(e){st&&(st(),st=null);const n=d.settings,a=ee(),i=jn(),o=!!d.showArchivedSettings&&i.length>0,s=p=>`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,r='<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>',l=s('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'),c=s('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),f=s('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),h=s('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');e.innerHTML=`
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
                                <div class="cat-manage-sub">${Sn(p)}</div>
                            </div>
                            <div class="cat-manage-actions">
                                <button type="button" class="mini-icon-btn" data-edit-cat-id="${U(p.id)}" title="Modifica" aria-label="Modifica ${U(p.name)}">${f}</button>
                                <button type="button" class="mini-icon-btn" data-archive-cat-id="${U(p.id)}" title="Archivia" aria-label="Archivia ${U(p.name)}">${l}</button>
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${U(p.id)}" title="Elimina" aria-label="Elimina ${U(p.name)}">${h}</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            `}

            ${i.length>0?`
                <div class="archived-block">
                    <button type="button" id="toggle-archived-btn" class="archived-toggle-btn ${o?"is-open":""}"
                            aria-expanded="${o}">
                        <span>Archiviate (${i.length})</span>
                        <svg class="archived-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9"/>
                        </svg>
                    </button>

                    ${o?`
                        <div class="archived-list" role="list">
                            ${i.map(p=>`
                                <div class="cat-manage-item is-archived" role="listitem">
                                    <div class="cat-manage-info">
                                        <div class="cat-manage-title">${U(p.name)}</div>
                                        <div class="cat-manage-sub">${Sn(p)}</div>
                                    </div>
                                    <div class="cat-manage-actions">
                                        <button type="button" class="restore-cat-btn" data-restore-cat-id="${U(p.id)}" aria-label="Ripristina ${U(p.name)}">
                                            ${c}
                                            <span>Ripristina</span>
                                        </button>
                                        <button type="button" class="mini-icon-btn danger" data-del-cat-id="${U(p.id)}" title="Elimina definitivamente" aria-label="Elimina ${U(p.name)}">${h}</button>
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
    `,ao()}async function En(e){var r;const a=((r=ee()[d.activeCategoryIndex])==null?void 0:r.id)||null,i=jn(),o=[...e,...i].map((l,c)=>({...l,sort_order:c+1})),s=d.categories;if(d.categories=o,a){const l=e.findIndex(c=>c.id===a);l>=0&&(d.activeCategoryIndex=l)}ce();try{await On(d.user.id,d.categories)}catch{d.categories=s,ce(),B("warning"),ke("Impossibile salvare il nuovo ordine.")}}async function In(e,n){var h;const a=d.categories.find(p=>p.id===e);if(!a||!!a.archived===n)return;const i=d.categories,s=((h=ee()[d.activeCategoryIndex])==null?void 0:h.id)||null,r={...a,archived:n},l=d.categories.filter(p=>p.id!==e&&!p.archived),c=d.categories.filter(p=>p.id!==e&&!!p.archived);n?c.unshift(r):l.push(r);const f=[...l,...c].map((p,g)=>({...p,sort_order:g+1}));if(d.categories=f,s&&s!==e){const p=l.findIndex(g=>g.id===s);d.activeCategoryIndex=p>=0?p:Math.max(0,Math.min(d.activeCategoryIndex,l.length-1))}else d.activeCategoryIndex=Math.max(0,Math.min(d.activeCategoryIndex,l.length-1));c.length===0&&(d.showArchivedSettings=!1),B(n?"toggle-off":"confirm"),ce();try{const p=f.find(g=>g.id===e)||r;await Fn(d.user.id,p),await On(d.user.id,f),ke(n?`"${a.name}" archiviata. Lo storico resta intatto.`:`"${a.name}" ripristinata nell'Habitat.`)}catch{d.categories=i,ce(),B("warning"),ke("Errore di sincronizzazione con Supabase.")}}function no(e){if(!e)return;const n=Array.from(e.querySelectorAll(".cat-manage-item"));if(n.length<=1)return;n.forEach((o,s)=>{const r=o.querySelector("[data-drag-handle]");r==null||r.addEventListener("keydown",async l=>{if(l.key!=="ArrowUp"&&l.key!=="ArrowDown")return;l.preventDefault();const c=l.key==="ArrowUp"?-1:1,f=s+c,h=ee();if(f<0||f>=h.length)return;const p=[...h];[p[s],p[f]]=[p[f],p[s]],B("drag-step"),await En(p)})});let a=null;const i=o=>{var G,w,E;if(o.pointerType==="mouse"&&o.button!==0)return;const s=(w=(G=o.target).closest)==null?void 0:w.call(G,"[data-drag-handle]");if(!s)return;const r=s.closest(".cat-manage-item");if(!r)return;const l=Array.from(e.querySelectorAll(".cat-manage-item")),c=l.indexOf(r);if(c<0||l.length<=1)return;o.preventDefault();try{(E=s.setPointerCapture)==null||E.call(s,o.pointerId)}catch{}const f=l.map(I=>I.getBoundingClientRect()),h=f[c].height||54,p=f.map(I=>I.top+I.height/2),g=o.clientY,v=f[0].top-f[c].top-8,b=f[f.length-1].bottom-f[c].bottom+8;e.classList.add("is-reordering"),r.classList.add("is-dragging"),B("drag-grab");let y=c,T=0,k=null;const L=()=>{if(k=null,!a)return;const I=Math.max(v,Math.min(b,T));r.style.transform=`translate3d(0, ${I.toFixed(1)}px, 0) scale(1.015)`;const q=p[c]+I;let W=c;if(I<0)for(let $=c-1;$>=0;$--)q<p[$]&&(W=$);else if(I>0)for(let $=c+1;$<p.length;$++)q>p[$]&&(W=$);if(W!==y){y=W,B("drag-step");for(let $=0;$<l.length;$++){if($===c)continue;let V=0;c<y&&$>c&&$<=y?V=-h:c>y&&$>=y&&$<c&&(V=h),l[$].style.transform=V?`translate3d(0, ${V.toFixed(1)}px, 0)`:""}}},R=I=>{!a||I.pointerId!==a.pointerId||(I.preventDefault(),T=I.clientY-g,k||(k=requestAnimationFrame(L)))},P=async(I=!1)=>{var W;if(!a)return;const q=y;k&&(cancelAnimationFrame(k),k=null),window.removeEventListener("pointermove",R),window.removeEventListener("pointerup",C),window.removeEventListener("pointercancel",O);try{(W=s.releasePointerCapture)==null||W.call(s,a.pointerId)}catch{}a=null,st=null,e.classList.remove("is-reordering"),r.classList.remove("is-dragging");for(const $ of l)$.style.transform="";if(!I&&q!==c){const $=ee();if(c<$.length&&q<$.length){const V=[...$],[ae]=V.splice(c,1);V.splice(q,0,ae),B("drag-drop"),await En(V)}}},C=I=>{!a||I.pointerId!==a.pointerId||P(!1)},O=I=>{!a||I.pointerId!==a.pointerId||P(!0)};a={pointerId:o.pointerId},st=()=>P(!0),window.addEventListener("pointermove",R,{passive:!1}),window.addEventListener("pointerup",C),window.addEventListener("pointercancel",O)};e.addEventListener("pointerdown",i)}function ao(){var i,o,s,r;(i=document.getElementById("add-cat-btn"))==null||i.addEventListener("click",()=>{B("action"),Ln(null)}),no(document.getElementById("active-cats-list")),document.querySelectorAll("#pane-settings [data-edit-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(f=>f.id===l.dataset.editCatId);c&&(B("action"),Ln(c))})}),document.querySelectorAll("#pane-settings [data-archive-cat-id]").forEach(l=>{l.addEventListener("click",()=>{In(l.dataset.archiveCatId,!0)})}),document.querySelectorAll("#pane-settings [data-restore-cat-id]").forEach(l=>{l.addEventListener("click",()=>{In(l.dataset.restoreCatId,!1)})}),(o=document.getElementById("toggle-archived-btn"))==null||o.addEventListener("click",()=>{d.showArchivedSettings=!d.showArchivedSettings,B(d.showArchivedSettings?"toggle-on":"toggle-off"),ce()}),document.querySelectorAll("#pane-settings [data-del-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(f=>f.id===l.dataset.delCatId);c&&(B("warning"),io({title:`Elimina "${c.name}"`,message:"Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.",confirmLabel:"Elimina",danger:!0,onConfirm:async()=>{var f;B("clear"),await Sa(d.user.id,c.id),await((f=ge.onReloadUserState)==null?void 0:f.call(ge)),ce(),ke("Abitudine eliminata.")}}))})});const e=document.getElementById("set-theme-switch");e==null||e.addEventListener("click",async()=>{const l=d.settings.theme==="light"?"dark":"light",c=l!=="light";d.settings.theme=l,Kn(l),e.classList.toggle("on",c),e.setAttribute("aria-checked",String(c)),B(c?"toggle-on":"toggle-off");try{await Ut(d.user.id,{theme:l})}catch{}});const n=document.getElementById("set-sound-switch");n==null||n.addEventListener("click",async()=>{const l=!d.settings.sound_enabled;d.settings.sound_enabled=l,n.classList.toggle("on",l),n.setAttribute("aria-checked",String(l)),l&&B("toggle-on");try{await Ut(d.user.id,{sound_enabled:l})}catch{}});const a=document.getElementById("set-tech-marks-switch");a==null||a.addEventListener("click",()=>{const l=!lt();Xa(l),a.classList.toggle("on",l),a.setAttribute("aria-checked",String(l)),B(l?"toggle-on":"toggle-off")}),(s=document.getElementById("settings-logout-btn"))==null||s.addEventListener("click",async()=>{var l;B("action"),await Ra(),d.authenticated=!1,d.user=null,d.profile=null,d.profiles=await Aa(),(l=ge.onSignedOut)==null||l.call(ge)}),(r=document.getElementById("export-excel-btn"))==null||r.addEventListener("click",eo)}function Ln(e){const n=oe.modalBox;if(!n)return;const a=!!e,i=e||{id:`cat_${Date.now()}`,name:"",icon:"●",type:"semaphore",frequency:"daily",unit:"min",quick_chips:[15,30],target:30,color:"#BD7052",sort_order:ee().length+1,archived:!1},{yellowMin:o,greenMin:s}=je(i);n.innerHTML=`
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
                        <input id="cat-target-yellow" class="input" type="number" min="1" step="any" value="${o}" placeholder="15">
                    </div>
                    <div class="field">
                        <label for="cat-target-green">Target Verde (da)</label>
                        <input id="cat-target-green" class="input" type="number" min="2" step="any" value="${s}" placeholder="30">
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
    `,nn();const r=document.getElementById("cat-type"),l=document.getElementById("quant-extra-fields"),c=document.getElementById("cat-target-yellow"),f=document.getElementById("cat-target-green"),h=document.getElementById("cat-unit"),p=document.getElementById("cat-target-preview"),g=()=>{if(!p)return;const v=Math.max(1,Number(c==null?void 0:c.value)||15),b=Math.max(v+1,Number(f==null?void 0:f.value)||v*2),y=U(((h==null?void 0:h.value)||"min").trim()||"min");p.innerHTML=`
            <span class="target-band"><i class="target-dot red"></i>&lt; ${v} ${y}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${v}–${b-1} ${y}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${b} ${y}</span>
        `};g(),r.addEventListener("change",()=>{l.classList.toggle("hidden",r.value!=="numeric"),B("tick")}),c==null||c.addEventListener("input",g),f==null||f.addEventListener("input",g),h==null||h.addEventListener("input",g),document.getElementById("modal-close-btn").addEventListener("click",Me),document.getElementById("modal-cancel-btn").addEventListener("click",Me),document.getElementById("cat-form").addEventListener("submit",async v=>{var P;v.preventDefault();const b=r.value==="numeric",y=Number(c.value),T=Number(f.value),k=Number.isFinite(y)&&y>=1?y:15,L=Number.isFinite(T)&&T>k?T:k+We,R={id:i.id,name:document.getElementById("cat-name").value.trim().slice(0,_t),icon:i.icon||"●",type:r.value,frequency:document.getElementById("cat-freq").value,unit:b?h.value.trim()||"min":"",step:b?We:1,target:b?L:null,color:document.getElementById("cat-color").value||"#BD7052",quick_chips:b?[k,L]:[],sort_order:i.sort_order,archived:!!i.archived};Me(),B("confirm"),await Fn(d.user.id,R),await((P=ge.onReloadUserState)==null?void 0:P.call(ge)),ce(),ke(a?"Abitudine aggiornata.":"Abitudine aggiunta.")})}function io({title:e,message:n,confirmLabel:a="Conferma",danger:i=!1,onConfirm:o}){const s=oe.modalBox;s&&(s.innerHTML=`
        <div class="modal-header">
            <h3>${U(e)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${U(n)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${i?"btn-danger":"btn-primary"}" style="flex:1">${U(a)}</button>
        </div>
    `,nn(),document.getElementById("modal-close-btn").addEventListener("click",Me),document.getElementById("modal-cancel-btn").addEventListener("click",Me),document.getElementById("modal-confirm-btn").addEventListener("click",async()=>{Me(),await o()}))}gi({mountHabitat:Li,updateHabitat:se,teardownHabitat:Ii,flushHabitatNote:De,renderHistory:Xi,syncHistorySelectedDay:Oi,renderSettings:to});Qi({onReloadUserState:cn,onSignedOut:()=>It()});Ga();function An(e,n=12e3,a="Timeout connessione a Supabase."){let i=null;return Promise.race([e.finally(()=>clearTimeout(i)),new Promise((o,s)=>{i=setTimeout(()=>s(new Error(a)),n)})])}async function ga(){var e;if(typeof window<"u"&&(window.__onetoBooted=!0),Ha(),!Cn()){oo();return}try{const n=await An(La(),12e3,"Supabase non risponde. Controlla la connessione e riprova.");n.authenticated?(d.authenticated=!0,d.user=n.user,d.profile=n.profile,await An(cn(),12e3,"Caricamento dati troppo lento. Riprova."),aa()):(d.authenticated=!1,d.profiles=n.profiles,It())}catch(n){console.error(n),document.body.classList.remove("mode-habitat");const a=oe.rootEl;if(!a)return;a.classList.remove("has-shell"),a.innerHTML=`
            <div class="login-screen">
                <div class="login-hero">
                    ${Lt(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${U(n.message||"Impossibile raggiungere Supabase.")}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `,(e=document.getElementById("retry-boot-btn"))==null||e.addEventListener("click",ga)}}async function cn(){const e=await Pn(d.user.id);d.settings=e.settings,d.categories=e.categories,d.entries=e.entries,d.notes=e.notes,za(),Kn(d.settings.theme);const n=ee();d.activeCategoryIndex>=n.length&&(d.activeCategoryIndex=Math.max(0,n.length-1));const a=n.find(i=>i.type==="numeric")||d.categories.find(i=>i.type==="numeric");(!d.chartCategoryId||!d.categories.some(i=>i.id===d.chartCategoryId))&&(d.chartCategoryId=a?a.id:null)}function oo(){document.body.classList.remove("mode-habitat");const e=oe.rootEl;e&&(e.classList.remove("has-shell"),e.innerHTML=`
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
    `)}function It(e=""){na(),document.body.classList.remove("mode-habitat");const n=oe.rootEl;if(!n)return;n.classList.remove("has-shell");const a=d.profiles.find(o=>o.slug===d.selectedLoginSlug)||null;n.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Lt(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${d.profiles.map(o=>`
                    <button class="profile-card ${o.slug===d.selectedLoginSlug?"selected":""}"
                            data-slug="${U(o.slug)}">
                        <div class="profile-avatar-lg" style="background:${U(o.avatar_color)}">
                            ${U(o.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${U(o.display_name)}</div>
                        <span class="status-badge ${o.activated?"":"new"}">
                            ${o.activated?"Accedi":"Primo accesso"}
                        </span>
                    </button>
                `).join("")}
            </div>

            ${a?so(a,e):""}
        </div>
    `,n.querySelectorAll(".profile-card").forEach(o=>{o.addEventListener("click",()=>{d.selectedLoginSlug=o.dataset.slug,It(),setTimeout(()=>{var s;return(s=document.getElementById("auth-password"))==null?void 0:s.focus()},50)})});const i=document.getElementById("auth-form");i&&a&&i.addEventListener("submit",async o=>{var c;o.preventDefault();const s=document.getElementById("auth-submit-btn"),r=document.getElementById("auth-password").value,l=((c=document.getElementById("auth-confirm"))==null?void 0:c.value)||"";s.disabled=!0,s.textContent="Accesso in corso…";try{const f=a.activated?await $a(a.slug,r):await Ca(a.slug,r,l);d.authenticated=!0,d.user=f.user,d.profile=f.profile,d.selectedLoginSlug=null,await cn(),aa(),ke(`Bentornato, ${d.profile.display_name}`)}catch(f){It(f.message)}})}function so(e,n){const a=!e.activated;return`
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
    `}ga();
