(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function a(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=a(i);fetch(i.href,s)}})();const ye={APP_VERSION:"1.0.0",SCHEMA_VERSION:2,SUPABASE_URL:"https://orgkaqcxqgrxmcvvatxc.supabase.co",SUPABASE_ANON_KEY:"sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO",INTERNAL_EMAIL_DOMAIN:"oneto.local"};function Cn(){return ye.SUPABASE_URL.startsWith("https://")&&!ye.SUPABASE_URL.includes("INSERISCI_QUI")&&!0&&ye.SUPABASE_ANON_KEY.length>20&&!ye.SUPABASE_ANON_KEY.includes("INSERISCI_QUI")}const ya=[{id:"cat_sonno",name:"Sonno & Riposo",icon:"🌙",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#818CF8",sort_order:1},{id:"cat_energia",name:"Energia & Focus",icon:"⚡",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#F59E0B",sort_order:2},{id:"cat_alimentazione",name:"Alimentazione",icon:"🥗",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#34D399",sort_order:3},{id:"cat_lettura",name:"Lettura / Studio",icon:"📖",type:"numeric",frequency:"daily",unit:"min",step:5,quick_chips:[15,30],target:30,color:"#60A5FA",sort_order:4},{id:"cat_sport",name:"Sport / Movimento",icon:"🏃",type:"numeric",frequency:"flexible",unit:"min",step:5,quick_chips:[20,45],target:45,color:"#46B882",sort_order:5},{id:"cat_tempo_me",name:"Tempo per me",icon:"🌿",type:"semaphore",frequency:"flexible",unit:"",step:1,quick_chips:[],target:null,color:"#D98A6C",sort_order:6}],$n=ye.SCHEMA_VERSION,Xt="__arch__:",Mt={schema_version:$n,theme:"light",sound_enabled:!0,reminder_enabled:!0,reminder_time:"21:30",reminder_personality:"gentile",demo_active:!1};function Ze(e){const n=(e==null?void 0:e.target)!==null&&(e==null?void 0:e.target)!==void 0&&(e==null?void 0:e.target)!==""&&Number.isFinite(Number(e.target))&&Number(e.target)>0?Number(e.target):null,a=Array.isArray(e==null?void 0:e.quick_chips)?e.quick_chips.map(Number).filter(s=>Number.isFinite(s)&&s>0):[];let o=n,i=null;return a.length===2&&a[0]<a[1]&&(i=a[0],o===null&&(o=a[1])),o===null&&(o=30),(i===null||i>=o)&&(i=Math.max(1,Math.round(o*.5))),{yellowMin:i,greenMin:o}}function be(e,n){if(n==null||n==="")return null;const a=Number(n);if(!Number.isFinite(a)||a<=0)return null;const{yellowMin:o,greenMin:i}=Ze(e);return a>=i?"green":a>=o?"yellow":"red"}function ct(e,n=0){const a=e.type==="numeric"?"numeric":"semaphore",o=e.frequency==="flexible"?"flexible":"daily",i=a==="numeric"?5:1,{yellowMin:s,greenMin:r}=a==="numeric"?Ze(e):{yellowMin:null,greenMin:null},l=String(e.icon||"").trim(),c=l.startsWith(Xt),f=c?l.slice(Xt.length).trim():l,m=typeof e.archived=="boolean"?e.archived:c;return{id:String(e.id||`cat_${Date.now()}_${n}`),name:String(e.name||"Nuova abitudine").trim(),icon:f||(a==="numeric"?"📊":"●"),type:a,frequency:o,unit:a==="numeric"?String(e.unit||"min").trim():"",step:i,quick_chips:a==="numeric"?[s,r]:[],target:a==="numeric"?r:null,color:String(e.color||"#60A5FA"),sort_order:Number.isFinite(Number(e.sort_order))?Number(e.sort_order):n+1,archived:m}}const dn={1:e=>(e.settings={...Mt,...e.settings||{},schema_version:1},e.categories=(e.categories||[]).map((n,a)=>ct(n,a)).sort((n,a)=>n.sort_order-a.sort_order),e),2:e=>(e.categories=(e.categories||[]).map((n,a)=>ct(n,a)).sort((n,a)=>n.sort_order-a.sort_order),e.settings={...Mt,...e.settings||{},schema_version:2},e)};function va(e){const n={settings:{...Mt,...e.settings||{}},categories:Array.isArray(e.categories)?[...e.categories]:[],entries:Array.isArray(e.entries)?[...e.entries]:[],notes:Array.isArray(e.notes)?[...e.notes]:[]};let o=Number(n.settings.schema_version)||0,i=!1;for(;o<$n;){const s=o+1;typeof dn[s]=="function"&&dn[s](n),o=s,n.settings.schema_version=o,i=!0}return n.categories=n.categories.map((s,r)=>ct(s,r)).sort((s,r)=>s.sort_order-r.sort_order),{state:n,migrated:i}}let Ft=null,xt=null;function ba(e){if(!e)return!1;const n=String(e.message||"").toLowerCase();return e.code==="PGRST204"||n.includes("archived")&&(n.includes("column")||n.includes("schema"))}function wa(e,n,a,o){const i=ct(n,a);if(o)return{user_id:e,...i};const{archived:s,...r}=i;return{user_id:e,...r,icon:s?`${Xt}${i.icon}`:i.icon}}async function Jt(e,n,a,{single:o=!1,ignoreDuplicates:i=!1}={}){const s=xt!==!1,r=f=>a.map((m,p)=>wa(n,m,m.sort_order??p,f)),l=async f=>{const m=o?r(f)[0]:r(f);let p=e.from("categories").upsert(m,{onConflict:"user_id,id",...i?{ignoreDuplicates:!0}:{}});return o&&(p=p.select().single()),p};let c=await l(s);if(c.error&&s&&ba(c.error)?(xt=!1,c=await l(!1)):!c.error&&s&&(xt=!0),c.error)throw c.error;return c.data}function ue(){if(!Cn())throw new Error("Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.");if(!Ft){if(!window.supabase||typeof window.supabase.createClient!="function")throw new Error("SDK Supabase non caricato. Verifica la connessione internet.");Ft=window.supabase.createClient(ye.SUPABASE_URL,ye.SUPABASE_ANON_KEY,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})}return Ft}async function Rn(){const e=ue(),{data:n,error:a}=await e.rpc("get_public_profiles");if(a)throw a;return n||[]}async function xa(e,n){const a=ue(),{data:o,error:i}=await a.auth.signUp({email:e,password:n});if(i)throw i;return o}async function Dn(e,n){const a=ue(),{data:o,error:i}=await a.auth.signInWithPassword({email:e,password:n});if(i)throw i;return o}async function ka(e){const n=ue(),{data:a,error:o}=await n.rpc("activate_profile",{p_slug:e});if(o)throw o;return Array.isArray(a)?a[0]:a}async function Ta(){const e=ue(),{data:n,error:a}=await e.auth.getSession();if(a)throw a;return n.session}async function Bn(e){const n=ue(),{data:a,error:o}=await n.from("app_profiles").select("slug, display_name, avatar_color, activated").eq("user_id",e).maybeSingle();if(o)throw o;return a}async function Ma(){const e=ue(),{error:n}=await e.auth.signOut();if(n)throw n}async function _n(e){const n=ue(),{error:a}=await n.from("user_settings").upsert({user_id:e,...Mt,updated_at:new Date().toISOString()},{onConflict:"user_id",ignoreDuplicates:!0});if(a)throw a;const{count:o,error:i}=await n.from("categories").select("id",{count:"exact",head:!0}).eq("user_id",e);if(i)throw i;(!o||o===0)&&await Jt(n,e,ya,{ignoreDuplicates:!0})}async function Fn(e){const n=ue(),[a,o,i,s]=await Promise.all([n.from("user_settings").select("*").eq("user_id",e).maybeSingle(),n.from("categories").select("*").eq("user_id",e).order("sort_order",{ascending:!0}),n.from("daily_entries").select("*").eq("user_id",e).order("entry_date",{ascending:!1}),n.from("daily_notes").select("*").eq("user_id",e).order("entry_date",{ascending:!1})]);if(a.error)throw a.error;if(o.error)throw o.error;if(i.error)throw i.error;if(s.error)throw s.error;if(!a.data)return await _n(e),Fn(e);Array.isArray(o.data)&&o.data.length>0&&(xt=Object.prototype.hasOwnProperty.call(o.data[0],"archived"));const{state:r,migrated:l}=va({settings:a.data,categories:o.data||[],entries:i.data||[],notes:s.data||[]});if(l)try{await Ut(e,{schema_version:r.settings.schema_version})}catch(c){console.warn("Aggiornamento schema_version rimandato:",c)}return r}async function Ut(e,n){const a=ue(),{data:o,error:i}=await a.from("user_settings").upsert({user_id:e,...n,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select().single();if(i)throw i;return o}async function Pn(e,n){const a=ue(),o=await Jt(a,e,[n],{single:!0});return ct(o,o.sort_order)}async function On(e,n){const a=ue(),o=n.map((i,s)=>({...i,sort_order:s+1}));await Jt(a,e,o)}async function Sa(e,n){const a=ue(),{error:o}=await a.from("categories").delete().eq("user_id",e).eq("id",n);if(o)throw o}async function Ea(e,{entry_date:n,category_id:a,value_color:o=null,value_num:i=null,is_demo:s=!1}){const r=ue(),{data:l,error:c}=await r.from("daily_entries").upsert({user_id:e,entry_date:n,category_id:a,value_color:o,value_num:i,is_demo:s,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date,category_id"}).select().single();if(c)throw c;return l}async function Ia(e,n,a){const o=ue(),{error:i}=await o.from("daily_entries").delete().eq("user_id",e).eq("entry_date",n).eq("category_id",a);if(i)throw i}async function Nn(e,n,a,o=!1){const i=ue(),s=a.trim();if(!s){const{error:c}=await i.from("daily_notes").delete().eq("user_id",e).eq("entry_date",n);if(c)throw c;return null}const{data:r,error:l}=await i.from("daily_notes").upsert({user_id:e,entry_date:n,note:s,is_demo:o,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date"}).select().single();if(l)throw l;return r}function qn(e){return`${String(e).trim().toLowerCase()}@${ye.INTERNAL_EMAIL_DOMAIN}`}async function La(){const e=await Ta();if(!e||!e.user)return{authenticated:!1,profiles:await Rn()};let n=await Bn(e.user.id);if(!n){const a=(e.user.email||"Utente").split("@")[0];n={slug:a,display_name:a.charAt(0).toUpperCase()+a.slice(1),avatar_color:"#D98A6C",activated:!0}}return{authenticated:!0,user:e.user,profile:n}}async function Aa(){return Rn()}async function Ca(e,n,a){if(!n||n.length<6)throw new Error("La password deve avere almeno 6 caratteri.");if(n!==a)throw new Error("Le due password non coincidono.");const o=qn(e);let i;try{i=await xa(o,n)}catch(r){if(r.message&&r.message.toLowerCase().includes("already registered"))i=await Dn(o,n);else throw new Error(Wn(r))}if(!(i!=null&&i.user))throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');const s=await ka(e);return await _n(i.user.id),{user:i.user,profile:s}}async function $a(e,n){if(!n)throw new Error("Inserisci la tua password personale.");const a=qn(e);try{const o=await Dn(a,n),i=await Bn(o.user.id);return{user:o.user,profile:i||{slug:e,display_name:e.charAt(0).toUpperCase()+e.slice(1),avatar_color:"#D98A6C",activated:!0}}}catch(o){throw new Error(Wn(o))}}async function Ra(){await Ma()}function Wn(e){const n=((e==null?void 0:e.message)||"").toLowerCase();return n.includes("invalid login credentials")?"Password non corretta. Riprova.":n.includes("password should be at least")?"Usa almeno 6 caratteri per la password.":n.includes("rate limit")?"Troppi tentativi ravvicinati: attendi un minuto.":(e==null?void 0:e.message)||"Errore durante l'accesso."}function zn(e){return`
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
    `}function Ct(e=82){const n=`oa_${e}`;return`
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
    </svg>`}const Xe=5,Pt=22,xe=["today","history","settings"],je=.185,_a=.235,Un=.24,Gt=["D","L","M","M","G","V","S"],Gn=["dom","lun","mar","mer","gio","ven","sab"],Ht=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],Hn=["GENNAIO","FEBBRAIO","MARZO","APRILE","MAGGIO","GIUGNO","LUGLIO","AGOSTO","SETTEMBRE","OTTOBRE","NOVEMBRE","DICEMBRE"];function Yn(e){const n=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),o=String(e.getDate()).padStart(2,"0");return`${n}-${a}-${o}`}function de(){return Yn(new Date)}function vt(e){return new Date(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))}function $t(e,n){const a=vt(e);return a.setDate(a.getDate()+n),Yn(a)}function Fa(e,n){const a=[];for(let o=n-1;o>=0;o--)a.push($t(e,-o));return a}function Vn(e){const n=de();if(e===n)return"Oggi";if(e===$t(n,-1))return"Ieri";const a=vt(e);return`${Gn[a.getDay()]} ${a.getDate()} ${Ht[a.getMonth()]}`}function Pa(e){const n=Number(e.slice(5,7))-1;return`${Hn[n]||""} ${e.slice(0,4)}`}function Oa(e){return Gt[vt(e).getDay()]}function Na(e){return String(Number(e.slice(8,10)))}function qa(e,n){const a=de(),o=new Date(e,n+1,0).getDate(),i=`${e}-${String(n+1).padStart(2,"0")}`,s=[];for(let r=1;r<=o;r++){const l=`${i}-${String(r).padStart(2,"0")}`,c=new Date(e,n,r).getDay();s.push({iso:l,day:r,weekday:c,isMonday:c===1&&r>1,isToday:l===a,isFuture:l>a})}return s}function Wa(e,n){const a=new Date;return e===a.getFullYear()&&n===a.getMonth()}const h={mounted:!1,shellEl:null,trackEl:null,wallConcreteEl:null,floorTrackEl:null,tilesEl:null,activeBarEl:null,tileBtns:[],panes:{today:null,history:null,settings:null},paneList:[],dirty:{history:!0,settings:!0},tileW:120,lastActiveBtnIdx:-1,isGliding:!1,tabPos:0,tabTarget:0,tabVel:0,tabRafId:null,tabLastTs:0,scrubRafId:null,scrubActive:!1,suppressTileClick:!1,idleWarmId:null,idleWarmIsRic:!1,cleanupListeners:[]},t={mounted:!1,layerEl:null,walker:null,dodgeEl:null,leanEl:null,spriteBtn:null,headPivot:null,pupils:[],earLeft:null,earRight:null,stageW:390,walkerW:96,spotRatioByTab:[.78,.72,.68],x:.65,targetX:.65,targetTab:0,walking:!1,isTravel:!1,dir:0,visibleSpeed:_a,offscreenSpeed:Un,peekX:null,peekDone:!1,isPeeking:!1,lastTripPeeked:!1,lastMood:"",lastTapKind:"",lastArrivalKind:"",lastTs:0,walkRafId:null,wakeTimer:null,startTimer:null,peekTimer:null,peekBlinkTimer:null,tapStrollTimer:null,lookTimer:null,happyTimer:null,isOffscreen:!1,visibleWalkActive:!1,visibleWalkDir:0,blinkTimer:null,blinkOffTimer:null,spontaneousTimer:null,gazeResetTimer:null,lastSpontaneousKind:"",dodgeMode:"none",dodgeSide:1,dodgeGoal:null,manualEdgeLock:!1,isUserScrolling:!1,scrollCheckRafId:null,scrollIdleTimer:null,dodgeReenterTimer:null,walkPauseX:null,walkPauseDone:!1,isWalkPaused:!1,walkPauseTimer:null,scrollCleanupFns:[],obstacleCache:new WeakMap,chronoButtonActive:!1,chronoButtonX:.51,pendingAction:null},N={running:!1,categoryId:null,entryDate:null,baseSeconds:0,startedAtMs:0,lastRenderedSec:-1,lastSemColor:null,tickTimer:null,secondsByKey:new Map},d={authenticated:!1,user:null,profile:null,profiles:[],selectedLoginSlug:null,activeTab:"today",selectedDate:de(),activeCategoryIndex:0,settings:null,categories:[],entries:[],notes:[],entriesMap:new Map,notesMap:new Map,historyView:"7d",historyYear:new Date().getFullYear(),historyMonth:new Date().getMonth(),chartCategoryId:null,chartType:"line",showArchivedSettings:!1},u={mounted:!1,stageEl:null,refs:null,splitflap:null,chronoSplitflap:null,chamberW:390,chamberH:560,dialH:200,stageW:390,stageH:720,lastMonthLabel:"",lastTimelineDate:"",lastTimelineToday:"",lastTimelineIsos:[],wheelPos:0,wheelTarget:0,wheelVel:0,wheelRafId:null,wheelLastTs:0,wheelDragRafId:null,pendingWheelRawPos:null,pendingWheelLiveSwitch:!1,wheelSpinning:!1,wheelItems:[],wheelListSig:"",wheelDragActive:!1,suppressWheelClick:!1,lastNoteDateRendered:null,noteSaveTimer:null,pendingNoteDate:null,pendingNoteText:null,dragRafId:null,pendingDragX:0,pendingDragY:0,currentDragX:0,currentDragY:0,cleanupListeners:[]};function Ot(e){const n=new Date,a=n.getFullYear()*12+n.getMonth(),o=Math.min(a,d.historyYear*12+d.historyMonth+e),i=Math.floor(o/12),s=o%12;return i===d.historyYear&&s===d.historyMonth?!1:(d.historyYear=i,d.historyMonth=s,!0)}function U(e){return String(e??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function za(){const e=new Map;for(const a of d.entries)e.set(`${a.entry_date}::${a.category_id}`,a);d.entriesMap=e;const n=new Map;for(const a of d.notes)n.set(a.entry_date,a);d.notesMap=n}function ee(){return d.categories.filter(e=>!e.archived)}function jn(){return d.categories.filter(e=>!!e.archived)}function Le(e,n){return d.entriesMap.get(`${e}::${n}`)}function tn(e){return d.notesMap.get(e)}function Ae(e,n){return n?e.type==="semaphore"?!!n.value_color:n.value_num!==null&&n.value_num!==void 0&&Number(n.value_num)>0:!1}const un=new WeakMap;let et=null,Yt=null;const ie={get rootEl(){return typeof document<"u"?document.getElementById("app-root"):null},get modalBackdrop(){return typeof document<"u"?document.getElementById("modal-backdrop"):null},get modalBox(){return typeof document<"u"?document.getElementById("modal-box"):null},get popoverBackdrop(){return typeof document<"u"?document.getElementById("cell-popover-backdrop"):null},get popoverEl(){return typeof document<"u"?document.getElementById("cell-popover"):null}};function te(){return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function Re(e,n,a){if(!e||typeof e.animate!="function"||te())return null;const o=un.get(e);if(o)try{o.cancel()}catch{}const i=e.animate(n,a);return un.set(e,i),i}function dt(){try{return localStorage.getItem("oneto_tech_marks")==="1"}catch{return!1}}function Xa(e){try{localStorage.setItem("oneto_tech_marks",e?"1":"0")}catch{}const n=document.getElementById("hab-tech-layer");if(n){const a=d.settings.theme==="light";n.innerHTML=e?en({isLight:a}):""}}function Ee(e,n,a){const o=e*n,i=new Float32Array(o);let s=a>>>0;for(let r=0;r<o;r++)s=Math.imul(s,1664525)+1013904223>>>0,i[r]=s/4294967296*2-1;return i}function Ie(e,n,a,o,i){let s=(o-Math.floor(o))*n,r=(i-Math.floor(i))*a;const l=Math.floor(s),c=Math.floor(r),f=(l+1)%n,m=(c+1)%a,p=s-l,g=r-c,v=p*p*p*(p*(p*6-15)+10),b=g*g*g*(g*(g*6-15)+10),y=c*n,k=m*n,T=e[y+l]+(e[y+f]-e[y+l])*v,C=e[k+l]+(e[k+f]-e[k+l])*v;return T+(C-T)*b}function Ua(){if(et!==null)return et;try{const n=document.createElement("canvas");n.width=320,n.height=320;const a=n.getContext("2d"),o=a.createImageData(320,320),i=o.data,s=Ee(4,5,10139),r=Ee(5,4,42719),l=Ee(2,3,13371),c=Ee(5,7,29413),f=Ee(11,17,51827),m=Ee(31,37,77351),p=Ee(73,79,94117),g=Ee(149,151,61291);for(let y=0;y<320;y++){const k=y/320;for(let T=0;T<320;T++){const C=T/320,A=C+Ie(s,4,5,C,k)*.045,D=k+Ie(r,5,4,C,k)*.032,$=Ie(l,2,3,A,D),P=Ie(c,5,7,A,D),H=Ie(f,11,17,A,D),w=Math.sign(H)*Math.pow(Math.abs(H),.72),E=Ie(m,31,37,A,D),I=Ie(p,73,79,C,k),q=Ie(g,149,151,C,k),O=$*.16+P*.16+w*.24+E*.2+I*.16+q*.08,L=(y*320+T)*4;O<0?(i[L]=42,i[L+1]=35,i[L+2]=29,i[L+3]=Math.min(180,Math.round(Math.pow(-O,.85)*240))):(i[L]=255,i[L+1]=251,i[L+2]=245,i[L+3]=Math.min(145,Math.round(Math.pow(O,.88)*195)))}}a.putImageData(o,0,0);let v=88213;const b=()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296);for(let y=0;y<55;y++){const k=Math.round(b()*316)+2,T=Math.round(b()*316)+2,C=b()>.68,A=b()>.72?2:1,D=b()>.82?2:1,$=(C?.12+b()*.12:.14+b()*.18).toFixed(2);a.fillStyle=C?`rgba(255, 250, 243, ${$})`:`rgba(38, 31, 26, ${$})`,a.fillRect(k,T,A,D)}et=n.toDataURL("image/png")}catch{et=""}return et}function Kn(e){const n=e==="light"?"light":"dark",a=n==="light";document.documentElement.setAttribute("data-theme",n);const o=document.getElementById("meta-theme-color");o&&o.setAttribute("content",a?"#F2EBE0":"#25211D");try{localStorage.setItem("oneto_theme",n)}catch{}const i=document.getElementById("hab-tech-layer");i&&dt()&&(i.innerHTML=en({isLight:a}))}function Ga(){try{const e=document.createElement("canvas");e.width=180,e.height=180;const n=e.getContext("2d"),a=`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${Ct(184).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`,o=new Image;o.onload=()=>{n.drawImage(o,0,0,180,180);const i=document.getElementById("apple-touch-icon-link");i&&(i.href=e.toDataURL("image/png"))},o.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}catch{}}function ke(e){const n=document.getElementById("toast-container");if(!n)return;const a=document.createElement("div");a.className="toast",a.textContent=e,n.appendChild(a),setTimeout(()=>a.remove(),2500)}function nn(e=null){var n;Yt=e,(n=ie.modalBackdrop)==null||n.classList.remove("hidden")}function Me(){var n;const e=Yt;Yt=null,(n=ie.modalBackdrop)==null||n.classList.add("hidden"),typeof e=="function"&&e()}function ut(){var e,n;(e=ie.popoverBackdrop)==null||e.classList.add("hidden"),(n=ie.popoverEl)==null||n.classList.add("hidden")}function Ha(){var e,n;(e=ie.popoverBackdrop)==null||e.addEventListener("click",ut),(n=ie.modalBackdrop)==null||n.addEventListener("click",a=>{a.target===ie.modalBackdrop&&Me()})}function Ya(e,n,a){const o=e instanceof Blob?e:new Blob([e],{type:a}),i=URL.createObjectURL(o),s=document.createElement("a");s.href=i,s.download=n,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}const fn={detent:{web:6,native:{kind:"selection"},minGapMs:26},tap:{web:8,native:{kind:"impact",style:"LIGHT"},minGapMs:24},toggle:{web:10,native:{kind:"impact",style:"LIGHT"},minGapMs:30},step:{web:9,native:{kind:"impact",style:"LIGHT"},minGapMs:24},lens:{web:14,native:{kind:"impact",style:"MEDIUM"},minGapMs:36},clear:{web:7,native:{kind:"impact",style:"LIGHT"},minGapMs:30},grab:{web:12,native:{kind:"impact",style:"MEDIUM"},minGapMs:40},drop:{web:[7,22,9],native:{kind:"impact",style:"LIGHT"},minGapMs:40},flap:{web:5,native:{kind:"impact",style:"LIGHT"},minGapMs:45},happy:{web:[8,34,11],native:{kind:"notification",type:"SUCCESS"},minGapMs:70},confirm:{web:[9,28,12],native:{kind:"notification",type:"SUCCESS"},minGapMs:60},warning:{web:[14,36,14],native:{kind:"notification",type:"WARNING"},minGapMs:70}},pn=new Map;function Va(){var e,n;return typeof window>"u"?null:((n=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:n.Haptics)||null}function ja(){var e;return!!((e=d.settings)!=null&&e.sound_enabled)}function Ka(e,n){if(!e||!n)return!1;const{native:a,web:o}=n;try{let i;if((a==null?void 0:a.kind)==="selection"&&typeof e.selectionChanged=="function")i=e.selectionChanged();else if((a==null?void 0:a.kind)==="notification"&&typeof e.notification=="function")i=e.notification({type:a.type||"SUCCESS"});else if(typeof e.impact=="function")i=e.impact({style:(a==null?void 0:a.style)||"LIGHT"});else if(typeof e.vibrate=="function"){const s=Array.isArray(o)?o.reduce((r,l)=>r+l,0):Number(o)||10;i=e.vibrate({duration:s})}else return!1;return i&&typeof i.catch=="function"&&i.catch(()=>{}),!0}catch{return!1}}function Za(e="tap"){if(!ja())return!1;const n=fn[e]||fn.tap,a=typeof performance<"u"?performance.now():Date.now(),o=pn.get(e)||0;if(a-o<(n.minGapMs||24))return!1;pn.set(e,a);const i=Va();if(i&&Ka(i,n))return!0;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{return navigator.vibrate(n.web),!0}catch{return!1}return!1}let tt=null,bt=null;const hn=new Map,Qa={wheel:"detent",tick:"detent",day:"tap",tap:"tap",action:"tap","lens-red":"lens","lens-yellow":"lens","lens-green":"lens",clear:"clear","chrono-up":"step","chrono-down":"step","chrono-start":"lens","chrono-stop":"drop","toggle-on":"toggle","toggle-off":"toggle","drag-grab":"grab","drag-step":"detent","drag-drop":"drop",flap:"flap",happy:"happy",confirm:"confirm",warning:"warning"},Ja={wheel:28,tick:24,"drag-step":28,flap:40};function eo(){const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!e)return null;if(tt||(tt=new e),tt.state==="suspended")try{tt.resume()}catch{}return tt}function to(e){if(bt&&bt.sampleRate===e.sampleRate)return bt;const n=Math.max(1,Math.floor(e.sampleRate*.024)),a=e.createBuffer(1,n,e.sampleRate),o=a.getChannelData(0);for(let i=0;i<n;i++)o[i]=(Math.random()*2-1)*Math.exp(-i/(n*.26));return bt=a,a}function re(e,n,{freq:a=1600,q:o=2.4,duration:i=.018,vol:s=.018,offsetSec:r=0}={}){const l=n+r,c=e.createBufferSource();c.buffer=to(e);const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(a,l),f.Q.setValueAtTime(o,l);const m=e.createGain();m.gain.setValueAtTime(1e-4,l),m.gain.linearRampToValueAtTime(s,l+.0025),m.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(f),f.connect(m),m.connect(e.destination),c.start(l),c.stop(l+i+.008)}function ne(e,n,{freq:a=440,endFreq:o=null,duration:i=.06,vol:s=.022,type:r="sine",attack:l=.008,offsetSec:c=0}={}){const f=n+c,m=e.createOscillator(),p=e.createGain();m.type=r,m.frequency.setValueAtTime(a,f),o!==null&&o!==a&&m.frequency.exponentialRampToValueAtTime(Math.max(40,o),f+i),p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(s,f+Math.min(l,i*.45)),p.gain.exponentialRampToValueAtTime(1e-4,f+i),m.connect(p),p.connect(e.destination),m.start(f),m.stop(f+i+.015)}function Rt(e="tap"){var a;if(!((a=d.settings)!=null&&a.sound_enabled))return!1;const n=Ja[e]||0;if(n>0){const o=typeof performance<"u"?performance.now():Date.now(),i=hn.get(e)||0;if(o-i<n)return!1;hn.set(e,o)}try{const o=eo();if(!o)return!1;const i=o.currentTime;switch(e){case"flap":re(o,i,{freq:1550,q:2.4,duration:.022,vol:.022});break;case"wheel":re(o,i,{freq:2150,q:3.1,duration:.013,vol:.014}),ne(o,i,{freq:310,endFreq:235,duration:.028,vol:.017,attack:.004});break;case"lens-red":re(o,i,{freq:1120,q:2,duration:.015,vol:.016}),ne(o,i,{freq:392,endFreq:384,duration:.072,vol:.026,attack:.007});break;case"lens-yellow":re(o,i,{freq:1220,q:2.1,duration:.015,vol:.016}),ne(o,i,{freq:440,endFreq:432,duration:.072,vol:.026,attack:.007});break;case"lens-green":re(o,i,{freq:1320,q:2.2,duration:.015,vol:.016}),ne(o,i,{freq:523.25,endFreq:516,duration:.076,vol:.026,attack:.007});break;case"clear":re(o,i,{freq:920,q:1.8,duration:.013,vol:.011}),ne(o,i,{freq:335,endFreq:255,duration:.068,vol:.022,attack:.006});break;case"chrono-up":re(o,i,{freq:2450,q:3.4,duration:.011,vol:.013}),ne(o,i,{freq:590,endFreq:640,duration:.042,vol:.02,attack:.005});break;case"chrono-down":re(o,i,{freq:2150,q:3.2,duration:.011,vol:.013}),ne(o,i,{freq:500,endFreq:450,duration:.042,vol:.019,attack:.005});break;case"chrono-start":re(o,i,{freq:1380,q:2.3,duration:.016,vol:.017}),ne(o,i,{freq:440,endFreq:554.37,duration:.058,vol:.023,attack:.006});break;case"chrono-stop":re(o,i,{freq:1120,q:2.1,duration:.016,vol:.016}),ne(o,i,{freq:493.88,endFreq:392,duration:.068,vol:.023,attack:.006});break;case"day":re(o,i,{freq:1750,q:2.6,duration:.012,vol:.011}),ne(o,i,{freq:515,endFreq:475,duration:.044,vol:.019,attack:.005});break;case"toggle-on":re(o,i,{freq:1850,q:2.6,duration:.011,vol:.012}),ne(o,i,{freq:390,endFreq:530,duration:.044,vol:.021,attack:.005});break;case"toggle-off":re(o,i,{freq:1350,q:2.2,duration:.011,vol:.011}),ne(o,i,{freq:455,endFreq:335,duration:.044,vol:.019,attack:.005});break;case"drag-grab":re(o,i,{freq:1200,q:2,duration:.014,vol:.014}),ne(o,i,{freq:270,endFreq:345,duration:.042,vol:.02,attack:.005});break;case"drag-step":re(o,i,{freq:1950,q:3,duration:.012,vol:.012}),ne(o,i,{freq:375,endFreq:340,duration:.026,vol:.016,attack:.004});break;case"drag-drop":re(o,i,{freq:1050,q:1.9,duration:.015,vol:.014}),ne(o,i,{freq:330,endFreq:245,duration:.052,vol:.022,attack:.006});break;case"action":ne(o,i,{freq:485,endFreq:515,duration:.048,vol:.02,attack:.006});break;case"confirm":ne(o,i,{freq:466.16,duration:.055,vol:.018,attack:.006,offsetSec:0}),ne(o,i,{freq:587.33,duration:.085,vol:.021,attack:.007,offsetSec:.055});break;case"warning":ne(o,i,{freq:280,duration:.052,vol:.019,attack:.006,offsetSec:0}),ne(o,i,{freq:250,duration:.062,vol:.018,attack:.006,offsetSec:.068});break;case"tick":re(o,i,{freq:1900,q:2.8,duration:.011,vol:.01}),ne(o,i,{freq:440,duration:.036,vol:.017,attack:.005});break;case"happy":ne(o,i,{freq:523.25,duration:.085,vol:.021,attack:.009,offsetSec:0}),ne(o,i,{freq:659.25,duration:.12,vol:.024,attack:.01,offsetSec:.072});break;case"tap":default:ne(o,i,{freq:560,duration:.068,vol:.024,attack:.007});break}return!0}catch{return!1}}function _(e="tap",{haptic:n=!0,sound:a=!0}={}){var o;if((o=d.settings)!=null&&o.sound_enabled&&(a&&Rt(e),n)){const i=typeof n=="string"?n:Qa[e]||"tap";Za(i)}}const no=["button","label.btn","a","input","select",".cat-manage-item",".toggle-row",".settings-account-row",".settings-data-actions",".settings-kicker",".subview-title",".hist-section-kicker",".hist-month-nav",".hist-matrix",".chart-wrap",".chart-stat",".empty-state"].join(", "),ao=/^(BUTTON|A|INPUT|SELECT|LABEL)$/;function G(e,n){return e+Math.random()*(n-e)}function an(e,n=.24){for(let a=0;a<7;a++){const o=G(.05,.95);if(Math.abs(o-e)>=n)return o}return e>.5?G(.06,.34):G(.66,.94)}function Qe(e){const n=Math.min(.34,Math.max(.14,t.walkerW/Math.max(1,t.stageW)));if(e===0){const i=Math.max(.47,.94-n),s=t.chronoButtonActive?Math.min(i,Math.max(.66,(t.chronoButtonX||.51)+.16)):.43;return{minX:s,maxX:Math.max(s,i),wf:n}}const a=e+.06,o=e+Math.max(.54,.94-n);return{minX:a,maxX:o,wf:n}}function ze(e){const{minX:n,maxX:a}=Qe(e),o=t.spotRatioByTab[e]??.72;return n+Math.max(0,Math.min(1,o))*(a-n)}function Vt(e,n){const a=Math.min(.34,Math.max(.14,t.walkerW/Math.max(1,t.stageW)));return n>0?e+1-a*.48:e-a*.52}function Dt(){clearTimeout(t.walkPauseTimer),t.walkPauseTimer=null,t.walkPauseX=null,t.walkPauseDone=!1,t.isWalkPaused=!1}function Zn(e,n){Dt();const a=Math.abs(n-e);if(a<.18||te())return;const o=a>=.48?.72:.45;Math.random()<o&&(t.walkPauseX=e+(n-e)*G(.32,.65),t.walkPauseDone=!1)}function De(e){if(!t.walker)return;const n=Math.round(Math.max(295,Math.min(485,88/Math.max(.14,e))));t.walker.style.setProperty("--oneto-stride-ms",`${n}ms`)}function we(){var e;clearTimeout(t.peekTimer),clearTimeout(t.peekBlinkTimer),t.peekTimer=null,t.peekBlinkTimer=null,t.peekX=null,t.peekDone=!1,t.isPeeking&&(t.isPeeking=!1,(e=t.walker)==null||e.classList.remove("is-peeking","lean-left","lean-right"))}function pe(){t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),clearTimeout(t.wakeTimer),t.wakeTimer=null,clearTimeout(t.startTimer),t.startTimer=null,clearTimeout(t.tapStrollTimer),t.tapStrollTimer=null,Dt()}function Je(e){var n,a;return e==="history"?((n=h.panes)==null?void 0:n.history)||null:e==="settings"&&((a=h.panes)==null?void 0:a.settings)||null}function oo(e){if(!e)return null;const n=e.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;const a=e.scrollTop||0,o=e.querySelectorAll(no),i=[];for(let r=0;r<o.length;r++){const l=o[r],c=l.getBoundingClientRect();!c||c.width<2||c.height<2||i.push({x0:c.left-n.left,x1:c.right-n.left,y0:c.top-n.top+a,y1:c.bottom-n.top+a,interactive:ao.test(l.tagName)})}const s={paneW:n.width,paneH:n.height,scrollHeight:e.scrollHeight||0,boxes:i};return t.obstacleCache.set(e,s),s}function Bt(e){if(!e)return null;const n=t.obstacleCache.get(e),a=e.scrollHeight||0;return n&&n.scrollHeight===a&&n.paneW>0&&n.paneH>0?n:oo(e)}function Te(e,n=1){const a=t.walker,o=t.dodgeEl;if(!a||!o)return;const i=a.classList.contains("is-dodging-crouch");a.classList.toggle("is-dodging-crouch",e),e?(a.classList.remove("is-dodging-edge","dodge-left","dodge-right"),o.style.setProperty("--dodge-sx","1.04"),o.style.setProperty("--dodge-sy","0.80"),a.style.setProperty("--dodge-rot",`${n*2.6}deg`),i||(J(n<0?"right":"left"),j({gazeX:-n*1.1,gazeY:-1.6,headRot:n*3,headTy:5.5,holdMs:0}))):(o.style.setProperty("--dodge-sx","1"),o.style.setProperty("--dodge-sy","1"),a.style.setProperty("--dodge-rot","0deg"),i&&!t.walking&&!t.isPeeking&&(J(n<0?"left":"right"),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:650})))}function Qn(e=1){const n=t.walker;n&&(Te(!1,e),t.dodgeMode="edge",t.dodgeSide=e,n.classList.remove("lean-left","lean-right","dodge-left","dodge-right"),n.classList.add("is-dodging-edge",e<0?"dodge-left":"dodge-right"),J(e>0?"left":"right"),j({gazeX:-e*2.2,gazeY:-.45,headRot:-e*4.8,headTy:0,holdMs:0}))}function ft(){var e;(e=t.walker)==null||e.classList.remove("is-dodging-edge","dodge-left","dodge-right")}function St(e,n,{allowMidPause:a=!0}={}){if(!t.mounted||!t.walker)return;Te(!1,n),ft(),t.dodgeMode="edge",t.dodgeSide=n;const o=Vt(e,n);if(Math.abs(o-t.x)<.015||te()){pe(),we(),t.dodgeGoal=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.x=o,t.targetX=o,Q(),Qn(n);return}pe(),we(),t.dodgeGoal="edge",t.targetTab=e,t.targetX=o,t.dir=o>=t.x?1:-1,t.isTravel=!1;const s=G(je*.8,je*1.04);t.visibleSpeed=s,De(s),a&&Zn(t.x,o),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function mn(e){if(!t.mounted||!t.walker)return;const n=Je(xe[e]),a=n?Bt(n):null,{minX:o,maxX:i}=Qe(e);let s=ze(e);if(a&&a.boxes.length>0){const c=pt(n,a,s,e);if(c.hitInteractive||c.maxOverlap>0){let f=null;for(let m=0;m<5;m++){const p=an(t.spotRatioByTab[e]??.5,.22),g=o+p*(i-o),v=pt(n,a,g,e);if(!v.hitInteractive&&v.maxOverlap===0){t.spotRatioByTab[e]=p,f=g;break}}if(f===null)return;s=f}}if(ft(),Te(!1),t.dodgeMode="none",t.manualEdgeLock=!1,Math.abs(s-t.x)<.015||te()){pe(),t.dodgeGoal=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.x=s,t.targetX=s,Q(),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:500});return}pe(),we(),t.dodgeGoal="reenter",t.targetTab=e,t.targetX=s,t.dir=s>=t.x?1:-1,t.isTravel=!1;const l=G(je*.8,je*1.04);t.visibleSpeed=l,De(l),Zn(t.x,s),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function io(){if(!t.mounted||!t.walker)return;t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.x=t.walkPauseX,t.walking=!1,t.isWalkPaused=!0,t.walkPauseDone=!0,t.lastTs=0,Q();const e=Math.random();let n;e<.55?(Ue(),J("both"),t.walker.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>{var a;return(a=t.walker)==null?void 0:a.classList.remove("is-happy")},720),j({gazeX:0,gazeY:-.9,headRot:G(-3,3),headTy:0,holdMs:650}),n=Math.round(G(540,860))):e<.8?(Ke(!0),J(t.dir>0?"right":"left"),j({gazeX:t.dir*1.6,gazeY:-1.1,headRot:t.dir*3.2,headTy:0,holdMs:750}),setTimeout(()=>{t.isWalkPaused&&t.mounted&&Ue()},280),n=Math.round(G(760,1080))):(J("both"),j({gazeX:-t.dir*1.8,gazeY:-.4,headRot:-t.dir*2.5,headTy:0,holdMs:650}),n=Math.round(G(620,960))),clearTimeout(t.walkPauseTimer),t.walkPauseTimer=setTimeout(()=>{t.walkPauseTimer=null,!(!t.mounted||!t.isWalkPaused)&&(t.isWalkPaused=!1,t.walking=!0,t.lastTs=performance.now(),Q(),fe())},n)}function pt(e,n,a,o,i=0){const s=t.stageW||n.paneW||390,r=t.walkerW||88,l=a-o;if(l<-.5||l>1.35)return{inView:!1,hitInteractive:!1,maxOverlap:0,bodyH:r*.86,nearestSide:1};const c=l*s,f=c+r*.1-8-i,m=c+r*.9+8+i,p=Math.max(42,r*.86),g=e.scrollTop||0,v=n.paneH-p-14-i+g,b=n.paneH+6+g;let y=!1,k=0;const T=n.boxes;for(let D=0;D<T.length;D++){const $=T[D];if($.x1<=f||$.x0>=m||$.y1<=v||$.y0>=b)continue;const P=Math.min($.y1,b)-Math.max($.y0,v);P>k&&(k=P),$.interactive&&(y=!0)}const A=c+r*.5<s*.5?-1:1;return{inView:!0,hitInteractive:y,maxOverlap:k,bodyH:p,nearestSide:A}}function _t({allowReenter:e=!0,immediateReenter:n=!1}={}){if(!t.mounted||!t.walker||!t.dodgeEl)return;const a=d.activeTab;if(a!=="history"&&a!=="settings"){clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.manualEdgeLock=!1,t.dodgeGoal=null,t.dodgeMode!=="none"&&(t.dodgeMode="none",ft(),Te(!1));return}const o=xe.indexOf(a),i=Je(a);if(!i||t.isOffscreen&&t.dodgeMode==="none"||t.isPeeking||t.dodgeGoal==="edge"&&(t.walking||t.isWalkPaused)||t.manualEdgeLock&&t.dodgeMode==="edge")return;const s=Bt(i);if(!s||s.boxes.length===0){e&&!t.isUserScrolling&&t.dodgeMode!=="none"&&(t.dodgeMode==="crouch"?(t.dodgeMode="none",Te(!1)):mn(o));return}const r=t.dodgeMode==="edge"?ze(o):t.x,l=pt(i,s,r,o);if(!l.inView){t.dodgeMode!=="none"&&(t.dodgeMode="none",ft(),Te(!1));return}if(l.hitInteractive||l.maxOverlap>0){if(clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.dodgeMode==="edge")return;if(l.hitInteractive||l.maxOverlap>=l.bodyH*.55){St(o,l.nearestSide,{allowMidPause:!0});return}if(t.dodgeMode==="crouch")return;Math.random()<.28?(t.walking&&!t.isTravel&&(pe(),t.walking=!1,t.dir=0,Q()),t.dodgeMode="crouch",t.dodgeSide=l.nearestSide,Te(!0,l.nearestSide)):St(o,l.nearestSide,{allowMidPause:!0});return}if(e&&!t.isUserScrolling&&t.dodgeMode!=="none"){if(n||te()){clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,t.dodgeMode==="crouch"?(t.dodgeMode="none",Te(!1,l.nearestSide)):mn(o);return}if(!t.dodgeReenterTimer){const c=Math.round(G(320,520));t.dodgeReenterTimer=setTimeout(()=>{t.dodgeReenterTimer=null,!(!t.mounted||t.isUserScrolling||t.manualEdgeLock)&&_t({allowReenter:!0,immediateReenter:!0})},c)}}}function Be({fromScroll:e=!1}={}){t.mounted&&(e&&(t.manualEdgeLock=!1,t.isUserScrolling=!0,clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=null,clearTimeout(t.scrollIdleTimer),t.scrollIdleTimer=setTimeout(()=>{t.scrollIdleTimer=null,t.isUserScrolling=!1,Be({fromScroll:!1})},300)),!t.scrollCheckRafId&&(t.scrollCheckRafId=requestAnimationFrame(()=>{t.scrollCheckRafId=null,_t({allowReenter:!t.isUserScrolling})})))}function gn(e=null){if(t.mounted){if(e){const n=Je(e);n&&t.obstacleCache.delete(n)}else t.obstacleCache=new WeakMap;(!e||e===d.activeTab)&&Be({fromScroll:!1})}}function so(){for(const e of t.scrollCleanupFns)try{e()}catch{}t.scrollCleanupFns=[];for(const e of["history","settings"]){const n=Je(e);if(!n)continue;const a=()=>{d.activeTab===e&&Be({fromScroll:!0})};n.addEventListener("scroll",a,{passive:!0}),t.scrollCleanupFns.push(()=>n.removeEventListener("scroll",a))}}function jt(){var n;if(!t.mounted)return;const e=((n=h.shellEl)==null?void 0:n.clientWidth)||u.stageW||390;if(e>0&&(t.stageW=e),u.chamberW>0&&u.chamberH>0&&t.layerEl){const a=Math.min(u.chamberW*.225,u.chamberH*.192);a>24&&(t.layerEl.style.setProperty("--oneto-world-size",`${a.toFixed(2)}px`),t.walkerW=a)}else if(t.walker){const a=t.walker.clientWidth;a>0&&(t.walkerW=a)}if(!t.walking&&!t.startTimer&&!t.isPeeking&&!t.isWalkPaused){const a=t.dodgeMode==="edge"?Vt(t.targetTab,t.dodgeSide):ze(t.targetTab);t.x=a,t.targetX=a}else t.dodgeGoal==="edge"?t.targetX=Vt(t.targetTab,t.dodgeSide):t.targetX=ze(t.targetTab);t.obstacleCache=new WeakMap,Q(),Be({fromScroll:!1})}function ro(){pe(),we(),t.scrollCheckRafId&&(cancelAnimationFrame(t.scrollCheckRafId),t.scrollCheckRafId=null),clearTimeout(t.scrollIdleTimer),clearTimeout(t.dodgeReenterTimer),t.scrollIdleTimer=null,t.dodgeReenterTimer=null;for(const e of t.scrollCleanupFns)try{e()}catch{}t.scrollCleanupFns=[],t.obstacleCache=new WeakMap,t.dodgeMode="none",t.dodgeSide=1,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,t.chronoButtonActive=!1,t.pendingAction=null,clearTimeout(t.happyTimer),clearTimeout(t.lookTimer),clearTimeout(t.blinkTimer),clearTimeout(t.blinkOffTimer),clearTimeout(t.spontaneousTimer),clearTimeout(t.gazeResetTimer),t.happyTimer=null,t.lookTimer=null,t.blinkTimer=null,t.blinkOffTimer=null,t.spontaneousTimer=null,t.gazeResetTimer=null,t.mounted=!1,t.layerEl=null,t.walker=null,t.dodgeEl=null,t.leanEl=null,t.spriteBtn=null,t.headPivot=null,t.pupils=[],t.earLeft=null,t.earRight=null,t.walking=!1,t.isTravel=!1,t.dir=0,t.lastTs=0,t.isOffscreen=!1,t.visibleWalkActive=!1,t.visibleWalkDir=0}function lo(){if(!t.mounted||!t.walker)return;if(t.isPeeking){J("both"),_("happy"),Jn({boosted:!0});return}const e=d.activeTab==="history"||d.activeTab==="settings";if(e&&t.dodgeMode==="edge"){const i=xe.indexOf(d.activeTab),s=t.walker,r=t.dodgeSide>0?-1:1;t.manualEdgeLock=!0,t.lastTapKind="edge-swap",s.classList.add("is-happy"),J("both"),Ke(!0),_("tap"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),1100),St(i,r,{allowMidPause:!0});return}if(e){const i=xe.indexOf(d.activeTab),s=Je(d.activeTab),r=s?Bt(s):null,l=r?pt(s,r,t.x,i,24):null;if(t.dodgeMode==="crouch"||!!(l&&(l.hitInteractive||l.maxOverlap>0))){const f=t.walker,m=l?l.nearestSide:t.dodgeSide||1;t.manualEdgeLock=!0,t.lastTapKind="tap-to-edge",f.classList.add("is-happy"),J("both"),_("tap"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>f.classList.remove("is-happy"),1050),St(i,m,{allowMidPause:!0});return}}if(t.isWalkPaused){const i=t.walker;clearTimeout(t.walkPauseTimer),t.walkPauseTimer=null,t.isWalkPaused=!1,i.classList.add("is-happy"),t.lastTapKind="walk-hop",Ue(),J("both"),_("happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),950),t.walking=!0,t.lastTs=performance.now(),Q(),fe();return}if(t.walking){const i=t.walker;i.classList.add("is-happy"),t.lastTapKind="walk-hop",Ue(),J("both"),_("happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),950);return}const n=["ears","hop","shy-tilt","look-around"];let a=n[Math.floor(Math.random()*n.length)];if(a===t.lastTapKind&&(a=n[(n.indexOf(a)+1)%n.length]),t.lastTapKind=a,a==="ears"){const i=(Math.random()<.5?-1:1)*G(1.8,3.2);J("both"),j({gazeX:G(-.9,.9),gazeY:-.9,headRot:i,holdMs:950}),_("tap")}else if(a==="hop"){const i=t.walker;i.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),1050),Ue(),J("both"),j({gazeX:0,gazeY:-.7,headRot:G(-2.4,2.4),holdMs:1e3}),_("happy")}else if(a==="shy-tilt"){const i=Math.random()<.5?-1:1;Ke(!0),J(i<0?"left":"right"),j({gazeX:i*1.1,gazeY:-.4,headRot:i*4,holdMs:1200}),_("tap")}else{const i=Math.random()<.5?-1:1;J(i<0?"left":"right"),j({gazeX:i*2.1,gazeY:-.2,headRot:i*2.2,holdMs:0}),clearTimeout(t.lookTimer),t.lookTimer=setTimeout(()=>{t.lookTimer=null,!(!t.mounted||t.walking)&&j({gazeX:-i*1.8,gazeY:-.3,headRot:-i*1.8,holdMs:650})},360),_("tap")}!t.walking&&!t.startTimer&&!t.isTravel&&!h.isGliding&&t.dodgeMode==="none"&&Math.random()<.24&&(clearTimeout(t.tapStrollTimer),t.tapStrollTimer=setTimeout(()=>{t.tapStrollTimer=null,!(!t.mounted||t.walking||t.isTravel||t.isPeeking||t.dodgeMode!=="none")&&ta()},Math.round(G(240,440)))),Ce()}function co(e=0){var o;const n=document.getElementById("oneto-world-layer"),a=document.getElementById("oneto-walker");if(!(!n||!a)){if(t.mounted=!0,t.layerEl=n,t.walker=a,t.dodgeEl=document.getElementById("oneto-dodge"),t.leanEl=document.getElementById("oneto-lean"),t.spriteBtn=document.getElementById("oneto-sprite-btn"),t.headPivot=a.querySelector(".oneto-head-pivot")||null,t.pupils=Array.from(a.querySelectorAll(".oneto-pupils")),t.earLeft=a.querySelector(".oneto-ear-left")||null,t.earRight=a.querySelector(".oneto-ear-right")||null,t.targetTab=e,t.spotRatioByTab=[G(.28,.88),G(.18,.88),G(.18,.88)],t.walking=!1,t.isTravel=!1,t.isOffscreen=!1,t.isPeeking=!1,t.peekX=null,t.peekDone=!1,t.visibleWalkActive=!1,t.visibleWalkDir=0,t.dodgeMode="none",t.dodgeSide=1,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,Dt(),t.chronoButtonActive=!1,t.pendingAction=null,t.obstacleCache=new WeakMap,(o=t.spriteBtn)==null||o.addEventListener("click",lo),so(),typeof ResizeObserver=="function"&&h.shellEl){const i=new ResizeObserver(jt);i.observe(h.shellEl),h.cleanupListeners.push(()=>i.disconnect())}requestAnimationFrame(()=>{if(!t.mounted)return;jt();const i=ze(e);t.x=i,t.targetX=i,Q(),go(),Be({fromScroll:!1})})}}function uo(){if(!t.mounted||!t.walker)return;t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.x=t.peekX,t.walking=!1,t.isPeeking=!0,t.peekDone=!0,t.lastTs=0,Q();const e=t.dir||1,n=t.walker;n.classList.remove("lean-left","lean-right","is-traveling","is-walking"),n.classList.add("is-peeking",e>0?"lean-right":"lean-left"),j({gazeX:e*2.4,gazeY:-.55,headRot:e*6.4,holdMs:0}),J(e>0?"right":"left"),clearTimeout(t.peekBlinkTimer),t.peekBlinkTimer=setTimeout(()=>{t.peekBlinkTimer=null,t.isPeeking&&Ke(Math.random()<.35)},Math.round(G(260,480))),clearTimeout(t.peekTimer),t.peekTimer=setTimeout(()=>{t.peekTimer=null,t.isPeeking&&Jn()},Math.round(G(780,1420)))}function Jn({boosted:e=!1}={}){var a;if(!t.mounted||!t.isPeeking)return;clearTimeout(t.peekTimer),clearTimeout(t.peekBlinkTimer),t.peekTimer=null,t.peekBlinkTimer=null,t.isPeeking=!1,(a=t.walker)==null||a.classList.remove("is-peeking","lean-left","lean-right");const n=e?1.24:1.12;t.visibleSpeed=Math.min(.32,t.visibleSpeed*n),De(t.visibleSpeed),t.walker&&Math.round(h.tabPos)===t.targetTab&&t.walker.classList.add("is-happy"),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function Et(e){if(!t.walking||!t.mounted)return;if(!t.lastTs){t.lastTs=e;return}const n=Math.min(15,Math.max(0,(e-t.lastTs)/1e3));if(t.lastTs=e,n<=0)return;const a=t.targetX-t.x,o=Math.abs(a);if(o<.002){vn();return}const s=(t.isTravel&&t.isOffscreen?t.offscreenSpeed:t.visibleSpeed)*n,r=Math.sign(a);if(t.peekX!==null&&!t.peekDone&&Math.round(h.tabPos)===t.targetTab){const l=(t.peekX-t.x)*r;if(l>=-.02&&s>=Math.max(0,l)){uo();return}}if(t.walkPauseX!==null&&!t.walkPauseDone&&!t.isOffscreen&&!t.pendingAction){const l=(t.walkPauseX-t.x)*r;if(l>=-.02&&s>=Math.max(0,l)){io();return}}s>=o?vn():t.x+=r*s}function Q(){if(!t.mounted||!t.walker)return;const e=t.x-h.tabPos,n=t.walkerW/Math.max(1,t.stageW),a=e>-(n+.04)&&e<1.04;if(a!==!t.isOffscreen&&(t.isOffscreen=!a,t.walker.classList.toggle("is-offscreen",!a)),a){const i=e*t.stageW;t.walker.style.transform=`translate3d(${i.toFixed(1)}px, 0, 0)`}const o=t.walking&&a;if(o!==t.visibleWalkActive||o&&t.visibleWalkDir!==t.dir)if(t.visibleWalkActive=o,t.visibleWalkDir=o?t.dir:0,t.walker.classList.toggle("is-walking",o),o){const i=t.dir<0?"lean-left":"lean-right";t.walker.classList.remove("lean-left","lean-right","is-peeking"),t.walker.classList.add(i),t.walker.classList.toggle("is-traveling",t.isTravel),j({gazeX:t.dir<0?-1.9:1.9,gazeY:t.isTravel?-.35:.2,headRot:t.dir<0?-2:2,holdMs:0});const s=t.peekX!==null&&!t.peekDone;t.isTravel&&!s&&Math.round(h.tabPos)===t.targetTab&&t.walker.classList.add("is-happy")}else t.isPeeking||t.walker.classList.remove("lean-left","lean-right","is-traveling"),!a&&t.walking&&t.walker.classList.remove("is-happy")}function fe(){if(!t.mounted||!t.walking)return;const e=t.walkerW/Math.max(1,t.stageW),n=t.x-h.tabPos;if(n>-(e+.04)&&n<1.04){if(clearTimeout(t.wakeTimer),t.wakeTimer=null,t.walkRafId)return;const o=i=>{t.walkRafId=null,!(!t.mounted||!t.walking)&&(Et(i),Q(),t.walking&&fe())};t.walkRafId=requestAnimationFrame(o)}else{if(t.walkRafId&&(cancelAnimationFrame(t.walkRafId),t.walkRafId=null),t.wakeTimer)return;const o=t.isTravel?t.offscreenSpeed:t.visibleSpeed;let i=Math.abs(t.targetX-t.x);if(t.dir>0){const r=h.tabPos-e-.03;t.x<r&&(i=Math.min(i,r-t.x))}else if(t.dir<0){const r=h.tabPos+1.03;t.x>r&&(i=Math.min(i,t.x-r))}const s=Math.max(24,Math.min(12e3,Math.round(i/Math.max(.05,o)*1e3)));t.wakeTimer=setTimeout(()=>{t.wakeTimer=null,!(!t.mounted||!t.walking)&&(Et(performance.now()),Q(),t.walking&&fe())},s)}}function fo(){!t.leanEl||te()||Re(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -7px, 0) scaleY(1.045)",offset:.26},{transform:"translate3d(0, 0, 0) scaleY(0.955)",offset:.5},{transform:"translate3d(0, -3.5px, 0) scaleY(1.025)",offset:.74},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Ue(){!t.leanEl||te()||Re(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -5.5px, 0) scaleY(1.04)",offset:.38},{transform:"translate3d(0, 0, 0) scaleY(0.965)",offset:.72},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Nt(e=-1){if(!t.mounted||!t.walker)return;const n=t.walker;n.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>n.classList.remove("is-happy"),850),J("both"),j({gazeX:e*2.1,gazeY:1.4,headRot:e*4.6,holdMs:420}),t.leanEl&&!te()&&Re(t.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"},{transform:`translate3d(${e*1.5}px, -4px, 0) scaleY(1.03) rotate(${e*2}deg)`,offset:.24},{transform:`translate3d(${e*4.5}px, 4px, 0) scaleY(0.91) rotate(${e*6.5}deg)`,offset:.56},{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function yn(e,n=.51){const a=!!e;if(t.chronoButtonX=n,t.chronoButtonActive===a||(t.chronoButtonActive=a,!a||!t.mounted||d.activeTab!=="today"||t.walking||t.isTravel||t.isPeeking||t.pendingAction))return;const{minX:o,maxX:i}=Qe(0);if(t.x<o-.01){const s=Math.min(i,o+G(.01,Math.max(.02,i-o)));if(t.spotRatioByTab[0]=(s-o)/Math.max(.01,i-o),te()){t.x=s,t.targetX=s,Q();return}pe(),t.targetTab=0,t.targetX=s,t.dir=1,t.isTravel=!1,t.visibleSpeed=.34,De(.34),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}}function po(e){const n=()=>{typeof e=="function"&&e()};if(t.pendingAction){const p=t.pendingAction;t.pendingAction=null,pe(),t.walking=!1,t.dir=0,Q(),Nt(-1),typeof p.onPress=="function"&&p.onPress();return}const a=t.mounted&&!t.isOffscreen&&d.activeTab==="today"&&Math.floor(Math.max(0,Math.min(2.99,t.x)))===0;if(!a||te()){a&&Nt(-1),n();return}const o=t.chronoButtonX||.51,{minX:i,maxX:s,wf:r}=Qe(0),l=Math.max(.42,Math.min(s,o-r*.14)),c=Math.max(i,Math.min(s,o+.18)),f=Math.abs(l-t.x),m=()=>{const p=t.x>=o-r*.35?-1:1;Nt(p),n(),Math.abs(c-t.x)>.04&&(clearTimeout(t.tapStrollTimer),t.tapStrollTimer=setTimeout(()=>{t.tapStrollTimer=null,!(!t.mounted||t.walking||t.pendingAction||d.activeTab!=="today")&&(t.targetTab=0,t.targetX=c,t.dir=c>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=.28,De(.28),t.walking=!0,t.lastTs=performance.now(),Q(),fe())},340))};if(f<.04){m();return}pe(),we(),t.pendingAction={type:"chrono-press",onPress:m},t.targetTab=0,t.targetX=l,t.dir=l>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=.68,De(.68),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}function ho(){if(!t.mounted||!t.walker)return;const e=t.walker;e.classList.add("is-happy"),clearTimeout(t.happyTimer),t.happyTimer=setTimeout(()=>{e.classList.remove("is-happy")},Math.round(G(1450,2100)));const n=["double-hop","soft-hop","warm-greet"];let a=n[Math.floor(Math.random()*n.length)];if(a===t.lastArrivalKind&&(a=n[(n.indexOf(a)+1)%n.length]),t.lastArrivalKind=a,!te()){const o=(Math.random()<.5?-1:1)*G(1.8,3.2);a==="double-hop"?(fo(),J("both"),j({gazeX:0,gazeY:-.75,headRot:o,holdMs:1550})):a==="soft-hop"?(Ue(),J(Math.random()<.5?"left":"right"),j({gazeX:G(-.8,.8),gazeY:-.85,headRot:o*1.15,holdMs:1450})):(J("both"),Ke(!0),j({gazeX:0,gazeY:-.6,headRot:o,holdMs:1650}))}a!=="warm-greet"&&Rt("happy")}function vn(){const e=t.isTravel,n=!t.isOffscreen,a=t.pendingAction,o=t.dodgeGoal;if(t.pendingAction=null,t.dodgeGoal=null,pe(),we(),t.x=t.targetX,t.walking=!1,t.isTravel=!1,t.dir=0,t.lastTs=0,Q(),a&&typeof a.onPress=="function"){a.onPress(),Ce();return}if(o==="edge"){Qn(t.dodgeSide),Ce(),!t.manualEdgeLock&&!t.isUserScrolling&&(clearTimeout(t.dodgeReenterTimer),t.dodgeReenterTimer=setTimeout(()=>{t.dodgeReenterTimer=null,t.mounted&&!t.manualEdgeLock&&!t.isUserScrolling&&Be({fromScroll:!1})},650));return}_t({allowReenter:!0}),e&&n&&t.dodgeMode==="none"?ho():t.walker&&t.dodgeMode==="none"&&(t.walker.classList.remove("is-happy"),j({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:0})),Ce()}function mo(e){if(!t.mounted)return;const n=Math.max(0,Math.min(2,e)),a=t.targetTab;if(t.pendingAction){const C=t.pendingAction;t.pendingAction=null,typeof C.onPress=="function"&&C.onPress()}clearTimeout(t.dodgeReenterTimer),clearTimeout(t.scrollIdleTimer),t.dodgeReenterTimer=null,t.scrollIdleTimer=null,t.dodgeGoal=null,t.manualEdgeLock=!1,t.isUserScrolling=!1,Dt(),t.dodgeMode!=="none"&&(t.dodgeMode="none",ft(),Te(!1));const o=performance.now();t.walking&&Et(o);const i=Math.floor(Math.max(0,Math.min(2.99,t.x)));(n!==a||i!==n)&&(t.spotRatioByTab[n]=an(t.spotRatioByTab[n],.26));const r=ze(n);t.targetTab=n;const l=Math.abs(r-t.x);if(l<.015){we(),t.x=r,t.targetX=r,Q(),Be({fromScroll:!1});return}if(te()){pe(),we(),t.walking=!1,t.isTravel=!1,t.x=r,t.targetX=r,Q(),Be({fromScroll:!1});return}const c=t.walking&&t.isTravel||t.isPeeking,f=i===n;we(),t.targetX=r,t.dir=r>=t.x?1:-1,t.isTravel=c||!f||l>.45;const m=["eager","eager","casual","casual","dreamy"];let p=m[Math.floor(Math.random()*m.length)];p===t.lastMood&&(p=p==="eager"?"casual":p==="dreamy"?"eager":"dreamy"),t.lastMood=p;let g,v;p==="eager"?(g=Math.round(G(120,440)),v=G(.255,.295)):p==="casual"?(g=Math.round(G(1150,2650)),v=G(.215,.25)):(g=Math.round(G(3e3,4800)),v=G(.185,.222)),t.visibleSpeed=v,De(v);const{wf:b}=Qe(n);let y=0;t.dir>0?y=Math.max(0,n-b-t.x):y=Math.max(0,t.x-(n+1));const k=G(1.02,1.28),T=y>1.3?y/G(4.1,5.1):0;if(t.offscreenSpeed=Math.max(Un*.9,Math.min(.39,Math.max(v*k,T))),!f){const C=t.lastTripPeeked?.26:.46;if(Math.random()<C){const A=t.dir>0?n-b*G(.48,.6):n+1-b*G(.38,.5),D=(A-t.x)*t.dir>.08,$=(r-A)*t.dir>b*.42;D&&$?(t.peekX=A,t.peekDone=!1,t.lastTripPeeked=!0):t.lastTripPeeked=!1}else t.lastTripPeeked=!1}if(clearTimeout(t.wakeTimer),t.wakeTimer=null,c){t.walking=!0,t.lastTs=o,Q(),fe();return}pe(),t.walking=!1,Q(),t.startTimer=setTimeout(()=>{t.startTimer=null,t.mounted&&(t.walking=!0,t.lastTs=performance.now(),Q(),fe())},g)}function j({gazeX:e=0,gazeY:n=0,headRot:a=0,headTy:o=0,holdMs:i=0}={}){if(!(!t.mounted||te())){t.headPivot&&(t.headPivot.style.transform=`rotate(${a.toFixed(2)}deg) translateY(${o.toFixed(2)}px)`);for(const s of t.pupils)s.style.transform=`translate(${e.toFixed(2)}px, ${n.toFixed(2)}px)`;clearTimeout(t.gazeResetTimer),i>0&&(t.gazeResetTimer=setTimeout(()=>{if(!(!t.mounted||t.walking||t.isPeeking||t.dodgeMode!=="none")){t.headPivot&&(t.headPivot.style.transform="rotate(0deg) translateY(0px)");for(const s of t.pupils)s.style.transform="translate(0px, 0px)"}},i))}}function Ke(e=!1){const n=t.walker;!n||t.isOffscreen||te()||(n.classList.add("is-blinking"),clearTimeout(t.blinkOffTimer),t.blinkOffTimer=setTimeout(()=>{n.classList.remove("is-blinking"),e&&(t.blinkOffTimer=setTimeout(()=>{n.classList.add("is-blinking"),t.blinkOffTimer=setTimeout(()=>{n.classList.remove("is-blinking")},95)},140))},105))}function J(e="both"){if(!t.mounted||t.isOffscreen||te())return;const n={duration:460,easing:"cubic-bezier(0.4, 0, 0.2, 1)"};(e==="left"||e==="both")&&t.earLeft&&Re(t.earLeft,[{transform:"rotate(0deg)"},{transform:"rotate(-8.5deg)",offset:.36},{transform:"rotate(2.2deg)",offset:.72},{transform:"rotate(0deg)"}],n),(e==="right"||e==="both")&&t.earRight&&Re(t.earRight,[{transform:"rotate(0deg)"},{transform:"rotate(8.5deg)",offset:.36},{transform:"rotate(-2.2deg)",offset:.72},{transform:"rotate(0deg)"}],n)}function go(){te()||(ea(),Ce())}function ea(){if(clearTimeout(t.blinkTimer),!t.mounted||te())return;const e=G(2400,7200);t.blinkTimer=setTimeout(()=>{t.mounted&&(!t.isOffscreen&&!t.isPeeking&&Ke(Math.random()<.17),ea())},e)}function Ce(){if(clearTimeout(t.spontaneousTimer),!t.mounted||te())return;const e=Math.random()<.32?G(2500,4200):G(4800,9200);t.spontaneousTimer=setTimeout(()=>{if(!t.mounted)return;if(t.walking||t.isPeeking||t.isWalkPaused||t.startTimer||t.isOffscreen||h.isGliding||t.dodgeMode!=="none"){Ce();return}const n=t.walker;if(!n)return;const o=d.activeTab==="today"&&Math.floor(t.x)===0?["still","still","ear-l","ear-r","ears-both","glance-sem","glance-up","look-around","head-tilt","posture","stroll","stroll"]:["still","still","still","ear-l","ear-r","glance-up","look-around","head-tilt","posture","stroll"];let i=o[Math.floor(Math.random()*o.length)];if(i===t.lastSpontaneousKind&&i!=="still"&&(i="still"),t.lastSpontaneousKind=i,i==="ear-l")J("left");else if(i==="ear-r")J("right");else if(i==="ears-both")J("both");else if(i==="glance-sem")j({gazeX:-1.9,gazeY:-.5,headRot:-1.9,holdMs:Math.round(G(1400,2200))});else if(i==="glance-up"){const s=G(-1.4,1.4);j({gazeX:s,gazeY:-1.35,headRot:s*.9,holdMs:Math.round(G(1500,2300))})}else if(i==="look-around"){const s=Math.random()<.5?-1:1;j({gazeX:s*2,gazeY:-.2,headRot:s*1.9,holdMs:0}),clearTimeout(t.lookTimer),t.lookTimer=setTimeout(()=>{t.lookTimer=null,!(!t.mounted||t.walking||t.isPeeking||t.dodgeMode!=="none")&&j({gazeX:-s*1.8,gazeY:-.3,headRot:-s*1.6,holdMs:950})},Math.round(G(520,820)))}else if(i==="head-tilt"){const s=Math.random()<.5?-1:1;j({gazeX:s*.8,gazeY:.2,headRot:s*G(2.4,3.8),holdMs:Math.round(G(1800,2600))})}else i==="posture"?(n.classList.add("posture-shift"),setTimeout(()=>n.classList.remove("posture-shift"),Math.round(G(1800,2600)))):i==="stroll"&&ta();Ce()},e)}function ta(){if(!t.mounted||t.isTravel||t.isPeeking||t.dodgeMode!=="none")return;const e=Math.max(0,xe.indexOf(d.activeTab));if(Math.floor(Math.max(0,Math.min(2.99,t.x)))!==e)return;const{minX:a,maxX:o}=Qe(e),i=Je(d.activeTab),s=i?Bt(i):null;let r=null;for(let c=0;c<5;c++){const f=an(t.spotRatioByTab[e]??.5,.24),m=a+f*(o-a);if(!s||s.boxes.length===0){r=f;break}const p=pt(i,s,m,e);if(!p.hitInteractive&&p.maxOverlap===0){r=f;break}}if(r===null)return;t.spotRatioByTab[e]=r;const l=ze(e);if(!(Math.abs(l-t.x)<.025)){if(te()){t.x=l,t.targetX=l,Q(),_t({allowReenter:!0});return}pe(),we(),t.targetTab=e,t.targetX=l,t.dir=l>=t.x?1:-1,t.isTravel=!1,t.visibleSpeed=G(je*.82,je*1.18),De(t.visibleSpeed),t.walking=!0,t.lastTs=performance.now(),Q(),fe()}}const Z={mountHabitat:null,updateHabitat:null,teardownHabitat:null,flushHabitatNote:null,renderHistory:null,syncHistorySelectedDay:null,renderSettings:null};function yo(e){Object.assign(Z,e)}function Ne(e){var a;const n=!!e;h.isGliding!==n&&(h.isGliding=n,(a=h.shellEl)==null||a.classList.toggle("is-gliding",n))}function ot(){h.tabRafId&&(cancelAnimationFrame(h.tabRafId),h.tabRafId=null),h.tabLastTs=0}function it(){h.scrubRafId&&(cancelAnimationFrame(h.scrubRafId),h.scrubRafId=null)}function qt(){h.scrubRafId||(h.scrubRafId=requestAnimationFrame(()=>{h.scrubRafId=null,qe()}))}function on(){h.idleWarmId!==null&&(h.idleWarmIsRic&&typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(h.idleWarmId):clearTimeout(h.idleWarmId),h.idleWarmId=null,h.idleWarmIsRic=!1)}function ht(){if(!h.mounted||h.scrubActive||!h.dirty.history&&!h.dirty.settings)return;on();const e=()=>{if(h.idleWarmId=null,h.idleWarmIsRic=!1,!(!h.mounted||h.scrubActive||h.tabRafId)){if(h.dirty.history){he("history"),h.dirty.settings&&ht();return}h.dirty.settings&&he("settings")}};typeof window.requestIdleCallback=="function"?(h.idleWarmIsRic=!0,h.idleWarmId=window.requestIdleCallback(e,{timeout:1100})):(h.idleWarmIsRic=!1,h.idleWarmId=setTimeout(e,220))}function na(){var e;ot(),it(),on(),Ne(!1),ro(),(e=Z.teardownHabitat)==null||e.call(Z);for(const n of h.cleanupListeners)try{n()}catch{}h.cleanupListeners=[],h.mounted=!1,h.shellEl=null,h.trackEl=null,h.wallConcreteEl=null,h.floorTrackEl=null,h.tilesEl=null,h.activeBarEl=null,h.tileBtns=[],h.panes={today:null,history:null,settings:null},h.paneList=[],h.dirty={history:!0,settings:!0},h.tileW=120,h.lastActiveBtnIdx=-1,h.isGliding=!1,h.scrubActive=!1,h.suppressTileClick=!1}function qe(){if(!h.mounted)return;const e=h.tabPos;h.trackEl&&(h.trackEl.style.transform=`translate3d(${(-e*33.333333).toFixed(4)}%, 0, 0)`),h.wallConcreteEl&&(h.wallConcreteEl.style.transform=`translate3d(${(-e*24).toFixed(3)}%, 0, 0)`),h.floorTrackEl&&(h.floorTrackEl.style.transform=`rotateX(60deg) translate3d(${(-e*20).toFixed(4)}%, 0, 0)`),h.activeBarEl&&(h.activeBarEl.style.transform=`translate3d(${(e*100).toFixed(2)}%, 0, 0)`);const n=h.paneList;for(let o=0;o<n.length;o++){const i=n[o];if(!i)continue;const s=Math.abs(o-e)<.999?"visible":"hidden";i.style.visibility!==s&&(i.style.visibility=s)}t.mounted&&(t.walking&&Et(performance.now()),Q(),t.walking&&!t.isOffscreen&&!t.walkRafId&&fe());const a=Math.max(0,Math.min(2,Math.round(e)));if(a!==h.lastActiveBtnIdx){h.lastActiveBtnIdx=a;for(let o=0;o<h.tileBtns.length;o++)h.tileBtns[o].classList.toggle("active",o===a)}}function he(e){var n,a,o,i,s;if(h.mounted)if(e==="today"){const r=h.panes.today;if(!r)return;u.mounted?(a=Z.updateHabitat)==null||a.call(Z,{}):(n=Z.mountHabitat)==null||n.call(Z,r)}else e==="history"?h.dirty.history&&h.panes.history?(h.dirty.history=!1,(o=Z.renderHistory)==null||o.call(Z,h.panes.history),gn("history")):h.panes.history&&((i=Z.syncHistorySelectedDay)==null||i.call(Z,h.panes.history)):e==="settings"&&h.dirty.settings&&h.panes.settings&&(h.dirty.settings=!1,(s=Z.renderSettings)==null||s.call(Z,h.panes.settings),gn("settings"))}function Wt(){on(),he("today"),he("history"),he("settings")}function zt(e){return e<0?e*.22:e>2?2+(e-2)*.22:e}function Pe(e,{immediate:n=!1,initialVelocity:a=null}={}){var c,f,m;const o=typeof e=="number"?Math.max(0,Math.min(2,e)):Math.max(0,xe.indexOf(e)),i=xe[o],s=d.activeTab;ut(),he(i),Math.abs(o-h.tabPos)>1.05&&he("history"),s==="today"&&i!=="today"&&((c=Z.flushHabitatNote)==null||c.call(Z,{playAudio:!1}),(f=u.splitflap)==null||f.blur()),d.activeTab=i,document.body.classList.toggle("mode-habitat",i==="today"),i==="today"&&u.mounted&&((m=Z.updateHabitat)==null||m.call(Z,{})),mo(o),h.tabTarget=o;const r=a!==null?a:h.tabVel;if(n||te()||!h.tabRafId&&Math.abs(o-h.tabPos)<.002&&Math.abs(r)<.015){ot(),it(),h.tabPos=o,h.tabVel=0,qe(),Ne(!1);return}if(a!==null&&(h.tabVel=a),Ne(!0),h.tabRafId)return;h.tabLastTs=0;const l=p=>{if(!h.mounted||h.scrubActive){h.tabRafId=null,h.tabLastTs=0;return}const g=h.tabLastTs?Math.min(.032,(p-h.tabLastTs)/1e3):.016;h.tabLastTs=p;const v=h.tabTarget-h.tabPos,b=v*340-h.tabVel*35;if(h.tabVel+=b*g,h.tabPos+=h.tabVel*g,Math.abs(v)<.002&&Math.abs(h.tabVel)<.015){h.tabPos=h.tabTarget,h.tabVel=0,h.tabRafId=null,h.tabLastTs=0,qe(),Ne(!1);return}qe(),h.tabRafId=requestAnimationFrame(l)};h.tabRafId=requestAnimationFrame(l)}function vo(){const e=h.tilesEl;if(!e)return;const n=()=>{const M=e.clientWidth;M>0&&(h.tileW=Math.max(60,M/3))};if(n(),typeof ResizeObserver=="function"){const M=new ResizeObserver(n);M.observe(e),h.cleanupListeners.push(()=>M.disconnect())}h.tileBtns.forEach((M,x)=>{M.addEventListener("click",()=>{if(h.suppressTileClick){h.suppressTileClick=!1;return}x===xe.indexOf(d.activeTab)&&Math.abs(h.tabPos-x)<.02||(_("tick"),Pe(x))})});let a=!1,o=!1,i=0,s=0,r=0,l=0,c=0,f=0,m=120,p=0;const g=M=>{if(M.touches.length!==1)return;const x=M.touches[0];a=!0,o=!1,i=x.clientX,s=x.clientY,r=x.clientX,l=performance.now(),c=0,f=h.tabPos,m=h.tileW,p=Math.max(0,Math.min(2,Math.round(h.tabPos)))},v=M=>{var B;if(!a||M.touches.length!==1)return;const x=M.touches[0],W=x.clientX-i,R=x.clientY-s;if(!o){if(Math.hypot(W,R)<6)return;if(Math.abs(R)>Math.abs(W)*1.4){a=!1;return}o=!0,h.scrubActive=!0,ot(),Wt(),Ne(!0),ut(),(B=u.splitflap)!=null&&B.isFocused()&&u.splitflap.blur()}M.preventDefault();const F=performance.now(),X=Math.max(1,F-l);c=(x.clientX-r)/X,r=x.clientX,l=F,h.tabPos=zt(f+W/m),qt();const S=Math.max(0,Math.min(2,Math.round(h.tabPos)));S!==p&&(p=S,_("tick"))},b=()=>{if(!a||(a=!1,!o))return;o=!1,h.scrubActive=!1,it(),qe(),h.suppressTileClick=!0,setTimeout(()=>{h.suppressTileClick=!1},80);const M=c*1e3/m,x=Math.max(-.55,Math.min(.55,M*.085)),W=Math.max(0,Math.min(2,Math.round(h.tabPos+x)));Pe(W,{initialVelocity:Math.max(-10,Math.min(10,M))})};e.addEventListener("touchstart",g,{passive:!0}),e.addEventListener("touchmove",v,{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0});let y=!1,k=!1,T=0,C=0,A=0,D=0,$=0,P=120,H=0;const w=M=>{M.pointerType!=="mouse"||M.button!==0||(y=!0,k=!1,T=M.clientX,C=M.clientX,A=performance.now(),D=0,$=h.tabPos,P=h.tileW,H=Math.max(0,Math.min(2,Math.round(h.tabPos))))},E=M=>{if(!y)return;const x=M.clientX-T;if(!k&&Math.abs(x)<6)return;k||(k=!0,h.scrubActive=!0,ot(),Wt(),Ne(!0),ut());const W=performance.now(),R=Math.max(1,W-A);D=(M.clientX-C)/R,C=M.clientX,A=W,h.tabPos=zt($+x/P),qt();const F=Math.max(0,Math.min(2,Math.round(h.tabPos)));F!==H&&(H=F,_("tick"))},I=()=>{if(!y||(y=!1,!k))return;k=!1,h.scrubActive=!1,it(),qe(),h.suppressTileClick=!0,setTimeout(()=>{h.suppressTileClick=!1},80);const M=D*1e3/P,x=Math.max(-.55,Math.min(.55,M*.085)),W=Math.max(0,Math.min(2,Math.round(h.tabPos+x)));Pe(W,{initialVelocity:Math.max(-10,Math.min(10,M))})};e.addEventListener("pointerdown",w),window.addEventListener("pointermove",E),window.addEventListener("pointerup",I),window.addEventListener("pointercancel",I);let q=0,O=!1,L=0,Y=null;const ae=M=>{M.preventDefault(),M.stopPropagation();const x=Math.abs(M.deltaX)>=Math.abs(M.deltaY)?M.deltaX:M.deltaY;if(Math.abs(x)<1)return;if(clearTimeout(Y),Y=setTimeout(()=>{q=0,O=!1,Pe(d.activeTab)},140),O){if(performance.now()-L<240)return;O=!1}Wt(),Ne(!0),q+=x;const W=38,R=xe.indexOf(d.activeTab),F=Math.max(-.42,Math.min(.42,q/W*.38));if(ot(),h.tabPos=zt(R+F),qt(),Math.abs(q)>=W){const X=q>0?1:-1,S=Math.max(0,Math.min(2,R+X));q=0,O=!0,L=performance.now(),it(),S!==R&&_("tick"),Pe(S)}};e.addEventListener("wheel",ae,{passive:!1}),h.cleanupListeners.push(()=>{clearTimeout(Y),e.removeEventListener("touchstart",g),e.removeEventListener("touchmove",v),e.removeEventListener("touchend",b),e.removeEventListener("touchcancel",b),e.removeEventListener("pointerdown",w),e.removeEventListener("wheel",ae),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",I),window.removeEventListener("pointercancel",I)})}function aa(){na();const e=ie.rootEl;if(!e)return;e.classList.add("has-shell");const n=Math.max(0,xe.indexOf(d.activeTab));document.body.classList.toggle("mode-habitat",d.activeTab==="today");const a=Ua(),o=a?`background-image:url(${a})`:"";e.innerHTML=`
        <div class="app-device-frame">
            <div class="app-stage-shell" id="app-stage-shell">
                <div class="ios-status-cap" aria-hidden="true"></div>
                <!-- 1. Parete continua in cemento architettonico gettato (zero piastrelle) -->
                <div class="app-wall-backdrop" aria-hidden="true">
                    <div class="wall-concrete-track" id="wall-concrete-track" style="${o}"></div>
                </div>

                <!-- 2. Piano calpestabile superiore del marciapiede in cemento continuo scorrevole -->
                <div class="sidewalk-ledge-layer" aria-hidden="true">
                    <div class="sidewalk-floor-track" id="sidewalk-floor-track">
                        <div class="sidewalk-floor-concrete" style="${o}"></div>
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
                        <div class="sidewalk-face-concrete" style="${o}"></div>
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
    `,h.mounted=!0,h.shellEl=document.getElementById("app-stage-shell"),h.trackEl=document.getElementById("app-views-track"),h.wallConcreteEl=document.getElementById("wall-concrete-track"),h.floorTrackEl=document.getElementById("sidewalk-floor-track"),h.tilesEl=document.getElementById("sidewalk-tiles"),h.activeBarEl=document.getElementById("sidewalk-active-bar"),h.tileBtns=Array.from(h.tilesEl.querySelectorAll(".nav-tile"));const i=document.getElementById("pane-today"),s=document.getElementById("pane-history"),r=document.getElementById("pane-settings");h.panes={today:i,history:s,settings:r},h.paneList=[i,s,r],h.dirty={history:!0,settings:!0},h.lastActiveBtnIdx=-1,h.isGliding=!1,h.tabPos=n,h.tabTarget=n,h.tabVel=0,vo(),co(n),he("today"),d.activeTab!=="today"&&he(d.activeTab),qe(),ht()}function ce(){var e;h.mounted&&(h.dirty.history=!0,h.dirty.settings=!0,u.mounted&&((e=Z.updateHabitat)==null||e.call(Z,{})),d.activeTab==="history"?he("history"):d.activeTab==="settings"&&he("settings"),ht())}const Kt=3,Fe=22,bo=new Set([".",",","!","?",":",";","-","'",'"',"(",")","/","+","&","%","·","…"]);function wo(e){if(!e||e==="	"||e==="\r")return" ";if(e==="’"||e==="‘"||e==="`")return"'";if(e==="“"||e==="”")return'"';if(e==="–"||e==="—")return"-";const n=e.toUpperCase();if(/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(n)||bo.has(n))return n;const a=n.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/^[A-Z0-9]$/.test(a)?a:" "}function bn(e,{rows:n=Kt,cols:a=Fe,caretOffset:o=-1,focused:i=!1}={}){const s=String(e??""),r=Array.from({length:n},()=>Array(a).fill(" "));if(!s.trim()){if(!i){const T="NOTA",C=Math.floor(n/2),A=Math.floor((a-T.length)/2);for(let D=0;D<T.length;D++)r[C][A+D]=T[D];return{grid:r,isPlaceholder:!0,overflow:!1,caret:null}}return{grid:r,isPlaceholder:!1,overflow:!1,caret:{row:0,col:0}}}let c=0,f=0,m=!1,p=null;const g=i&&o>=0,v=(T,C)=>{if(!g||p!==null)return;const A=Math.min(n-1,Math.max(0,T)),D=Math.min(a-1,Math.max(0,C));p={row:A,col:D}},b=s.length;let y=0,k=!1;for(;y<b;){const T=s[y];if(T===`
`){if(g&&o===y&&v(c,f),y++,k=!1,c++,f=0,c>=n){s.slice(y).trim().length>0&&(m=!0);break}continue}if(T===" "||T==="	"||T==="\r"){const P=y;for(;y<b&&(s[y]===" "||s[y]==="	"||s[y]==="\r");)g&&o===y&&v(c,Math.min(a-1,f+(f>0?1:0))),y++;f>0&&y>P&&(k=!0);continue}const C=y;for(;y<b&&s[y]!==" "&&s[y]!==`
`&&s[y]!=="	"&&s[y]!=="\r";)y++;const A=s.slice(C,y),D=k&&f>0,$=D?1:0;if(f>0&&A.length<=a&&f+$+A.length>a){if(c++,f=0,k=!1,c>=n){m=!0;break}}else if(D){if(f+1<a)f+=1;else if(c++,f=0,c>=n){m=!0;break}k=!1}for(let P=0;P<A.length;P++){const H=C+P;if(f>=a&&(c++,f=0,c>=n)){m=!0;break}g&&o===H&&v(c,f),r[c][f]=wo(A[P]),f++}if(g&&o===y&&(f<a?v(c,f):c+1<n?v(c+1,0):v(n-1,a-1)),m)break}if(g&&p===null)if(c<n)if(k&&f>=a-1&&c+1<n)p={row:c+1,col:0};else{const T=Math.min(a-1,f+(k&&f>0&&f<a-1?1:0));p={row:c,col:T}}else p={row:n-1,col:a-1};return m&&(r[n-1][a-1]="…"),{grid:r,isPlaceholder:!1,overflow:m,caret:p}}function oa(e,n=" "){return{el:e,topGlyph:e.querySelector(".sf-top .sf-glyph"),botGlyph:e.querySelector(".sf-bot .sf-glyph"),ch:n,placeholder:!1,animTop:null,animBot:null,leafTop:null,leafTopGlyph:null,leafBot:null,leafBotGlyph:null}}function xo(e){if(e.leafTop&&e.leafBot)return;const n=document.createElement("span");n.className="sf-leaf sf-leaf-top";const a=document.createElement("span");a.className="sf-glyph",n.appendChild(a);const o=document.createElement("span");o.className="sf-leaf sf-leaf-bot";const i=document.createElement("span");i.className="sf-glyph",o.appendChild(i),e.el.appendChild(n),e.el.appendChild(o),e.leafTop=n,e.leafTopGlyph=a,e.leafBot=o,e.leafBotGlyph=i}function mt(e){if(e.animTop){try{e.animTop.cancel()}catch{}e.animTop=null}if(e.animBot){try{e.animBot.cancel()}catch{}e.animBot=null}e.el.classList.remove("is-flipping")}function st(e,n,a=!1){mt(e),e.ch=n,e.placeholder=a,e.topGlyph.textContent=n,e.botGlyph.textContent=n,e.el.classList.toggle("is-empty",n===" "),e.el.classList.toggle("is-placeholder",a&&n!==" ")}function ia(e,n,a,o,i,s=68){if(i()||a===" "||typeof e.el.animate!="function")return st(e,a,o),!1;mt(e),xo(e),e.ch=a,e.placeholder=o,e.topGlyph.textContent=a,e.botGlyph.textContent=n,e.leafTopGlyph.textContent=n,e.leafBotGlyph.textContent=a,e.el.classList.remove("is-empty"),e.el.classList.toggle("is-placeholder",o),e.el.classList.add("is-flipping");const r=e.leafTop.animate([{transform:"perspective(220px) rotateX(0deg)",opacity:1},{transform:"perspective(220px) rotateX(-90deg)",opacity:.78}],{duration:s,easing:"cubic-bezier(0.55, 0.05, 0.85, 0.45)",fill:"forwards"}),l=e.leafBot.animate([{transform:"perspective(220px) rotateX(90deg)",opacity:.78},{transform:"perspective(220px) rotateX(0deg)",opacity:1}],{delay:s,duration:s,easing:"cubic-bezier(0.18, 0.72, 0.35, 1)",fill:"forwards"});return e.animTop=r,e.animBot=l,l.onfinish=()=>{e.animBot===l&&(e.botGlyph.textContent=a,mt(e))},!0}function ko(e,{prefersReducedMotion:n=()=>!1,onInput:a=()=>{},onFocusChange:o=()=>{},onBlurFlush:i=()=>{},onDayFlipSound:s=()=>{},onOpenOverflow:r=()=>{}}={}){if(!e)return null;const l=Kt*Fe,c=Array.from({length:l},(x,W)=>{const R=Math.floor(W/Fe),F=W%Fe;return`<span class="sf-cell is-empty" data-r="${R}" data-c="${F}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`}).join("");e.innerHTML=`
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
    `;const f=e.querySelector("#splitflap-housing"),m=e.querySelector("#splitflap-textarea"),p=e.querySelector("#sf-done-btn"),g=e.querySelector("#sf-overflow-btn"),b=Array.from(e.querySelectorAll(".sf-cell")).map(x=>oa(x," "));let y=!1,k="",T=-1,C=null,A=null,D=[];const $=()=>{clearTimeout(C),C=null,A&&(cancelAnimationFrame(A),A=null),D=[]},P=(x,W,R,F)=>{ia(x,W,R,F,n,68)},H=x=>{const W=x?x.row*Fe+x.col:-1;T!==W&&(T>=0&&b[T]&&b[T].el.classList.remove("is-caret"),T=W,T>=0&&b[T]&&b[T].el.classList.add("is-caret"))},w=(x,{mode:W="instant"}={})=>{const R=y?m.selectionStart??x.length:-1,F=bn(x,{caretOffset:R,focused:y});g==null||g.classList.toggle("hidden",!F.overflow),H(F.caret);const X=[];for(let S=0;S<Kt;S++)for(let B=0;B<Fe;B++){const z=S*Fe+B,V=b[z],K=F.grid[S][B];(V.ch!==K||V.placeholder!==F.isPlaceholder)&&X.push({cell:V,prevCh:V.ch,nextCh:K,r:S,c:B})}if(X.length===0)return!1;if(W==="instant"||n()){for(const S of X)st(S.cell,S.nextCh,F.isPlaceholder);return W==="day"&&n()&&typeof f.animate=="function"&&f.animate([{opacity:.72},{opacity:1}],{duration:140,easing:"ease-out"}),!0}if(W==="type"){for(const S of X)S.nextCh===" "?st(S.cell," ",F.isPlaceholder):P(S.cell,S.prevCh,S.nextCh,F.isPlaceholder);return!0}if(W==="day"){const S=performance.now(),B=[];for(const z of X){if(z.nextCh===" "){st(z.cell," ",F.isPlaceholder);continue}const V=Math.min(220,Math.round((z.r*2.2+z.c*.65)*15));B.push({cell:z.cell,prevCh:z.prevCh,nextCh:z.nextCh,isPlaceholder:F.isPlaceholder,due:S+V})}if(B.length>0){B.sort((V,K)=>V.due-K.due),D=B,s();const z=V=>{for(;D.length>0&&D[0].due<=V;){const K=D.shift();P(K.cell,K.prevCh,K.nextCh,K.isPlaceholder)}D.length>0?A=requestAnimationFrame(z):A=null};A=requestAnimationFrame(z)}return!0}return!1},E=()=>{if(!y)return;const x=m.selectionStart??m.value.length,W=bn(m.value,{caretOffset:x,focused:!0});H(W.caret)},I=()=>{$(),k=m.value,w(k,{mode:"type"}),a(k)},q=()=>{$(),y=!0,f.classList.add("is-focused"),w(m.value,{mode:"instant"}),o(!0)},O=()=>{y=!1,f.classList.remove("is-focused"),w(m.value,{mode:"instant"}),o(!1),i(m.value)},L=x=>{x.key==="Escape"&&m.blur()},Y=x=>{x.preventDefault(),x.stopPropagation(),m.blur()},ae=x=>{x.stopPropagation(),m.blur()},M=x=>{x.stopPropagation(),m.blur(),r()};return m.addEventListener("input",I),m.addEventListener("focus",q),m.addEventListener("blur",O),m.addEventListener("keydown",L),m.addEventListener("keyup",E),m.addEventListener("click",E),p==null||p.addEventListener("mousedown",Y),p==null||p.addEventListener("click",ae),g==null||g.addEventListener("click",M),w("",{mode:"instant"}),{setValue(x,{animateDay:W=!1}={}){const R=String(x??"");if($(),k=R,document.activeElement!==m&&(m.value=R),!W){w(R,{mode:"instant"});return}C=setTimeout(()=>{C=null,w(k,{mode:"day"})},115)},focus(){m.focus();try{const x=m.value.length;m.setSelectionRange(x,x),E()}catch{}},blur(){m.blur()},isFocused(){return y},getValue(){return m.value},setSaveIndicator(x){f.classList.toggle("is-saving",x==="saving")},destroy(){$();for(const x of b)mt(x);m.removeEventListener("input",I),m.removeEventListener("focus",q),m.removeEventListener("blur",O),m.removeEventListener("keydown",L),m.removeEventListener("keyup",E),m.removeEventListener("click",E),p==null||p.removeEventListener("mousedown",Y),p==null||p.removeEventListener("click",ae),g==null||g.removeEventListener("click",M)}}}function To(e){const n=Math.max(0,Math.min(359999,Math.floor(Number(e)||0))),a=Math.floor(n/3600),o=Math.floor(n%3600/60),i=n%60,s=String(a).padStart(2,"0"),r=String(o).padStart(2,"0"),l=String(i).padStart(2,"0"),c=a>0;return{showHours:c,digits:[s[0],s[1],r[0],r[1],l[0],l[1]],text:c?`${s}:${r}:${l}`:`${r}:${l}`}}function Mo(e,{prefersReducedMotion:n=()=>!1,onInputFocus:a=()=>{},onInputPreview:o=()=>{},onInputCommit:i=()=>{},onInputCancel:s=()=>{}}={}){if(!e)return null;const r=(P,H=!1)=>`
        <span class="sf-cell chrono-sf-cell${H?" is-hour-slot":""}" data-chrono-digit="${P}">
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
    `;const l=e.querySelector("#chrono-sf-housing"),c=e.querySelector("#hab-time-input"),m=Array.from(e.querySelectorAll(".chrono-sf-cell")).map(P=>oa(P,"0"));let p=0,g="00:00",v=0,b=!1,y=!1,k=!1;const T=()=>{y=!0,k=!1,l.classList.add("is-focused"),a(c);try{c.select()}catch{}},C=()=>{k=!0,o(c.value)},A=P=>{P.key==="Enter"?(P.preventDefault(),c.blur()):P.key==="Escape"&&(P.preventDefault(),k=!1,s(c),c.blur())},D=()=>{y=!1,l.classList.remove("is-focused"),k&&(k=!1,i(c.value))},$=()=>{(!y&&k||y)&&(k=!1,i(c.value))};return c==null||c.addEventListener("focus",T),c==null||c.addEventListener("input",C),c==null||c.addEventListener("keydown",A),c==null||c.addEventListener("blur",D),c==null||c.addEventListener("change",$),{setSeconds(P,{animate:H=!0}={}){const w=Math.max(0,Math.floor(Number(P)||0)),E=To(w);p=w,g=E.text,E.showHours!==b&&(b=E.showHours,l.classList.toggle("is-hours",b));let I=0;const q=E.showHours?0:2;for(let O=0;O<6;O++){const L=m[O],Y=E.digits[O];L.ch!==Y&&(I++,H&&O>=q?ia(L,L.ch,Y,!1,n,62):st(L,Y,!1))}return v=I,I>0&&l.setAttribute("aria-label",`Cronometro ${E.text}`),I},setInputValue(P,H=null){c&&(y||(c.value=String(P??"")),H&&c.setAttribute("aria-label",H))},setRunning(P){l.classList.toggle("is-running",!!P)},isFocused(){return y},blur(){c==null||c.blur()},getInputEl(){return c},getSeconds(){return p},getFormattedText(){return g},getLastChangedCount(){return v},destroy(){for(const P of m)mt(P);c==null||c.removeEventListener("focus",T),c==null||c.removeEventListener("input",C),c==null||c.removeEventListener("keydown",A),c==null||c.removeEventListener("blur",D),c==null||c.removeEventListener("change",$)}}}async function sa(e,n,{playAudio:a=!1}={}){var f,m,p;if(!d.user||!e)return;const o=String(n??"").trim(),i=tn(e),s=((i==null?void 0:i.note)||"").trim();if(o===s){(f=u.splitflap)==null||f.setSaveIndicator("idle");return}const r=d.notes,l=d.notesMap.get(e)||null,c=r.filter(g=>g.entry_date!==e);if(o){const g={entry_date:e,note:o,is_demo:!1};c.unshift(g),d.notesMap.set(e,g)}else d.notesMap.delete(e);d.notes=c,h.dirty.history=!0;try{const g=await Nn(d.user.id,e,o,!1);d.notes=d.notes.filter(v=>v.entry_date!==e),g?(d.notes.unshift(g),d.notesMap.set(e,g)):d.notesMap.delete(e),(m=u.splitflap)==null||m.setSaveIndicator("idle"),a&&Rt("flap")}catch{d.notes=r,l?d.notesMap.set(e,l):d.notesMap.delete(e),(p=u.splitflap)==null||p.setSaveIndicator("idle"),_("warning"),ke("Impossibile salvare la nota.")}}function So(e,n){var a;u.pendingNoteDate=e,u.pendingNoteText=n,(a=u.splitflap)==null||a.setSaveIndicator("saving"),clearTimeout(u.noteSaveTimer),u.noteSaveTimer=setTimeout(()=>{const o=u.pendingNoteDate,i=u.pendingNoteText;u.noteSaveTimer=null,u.pendingNoteDate=null,u.pendingNoteText=null,o!==null&&sa(o,i,{playAudio:!0})},550)}function _e({playAudio:e=!0}={}){if(clearTimeout(u.noteSaveTimer),u.noteSaveTimer=null,u.pendingNoteDate===null)return;const n=u.pendingNoteDate,a=u.pendingNoteText;u.pendingNoteDate=null,u.pendingNoteText=null,sa(n,a,{playAudio:e})}let rt=null;function Ge(e,n){return`${e}::${n}`}function ve(e,n){return!!(N.running&&N.entryDate===e&&N.categoryId===n)}function $e(e,n){if(ve(e,n)){const r=Math.max(0,Math.floor((Date.now()-N.startedAtMs)/1e3));return Math.max(0,N.baseSeconds+r)}const a=Ge(e,n),o=Le(e,n),i=o&&o.value_num!==null&&o.value_num!==void 0?Number(o.value_num):0,s=Math.max(0,Math.round(i*60));if(N.secondsByKey.has(a)){const r=N.secondsByKey.get(a);if(Math.abs(r-s)<=1)return r}return s}function ra(e){const n=Math.max(0,Math.round(Number(e)||0));return n<=0?null:Math.max(.02,Number((n/60).toFixed(2)))}function wn(e){const n=String(e??"").trim().replace(",",".");if(!n)return 0;if(n.includes(":")){const o=n.split(":").map(i=>Number(i.trim()));if(o.length===2&&Number.isFinite(o[0])&&Number.isFinite(o[1])&&o[0]>=0&&o[1]>=0)return Math.min(359999,Math.round(o[0]*60+o[1]));if(o.length===3&&o.every(i=>Number.isFinite(i)&&i>=0))return Math.min(359999,Math.round(o[0]*3600+o[1]*60+o[2]))}const a=Number(n);return!Number.isFinite(a)||a<=0?0:Math.min(359999,Math.round(a*60))}function It(e){if(e<=0)return"";const n=Number((e/60).toFixed(2));return String(n)}function sn(e,n,a){if(!(e!=null&&e.thresholdBands)||!n)return;const{yellowMin:o,greenMin:i}=Ze(n),s=i-1;e.thRedLabel&&(e.thRedLabel.textContent=`<${o}`),e.thYellowLabel&&(e.thYellowLabel.textContent=s>o?`${o}–${s}`:`${o}`),e.thGreenLabel&&(e.thGreenLabel.textContent=`≥${i}`);for(const r of e.thresholdBands)r.classList.toggle("is-reached",r.dataset.band===a)}function rn(e,n,{isNumeric:a=!1,isChronoLive:o=!1}={}){var i,s,r,l;(i=e.chassis)==null||i.classList.toggle("is-auto",a),(s=e.chassis)==null||s.classList.toggle("is-chrono-live",o),(r=e.semCap)==null||r.classList.toggle("is-auto",a),(l=e.semCap)==null||l.classList.toggle("is-chrono-live",o),["red","yellow","green"].forEach(c=>{var p,g,v,b,y;const f=e.lenses[c];if(!f)return;const m=n===c;(p=f.btn)==null||p.classList.toggle("active",m),(g=f.btn)==null||g.setAttribute("aria-pressed",String(m)),(v=f.btn)==null||v.setAttribute("aria-disabled",String(a)),(b=f.unit)==null||b.classList.toggle("is-lit",m),(y=f.wash)==null||y.classList.toggle("is-on",m)})}function Oe({animateFlip:e=!0}={}){var l,c,f,m;if(!N.running||!u.mounted||!u.refs)return;const n=u.refs,a=ee()[d.activeCategoryIndex];if(!!!(a&&a.type==="numeric"&&ve(d.selectedDate,a.id)))return;const i=$e(d.selectedDate,a.id);if(i===N.lastRenderedSec)return;N.lastRenderedSec=i,(l=u.chronoSplitflap)!=null&&l.isFocused()||((c=u.chronoSplitflap)==null||c.setSeconds(i,{animate:e}),(f=u.chronoSplitflap)==null||f.setInputValue(It(i))),(m=u.chronoSplitflap)==null||m.setRunning(!0);const s=i/60,r=i>0?be(a,s):null;rn(n,r,{isNumeric:!0,isChronoLive:!0}),sn(n,a,r),n.timeMinus&&(n.timeMinus.disabled=i<=0),r!==N.lastSemColor&&(N.lastSemColor=r,r&&(Rt(`lens-${r}`),j({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1100}),J("left")))}async function ln({silent:e=!1}={}){if(!N.running)return null;const n=N.entryDate,a=N.categoryId,o=Math.max(0,Math.round((Date.now()-N.startedAtMs)/1e3)),i=Math.max(0,N.baseSeconds+o);clearInterval(N.tickTimer),N.tickTimer=null,N.running=!1,N.categoryId=null,N.entryDate=null,N.startedAtMs=0,N.lastRenderedSec=-1,N.lastSemColor=null,N.secondsByKey.set(Ge(n,a),i);const s=ra(i);return e||_("chrono-stop"),await Ve(n,a,{value_color:null,value_num:s,silentFeedback:!0}),{totalSec:i,savedMin:s}}async function Eo(e,n){if(!n||n.type!=="numeric")return;N.running&&await ln({silent:!0});const a=$e(e,n.id);N.running=!0,N.categoryId=n.id,N.entryDate=e,N.baseSeconds=a,N.startedAtMs=Date.now(),N.lastRenderedSec=-1,N.lastSemColor=a>0?be(n,a/60):null,clearInterval(N.tickTimer),N.tickTimer=setInterval(()=>{Oe({animateFlip:!0})},250),_("chrono-start"),u.mounted&&(se({syncWheel:!1}),Oe({animateFlip:!1}))}function kt(e=null){var a;const n=e||((a=u.refs)==null?void 0:a.chronoFloorBtn);n&&(n.classList.add("is-pressing"),clearTimeout(rt),rt=setTimeout(()=>{rt=null,n.classList.remove("is-pressing")},180))}function Io(){const e=ee()[d.activeCategoryIndex];if(!e||e.type!=="numeric")return;const n=d.selectedDate,a=e;_("tick"),po(()=>{kt(),ve(n,a.id)?ln({silent:!1}):Eo(n,a)})}function Lo(){if(_e({playAudio:!1}),N.running&&ln({silent:!0}),clearInterval(N.tickTimer),N.tickTimer=null,clearTimeout(rt),rt=null,u.splitflap){try{u.splitflap.destroy()}catch{}u.splitflap=null}if(u.chronoSplitflap){try{u.chronoSplitflap.destroy()}catch{}u.chronoSplitflap=null}u.dragRafId&&cancelAnimationFrame(u.dragRafId),u.wheelRafId&&cancelAnimationFrame(u.wheelRafId),u.wheelDragRafId&&cancelAnimationFrame(u.wheelDragRafId),u.dragRafId=null,u.wheelRafId=null,u.wheelDragRafId=null,u.pendingWheelRawPos=null,u.pendingWheelLiveSwitch=!1,u.wheelSpinning=!1,u.wheelLastTs=0,u.wheelVel=0,u.wheelItems=[],u.wheelListSig="",u.wheelDragActive=!1,u.suppressWheelClick=!1;for(const e of u.cleanupListeners)try{e()}catch{}u.cleanupListeners=[],u.mounted=!1,u.stageEl=null,u.refs=null,u.lastMonthLabel="",u.lastTimelineDate="",u.lastTimelineToday="",u.lastTimelineIsos=[],u.lastNoteDateRendered=null}function Ao(e){const n=d.settings.theme==="light",a=dt(),o=Array.from({length:7},(r,l)=>`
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
                    <div class="day-ruler-track" id="day-ruler-track">${o}</div>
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
    `,u.mounted=!0,u.stageEl=document.getElementById("habitat-stage"),u.lastMonthLabel="",u.wheelListSig="",u.wheelItems=[],u.wheelPos=d.activeCategoryIndex,u.wheelTarget=d.activeCategoryIndex,u.wheelVel=0,u.lastNoteDateRendered=null;const i=document.getElementById("day-ruler-track"),s=i?Array.from(i.querySelectorAll(".day-slot")).map(r=>({btn:r,wk:r.querySelector(".day-slot-wk"),num:r.querySelector(".day-slot-num"),dot:r.querySelector(".day-slot-dot")})):[];u.refs={chamber:document.getElementById("hab-chamber"),rightPanel:document.getElementById("hab-right-panel"),dayTrack:i,daySlots:s,catWheelDial:document.getElementById("cat-wheel-dial"),monthLabel:document.getElementById("timeline-month-label"),jumpTodayBtn:document.getElementById("day-jump-today"),semCap:document.getElementById("semaphore-cap"),chassis:document.getElementById("semaphore-chassis"),timeBar:document.getElementById("hab-time-bar"),timeMinus:document.getElementById("hab-time-minus"),timePlus:document.getElementById("hab-time-plus"),thRedLabel:document.getElementById("th-red-label"),thYellowLabel:document.getElementById("th-yellow-label"),thGreenLabel:document.getElementById("th-green-label"),thresholdBands:Array.from(document.querySelectorAll("#hab-time-thresholds .chrono-th-band")),chronoFloorDock:document.getElementById("chrono-floor-dock"),chronoFloorBtn:document.getElementById("chrono-floor-btn"),lenses:{red:{unit:document.getElementById("unit-red"),btn:document.getElementById("lens-red"),wash:document.getElementById("wash-red")},yellow:{unit:document.getElementById("unit-yellow"),btn:document.getElementById("lens-yellow"),wash:document.getElementById("wash-yellow")},green:{unit:document.getElementById("unit-green"),btn:document.getElementById("lens-green"),wash:document.getElementById("wash-green")}}},u.splitflap=ko(document.getElementById("splitflap-zone"),{prefersReducedMotion:te,onInput:r=>{So(d.selectedDate,r)},onBlurFlush:()=>{_e({playAudio:!0})},onDayFlipSound:()=>{_("flap")},onOpenOverflow:()=>{_e({playAudio:!1}),_("action"),Fo()}}),u.chronoSplitflap=Mo(document.getElementById("chrono-splitflap-mount"),{prefersReducedMotion:te,onInputFocus:r=>{_("tick");const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=$e(d.selectedDate,l.id);r.value=It(c)},onInputPreview:r=>{var m;const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=wn(r);(m=u.chronoSplitflap)==null||m.setSeconds(c,{animate:!0});const f=c>0?be(l,c/60):null;rn(u.refs,f,{isNumeric:!0,isChronoLive:ve(d.selectedDate,l.id)}),sn(u.refs,l,f)},onInputCancel:r=>{var f;const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=$e(d.selectedDate,l.id);r.value=It(c),(f=u.chronoSplitflap)==null||f.setSeconds(c,{animate:!1}),se({syncWheel:!1})},onInputCommit:async r=>{const l=ee()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=$e(d.selectedDate,l.id),f=wn(r),m=ra(f);if(ve(d.selectedDate,l.id)){N.baseSeconds=f,N.startedAtMs=Date.now(),N.lastRenderedSec=-1,_(f===0?"clear":f>=c?"chrono-up":"chrono-down"),Oe({animateFlip:!0});return}if(f===c){se({syncWheel:!1});return}N.secondsByKey.set(Ge(d.selectedDate,l.id),f),await Ve(d.selectedDate,l.id,{value_color:null,value_num:m,feedbackKind:m===null?"clear":f>=c?"chrono-up":"chrono-down"})}}),$o(),Ro(u.stageEl),requestAnimationFrame(()=>{la(),We()}),se({})}function la(){const e=u.refs;if(e!=null&&e.chamber){const n=e.chamber.clientWidth,a=e.chamber.clientHeight;n>0&&(u.chamberW=n),a>0&&(u.chamberH=a)}if(e!=null&&e.catWheelDial){const n=e.catWheelDial.clientHeight;n>0&&(u.dialH=n)}if(u.stageEl){const n=u.stageEl.clientWidth,a=u.stageEl.clientHeight;n>0&&(u.stageW=n),a>0&&(u.stageH=a)}jt()}function gt(){const e=u.chamberW||390,n=u.chamberH||580,a=e/Math.max(1,n)>1.15,o=u.dialH||(a?Math.max(88,Math.min(160,n*.54)):Math.max(168,Math.min(480,n*.65))),i=a?Math.max(54,o*.52):Math.max(105,o*.58),s=i*2.15,r=a?44:34,l=a?76:86,c=r*Math.PI/180,f=Math.max(54,Math.min(118,i*c*.84));return{chW:e,chH:n,dialH:o,isShort:a,radius:i,perspective:s,stepDeg:r,maxAngleDeg:l,slotSpan:f}}function He(e){var a,o,i,s;const n=!!e;u.wheelSpinning!==n&&(u.wheelSpinning=n,(o=(a=u.refs)==null?void 0:a.catWheelDial)==null||o.classList.toggle("is-spinning",n),(s=(i=u.refs)==null?void 0:i.rightPanel)==null||s.classList.toggle("is-spinning",n))}function We(){const e=u.wheelItems;if(!e||e.length===0)return;const{radius:n,perspective:a,stepDeg:o,maxAngleDeg:i}=gt(),s=u.wheelPos,r=d.activeCategoryIndex,l=a.toFixed(1),c=n.toFixed(1),f=i>80?16:20,m=i-f;for(let p=0;p<e.length;p++){const g=e[p],{el:v,metaEl:b,dotEl:y}=g,k=p-s,T=-k*o,C=Math.abs(T);if(C>=i){g.hidden||(v.style.opacity="0",v.style.visibility="hidden",v.style.pointerEvents="none",g.hidden=!0);continue}const A=T*Math.PI/180,D=Math.max(0,Math.cos(A)),$=Math.abs(k),P=C>m?Math.max(0,(i-C)/f):1,H=Math.pow(D,1.25)*(.55+.45*Math.pow(D,5))*P,w=Math.max(0,1-$*2.2),E=10-Math.min(9,Math.round($*3));let I=0;g.dotColor&&$>.42&&$<1.65&&($<.78?I=($-.42)/.36:$<=1.25?I=1:I=(1.65-$)/.4),g.hidden&&(v.style.visibility="visible",g.hidden=!1),v.style.opacity=H.toFixed(3),g.zLayer!==E&&(v.style.zIndex=String(E),g.zLayer=E);const q=H>.12;g.canTap!==q&&(v.style.pointerEvents=q?"auto":"none",g.canTap=q),v.style.transform=`translate3d(0, -50%, 0) perspective(${l}px) translateZ(-${c}px) rotateX(${T.toFixed(2)}deg) translateZ(${c}px)`;const O=$<.32;g.centered!==O&&(v.classList.toggle("is-centered",O),g.centered=O);const L=p===r;if(g.selected!==L&&(v.setAttribute("aria-selected",String(L)),g.selected=L),b&&(b.style.opacity=w.toFixed(3)),y){const Y=I.toFixed(3);g.dotOpacityStr!==Y&&(y.style.opacity=Y,g.dotOpacityStr=Y)}}}function yt(){u.wheelRafId&&(cancelAnimationFrame(u.wheelRafId),u.wheelRafId=null),u.wheelLastTs=0}function Tt(){u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos=null}function ca(){if(u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos===null)return;const e=u.pendingWheelRawPos,n=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,pa(e,n)}function Zt(e,n=!0){u.pendingWheelRawPos=e,u.pendingWheelLiveSwitch=n,!u.wheelDragRafId&&(u.wheelDragRafId=requestAnimationFrame(()=>{if(u.wheelDragRafId=null,u.pendingWheelRawPos===null)return;const a=u.pendingWheelRawPos,o=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,pa(a,o)}))}function Ye(e,{immediate:n=!1,initialVelocity:a=null}={}){const o=Math.max(0,ee().length-1),i=Math.max(0,Math.min(o,e));u.wheelTarget=i;const s=a!==null?a:u.wheelVel;if(n||te()||!u.wheelRafId&&Math.abs(i-u.wheelPos)<.002&&Math.abs(s)<.015){yt(),Tt(),u.wheelPos=i,u.wheelVel=0,We(),He(!1);return}if(a!==null&&(u.wheelVel=a),He(!0),u.wheelRafId)return;u.wheelLastTs=0;const r=l=>{if(!u.mounted||u.wheelDragActive){u.wheelRafId=null,u.wheelLastTs=0;return}const c=u.wheelLastTs?Math.min(.032,(l-u.wheelLastTs)/1e3):.016;u.wheelLastTs=l;const f=u.wheelTarget-u.wheelPos,m=f*205-u.wheelVel*26;if(u.wheelVel+=m*c,u.wheelPos+=u.wheelVel*c,Math.abs(f)<.002&&Math.abs(u.wheelVel)<.015){u.wheelPos=u.wheelTarget,u.wheelVel=0,u.wheelRafId=null,u.wheelLastTs=0,We(),He(!1);return}We(),u.wheelRafId=requestAnimationFrame(r)};u.wheelRafId=requestAnimationFrame(r)}function Co(e,n){return e<0?e*.28:e>n?n+(e-n)*.28:e}function da(e){var r;const n=u.stageEl,a=(r=n==null?void 0:n.getBoundingClientRect)==null?void 0:r.call(n),o=a&&a.width>0?a.width:u.stageW||window.innerWidth||390,i=a&&a.width>0?a.left:0,s=(e-i)/Math.max(1,o);return s<.25||s>.75}function ua(e,n,a){const o=-(n/a),i=Math.abs(o),s=i>.75?Math.sign(o)*(.75+Math.tanh((i-.75)*1.1)*.35):o;return e+s}function fa(e,n,a,o,i){const s=Math.max(22,o*.34),r=Math.abs(a)>.26&&Math.abs(n)>=14,c=Math.abs(n)>=s||r?n<0?1:-1:0;return Math.max(0,Math.min(i,e+c))}function pa(e,n=!0){const a=Math.max(0,ee().length-1);if(yt(),He(!0),u.wheelVel=0,u.wheelPos=Co(e,a),We(),!n)return;const o=Math.max(0,Math.min(a,Math.round(u.wheelPos)));if(o!==d.activeCategoryIndex){const i=o>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=o,_("wheel"),se({reaction:i>0?"cat-down":"cat-up",syncWheel:!1,fastDrag:!0})}}function $o(){var T,C,A,D,$,P,H;const e=u.refs;(T=e.jumpTodayBtn)==null||T.addEventListener("click",()=>{var w;d.selectedDate!==de()&&(_e({playAudio:!1}),(w=u.splitflap)==null||w.blur(),d.selectedDate=de(),_("day"),se({slideAxis:"x",slideDir:1,reaction:"day-right",animateNoteDay:!0}))}),(C=e.catWheelDial)==null||C.addEventListener("click",w=>{if(u.suppressWheelClick){u.suppressWheelClick=!1;return}if(w.target.closest("[data-wheel-empty]")){_("action"),Pe("settings");return}const I=w.target.closest("[data-cat-idx]");if(!I)return;w.stopPropagation();const q=Number(I.dataset.catIdx);Number.isFinite(q)&&(q===d.activeCategoryIndex?(_("action"),_o(I)):ha(q))});let n=!1,a=0,o=0,i=0,s=!1,r=0,l=0,c=0,f=!1;const m=w=>{w.pointerType!=="mouse"||w.button!==0||ee().length<=1||(n=!0,f=!1,a=w.clientY,r=w.clientY,l=performance.now(),c=0,o=u.wheelPos,i=Math.round(u.wheelPos),s=da(w.clientX),u.wheelDragActive=!0,yt())},p=w=>{if(!n)return;const E=w.clientY-a;if(!f&&Math.abs(E)<6)return;f=!0;const I=performance.now(),q=Math.max(1,I-l),O=(w.clientY-r)/q;c=c*.42+O*.58,r=w.clientY,l=I;const{slotSpan:L}=gt(),Y=s?ua(i,E,L):o-E/L;Zt(Y,!0)},g=()=>{if(n)if(n=!1,u.wheelDragActive=!1,ca(),f){u.suppressWheelClick=!0,setTimeout(()=>{u.suppressWheelClick=!1},60);const{slotSpan:w}=gt(),E=-(c*1e3)/w,I=Math.max(0,ee().length-1),q=r-a;let O;if(s)O=fa(i,q,c,w,I);else{const Y=Math.round(u.wheelPos+Math.max(-2.1,Math.min(2.1,E*.17)));O=Math.max(0,Math.min(I,Y))}if(O!==d.activeCategoryIndex){const Y=O>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=O,_("wheel"),se({reaction:Y>0?"cat-down":"cat-up",syncWheel:!1})}else se({syncWheel:!1});const L=s?4.5:11;Ye(O,{initialVelocity:Math.max(-L,Math.min(L,E))})}else Ye(d.activeCategoryIndex)};(A=e.catWheelDial)==null||A.addEventListener("pointerdown",m),window.addEventListener("pointermove",p),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g),u.cleanupListeners.push(()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g)}),(D=e.dayTrack)==null||D.addEventListener("click",w=>{const E=w.target.closest("[data-jump-day]");E&&!E.disabled&&E.dataset.jumpDay&&Do(E.dataset.jumpDay)}),["red","yellow","green"].forEach(w=>{var E,I;(I=(E=e.lenses[w])==null?void 0:E.btn)==null||I.addEventListener("click",()=>{wt(w)})}),($=e.chronoFloorBtn)==null||$.addEventListener("click",w=>{w.stopPropagation(),Io()});const v=()=>{document.visibilityState==="visible"&&N.running&&Oe({animateFlip:!1})};typeof document.addEventListener=="function"&&(document.addEventListener("visibilitychange",v),u.cleanupListeners.push(()=>{var w;return(w=document.removeEventListener)==null?void 0:w.call(document,"visibilitychange",v)}));const b=()=>{const w=ee()[d.activeCategoryIndex];if(!w||w.type!=="numeric")return null;const E=Le(d.selectedDate,w.id),I=E&&E.value_num!==null&&E.value_num!==void 0?Number(E.value_num):0;return{cat:w,curr:I}};(P=e.timeMinus)==null||P.addEventListener("click",async w=>{w.stopPropagation();const E=b();if(!E)return;if(ve(d.selectedDate,E.cat.id)){const O=$e(d.selectedDate,E.cat.id);if(O<=0)return;kt(e.timeMinus);const L=Math.max(0,O-Xe*60);N.baseSeconds=L,N.startedAtMs=Date.now(),N.lastRenderedSec=-1,_(L===0?"clear":"chrono-down"),Oe({animateFlip:!0});return}if(E.curr<=0)return;kt(e.timeMinus);const I=Number((E.curr-Xe).toFixed(2)),q=I<=0?null:I;N.secondsByKey.set(Ge(d.selectedDate,E.cat.id),Math.max(0,Math.round((q||0)*60))),await Ve(d.selectedDate,E.cat.id,{value_color:null,value_num:q,feedbackKind:q===null?"clear":"chrono-down"})}),(H=e.timePlus)==null||H.addEventListener("click",async w=>{w.stopPropagation();const E=b();if(!E)return;if(kt(e.timePlus),ve(d.selectedDate,E.cat.id)){const q=$e(d.selectedDate,E.cat.id);N.baseSeconds=q+Xe*60,N.startedAtMs=Date.now(),N.lastRenderedSec=-1,_("chrono-up"),Oe({animateFlip:!0});return}const I=Number((E.curr+Xe).toFixed(2));N.secondsByKey.set(Ge(d.selectedDate,E.cat.id),Math.round(I*60)),await Ve(d.selectedDate,E.cat.id,{value_color:null,value_num:I,feedbackKind:"chrono-up"})});const y=w=>{var I,q,O,L,Y;if(d.activeTab!=="today"||!d.authenticated||!((I=ie.modalBackdrop)!=null&&I.classList.contains("hidden"))||!((q=ie.popoverEl)!=null&&q.classList.contains("hidden")))return;const E=(O=document.activeElement)==null?void 0:O.tagName;if(!(E==="INPUT"||E==="TEXTAREA"||E==="SELECT")){if(w.key==="ArrowDown")w.preventDefault(),Qt(1);else if(w.key==="ArrowUp")w.preventDefault(),Qt(-1);else if(w.key==="ArrowLeft")w.preventDefault(),Lt(-1);else if(w.key==="ArrowRight")w.preventDefault(),Lt(1);else if(w.key==="1")wt("red");else if(w.key==="2")wt("yellow");else if(w.key==="3")wt("green");else if(w.key==="+"||w.key==="=")(L=e.timePlus)==null||L.click();else if(w.key==="-")(Y=e.timeMinus)==null||Y.click();else if(w.key==="Backspace"||w.key==="Delete"){const ae=b();ae&&(ae.curr>0||ve(d.selectedDate,ae.cat.id))&&(ve(d.selectedDate,ae.cat.id)?(N.baseSeconds=0,N.startedAtMs=Date.now(),N.lastRenderedSec=-1,_("clear"),Oe({animateFlip:!0})):(N.secondsByKey.delete(Ge(d.selectedDate,ae.cat.id)),Ve(d.selectedDate,ae.cat.id,{value_color:null,value_num:null,feedbackKind:"clear"})))}}};window.addEventListener("keydown",y),u.cleanupListeners.push(()=>window.removeEventListener("keydown",y));const k=()=>{u.mounted&&(la(),We())};if(window.addEventListener("resize",k),u.cleanupListeners.push(()=>window.removeEventListener("resize",k)),typeof ResizeObserver=="function"&&e.chamber){const w=new ResizeObserver(k);w.observe(e.chamber),u.cleanupListeners.push(()=>w.disconnect())}}function Ro(e){if(!e)return;const n=()=>{var M,x;return!((M=ie.modalBackdrop)!=null&&M.classList.contains("hidden"))||!((x=ie.popoverEl)!=null&&x.classList.contains("hidden"))},a=M=>{var x;return!!((x=M==null?void 0:M.closest)!=null&&x.call(M,"input, textarea, select"))},o=M=>{const x=u.refs;if(!x)return;u.currentDragX=M;const W=M===0?"":`translate3d(${M.toFixed(1)}px, 0, 0)`;x.dayTrack&&(x.dayTrack.style.transform=W)},i=M=>{u.pendingDragX=M,!u.dragRafId&&(u.dragRafId=requestAnimationFrame(()=>{u.dragRafId=null,o(u.pendingDragX)}))},s=()=>{u.dragRafId&&(cancelAnimationFrame(u.dragRafId),u.dragRafId=null),u.pendingDragX=0,u.pendingDragY=0,o(0)},r=()=>{const M=u.currentDragX,x=u.refs;s(),!(!x||te())&&Math.abs(M)>1&&Re(x.dayTrack,[{transform:`translate3d(${M}px,0,0)`},{transform:"translate3d(0,0,0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})};let l=0,c=0,f=0,m=0,p=0,g=0,v=0,b=0,y=!1,k=null,T=0,C=0,A=!1,D=12;const $=M=>{var R,F,X,S;if(M.touches.length!==1||n()||a(M.target))return;(R=u.splitflap)!=null&&R.isFocused()&&u.splitflap.blur(),(F=u.chronoSplitflap)!=null&&F.isFocused()&&u.chronoSplitflap.blur();const x=M.touches[0];l=x.clientX,c=x.clientY,m=x.clientY,f=performance.now(),p=f,g=0,v=u.wheelPos,b=Math.round(u.wheelPos),y=da(x.clientX),k=null,T=0,C=0;const W=Math.min(u.stageW,u.stageH)||360;D=(S=(X=M.target)==null?void 0:X.closest)!=null&&S.call(X,"#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock")?Math.max(12,W*.045):Math.max(8,W*.03),A=!0},P=M=>{if(!A||M.touches.length!==1)return;const x=M.touches[0];if(T=x.clientX-l,C=x.clientY-c,!k){if(Math.hypot(T,C)<D)return;k=Math.abs(T)>Math.abs(C)*1.12?"x":"y",k==="y"&&(u.wheelDragActive=!0,v=u.wheelPos,b=Math.round(u.wheelPos),yt(),He(!0))}if(M.preventDefault(),k==="x"){const R=d.selectedDate>=de()&&T<0?.14:.42,F=Math.max(24,u.stageW*.115),X=Math.max(-F,Math.min(F,T*R));i(X)}else{const W=performance.now(),R=Math.max(1,W-p),F=(x.clientY-m)/R;g=g*.42+F*.58,m=x.clientY,p=W;const{slotSpan:X}=gt(),S=y?ua(b,C,X):v-C/X;Zt(S,!0)}},H=()=>{if(!A)return;if(A=!1,!k){s();return}const M=Math.max(1,performance.now()-f);if(k==="x"){let x=!1;const W=Math.abs(T)/M,R=Math.max(24,u.stageW*.095),F=Math.max(14,u.stageW*.05);if(Math.abs(T)>=R||W>.34&&Math.abs(T)>=F){const X=T>0?-1:1;X>0&&d.selectedDate>=de()||(s(),Lt(X),x=!0)}x||r()}else{u.wheelDragActive=!1,ca();const{slotSpan:x}=gt(),W=Math.max(0,ee().length-1),R=-(g*1e3)/x;let F;if(y)F=fa(b,C,g,x,W);else{const S=Math.max(-2.1,Math.min(2.1,R*.17));F=Math.round(u.wheelPos+S),F===Math.round(v)&&Math.abs(g)>.32&&Math.abs(C)>=14&&(F=Math.round(v)+(C<0?1:-1)),F=Math.max(0,Math.min(W,F))}if(F!==d.activeCategoryIndex){const S=F>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=F,_("wheel"),se({reaction:S>0?"cat-down":"cat-up",syncWheel:!1})}else se({syncWheel:!1});const X=y?4.5:11;Ye(F,{initialVelocity:Math.max(-X,Math.min(X,R))})}k=null};e.addEventListener("touchstart",$,{passive:!0}),e.addEventListener("touchmove",P,{passive:!1}),e.addEventListener("touchend",H,{passive:!0}),e.addEventListener("touchcancel",H,{passive:!0});let w=null,E=0,I=0,q=!1,O=0,L=0,Y=null;const ae=M=>{if(n()||a(M.target))return;M.preventDefault(),clearTimeout(Y),Y=setTimeout(()=>{const X=!q&&Math.abs(u.currentDragX)>1,S=!q&&Math.abs(I)>1;w=null,E=0,I=0,q=!1,L=0,X?r():s(),S&&(Tt(),Ye(d.activeCategoryIndex))},145);const x=Math.abs(M.deltaX),W=Math.abs(M.deltaY),R=Math.max(x,W);if(R<1)return;if(q)if(performance.now()-O>260&&R>L*1.65+6)q=!1,w=null,E=0,I=0;else{L=R;return}L=R,w||(w=x>W*1.15?"x":"y");const F=Math.max(32,Math.min(54,(u.stageW||380)*.11));if(w==="x"){E+=M.deltaX;const S=d.selectedDate>=de()&&E>0?.14:.42,B=Math.max(20,u.stageW*.09);if(i(Math.max(-B,Math.min(B,-E*S))),Math.abs(E)>=F){const z=E>0?1:-1;q=!0,O=performance.now(),E=0,z>0&&d.selectedDate>=de()?r():(s(),Lt(z))}}else{I+=M.deltaY;const X=Math.max(-.45,Math.min(.45,I/F*.42));if(Zt(d.activeCategoryIndex+X,!1),Math.abs(I)>=F){const S=I>0?1:-1;q=!0,O=performance.now(),I=0,Tt();const B=d.activeCategoryIndex+S;B<0||B>=ee().length?Ye(d.activeCategoryIndex):Qt(S)}}};e.addEventListener("wheel",ae,{passive:!1}),u.cleanupListeners.push(()=>{clearTimeout(Y),s(),Tt(),yt(),He(!1),e.removeEventListener("touchstart",$),e.removeEventListener("touchmove",P),e.removeEventListener("touchend",H),e.removeEventListener("touchcancel",H),e.removeEventListener("wheel",ae)})}function Qt(e){const n=ee();if(n.length<=1)return;const a=d.activeCategoryIndex+e;a<0||a>=n.length||(d.activeCategoryIndex=a,_("wheel"),se({slideAxis:"y",slideDir:e,reaction:e>0?"cat-down":"cat-up"}))}function ha(e){const n=ee();if(e<0||e>=n.length||e===d.activeCategoryIndex)return;const a=e>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=e,_("wheel"),se({slideAxis:"y",slideDir:a,reaction:a>0?"cat-down":"cat-up"})}function Lt(e){var a;const n=$t(d.selectedDate,e);n>de()||(_e({playAudio:!1}),(a=u.splitflap)==null||a.blur(),d.selectedDate=n,_("day"),se({slideAxis:"x",slideDir:e,reaction:e<0?"day-left":"day-right",animateNoteDay:!0}))}function Do(e){var a;if(e>de()||e===d.selectedDate)return;_e({playAudio:!1}),(a=u.splitflap)==null||a.blur();const n=e>d.selectedDate?1:-1;d.selectedDate=e,_("day"),se({slideAxis:"x",slideDir:n,reaction:n<0?"day-left":"day-right",animateNoteDay:!0})}async function wt(e){const n=ee()[d.activeCategoryIndex];if(!n||n.type!=="semaphore")return;const a=Le(d.selectedDate,n.id),o=(a==null?void 0:a.value_color)===e?null:e;await Ve(d.selectedDate,n.id,{value_color:o,value_num:null,feedbackKind:o?`lens-${o}`:"clear"})}function Bo(e,n){const a=u.refs;if(!a||!n||te())return;const o="cubic-bezier(0.22, 1, 0.36, 1)";if(e==="y"){const i=n>0?"18%":"-18%";a.timeBar&&!a.timeBar.classList.contains("is-hidden")&&Re(a.timeBar,[{opacity:.25,transform:`translate3d(-50%, ${i}, 0)`},{opacity:1,transform:"translate3d(-50%, 0, 0)"}],{duration:240,easing:o})}else if(e==="x"){const i=n>0?"6%":"-6%";Re(a.dayTrack,[{opacity:.65,transform:`translate3d(${i}, 0, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,easing:o})}}function se({slideAxis:e=null,slideDir:n=0,reaction:a=null,animateNoteDay:o=!1,syncWheel:i=!0,fastDrag:s=!1}={}){var D,$,P,H,w,E,I,q,O,L,Y,ae,M,x,W;const r=u.refs;if(!u.mounted||!r)return;const l=d.selectedDate,c=ee(),f=d.categories;d.activeCategoryIndex>=c.length&&(d.activeCategoryIndex=Math.max(0,c.length-1));const m=c[d.activeCategoryIndex]||null;if(!s){const R=de(),F=l===R,X=Pa(l);if(r.monthLabel&&X!==u.lastMonthLabel&&(u.lastMonthLabel=X,r.monthLabel.textContent=X),r.daySlots&&r.daySlots.length===7){const B=l!==u.lastTimelineDate||R!==u.lastTimelineToday||u.lastTimelineIsos.length!==7;B&&(u.lastTimelineDate=l,u.lastTimelineToday=R,u.lastTimelineIsos=new Array(7));for(let z=0;z<7;z++){const V=B?$t(l,z-3):u.lastTimelineIsos[z];B&&(u.lastTimelineIsos[z]=V);const K=r.daySlots[z],me=V>R;if(B){const le=V===l;K.btn.dataset.jumpDay=V,K.btn.disabled=me,K.btn.classList.toggle("is-active",le),K.btn.classList.toggle("is-future",me),K.wk.textContent=Oa(V),K.num.textContent=Na(V)}let oe="";if(!me){if(m){const le=Le(V,m.id);m.type==="semaphore"&&(le!=null&&le.value_color)?oe=le.value_color:m.type==="numeric"&&Ae(m,le)&&(oe=be(m,le.value_num)||"")}if(!oe){for(let le=0;le<f.length;le++)if(Ae(f[le],Le(V,f[le].id))){oe="other";break}}}const Se=oe?`day-slot-dot ${oe}`:"day-slot-dot";K.dot.className!==Se&&(K.dot.className=Se)}}(D=r.jumpTodayBtn)==null||D.classList.toggle("hidden",F);const S=u.pendingNoteDate===l?u.pendingNoteText:(($=tn(l))==null?void 0:$.note)||"";if(u.splitflap&&(o||u.lastNoteDateRendered!==l||!u.splitflap.isFocused())){const B=o&&u.lastNoteDateRendered!==null&&u.lastNoteDateRendered!==l;u.lastNoteDateRendered=l,u.splitflap.setValue(S,{animateDay:B})}}if(!m){r.catWheelDial&&u.wheelListSig!=="__empty__"&&(u.wheelListSig="__empty__",u.wheelItems=[],r.catWheelDial.innerHTML=`
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `),(P=r.timeBar)==null||P.classList.add("is-hidden"),(H=r.chronoFloorDock)==null||H.classList.add("is-retracted"),yn(!1);return}const p=Le(l,m.id),g=c.map(R=>`${R.id}|${R.name}|${R.type}|${R.frequency}`).join(";;"),v=g!==u.wheelListSig;if(v&&r.catWheelDial&&(u.wheelListSig=g,r.catWheelDial.innerHTML=c.map((R,F)=>{const X=(R.name||"").trim(),S=X.length,B=X?Math.max(...X.split(/\s+/).map(K=>K.length)):0,z=S>20||B>=16?" is-xlong":S>11||B>=12?" is-long":"",V=R.type==="numeric"?"A tempo":R.frequency==="daily"?"Quotidiana":"Flessibile";return`
            <button type="button" class="cat-wheel-item" data-cat-idx="${F}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-status-dot" aria-hidden="true"></span>
                    <span class="cat-wheel-title${z}">${U(R.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${c.length>1?`<span class="cat-code">${F+1}/${c.length}</span><span>·</span>`:""}
                    <span class="${R.type==="numeric"?"cat-mode-time":""}">${V}</span>
                </span>
            </button>
        `}).join(""),u.wheelItems=Array.from(r.catWheelDial.querySelectorAll(".cat-wheel-item")).map(R=>({el:R,metaEl:R.querySelector(".cat-wheel-meta"),dotEl:R.querySelector(".cat-wheel-status-dot"),dotColor:"",dotOpacityStr:"",hidden:!1,canTap:null,centered:null,selected:null,zLayer:null}))),(!s||v)&&u.wheelItems.length===c.length)for(let R=0;R<c.length;R++){const F=c[R],X=u.wheelItems[R],S=Le(l,F.id);let B="";F.type==="semaphore"&&(S!=null&&S.value_color)?B=S.value_color:F.type==="numeric"&&Ae(F,S)&&(B=be(F,S.value_num)||""),X.dotColor!==B&&(X.dotColor=B,X.dotEl&&(X.dotEl.className=B?`cat-wheel-status-dot ${B}`:"cat-wheel-status-dot"))}i?Ye(d.activeCategoryIndex,{immediate:v}):s||We();const b=m.type==="numeric",y=b&&ve(l,m.id),k=b&&p&&p.value_num!==null&&p.value_num!==void 0&&Number(p.value_num)>0?Number(p.value_num):0,T=b?$e(l,m.id):0,C=y?T/60:k,A=b?C>0?be(m,C):null:(p==null?void 0:p.value_color)||null;rn(r,A,{isNumeric:b,isChronoLive:y}),(w=r.timeBar)==null||w.classList.toggle("is-hidden",!b),(E=r.timeBar)==null||E.classList.toggle("is-running",y),(I=r.chronoFloorDock)==null||I.classList.toggle("is-retracted",!b),(q=r.chronoFloorBtn)==null||q.classList.toggle("is-running",y),(O=r.chronoFloorBtn)==null||O.setAttribute("aria-pressed",String(y)),(L=r.chronoFloorBtn)==null||L.setAttribute("aria-label",y?"Metti in pausa cronometro":"Avvia cronometro"),r.chronoFloorBtn&&(r.chronoFloorBtn.disabled=!b),r.timePlus&&(r.timePlus.disabled=!b),yn(b,.51),b?((Y=u.chronoSplitflap)!=null&&Y.isFocused()||((ae=u.chronoSplitflap)==null||ae.setSeconds(T,{animate:!s}),(M=u.chronoSplitflap)==null||M.setInputValue(It(T),`${m.name} (${m.unit||"min"}) — tocca per modificare`)),(x=u.chronoSplitflap)==null||x.setRunning(y),sn(r,m,A),r.timeMinus&&(r.timeMinus.disabled=y?T<=0:k<=0)):(W=u.chronoSplitflap)!=null&&W.isFocused()&&u.chronoSplitflap.blur(),e&&n!==0&&Bo(e,n),a&&(a==="signal"?(j({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1150}),J("left")):a==="cleared"?j({gazeX:-1.4,gazeY:0,headRot:-1.2,holdMs:700}):a==="cat-down"?j({gazeX:0,gazeY:1.5,headRot:2,holdMs:680}):a==="cat-up"?j({gazeX:0,gazeY:-1.5,headRot:-2,holdMs:680}):a==="day-left"?j({gazeX:-2.2,gazeY:0,headRot:-1.2,holdMs:620}):a==="day-right"&&j({gazeX:2.2,gazeY:0,headRot:1.2,holdMs:620}),Ce())}function _o(e){const n=ie.popoverEl,a=ie.popoverBackdrop;if(!n||!a)return;const o=d.selectedDate,i=ee();n.innerHTML=`
        <div class="popover-title">Categorie · ${U(Vn(o))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${i.map((g,v)=>{const b=Le(o,g.id);let y="—";return g.type==="semaphore"&&(b!=null&&b.value_color)?y=`<span class="table-dot ${b.value_color}" style="width:11px;height:11px"></span>`:g.type==="numeric"&&Ae(g,b)&&(y=`<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${be(g,b.value_num)}" style="width:10px;height:10px"></span><span>${b.value_num} ${U(g.unit)}</span></span>`),`
                    <button class="cat-index-item ${v===d.activeCategoryIndex?"active":""}" data-pick-idx="${v}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${U(g.name)}</span>
                        </span>
                        <span class="cat-index-val">${y}</span>
                    </button>
                `}).join("")}
        </div>
    `,a.classList.remove("hidden"),n.classList.remove("hidden");const s=e.getBoundingClientRect(),r=n.getBoundingClientRect(),l=Math.max(8,window.innerWidth*.03),c=Math.max(10,window.innerHeight*.02),f=Math.max(6,window.innerHeight*.01),m=Math.max(l,Math.min(window.innerWidth-r.width-l,s.left));let p=s.bottom+f;p+r.height>window.innerHeight-c&&(p=Math.max(c,s.top-r.height-f)),n.style.left=`${(m/Math.max(1,window.innerWidth)*100).toFixed(2)}%`,n.style.top=`${(p/Math.max(1,window.innerHeight)*100).toFixed(2)}%`,n.querySelectorAll("[data-pick-idx]").forEach(g=>{g.addEventListener("click",()=>{const v=Number(g.dataset.pickIdx);ut(),ha(v)})})}function Fo(){var l,c,f;const e=ie.modalBox;if(!e)return;const n=d.selectedDate,a=((l=tn(n))==null?void 0:l.note)||"";e.innerHTML=`
        <div class="modal-header">
            <h3>Nota serale · ${U(Vn(n))}</h3>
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
    `;let o=null;const i=document.getElementById("daily-note-modal-input"),s=document.getElementById("note-save-status"),r=async()=>{clearTimeout(o),o=null;try{const m=await Nn(d.user.id,n,i.value,!1);d.notes=d.notes.filter(p=>p.entry_date!==n),m?(d.notes.unshift(m),d.notesMap.set(n,m)):d.notesMap.delete(n),s&&(s.textContent="Salvata"),h.dirty.history=!0,d.activeTab==="today"&&se({})}catch{s&&(s.textContent="Errore salvataggio"),ke("Impossibile salvare la nota.")}};nn(()=>{o&&r()}),i==null||i.addEventListener("input",()=>{s&&(s.textContent="Salvataggio…"),clearTimeout(o),o=setTimeout(r,480)}),(c=document.getElementById("modal-close-btn"))==null||c.addEventListener("click",Me),(f=document.getElementById("note-done-btn"))==null||f.addEventListener("click",Me),i==null||i.focus()}async function Ve(e,n,{value_color:a,value_num:o,feedbackKind:i=null,silentFeedback:s=!1}){const r=a===null&&o==null,l=`${e}::${n}`,c=d.entries,f=d.entriesMap.get(l)||null,m=c.filter(g=>!(g.entry_date===e&&g.category_id===n));if(r)d.entriesMap.delete(l);else{const g={entry_date:e,category_id:n,value_color:a,value_num:o,is_demo:!1};m.unshift(g),d.entriesMap.set(l,g)}d.entries=m;const p=r?"cleared":"signal";if(!s){const g=i||(r?"clear":a?`lens-${a}`:"chrono-up");_(g)}d.activeTab==="today"&&u.mounted?(h.dirty.history=!0,se({reaction:p}),ht()):ce();try{r?await Ia(d.user.id,e,n):await Ea(d.user.id,{entry_date:e,category_id:n,value_color:a,value_num:o,is_demo:!1})}catch{d.entries=c,f?d.entriesMap.set(l,f):d.entriesMap.delete(l),d.activeTab==="today"&&u.mounted?(h.dirty.history=!0,se({}),ht()):ce(),_("warning"),ke("Errore di sincronizzazione con Supabase.")}}function nt(e){return String(e).replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}function xn(e){const[,n,a]=e.split("-");return`${Number(a)}/${Number(n)}`}function at(e){return Number.isFinite(e)?Number.isInteger(e)?String(e):e.toFixed(1).replace(".",","):"—"}function kn(e,n){return e==="green"?"var(--sem-green)":e==="yellow"?"var(--sem-yellow)":e==="red"?"var(--sem-red)":n}function Po(e,{category:n,dateSeries:a,entriesMap:o,chartType:i="line"}){if(!n){e.innerHTML='<div class="empty-state">Aggiungi una categoria a tempo dalle Impostazioni per vedere il grafico.</div>';return}const s=a.map((S,B)=>{const z=o.get(`${S}::${n.id}`),V=z&&z.value_num!==null&&z.value_num!==void 0&&Number(z.value_num)>0?Number(z.value_num):null;return{dateStr:S,idx:B,value:Number.isFinite(V)?V:null}}),r=s.filter(S=>S.value!==null),l=r.length,c=r.map(S=>S.value),f=c.reduce((S,B)=>S+B,0),m=l>0?f/l:NaN,p=l>0?Math.min(...c):NaN,g=l>0?Math.max(...c):NaN;if(l===0){e.innerHTML=`
            <div class="empty-state">
                Nessun tempo registrato per <strong>${nt(n.name)}</strong> in questo periodo.
            </div>
        `;return}const v=620,b=220,y={top:22,right:16,bottom:32,left:42},k=v-y.left-y.right,T=b-y.top-y.bottom,{yellowMin:C,greenMin:A}=Ze(n),D=Math.max(...c,A,1),$=Math.ceil(D*1.15),P=s.length,H=S=>P===1?y.left+k/2:y.left+S/(P-1)*k,w=S=>y.top+T-S/$*T,E=[0,.33,.66,1].map(S=>{const B=Math.round($*S),z=w(B);return`
            <line x1="${y.left}" y1="${z}" x2="${v-y.right}" y2="${z}"
                  stroke="var(--border-subtle)" stroke-dasharray="${S===0?"0":"3 4"}"/>
            <text x="${y.left-8}" y="${z+4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${B}</text>
        `}).join(""),I=Math.max(1,Math.ceil(P/6)),q=s.map((S,B)=>B!==0&&B!==P-1&&B%I!==0?"":`<text x="${H(B)}" y="${b-8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${xn(S.dateStr)}</text>`).join(""),O=w(A),L=w(C),Y=Math.abs(L-O)>=15,ae=`
        <line x1="${y.left}" y1="${L}" x2="${v-y.right}" y2="${L}"
              stroke="var(--sem-yellow)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>
        ${Y?`<text x="${v-y.right}" y="${L-4}" text-anchor="end"
              font-size="9.5" font-weight="600" fill="var(--sem-yellow)">Giallo ${C}</text>`:""}
        <line x1="${y.left}" y1="${O}" x2="${v-y.right}" y2="${O}"
              stroke="var(--sem-green)" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.82"/>
        <text x="${v-y.right}" y="${O-5}" text-anchor="end"
              font-size="10" font-weight="600" fill="var(--sem-green)">Verde ${A} ${nt(n.unit)}</text>
    `,M=n.color||"#BD7052";let x="";if(i==="bar"){const S=Math.max(6,Math.min(28,k/Math.max(P,1)*.62));x=s.map((B,z)=>{if(B.value===null)return"";const V=H(z),K=w(B.value),me=Math.max(3,y.top+T-K),oe=kn(be(n,B.value),M);return`
                <rect class="chart-hit" data-idx="${z}"
                      x="${V-S/2}" y="${K}" width="${S}" height="${me}"
                      rx="${Math.min(6,S/2)}" fill="${oe}" opacity="0.9"/>
            `}).join("")}else{const S=r.map((oe,Se)=>`${Se===0?"M":"L"}${H(oe.idx).toFixed(1)},${w(oe.value).toFixed(1)}`).join(" "),B=r[0],z=r[r.length-1],V=r.length>1?`${S} L${H(z.idx).toFixed(1)},${(y.top+T).toFixed(1)} L${H(B.idx).toFixed(1)},${(y.top+T).toFixed(1)} Z`:"",K=`grad_${n.id.replace(/[^a-zA-Z0-9]/g,"")}`,me=r.map(oe=>{const Se=kn(be(n,oe.value),M);return`
                <circle cx="${H(oe.idx)}" cy="${w(oe.value)}" r="5"
                        fill="var(--bg-canvas)" stroke="${Se}" stroke-width="2.8"/>
                <circle class="chart-hit" data-idx="${oe.idx}" cx="${H(oe.idx)}" cy="${w(oe.value)}"
                        r="16" fill="transparent" style="cursor:pointer"/>
            `}).join("");x=`
            <defs>
                <linearGradient id="${K}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${M}" stop-opacity="0.26"/>
                    <stop offset="100%" stop-color="${M}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${V?`<path d="${V}" fill="url(#${K})"/>`:""}
            ${r.length>1?`<path d="${S}" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:""}
            ${me}
        `}e.innerHTML=`
        <div class="chart-wrap">
            <svg class="chart-svg" viewBox="0 0 ${v} ${b}" role="img" aria-label="Grafico ${nt(n.name)}">
                ${E}
                ${ae}
                ${x}
                ${q}
            </svg>
            <div class="chart-tooltip hidden"></div>
        </div>
        <div class="chart-stats-grid">
            <div class="chart-stat">
                <div class="chart-stat-val">${at(m)} <small>${nt(n.unit)}</small></div>
                <div class="chart-stat-lbl">Media (${l}g)</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${at(p)}</div>
                <div class="chart-stat-lbl">Minimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${at(g)}</div>
                <div class="chart-stat-lbl">Massimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${at(f)}</div>
                <div class="chart-stat-lbl">Totale</div>
            </div>
        </div>
    `;const W=e.querySelector(".chart-wrap"),R=e.querySelector(".chart-tooltip"),F=e.querySelector(".chart-svg"),X=S=>{const B=s[S];if(!B||B.value===null)return;const z=F.getBoundingClientRect(),V=H(S)/v*z.width,K=w(B.value)/b*z.height,me=z.width*.16,oe=z.height*.15,Se=Math.max(me,Math.min(z.width-me,V)),le=Math.max(oe,K);R.innerHTML=`<strong>${xn(B.dateStr)}</strong> · ${at(B.value)} ${nt(n.unit)}`,R.style.left=`${(Se/Math.max(1,z.width)*100).toFixed(2)}%`,R.style.top=`${(le/Math.max(1,z.height)*100).toFixed(2)}%`,R.classList.remove("hidden")};W.querySelectorAll(".chart-hit").forEach(S=>{const B=Number(S.dataset.idx);S.addEventListener("mouseenter",()=>X(B)),S.addEventListener("pointerdown",z=>{z.stopPropagation(),X(B)})}),W.addEventListener("mouseleave",()=>R.classList.add("hidden"))}function Oo(e,n){return n?e.type==="semaphore"?n.value_color||null:Ae(e,n)&&be(e,n.value_num)||null:null}function No(e){if(!e)return;const n=d.selectedDate;e.querySelectorAll("[data-open-day]").forEach(a=>{a.classList.toggle("is-selected",a.dataset.openDay===n)})}function qo(e){var n;!e||e>de()||(_e({playAudio:!1}),(n=u.splitflap)==null||n.blur(),d.selectedDate=e,_("day"),Pe("today"))}function Wo(e,n,a){const o=de(),i=d.selectedDate,s=d.notesMap;return e?a.map(r=>{var l,c;return{iso:r.iso,day:r.day,month:d.historyMonth,wk:Gt[r.weekday],isOdd:r.day%2===1,isToday:r.isToday,isFuture:r.isFuture,isSelected:r.iso===i,hasNote:!!((c=(l=s.get(r.iso))==null?void 0:l.note)!=null&&c.trim())}}):n.map(r=>{var c,f;const l=vt(r);return{iso:r,day:l.getDate(),month:l.getMonth(),wk:Gt[l.getDay()],isOdd:l.getDate()%2===1,isToday:r===o,isFuture:r>o,isSelected:r===i,hasNote:!!((f=(c=s.get(r))==null?void 0:c.note)!=null&&f.trim())}})}function zo(e,n){return d.categories.filter(a=>a.archived?e.some(o=>!o.isFuture&&Ae(a,n.get(`${o.iso}::${a.id}`))):!0)}function Xo({isMonth:e,dayItems:n,entriesMap:a}){const o=zo(n,a);if(o.length===0)return`<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;const i=e?`style="--m-days:${n.length}"`:"";return`
        <div class="hist-matrix ${e?"is-month":"is-7d"}" ${i} role="region" aria-label="${e?"Storico mensile":"Ultimi 7 giorni"}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${o.map(s=>`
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
                                    title="Apri ${s.day} ${Ht[s.month]} nell'Habitat"
                                    aria-label="Apri ${s.day} ${Ht[s.month]} nell'Habitat">
                                ${e?"":`<span class="hist-day-wk">${s.wk}</span>`}
                                <span class="hist-day-num">${s.day}</span>
                            </button>
                        `).join("")}
                </div>

                ${o.map(s=>`
                    <div class="hist-dot-row" aria-label="${U(s.name)}">
                        ${n.map(r=>{const l=r.isFuture?null:a.get(`${r.iso}::${s.id}`),c=r.isFuture?null:Oo(s,l);return`
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${r.isFuture?"is-future":c||"empty"}" aria-hidden="true"></span>
                                </span>
                            `}).join("")}
                    </div>
                `).join("")}
            </div>
        </div>
    `}function Uo(e){const n=d.entriesMap,a=d.historyView==="month",o=de(),i=Fa(o,7),s=a?qa(d.historyYear,d.historyMonth):[],r=a&&Wa(d.historyYear,d.historyMonth),l=Wo(a,i,s),c=a?s.filter(p=>!p.isFuture).map(p=>p.iso):i,f=d.categories.filter(p=>p.type!=="numeric"?!1:p.archived?c.some(g=>Ae(p,n.get(`${g}::${p.id}`))):!0),m=f.find(p=>p.id===d.chartCategoryId)||f[0]||null;if(m&&(d.chartCategoryId=m.id),e.innerHTML=`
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
                        <span class="hist-month-title">${Hn[d.historyMonth]} ${d.historyYear}</span>
                        ${r?"":'<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>'}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${r?"disabled":""}>›</button>
                </div>
            `:""}

            ${Xo({isMonth:a,dayItems:l,entriesMap:n})}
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
    `,f.length>0){const p=document.getElementById("quant-chart-mount");Po(p,{category:m,dateSeries:c.length>0?c:i,entriesMap:n,chartType:d.chartType})}Go(a)}function Go(e){var a,o,i,s;document.querySelectorAll("#pane-history [data-hist-view]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.histView;l!==d.historyView&&(d.historyView=l,_("toggle-on"),ce())})}),(a=document.getElementById("hist-prev-month"))==null||a.addEventListener("click",()=>{Ot(-1)&&(_("tick"),ce())}),(o=document.getElementById("hist-next-month"))==null||o.addEventListener("click",()=>{Ot(1)&&(_("tick"),ce())}),(i=document.getElementById("hist-today-month"))==null||i.addEventListener("click",()=>{const r=new Date;d.historyYear=r.getFullYear(),d.historyMonth=r.getMonth(),_("day"),ce()});const n=e?document.getElementById("hist-section"):null;if(n){let r=0,l=0;n.addEventListener("touchstart",c=>{c.touches.length===1&&(r=c.touches[0].clientX,l=c.touches[0].clientY)},{passive:!0}),n.addEventListener("touchend",c=>{if(c.changedTouches.length!==1)return;const f=c.changedTouches[0].clientX-r,m=c.changedTouches[0].clientY-l;if(Math.abs(f)>=48&&Math.abs(f)>Math.abs(m)*1.45){const p=f>0?-1:1;Ot(p)&&(_("tick"),ce())}},{passive:!0})}document.querySelectorAll("#pane-history [data-open-day]").forEach(r=>{r.addEventListener("click",()=>{r.disabled||qo(r.dataset.openDay)})}),(s=document.getElementById("chart-cat-select"))==null||s.addEventListener("change",r=>{d.chartCategoryId=r.target.value,_("tick"),ce()}),document.querySelectorAll("#pane-history [data-chart-type]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.chartType;l!==d.chartType&&(d.chartType=l,_("toggle-on"),ce())})})}const Tn=new TextEncoder,Ho=(()=>{const e=new Uint32Array(256);for(let n=0;n<256;n++){let a=n;for(let o=0;o<8;o++)a=a&1?3988292384^a>>>1:a>>>1;e[n]=a>>>0}return e})();function Yo(e){let n=4294967295;for(let a=0;a<e.length;a++)n=Ho[(n^e[a])&255]^n>>>8;return(n^4294967295)>>>0}function ma(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Mn(e){let n=e+1,a="";for(;n>0;){const o=(n-1)%26;a=String.fromCharCode(65+o)+a,n=Math.floor((n-1)/26)}return a}function Vo(e){const n=[],a=[];let o=0;const i=0,s=23585;for(const v of e){const b=Tn.encode(v.name),y=typeof v.content=="string"?Tn.encode(v.content):v.content,k=Yo(y),T=y.length,C=new Uint8Array(30+b.length),A=new DataView(C.buffer);A.setUint32(0,67324752,!0),A.setUint16(4,20,!0),A.setUint16(6,2048,!0),A.setUint16(8,0,!0),A.setUint16(10,i,!0),A.setUint16(12,s,!0),A.setUint32(14,k,!0),A.setUint32(18,T,!0),A.setUint32(22,T,!0),A.setUint16(26,b.length,!0),A.setUint16(28,0,!0),C.set(b,30),n.push(C,y);const D=new Uint8Array(46+b.length),$=new DataView(D.buffer);$.setUint32(0,33639248,!0),$.setUint16(4,20,!0),$.setUint16(6,20,!0),$.setUint16(8,2048,!0),$.setUint16(10,0,!0),$.setUint16(12,i,!0),$.setUint16(14,s,!0),$.setUint32(16,k,!0),$.setUint32(20,T,!0),$.setUint32(24,T,!0),$.setUint16(28,b.length,!0),$.setUint16(30,0,!0),$.setUint16(32,0,!0),$.setUint16(34,0,!0),$.setUint16(36,0,!0),$.setUint32(38,0,!0),$.setUint32(42,o,!0),D.set(b,46),a.push(D),o+=C.length+y.length}const r=o;let l=0;for(const v of a)l+=v.length;const c=new Uint8Array(22),f=new DataView(c.buffer);f.setUint32(0,101010256,!0),f.setUint16(4,0,!0),f.setUint16(6,0,!0),f.setUint16(8,e.length,!0),f.setUint16(10,e.length,!0),f.setUint32(12,l,!0),f.setUint32(16,r,!0),f.setUint16(20,0,!0);const m=r+l+c.length,p=new Uint8Array(m);let g=0;for(const v of n)p.set(v,g),g+=v.length;for(const v of a)p.set(v,g),g+=v.length;return p.set(c,g),p}function jo(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`}function Ko({headers:e,rows:n}){const a=Math.max(1,e.length),o=n.length+1,s=`A1:${Mn(a-1)}${o}`,l=e.map((p,g)=>{let v=String(p??"").length;for(let b=0;b<n.length;b++){const y=n[b][g],T=String(y&&typeof y=="object"?y.v??"":y??"").split(`
`)[0].length;T>v&&(v=T)}return Math.max(10,Math.min(44,v+4))}).map((p,g)=>`<col min="${g+1}" max="${g+1}" width="${p}" customWidth="1"/>`).join(""),c=(p,g,v)=>{const b=`${Mn(p)}${g}`;if(v==null||v==="")return"";const y=typeof v=="object",k=y?v.v:v;if(k==null||k==="")return"";const T=y&&Number.isInteger(v.s)?v.s:0;if(typeof k=="number"&&Number.isFinite(k)){const D=y&&Number.isInteger(v.s)?v.s:3;return`<c r="${b}" s="${D}"><v>${k}</v></c>`}const C=ma(String(k)),A=/^\s|\s$|\n/.test(String(k))?' xml:space="preserve"':"";return`<c r="${b}" t="inlineStr" s="${T}"><is><t${A}>${C}</t></is></c>`},f=e.map((p,g)=>c(g,1,{v:String(p??""),s:1})).join(""),m=n.map((p,g)=>{const v=g+2,b=p.map((y,k)=>c(k,v,y)).join("");return`<row r="${v}">${b}</row>`}).join("");return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
    ${m}
  </sheetData>
  <autoFilter ref="${s}"/>
</worksheet>`}function Zo({sheetName:e="Oneto",headers:n=[],rows:a=[]}={}){const o=ma(String(e||"Oneto").replace(/[:\\/?*[\]]/g,"").slice(0,31)||"Oneto"),i=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
    <sheet name="${o}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;return Vo([{name:"[Content_Types].xml",content:i},{name:"_rels/.rels",content:s},{name:"xl/workbook.xml",content:r},{name:"xl/_rels/workbook.xml.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`},{name:"xl/styles.xml",content:jo()},{name:"xl/worksheets/sheet1.xml",content:Ko({headers:n,rows:a})}])}function Qo(e){const n=Zo(e);return new Blob([n],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}const ge={onReloadUserState:null,onSignedOut:null};let lt=null;function Jo(e){Object.assign(ge,e)}const ei={green:{v:"Verde",s:4},yellow:{v:"Giallo",s:5},red:{v:"Rosso",s:6}};function ti(){const e=d.entriesMap,n=d.notesMap,a=[...new Set([...d.entries.map(l=>l.entry_date),...d.notes.map(l=>l.entry_date)])].sort().reverse(),o=d.categories.filter(l=>!l.archived||a.some(c=>Ae(l,e.get(`${c}::${l.id}`)))),i=["Data","Giorno",...o.map(l=>{const c=l.type==="numeric"&&l.unit?`${l.name} (${l.unit})`:l.name;return l.archived?`${c} [arch.]`:c}),"Nota"],s=a.map(l=>{var g;const c=vt(l),f=Gn[c.getDay()]||"",m=o.map(v=>{const b=e.get(`${l}::${v.id}`);if(!b)return null;if(v.type==="semaphore")return ei[b.value_color]||null;const y=b.value_num!==null&&b.value_num!==void 0?Number(b.value_num):NaN;return Number.isFinite(y)&&y>0?{v:y,s:3}:null}),p=(((g=n.get(l))==null?void 0:g.note)||"").trim();return[{v:l,s:2},{v:f,s:2},...m,p?{v:p,s:0}:null]}),r=Qo({sheetName:"Oneto",headers:i,rows:s});Ya(r,`oneto-${d.profile.slug}-${de()}.xlsx`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),_("confirm"),ke("Tabella Excel esportata.")}function Sn(e){const n=e.type==="numeric"?Ze(e):null;return`${e.type==="semaphore"?"Semaforo":`A tempo (${U(e.unit||"min")} · G ${n.yellowMin} · V ${n.greenMin})`} · ${e.frequency==="daily"?"Quotidiana":"Flessibile"}`}function ni(e){lt&&(lt(),lt=null);const n=d.settings,a=ee(),o=jn(),i=!!d.showArchivedSettings&&o.length>0,s=p=>`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,r='<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>',l=s('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'),c=s('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),f=s('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),m=s('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');e.innerHTML=`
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
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${U(p.id)}" title="Elimina" aria-label="Elimina ${U(p.name)}">${m}</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            `}

            ${o.length>0?`
                <div class="archived-block">
                    <button type="button" id="toggle-archived-btn" class="archived-toggle-btn ${i?"is-open":""}"
                            aria-expanded="${i}">
                        <span>Archiviate (${o.length})</span>
                        <svg class="archived-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9"/>
                        </svg>
                    </button>

                    ${i?`
                        <div class="archived-list" role="list">
                            ${o.map(p=>`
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
                <button id="set-tech-marks-switch" class="switch ${dt()?"on":""}" role="switch" aria-checked="${dt()}"></button>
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
    `,oi()}async function En(e){var r;const a=((r=ee()[d.activeCategoryIndex])==null?void 0:r.id)||null,o=jn(),i=[...e,...o].map((l,c)=>({...l,sort_order:c+1})),s=d.categories;if(d.categories=i,a){const l=e.findIndex(c=>c.id===a);l>=0&&(d.activeCategoryIndex=l)}ce();try{await On(d.user.id,d.categories)}catch{d.categories=s,ce(),_("warning"),ke("Impossibile salvare il nuovo ordine.")}}async function In(e,n){var m;const a=d.categories.find(p=>p.id===e);if(!a||!!a.archived===n)return;const o=d.categories,s=((m=ee()[d.activeCategoryIndex])==null?void 0:m.id)||null,r={...a,archived:n},l=d.categories.filter(p=>p.id!==e&&!p.archived),c=d.categories.filter(p=>p.id!==e&&!!p.archived);n?c.unshift(r):l.push(r);const f=[...l,...c].map((p,g)=>({...p,sort_order:g+1}));if(d.categories=f,s&&s!==e){const p=l.findIndex(g=>g.id===s);d.activeCategoryIndex=p>=0?p:Math.max(0,Math.min(d.activeCategoryIndex,l.length-1))}else d.activeCategoryIndex=Math.max(0,Math.min(d.activeCategoryIndex,l.length-1));c.length===0&&(d.showArchivedSettings=!1),_(n?"toggle-off":"confirm"),ce();try{const p=f.find(g=>g.id===e)||r;await Pn(d.user.id,p),await On(d.user.id,f),ke(n?`"${a.name}" archiviata. Lo storico resta intatto.`:`"${a.name}" ripristinata nell'Habitat.`)}catch{d.categories=o,ce(),_("warning"),ke("Errore di sincronizzazione con Supabase.")}}function ai(e){if(!e)return;const n=Array.from(e.querySelectorAll(".cat-manage-item"));if(n.length<=1)return;n.forEach((i,s)=>{const r=i.querySelector("[data-drag-handle]");r==null||r.addEventListener("keydown",async l=>{if(l.key!=="ArrowUp"&&l.key!=="ArrowDown")return;l.preventDefault();const c=l.key==="ArrowUp"?-1:1,f=s+c,m=ee();if(f<0||f>=m.length)return;const p=[...m];[p[s],p[f]]=[p[f],p[s]],_("drag-step"),await En(p)})});let a=null;const o=i=>{var H,w,E;if(i.pointerType==="mouse"&&i.button!==0)return;const s=(w=(H=i.target).closest)==null?void 0:w.call(H,"[data-drag-handle]");if(!s)return;const r=s.closest(".cat-manage-item");if(!r)return;const l=Array.from(e.querySelectorAll(".cat-manage-item")),c=l.indexOf(r);if(c<0||l.length<=1)return;i.preventDefault();try{(E=s.setPointerCapture)==null||E.call(s,i.pointerId)}catch{}const f=l.map(I=>I.getBoundingClientRect()),m=f[c].height||54,p=f.map(I=>I.top+I.height/2),g=i.clientY,v=f[0].top-f[c].top-8,b=f[f.length-1].bottom-f[c].bottom+8;e.classList.add("is-reordering"),r.classList.add("is-dragging"),_("drag-grab");let y=c,k=0,T=null;const C=()=>{if(T=null,!a)return;const I=Math.max(v,Math.min(b,k));r.style.transform=`translate3d(0, ${I.toFixed(1)}px, 0) scale(1.015)`;const q=p[c]+I;let O=c;if(I<0)for(let L=c-1;L>=0;L--)q<p[L]&&(O=L);else if(I>0)for(let L=c+1;L<p.length;L++)q>p[L]&&(O=L);if(O!==y){y=O,_("drag-step");for(let L=0;L<l.length;L++){if(L===c)continue;let Y=0;c<y&&L>c&&L<=y?Y=-m:c>y&&L>=y&&L<c&&(Y=m),l[L].style.transform=Y?`translate3d(0, ${Y.toFixed(1)}px, 0)`:""}}},A=I=>{!a||I.pointerId!==a.pointerId||(I.preventDefault(),k=I.clientY-g,T||(T=requestAnimationFrame(C)))},D=async(I=!1)=>{var O;if(!a)return;const q=y;T&&(cancelAnimationFrame(T),T=null),window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",$),window.removeEventListener("pointercancel",P);try{(O=s.releasePointerCapture)==null||O.call(s,a.pointerId)}catch{}a=null,lt=null,e.classList.remove("is-reordering"),r.classList.remove("is-dragging");for(const L of l)L.style.transform="";if(!I&&q!==c){const L=ee();if(c<L.length&&q<L.length){const Y=[...L],[ae]=Y.splice(c,1);Y.splice(q,0,ae),_("drag-drop"),await En(Y)}}},$=I=>{!a||I.pointerId!==a.pointerId||D(!1)},P=I=>{!a||I.pointerId!==a.pointerId||D(!0)};a={pointerId:i.pointerId},lt=()=>D(!0),window.addEventListener("pointermove",A,{passive:!1}),window.addEventListener("pointerup",$),window.addEventListener("pointercancel",P)};e.addEventListener("pointerdown",o)}function oi(){var o,i,s,r;(o=document.getElementById("add-cat-btn"))==null||o.addEventListener("click",()=>{_("action"),Ln(null)}),ai(document.getElementById("active-cats-list")),document.querySelectorAll("#pane-settings [data-edit-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(f=>f.id===l.dataset.editCatId);c&&(_("action"),Ln(c))})}),document.querySelectorAll("#pane-settings [data-archive-cat-id]").forEach(l=>{l.addEventListener("click",()=>{In(l.dataset.archiveCatId,!0)})}),document.querySelectorAll("#pane-settings [data-restore-cat-id]").forEach(l=>{l.addEventListener("click",()=>{In(l.dataset.restoreCatId,!1)})}),(i=document.getElementById("toggle-archived-btn"))==null||i.addEventListener("click",()=>{d.showArchivedSettings=!d.showArchivedSettings,_(d.showArchivedSettings?"toggle-on":"toggle-off"),ce()}),document.querySelectorAll("#pane-settings [data-del-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(f=>f.id===l.dataset.delCatId);c&&(_("warning"),ii({title:`Elimina "${c.name}"`,message:"Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.",confirmLabel:"Elimina",danger:!0,onConfirm:async()=>{var f;_("clear"),await Sa(d.user.id,c.id),await((f=ge.onReloadUserState)==null?void 0:f.call(ge)),ce(),ke("Abitudine eliminata.")}}))})});const e=document.getElementById("set-theme-switch");e==null||e.addEventListener("click",async()=>{const l=d.settings.theme==="light"?"dark":"light",c=l!=="light";d.settings.theme=l,Kn(l),e.classList.toggle("on",c),e.setAttribute("aria-checked",String(c)),_(c?"toggle-on":"toggle-off");try{await Ut(d.user.id,{theme:l})}catch{}});const n=document.getElementById("set-sound-switch");n==null||n.addEventListener("click",async()=>{const l=!d.settings.sound_enabled;d.settings.sound_enabled=l,n.classList.toggle("on",l),n.setAttribute("aria-checked",String(l)),l&&_("toggle-on");try{await Ut(d.user.id,{sound_enabled:l})}catch{}});const a=document.getElementById("set-tech-marks-switch");a==null||a.addEventListener("click",()=>{const l=!dt();Xa(l),a.classList.toggle("on",l),a.setAttribute("aria-checked",String(l)),_(l?"toggle-on":"toggle-off")}),(s=document.getElementById("settings-logout-btn"))==null||s.addEventListener("click",async()=>{var l;_("action"),await Ra(),d.authenticated=!1,d.user=null,d.profile=null,d.profiles=await Aa(),(l=ge.onSignedOut)==null||l.call(ge)}),(r=document.getElementById("export-excel-btn"))==null||r.addEventListener("click",ti)}function Ln(e){const n=ie.modalBox;if(!n)return;const a=!!e,o=e||{id:`cat_${Date.now()}`,name:"",icon:"●",type:"semaphore",frequency:"daily",unit:"min",quick_chips:[15,30],target:30,color:"#BD7052",sort_order:ee().length+1,archived:!1},{yellowMin:i,greenMin:s}=Ze(o);n.innerHTML=`
        <div class="modal-header">
            <h3>${a?"Modifica abitudine":"Nuova abitudine"}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome (max ${Pt} caratteri)</label>
                <input id="cat-name" class="input" required maxlength="${Pt}" value="${U(o.name)}" placeholder="Es. Lettura">
            </div>

            <div class="field-row">
                <div class="field">
                    <label for="cat-type">Tipo</label>
                    <select id="cat-type" class="select">
                        <option value="semaphore" ${o.type==="semaphore"?"selected":""}>Semaforo (3 colori)</option>
                        <option value="numeric" ${o.type==="numeric"?"selected":""}>A tempo (target semaforo)</option>
                    </select>
                </div>
                <div class="field">
                    <label for="cat-freq">Frequenza</label>
                    <select id="cat-freq" class="select">
                        <option value="daily" ${o.frequency==="daily"?"selected":""}>Quotidiana</option>
                        <option value="flexible" ${o.frequency==="flexible"?"selected":""}>Flessibile</option>
                    </select>
                </div>
            </div>

            <div id="quant-extra-fields" class="${o.type==="numeric"?"":"hidden"}">
                <div class="field-row">
                    <div class="field">
                        <label for="cat-target-yellow">Target Giallo (da)</label>
                        <input id="cat-target-yellow" class="input" type="number" min="1" step="any" value="${i}" placeholder="15">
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
                        <input id="cat-unit" class="input" value="${U(o.unit||"min")}" placeholder="min, ore, pag">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${U(o.color||"#BD7052")}">
                    </div>
                </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:16px">
                <button type="button" id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Salva</button>
            </div>
        </form>
    `,nn();const r=document.getElementById("cat-type"),l=document.getElementById("quant-extra-fields"),c=document.getElementById("cat-target-yellow"),f=document.getElementById("cat-target-green"),m=document.getElementById("cat-unit"),p=document.getElementById("cat-target-preview"),g=()=>{if(!p)return;const v=Math.max(1,Number(c==null?void 0:c.value)||15),b=Math.max(v+1,Number(f==null?void 0:f.value)||v*2),y=U(((m==null?void 0:m.value)||"min").trim()||"min");p.innerHTML=`
            <span class="target-band"><i class="target-dot red"></i>&lt; ${v} ${y}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${v}–${b-1} ${y}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${b} ${y}</span>
        `};g(),r.addEventListener("change",()=>{l.classList.toggle("hidden",r.value!=="numeric"),_("tick")}),c==null||c.addEventListener("input",g),f==null||f.addEventListener("input",g),m==null||m.addEventListener("input",g),document.getElementById("modal-close-btn").addEventListener("click",Me),document.getElementById("modal-cancel-btn").addEventListener("click",Me),document.getElementById("cat-form").addEventListener("submit",async v=>{var D;v.preventDefault();const b=r.value==="numeric",y=Number(c.value),k=Number(f.value),T=Number.isFinite(y)&&y>=1?y:15,C=Number.isFinite(k)&&k>T?k:T+Xe,A={id:o.id,name:document.getElementById("cat-name").value.trim().slice(0,Pt),icon:o.icon||"●",type:r.value,frequency:document.getElementById("cat-freq").value,unit:b?m.value.trim()||"min":"",step:b?Xe:1,target:b?C:null,color:document.getElementById("cat-color").value||"#BD7052",quick_chips:b?[T,C]:[],sort_order:o.sort_order,archived:!!o.archived};Me(),_("confirm"),await Pn(d.user.id,A),await((D=ge.onReloadUserState)==null?void 0:D.call(ge)),ce(),ke(a?"Abitudine aggiornata.":"Abitudine aggiunta.")})}function ii({title:e,message:n,confirmLabel:a="Conferma",danger:o=!1,onConfirm:i}){const s=ie.modalBox;s&&(s.innerHTML=`
        <div class="modal-header">
            <h3>${U(e)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${U(n)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${o?"btn-danger":"btn-primary"}" style="flex:1">${U(a)}</button>
        </div>
    `,nn(),document.getElementById("modal-close-btn").addEventListener("click",Me),document.getElementById("modal-cancel-btn").addEventListener("click",Me),document.getElementById("modal-confirm-btn").addEventListener("click",async()=>{Me(),await i()}))}yo({mountHabitat:Ao,updateHabitat:se,teardownHabitat:Lo,flushHabitatNote:_e,renderHistory:Uo,syncHistorySelectedDay:No,renderSettings:ni});Jo({onReloadUserState:cn,onSignedOut:()=>At()});Ha();function An(e,n=12e3,a="Timeout connessione a Supabase."){let o=null;return Promise.race([e.finally(()=>clearTimeout(o)),new Promise((i,s)=>{o=setTimeout(()=>s(new Error(a)),n)})])}async function ga(){var e;if(typeof window<"u"&&(window.__onetoBooted=!0),Ga(),!Cn()){si();return}try{const n=await An(La(),12e3,"Supabase non risponde. Controlla la connessione e riprova.");n.authenticated?(d.authenticated=!0,d.user=n.user,d.profile=n.profile,await An(cn(),12e3,"Caricamento dati troppo lento. Riprova."),aa()):(d.authenticated=!1,d.profiles=n.profiles,At())}catch(n){console.error(n),document.body.classList.remove("mode-habitat");const a=ie.rootEl;if(!a)return;a.classList.remove("has-shell"),a.innerHTML=`
            <div class="login-screen">
                <div class="login-hero">
                    ${Ct(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${U(n.message||"Impossibile raggiungere Supabase.")}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `,(e=document.getElementById("retry-boot-btn"))==null||e.addEventListener("click",ga)}}async function cn(){const e=await Fn(d.user.id);d.settings=e.settings,d.categories=e.categories,d.entries=e.entries,d.notes=e.notes,za(),Kn(d.settings.theme);const n=ee();d.activeCategoryIndex>=n.length&&(d.activeCategoryIndex=Math.max(0,n.length-1));const a=n.find(o=>o.type==="numeric")||d.categories.find(o=>o.type==="numeric");(!d.chartCategoryId||!d.categories.some(o=>o.id===d.chartCategoryId))&&(d.chartCategoryId=a?a.id:null)}function si(){document.body.classList.remove("mode-habitat");const e=ie.rootEl;e&&(e.classList.remove("has-shell"),e.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Ct(100)}
                <h1>Oneto</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `)}function At(e=""){na(),document.body.classList.remove("mode-habitat");const n=ie.rootEl;if(!n)return;n.classList.remove("has-shell");const a=d.profiles.find(i=>i.slug===d.selectedLoginSlug)||null;n.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Ct(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${d.profiles.map(i=>`
                    <button class="profile-card ${i.slug===d.selectedLoginSlug?"selected":""}"
                            data-slug="${U(i.slug)}">
                        <div class="profile-avatar-lg" style="background:${U(i.avatar_color)}">
                            ${U(i.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${U(i.display_name)}</div>
                        <span class="status-badge ${i.activated?"":"new"}">
                            ${i.activated?"Accedi":"Primo accesso"}
                        </span>
                    </button>
                `).join("")}
            </div>

            ${a?ri(a,e):""}
        </div>
    `,n.querySelectorAll(".profile-card").forEach(i=>{i.addEventListener("click",()=>{d.selectedLoginSlug=i.dataset.slug,At(),setTimeout(()=>{var s;return(s=document.getElementById("auth-password"))==null?void 0:s.focus()},50)})});const o=document.getElementById("auth-form");o&&a&&o.addEventListener("submit",async i=>{var c;i.preventDefault();const s=document.getElementById("auth-submit-btn"),r=document.getElementById("auth-password").value,l=((c=document.getElementById("auth-confirm"))==null?void 0:c.value)||"";s.disabled=!0,s.textContent="Accesso in corso…";try{const f=a.activated?await $a(a.slug,r):await Ca(a.slug,r,l);d.authenticated=!0,d.user=f.user,d.profile=f.profile,d.selectedLoginSlug=null,await cn(),aa(),ke(`Bentornato, ${d.profile.display_name}`)}catch(f){At(f.message)}})}function ri(e,n){const a=!e.activated;return`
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
