(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const ge={APP_VERSION:"1.0.0",SCHEMA_VERSION:2,SUPABASE_URL:"https://orgkaqcxqgrxmcvvatxc.supabase.co",SUPABASE_ANON_KEY:"sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO",INTERNAL_EMAIL_DOMAIN:"oneto.local"};function Tn(){return ge.SUPABASE_URL.startsWith("https://")&&!ge.SUPABASE_URL.includes("INSERISCI_QUI")&&!0&&ge.SUPABASE_ANON_KEY.length>20&&!ge.SUPABASE_ANON_KEY.includes("INSERISCI_QUI")}const oa=[{id:"cat_sonno",name:"Sonno & Riposo",icon:"🌙",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#818CF8",sort_order:1},{id:"cat_energia",name:"Energia & Focus",icon:"⚡",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#F59E0B",sort_order:2},{id:"cat_alimentazione",name:"Alimentazione",icon:"🥗",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#34D399",sort_order:3},{id:"cat_lettura",name:"Lettura / Studio",icon:"📖",type:"numeric",frequency:"daily",unit:"min",step:5,quick_chips:[15,30],target:30,color:"#60A5FA",sort_order:4},{id:"cat_sport",name:"Sport / Movimento",icon:"🏃",type:"numeric",frequency:"flexible",unit:"min",step:5,quick_chips:[20,45],target:45,color:"#46B882",sort_order:5},{id:"cat_tempo_me",name:"Tempo per me",icon:"🌿",type:"semaphore",frequency:"flexible",unit:"",step:1,quick_chips:[],target:null,color:"#D98A6C",sort_order:6}],Mn=ge.SCHEMA_VERSION,_t="__arch__:",vt={schema_version:Mn,theme:"light",sound_enabled:!0,reminder_enabled:!0,reminder_time:"21:30",reminder_personality:"gentile",demo_active:!1};function He(e){const t=(e==null?void 0:e.target)!==null&&(e==null?void 0:e.target)!==void 0&&(e==null?void 0:e.target)!==""&&Number.isFinite(Number(e.target))&&Number(e.target)>0?Number(e.target):null,a=Array.isArray(e==null?void 0:e.quick_chips)?e.quick_chips.map(Number).filter(r=>Number.isFinite(r)&&r>0):[];let i=t,s=null;return a.length===2&&a[0]<a[1]&&(s=a[0],i===null&&(i=a[1])),i===null&&(i=30),(s===null||s>=i)&&(s=Math.max(1,Math.round(i*.5))),{yellowMin:s,greenMin:i}}function ve(e,t){if(t==null||t==="")return null;const a=Number(t);if(!Number.isFinite(a)||a<=0)return null;const{yellowMin:i,greenMin:s}=He(e);return a>=s?"green":a>=i?"yellow":"red"}function tt(e,t=0){const a=e.type==="numeric"?"numeric":"semaphore",i=e.frequency==="flexible"?"flexible":"daily",s=a==="numeric"?5:1,{yellowMin:r,greenMin:o}=a==="numeric"?He(e):{yellowMin:null,greenMin:null},l=String(e.icon||"").trim(),c=l.startsWith(_t),p=c?l.slice(_t.length).trim():l,h=typeof e.archived=="boolean"?e.archived:c;return{id:String(e.id||`cat_${Date.now()}_${t}`),name:String(e.name||"Nuova abitudine").trim(),icon:p||(a==="numeric"?"📊":"●"),type:a,frequency:i,unit:a==="numeric"?String(e.unit||"min").trim():"",step:s,quick_chips:a==="numeric"?[r,o]:[],target:a==="numeric"?o:null,color:String(e.color||"#60A5FA"),sort_order:Number.isFinite(Number(e.sort_order))?Number(e.sort_order):t+1,archived:h}}const tn={1:e=>(e.settings={...vt,...e.settings||{},schema_version:1},e.categories=(e.categories||[]).map((t,a)=>tt(t,a)).sort((t,a)=>t.sort_order-a.sort_order),e),2:e=>(e.categories=(e.categories||[]).map((t,a)=>tt(t,a)).sort((t,a)=>t.sort_order-a.sort_order),e.settings={...vt,...e.settings||{},schema_version:2},e)};function ra(e){const t={settings:{...vt,...e.settings||{}},categories:Array.isArray(e.categories)?[...e.categories]:[],entries:Array.isArray(e.entries)?[...e.entries]:[],notes:Array.isArray(e.notes)?[...e.notes]:[]};let i=Number(t.settings.schema_version)||0,s=!1;for(;i<Mn;){const r=i+1;typeof tn[r]=="function"&&tn[r](t),i=r,t.settings.schema_version=i,s=!0}return t.categories=t.categories.map((r,o)=>tt(r,o)).sort((r,o)=>r.sort_order-o.sort_order),{state:t,migrated:s}}let It=null,mt=null;function la(e){if(!e)return!1;const t=String(e.message||"").toLowerCase();return e.code==="PGRST204"||t.includes("archived")&&(t.includes("column")||t.includes("schema"))}function ca(e,t,a,i){const s=tt(t,a);if(i)return{user_id:e,...s};const{archived:r,...o}=s;return{user_id:e,...o,icon:r?`${_t}${s.icon}`:s.icon}}async function Ut(e,t,a,{single:i=!1,ignoreDuplicates:s=!1}={}){const r=mt!==!1,o=p=>a.map((h,f)=>ca(t,h,h.sort_order??f,p)),l=async p=>{const h=i?o(p)[0]:o(p);let f=e.from("categories").upsert(h,{onConflict:"user_id,id",...s?{ignoreDuplicates:!0}:{}});return i&&(f=f.select().single()),f};let c=await l(r);if(c.error&&r&&la(c.error)?(mt=!1,c=await l(!1)):!c.error&&r&&(mt=!0),c.error)throw c.error;return c.data}function ue(){if(!Tn())throw new Error("Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.");if(!It){if(!window.supabase||typeof window.supabase.createClient!="function")throw new Error("SDK Supabase non caricato. Verifica la connessione internet.");It=window.supabase.createClient(ge.SUPABASE_URL,ge.SUPABASE_ANON_KEY,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})}return It}async function En(){const e=ue(),{data:t,error:a}=await e.rpc("get_public_profiles");if(a)throw a;return t||[]}async function da(e,t){const a=ue(),{data:i,error:s}=await a.auth.signUp({email:e,password:t});if(s)throw s;return i}async function Sn(e,t){const a=ue(),{data:i,error:s}=await a.auth.signInWithPassword({email:e,password:t});if(s)throw s;return i}async function ua(e){const t=ue(),{data:a,error:i}=await t.rpc("activate_profile",{p_slug:e});if(i)throw i;return Array.isArray(a)?a[0]:a}async function fa(){const e=ue(),{data:t,error:a}=await e.auth.getSession();if(a)throw a;return t.session}async function In(e){const t=ue(),{data:a,error:i}=await t.from("app_profiles").select("slug, display_name, avatar_color, activated").eq("user_id",e).maybeSingle();if(i)throw i;return a}async function pa(){const e=ue(),{error:t}=await e.auth.signOut();if(t)throw t}async function Ln(e){const t=ue(),{error:a}=await t.from("user_settings").upsert({user_id:e,...vt,updated_at:new Date().toISOString()},{onConflict:"user_id",ignoreDuplicates:!0});if(a)throw a;const{count:i,error:s}=await t.from("categories").select("id",{count:"exact",head:!0}).eq("user_id",e);if(s)throw s;(!i||i===0)&&await Ut(t,e,oa,{ignoreDuplicates:!0})}async function An(e){const t=ue(),[a,i,s,r]=await Promise.all([t.from("user_settings").select("*").eq("user_id",e).maybeSingle(),t.from("categories").select("*").eq("user_id",e).order("sort_order",{ascending:!0}),t.from("daily_entries").select("*").eq("user_id",e).order("entry_date",{ascending:!1}),t.from("daily_notes").select("*").eq("user_id",e).order("entry_date",{ascending:!1})]);if(a.error)throw a.error;if(i.error)throw i.error;if(s.error)throw s.error;if(r.error)throw r.error;if(!a.data)return await Ln(e),An(e);Array.isArray(i.data)&&i.data.length>0&&(mt=Object.prototype.hasOwnProperty.call(i.data[0],"archived"));const{state:o,migrated:l}=ra({settings:a.data,categories:i.data||[],entries:s.data||[],notes:r.data||[]});if(l)try{await Bt(e,{schema_version:o.settings.schema_version})}catch(c){console.warn("Aggiornamento schema_version rimandato:",c)}return o}async function Bt(e,t){const a=ue(),{data:i,error:s}=await a.from("user_settings").upsert({user_id:e,...t,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select().single();if(s)throw s;return i}async function Cn(e,t){const a=ue(),i=await Ut(a,e,[t],{single:!0});return tt(i,i.sort_order)}async function $n(e,t){const a=ue(),i=t.map((s,r)=>({...s,sort_order:r+1}));await Ut(a,e,i)}async function ha(e,t){const a=ue(),{error:i}=await a.from("categories").delete().eq("user_id",e).eq("id",t);if(i)throw i}async function ma(e,{entry_date:t,category_id:a,value_color:i=null,value_num:s=null,is_demo:r=!1}){const o=ue(),{data:l,error:c}=await o.from("daily_entries").upsert({user_id:e,entry_date:t,category_id:a,value_color:i,value_num:s,is_demo:r,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date,category_id"}).select().single();if(c)throw c;return l}async function ga(e,t,a){const i=ue(),{error:s}=await i.from("daily_entries").delete().eq("user_id",e).eq("entry_date",t).eq("category_id",a);if(s)throw s}async function Rn(e,t,a,i=!1){const s=ue(),r=a.trim();if(!r){const{error:c}=await s.from("daily_notes").delete().eq("user_id",e).eq("entry_date",t);if(c)throw c;return null}const{data:o,error:l}=await s.from("daily_notes").upsert({user_id:e,entry_date:t,note:r,is_demo:i,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date"}).select().single();if(l)throw l;return o}function Dn(e){return`${String(e).trim().toLowerCase()}@${ge.INTERNAL_EMAIL_DOMAIN}`}async function ya(){const e=await fa();if(!e||!e.user)return{authenticated:!1,profiles:await En()};let t=await In(e.user.id);if(!t){const a=(e.user.email||"Utente").split("@")[0];t={slug:a,display_name:a.charAt(0).toUpperCase()+a.slice(1),avatar_color:"#D98A6C",activated:!0}}return{authenticated:!0,user:e.user,profile:t}}async function va(){return En()}async function ba(e,t,a){if(!t||t.length<6)throw new Error("La password deve avere almeno 6 caratteri.");if(t!==a)throw new Error("Le due password non coincidono.");const i=Dn(e);let s;try{s=await da(i,t)}catch(o){if(o.message&&o.message.toLowerCase().includes("already registered"))s=await Sn(i,t);else throw new Error(_n(o))}if(!(s!=null&&s.user))throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');const r=await ua(e);return await Ln(s.user.id),{user:s.user,profile:r}}async function wa(e,t){if(!t)throw new Error("Inserisci la tua password personale.");const a=Dn(e);try{const i=await Sn(a,t),s=await In(i.user.id);return{user:i.user,profile:s||{slug:e,display_name:e.charAt(0).toUpperCase()+e.slice(1),avatar_color:"#D98A6C",activated:!0}}}catch(i){throw new Error(_n(i))}}async function xa(){await pa()}function _n(e){const t=((e==null?void 0:e.message)||"").toLowerCase();return t.includes("invalid login credentials")?"Password non corretta. Riprova.":t.includes("password should be at least")?"Usa almeno 6 caratteri per la password.":t.includes("rate limit")?"Troppi tentativi ravvicinati: attendi un minuto.":(e==null?void 0:e.message)||"Errore durante l'accesso."}function Bn(e){return`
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
    `}function Fn(e="on"){return`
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
    `}function Tt(e=82){const t=`oa_${e}`;return`
    <svg class="oneto-svg" width="${e}" height="${e}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${Bn(t)}
        <circle cx="92" cy="94" r="78" fill="rgba(189,112,82,0.12)"/>
        ${Fn(t)}
    </svg>`}function ka(){return`
    <svg class="oneto-sprite-svg" viewBox="10 12 166 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${Bn("osp")}
        <!-- Ombra morbida proiettata verso destra-basso (coerente con la luce del semaforo) + AO zoccoli -->
        <ellipse cx="101" cy="172.8" rx="48" ry="6.8" fill="url(#osp_ground)"/>
        <ellipse cx="71" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        <ellipse cx="113" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        ${Fn("osp")}
    </svg>`}function Ta(){return`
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
    </div>`}function Ht({isLight:e=!0}){const t=e?"rgba(68,55,45,0.40)":"rgba(242,232,220,0.32)";return`
    <svg class="wall-tech-svg" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g stroke="${t}" stroke-width="0.9" opacity="0.6">
            <path d="M195 120 H205 M200 115 V125"/>
            <path d="M195 280 H205 M200 275 V285"/>
        </g>
        <g font-family="IBM Plex Mono, monospace" fill="${t}">
            <text x="26" y="34" font-size="7" font-weight="600" letter-spacing="1.5">HAB-01</text>
            <text x="26" y="45" font-size="5.8" font-weight="500" letter-spacing="1.2" opacity="0.75">UNIT / OKAPI</text>
            <text x="378" y="124" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">+1.20</text>
            <text x="378" y="284" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">+0.40</text>
            <text x="378" y="406" text-anchor="end" font-size="6" letter-spacing="0.8" opacity="0.75">±0.00</text>
        </g>
    </svg>`}const Ne=5,Lt=22,Te=["today","history","settings"],nn=.185,Ma=.235,Pn=.24,Ft=["D","L","M","M","G","V","S"],On=["dom","lun","mar","mer","gio","ven","sab"],Pt=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],Nn=["GENNAIO","FEBBRAIO","MARZO","APRILE","MAGGIO","GIUGNO","LUGLIO","AGOSTO","SETTEMBRE","OTTOBRE","NOVEMBRE","DICEMBRE"];function qn(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${i}`}function de(){return qn(new Date)}function dt(e){return new Date(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))}function Mt(e,t){const a=dt(e);return a.setDate(a.getDate()+t),qn(a)}function Ea(e,t){const a=[];for(let i=t-1;i>=0;i--)a.push(Mt(e,-i));return a}function Wn(e){const t=de();if(e===t)return"Oggi";if(e===Mt(t,-1))return"Ieri";const a=dt(e);return`${On[a.getDay()]} ${a.getDate()} ${Pt[a.getMonth()]}`}function Sa(e){const t=Number(e.slice(5,7))-1;return`${Nn[t]||""} ${e.slice(0,4)}`}function Ia(e){return Ft[dt(e).getDay()]}function La(e){return String(Number(e.slice(8,10)))}function Aa(e,t){const a=de(),i=new Date(e,t+1,0).getDate(),s=`${e}-${String(t+1).padStart(2,"0")}`,r=[];for(let o=1;o<=i;o++){const l=`${s}-${String(o).padStart(2,"0")}`,c=new Date(e,t,o).getDay();r.push({iso:l,day:o,weekday:c,isMonday:c===1&&o>1,isToday:l===a,isFuture:l>a})}return r}function Ca(e,t){const a=new Date;return e===a.getFullYear()&&t===a.getMonth()}const m={mounted:!1,shellEl:null,trackEl:null,wallSeamsEl:null,floorTrackEl:null,tilesEl:null,activeBarEl:null,tileBtns:[],panes:{today:null,history:null,settings:null},paneList:[],dirty:{history:!0,settings:!0},tileW:120,lastActiveBtnIdx:-1,isGliding:!1,tabPos:0,tabTarget:0,tabVel:0,tabRafId:null,tabLastTs:0,scrubRafId:null,scrubActive:!1,suppressTileClick:!1,idleWarmId:null,idleWarmIsRic:!1,cleanupListeners:[]},n={mounted:!1,layerEl:null,walker:null,dodgeEl:null,leanEl:null,spriteBtn:null,headPivot:null,pupils:[],earLeft:null,earRight:null,stageW:390,walkerW:96,spotRatioByTab:[.78,.72,.68],x:.65,targetX:.65,targetTab:0,walking:!1,isTravel:!1,dir:0,visibleSpeed:Ma,offscreenSpeed:Pn,peekX:null,peekDone:!1,isPeeking:!1,lastTripPeeked:!1,lastMood:"",lastTapKind:"",lastArrivalKind:"",lastTs:0,walkRafId:null,wakeTimer:null,startTimer:null,peekTimer:null,peekBlinkTimer:null,tapStrollTimer:null,lookTimer:null,happyTimer:null,isOffscreen:!1,visibleWalkActive:!1,visibleWalkDir:0,blinkTimer:null,blinkOffTimer:null,spontaneousTimer:null,gazeResetTimer:null,lastSpontaneousKind:"",dodgeMode:"none",dodgeSide:1,manualEdgeLock:!1,isUserScrolling:!1,scrollCheckRafId:null,scrollIdleTimer:null,dodgeReenterTimer:null,dodgeMoveTimer:null,scrollCleanupFns:[],obstacleCache:new WeakMap,chronoButtonActive:!1,chronoButtonX:.51,pendingAction:null},P={running:!1,categoryId:null,entryDate:null,baseSeconds:0,startedAtMs:0,lastRenderedSec:-1,lastSemColor:null,tickTimer:null,secondsByKey:new Map},d={authenticated:!1,user:null,profile:null,profiles:[],selectedLoginSlug:null,activeTab:"today",selectedDate:de(),activeCategoryIndex:0,settings:null,categories:[],entries:[],notes:[],entriesMap:new Map,notesMap:new Map,historyView:"7d",historyYear:new Date().getFullYear(),historyMonth:new Date().getMonth(),chartCategoryId:null,chartType:"line",showArchivedSettings:!1},u={mounted:!1,stageEl:null,refs:null,splitflap:null,chronoSplitflap:null,chamberW:390,chamberH:560,dialH:200,stageW:390,stageH:720,lastMonthLabel:"",lastTimelineDate:"",lastTimelineToday:"",lastTimelineIsos:[],wheelPos:0,wheelTarget:0,wheelVel:0,wheelRafId:null,wheelLastTs:0,wheelDragRafId:null,pendingWheelRawPos:null,pendingWheelLiveSwitch:!1,wheelSpinning:!1,wheelItems:[],wheelListSig:"",wheelDragActive:!1,suppressWheelClick:!1,lastNoteDateRendered:null,noteSaveTimer:null,pendingNoteDate:null,pendingNoteText:null,dragRafId:null,pendingDragX:0,pendingDragY:0,currentDragX:0,currentDragY:0,cleanupListeners:[]};function At(e){const t=new Date,a=t.getFullYear()*12+t.getMonth(),i=Math.min(a,d.historyYear*12+d.historyMonth+e),s=Math.floor(i/12),r=i%12;return s===d.historyYear&&r===d.historyMonth?!1:(d.historyYear=s,d.historyMonth=r,!0)}function z(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function $a(){const e=new Map;for(const a of d.entries)e.set(`${a.entry_date}::${a.category_id}`,a);d.entriesMap=e;const t=new Map;for(const a of d.notes)t.set(a.entry_date,a);d.notesMap=t}function J(){return d.categories.filter(e=>!e.archived)}function zn(){return d.categories.filter(e=>!!e.archived)}function Ee(e,t){return d.entriesMap.get(`${e}::${t}`)}function Gt(e){return d.notesMap.get(e)}function Se(e,t){return t?e.type==="semaphore"?!!t.value_color:t.value_num!==null&&t.value_num!==void 0&&Number(t.value_num)>0:!1}const an=new WeakMap;let Ge=null,Ot=null;const se={get rootEl(){return typeof document<"u"?document.getElementById("app-root"):null},get modalBackdrop(){return typeof document<"u"?document.getElementById("modal-backdrop"):null},get modalBox(){return typeof document<"u"?document.getElementById("modal-box"):null},get popoverBackdrop(){return typeof document<"u"?document.getElementById("cell-popover-backdrop"):null},get popoverEl(){return typeof document<"u"?document.getElementById("cell-popover"):null}};function te(){return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function Le(e,t,a){if(!e||typeof e.animate!="function"||te())return null;const i=an.get(e);if(i)try{i.cancel()}catch{}const s=e.animate(t,a);return an.set(e,s),s}function nt(){try{return localStorage.getItem("oneto_tech_marks")==="1"}catch{return!1}}function Ra(e){try{localStorage.setItem("oneto_tech_marks",e?"1":"0")}catch{}const t=document.getElementById("hab-tech-layer");if(t){const a=d.settings.theme==="light";t.innerHTML=e?Ht({isLight:a}):""}}function Da(){if(Ge!==null)return Ge;try{const t=document.createElement("canvas");t.width=128,t.height=128;const a=t.getContext("2d"),i=a.createImageData(128,128),s=i.data;let r=1337;for(let o=0;o<s.length;o+=4){r=r*16807%2147483647;const l=r&255;s[o]=l,s[o+1]=l,s[o+2]=l,s[o+3]=255}a.putImageData(i,0,0),a.fillStyle="rgba(40, 32, 26, 0.55)";for(let o=8;o<128;o+=16)for(let l=8;l<128;l+=16)a.fillRect(l,o,1,1);Ge=t.toDataURL("image/png")}catch{Ge=""}return Ge}function Xn(e){const t=e==="light"?"light":"dark",a=t==="light";document.documentElement.setAttribute("data-theme",t);const i=document.getElementById("meta-theme-color");i&&i.setAttribute("content",a?"#F2EBE0":"#25211D");try{localStorage.setItem("oneto_theme",t)}catch{}const s=document.getElementById("hab-tech-layer");s&&nt()&&(s.innerHTML=Ht({isLight:a}))}function _a(){try{const e=document.createElement("canvas");e.width=180,e.height=180;const t=e.getContext("2d"),a=`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${Tt(184).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`,i=new Image;i.onload=()=>{t.drawImage(i,0,0,180,180);const s=document.getElementById("apple-touch-icon-link");s&&(s.href=e.toDataURL("image/png"))},i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}catch{}}function be(e){const t=document.getElementById("toast-container");if(!t)return;const a=document.createElement("div");a.className="toast",a.textContent=e,t.appendChild(a),setTimeout(()=>a.remove(),2500)}function Vt(e=null){var t;Ot=e,(t=se.modalBackdrop)==null||t.classList.remove("hidden")}function ke(){var t;const e=Ot;Ot=null,(t=se.modalBackdrop)==null||t.classList.add("hidden"),typeof e=="function"&&e()}function at(){var e,t;(e=se.popoverBackdrop)==null||e.classList.add("hidden"),(t=se.popoverEl)==null||t.classList.add("hidden")}function Ba(){var e,t;(e=se.popoverBackdrop)==null||e.addEventListener("click",at),(t=se.modalBackdrop)==null||t.addEventListener("click",a=>{a.target===se.modalBackdrop&&ke()})}function Fa(e,t,a){const i=e instanceof Blob?e:new Blob([e],{type:a}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}const sn={detent:{web:6,native:{kind:"selection"},minGapMs:26},tap:{web:8,native:{kind:"impact",style:"LIGHT"},minGapMs:24},toggle:{web:10,native:{kind:"impact",style:"LIGHT"},minGapMs:30},step:{web:9,native:{kind:"impact",style:"LIGHT"},minGapMs:24},lens:{web:14,native:{kind:"impact",style:"MEDIUM"},minGapMs:36},clear:{web:7,native:{kind:"impact",style:"LIGHT"},minGapMs:30},grab:{web:12,native:{kind:"impact",style:"MEDIUM"},minGapMs:40},drop:{web:[7,22,9],native:{kind:"impact",style:"LIGHT"},minGapMs:40},flap:{web:5,native:{kind:"impact",style:"LIGHT"},minGapMs:45},happy:{web:[8,34,11],native:{kind:"notification",type:"SUCCESS"},minGapMs:70},confirm:{web:[9,28,12],native:{kind:"notification",type:"SUCCESS"},minGapMs:60},warning:{web:[14,36,14],native:{kind:"notification",type:"WARNING"},minGapMs:70}},on=new Map;function Pa(){var e,t;return typeof window>"u"?null:((t=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:t.Haptics)||null}function Oa(){var e;return!!((e=d.settings)!=null&&e.sound_enabled)}function Na(e,t){if(!e||!t)return!1;const{native:a,web:i}=t;try{let s;if((a==null?void 0:a.kind)==="selection"&&typeof e.selectionChanged=="function")s=e.selectionChanged();else if((a==null?void 0:a.kind)==="notification"&&typeof e.notification=="function")s=e.notification({type:a.type||"SUCCESS"});else if(typeof e.impact=="function")s=e.impact({style:(a==null?void 0:a.style)||"LIGHT"});else if(typeof e.vibrate=="function"){const r=Array.isArray(i)?i.reduce((o,l)=>o+l,0):Number(i)||10;s=e.vibrate({duration:r})}else return!1;return s&&typeof s.catch=="function"&&s.catch(()=>{}),!0}catch{return!1}}function qa(e="tap"){if(!Oa())return!1;const t=sn[e]||sn.tap,a=typeof performance<"u"?performance.now():Date.now(),i=on.get(e)||0;if(a-i<(t.minGapMs||24))return!1;on.set(e,a);const s=Pa();if(s&&Na(s,t))return!0;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{return navigator.vibrate(t.web),!0}catch{return!1}return!1}let Ve=null,pt=null;const rn=new Map,Wa={wheel:"detent",tick:"detent",day:"tap",tap:"tap",action:"tap","lens-red":"lens","lens-yellow":"lens","lens-green":"lens",clear:"clear","chrono-up":"step","chrono-down":"step","chrono-start":"lens","chrono-stop":"drop","toggle-on":"toggle","toggle-off":"toggle","drag-grab":"grab","drag-step":"detent","drag-drop":"drop",flap:"flap",happy:"happy",confirm:"confirm",warning:"warning"},za={wheel:28,tick:24,"drag-step":28,flap:40};function Xa(){const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!e)return null;if(Ve||(Ve=new e),Ve.state==="suspended")try{Ve.resume()}catch{}return Ve}function Ua(e){if(pt&&pt.sampleRate===e.sampleRate)return pt;const t=Math.max(1,Math.floor(e.sampleRate*.024)),a=e.createBuffer(1,t,e.sampleRate),i=a.getChannelData(0);for(let s=0;s<t;s++)i[s]=(Math.random()*2-1)*Math.exp(-s/(t*.26));return pt=a,a}function re(e,t,{freq:a=1600,q:i=2.4,duration:s=.018,vol:r=.018,offsetSec:o=0}={}){const l=t+o,c=e.createBufferSource();c.buffer=Ua(e);const p=e.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(a,l),p.Q.setValueAtTime(i,l);const h=e.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(r,l+.0025),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(p),p.connect(h),h.connect(e.destination),c.start(l),c.stop(l+s+.008)}function ee(e,t,{freq:a=440,endFreq:i=null,duration:s=.06,vol:r=.022,type:o="sine",attack:l=.008,offsetSec:c=0}={}){const p=t+c,h=e.createOscillator(),f=e.createGain();h.type=o,h.frequency.setValueAtTime(a,p),i!==null&&i!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(40,i),p+s),f.gain.setValueAtTime(1e-4,p),f.gain.exponentialRampToValueAtTime(r,p+Math.min(l,s*.45)),f.gain.exponentialRampToValueAtTime(1e-4,p+s),h.connect(f),f.connect(e.destination),h.start(p),h.stop(p+s+.015)}function Et(e="tap"){var a;if(!((a=d.settings)!=null&&a.sound_enabled))return!1;const t=za[e]||0;if(t>0){const i=typeof performance<"u"?performance.now():Date.now(),s=rn.get(e)||0;if(i-s<t)return!1;rn.set(e,i)}try{const i=Xa();if(!i)return!1;const s=i.currentTime;switch(e){case"flap":re(i,s,{freq:1550,q:2.4,duration:.022,vol:.022});break;case"wheel":re(i,s,{freq:2150,q:3.1,duration:.013,vol:.014}),ee(i,s,{freq:310,endFreq:235,duration:.028,vol:.017,attack:.004});break;case"lens-red":re(i,s,{freq:1120,q:2,duration:.015,vol:.016}),ee(i,s,{freq:392,endFreq:384,duration:.072,vol:.026,attack:.007});break;case"lens-yellow":re(i,s,{freq:1220,q:2.1,duration:.015,vol:.016}),ee(i,s,{freq:440,endFreq:432,duration:.072,vol:.026,attack:.007});break;case"lens-green":re(i,s,{freq:1320,q:2.2,duration:.015,vol:.016}),ee(i,s,{freq:523.25,endFreq:516,duration:.076,vol:.026,attack:.007});break;case"clear":re(i,s,{freq:920,q:1.8,duration:.013,vol:.011}),ee(i,s,{freq:335,endFreq:255,duration:.068,vol:.022,attack:.006});break;case"chrono-up":re(i,s,{freq:2450,q:3.4,duration:.011,vol:.013}),ee(i,s,{freq:590,endFreq:640,duration:.042,vol:.02,attack:.005});break;case"chrono-down":re(i,s,{freq:2150,q:3.2,duration:.011,vol:.013}),ee(i,s,{freq:500,endFreq:450,duration:.042,vol:.019,attack:.005});break;case"chrono-start":re(i,s,{freq:1380,q:2.3,duration:.016,vol:.017}),ee(i,s,{freq:440,endFreq:554.37,duration:.058,vol:.023,attack:.006});break;case"chrono-stop":re(i,s,{freq:1120,q:2.1,duration:.016,vol:.016}),ee(i,s,{freq:493.88,endFreq:392,duration:.068,vol:.023,attack:.006});break;case"day":re(i,s,{freq:1750,q:2.6,duration:.012,vol:.011}),ee(i,s,{freq:515,endFreq:475,duration:.044,vol:.019,attack:.005});break;case"toggle-on":re(i,s,{freq:1850,q:2.6,duration:.011,vol:.012}),ee(i,s,{freq:390,endFreq:530,duration:.044,vol:.021,attack:.005});break;case"toggle-off":re(i,s,{freq:1350,q:2.2,duration:.011,vol:.011}),ee(i,s,{freq:455,endFreq:335,duration:.044,vol:.019,attack:.005});break;case"drag-grab":re(i,s,{freq:1200,q:2,duration:.014,vol:.014}),ee(i,s,{freq:270,endFreq:345,duration:.042,vol:.02,attack:.005});break;case"drag-step":re(i,s,{freq:1950,q:3,duration:.012,vol:.012}),ee(i,s,{freq:375,endFreq:340,duration:.026,vol:.016,attack:.004});break;case"drag-drop":re(i,s,{freq:1050,q:1.9,duration:.015,vol:.014}),ee(i,s,{freq:330,endFreq:245,duration:.052,vol:.022,attack:.006});break;case"action":ee(i,s,{freq:485,endFreq:515,duration:.048,vol:.02,attack:.006});break;case"confirm":ee(i,s,{freq:466.16,duration:.055,vol:.018,attack:.006,offsetSec:0}),ee(i,s,{freq:587.33,duration:.085,vol:.021,attack:.007,offsetSec:.055});break;case"warning":ee(i,s,{freq:280,duration:.052,vol:.019,attack:.006,offsetSec:0}),ee(i,s,{freq:250,duration:.062,vol:.018,attack:.006,offsetSec:.068});break;case"tick":re(i,s,{freq:1900,q:2.8,duration:.011,vol:.01}),ee(i,s,{freq:440,duration:.036,vol:.017,attack:.005});break;case"happy":ee(i,s,{freq:523.25,duration:.085,vol:.021,attack:.009,offsetSec:0}),ee(i,s,{freq:659.25,duration:.12,vol:.024,attack:.01,offsetSec:.072});break;case"tap":default:ee(i,s,{freq:560,duration:.068,vol:.024,attack:.007});break}return!0}catch{return!1}}function $(e="tap",{haptic:t=!0,sound:a=!0}={}){var i;if((i=d.settings)!=null&&i.sound_enabled&&(a&&Et(e),t)){const s=typeof t=="string"?t:Wa[e]||"tap";qa(s)}}const Ha=["button","label.btn","a","input","select",".cat-manage-item",".toggle-row",".settings-account-row",".settings-data-actions",".settings-kicker",".subview-title",".hist-section-kicker",".hist-month-nav",".hist-matrix",".chart-wrap",".chart-stat",".empty-state"].join(", "),Ga=/^(BUTTON|A|INPUT|SELECT|LABEL)$/;function V(e,t){return e+Math.random()*(t-e)}function Un(e,t=.24){for(let a=0;a<7;a++){const i=V(.05,.95);if(Math.abs(i-e)>=t)return i}return e>.5?V(.06,.34):V(.66,.94)}function ut(e){const t=Math.min(.34,Math.max(.14,n.walkerW/Math.max(1,n.stageW)));if(e===0){const s=Math.max(.47,.94-t),r=n.chronoButtonActive?Math.min(s,Math.max(.66,(n.chronoButtonX||.51)+.16)):.43;return{minX:r,maxX:Math.max(r,s),wf:t}}const a=e+.06,i=e+Math.max(.54,.94-t);return{minX:a,maxX:i,wf:t}}function it(e){const{minX:t,maxX:a}=ut(e),i=n.spotRatioByTab[e]??.72;return t+Math.max(0,Math.min(1,i))*(a-t)}function Ue(e){if(!n.walker)return;const t=Math.round(Math.max(295,Math.min(485,88/Math.max(.14,e))));n.walker.style.setProperty("--oneto-stride-ms",`${t}ms`)}function De(){var e;clearTimeout(n.peekTimer),clearTimeout(n.peekBlinkTimer),n.peekTimer=null,n.peekBlinkTimer=null,n.peekX=null,n.peekDone=!1,n.isPeeking&&(n.isPeeking=!1,(e=n.walker)==null||e.classList.remove("is-peeking","lean-left","lean-right"))}function we(){n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),clearTimeout(n.wakeTimer),n.wakeTimer=null,clearTimeout(n.startTimer),n.startTimer=null,clearTimeout(n.tapStrollTimer),n.tapStrollTimer=null}function ft(e){var t,a;return e==="history"?((t=m.panes)==null?void 0:t.history)||null:e==="settings"&&((a=m.panes)==null?void 0:a.settings)||null}function Va(e){if(!e)return null;const t=e.getBoundingClientRect();if(!t||t.width<=0||t.height<=0)return null;const a=e.scrollTop||0,i=e.querySelectorAll(Ha),s=[];for(let o=0;o<i.length;o++){const l=i[o],c=l.getBoundingClientRect();!c||c.width<2||c.height<2||s.push({x0:c.left-t.left,x1:c.right-t.left,y0:c.top-t.top+a,y1:c.bottom-t.top+a,interactive:Ga.test(l.tagName)})}const r={paneW:t.width,paneH:t.height,scrollHeight:e.scrollHeight||0,boxes:s};return n.obstacleCache.set(e,r),r}function Yt(e){if(!e)return null;const t=n.obstacleCache.get(e),a=e.scrollHeight||0;return t&&t.scrollHeight===a&&t.paneW>0&&t.paneH>0?t:Va(e)}function ln(e){const t=n.walker;!t||te()||e<200||(t.style.setProperty("--oneto-stride-ms","490ms"),t.classList.add("is-dodge-moving"),clearTimeout(n.dodgeMoveTimer),n.dodgeMoveTimer=setTimeout(()=>{n.dodgeMoveTimer=null,t.classList.remove("is-dodge-moving")},Math.max(240,e-80)))}function fe(e,t=1,{durationMs:a=null}={}){const i=n.walker,s=n.dodgeEl;if(!i||!s)return;const r=n.dodgeMode,o=n.dodgeSide,c=a??(r==="edge"&&e==="edge"&&o!==t?1480:1150);n.dodgeMode=e,n.dodgeSide=t,s.style.setProperty("--dodge-ms",`${c}ms`),i.classList.toggle("is-dodging-crouch",e==="crouch"),i.classList.toggle("is-dodging-edge",e==="edge"),i.classList.toggle("dodge-left",e!=="none"&&t<0),i.classList.toggle("dodge-right",e!=="none"&&t>=0);const p=n.walkerW||88,h=n.stageW||390;if(e==="none"){s.style.setProperty("--dodge-x","0px"),s.style.setProperty("--dodge-y","0px"),s.style.setProperty("--dodge-sx","1"),s.style.setProperty("--dodge-sy","1"),i.style.setProperty("--dodge-rot","0deg"),r==="edge"&&ln(c),r!=="none"&&!n.walking&&!n.isPeeking&&(ae(t<0?"left":"right"),Z({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:650}));return}if(e==="crouch"){s.style.setProperty("--dodge-x","0px"),s.style.setProperty("--dodge-y","0px"),s.style.setProperty("--dodge-sx","1.04"),s.style.setProperty("--dodge-sy","0.80"),i.style.setProperty("--dodge-rot",`${t*2.6}deg`),clearTimeout(n.dodgeMoveTimer),n.dodgeMoveTimer=null,i.classList.remove("is-dodge-moving"),r!=="crouch"&&(ae(t<0?"right":"left"),Z({gazeX:-t*1.1,gazeY:-1.6,headRot:t*3,headTy:5.5,holdMs:0}));return}const f=Math.max(0,Te.indexOf(d.activeTab)),w=(n.x-f)*h,b=t>0?h-p*.48:-p*.52,g=Math.round(b-w);s.style.setProperty("--dodge-x",`${g}px`),s.style.setProperty("--dodge-y","0px"),s.style.setProperty("--dodge-sx","1"),s.style.setProperty("--dodge-sy","1"),i.style.setProperty("--dodge-rot","0deg"),(r!=="edge"||o!==t)&&(ln(c),ae(t>0?"left":"right"),Z({gazeX:-t*2.2,gazeY:-.45,headRot:-t*4.8,headTy:0,holdMs:0}))}function jt(e,t,a,i,s=0){const r=n.stageW||t.paneW||390,o=n.walkerW||88,l=a-i;if(l<-.5||l>1.35)return{inView:!1,hitInteractive:!1,maxOverlap:0,bodyH:o*.86,nearestSide:1};const c=l*r,p=c+o*.1-8-s,h=c+o*.9+8+s,f=Math.max(42,o*.86),y=e.scrollTop||0,w=t.paneH-f-14-s+y,b=t.paneH+6+y;let g=!1,x=0;const M=t.boxes;for(let I=0;I<M.length;I++){const D=M[I];if(D.x1<=p||D.x0>=h||D.y1<=w||D.y0>=b)continue;const v=Math.min(D.y1,b)-Math.max(D.y0,w);v>x&&(x=v),D.interactive&&(g=!0)}const L=c+o*.5<r*.5?-1:1;return{inView:!0,hitInteractive:g,maxOverlap:x,bodyH:f,nearestSide:L}}function St({allowReenter:e=!0,immediateReenter:t=!1}={}){if(!n.mounted||!n.walker||!n.dodgeEl)return;const a=d.activeTab;if(a!=="history"&&a!=="settings"){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.manualEdgeLock=!1,n.dodgeMode!=="none"&&fe("none");return}const i=Te.indexOf(a),s=ft(a);if(!s||n.isOffscreen&&n.dodgeMode==="none"||n.isPeeking||n.manualEdgeLock&&n.dodgeMode==="edge")return;const r=Yt(s);if(!r||r.boxes.length===0){e&&!n.isUserScrolling&&n.dodgeMode!=="none"&&fe("none");return}const o=jt(s,r,n.x,i);if(!o.inView){n.dodgeMode!=="none"&&fe("none");return}if(o.hitInteractive||o.maxOverlap>0){if(clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.walking&&!n.isTravel&&(we(),n.walking=!1,n.dir=0,ne()),n.dodgeMode==="edge"){fe("edge",n.dodgeSide);return}if(o.hitInteractive||o.maxOverlap>=o.bodyH*.55){fe("edge",o.nearestSide);return}if(n.dodgeMode==="crouch"){fe("crouch",n.dodgeSide);return}const l=Math.random()<.28;fe(l?"crouch":"edge",o.nearestSide);return}if(e&&!n.isUserScrolling&&n.dodgeMode!=="none"){if(t||te()){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,fe("none",o.nearestSide);return}if(!n.dodgeReenterTimer){const l=Math.round(V(320,520));n.dodgeReenterTimer=setTimeout(()=>{n.dodgeReenterTimer=null,!(!n.mounted||n.isUserScrolling||n.manualEdgeLock)&&St({allowReenter:!0,immediateReenter:!0})},l)}}}function Pe({fromScroll:e=!1}={}){n.mounted&&(e&&(n.manualEdgeLock=!1,n.isUserScrolling=!0,clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,clearTimeout(n.scrollIdleTimer),n.scrollIdleTimer=setTimeout(()=>{n.scrollIdleTimer=null,n.isUserScrolling=!1,Pe({fromScroll:!1})},300)),!n.scrollCheckRafId&&(n.scrollCheckRafId=requestAnimationFrame(()=>{n.scrollCheckRafId=null,St({allowReenter:!n.isUserScrolling})})))}function cn(e=null){if(n.mounted){if(e){const t=ft(e);t&&n.obstacleCache.delete(t)}else n.obstacleCache=new WeakMap;(!e||e===d.activeTab)&&Pe({fromScroll:!1})}}function Ya(){for(const e of n.scrollCleanupFns)try{e()}catch{}n.scrollCleanupFns=[];for(const e of["history","settings"]){const t=ft(e);if(!t)continue;const a=()=>{d.activeTab===e&&Pe({fromScroll:!0})};t.addEventListener("scroll",a,{passive:!0}),n.scrollCleanupFns.push(()=>t.removeEventListener("scroll",a))}}function Nt(){var t;if(!n.mounted)return;const e=((t=m.shellEl)==null?void 0:t.clientWidth)||u.stageW||390;if(e>0&&(n.stageW=e),u.chamberW>0&&u.chamberH>0&&n.layerEl){const a=Math.min(u.chamberW*.225,u.chamberH*.192);a>24&&(n.layerEl.style.setProperty("--oneto-world-size",`${a.toFixed(2)}px`),n.walkerW=a)}else if(n.walker){const a=n.walker.clientWidth;a>0&&(n.walkerW=a)}if(!n.walking&&!n.startTimer&&!n.isPeeking){const a=it(n.targetTab);n.x=a,n.targetX=a}else n.targetX=it(n.targetTab);n.obstacleCache=new WeakMap,ne(),Pe({fromScroll:!1})}function ja(){we(),De(),n.scrollCheckRafId&&(cancelAnimationFrame(n.scrollCheckRafId),n.scrollCheckRafId=null),clearTimeout(n.scrollIdleTimer),clearTimeout(n.dodgeReenterTimer),clearTimeout(n.dodgeMoveTimer),n.scrollIdleTimer=null,n.dodgeReenterTimer=null,n.dodgeMoveTimer=null;for(const e of n.scrollCleanupFns)try{e()}catch{}n.scrollCleanupFns=[],n.obstacleCache=new WeakMap,n.dodgeMode="none",n.dodgeSide=1,n.manualEdgeLock=!1,n.isUserScrolling=!1,n.chronoButtonActive=!1,n.pendingAction=null,clearTimeout(n.happyTimer),clearTimeout(n.lookTimer),clearTimeout(n.blinkTimer),clearTimeout(n.blinkOffTimer),clearTimeout(n.spontaneousTimer),clearTimeout(n.gazeResetTimer),n.happyTimer=null,n.lookTimer=null,n.blinkTimer=null,n.blinkOffTimer=null,n.spontaneousTimer=null,n.gazeResetTimer=null,n.mounted=!1,n.layerEl=null,n.walker=null,n.dodgeEl=null,n.leanEl=null,n.spriteBtn=null,n.headPivot=null,n.pupils=[],n.earLeft=null,n.earRight=null,n.walking=!1,n.isTravel=!1,n.dir=0,n.lastTs=0,n.isOffscreen=!1,n.visibleWalkActive=!1,n.visibleWalkDir=0}function Ka(){if(!n.mounted||!n.walker)return;if(n.isPeeking){ae("both"),$("happy"),Hn({boosted:!0});return}if(n.dodgeMode==="edge"){const s=n.walker,r=n.dodgeSide>0?-1:1;n.manualEdgeLock=!0,n.lastTapKind="edge-swap",s.classList.add("is-happy"),ae("both"),st(!0),$("tap"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),1100),fe("edge",r,{durationMs:1480});return}if(d.activeTab==="history"||d.activeTab==="settings"){const s=Te.indexOf(d.activeTab),r=ft(d.activeTab),o=r?Yt(r):null,l=o?jt(r,o,n.x,s,24):null;if(n.dodgeMode==="crouch"||!!(l&&(l.hitInteractive||l.maxOverlap>0))){const p=n.walker;n.walking&&!n.isTravel&&(we(),n.walking=!1,n.dir=0,ne());const h=l?l.nearestSide:n.dodgeSide||1;n.manualEdgeLock=!0,n.lastTapKind="tap-to-edge",p.classList.add("is-happy"),ae("both"),$("tap"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>p.classList.remove("is-happy"),1050),fe("edge",h,{durationMs:1180});return}}if(n.walking){const s=n.walker;s.classList.add("is-happy"),n.lastTapKind="walk-hop",qt(),ae("both"),$("happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),950);return}const t=["ears","hop","shy-tilt","look-around"];let a=t[Math.floor(Math.random()*t.length)];if(a===n.lastTapKind&&(a=t[(t.indexOf(a)+1)%t.length]),n.lastTapKind=a,a==="ears"){const s=(Math.random()<.5?-1:1)*V(1.8,3.2);ae("both"),Z({gazeX:V(-.9,.9),gazeY:-.9,headRot:s,holdMs:950}),$("tap")}else if(a==="hop"){const s=n.walker;s.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),1050),qt(),ae("both"),Z({gazeX:0,gazeY:-.7,headRot:V(-2.4,2.4),holdMs:1e3}),$("happy")}else if(a==="shy-tilt"){const s=Math.random()<.5?-1:1;st(!0),ae(s<0?"left":"right"),Z({gazeX:s*1.1,gazeY:-.4,headRot:s*4,holdMs:1200}),$("tap")}else{const s=Math.random()<.5?-1:1;ae(s<0?"left":"right"),Z({gazeX:s*2.1,gazeY:-.2,headRot:s*2.2,holdMs:0}),clearTimeout(n.lookTimer),n.lookTimer=setTimeout(()=>{n.lookTimer=null,!(!n.mounted||n.walking)&&Z({gazeX:-s*1.8,gazeY:-.3,headRot:-s*1.8,holdMs:650})},360),$("tap")}!n.walking&&!n.startTimer&&!n.isTravel&&!m.isGliding&&n.dodgeMode==="none"&&Math.random()<.24&&(clearTimeout(n.tapStrollTimer),n.tapStrollTimer=setTimeout(()=>{n.tapStrollTimer=null,!(!n.mounted||n.walking||n.isTravel||n.isPeeking||n.dodgeMode!=="none")&&Vn()},Math.round(V(240,440)))),Oe()}function Za(e=0){var i;const t=document.getElementById("oneto-world-layer"),a=document.getElementById("oneto-walker");if(!(!t||!a)){if(n.mounted=!0,n.layerEl=t,n.walker=a,n.dodgeEl=document.getElementById("oneto-dodge"),n.leanEl=document.getElementById("oneto-lean"),n.spriteBtn=document.getElementById("oneto-sprite-btn"),n.headPivot=a.querySelector(".oneto-head-pivot")||null,n.pupils=Array.from(a.querySelectorAll(".oneto-pupils")),n.earLeft=a.querySelector(".oneto-ear-left")||null,n.earRight=a.querySelector(".oneto-ear-right")||null,n.targetTab=e,n.spotRatioByTab=[V(.28,.88),V(.18,.88),V(.18,.88)],n.walking=!1,n.isTravel=!1,n.isOffscreen=!1,n.isPeeking=!1,n.peekX=null,n.peekDone=!1,n.visibleWalkActive=!1,n.visibleWalkDir=0,n.dodgeMode="none",n.dodgeSide=1,n.manualEdgeLock=!1,n.isUserScrolling=!1,n.chronoButtonActive=!1,n.pendingAction=null,n.obstacleCache=new WeakMap,(i=n.spriteBtn)==null||i.addEventListener("click",Ka),Ya(),typeof ResizeObserver=="function"&&m.shellEl){const s=new ResizeObserver(Nt);s.observe(m.shellEl),m.cleanupListeners.push(()=>s.disconnect())}requestAnimationFrame(()=>{if(!n.mounted)return;Nt();const s=it(e);n.x=s,n.targetX=s,ne(),ai(),Pe({fromScroll:!1})})}}function Qa(){if(!n.mounted||!n.walker)return;n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.x=n.peekX,n.walking=!1,n.isPeeking=!0,n.peekDone=!0,n.lastTs=0,ne();const e=n.dir||1,t=n.walker;t.classList.remove("lean-left","lean-right","is-traveling","is-walking"),t.classList.add("is-peeking",e>0?"lean-right":"lean-left"),Z({gazeX:e*2.4,gazeY:-.55,headRot:e*6.4,holdMs:0}),ae(e>0?"right":"left"),clearTimeout(n.peekBlinkTimer),n.peekBlinkTimer=setTimeout(()=>{n.peekBlinkTimer=null,n.isPeeking&&st(Math.random()<.35)},Math.round(V(260,480))),clearTimeout(n.peekTimer),n.peekTimer=setTimeout(()=>{n.peekTimer=null,n.isPeeking&&Hn()},Math.round(V(780,1420)))}function Hn({boosted:e=!1}={}){var a;if(!n.mounted||!n.isPeeking)return;clearTimeout(n.peekTimer),clearTimeout(n.peekBlinkTimer),n.peekTimer=null,n.peekBlinkTimer=null,n.isPeeking=!1,(a=n.walker)==null||a.classList.remove("is-peeking","lean-left","lean-right");const t=e?1.24:1.12;n.visibleSpeed=Math.min(.32,n.visibleSpeed*t),Ue(n.visibleSpeed),n.walker&&Math.round(m.tabPos)===n.targetTab&&n.walker.classList.add("is-happy"),n.walking=!0,n.lastTs=performance.now(),ne(),xe()}function bt(e){if(!n.walking||!n.mounted)return;if(!n.lastTs){n.lastTs=e;return}const t=Math.min(15,Math.max(0,(e-n.lastTs)/1e3));if(n.lastTs=e,t<=0)return;const a=n.targetX-n.x,i=Math.abs(a);if(i<.002){un();return}const r=(n.isTravel&&n.isOffscreen?n.offscreenSpeed:n.visibleSpeed)*t,o=Math.sign(a);if(n.peekX!==null&&!n.peekDone&&Math.round(m.tabPos)===n.targetTab){const l=(n.peekX-n.x)*o;if(l>=-.02&&r>=Math.max(0,l)){Qa();return}}r>=i?un():n.x+=o*r}function ne(){if(!n.mounted||!n.walker)return;const e=n.x-m.tabPos,t=n.walkerW/Math.max(1,n.stageW),a=e>-(t+.04)&&e<1.04;if(a!==!n.isOffscreen&&(n.isOffscreen=!a,n.walker.classList.toggle("is-offscreen",!a)),a){const s=e*n.stageW;n.walker.style.transform=`translate3d(${s.toFixed(1)}px, 0, 0)`}const i=n.walking&&a;if(i!==n.visibleWalkActive||i&&n.visibleWalkDir!==n.dir)if(n.visibleWalkActive=i,n.visibleWalkDir=i?n.dir:0,n.walker.classList.toggle("is-walking",i),i){const s=n.dir<0?"lean-left":"lean-right";n.walker.classList.remove("lean-left","lean-right","is-peeking"),n.walker.classList.add(s),n.walker.classList.toggle("is-traveling",n.isTravel),Z({gazeX:n.dir<0?-1.9:1.9,gazeY:n.isTravel?-.35:.2,headRot:n.dir<0?-2:2,holdMs:0});const r=n.peekX!==null&&!n.peekDone;n.isTravel&&!r&&Math.round(m.tabPos)===n.targetTab&&n.walker.classList.add("is-happy")}else n.isPeeking||n.walker.classList.remove("lean-left","lean-right","is-traveling"),!a&&n.walking&&n.walker.classList.remove("is-happy")}function xe(){if(!n.mounted||!n.walking)return;const e=n.walkerW/Math.max(1,n.stageW),t=n.x-m.tabPos;if(t>-(e+.04)&&t<1.04){if(clearTimeout(n.wakeTimer),n.wakeTimer=null,n.walkRafId)return;const i=s=>{n.walkRafId=null,!(!n.mounted||!n.walking)&&(bt(s),ne(),n.walking&&xe())};n.walkRafId=requestAnimationFrame(i)}else{if(n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.wakeTimer)return;const i=n.isTravel?n.offscreenSpeed:n.visibleSpeed;let s=Math.abs(n.targetX-n.x);if(n.dir>0){const o=m.tabPos-e-.03;n.x<o&&(s=Math.min(s,o-n.x))}else if(n.dir<0){const o=m.tabPos+1.03;n.x>o&&(s=Math.min(s,n.x-o))}const r=Math.max(24,Math.min(12e3,Math.round(s/Math.max(.05,i)*1e3)));n.wakeTimer=setTimeout(()=>{n.wakeTimer=null,!(!n.mounted||!n.walking)&&(bt(performance.now()),ne(),n.walking&&xe())},r)}}function Ja(){!n.leanEl||te()||Le(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -7px, 0) scaleY(1.045)",offset:.26},{transform:"translate3d(0, 0, 0) scaleY(0.955)",offset:.5},{transform:"translate3d(0, -3.5px, 0) scaleY(1.025)",offset:.74},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function qt(){!n.leanEl||te()||Le(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -5.5px, 0) scaleY(1.04)",offset:.38},{transform:"translate3d(0, 0, 0) scaleY(0.965)",offset:.72},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Ct(e=-1){if(!n.mounted||!n.walker)return;const t=n.walker;t.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>t.classList.remove("is-happy"),850),ae("both"),Z({gazeX:e*2.1,gazeY:1.4,headRot:e*4.6,holdMs:420}),n.leanEl&&!te()&&Le(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"},{transform:`translate3d(${e*1.5}px, -4px, 0) scaleY(1.03) rotate(${e*2}deg)`,offset:.24},{transform:`translate3d(${e*4.5}px, 4px, 0) scaleY(0.91) rotate(${e*6.5}deg)`,offset:.56},{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function dn(e,t=.51){const a=!!e;if(n.chronoButtonX=t,n.chronoButtonActive===a||(n.chronoButtonActive=a,!a||!n.mounted||d.activeTab!=="today"||n.walking||n.isTravel||n.isPeeking||n.pendingAction))return;const{minX:i,maxX:s}=ut(0);if(n.x<i-.01){const r=Math.min(s,i+V(.01,Math.max(.02,s-i)));if(n.spotRatioByTab[0]=(r-i)/Math.max(.01,s-i),te()){n.x=r,n.targetX=r,ne();return}we(),n.targetTab=0,n.targetX=r,n.dir=1,n.isTravel=!1,n.visibleSpeed=.34,Ue(.34),n.walking=!0,n.lastTs=performance.now(),ne(),xe()}}function ei(e){const t=()=>{typeof e=="function"&&e()};if(n.pendingAction){const f=n.pendingAction;n.pendingAction=null,we(),n.walking=!1,n.dir=0,ne(),Ct(-1),typeof f.onPress=="function"&&f.onPress();return}const a=n.mounted&&!n.isOffscreen&&d.activeTab==="today"&&Math.floor(Math.max(0,Math.min(2.99,n.x)))===0;if(!a||te()){a&&Ct(-1),t();return}const i=n.chronoButtonX||.51,{minX:s,maxX:r,wf:o}=ut(0),l=Math.max(.42,Math.min(r,i-o*.14)),c=Math.max(s,Math.min(r,i+.18)),p=Math.abs(l-n.x),h=()=>{const f=n.x>=i-o*.35?-1:1;Ct(f),t(),Math.abs(c-n.x)>.04&&(clearTimeout(n.tapStrollTimer),n.tapStrollTimer=setTimeout(()=>{n.tapStrollTimer=null,!(!n.mounted||n.walking||n.pendingAction||d.activeTab!=="today")&&(n.targetTab=0,n.targetX=c,n.dir=c>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=.28,Ue(.28),n.walking=!0,n.lastTs=performance.now(),ne(),xe())},340))};if(p<.04){h();return}we(),De(),n.pendingAction={type:"chrono-press",onPress:h},n.targetTab=0,n.targetX=l,n.dir=l>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=.68,Ue(.68),n.walking=!0,n.lastTs=performance.now(),ne(),xe()}function ti(){if(!n.mounted||!n.walker)return;const e=n.walker;e.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>{e.classList.remove("is-happy")},Math.round(V(1450,2100)));const t=["double-hop","soft-hop","warm-greet"];let a=t[Math.floor(Math.random()*t.length)];if(a===n.lastArrivalKind&&(a=t[(t.indexOf(a)+1)%t.length]),n.lastArrivalKind=a,!te()){const i=(Math.random()<.5?-1:1)*V(1.8,3.2);a==="double-hop"?(Ja(),ae("both"),Z({gazeX:0,gazeY:-.75,headRot:i,holdMs:1550})):a==="soft-hop"?(qt(),ae(Math.random()<.5?"left":"right"),Z({gazeX:V(-.8,.8),gazeY:-.85,headRot:i*1.15,holdMs:1450})):(ae("both"),st(!0),Z({gazeX:0,gazeY:-.6,headRot:i,holdMs:1650}))}a!=="warm-greet"&&Et("happy")}function un(){const e=n.isTravel,t=!n.isOffscreen,a=n.pendingAction;if(n.pendingAction=null,we(),De(),n.x=n.targetX,n.walking=!1,n.isTravel=!1,n.dir=0,n.lastTs=0,ne(),a&&typeof a.onPress=="function"){a.onPress(),Oe();return}St({allowReenter:!0}),e&&t&&n.dodgeMode==="none"?ti():n.walker&&n.dodgeMode==="none"&&(n.walker.classList.remove("is-happy"),Z({gazeX:0,gazeY:0,headRot:0,holdMs:0})),Oe()}function ni(e){var q;if(!n.mounted)return;const t=Math.max(0,Math.min(2,e)),a=n.targetTab;if(n.pendingAction){const L=n.pendingAction;n.pendingAction=null,typeof L.onPress=="function"&&L.onPress()}clearTimeout(n.dodgeReenterTimer),clearTimeout(n.scrollIdleTimer),clearTimeout(n.dodgeMoveTimer),n.dodgeReenterTimer=null,n.scrollIdleTimer=null,n.dodgeMoveTimer=null,n.manualEdgeLock=!1,n.isUserScrolling=!1,(q=n.walker)==null||q.classList.remove("is-dodge-moving"),n.dodgeMode!=="none"&&fe("none",1,{durationMs:650});const i=performance.now();n.walking&&bt(i);const s=Math.floor(Math.max(0,Math.min(2.99,n.x)));(t!==a||s!==t)&&(n.spotRatioByTab[t]=Un(n.spotRatioByTab[t],.26));const o=it(t);n.targetTab=t;const l=Math.abs(o-n.x);if(l<.015){De(),n.x=o,n.targetX=o,ne(),Pe({fromScroll:!1});return}if(te()){we(),De(),n.walking=!1,n.isTravel=!1,n.x=o,n.targetX=o,ne(),Pe({fromScroll:!1});return}const c=n.walking&&n.isTravel||n.isPeeking,p=s===t;De(),n.targetX=o,n.dir=o>=n.x?1:-1,n.isTravel=c||!p||l>.45;const h=["eager","eager","casual","casual","dreamy"];let f=h[Math.floor(Math.random()*h.length)];f===n.lastMood&&(f=f==="eager"?"casual":f==="dreamy"?"eager":"dreamy"),n.lastMood=f;let y,w;f==="eager"?(y=Math.round(V(120,440)),w=V(.255,.295)):f==="casual"?(y=Math.round(V(1150,2650)),w=V(.215,.25)):(y=Math.round(V(3e3,4800)),w=V(.185,.222)),n.visibleSpeed=w,Ue(w);const{wf:b}=ut(t);let g=0;n.dir>0?g=Math.max(0,t-b-n.x):g=Math.max(0,n.x-(t+1));const x=V(1.02,1.28),M=g>1.3?g/V(4.1,5.1):0;if(n.offscreenSpeed=Math.max(Pn*.9,Math.min(.39,Math.max(w*x,M))),!p){const L=n.lastTripPeeked?.26:.46;if(Math.random()<L){const I=n.dir>0?t-b*V(.48,.6):t+1-b*V(.38,.5),D=(I-n.x)*n.dir>.08,v=(o-I)*n.dir>b*.42;D&&v?(n.peekX=I,n.peekDone=!1,n.lastTripPeeked=!0):n.lastTripPeeked=!1}else n.lastTripPeeked=!1}if(clearTimeout(n.wakeTimer),n.wakeTimer=null,c){n.walking=!0,n.lastTs=i,ne(),xe();return}we(),n.walking=!1,ne(),n.startTimer=setTimeout(()=>{n.startTimer=null,n.mounted&&(n.walking=!0,n.lastTs=performance.now(),ne(),xe())},y)}function Z({gazeX:e=0,gazeY:t=0,headRot:a=0,headTy:i=0,holdMs:s=0}={}){if(!(!n.mounted||te())){n.headPivot&&(n.headPivot.style.transform=`rotate(${a.toFixed(2)}deg) translateY(${i.toFixed(2)}px)`);for(const r of n.pupils)r.style.transform=`translate(${e.toFixed(2)}px, ${t.toFixed(2)}px)`;clearTimeout(n.gazeResetTimer),s>0&&(n.gazeResetTimer=setTimeout(()=>{if(!(!n.mounted||n.walking||n.isPeeking||n.dodgeMode!=="none")){n.headPivot&&(n.headPivot.style.transform="rotate(0deg) translateY(0px)");for(const r of n.pupils)r.style.transform="translate(0px, 0px)"}},s))}}function st(e=!1){const t=n.walker;!t||n.isOffscreen||te()||(t.classList.add("is-blinking"),clearTimeout(n.blinkOffTimer),n.blinkOffTimer=setTimeout(()=>{t.classList.remove("is-blinking"),e&&(n.blinkOffTimer=setTimeout(()=>{t.classList.add("is-blinking"),n.blinkOffTimer=setTimeout(()=>{t.classList.remove("is-blinking")},95)},140))},105))}function ae(e="both"){if(!n.mounted||n.isOffscreen||te())return;const t={duration:460,easing:"cubic-bezier(0.4, 0, 0.2, 1)"};(e==="left"||e==="both")&&n.earLeft&&Le(n.earLeft,[{transform:"rotate(0deg)"},{transform:"rotate(-8.5deg)",offset:.36},{transform:"rotate(2.2deg)",offset:.72},{transform:"rotate(0deg)"}],t),(e==="right"||e==="both")&&n.earRight&&Le(n.earRight,[{transform:"rotate(0deg)"},{transform:"rotate(8.5deg)",offset:.36},{transform:"rotate(-2.2deg)",offset:.72},{transform:"rotate(0deg)"}],t)}function ai(){te()||(Gn(),Oe())}function Gn(){if(clearTimeout(n.blinkTimer),!n.mounted||te())return;const e=V(2400,7200);n.blinkTimer=setTimeout(()=>{n.mounted&&(!n.isOffscreen&&!n.isPeeking&&st(Math.random()<.17),Gn())},e)}function Oe(){if(clearTimeout(n.spontaneousTimer),!n.mounted||te())return;const e=Math.random()<.32?V(2500,4200):V(4800,9200);n.spontaneousTimer=setTimeout(()=>{if(!n.mounted)return;if(n.walking||n.isPeeking||n.startTimer||n.isOffscreen||m.isGliding||n.dodgeMode!=="none"){Oe();return}const t=n.walker;if(!t)return;const i=d.activeTab==="today"&&Math.floor(n.x)===0?["still","still","ear-l","ear-r","ears-both","glance-sem","glance-up","look-around","head-tilt","posture","stroll","stroll"]:["still","still","still","ear-l","ear-r","glance-up","look-around","head-tilt","posture","stroll"];let s=i[Math.floor(Math.random()*i.length)];if(s===n.lastSpontaneousKind&&s!=="still"&&(s="still"),n.lastSpontaneousKind=s,s==="ear-l")ae("left");else if(s==="ear-r")ae("right");else if(s==="ears-both")ae("both");else if(s==="glance-sem")Z({gazeX:-1.9,gazeY:-.5,headRot:-1.9,holdMs:Math.round(V(1400,2200))});else if(s==="glance-up"){const r=V(-1.4,1.4);Z({gazeX:r,gazeY:-1.35,headRot:r*.9,holdMs:Math.round(V(1500,2300))})}else if(s==="look-around"){const r=Math.random()<.5?-1:1;Z({gazeX:r*2,gazeY:-.2,headRot:r*1.9,holdMs:0}),clearTimeout(n.lookTimer),n.lookTimer=setTimeout(()=>{n.lookTimer=null,!(!n.mounted||n.walking||n.isPeeking||n.dodgeMode!=="none")&&Z({gazeX:-r*1.8,gazeY:-.3,headRot:-r*1.6,holdMs:950})},Math.round(V(520,820)))}else if(s==="head-tilt"){const r=Math.random()<.5?-1:1;Z({gazeX:r*.8,gazeY:.2,headRot:r*V(2.4,3.8),holdMs:Math.round(V(1800,2600))})}else s==="posture"?(t.classList.add("posture-shift"),setTimeout(()=>t.classList.remove("posture-shift"),Math.round(V(1800,2600)))):s==="stroll"&&Vn();Oe()},e)}function Vn(){if(!n.mounted||n.isTravel||n.isPeeking||n.dodgeMode!=="none")return;const e=Math.max(0,Te.indexOf(d.activeTab));if(Math.floor(Math.max(0,Math.min(2.99,n.x)))!==e)return;const{minX:a,maxX:i}=ut(e),s=ft(d.activeTab),r=s?Yt(s):null;let o=null;for(let c=0;c<5;c++){const p=Un(n.spotRatioByTab[e]??.5,.24),h=a+p*(i-a);if(!r||r.boxes.length===0){o=p;break}const f=jt(s,r,h,e);if(!f.hitInteractive&&f.maxOverlap===0){o=p;break}}if(o===null)return;n.spotRatioByTab[e]=o;const l=it(e);if(!(Math.abs(l-n.x)<.025)){if(te()){n.x=l,n.targetX=l,ne(),St({allowReenter:!0});return}we(),De(),n.targetTab=e,n.targetX=l,n.dir=l>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=V(nn*.82,nn*1.18),Ue(n.visibleSpeed),n.walking=!0,n.lastTs=performance.now(),ne(),xe()}}const K={mountHabitat:null,updateHabitat:null,teardownHabitat:null,flushHabitatNote:null,renderHistory:null,syncHistorySelectedDay:null,renderSettings:null};function ii(e){Object.assign(K,e)}function _e(e){var a;const t=!!e;m.isGliding!==t&&(m.isGliding=t,(a=m.shellEl)==null||a.classList.toggle("is-gliding",t))}function Ke(){m.tabRafId&&(cancelAnimationFrame(m.tabRafId),m.tabRafId=null),m.tabLastTs=0}function Ze(){m.scrubRafId&&(cancelAnimationFrame(m.scrubRafId),m.scrubRafId=null)}function $t(){m.scrubRafId||(m.scrubRafId=requestAnimationFrame(()=>{m.scrubRafId=null,Be()}))}function Kt(){m.idleWarmId!==null&&(m.idleWarmIsRic&&typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(m.idleWarmId):clearTimeout(m.idleWarmId),m.idleWarmId=null,m.idleWarmIsRic=!1)}function ot(){if(!m.mounted||m.scrubActive||!m.dirty.history&&!m.dirty.settings)return;Kt();const e=()=>{if(m.idleWarmId=null,m.idleWarmIsRic=!1,!(!m.mounted||m.scrubActive||m.tabRafId)){if(m.dirty.history){pe("history"),m.dirty.settings&&ot();return}m.dirty.settings&&pe("settings")}};typeof window.requestIdleCallback=="function"?(m.idleWarmIsRic=!0,m.idleWarmId=window.requestIdleCallback(e,{timeout:1100})):(m.idleWarmIsRic=!1,m.idleWarmId=setTimeout(e,220))}function Yn(){var e;Ke(),Ze(),Kt(),_e(!1),ja(),(e=K.teardownHabitat)==null||e.call(K);for(const t of m.cleanupListeners)try{t()}catch{}m.cleanupListeners=[],m.mounted=!1,m.shellEl=null,m.trackEl=null,m.wallSeamsEl=null,m.floorTrackEl=null,m.tilesEl=null,m.activeBarEl=null,m.tileBtns=[],m.panes={today:null,history:null,settings:null},m.paneList=[],m.dirty={history:!0,settings:!0},m.tileW=120,m.lastActiveBtnIdx=-1,m.isGliding=!1,m.scrubActive=!1,m.suppressTileClick=!1}function Be(){if(!m.mounted)return;const e=m.tabPos;if(m.trackEl&&(m.trackEl.style.transform=`translate3d(${(-e*33.333333).toFixed(4)}%, 0, 0)`),m.wallSeamsEl){const i=(e*3%1+1)%1;m.wallSeamsEl.style.transform=`translate3d(${(-i*24).toFixed(3)}%, 0, 0)`}m.floorTrackEl&&(m.floorTrackEl.style.transform=`rotateX(60deg) translate3d(${(-e*20).toFixed(4)}%, 0, 0)`),m.activeBarEl&&(m.activeBarEl.style.transform=`translate3d(${(e*100).toFixed(2)}%, 0, 0)`);const t=m.paneList;for(let i=0;i<t.length;i++){const s=t[i];if(!s)continue;const r=Math.abs(i-e)<.999?"visible":"hidden";s.style.visibility!==r&&(s.style.visibility=r)}n.mounted&&(n.walking&&bt(performance.now()),ne(),n.walking&&!n.isOffscreen&&!n.walkRafId&&xe());const a=Math.max(0,Math.min(2,Math.round(e)));if(a!==m.lastActiveBtnIdx){m.lastActiveBtnIdx=a;for(let i=0;i<m.tileBtns.length;i++)m.tileBtns[i].classList.toggle("active",i===a)}}function pe(e){var t,a,i,s,r;if(m.mounted)if(e==="today"){const o=m.panes.today;if(!o)return;u.mounted?(a=K.updateHabitat)==null||a.call(K,{}):(t=K.mountHabitat)==null||t.call(K,o)}else e==="history"?m.dirty.history&&m.panes.history?(m.dirty.history=!1,(i=K.renderHistory)==null||i.call(K,m.panes.history),cn("history")):m.panes.history&&((s=K.syncHistorySelectedDay)==null||s.call(K,m.panes.history)):e==="settings"&&m.dirty.settings&&m.panes.settings&&(m.dirty.settings=!1,(r=K.renderSettings)==null||r.call(K,m.panes.settings),cn("settings"))}function Rt(){Kt(),pe("today"),pe("history"),pe("settings")}function Dt(e){return e<0?e*.22:e>2?2+(e-2)*.22:e}function $e(e,{immediate:t=!1,initialVelocity:a=null}={}){var c,p,h;const i=typeof e=="number"?Math.max(0,Math.min(2,e)):Math.max(0,Te.indexOf(e)),s=Te[i],r=d.activeTab;at(),pe(s),Math.abs(i-m.tabPos)>1.05&&pe("history"),r==="today"&&s!=="today"&&((c=K.flushHabitatNote)==null||c.call(K,{playAudio:!1}),(p=u.splitflap)==null||p.blur()),d.activeTab=s,document.body.classList.toggle("mode-habitat",s==="today"),s==="today"&&u.mounted&&((h=K.updateHabitat)==null||h.call(K,{})),ni(i),m.tabTarget=i;const o=a!==null?a:m.tabVel;if(t||te()||!m.tabRafId&&Math.abs(i-m.tabPos)<.002&&Math.abs(o)<.015){Ke(),Ze(),m.tabPos=i,m.tabVel=0,Be(),_e(!1);return}if(a!==null&&(m.tabVel=a),_e(!0),m.tabRafId)return;m.tabLastTs=0;const l=f=>{if(!m.mounted||m.scrubActive){m.tabRafId=null,m.tabLastTs=0;return}const y=m.tabLastTs?Math.min(.032,(f-m.tabLastTs)/1e3):.016;m.tabLastTs=f;const w=m.tabTarget-m.tabPos,b=w*340-m.tabVel*35;if(m.tabVel+=b*y,m.tabPos+=m.tabVel*y,Math.abs(w)<.002&&Math.abs(m.tabVel)<.015){m.tabPos=m.tabTarget,m.tabVel=0,m.tabRafId=null,m.tabLastTs=0,Be(),_e(!1);return}Be(),m.tabRafId=requestAnimationFrame(l)};m.tabRafId=requestAnimationFrame(l)}function si(){const e=m.tilesEl;if(!e)return;const t=()=>{const A=e.clientWidth;A>0&&(m.tileW=Math.max(60,A/3))};if(t(),typeof ResizeObserver=="function"){const A=new ResizeObserver(t);A.observe(e),m.cleanupListeners.push(()=>A.disconnect())}m.tileBtns.forEach((A,T)=>{A.addEventListener("click",()=>{if(m.suppressTileClick){m.suppressTileClick=!1;return}T===Te.indexOf(d.activeTab)&&Math.abs(m.tabPos-T)<.02||($("tick"),$e(T))})});let a=!1,i=!1,s=0,r=0,o=0,l=0,c=0,p=0,h=120,f=0;const y=A=>{if(A.touches.length!==1)return;const T=A.touches[0];a=!0,i=!1,s=T.clientX,r=T.clientY,o=T.clientX,l=performance.now(),c=0,p=m.tabPos,h=m.tileW,f=Math.max(0,Math.min(2,Math.round(m.tabPos)))},w=A=>{var F;if(!a||A.touches.length!==1)return;const T=A.touches[0],N=T.clientX-s,E=T.clientY-r;if(!i){if(Math.hypot(N,E)<6)return;if(Math.abs(E)>Math.abs(N)*1.4){a=!1;return}i=!0,m.scrubActive=!0,Ke(),Rt(),_e(!0),at(),(F=u.splitflap)!=null&&F.isFocused()&&u.splitflap.blur()}A.preventDefault();const W=performance.now(),Y=Math.max(1,W-l);c=(T.clientX-o)/Y,o=T.clientX,l=W,m.tabPos=Dt(p+N/h),$t();const S=Math.max(0,Math.min(2,Math.round(m.tabPos)));S!==f&&(f=S,$("tick"))},b=()=>{if(!a||(a=!1,!i))return;i=!1,m.scrubActive=!1,Ze(),Be(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const A=c*1e3/h,T=Math.max(-.55,Math.min(.55,A*.085)),N=Math.max(0,Math.min(2,Math.round(m.tabPos+T)));$e(N,{initialVelocity:Math.max(-10,Math.min(10,A))})};e.addEventListener("touchstart",y,{passive:!0}),e.addEventListener("touchmove",w,{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0});let g=!1,x=!1,M=0,q=0,L=0,I=0,D=0,v=120,k=0;const C=A=>{A.pointerType!=="mouse"||A.button!==0||(g=!0,x=!1,M=A.clientX,q=A.clientX,L=performance.now(),I=0,D=m.tabPos,v=m.tileW,k=Math.max(0,Math.min(2,Math.round(m.tabPos))))},O=A=>{if(!g)return;const T=A.clientX-M;if(!x&&Math.abs(T)<6)return;x||(x=!0,m.scrubActive=!0,Ke(),Rt(),_e(!0),at());const N=performance.now(),E=Math.max(1,N-L);I=(A.clientX-q)/E,q=A.clientX,L=N,m.tabPos=Dt(D+T/v),$t();const W=Math.max(0,Math.min(2,Math.round(m.tabPos)));W!==k&&(k=W,$("tick"))},_=()=>{if(!g||(g=!1,!x))return;x=!1,m.scrubActive=!1,Ze(),Be(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const A=I*1e3/v,T=Math.max(-.55,Math.min(.55,A*.085)),N=Math.max(0,Math.min(2,Math.round(m.tabPos+T)));$e(N,{initialVelocity:Math.max(-10,Math.min(10,A))})};e.addEventListener("pointerdown",C),window.addEventListener("pointermove",O),window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_);let U=0,G=!1,B=0,R=null;const H=A=>{A.preventDefault(),A.stopPropagation();const T=Math.abs(A.deltaX)>=Math.abs(A.deltaY)?A.deltaX:A.deltaY;if(Math.abs(T)<1)return;if(clearTimeout(R),R=setTimeout(()=>{U=0,G=!1,$e(d.activeTab)},140),G){if(performance.now()-B<240)return;G=!1}Rt(),_e(!0),U+=T;const N=38,E=Te.indexOf(d.activeTab),W=Math.max(-.42,Math.min(.42,U/N*.38));if(Ke(),m.tabPos=Dt(E+W),$t(),Math.abs(U)>=N){const Y=U>0?1:-1,S=Math.max(0,Math.min(2,E+Y));U=0,G=!0,B=performance.now(),Ze(),S!==E&&$("tick"),$e(S)}};e.addEventListener("wheel",H,{passive:!1}),m.cleanupListeners.push(()=>{clearTimeout(R),e.removeEventListener("touchstart",y),e.removeEventListener("touchmove",w),e.removeEventListener("touchend",b),e.removeEventListener("touchcancel",b),e.removeEventListener("pointerdown",C),e.removeEventListener("wheel",H),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",_),window.removeEventListener("pointercancel",_)})}function jn(){Yn();const e=se.rootEl;if(!e)return;e.classList.add("has-shell");const t=Math.max(0,Te.indexOf(d.activeTab));document.body.classList.toggle("mode-habitat",d.activeTab==="today");const a=Da(),i=a?`background-image:url(${a})`:"",s='<span class="sidewalk-slab"></span>'.repeat(15);e.innerHTML=`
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
                                    ${ka()}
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
                        <button class="nav-tile ${t===0?"active":""}" data-tab="today">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="7" y="2.5" width="10" height="19" rx="5"/>
                                <circle cx="12" cy="7.5" r="1.5" fill="currentColor"/>
                                <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                                <circle cx="12" cy="16.5" r="1.5" fill="currentColor"/>
                            </svg>
                            <span>Habitat</span>
                        </button>
                        <button class="nav-tile ${t===1?"active":""}" data-tab="history">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M3 3v18h18"/>
                                <path d="M7 14l4-4 3 3 5-6"/>
                            </svg>
                            <span>Storico</span>
                        </button>
                        <button class="nav-tile ${t===2?"active":""}" data-tab="settings">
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
    `,m.mounted=!0,m.shellEl=document.getElementById("app-stage-shell"),m.trackEl=document.getElementById("app-views-track"),m.wallSeamsEl=document.getElementById("wall-v-seams"),m.floorTrackEl=document.getElementById("sidewalk-floor-track"),m.tilesEl=document.getElementById("sidewalk-tiles"),m.activeBarEl=document.getElementById("sidewalk-active-bar"),m.tileBtns=Array.from(m.tilesEl.querySelectorAll(".nav-tile"));const r=document.getElementById("pane-today"),o=document.getElementById("pane-history"),l=document.getElementById("pane-settings");m.panes={today:r,history:o,settings:l},m.paneList=[r,o,l],m.dirty={history:!0,settings:!0},m.lastActiveBtnIdx=-1,m.isGliding=!1,m.tabPos=t,m.tabTarget=t,m.tabVel=0,si(),Za(t),pe("today"),d.activeTab!=="today"&&pe(d.activeTab),Be(),ot()}function ce(){var e;m.mounted&&(m.dirty.history=!0,m.dirty.settings=!0,u.mounted&&((e=K.updateHabitat)==null||e.call(K,{})),d.activeTab==="history"?pe("history"):d.activeTab==="settings"&&pe("settings"),ot())}const Wt=3,Ce=22,oi=new Set([".",",","!","?",":",";","-","'",'"',"(",")","/","+","&","%","·","…"]);function ri(e){if(!e||e==="	"||e==="\r")return" ";if(e==="’"||e==="‘"||e==="`")return"'";if(e==="“"||e==="”")return'"';if(e==="–"||e==="—")return"-";const t=e.toUpperCase();if(/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(t)||oi.has(t))return t;const a=t.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/^[A-Z0-9]$/.test(a)?a:" "}function fn(e,{rows:t=Wt,cols:a=Ce,caretOffset:i=-1,focused:s=!1}={}){const r=String(e??""),o=Array.from({length:t},()=>Array(a).fill(" "));if(!r.trim()){if(!s){const M="NOTA",q=Math.floor(t/2),L=Math.floor((a-M.length)/2);for(let I=0;I<M.length;I++)o[q][L+I]=M[I];return{grid:o,isPlaceholder:!0,overflow:!1,caret:null}}return{grid:o,isPlaceholder:!1,overflow:!1,caret:{row:0,col:0}}}let c=0,p=0,h=!1,f=null;const y=s&&i>=0,w=(M,q)=>{if(!y||f!==null)return;const L=Math.min(t-1,Math.max(0,M)),I=Math.min(a-1,Math.max(0,q));f={row:L,col:I}},b=r.length;let g=0,x=!1;for(;g<b;){const M=r[g];if(M===`
`){if(y&&i===g&&w(c,p),g++,x=!1,c++,p=0,c>=t){r.slice(g).trim().length>0&&(h=!0);break}continue}if(M===" "||M==="	"||M==="\r"){const v=g;for(;g<b&&(r[g]===" "||r[g]==="	"||r[g]==="\r");)y&&i===g&&w(c,Math.min(a-1,p+(p>0?1:0))),g++;p>0&&g>v&&(x=!0);continue}const q=g;for(;g<b&&r[g]!==" "&&r[g]!==`
`&&r[g]!=="	"&&r[g]!=="\r";)g++;const L=r.slice(q,g),I=x&&p>0,D=I?1:0;if(p>0&&L.length<=a&&p+D+L.length>a){if(c++,p=0,x=!1,c>=t){h=!0;break}}else if(I){if(p+1<a)p+=1;else if(c++,p=0,c>=t){h=!0;break}x=!1}for(let v=0;v<L.length;v++){const k=q+v;if(p>=a&&(c++,p=0,c>=t)){h=!0;break}y&&i===k&&w(c,p),o[c][p]=ri(L[v]),p++}if(y&&i===g&&(p<a?w(c,p):c+1<t?w(c+1,0):w(t-1,a-1)),h)break}if(y&&f===null)if(c<t)if(x&&p>=a-1&&c+1<t)f={row:c+1,col:0};else{const M=Math.min(a-1,p+(x&&p>0&&p<a-1?1:0));f={row:c,col:M}}else f={row:t-1,col:a-1};return h&&(o[t-1][a-1]="…"),{grid:o,isPlaceholder:!1,overflow:h,caret:f}}function Kn(e,t=" "){return{el:e,topGlyph:e.querySelector(".sf-top .sf-glyph"),botGlyph:e.querySelector(".sf-bot .sf-glyph"),ch:t,placeholder:!1,animTop:null,animBot:null,leafTop:null,leafTopGlyph:null,leafBot:null,leafBotGlyph:null}}function li(e){if(e.leafTop&&e.leafBot)return;const t=document.createElement("span");t.className="sf-leaf sf-leaf-top";const a=document.createElement("span");a.className="sf-glyph",t.appendChild(a);const i=document.createElement("span");i.className="sf-leaf sf-leaf-bot";const s=document.createElement("span");s.className="sf-glyph",i.appendChild(s),e.el.appendChild(t),e.el.appendChild(i),e.leafTop=t,e.leafTopGlyph=a,e.leafBot=i,e.leafBotGlyph=s}function rt(e){if(e.animTop){try{e.animTop.cancel()}catch{}e.animTop=null}if(e.animBot){try{e.animBot.cancel()}catch{}e.animBot=null}e.el.classList.remove("is-flipping")}function Qe(e,t,a=!1){rt(e),e.ch=t,e.placeholder=a,e.topGlyph.textContent=t,e.botGlyph.textContent=t,e.el.classList.toggle("is-empty",t===" "),e.el.classList.toggle("is-placeholder",a&&t!==" ")}function Zn(e,t,a,i,s,r=68){if(s()||a===" "||typeof e.el.animate!="function")return Qe(e,a,i),!1;rt(e),li(e),e.ch=a,e.placeholder=i,e.topGlyph.textContent=a,e.botGlyph.textContent=t,e.leafTopGlyph.textContent=t,e.leafBotGlyph.textContent=a,e.el.classList.remove("is-empty"),e.el.classList.toggle("is-placeholder",i),e.el.classList.add("is-flipping");const o=e.leafTop.animate([{transform:"perspective(220px) rotateX(0deg)",opacity:1},{transform:"perspective(220px) rotateX(-90deg)",opacity:.78}],{duration:r,easing:"cubic-bezier(0.55, 0.05, 0.85, 0.45)",fill:"forwards"}),l=e.leafBot.animate([{transform:"perspective(220px) rotateX(90deg)",opacity:.78},{transform:"perspective(220px) rotateX(0deg)",opacity:1}],{delay:r,duration:r,easing:"cubic-bezier(0.18, 0.72, 0.35, 1)",fill:"forwards"});return e.animTop=o,e.animBot=l,l.onfinish=()=>{e.animBot===l&&(e.botGlyph.textContent=a,rt(e))},!0}function ci(e,{prefersReducedMotion:t=()=>!1,onInput:a=()=>{},onFocusChange:i=()=>{},onBlurFlush:s=()=>{},onDayFlipSound:r=()=>{},onOpenOverflow:o=()=>{}}={}){if(!e)return null;const l=Wt*Ce,c=Array.from({length:l},(T,N)=>{const E=Math.floor(N/Ce),W=N%Ce;return`<span class="sf-cell is-empty" data-r="${E}" data-c="${W}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`}).join("");e.innerHTML=`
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
    `;const p=e.querySelector("#splitflap-housing"),h=e.querySelector("#splitflap-textarea"),f=e.querySelector("#sf-done-btn"),y=e.querySelector("#sf-overflow-btn"),b=Array.from(e.querySelectorAll(".sf-cell")).map(T=>Kn(T," "));let g=!1,x="",M=-1,q=null,L=null,I=[];const D=()=>{clearTimeout(q),q=null,L&&(cancelAnimationFrame(L),L=null),I=[]},v=(T,N,E,W)=>{Zn(T,N,E,W,t,68)},k=T=>{const N=T?T.row*Ce+T.col:-1;M!==N&&(M>=0&&b[M]&&b[M].el.classList.remove("is-caret"),M=N,M>=0&&b[M]&&b[M].el.classList.add("is-caret"))},C=(T,{mode:N="instant"}={})=>{const E=g?h.selectionStart??T.length:-1,W=fn(T,{caretOffset:E,focused:g});y==null||y.classList.toggle("hidden",!W.overflow),k(W.caret);const Y=[];for(let S=0;S<Wt;S++)for(let F=0;F<Ce;F++){const X=S*Ce+F,j=b[X],Q=W.grid[S][F];(j.ch!==Q||j.placeholder!==W.isPlaceholder)&&Y.push({cell:j,prevCh:j.ch,nextCh:Q,r:S,c:F})}if(Y.length===0)return!1;if(N==="instant"||t()){for(const S of Y)Qe(S.cell,S.nextCh,W.isPlaceholder);return N==="day"&&t()&&typeof p.animate=="function"&&p.animate([{opacity:.72},{opacity:1}],{duration:140,easing:"ease-out"}),!0}if(N==="type"){for(const S of Y)S.nextCh===" "?Qe(S.cell," ",W.isPlaceholder):v(S.cell,S.prevCh,S.nextCh,W.isPlaceholder);return!0}if(N==="day"){const S=performance.now(),F=[];for(const X of Y){if(X.nextCh===" "){Qe(X.cell," ",W.isPlaceholder);continue}const j=Math.min(220,Math.round((X.r*2.2+X.c*.65)*15));F.push({cell:X.cell,prevCh:X.prevCh,nextCh:X.nextCh,isPlaceholder:W.isPlaceholder,due:S+j})}if(F.length>0){F.sort((j,Q)=>j.due-Q.due),I=F,r();const X=j=>{for(;I.length>0&&I[0].due<=j;){const Q=I.shift();v(Q.cell,Q.prevCh,Q.nextCh,Q.isPlaceholder)}I.length>0?L=requestAnimationFrame(X):L=null};L=requestAnimationFrame(X)}return!0}return!1},O=()=>{if(!g)return;const T=h.selectionStart??h.value.length,N=fn(h.value,{caretOffset:T,focused:!0});k(N.caret)},_=()=>{D(),x=h.value,C(x,{mode:"type"}),a(x)},U=()=>{D(),g=!0,p.classList.add("is-focused"),C(h.value,{mode:"instant"}),i(!0)},G=()=>{g=!1,p.classList.remove("is-focused"),C(h.value,{mode:"instant"}),i(!1),s(h.value)},B=T=>{T.key==="Escape"&&h.blur()},R=T=>{T.preventDefault(),T.stopPropagation(),h.blur()},H=T=>{T.stopPropagation(),h.blur()},A=T=>{T.stopPropagation(),h.blur(),o()};return h.addEventListener("input",_),h.addEventListener("focus",U),h.addEventListener("blur",G),h.addEventListener("keydown",B),h.addEventListener("keyup",O),h.addEventListener("click",O),f==null||f.addEventListener("mousedown",R),f==null||f.addEventListener("click",H),y==null||y.addEventListener("click",A),C("",{mode:"instant"}),{setValue(T,{animateDay:N=!1}={}){const E=String(T??"");if(D(),x=E,document.activeElement!==h&&(h.value=E),!N){C(E,{mode:"instant"});return}q=setTimeout(()=>{q=null,C(x,{mode:"day"})},115)},focus(){h.focus();try{const T=h.value.length;h.setSelectionRange(T,T),O()}catch{}},blur(){h.blur()},isFocused(){return g},getValue(){return h.value},setSaveIndicator(T){p.classList.toggle("is-saving",T==="saving")},destroy(){D();for(const T of b)rt(T);h.removeEventListener("input",_),h.removeEventListener("focus",U),h.removeEventListener("blur",G),h.removeEventListener("keydown",B),h.removeEventListener("keyup",O),h.removeEventListener("click",O),f==null||f.removeEventListener("mousedown",R),f==null||f.removeEventListener("click",H),y==null||y.removeEventListener("click",A)}}}function di(e){const t=Math.max(0,Math.min(359999,Math.floor(Number(e)||0))),a=Math.floor(t/3600),i=Math.floor(t%3600/60),s=t%60,r=String(a).padStart(2,"0"),o=String(i).padStart(2,"0"),l=String(s).padStart(2,"0"),c=a>0;return{showHours:c,digits:[r[0],r[1],o[0],o[1],l[0],l[1]],text:c?`${r}:${o}:${l}`:`${o}:${l}`}}function ui(e,{prefersReducedMotion:t=()=>!1,onInputFocus:a=()=>{},onInputPreview:i=()=>{},onInputCommit:s=()=>{},onInputCancel:r=()=>{}}={}){if(!e)return null;const o=(v,k=!1)=>`
        <span class="sf-cell chrono-sf-cell${k?" is-hour-slot":""}" data-chrono-digit="${v}">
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
                ${o(0,!0)}
                ${o(1,!0)}
                <span class="chrono-sf-colon is-hour-slot">:</span>
                ${o(2)}
                ${o(3)}
                <span class="chrono-sf-colon">:</span>
                ${o(4)}
                ${o(5)}
            </div>

            <input id="hab-time-input"
                   class="chrono-sf-input-overlay"
                   type="text"
                   inputmode="decimal"
                   autocomplete="off"
                   aria-label="Tocca per modificare i minuti">
        </div>
    `;const l=e.querySelector("#chrono-sf-housing"),c=e.querySelector("#hab-time-input"),h=Array.from(e.querySelectorAll(".chrono-sf-cell")).map(v=>Kn(v,"0"));let f=0,y="00:00",w=0,b=!1,g=!1,x=!1;const M=()=>{g=!0,x=!1,l.classList.add("is-focused"),a(c);try{c.select()}catch{}},q=()=>{x=!0,i(c.value)},L=v=>{v.key==="Enter"?(v.preventDefault(),c.blur()):v.key==="Escape"&&(v.preventDefault(),x=!1,r(c),c.blur())},I=()=>{g=!1,l.classList.remove("is-focused"),x&&(x=!1,s(c.value))},D=()=>{(!g&&x||g)&&(x=!1,s(c.value))};return c==null||c.addEventListener("focus",M),c==null||c.addEventListener("input",q),c==null||c.addEventListener("keydown",L),c==null||c.addEventListener("blur",I),c==null||c.addEventListener("change",D),{setSeconds(v,{animate:k=!0}={}){const C=Math.max(0,Math.floor(Number(v)||0)),O=di(C);f=C,y=O.text,O.showHours!==b&&(b=O.showHours,l.classList.toggle("is-hours",b));let _=0;const U=O.showHours?0:2;for(let G=0;G<6;G++){const B=h[G],R=O.digits[G];B.ch!==R&&(_++,k&&G>=U?Zn(B,B.ch,R,!1,t,62):Qe(B,R,!1))}return w=_,_>0&&l.setAttribute("aria-label",`Cronometro ${O.text}`),_},setInputValue(v,k=null){c&&(g||(c.value=String(v??"")),k&&c.setAttribute("aria-label",k))},setRunning(v){l.classList.toggle("is-running",!!v)},isFocused(){return g},blur(){c==null||c.blur()},getInputEl(){return c},getSeconds(){return f},getFormattedText(){return y},getLastChangedCount(){return w},destroy(){for(const v of h)rt(v);c==null||c.removeEventListener("focus",M),c==null||c.removeEventListener("input",q),c==null||c.removeEventListener("keydown",L),c==null||c.removeEventListener("blur",I),c==null||c.removeEventListener("change",D)}}}async function Qn(e,t,{playAudio:a=!1}={}){var p,h,f;if(!d.user||!e)return;const i=String(t??"").trim(),s=Gt(e),r=((s==null?void 0:s.note)||"").trim();if(i===r){(p=u.splitflap)==null||p.setSaveIndicator("idle");return}const o=d.notes,l=d.notesMap.get(e)||null,c=o.filter(y=>y.entry_date!==e);if(i){const y={entry_date:e,note:i,is_demo:!1};c.unshift(y),d.notesMap.set(e,y)}else d.notesMap.delete(e);d.notes=c,m.dirty.history=!0;try{const y=await Rn(d.user.id,e,i,!1);d.notes=d.notes.filter(w=>w.entry_date!==e),y?(d.notes.unshift(y),d.notesMap.set(e,y)):d.notesMap.delete(e),(h=u.splitflap)==null||h.setSaveIndicator("idle"),a&&Et("flap")}catch{d.notes=o,l?d.notesMap.set(e,l):d.notesMap.delete(e),(f=u.splitflap)==null||f.setSaveIndicator("idle"),$("warning"),be("Impossibile salvare la nota.")}}function fi(e,t){var a;u.pendingNoteDate=e,u.pendingNoteText=t,(a=u.splitflap)==null||a.setSaveIndicator("saving"),clearTimeout(u.noteSaveTimer),u.noteSaveTimer=setTimeout(()=>{const i=u.pendingNoteDate,s=u.pendingNoteText;u.noteSaveTimer=null,u.pendingNoteDate=null,u.pendingNoteText=null,i!==null&&Qn(i,s,{playAudio:!0})},550)}function Ae({playAudio:e=!0}={}){if(clearTimeout(u.noteSaveTimer),u.noteSaveTimer=null,u.pendingNoteDate===null)return;const t=u.pendingNoteDate,a=u.pendingNoteText;u.pendingNoteDate=null,u.pendingNoteText=null,Qn(t,a,{playAudio:e})}let Je=null;function qe(e,t){return`${e}::${t}`}function ye(e,t){return!!(P.running&&P.entryDate===e&&P.categoryId===t)}function Ie(e,t){if(ye(e,t)){const o=Math.max(0,Math.floor((Date.now()-P.startedAtMs)/1e3));return Math.max(0,P.baseSeconds+o)}const a=qe(e,t),i=Ee(e,t),s=i&&i.value_num!==null&&i.value_num!==void 0?Number(i.value_num):0,r=Math.max(0,Math.round(s*60));if(P.secondsByKey.has(a)){const o=P.secondsByKey.get(a);if(Math.abs(o-r)<=1)return o}return r}function Jn(e){const t=Math.max(0,Math.round(Number(e)||0));return t<=0?null:Math.max(.02,Number((t/60).toFixed(2)))}function pn(e){const t=String(e??"").trim().replace(",",".");if(!t)return 0;if(t.includes(":")){const i=t.split(":").map(s=>Number(s.trim()));if(i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[1]>=0)return Math.min(359999,Math.round(i[0]*60+i[1]));if(i.length===3&&i.every(s=>Number.isFinite(s)&&s>=0))return Math.min(359999,Math.round(i[0]*3600+i[1]*60+i[2]))}const a=Number(t);return!Number.isFinite(a)||a<=0?0:Math.min(359999,Math.round(a*60))}function wt(e){if(e<=0)return"";const t=Number((e/60).toFixed(2));return String(t)}function Zt(e,t,a){if(!(e!=null&&e.thresholdBands)||!t)return;const{yellowMin:i,greenMin:s}=He(t),r=s-1;e.thRedLabel&&(e.thRedLabel.textContent=`<${i}`),e.thYellowLabel&&(e.thYellowLabel.textContent=r>i?`${i}–${r}`:`${i}`),e.thGreenLabel&&(e.thGreenLabel.textContent=`≥${s}`);for(const o of e.thresholdBands)o.classList.toggle("is-reached",o.dataset.band===a)}function Qt(e,t,{isNumeric:a=!1,isChronoLive:i=!1}={}){var s,r,o,l;(s=e.chassis)==null||s.classList.toggle("is-auto",a),(r=e.chassis)==null||r.classList.toggle("is-chrono-live",i),(o=e.semCap)==null||o.classList.toggle("is-auto",a),(l=e.semCap)==null||l.classList.toggle("is-chrono-live",i),["red","yellow","green"].forEach(c=>{var f,y,w,b,g;const p=e.lenses[c];if(!p)return;const h=t===c;(f=p.btn)==null||f.classList.toggle("active",h),(y=p.btn)==null||y.setAttribute("aria-pressed",String(h)),(w=p.btn)==null||w.setAttribute("aria-disabled",String(a)),(b=p.unit)==null||b.classList.toggle("is-lit",h),(g=p.wash)==null||g.classList.toggle("is-on",h)})}function Re({animateFlip:e=!0}={}){var l,c,p,h;if(!P.running||!u.mounted||!u.refs)return;const t=u.refs,a=J()[d.activeCategoryIndex];if(!!!(a&&a.type==="numeric"&&ye(d.selectedDate,a.id)))return;const s=Ie(d.selectedDate,a.id);if(s===P.lastRenderedSec)return;P.lastRenderedSec=s,(l=u.chronoSplitflap)!=null&&l.isFocused()||((c=u.chronoSplitflap)==null||c.setSeconds(s,{animate:e}),(p=u.chronoSplitflap)==null||p.setInputValue(wt(s))),(h=u.chronoSplitflap)==null||h.setRunning(!0);const r=s/60,o=s>0?ve(a,r):null;Qt(t,o,{isNumeric:!0,isChronoLive:!0}),Zt(t,a,o),t.timeMinus&&(t.timeMinus.disabled=s<=0),o!==P.lastSemColor&&(P.lastSemColor=o,o&&(Et(`lens-${o}`),Z({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1100}),ae("left")))}async function Jt({silent:e=!1}={}){if(!P.running)return null;const t=P.entryDate,a=P.categoryId,i=Math.max(0,Math.round((Date.now()-P.startedAtMs)/1e3)),s=Math.max(0,P.baseSeconds+i);clearInterval(P.tickTimer),P.tickTimer=null,P.running=!1,P.categoryId=null,P.entryDate=null,P.startedAtMs=0,P.lastRenderedSec=-1,P.lastSemColor=null,P.secondsByKey.set(qe(t,a),s);const r=Jn(s);return e||$("chrono-stop"),await Xe(t,a,{value_color:null,value_num:r,silentFeedback:!0}),{totalSec:s,savedMin:r}}async function pi(e,t){if(!t||t.type!=="numeric")return;P.running&&await Jt({silent:!0});const a=Ie(e,t.id);P.running=!0,P.categoryId=t.id,P.entryDate=e,P.baseSeconds=a,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,P.lastSemColor=a>0?ve(t,a/60):null,clearInterval(P.tickTimer),P.tickTimer=setInterval(()=>{Re({animateFlip:!0})},250),$("chrono-start"),u.mounted&&(oe({syncWheel:!1}),Re({animateFlip:!1}))}function gt(e=null){var a;const t=e||((a=u.refs)==null?void 0:a.chronoFloorBtn);t&&(t.classList.add("is-pressing"),clearTimeout(Je),Je=setTimeout(()=>{Je=null,t.classList.remove("is-pressing")},180))}function hi(){const e=J()[d.activeCategoryIndex];if(!e||e.type!=="numeric")return;const t=d.selectedDate,a=e;$("tick"),ei(()=>{gt(),ye(t,a.id)?Jt({silent:!1}):pi(t,a)})}function mi(){if(Ae({playAudio:!1}),P.running&&Jt({silent:!0}),clearInterval(P.tickTimer),P.tickTimer=null,clearTimeout(Je),Je=null,u.splitflap){try{u.splitflap.destroy()}catch{}u.splitflap=null}if(u.chronoSplitflap){try{u.chronoSplitflap.destroy()}catch{}u.chronoSplitflap=null}u.dragRafId&&cancelAnimationFrame(u.dragRafId),u.wheelRafId&&cancelAnimationFrame(u.wheelRafId),u.wheelDragRafId&&cancelAnimationFrame(u.wheelDragRafId),u.dragRafId=null,u.wheelRafId=null,u.wheelDragRafId=null,u.pendingWheelRawPos=null,u.pendingWheelLiveSwitch=!1,u.wheelSpinning=!1,u.wheelLastTs=0,u.wheelVel=0,u.wheelItems=[],u.wheelListSig="",u.wheelDragActive=!1,u.suppressWheelClick=!1;for(const e of u.cleanupListeners)try{e()}catch{}u.cleanupListeners=[],u.mounted=!1,u.stageEl=null,u.refs=null,u.lastMonthLabel="",u.lastTimelineDate="",u.lastTimelineToday="",u.lastTimelineIsos=[],u.lastNoteDateRendered=null}function gi(e){const t=d.settings.theme==="light",a=nt(),i=Array.from({length:7},(o,l)=>`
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
                    ${a?Ht({isLight:t}):""}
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
                        ${Ta()}
                    </div>
                </div>

                <!-- COLONNA DESTRA: RUOTA INVISIBILE CATEGORIE (ELEMENTO COMPLETAMENTE TRASPARENTE) -->
                <div class="hab-right-panel" id="hab-right-panel">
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
    `,u.mounted=!0,u.stageEl=document.getElementById("habitat-stage"),u.lastMonthLabel="",u.wheelListSig="",u.wheelItems=[],u.wheelPos=d.activeCategoryIndex,u.wheelTarget=d.activeCategoryIndex,u.wheelVel=0,u.lastNoteDateRendered=null;const s=document.getElementById("day-ruler-track"),r=s?Array.from(s.querySelectorAll(".day-slot")).map(o=>({btn:o,wk:o.querySelector(".day-slot-wk"),num:o.querySelector(".day-slot-num"),dot:o.querySelector(".day-slot-dot")})):[];u.refs={chamber:document.getElementById("hab-chamber"),dayTrack:s,daySlots:r,catWheelDial:document.getElementById("cat-wheel-dial"),monthLabel:document.getElementById("timeline-month-label"),jumpTodayBtn:document.getElementById("day-jump-today"),semCap:document.getElementById("semaphore-cap"),chassis:document.getElementById("semaphore-chassis"),timeBar:document.getElementById("hab-time-bar"),timeMinus:document.getElementById("hab-time-minus"),timePlus:document.getElementById("hab-time-plus"),thRedLabel:document.getElementById("th-red-label"),thYellowLabel:document.getElementById("th-yellow-label"),thGreenLabel:document.getElementById("th-green-label"),thresholdBands:Array.from(document.querySelectorAll("#hab-time-thresholds .chrono-th-band")),chronoFloorDock:document.getElementById("chrono-floor-dock"),chronoFloorBtn:document.getElementById("chrono-floor-btn"),lenses:{red:{unit:document.getElementById("unit-red"),btn:document.getElementById("lens-red"),wash:document.getElementById("wash-red")},yellow:{unit:document.getElementById("unit-yellow"),btn:document.getElementById("lens-yellow"),wash:document.getElementById("wash-yellow")},green:{unit:document.getElementById("unit-green"),btn:document.getElementById("lens-green"),wash:document.getElementById("wash-green")}}},u.splitflap=ci(document.getElementById("splitflap-zone"),{prefersReducedMotion:te,onInput:o=>{fi(d.selectedDate,o)},onBlurFlush:()=>{Ae({playAudio:!0})},onDayFlipSound:()=>{$("flap")},onOpenOverflow:()=>{Ae({playAudio:!1}),$("action"),Ti()}}),u.chronoSplitflap=ui(document.getElementById("chrono-splitflap-mount"),{prefersReducedMotion:te,onInputFocus:o=>{$("tick");const l=J()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ie(d.selectedDate,l.id);o.value=wt(c)},onInputPreview:o=>{var h;const l=J()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=pn(o);(h=u.chronoSplitflap)==null||h.setSeconds(c,{animate:!0});const p=c>0?ve(l,c/60):null;Qt(u.refs,p,{isNumeric:!0,isChronoLive:ye(d.selectedDate,l.id)}),Zt(u.refs,l,p)},onInputCancel:o=>{var p;const l=J()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ie(d.selectedDate,l.id);o.value=wt(c),(p=u.chronoSplitflap)==null||p.setSeconds(c,{animate:!1}),oe({syncWheel:!1})},onInputCommit:async o=>{const l=J()[d.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Ie(d.selectedDate,l.id),p=pn(o),h=Jn(p);if(ye(d.selectedDate,l.id)){P.baseSeconds=p,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,$(p===0?"clear":p>=c?"chrono-up":"chrono-down"),Re({animateFlip:!0});return}if(p===c){oe({syncWheel:!1});return}P.secondsByKey.set(qe(d.selectedDate,l.id),p),await Xe(d.selectedDate,l.id,{value_color:null,value_num:h,feedbackKind:h===null?"clear":p>=c?"chrono-up":"chrono-down"})}}),vi(),bi(u.stageEl),requestAnimationFrame(()=>{ea(),Fe()}),oe({})}function ea(){const e=u.refs;if(e!=null&&e.chamber){const t=e.chamber.clientWidth,a=e.chamber.clientHeight;t>0&&(u.chamberW=t),a>0&&(u.chamberH=a)}if(e!=null&&e.catWheelDial){const t=e.catWheelDial.clientHeight;t>0&&(u.dialH=t)}if(u.stageEl){const t=u.stageEl.clientWidth,a=u.stageEl.clientHeight;t>0&&(u.stageW=t),a>0&&(u.stageH=a)}Nt()}function lt(){const e=u.chamberW||390,t=u.chamberH||560,a=e/Math.max(1,t)>1.15,i=u.dialH||(a?Math.max(76,t*.48):Math.max(132,Math.min(224,t*.39))),s=Math.max(a?52:82,i*.64),r=s*1.95,o=a?48:40,l=a?72:76,c=o*Math.PI/180,p=Math.max(44,Math.min(76,s*c*.88));return{chW:e,chH:t,dialH:i,isShort:a,radius:s,perspective:r,stepDeg:o,maxAngleDeg:l,slotSpan:p}}function We(e){var a,i;const t=!!e;u.wheelSpinning!==t&&(u.wheelSpinning=t,(i=(a=u.refs)==null?void 0:a.catWheelDial)==null||i.classList.toggle("is-spinning",t))}function Fe(){const e=u.wheelItems;if(!e||e.length===0)return;const{radius:t,perspective:a,stepDeg:i,maxAngleDeg:s}=lt(),r=u.wheelPos,o=d.activeCategoryIndex,l=a.toFixed(1),c=t.toFixed(1),p=s-22;for(let h=0;h<e.length;h++){const f=e[h],{el:y,metaEl:w,dotEl:b}=f,g=h-r,x=-g*i,M=Math.abs(x);if(M>=s){f.hidden||(y.style.opacity="0",y.style.visibility="hidden",y.style.pointerEvents="none",f.hidden=!0);continue}const q=x*Math.PI/180,L=Math.max(0,Math.cos(q)),I=Math.abs(g),D=M>p?Math.max(0,(s-M)/22):1,v=Math.pow(L,1.9)*(.64+.36*Math.pow(L,4))*D,k=Math.max(0,1-I*2.2),C=10-Math.min(9,Math.round(I*3));let O=0;f.dotColor&&I>.42&&I<1.65&&(I<.78?O=(I-.42)/.36:I<=1.25?O=1:O=(1.65-I)/.4),f.hidden&&(y.style.visibility="visible",f.hidden=!1),y.style.opacity=v.toFixed(3),f.zLayer!==C&&(y.style.zIndex=String(C),f.zLayer=C);const _=v>.12;f.canTap!==_&&(y.style.pointerEvents=_?"auto":"none",f.canTap=_),y.style.transform=`translate3d(0, -50%, 0) perspective(${l}px) translateZ(-${c}px) rotateX(${x.toFixed(2)}deg) translateZ(${c}px)`;const U=I<.32;f.centered!==U&&(y.classList.toggle("is-centered",U),f.centered=U);const G=h===o;if(f.selected!==G&&(y.setAttribute("aria-selected",String(G)),f.selected=G),w&&(w.style.opacity=k.toFixed(3)),b){const B=O.toFixed(3);f.dotOpacityStr!==B&&(b.style.opacity=B,f.dotOpacityStr=B)}}}function ct(){u.wheelRafId&&(cancelAnimationFrame(u.wheelRafId),u.wheelRafId=null),u.wheelLastTs=0}function yt(){u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos=null}function ta(){if(u.wheelDragRafId&&(cancelAnimationFrame(u.wheelDragRafId),u.wheelDragRafId=null),u.pendingWheelRawPos===null)return;const e=u.pendingWheelRawPos,t=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,na(e,t)}function zt(e,t=!0){u.pendingWheelRawPos=e,u.pendingWheelLiveSwitch=t,!u.wheelDragRafId&&(u.wheelDragRafId=requestAnimationFrame(()=>{if(u.wheelDragRafId=null,u.pendingWheelRawPos===null)return;const a=u.pendingWheelRawPos,i=u.pendingWheelLiveSwitch;u.pendingWheelRawPos=null,na(a,i)}))}function ze(e,{immediate:t=!1,initialVelocity:a=null}={}){const i=Math.max(0,J().length-1),s=Math.max(0,Math.min(i,e));u.wheelTarget=s;const r=a!==null?a:u.wheelVel;if(t||te()||!u.wheelRafId&&Math.abs(s-u.wheelPos)<.002&&Math.abs(r)<.015){ct(),yt(),u.wheelPos=s,u.wheelVel=0,Fe(),We(!1);return}if(a!==null&&(u.wheelVel=a),We(!0),u.wheelRafId)return;u.wheelLastTs=0;const o=l=>{if(!u.mounted||u.wheelDragActive){u.wheelRafId=null,u.wheelLastTs=0;return}const c=u.wheelLastTs?Math.min(.032,(l-u.wheelLastTs)/1e3):.016;u.wheelLastTs=l;const p=u.wheelTarget-u.wheelPos,h=p*205-u.wheelVel*26;if(u.wheelVel+=h*c,u.wheelPos+=u.wheelVel*c,Math.abs(p)<.002&&Math.abs(u.wheelVel)<.015){u.wheelPos=u.wheelTarget,u.wheelVel=0,u.wheelRafId=null,u.wheelLastTs=0,Fe(),We(!1);return}Fe(),u.wheelRafId=requestAnimationFrame(o)};u.wheelRafId=requestAnimationFrame(o)}function yi(e,t){return e<0?e*.28:e>t?t+(e-t)*.28:e}function na(e,t=!0){const a=Math.max(0,J().length-1);if(ct(),We(!0),u.wheelVel=0,u.wheelPos=yi(e,a),Fe(),!t)return;const i=Math.max(0,Math.min(a,Math.round(u.wheelPos)));if(i!==d.activeCategoryIndex){const s=i>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=i,$("wheel"),oe({reaction:s>0?"cat-down":"cat-up",syncWheel:!1,fastDrag:!0})}}function vi(){var g,x,M,q,L,I,D;const e=u.refs;(g=e.jumpTodayBtn)==null||g.addEventListener("click",()=>{var v;d.selectedDate!==de()&&(Ae({playAudio:!1}),(v=u.splitflap)==null||v.blur(),d.selectedDate=de(),$("day"),oe({slideAxis:"x",slideDir:1,reaction:"day-right",animateNoteDay:!0}))}),(x=e.catWheelDial)==null||x.addEventListener("click",v=>{if(u.suppressWheelClick){u.suppressWheelClick=!1;return}if(v.target.closest("[data-wheel-empty]")){$("action"),$e("settings");return}const C=v.target.closest("[data-cat-idx]");if(!C)return;v.stopPropagation();const O=Number(C.dataset.catIdx);Number.isFinite(O)&&(O===d.activeCategoryIndex?($("action"),ki(C)):aa(O))});let t=!1,a=0,i=0,s=0,r=0,o=0,l=!1;const c=v=>{v.pointerType!=="mouse"||v.button!==0||J().length<=1||(t=!0,l=!1,a=v.clientY,s=v.clientY,r=performance.now(),o=0,i=u.wheelPos,u.wheelDragActive=!0,ct())},p=v=>{if(!t)return;const k=v.clientY-a;if(!l&&Math.abs(k)<6)return;l=!0;const C=performance.now(),O=Math.max(1,C-r),_=(v.clientY-s)/O;o=o*.42+_*.58,s=v.clientY,r=C;const{slotSpan:U}=lt();zt(i-k/U,!0)},h=()=>{if(t)if(t=!1,u.wheelDragActive=!1,ta(),l){u.suppressWheelClick=!0,setTimeout(()=>{u.suppressWheelClick=!1},60);const{slotSpan:v}=lt(),k=-(o*1e3)/v,C=Math.max(0,J().length-1),O=Math.round(u.wheelPos+Math.max(-2.1,Math.min(2.1,k*.17))),_=Math.max(0,Math.min(C,O));if(_!==d.activeCategoryIndex){const U=_>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=_,$("wheel"),oe({reaction:U>0?"cat-down":"cat-up",syncWheel:!1})}else oe({syncWheel:!1});ze(_,{initialVelocity:Math.max(-11,Math.min(11,k))})}else ze(d.activeCategoryIndex)};(M=e.catWheelDial)==null||M.addEventListener("pointerdown",c),window.addEventListener("pointermove",p),window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h),u.cleanupListeners.push(()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h)}),(q=e.dayTrack)==null||q.addEventListener("click",v=>{const k=v.target.closest("[data-jump-day]");k&&!k.disabled&&k.dataset.jumpDay&&wi(k.dataset.jumpDay)}),["red","yellow","green"].forEach(v=>{var k,C;(C=(k=e.lenses[v])==null?void 0:k.btn)==null||C.addEventListener("click",()=>{ht(v)})}),(L=e.chronoFloorBtn)==null||L.addEventListener("click",v=>{v.stopPropagation(),hi()});const f=()=>{document.visibilityState==="visible"&&P.running&&Re({animateFlip:!1})};typeof document.addEventListener=="function"&&(document.addEventListener("visibilitychange",f),u.cleanupListeners.push(()=>{var v;return(v=document.removeEventListener)==null?void 0:v.call(document,"visibilitychange",f)}));const y=()=>{const v=J()[d.activeCategoryIndex];if(!v||v.type!=="numeric")return null;const k=Ee(d.selectedDate,v.id),C=k&&k.value_num!==null&&k.value_num!==void 0?Number(k.value_num):0;return{cat:v,curr:C}};(I=e.timeMinus)==null||I.addEventListener("click",async v=>{v.stopPropagation();const k=y();if(!k)return;if(ye(d.selectedDate,k.cat.id)){const _=Ie(d.selectedDate,k.cat.id);if(_<=0)return;gt(e.timeMinus);const U=Math.max(0,_-Ne*60);P.baseSeconds=U,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,$(U===0?"clear":"chrono-down"),Re({animateFlip:!0});return}if(k.curr<=0)return;gt(e.timeMinus);const C=Number((k.curr-Ne).toFixed(2)),O=C<=0?null:C;P.secondsByKey.set(qe(d.selectedDate,k.cat.id),Math.max(0,Math.round((O||0)*60))),await Xe(d.selectedDate,k.cat.id,{value_color:null,value_num:O,feedbackKind:O===null?"clear":"chrono-down"})}),(D=e.timePlus)==null||D.addEventListener("click",async v=>{v.stopPropagation();const k=y();if(!k)return;if(gt(e.timePlus),ye(d.selectedDate,k.cat.id)){const O=Ie(d.selectedDate,k.cat.id);P.baseSeconds=O+Ne*60,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,$("chrono-up"),Re({animateFlip:!0});return}const C=Number((k.curr+Ne).toFixed(2));P.secondsByKey.set(qe(d.selectedDate,k.cat.id),Math.round(C*60)),await Xe(d.selectedDate,k.cat.id,{value_color:null,value_num:C,feedbackKind:"chrono-up"})});const w=v=>{var C,O,_,U,G;if(d.activeTab!=="today"||!d.authenticated||!((C=se.modalBackdrop)!=null&&C.classList.contains("hidden"))||!((O=se.popoverEl)!=null&&O.classList.contains("hidden")))return;const k=(_=document.activeElement)==null?void 0:_.tagName;if(!(k==="INPUT"||k==="TEXTAREA"||k==="SELECT")){if(v.key==="ArrowDown")v.preventDefault(),Xt(1);else if(v.key==="ArrowUp")v.preventDefault(),Xt(-1);else if(v.key==="ArrowLeft")v.preventDefault(),xt(-1);else if(v.key==="ArrowRight")v.preventDefault(),xt(1);else if(v.key==="1")ht("red");else if(v.key==="2")ht("yellow");else if(v.key==="3")ht("green");else if(v.key==="+"||v.key==="=")(U=e.timePlus)==null||U.click();else if(v.key==="-")(G=e.timeMinus)==null||G.click();else if(v.key==="Backspace"||v.key==="Delete"){const B=y();B&&(B.curr>0||ye(d.selectedDate,B.cat.id))&&(ye(d.selectedDate,B.cat.id)?(P.baseSeconds=0,P.startedAtMs=Date.now(),P.lastRenderedSec=-1,$("clear"),Re({animateFlip:!0})):(P.secondsByKey.delete(qe(d.selectedDate,B.cat.id)),Xe(d.selectedDate,B.cat.id,{value_color:null,value_num:null,feedbackKind:"clear"})))}}};window.addEventListener("keydown",w),u.cleanupListeners.push(()=>window.removeEventListener("keydown",w));const b=()=>{u.mounted&&(ea(),Fe())};if(window.addEventListener("resize",b),u.cleanupListeners.push(()=>window.removeEventListener("resize",b)),typeof ResizeObserver=="function"&&e.chamber){const v=new ResizeObserver(b);v.observe(e.chamber),u.cleanupListeners.push(()=>v.disconnect())}}function bi(e){if(!e)return;const t=()=>{var R,H;return!((R=se.modalBackdrop)!=null&&R.classList.contains("hidden"))||!((H=se.popoverEl)!=null&&H.classList.contains("hidden"))},a=R=>{var H;return!!((H=R==null?void 0:R.closest)!=null&&H.call(R,"input, textarea, select"))},i=R=>{const H=u.refs;if(!H)return;u.currentDragX=R;const A=R===0?"":`translate3d(${R.toFixed(1)}px, 0, 0)`;H.dayTrack&&(H.dayTrack.style.transform=A)},s=R=>{u.pendingDragX=R,!u.dragRafId&&(u.dragRafId=requestAnimationFrame(()=>{u.dragRafId=null,i(u.pendingDragX)}))},r=()=>{u.dragRafId&&(cancelAnimationFrame(u.dragRafId),u.dragRafId=null),u.pendingDragX=0,u.pendingDragY=0,i(0)},o=()=>{const R=u.currentDragX,H=u.refs;r(),!(!H||te())&&Math.abs(R)>1&&Le(H.dayTrack,[{transform:`translate3d(${R}px,0,0)`},{transform:"translate3d(0,0,0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})};let l=0,c=0,p=0,h=0,f=0,y=0,w=0,b=null,g=0,x=0,M=!1,q=12;const L=R=>{var T,N,E,W;if(R.touches.length!==1||t()||a(R.target))return;(T=u.splitflap)!=null&&T.isFocused()&&u.splitflap.blur(),(N=u.chronoSplitflap)!=null&&N.isFocused()&&u.chronoSplitflap.blur();const H=R.touches[0];l=H.clientX,c=H.clientY,h=H.clientY,p=performance.now(),f=p,y=0,w=u.wheelPos,b=null,g=0,x=0;const A=Math.min(u.stageW,u.stageH)||360;q=(W=(E=R.target)==null?void 0:E.closest)!=null&&W.call(E,"#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock")?Math.max(12,A*.045):Math.max(8,A*.03),M=!0},I=R=>{if(!M||R.touches.length!==1)return;const H=R.touches[0];if(g=H.clientX-l,x=H.clientY-c,!b){if(Math.hypot(g,x)<q)return;b=Math.abs(g)>Math.abs(x)*1.12?"x":"y",b==="y"&&(u.wheelDragActive=!0,w=u.wheelPos,ct(),We(!0))}if(R.preventDefault(),b==="x"){const T=d.selectedDate>=de()&&g<0?.14:.42,N=Math.max(24,u.stageW*.115),E=Math.max(-N,Math.min(N,g*T));s(E)}else{const A=performance.now(),T=Math.max(1,A-f),N=(H.clientY-h)/T;y=y*.42+N*.58,h=H.clientY,f=A;const{slotSpan:E}=lt();zt(w-x/E,!0)}},D=()=>{if(!M)return;if(M=!1,!b){r();return}const R=Math.max(1,performance.now()-p);if(b==="x"){let H=!1;const A=Math.abs(g)/R,T=Math.max(24,u.stageW*.095),N=Math.max(14,u.stageW*.05);if(Math.abs(g)>=T||A>.34&&Math.abs(g)>=N){const E=g>0?-1:1;E>0&&d.selectedDate>=de()||(r(),xt(E),H=!0)}H||o()}else{u.wheelDragActive=!1,ta();const{slotSpan:H}=lt(),A=Math.max(0,J().length-1),T=-(y*1e3)/H,N=Math.max(-2.1,Math.min(2.1,T*.17));let E=Math.round(u.wheelPos+N);if(E===Math.round(w)&&Math.abs(y)>.32&&Math.abs(x)>=14&&(E=Math.round(w)+(x<0?1:-1)),E=Math.max(0,Math.min(A,E)),E!==d.activeCategoryIndex){const W=E>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=E,$("wheel"),oe({reaction:W>0?"cat-down":"cat-up",syncWheel:!1})}else oe({syncWheel:!1});ze(E,{initialVelocity:Math.max(-11,Math.min(11,T))})}b=null};e.addEventListener("touchstart",L,{passive:!0}),e.addEventListener("touchmove",I,{passive:!1}),e.addEventListener("touchend",D,{passive:!0}),e.addEventListener("touchcancel",D,{passive:!0});let v=null,k=0,C=0,O=!1,_=0,U=0,G=null;const B=R=>{if(t()||a(R.target))return;R.preventDefault(),clearTimeout(G),G=setTimeout(()=>{const E=!O&&Math.abs(u.currentDragX)>1,W=!O&&Math.abs(C)>1;v=null,k=0,C=0,O=!1,U=0,E?o():r(),W&&(yt(),ze(d.activeCategoryIndex))},145);const H=Math.abs(R.deltaX),A=Math.abs(R.deltaY),T=Math.max(H,A);if(T<1)return;if(O)if(performance.now()-_>260&&T>U*1.65+6)O=!1,v=null,k=0,C=0;else{U=T;return}U=T,v||(v=H>A*1.15?"x":"y");const N=Math.max(32,Math.min(54,(u.stageW||380)*.11));if(v==="x"){k+=R.deltaX;const W=d.selectedDate>=de()&&k>0?.14:.42,Y=Math.max(20,u.stageW*.09);if(s(Math.max(-Y,Math.min(Y,-k*W))),Math.abs(k)>=N){const S=k>0?1:-1;O=!0,_=performance.now(),k=0,S>0&&d.selectedDate>=de()?o():(r(),xt(S))}}else{C+=R.deltaY;const E=Math.max(-.45,Math.min(.45,C/N*.42));if(zt(d.activeCategoryIndex+E,!1),Math.abs(C)>=N){const W=C>0?1:-1;O=!0,_=performance.now(),C=0,yt();const Y=d.activeCategoryIndex+W;Y<0||Y>=J().length?ze(d.activeCategoryIndex):Xt(W)}}};e.addEventListener("wheel",B,{passive:!1}),u.cleanupListeners.push(()=>{clearTimeout(G),r(),yt(),ct(),We(!1),e.removeEventListener("touchstart",L),e.removeEventListener("touchmove",I),e.removeEventListener("touchend",D),e.removeEventListener("touchcancel",D),e.removeEventListener("wheel",B)})}function Xt(e){const t=J();if(t.length<=1)return;const a=d.activeCategoryIndex+e;a<0||a>=t.length||(d.activeCategoryIndex=a,$("wheel"),oe({slideAxis:"y",slideDir:e,reaction:e>0?"cat-down":"cat-up"}))}function aa(e){const t=J();if(e<0||e>=t.length||e===d.activeCategoryIndex)return;const a=e>d.activeCategoryIndex?1:-1;d.activeCategoryIndex=e,$("wheel"),oe({slideAxis:"y",slideDir:a,reaction:a>0?"cat-down":"cat-up"})}function xt(e){var a;const t=Mt(d.selectedDate,e);t>de()||(Ae({playAudio:!1}),(a=u.splitflap)==null||a.blur(),d.selectedDate=t,$("day"),oe({slideAxis:"x",slideDir:e,reaction:e<0?"day-left":"day-right",animateNoteDay:!0}))}function wi(e){var a;if(e>de()||e===d.selectedDate)return;Ae({playAudio:!1}),(a=u.splitflap)==null||a.blur();const t=e>d.selectedDate?1:-1;d.selectedDate=e,$("day"),oe({slideAxis:"x",slideDir:t,reaction:t<0?"day-left":"day-right",animateNoteDay:!0})}async function ht(e){const t=J()[d.activeCategoryIndex];if(!t||t.type!=="semaphore")return;const a=Ee(d.selectedDate,t.id),i=(a==null?void 0:a.value_color)===e?null:e;await Xe(d.selectedDate,t.id,{value_color:i,value_num:null,feedbackKind:i?`lens-${i}`:"clear"})}function xi(e,t){const a=u.refs;if(!a||!t||te())return;const i="cubic-bezier(0.22, 1, 0.36, 1)";if(e==="y"){const s=t>0?"18%":"-18%";a.timeBar&&!a.timeBar.classList.contains("is-hidden")&&Le(a.timeBar,[{opacity:.25,transform:`translate3d(0, ${s}, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:240,easing:i})}else if(e==="x"){const s=t>0?"6%":"-6%";Le(a.dayTrack,[{opacity:.65,transform:`translate3d(${s}, 0, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,easing:i})}}function oe({slideAxis:e=null,slideDir:t=0,reaction:a=null,animateNoteDay:i=!1,syncWheel:s=!0,fastDrag:r=!1}={}){var I,D,v,k,C,O,_,U,G,B,R,H,A,T,N;const o=u.refs;if(!u.mounted||!o)return;const l=d.selectedDate,c=J(),p=d.categories;d.activeCategoryIndex>=c.length&&(d.activeCategoryIndex=Math.max(0,c.length-1));const h=c[d.activeCategoryIndex]||null;if(!r){const E=de(),W=l===E,Y=Sa(l);if(o.monthLabel&&Y!==u.lastMonthLabel&&(u.lastMonthLabel=Y,o.monthLabel.textContent=Y),o.daySlots&&o.daySlots.length===7){const F=l!==u.lastTimelineDate||E!==u.lastTimelineToday||u.lastTimelineIsos.length!==7;F&&(u.lastTimelineDate=l,u.lastTimelineToday=E,u.lastTimelineIsos=new Array(7));for(let X=0;X<7;X++){const j=F?Mt(l,X-3):u.lastTimelineIsos[X];F&&(u.lastTimelineIsos[X]=j);const Q=o.daySlots[X],he=j>E;if(F){const le=j===l;Q.btn.dataset.jumpDay=j,Q.btn.disabled=he,Q.btn.classList.toggle("is-active",le),Q.btn.classList.toggle("is-future",he),Q.wk.textContent=Ia(j),Q.num.textContent=La(j)}let ie="";if(!he){if(h){const le=Ee(j,h.id);h.type==="semaphore"&&(le!=null&&le.value_color)?ie=le.value_color:h.type==="numeric"&&Se(h,le)&&(ie=ve(h,le.value_num)||"")}if(!ie){for(let le=0;le<p.length;le++)if(Se(p[le],Ee(j,p[le].id))){ie="other";break}}}const Me=ie?`day-slot-dot ${ie}`:"day-slot-dot";Q.dot.className!==Me&&(Q.dot.className=Me)}}(I=o.jumpTodayBtn)==null||I.classList.toggle("hidden",W);const S=u.pendingNoteDate===l?u.pendingNoteText:((D=Gt(l))==null?void 0:D.note)||"";if(u.splitflap&&(i||u.lastNoteDateRendered!==l||!u.splitflap.isFocused())){const F=i&&u.lastNoteDateRendered!==null&&u.lastNoteDateRendered!==l;u.lastNoteDateRendered=l,u.splitflap.setValue(S,{animateDay:F})}}if(!h){o.catWheelDial&&u.wheelListSig!=="__empty__"&&(u.wheelListSig="__empty__",u.wheelItems=[],o.catWheelDial.innerHTML=`
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `),(v=o.timeBar)==null||v.classList.add("is-hidden"),(k=o.chronoFloorDock)==null||k.classList.add("is-retracted"),dn(!1);return}const f=Ee(l,h.id),y=c.map(E=>`${E.id}|${E.name}|${E.type}|${E.frequency}`).join(";;"),w=y!==u.wheelListSig;if(w&&o.catWheelDial&&(u.wheelListSig=y,o.catWheelDial.innerHTML=c.map((E,W)=>{const Y=(E.name||"").trim().length,S=Y>22?" is-xlong":Y>13?" is-long":"",F=E.type==="numeric"?"A tempo":E.frequency==="daily"?"Quotidiana":"Flessibile";return`
            <button type="button" class="cat-wheel-item" data-cat-idx="${W}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-status-dot" aria-hidden="true"></span>
                    <span class="cat-wheel-title${S}">${z(E.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${c.length>1?`<span class="cat-code">${W+1}/${c.length}</span><span>·</span>`:""}
                    <span class="${E.type==="numeric"?"cat-mode-time":""}">${F}</span>
                </span>
            </button>
        `}).join(""),u.wheelItems=Array.from(o.catWheelDial.querySelectorAll(".cat-wheel-item")).map(E=>({el:E,metaEl:E.querySelector(".cat-wheel-meta"),dotEl:E.querySelector(".cat-wheel-status-dot"),dotColor:"",dotOpacityStr:"",hidden:!1,canTap:null,centered:null,selected:null,zLayer:null}))),(!r||w)&&u.wheelItems.length===c.length)for(let E=0;E<c.length;E++){const W=c[E],Y=u.wheelItems[E],S=Ee(l,W.id);let F="";W.type==="semaphore"&&(S!=null&&S.value_color)?F=S.value_color:W.type==="numeric"&&Se(W,S)&&(F=ve(W,S.value_num)||""),Y.dotColor!==F&&(Y.dotColor=F,Y.dotEl&&(Y.dotEl.className=F?`cat-wheel-status-dot ${F}`:"cat-wheel-status-dot"))}s?ze(d.activeCategoryIndex,{immediate:w}):r||Fe();const b=h.type==="numeric",g=b&&ye(l,h.id),x=b&&f&&f.value_num!==null&&f.value_num!==void 0&&Number(f.value_num)>0?Number(f.value_num):0,M=b?Ie(l,h.id):0,q=g?M/60:x,L=b?q>0?ve(h,q):null:(f==null?void 0:f.value_color)||null;Qt(o,L,{isNumeric:b,isChronoLive:g}),(C=o.timeBar)==null||C.classList.toggle("is-hidden",!b),(O=o.timeBar)==null||O.classList.toggle("is-running",g),(_=o.chronoFloorDock)==null||_.classList.toggle("is-retracted",!b),(U=o.chronoFloorBtn)==null||U.classList.toggle("is-running",g),(G=o.chronoFloorBtn)==null||G.setAttribute("aria-pressed",String(g)),(B=o.chronoFloorBtn)==null||B.setAttribute("aria-label",g?"Metti in pausa cronometro":"Avvia cronometro"),o.chronoFloorBtn&&(o.chronoFloorBtn.disabled=!b),o.timePlus&&(o.timePlus.disabled=!b),dn(b,.51),b?((R=u.chronoSplitflap)!=null&&R.isFocused()||((H=u.chronoSplitflap)==null||H.setSeconds(M,{animate:!r}),(A=u.chronoSplitflap)==null||A.setInputValue(wt(M),`${h.name} (${h.unit||"min"}) — tocca per modificare`)),(T=u.chronoSplitflap)==null||T.setRunning(g),Zt(o,h,L),o.timeMinus&&(o.timeMinus.disabled=g?M<=0:x<=0)):(N=u.chronoSplitflap)!=null&&N.isFocused()&&u.chronoSplitflap.blur(),e&&t!==0&&xi(e,t),a&&(a==="signal"?(Z({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1150}),ae("left")):a==="cleared"?Z({gazeX:-1.4,gazeY:0,headRot:-1.2,holdMs:700}):a==="cat-down"?Z({gazeX:0,gazeY:1.5,headRot:2,holdMs:680}):a==="cat-up"?Z({gazeX:0,gazeY:-1.5,headRot:-2,holdMs:680}):a==="day-left"?Z({gazeX:-2.2,gazeY:0,headRot:-1.2,holdMs:620}):a==="day-right"&&Z({gazeX:2.2,gazeY:0,headRot:1.2,holdMs:620}),Oe())}function ki(e){const t=se.popoverEl,a=se.popoverBackdrop;if(!t||!a)return;const i=d.selectedDate,s=J();t.innerHTML=`
        <div class="popover-title">Categorie · ${z(Wn(i))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${s.map((y,w)=>{const b=Ee(i,y.id);let g="—";return y.type==="semaphore"&&(b!=null&&b.value_color)?g=`<span class="table-dot ${b.value_color}" style="width:11px;height:11px"></span>`:y.type==="numeric"&&Se(y,b)&&(g=`<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${ve(y,b.value_num)}" style="width:10px;height:10px"></span><span>${b.value_num} ${z(y.unit)}</span></span>`),`
                    <button class="cat-index-item ${w===d.activeCategoryIndex?"active":""}" data-pick-idx="${w}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${z(y.name)}</span>
                        </span>
                        <span class="cat-index-val">${g}</span>
                    </button>
                `}).join("")}
        </div>
    `,a.classList.remove("hidden"),t.classList.remove("hidden");const r=e.getBoundingClientRect(),o=t.getBoundingClientRect(),l=Math.max(8,window.innerWidth*.03),c=Math.max(10,window.innerHeight*.02),p=Math.max(6,window.innerHeight*.01),h=Math.max(l,Math.min(window.innerWidth-o.width-l,r.left));let f=r.bottom+p;f+o.height>window.innerHeight-c&&(f=Math.max(c,r.top-o.height-p)),t.style.left=`${(h/Math.max(1,window.innerWidth)*100).toFixed(2)}%`,t.style.top=`${(f/Math.max(1,window.innerHeight)*100).toFixed(2)}%`,t.querySelectorAll("[data-pick-idx]").forEach(y=>{y.addEventListener("click",()=>{const w=Number(y.dataset.pickIdx);at(),aa(w)})})}function Ti(){var l,c,p;const e=se.modalBox;if(!e)return;const t=d.selectedDate,a=((l=Gt(t))==null?void 0:l.note)||"";e.innerHTML=`
        <div class="modal-header">
            <h3>Nota serale · ${z(Wn(t))}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <div class="field" style="margin-bottom:8px">
            <label for="daily-note-modal-input">Appunto veloce del giorno (salvataggio automatico)</label>
            <textarea id="daily-note-modal-input" class="note-textarea"
                      placeholder="Un pensiero veloce su questa giornata…">${z(a)}</textarea>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span id="note-save-status" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted)">
                ${a?"Salvata":"Pronta"}
            </span>
            <button id="note-done-btn" class="btn btn-primary btn-sm">Chiudi</button>
        </div>
    `;let i=null;const s=document.getElementById("daily-note-modal-input"),r=document.getElementById("note-save-status"),o=async()=>{clearTimeout(i),i=null;try{const h=await Rn(d.user.id,t,s.value,!1);d.notes=d.notes.filter(f=>f.entry_date!==t),h?(d.notes.unshift(h),d.notesMap.set(t,h)):d.notesMap.delete(t),r&&(r.textContent="Salvata"),m.dirty.history=!0,d.activeTab==="today"&&oe({})}catch{r&&(r.textContent="Errore salvataggio"),be("Impossibile salvare la nota.")}};Vt(()=>{i&&o()}),s==null||s.addEventListener("input",()=>{r&&(r.textContent="Salvataggio…"),clearTimeout(i),i=setTimeout(o,480)}),(c=document.getElementById("modal-close-btn"))==null||c.addEventListener("click",ke),(p=document.getElementById("note-done-btn"))==null||p.addEventListener("click",ke),s==null||s.focus()}async function Xe(e,t,{value_color:a,value_num:i,feedbackKind:s=null,silentFeedback:r=!1}){const o=a===null&&i==null,l=`${e}::${t}`,c=d.entries,p=d.entriesMap.get(l)||null,h=c.filter(y=>!(y.entry_date===e&&y.category_id===t));if(o)d.entriesMap.delete(l);else{const y={entry_date:e,category_id:t,value_color:a,value_num:i,is_demo:!1};h.unshift(y),d.entriesMap.set(l,y)}d.entries=h;const f=o?"cleared":"signal";if(!r){const y=s||(o?"clear":a?`lens-${a}`:"chrono-up");$(y)}d.activeTab==="today"&&u.mounted?(m.dirty.history=!0,oe({reaction:f}),ot()):ce();try{o?await ga(d.user.id,e,t):await ma(d.user.id,{entry_date:e,category_id:t,value_color:a,value_num:i,is_demo:!1})}catch{d.entries=c,p?d.entriesMap.set(l,p):d.entriesMap.delete(l),d.activeTab==="today"&&u.mounted?(m.dirty.history=!0,oe({}),ot()):ce(),$("warning"),be("Errore di sincronizzazione con Supabase.")}}function Ye(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function hn(e){const[,t,a]=e.split("-");return`${Number(a)}/${Number(t)}`}function je(e){return Number.isFinite(e)?Number.isInteger(e)?String(e):e.toFixed(1).replace(".",","):"—"}function mn(e,t){return e==="green"?"var(--sem-green)":e==="yellow"?"var(--sem-yellow)":e==="red"?"var(--sem-red)":t}function Mi(e,{category:t,dateSeries:a,entriesMap:i,chartType:s="line"}){if(!t){e.innerHTML='<div class="empty-state">Aggiungi una categoria a tempo dalle Impostazioni per vedere il grafico.</div>';return}const r=a.map((S,F)=>{const X=i.get(`${S}::${t.id}`),j=X&&X.value_num!==null&&X.value_num!==void 0&&Number(X.value_num)>0?Number(X.value_num):null;return{dateStr:S,idx:F,value:Number.isFinite(j)?j:null}}),o=r.filter(S=>S.value!==null),l=o.length,c=o.map(S=>S.value),p=c.reduce((S,F)=>S+F,0),h=l>0?p/l:NaN,f=l>0?Math.min(...c):NaN,y=l>0?Math.max(...c):NaN;if(l===0){e.innerHTML=`
            <div class="empty-state">
                Nessun tempo registrato per <strong>${Ye(t.name)}</strong> in questo periodo.
            </div>
        `;return}const w=620,b=220,g={top:22,right:16,bottom:32,left:42},x=w-g.left-g.right,M=b-g.top-g.bottom,{yellowMin:q,greenMin:L}=He(t),I=Math.max(...c,L,1),D=Math.ceil(I*1.15),v=r.length,k=S=>v===1?g.left+x/2:g.left+S/(v-1)*x,C=S=>g.top+M-S/D*M,O=[0,.33,.66,1].map(S=>{const F=Math.round(D*S),X=C(F);return`
            <line x1="${g.left}" y1="${X}" x2="${w-g.right}" y2="${X}"
                  stroke="var(--border-subtle)" stroke-dasharray="${S===0?"0":"3 4"}"/>
            <text x="${g.left-8}" y="${X+4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${F}</text>
        `}).join(""),_=Math.max(1,Math.ceil(v/6)),U=r.map((S,F)=>F!==0&&F!==v-1&&F%_!==0?"":`<text x="${k(F)}" y="${b-8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${hn(S.dateStr)}</text>`).join(""),G=C(L),B=C(q),R=Math.abs(B-G)>=15,H=`
        <line x1="${g.left}" y1="${B}" x2="${w-g.right}" y2="${B}"
              stroke="var(--sem-yellow)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>
        ${R?`<text x="${w-g.right}" y="${B-4}" text-anchor="end"
              font-size="9.5" font-weight="600" fill="var(--sem-yellow)">Giallo ${q}</text>`:""}
        <line x1="${g.left}" y1="${G}" x2="${w-g.right}" y2="${G}"
              stroke="var(--sem-green)" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.82"/>
        <text x="${w-g.right}" y="${G-5}" text-anchor="end"
              font-size="10" font-weight="600" fill="var(--sem-green)">Verde ${L} ${Ye(t.unit)}</text>
    `,A=t.color||"#BD7052";let T="";if(s==="bar"){const S=Math.max(6,Math.min(28,x/Math.max(v,1)*.62));T=r.map((F,X)=>{if(F.value===null)return"";const j=k(X),Q=C(F.value),he=Math.max(3,g.top+M-Q),ie=mn(ve(t,F.value),A);return`
                <rect class="chart-hit" data-idx="${X}"
                      x="${j-S/2}" y="${Q}" width="${S}" height="${he}"
                      rx="${Math.min(6,S/2)}" fill="${ie}" opacity="0.9"/>
            `}).join("")}else{const S=o.map((ie,Me)=>`${Me===0?"M":"L"}${k(ie.idx).toFixed(1)},${C(ie.value).toFixed(1)}`).join(" "),F=o[0],X=o[o.length-1],j=o.length>1?`${S} L${k(X.idx).toFixed(1)},${(g.top+M).toFixed(1)} L${k(F.idx).toFixed(1)},${(g.top+M).toFixed(1)} Z`:"",Q=`grad_${t.id.replace(/[^a-zA-Z0-9]/g,"")}`,he=o.map(ie=>{const Me=mn(ve(t,ie.value),A);return`
                <circle cx="${k(ie.idx)}" cy="${C(ie.value)}" r="5"
                        fill="var(--bg-canvas)" stroke="${Me}" stroke-width="2.8"/>
                <circle class="chart-hit" data-idx="${ie.idx}" cx="${k(ie.idx)}" cy="${C(ie.value)}"
                        r="16" fill="transparent" style="cursor:pointer"/>
            `}).join("");T=`
            <defs>
                <linearGradient id="${Q}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${A}" stop-opacity="0.26"/>
                    <stop offset="100%" stop-color="${A}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${j?`<path d="${j}" fill="url(#${Q})"/>`:""}
            ${o.length>1?`<path d="${S}" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:""}
            ${he}
        `}e.innerHTML=`
        <div class="chart-wrap">
            <svg class="chart-svg" viewBox="0 0 ${w} ${b}" role="img" aria-label="Grafico ${Ye(t.name)}">
                ${O}
                ${H}
                ${T}
                ${U}
            </svg>
            <div class="chart-tooltip hidden"></div>
        </div>
        <div class="chart-stats-grid">
            <div class="chart-stat">
                <div class="chart-stat-val">${je(h)} <small>${Ye(t.unit)}</small></div>
                <div class="chart-stat-lbl">Media (${l}g)</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${je(f)}</div>
                <div class="chart-stat-lbl">Minimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${je(y)}</div>
                <div class="chart-stat-lbl">Massimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${je(p)}</div>
                <div class="chart-stat-lbl">Totale</div>
            </div>
        </div>
    `;const N=e.querySelector(".chart-wrap"),E=e.querySelector(".chart-tooltip"),W=e.querySelector(".chart-svg"),Y=S=>{const F=r[S];if(!F||F.value===null)return;const X=W.getBoundingClientRect(),j=k(S)/w*X.width,Q=C(F.value)/b*X.height,he=X.width*.16,ie=X.height*.15,Me=Math.max(he,Math.min(X.width-he,j)),le=Math.max(ie,Q);E.innerHTML=`<strong>${hn(F.dateStr)}</strong> · ${je(F.value)} ${Ye(t.unit)}`,E.style.left=`${(Me/Math.max(1,X.width)*100).toFixed(2)}%`,E.style.top=`${(le/Math.max(1,X.height)*100).toFixed(2)}%`,E.classList.remove("hidden")};N.querySelectorAll(".chart-hit").forEach(S=>{const F=Number(S.dataset.idx);S.addEventListener("mouseenter",()=>Y(F)),S.addEventListener("pointerdown",X=>{X.stopPropagation(),Y(F)})}),N.addEventListener("mouseleave",()=>E.classList.add("hidden"))}function Ei(e,t){return t?e.type==="semaphore"?t.value_color||null:Se(e,t)&&ve(e,t.value_num)||null:null}function Si(e){if(!e)return;const t=d.selectedDate;e.querySelectorAll("[data-open-day]").forEach(a=>{a.classList.toggle("is-selected",a.dataset.openDay===t)})}function Ii(e){var t;!e||e>de()||(Ae({playAudio:!1}),(t=u.splitflap)==null||t.blur(),d.selectedDate=e,$("day"),$e("today"))}function Li(e,t,a){const i=de(),s=d.selectedDate,r=d.notesMap;return e?a.map(o=>{var l,c;return{iso:o.iso,day:o.day,month:d.historyMonth,wk:Ft[o.weekday],isOdd:o.day%2===1,isToday:o.isToday,isFuture:o.isFuture,isSelected:o.iso===s,hasNote:!!((c=(l=r.get(o.iso))==null?void 0:l.note)!=null&&c.trim())}}):t.map(o=>{var c,p;const l=dt(o);return{iso:o,day:l.getDate(),month:l.getMonth(),wk:Ft[l.getDay()],isOdd:l.getDate()%2===1,isToday:o===i,isFuture:o>i,isSelected:o===s,hasNote:!!((p=(c=r.get(o))==null?void 0:c.note)!=null&&p.trim())}})}function Ai(e,t){return d.categories.filter(a=>a.archived?e.some(i=>!i.isFuture&&Se(a,t.get(`${i.iso}::${a.id}`))):!0)}function Ci({isMonth:e,dayItems:t,entriesMap:a}){const i=Ai(t,a);if(i.length===0)return`<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;const s=e?`style="--m-days:${t.length}"`:"";return`
        <div class="hist-matrix ${e?"is-month":"is-7d"}" ${s} role="region" aria-label="${e?"Storico mensile":"Ultimi 7 giorni"}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${i.map(r=>`
                    <div class="hist-habit-name ${r.archived?"is-archived":""}" title="${z(r.name)}${r.archived?" (archiviata)":""}">
                        <span class="hist-habit-text">${z(r.name)}</span>
                    </div>
                `).join("")}
            </div>

            <div class="hist-days-area">
                <div class="hist-days-head">
                    ${t.map(r=>`
                            <button type="button"
                                    class="${["hist-day-btn",r.isToday?"is-today":"",r.isFuture?"is-future":"",r.isSelected?"is-selected":"",r.hasNote?"has-note":"",e?r.isOdd?"is-odd":"is-even":""].filter(Boolean).join(" ")}"
                                    data-open-day="${r.iso}"
                                    ${r.isFuture?"disabled":""}
                                    title="Apri ${r.day} ${Pt[r.month]} nell'Habitat"
                                    aria-label="Apri ${r.day} ${Pt[r.month]} nell'Habitat">
                                ${e?"":`<span class="hist-day-wk">${r.wk}</span>`}
                                <span class="hist-day-num">${r.day}</span>
                            </button>
                        `).join("")}
                </div>

                ${i.map(r=>`
                    <div class="hist-dot-row" aria-label="${z(r.name)}">
                        ${t.map(o=>{const l=o.isFuture?null:a.get(`${o.iso}::${r.id}`),c=o.isFuture?null:Ei(r,l);return`
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${o.isFuture?"is-future":c||"empty"}" aria-hidden="true"></span>
                                </span>
                            `}).join("")}
                    </div>
                `).join("")}
            </div>
        </div>
    `}function $i(e){const t=d.entriesMap,a=d.historyView==="month",i=de(),s=Ea(i,7),r=a?Aa(d.historyYear,d.historyMonth):[],o=a&&Ca(d.historyYear,d.historyMonth),l=Li(a,s,r),c=a?r.filter(f=>!f.isFuture).map(f=>f.iso):s,p=d.categories.filter(f=>f.type!=="numeric"?!1:f.archived?c.some(y=>Se(f,t.get(`${y}::${f.id}`))):!0),h=p.find(f=>f.id===d.chartCategoryId)||p[0]||null;if(h&&(d.chartCategoryId=h.id),e.innerHTML=`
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
                        <span class="hist-month-title">${Nn[d.historyMonth]} ${d.historyYear}</span>
                        ${o?"":'<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>'}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${o?"disabled":""}>›</button>
                </div>
            `:""}

            ${Ci({isMonth:a,dayItems:l,entriesMap:t})}
        </section>

        ${p.length>0?`
            <!-- SEZIONE 2: ANDAMENTO CATEGORIE A TEMPO (INTEGRATO SULLA PARETE) -->
            <section class="chart-section" aria-label="Andamento categorie a tempo">
                <span class="hist-section-kicker">Andamento tempo</span>
                <div class="chart-controls">
                    <select id="chart-cat-select" class="select chart-select">
                        ${p.map(f=>`<option value="${z(f.id)}" ${f.id===(h==null?void 0:h.id)?"selected":""}>${z(f.name)}${f.unit?` (${z(f.unit)})`:""}${f.archived?" · archiviata":""}</option>`).join("")}
                    </select>
                    <div class="segmented">
                        <button class="seg-btn ${d.chartType==="line"?"active":""}" data-chart-type="line">Linea</button>
                        <button class="seg-btn ${d.chartType==="bar"?"active":""}" data-chart-type="bar">Barre</button>
                    </div>
                </div>
                <div id="quant-chart-mount"></div>
            </section>
        `:""}
    `,p.length>0){const f=document.getElementById("quant-chart-mount");Mi(f,{category:h,dateSeries:c.length>0?c:s,entriesMap:t,chartType:d.chartType})}Ri(a)}function Ri(e){var a,i,s,r;document.querySelectorAll("#pane-history [data-hist-view]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.histView;l!==d.historyView&&(d.historyView=l,$("toggle-on"),ce())})}),(a=document.getElementById("hist-prev-month"))==null||a.addEventListener("click",()=>{At(-1)&&($("tick"),ce())}),(i=document.getElementById("hist-next-month"))==null||i.addEventListener("click",()=>{At(1)&&($("tick"),ce())}),(s=document.getElementById("hist-today-month"))==null||s.addEventListener("click",()=>{const o=new Date;d.historyYear=o.getFullYear(),d.historyMonth=o.getMonth(),$("day"),ce()});const t=e?document.getElementById("hist-section"):null;if(t){let o=0,l=0;t.addEventListener("touchstart",c=>{c.touches.length===1&&(o=c.touches[0].clientX,l=c.touches[0].clientY)},{passive:!0}),t.addEventListener("touchend",c=>{if(c.changedTouches.length!==1)return;const p=c.changedTouches[0].clientX-o,h=c.changedTouches[0].clientY-l;if(Math.abs(p)>=48&&Math.abs(p)>Math.abs(h)*1.45){const f=p>0?-1:1;At(f)&&($("tick"),ce())}},{passive:!0})}document.querySelectorAll("#pane-history [data-open-day]").forEach(o=>{o.addEventListener("click",()=>{o.disabled||Ii(o.dataset.openDay)})}),(r=document.getElementById("chart-cat-select"))==null||r.addEventListener("change",o=>{d.chartCategoryId=o.target.value,$("tick"),ce()}),document.querySelectorAll("#pane-history [data-chart-type]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.chartType;l!==d.chartType&&(d.chartType=l,$("toggle-on"),ce())})})}const gn=new TextEncoder,Di=(()=>{const e=new Uint32Array(256);for(let t=0;t<256;t++){let a=t;for(let i=0;i<8;i++)a=a&1?3988292384^a>>>1:a>>>1;e[t]=a>>>0}return e})();function _i(e){let t=4294967295;for(let a=0;a<e.length;a++)t=Di[(t^e[a])&255]^t>>>8;return(t^4294967295)>>>0}function ia(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function yn(e){let t=e+1,a="";for(;t>0;){const i=(t-1)%26;a=String.fromCharCode(65+i)+a,t=Math.floor((t-1)/26)}return a}function Bi(e){const t=[],a=[];let i=0;const s=0,r=23585;for(const w of e){const b=gn.encode(w.name),g=typeof w.content=="string"?gn.encode(w.content):w.content,x=_i(g),M=g.length,q=new Uint8Array(30+b.length),L=new DataView(q.buffer);L.setUint32(0,67324752,!0),L.setUint16(4,20,!0),L.setUint16(6,2048,!0),L.setUint16(8,0,!0),L.setUint16(10,s,!0),L.setUint16(12,r,!0),L.setUint32(14,x,!0),L.setUint32(18,M,!0),L.setUint32(22,M,!0),L.setUint16(26,b.length,!0),L.setUint16(28,0,!0),q.set(b,30),t.push(q,g);const I=new Uint8Array(46+b.length),D=new DataView(I.buffer);D.setUint32(0,33639248,!0),D.setUint16(4,20,!0),D.setUint16(6,20,!0),D.setUint16(8,2048,!0),D.setUint16(10,0,!0),D.setUint16(12,s,!0),D.setUint16(14,r,!0),D.setUint32(16,x,!0),D.setUint32(20,M,!0),D.setUint32(24,M,!0),D.setUint16(28,b.length,!0),D.setUint16(30,0,!0),D.setUint16(32,0,!0),D.setUint16(34,0,!0),D.setUint16(36,0,!0),D.setUint32(38,0,!0),D.setUint32(42,i,!0),I.set(b,46),a.push(I),i+=q.length+g.length}const o=i;let l=0;for(const w of a)l+=w.length;const c=new Uint8Array(22),p=new DataView(c.buffer);p.setUint32(0,101010256,!0),p.setUint16(4,0,!0),p.setUint16(6,0,!0),p.setUint16(8,e.length,!0),p.setUint16(10,e.length,!0),p.setUint32(12,l,!0),p.setUint32(16,o,!0),p.setUint16(20,0,!0);const h=o+l+c.length,f=new Uint8Array(h);let y=0;for(const w of t)f.set(w,y),y+=w.length;for(const w of a)f.set(w,y),y+=w.length;return f.set(c,y),f}function Fi(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`}function Pi({headers:e,rows:t}){const a=Math.max(1,e.length),i=t.length+1,r=`A1:${yn(a-1)}${i}`,l=e.map((f,y)=>{let w=String(f??"").length;for(let b=0;b<t.length;b++){const g=t[b][y],M=String(g&&typeof g=="object"?g.v??"":g??"").split(`
`)[0].length;M>w&&(w=M)}return Math.max(10,Math.min(44,w+4))}).map((f,y)=>`<col min="${y+1}" max="${y+1}" width="${f}" customWidth="1"/>`).join(""),c=(f,y,w)=>{const b=`${yn(f)}${y}`;if(w==null||w==="")return"";const g=typeof w=="object",x=g?w.v:w;if(x==null||x==="")return"";const M=g&&Number.isInteger(w.s)?w.s:0;if(typeof x=="number"&&Number.isFinite(x)){const I=g&&Number.isInteger(w.s)?w.s:3;return`<c r="${b}" s="${I}"><v>${x}</v></c>`}const q=ia(String(x)),L=/^\s|\s$|\n/.test(String(x))?' xml:space="preserve"':"";return`<c r="${b}" t="inlineStr" s="${M}"><is><t${L}>${q}</t></is></c>`},p=e.map((f,y)=>c(y,1,{v:String(f??""),s:1})).join(""),h=t.map((f,y)=>{const w=y+2,b=f.map((g,x)=>c(x,w,g)).join("");return`<row r="${w}">${b}</row>`}).join("");return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${r}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${l}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${p}</row>
    ${h}
  </sheetData>
  <autoFilter ref="${r}"/>
</worksheet>`}function Oi({sheetName:e="Oneto",headers:t=[],rows:a=[]}={}){const i=ia(String(e||"Oneto").replace(/[:\\/?*[\]]/g,"").slice(0,31)||"Oneto"),s=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`,r=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${i}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;return Bi([{name:"[Content_Types].xml",content:s},{name:"_rels/.rels",content:r},{name:"xl/workbook.xml",content:o},{name:"xl/_rels/workbook.xml.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`},{name:"xl/styles.xml",content:Fi()},{name:"xl/worksheets/sheet1.xml",content:Pi({headers:t,rows:a})}])}function Ni(e){const t=Oi(e);return new Blob([t],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}const me={onReloadUserState:null,onSignedOut:null};let et=null;function qi(e){Object.assign(me,e)}const Wi={green:{v:"Verde",s:4},yellow:{v:"Giallo",s:5},red:{v:"Rosso",s:6}};function zi(){const e=d.entriesMap,t=d.notesMap,a=[...new Set([...d.entries.map(l=>l.entry_date),...d.notes.map(l=>l.entry_date)])].sort().reverse(),i=d.categories.filter(l=>!l.archived||a.some(c=>Se(l,e.get(`${c}::${l.id}`)))),s=["Data","Giorno",...i.map(l=>{const c=l.type==="numeric"&&l.unit?`${l.name} (${l.unit})`:l.name;return l.archived?`${c} [arch.]`:c}),"Nota"],r=a.map(l=>{var y;const c=dt(l),p=On[c.getDay()]||"",h=i.map(w=>{const b=e.get(`${l}::${w.id}`);if(!b)return null;if(w.type==="semaphore")return Wi[b.value_color]||null;const g=b.value_num!==null&&b.value_num!==void 0?Number(b.value_num):NaN;return Number.isFinite(g)&&g>0?{v:g,s:3}:null}),f=(((y=t.get(l))==null?void 0:y.note)||"").trim();return[{v:l,s:2},{v:p,s:2},...h,f?{v:f,s:0}:null]}),o=Ni({sheetName:"Oneto",headers:s,rows:r});Fa(o,`oneto-${d.profile.slug}-${de()}.xlsx`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),$("confirm"),be("Tabella Excel esportata.")}function vn(e){const t=e.type==="numeric"?He(e):null;return`${e.type==="semaphore"?"Semaforo":`A tempo (${z(e.unit||"min")} · G ${t.yellowMin} · V ${t.greenMin})`} · ${e.frequency==="daily"?"Quotidiana":"Flessibile"}`}function Xi(e){et&&(et(),et=null);const t=d.settings,a=J(),i=zn(),s=!!d.showArchivedSettings&&i.length>0,r=f=>`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f}</svg>`,o='<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>',l=r('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'),c=r('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),p=r('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),h=r('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');e.innerHTML=`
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
                    ${a.map((f,y)=>`
                        <div class="cat-manage-item" data-cat-id="${z(f.id)}" data-idx="${y}" role="listitem">
                            ${a.length>1?`
                                <button type="button" class="cat-drag-handle"
                                        data-drag-handle="1"
                                        aria-label="Trascina ${z(f.name)} per riordinare"
                                        title="Trascina per riordinare">${o}</button>
                            `:""}
                            <div class="cat-manage-info">
                                <div class="cat-manage-title">${z(f.name)}</div>
                                <div class="cat-manage-sub">${vn(f)}</div>
                            </div>
                            <div class="cat-manage-actions">
                                <button type="button" class="mini-icon-btn" data-edit-cat-id="${z(f.id)}" title="Modifica" aria-label="Modifica ${z(f.name)}">${p}</button>
                                <button type="button" class="mini-icon-btn" data-archive-cat-id="${z(f.id)}" title="Archivia" aria-label="Archivia ${z(f.name)}">${l}</button>
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${z(f.id)}" title="Elimina" aria-label="Elimina ${z(f.name)}">${h}</button>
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
                            ${i.map(f=>`
                                <div class="cat-manage-item is-archived" role="listitem">
                                    <div class="cat-manage-info">
                                        <div class="cat-manage-title">${z(f.name)}</div>
                                        <div class="cat-manage-sub">${vn(f)}</div>
                                    </div>
                                    <div class="cat-manage-actions">
                                        <button type="button" class="restore-cat-btn" data-restore-cat-id="${z(f.id)}" aria-label="Ripristina ${z(f.name)}">
                                            ${c}
                                            <span>Ripristina</span>
                                        </button>
                                        <button type="button" class="mini-icon-btn danger" data-del-cat-id="${z(f.id)}" title="Elimina definitivamente" aria-label="Elimina ${z(f.name)}">${h}</button>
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
                <button id="set-theme-switch" class="switch ${t.theme!=="light"?"on":""}" role="switch" aria-checked="${t.theme!=="light"}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Suoni discreti</div>
                    <div class="toggle-sub">Suoni e vibrazioni leggere al tocco</div>
                </div>
                <button id="set-sound-switch" class="switch ${t.sound_enabled?"on":""}" role="switch" aria-checked="${t.sound_enabled}"></button>
            </div>

            <div class="toggle-row">
                <div>
                    <div class="toggle-title">Dettagli tecnici parete</div>
                    <div class="toggle-sub">Mostra codici e quote sull'habitat</div>
                </div>
                <button id="set-tech-marks-switch" class="switch ${nt()?"on":""}" role="switch" aria-checked="${nt()}"></button>
            </div>
        </section>

        <!-- SEZIONE 3: PROFILO & DATI -->
        <section class="settings-section" aria-label="Profilo e dati">
            <h3 class="settings-kicker">Profilo & Dati</h3>

            <div class="settings-account-row">
                <div class="settings-account-info">
                    <span class="profile-dot" style="background:${z(d.profile.avatar_color||"#BD7052")}">
                        ${z(d.profile.display_name.charAt(0).toUpperCase())}
                    </span>
                    <div>
                        <div class="settings-account-name">${z(d.profile.display_name)}</div>
                        <div class="settings-account-ver">v${ge.APP_VERSION} · schema ${ge.SCHEMA_VERSION}</div>
                    </div>
                </div>
                <button id="settings-logout-btn" class="btn btn-danger btn-sm">Cambia profilo</button>
            </div>

            <div class="actions-grid settings-data-actions">
                <button id="export-excel-btn" class="btn btn-recessed btn-sm">Esporta Excel (.xlsx)</button>
            </div>
        </section>
    `,Hi()}async function bn(e){var o;const a=((o=J()[d.activeCategoryIndex])==null?void 0:o.id)||null,i=zn(),s=[...e,...i].map((l,c)=>({...l,sort_order:c+1})),r=d.categories;if(d.categories=s,a){const l=e.findIndex(c=>c.id===a);l>=0&&(d.activeCategoryIndex=l)}ce();try{await $n(d.user.id,d.categories)}catch{d.categories=r,ce(),$("warning"),be("Impossibile salvare il nuovo ordine.")}}async function wn(e,t){var h;const a=d.categories.find(f=>f.id===e);if(!a||!!a.archived===t)return;const i=d.categories,r=((h=J()[d.activeCategoryIndex])==null?void 0:h.id)||null,o={...a,archived:t},l=d.categories.filter(f=>f.id!==e&&!f.archived),c=d.categories.filter(f=>f.id!==e&&!!f.archived);t?c.unshift(o):l.push(o);const p=[...l,...c].map((f,y)=>({...f,sort_order:y+1}));if(d.categories=p,r&&r!==e){const f=l.findIndex(y=>y.id===r);d.activeCategoryIndex=f>=0?f:Math.max(0,Math.min(d.activeCategoryIndex,l.length-1))}else d.activeCategoryIndex=Math.max(0,Math.min(d.activeCategoryIndex,l.length-1));c.length===0&&(d.showArchivedSettings=!1),$(t?"toggle-off":"confirm"),ce();try{const f=p.find(y=>y.id===e)||o;await Cn(d.user.id,f),await $n(d.user.id,p),be(t?`"${a.name}" archiviata. Lo storico resta intatto.`:`"${a.name}" ripristinata nell'Habitat.`)}catch{d.categories=i,ce(),$("warning"),be("Errore di sincronizzazione con Supabase.")}}function Ui(e){if(!e)return;const t=Array.from(e.querySelectorAll(".cat-manage-item"));if(t.length<=1)return;t.forEach((s,r)=>{const o=s.querySelector("[data-drag-handle]");o==null||o.addEventListener("keydown",async l=>{if(l.key!=="ArrowUp"&&l.key!=="ArrowDown")return;l.preventDefault();const c=l.key==="ArrowUp"?-1:1,p=r+c,h=J();if(p<0||p>=h.length)return;const f=[...h];[f[r],f[p]]=[f[p],f[r]],$("drag-step"),await bn(f)})});let a=null;const i=s=>{var k,C,O;if(s.pointerType==="mouse"&&s.button!==0)return;const r=(C=(k=s.target).closest)==null?void 0:C.call(k,"[data-drag-handle]");if(!r)return;const o=r.closest(".cat-manage-item");if(!o)return;const l=Array.from(e.querySelectorAll(".cat-manage-item")),c=l.indexOf(o);if(c<0||l.length<=1)return;s.preventDefault();try{(O=r.setPointerCapture)==null||O.call(r,s.pointerId)}catch{}const p=l.map(_=>_.getBoundingClientRect()),h=p[c].height||54,f=p.map(_=>_.top+_.height/2),y=s.clientY,w=p[0].top-p[c].top-8,b=p[p.length-1].bottom-p[c].bottom+8;e.classList.add("is-reordering"),o.classList.add("is-dragging"),$("drag-grab");let g=c,x=0,M=null;const q=()=>{if(M=null,!a)return;const _=Math.max(w,Math.min(b,x));o.style.transform=`translate3d(0, ${_.toFixed(1)}px, 0) scale(1.015)`;const U=f[c]+_;let G=c;if(_<0)for(let B=c-1;B>=0;B--)U<f[B]&&(G=B);else if(_>0)for(let B=c+1;B<f.length;B++)U>f[B]&&(G=B);if(G!==g){g=G,$("drag-step");for(let B=0;B<l.length;B++){if(B===c)continue;let R=0;c<g&&B>c&&B<=g?R=-h:c>g&&B>=g&&B<c&&(R=h),l[B].style.transform=R?`translate3d(0, ${R.toFixed(1)}px, 0)`:""}}},L=_=>{!a||_.pointerId!==a.pointerId||(_.preventDefault(),x=_.clientY-y,M||(M=requestAnimationFrame(q)))},I=async(_=!1)=>{var G;if(!a)return;const U=g;M&&(cancelAnimationFrame(M),M=null),window.removeEventListener("pointermove",L),window.removeEventListener("pointerup",D),window.removeEventListener("pointercancel",v);try{(G=r.releasePointerCapture)==null||G.call(r,a.pointerId)}catch{}a=null,et=null,e.classList.remove("is-reordering"),o.classList.remove("is-dragging");for(const B of l)B.style.transform="";if(!_&&U!==c){const B=J();if(c<B.length&&U<B.length){const R=[...B],[H]=R.splice(c,1);R.splice(U,0,H),$("drag-drop"),await bn(R)}}},D=_=>{!a||_.pointerId!==a.pointerId||I(!1)},v=_=>{!a||_.pointerId!==a.pointerId||I(!0)};a={pointerId:s.pointerId},et=()=>I(!0),window.addEventListener("pointermove",L,{passive:!1}),window.addEventListener("pointerup",D),window.addEventListener("pointercancel",v)};e.addEventListener("pointerdown",i)}function Hi(){var i,s,r,o;(i=document.getElementById("add-cat-btn"))==null||i.addEventListener("click",()=>{$("action"),xn(null)}),Ui(document.getElementById("active-cats-list")),document.querySelectorAll("#pane-settings [data-edit-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(p=>p.id===l.dataset.editCatId);c&&($("action"),xn(c))})}),document.querySelectorAll("#pane-settings [data-archive-cat-id]").forEach(l=>{l.addEventListener("click",()=>{wn(l.dataset.archiveCatId,!0)})}),document.querySelectorAll("#pane-settings [data-restore-cat-id]").forEach(l=>{l.addEventListener("click",()=>{wn(l.dataset.restoreCatId,!1)})}),(s=document.getElementById("toggle-archived-btn"))==null||s.addEventListener("click",()=>{d.showArchivedSettings=!d.showArchivedSettings,$(d.showArchivedSettings?"toggle-on":"toggle-off"),ce()}),document.querySelectorAll("#pane-settings [data-del-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=d.categories.find(p=>p.id===l.dataset.delCatId);c&&($("warning"),Gi({title:`Elimina "${c.name}"`,message:"Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.",confirmLabel:"Elimina",danger:!0,onConfirm:async()=>{var p;$("clear"),await ha(d.user.id,c.id),await((p=me.onReloadUserState)==null?void 0:p.call(me)),ce(),be("Abitudine eliminata.")}}))})});const e=document.getElementById("set-theme-switch");e==null||e.addEventListener("click",async()=>{const l=d.settings.theme==="light"?"dark":"light",c=l!=="light";d.settings.theme=l,Xn(l),e.classList.toggle("on",c),e.setAttribute("aria-checked",String(c)),$(c?"toggle-on":"toggle-off");try{await Bt(d.user.id,{theme:l})}catch{}});const t=document.getElementById("set-sound-switch");t==null||t.addEventListener("click",async()=>{const l=!d.settings.sound_enabled;d.settings.sound_enabled=l,t.classList.toggle("on",l),t.setAttribute("aria-checked",String(l)),l&&$("toggle-on");try{await Bt(d.user.id,{sound_enabled:l})}catch{}});const a=document.getElementById("set-tech-marks-switch");a==null||a.addEventListener("click",()=>{const l=!nt();Ra(l),a.classList.toggle("on",l),a.setAttribute("aria-checked",String(l)),$(l?"toggle-on":"toggle-off")}),(r=document.getElementById("settings-logout-btn"))==null||r.addEventListener("click",async()=>{var l;$("action"),await xa(),d.authenticated=!1,d.user=null,d.profile=null,d.profiles=await va(),(l=me.onSignedOut)==null||l.call(me)}),(o=document.getElementById("export-excel-btn"))==null||o.addEventListener("click",zi)}function xn(e){const t=se.modalBox;if(!t)return;const a=!!e,i=e||{id:`cat_${Date.now()}`,name:"",icon:"●",type:"semaphore",frequency:"daily",unit:"min",quick_chips:[15,30],target:30,color:"#BD7052",sort_order:J().length+1,archived:!1},{yellowMin:s,greenMin:r}=He(i);t.innerHTML=`
        <div class="modal-header">
            <h3>${a?"Modifica abitudine":"Nuova abitudine"}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome (max ${Lt} caratteri)</label>
                <input id="cat-name" class="input" required maxlength="${Lt}" value="${z(i.name)}" placeholder="Es. Lettura">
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
                        <input id="cat-target-green" class="input" type="number" min="2" step="any" value="${r}" placeholder="30">
                    </div>
                </div>

                <div class="target-preview" id="cat-target-preview"></div>

                <div class="field-row">
                    <div class="field">
                        <label for="cat-unit">Unità di misura</label>
                        <input id="cat-unit" class="input" value="${z(i.unit||"min")}" placeholder="min, ore, pag">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${z(i.color||"#BD7052")}">
                    </div>
                </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:16px">
                <button type="button" id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Salva</button>
            </div>
        </form>
    `,Vt();const o=document.getElementById("cat-type"),l=document.getElementById("quant-extra-fields"),c=document.getElementById("cat-target-yellow"),p=document.getElementById("cat-target-green"),h=document.getElementById("cat-unit"),f=document.getElementById("cat-target-preview"),y=()=>{if(!f)return;const w=Math.max(1,Number(c==null?void 0:c.value)||15),b=Math.max(w+1,Number(p==null?void 0:p.value)||w*2),g=z(((h==null?void 0:h.value)||"min").trim()||"min");f.innerHTML=`
            <span class="target-band"><i class="target-dot red"></i>&lt; ${w} ${g}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${w}–${b-1} ${g}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${b} ${g}</span>
        `};y(),o.addEventListener("change",()=>{l.classList.toggle("hidden",o.value!=="numeric"),$("tick")}),c==null||c.addEventListener("input",y),p==null||p.addEventListener("input",y),h==null||h.addEventListener("input",y),document.getElementById("modal-close-btn").addEventListener("click",ke),document.getElementById("modal-cancel-btn").addEventListener("click",ke),document.getElementById("cat-form").addEventListener("submit",async w=>{var I;w.preventDefault();const b=o.value==="numeric",g=Number(c.value),x=Number(p.value),M=Number.isFinite(g)&&g>=1?g:15,q=Number.isFinite(x)&&x>M?x:M+Ne,L={id:i.id,name:document.getElementById("cat-name").value.trim().slice(0,Lt),icon:i.icon||"●",type:o.value,frequency:document.getElementById("cat-freq").value,unit:b?h.value.trim()||"min":"",step:b?Ne:1,target:b?q:null,color:document.getElementById("cat-color").value||"#BD7052",quick_chips:b?[M,q]:[],sort_order:i.sort_order,archived:!!i.archived};ke(),$("confirm"),await Cn(d.user.id,L),await((I=me.onReloadUserState)==null?void 0:I.call(me)),ce(),be(a?"Abitudine aggiornata.":"Abitudine aggiunta.")})}function Gi({title:e,message:t,confirmLabel:a="Conferma",danger:i=!1,onConfirm:s}){const r=se.modalBox;r&&(r.innerHTML=`
        <div class="modal-header">
            <h3>${z(e)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${z(t)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${i?"btn-danger":"btn-primary"}" style="flex:1">${z(a)}</button>
        </div>
    `,Vt(),document.getElementById("modal-close-btn").addEventListener("click",ke),document.getElementById("modal-cancel-btn").addEventListener("click",ke),document.getElementById("modal-confirm-btn").addEventListener("click",async()=>{ke(),await s()}))}ii({mountHabitat:gi,updateHabitat:oe,teardownHabitat:mi,flushHabitatNote:Ae,renderHistory:$i,syncHistorySelectedDay:Si,renderSettings:Xi});qi({onReloadUserState:en,onSignedOut:()=>kt()});Ba();function kn(e,t=12e3,a="Timeout connessione a Supabase."){let i=null;return Promise.race([e.finally(()=>clearTimeout(i)),new Promise((s,r)=>{i=setTimeout(()=>r(new Error(a)),t)})])}async function sa(){var e;if(typeof window<"u"&&(window.__onetoBooted=!0),_a(),!Tn()){Vi();return}try{const t=await kn(ya(),12e3,"Supabase non risponde. Controlla la connessione e riprova.");t.authenticated?(d.authenticated=!0,d.user=t.user,d.profile=t.profile,await kn(en(),12e3,"Caricamento dati troppo lento. Riprova."),jn()):(d.authenticated=!1,d.profiles=t.profiles,kt())}catch(t){console.error(t),document.body.classList.remove("mode-habitat");const a=se.rootEl;if(!a)return;a.classList.remove("has-shell"),a.innerHTML=`
            <div class="login-screen">
                <div class="login-hero">
                    ${Tt(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${z(t.message||"Impossibile raggiungere Supabase.")}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `,(e=document.getElementById("retry-boot-btn"))==null||e.addEventListener("click",sa)}}async function en(){const e=await An(d.user.id);d.settings=e.settings,d.categories=e.categories,d.entries=e.entries,d.notes=e.notes,$a(),Xn(d.settings.theme);const t=J();d.activeCategoryIndex>=t.length&&(d.activeCategoryIndex=Math.max(0,t.length-1));const a=t.find(i=>i.type==="numeric")||d.categories.find(i=>i.type==="numeric");(!d.chartCategoryId||!d.categories.some(i=>i.id===d.chartCategoryId))&&(d.chartCategoryId=a?a.id:null)}function Vi(){document.body.classList.remove("mode-habitat");const e=se.rootEl;e&&(e.classList.remove("has-shell"),e.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Tt(100)}
                <h1>Oneto</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `)}function kt(e=""){Yn(),document.body.classList.remove("mode-habitat");const t=se.rootEl;if(!t)return;t.classList.remove("has-shell");const a=d.profiles.find(s=>s.slug===d.selectedLoginSlug)||null;t.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Tt(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${d.profiles.map(s=>`
                    <button class="profile-card ${s.slug===d.selectedLoginSlug?"selected":""}"
                            data-slug="${z(s.slug)}">
                        <div class="profile-avatar-lg" style="background:${z(s.avatar_color)}">
                            ${z(s.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${z(s.display_name)}</div>
                        <span class="status-badge ${s.activated?"":"new"}">
                            ${s.activated?"Accedi":"Primo accesso"}
                        </span>
                    </button>
                `).join("")}
            </div>

            ${a?Yi(a,e):""}
        </div>
    `,t.querySelectorAll(".profile-card").forEach(s=>{s.addEventListener("click",()=>{d.selectedLoginSlug=s.dataset.slug,kt(),setTimeout(()=>{var r;return(r=document.getElementById("auth-password"))==null?void 0:r.focus()},50)})});const i=document.getElementById("auth-form");i&&a&&i.addEventListener("submit",async s=>{var c;s.preventDefault();const r=document.getElementById("auth-submit-btn"),o=document.getElementById("auth-password").value,l=((c=document.getElementById("auth-confirm"))==null?void 0:c.value)||"";r.disabled=!0,r.textContent="Accesso in corso…";try{const p=a.activated?await wa(a.slug,o):await ba(a.slug,o,l);d.authenticated=!0,d.user=p.user,d.profile=p.profile,d.selectedLoginSlug=null,await en(),jn(),be(`Bentornato, ${d.profile.display_name}`)}catch(p){kt(p.message)}})}function Yi(e,t){const a=!e.activated;return`
        <form id="auth-form" class="auth-panel">
            <h2>${a?`Ciao ${z(e.display_name)}`:`Bentornato, ${z(e.display_name)}`}</h2>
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

            ${t?`<div class="error-text">${z(t)}</div>`:""}

            <button id="auth-submit-btn" type="submit" class="btn btn-primary btn-block">
                ${a?"Attiva profilo ed entra":"Entra"}
            </button>
        </form>
    `}sa();
