(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const pe={APP_NAME:"Oneto",APP_VERSION:"1.0.0",SCHEMA_VERSION:2,SUPABASE_URL:"https://orgkaqcxqgrxmcvvatxc.supabase.co",SUPABASE_ANON_KEY:"sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO",INTERNAL_EMAIL_DOMAIN:"oneto.local"};function vn(){return pe.SUPABASE_URL.startsWith("https://")&&!pe.SUPABASE_URL.includes("INSERISCI_QUI")&&!0&&pe.SUPABASE_ANON_KEY.length>20&&!pe.SUPABASE_ANON_KEY.includes("INSERISCI_QUI")}const aa=[{id:"cat_sonno",name:"Sonno & Riposo",icon:"🌙",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#818CF8",sort_order:1},{id:"cat_energia",name:"Energia & Focus",icon:"⚡",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#F59E0B",sort_order:2},{id:"cat_alimentazione",name:"Alimentazione",icon:"🥗",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#34D399",sort_order:3},{id:"cat_lettura",name:"Lettura / Studio",icon:"📖",type:"numeric",frequency:"daily",unit:"min",step:5,quick_chips:[15,30],target:30,color:"#60A5FA",sort_order:4},{id:"cat_sport",name:"Sport / Movimento",icon:"🏃",type:"numeric",frequency:"flexible",unit:"min",step:5,quick_chips:[20,45],target:45,color:"#46B882",sort_order:5},{id:"cat_tempo_me",name:"Tempo per me",icon:"🌿",type:"semaphore",frequency:"flexible",unit:"",step:1,quick_chips:[],target:null,color:"#D98A6C",sort_order:6}],bn=pe.SCHEMA_VERSION,Ot="__arch__:",tt={schema_version:bn,theme:"light",sound_enabled:!0,reminder_enabled:!0,reminder_time:"21:30",reminder_personality:"gentile",demo_active:!1};function Ge(e){const t=(e==null?void 0:e.target)!==null&&(e==null?void 0:e.target)!==void 0&&(e==null?void 0:e.target)!==""&&Number.isFinite(Number(e.target))&&Number(e.target)>0?Number(e.target):null,a=Array.isArray(e==null?void 0:e.quick_chips)?e.quick_chips.map(Number).filter(r=>Number.isFinite(r)&&r>0):[];let i=t,s=null;return a.length===2&&a[0]<a[1]&&(s=a[0],i===null&&(i=a[1])),i===null&&(i=30),(s===null||s>=i)&&(s=Math.max(1,Math.round(i*.5))),{yellowMin:s,greenMin:i}}function ve(e,t){if(t==null||t==="")return null;const a=Number(t);if(!Number.isFinite(a)||a<=0)return null;const{yellowMin:i,greenMin:s}=Ge(e);return a>=s?"green":a>=i?"yellow":"red"}function nt(e,t=0){const a=e.type==="numeric"?"numeric":"semaphore",i=e.frequency==="flexible"?"flexible":"daily",s=a==="numeric"?5:1,{yellowMin:r,greenMin:o}=a==="numeric"?Ge(e):{yellowMin:null,greenMin:null},u=String(e.icon||"").trim(),c=u.startsWith(Ot),f=c?u.slice(Ot.length).trim():u,h=typeof e.archived=="boolean"?e.archived:c;return{id:String(e.id||`cat_${Date.now()}_${t}`),name:String(e.name||"Nuova abitudine").trim(),icon:f||(a==="numeric"?"📊":"●"),type:a,frequency:i,unit:a==="numeric"?String(e.unit||"min").trim():"",step:s,quick_chips:a==="numeric"?[r,o]:[],target:a==="numeric"?o:null,color:String(e.color||"#60A5FA"),sort_order:Number.isFinite(Number(e.sort_order))?Number(e.sort_order):t+1,archived:h}}const Jt={1:e=>(e.settings={...tt,...e.settings||{},schema_version:1},e.categories=(e.categories||[]).map((t,a)=>nt(t,a)).sort((t,a)=>t.sort_order-a.sort_order),e),2:e=>(e.categories=(e.categories||[]).map((t,a)=>nt(t,a)).sort((t,a)=>t.sort_order-a.sort_order),e.settings={...tt,...e.settings||{},schema_version:2},e)};function wn(e){const t={settings:{...tt,...e.settings||{}},categories:Array.isArray(e.categories)?[...e.categories]:[],entries:Array.isArray(e.entries)?[...e.entries]:[],notes:Array.isArray(e.notes)?[...e.notes]:[]};let i=Number(t.settings.schema_version)||0,s=!1;for(;i<bn;){const r=i+1;typeof Jt[r]=="function"&&Jt[r](t),i=r,t.settings.schema_version=i,s=!0}return t.categories=t.categories.map((r,o)=>nt(r,o)).sort((r,o)=>r.sort_order-o.sort_order),{state:t,migrated:s}}function ia(e){var r;if(!e||typeof e!="object")throw new Error("File di backup non valido.");const t=Array.isArray(e.categories)?e.categories:[],a=Array.isArray(e.entries)?e.entries:[],i=Array.isArray(e.notes)?e.notes:[],{state:s}=wn({settings:{...tt,...e.settings||{},schema_version:Number(e.schema_version||((r=e.settings)==null?void 0:r.schema_version)||1)},categories:t,entries:a.filter(o=>o&&o.entry_date&&o.category_id).map(o=>({entry_date:String(o.entry_date).slice(0,10),category_id:String(o.category_id),value_color:["red","yellow","green"].includes(o.value_color)?o.value_color:null,value_num:o.value_num!==null&&o.value_num!==void 0&&o.value_num!==""?Number(o.value_num):null,is_demo:!!o.is_demo})),notes:i.filter(o=>o&&o.entry_date&&typeof o.note=="string").map(o=>({entry_date:String(o.entry_date).slice(0,10),note:o.note,is_demo:!!o.is_demo}))});return s}let $t=null,ht=null;function sa(e){if(!e)return!1;const t=String(e.message||"").toLowerCase();return e.code==="PGRST204"||t.includes("archived")&&(t.includes("column")||t.includes("schema"))}function oa(e,t,a,i){const s=nt(t,a);if(i)return{user_id:e,...s};const{archived:r,...o}=s;return{user_id:e,...o,icon:r?`${Ot}${s.icon}`:s.icon}}async function Tt(e,t,a,{single:i=!1,ignoreDuplicates:s=!1}={}){const r=ht!==!1,o=f=>a.map((h,p)=>oa(t,h,h.sort_order??p,f)),u=async f=>{const h=i?o(f)[0]:o(f);let p=e.from("categories").upsert(h,{onConflict:"user_id,id",...s?{ignoreDuplicates:!0}:{}});return i&&(p=p.select().single()),p};let c=await u(r);if(c.error&&r&&sa(c.error)?(ht=!1,c=await u(!1)):!c.error&&r&&(ht=!0),c.error)throw c.error;return c.data}function de(){if(!vn())throw new Error("Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.");if(!$t){if(!window.supabase||typeof window.supabase.createClient!="function")throw new Error("SDK Supabase non caricato. Verifica la connessione internet.");$t=window.supabase.createClient(pe.SUPABASE_URL,pe.SUPABASE_ANON_KEY,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})}return $t}async function xn(){const e=de(),{data:t,error:a}=await e.rpc("get_public_profiles");if(a)throw a;return t||[]}async function ra(e,t){const a=de(),{data:i,error:s}=await a.auth.signUp({email:e,password:t});if(s)throw s;return i}async function kn(e,t){const a=de(),{data:i,error:s}=await a.auth.signInWithPassword({email:e,password:t});if(s)throw s;return i}async function la(e){const t=de(),{data:a,error:i}=await t.rpc("activate_profile",{p_slug:e});if(i)throw i;return Array.isArray(a)?a[0]:a}async function ca(){const e=de(),{data:t,error:a}=await e.auth.getSession();if(a)throw a;return t.session}async function Tn(e){const t=de(),{data:a,error:i}=await t.from("app_profiles").select("slug, display_name, avatar_color, activated").eq("user_id",e).maybeSingle();if(i)throw i;return a}async function da(){const e=de(),{error:t}=await e.auth.signOut();if(t)throw t}async function Mn(e){const t=de(),{error:a}=await t.from("user_settings").upsert({user_id:e,...tt,updated_at:new Date().toISOString()},{onConflict:"user_id",ignoreDuplicates:!0});if(a)throw a;const{count:i,error:s}=await t.from("categories").select("id",{count:"exact",head:!0}).eq("user_id",e);if(s)throw s;(!i||i===0)&&await Tt(t,e,aa,{ignoreDuplicates:!0})}async function Sn(e){const t=de(),[a,i,s,r]=await Promise.all([t.from("user_settings").select("*").eq("user_id",e).maybeSingle(),t.from("categories").select("*").eq("user_id",e).order("sort_order",{ascending:!0}),t.from("daily_entries").select("*").eq("user_id",e).order("entry_date",{ascending:!1}),t.from("daily_notes").select("*").eq("user_id",e).order("entry_date",{ascending:!1})]);if(a.error)throw a.error;if(i.error)throw i.error;if(s.error)throw s.error;if(r.error)throw r.error;if(!a.data)return await Mn(e),Sn(e);Array.isArray(i.data)&&i.data.length>0&&(ht=Object.prototype.hasOwnProperty.call(i.data[0],"archived"));const{state:o,migrated:u}=wn({settings:a.data,categories:i.data||[],entries:s.data||[],notes:r.data||[]});if(u)try{await vt(e,{schema_version:o.settings.schema_version})}catch(c){console.warn("Aggiornamento schema_version rimandato:",c)}return o}async function vt(e,t){const a=de(),{data:i,error:s}=await a.from("user_settings").upsert({user_id:e,...t,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select().single();if(s)throw s;return i}async function En(e,t){const a=de(),i=await Tt(a,e,[t],{single:!0});return nt(i,i.sort_order)}async function Ln(e,t){const a=de(),i=t.map((s,r)=>({...s,sort_order:r+1}));await Tt(a,e,i)}async function ua(e,t){const a=de(),{error:i}=await a.from("categories").delete().eq("user_id",e).eq("id",t);if(i)throw i}async function fa(e,{entry_date:t,category_id:a,value_color:i=null,value_num:s=null,is_demo:r=!1}){const o=de(),{data:u,error:c}=await o.from("daily_entries").upsert({user_id:e,entry_date:t,category_id:a,value_color:i,value_num:s,is_demo:r,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date,category_id"}).select().single();if(c)throw c;return u}async function pa(e,t,a){const i=de(),{error:s}=await i.from("daily_entries").delete().eq("user_id",e).eq("entry_date",t).eq("category_id",a);if(s)throw s}async function In(e,t,a,i=!1){const s=de(),r=a.trim();if(!r){const{error:c}=await s.from("daily_notes").delete().eq("user_id",e).eq("entry_date",t);if(c)throw c;return null}const{data:o,error:u}=await s.from("daily_notes").upsert({user_id:e,entry_date:t,note:r,is_demo:i,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date"}).select().single();if(u)throw u;return o}async function ha(e,t){const a=de();await vt(e,t.settings),t.categories.length>0&&await Tt(a,e,t.categories);const i=new Set(t.categories.map(r=>r.id)),s=t.entries.filter(r=>i.has(r.category_id));if(s.length>0){const r=s.map(u=>({user_id:e,entry_date:u.entry_date,category_id:u.category_id,value_color:u.value_color,value_num:u.value_num,is_demo:!!u.is_demo,updated_at:new Date().toISOString()})),{error:o}=await a.from("daily_entries").upsert(r,{onConflict:"user_id,entry_date,category_id"});if(o)throw o}if(t.notes.length>0){const r=t.notes.map(u=>({user_id:e,entry_date:u.entry_date,note:u.note,is_demo:!!u.is_demo,updated_at:new Date().toISOString()})),{error:o}=await a.from("daily_notes").upsert(r,{onConflict:"user_id,entry_date"});if(o)throw o}}function An(e){return`${String(e).trim().toLowerCase()}@${pe.INTERNAL_EMAIL_DOMAIN}`}async function ma(){const e=await ca();if(!e||!e.user)return{authenticated:!1,profiles:await xn()};let t=await Tn(e.user.id);if(!t){const a=(e.user.email||"Utente").split("@")[0];t={slug:a,display_name:a.charAt(0).toUpperCase()+a.slice(1),avatar_color:"#D98A6C",activated:!0}}return{authenticated:!0,user:e.user,profile:t}}async function ga(){return xn()}async function ya(e,t,a){if(!t||t.length<6)throw new Error("La password deve avere almeno 6 caratteri.");if(t!==a)throw new Error("Le due password non coincidono.");const i=An(e);let s;try{s=await ra(i,t)}catch(o){if(o.message&&o.message.toLowerCase().includes("already registered"))s=await kn(i,t);else throw new Error($n(o))}if(!(s!=null&&s.user))throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');const r=await la(e);return await Mn(s.user.id),{user:s.user,profile:r}}async function va(e,t){if(!t)throw new Error("Inserisci la tua password personale.");const a=An(e);try{const i=await kn(a,t),s=await Tn(i.user.id);return{user:i.user,profile:s||{slug:e,display_name:e.charAt(0).toUpperCase()+e.slice(1),avatar_color:"#D98A6C",activated:!0}}}catch(i){throw new Error($n(i))}}async function ba(){await da()}function $n(e){const t=((e==null?void 0:e.message)||"").toLowerCase();return t.includes("invalid login credentials")?"Password non corretta. Riprova.":t.includes("password should be at least")?"Usa almeno 6 caratteri per la password.":t.includes("rate limit")?"Troppi tentativi ravvicinati: attendi un minuto.":(e==null?void 0:e.message)||"Errore durante l'accesso."}function Cn(e){return`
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
    `}function _n(e="on"){return`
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
    `}function Mt(e=82){const t=`oa_${e}`;return`
    <svg class="oneto-svg" width="${e}" height="${e}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${Cn(t)}
        <circle cx="92" cy="94" r="78" fill="rgba(189,112,82,0.12)"/>
        ${_n(t)}
    </svg>`}function wa(){return`
    <svg class="oneto-sprite-svg" viewBox="10 12 166 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${Cn("osp")}
        <!-- Ombra morbida proiettata verso destra-basso (coerente con la luce del semaforo) + AO zoccoli -->
        <ellipse cx="101" cy="172.8" rx="48" ry="6.8" fill="url(#osp_ground)"/>
        <ellipse cx="71" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        <ellipse cx="113" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        ${_n("osp")}
    </svg>`}function xa(){return`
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
    </div>`}function Gt({isLight:e=!0}){const t=e?"rgba(68,55,45,0.40)":"rgba(242,232,220,0.32)";return`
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
    </svg>`}const Ne=5,Ct=22,Se=["today","history","settings"],en=.185,ka=.235,Rn=.24,Ft=["D","L","M","M","G","V","S"],Ta=["dom","lun","mar","mer","gio","ven","sab"],Nt=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],Dn=["GENNAIO","FEBBRAIO","MARZO","APRILE","MAGGIO","GIUGNO","LUGLIO","AGOSTO","SETTEMBRE","OTTOBRE","NOVEMBRE","DICEMBRE"];function Bn(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${i}`}function ce(){return Bn(new Date)}function St(e){return new Date(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))}function Et(e,t){const a=St(e);return a.setDate(a.getDate()+t),Bn(a)}function Ma(e,t){const a=[];for(let i=t-1;i>=0;i--)a.push(Et(e,-i));return a}function Pn(e){const t=ce();if(e===t)return"Oggi";if(e===Et(t,-1))return"Ieri";const a=St(e);return`${Ta[a.getDay()]} ${a.getDate()} ${Nt[a.getMonth()]}`}function Sa(e){const t=Number(e.slice(5,7))-1;return`${Dn[t]||""} ${e.slice(0,4)}`}function Ea(e){return Ft[St(e).getDay()]}function La(e){return String(Number(e.slice(8,10)))}function Ia(e,t){const a=ce(),i=new Date(e,t+1,0).getDate(),s=`${e}-${String(t+1).padStart(2,"0")}`,r=[];for(let o=1;o<=i;o++){const u=`${s}-${String(o).padStart(2,"0")}`,c=new Date(e,t,o).getDay();r.push({iso:u,day:o,weekday:c,isMonday:c===1&&o>1,isToday:u===a,isFuture:u>a})}return r}function Aa(e,t){const a=new Date;return e===a.getFullYear()&&t===a.getMonth()}const m={mounted:!1,shellEl:null,trackEl:null,wallSeamsEl:null,floorTrackEl:null,tilesEl:null,activeBarEl:null,tileBtns:[],panes:{today:null,history:null,settings:null},paneList:[],dirty:{history:!0,settings:!0},tileW:120,lastActiveBtnIdx:-1,isGliding:!1,tabPos:0,tabTarget:0,tabVel:0,tabRafId:null,tabLastTs:0,scrubRafId:null,scrubActive:!1,suppressTileClick:!1,idleWarmId:null,idleWarmIsRic:!1,cleanupListeners:[]},n={mounted:!1,layerEl:null,walker:null,dodgeEl:null,leanEl:null,spriteBtn:null,headPivot:null,pupils:[],earLeft:null,earRight:null,stageW:390,walkerW:96,spotRatioByTab:[.78,.72,.68],x:.65,targetX:.65,targetTab:0,walking:!1,isTravel:!1,dir:0,visibleSpeed:ka,offscreenSpeed:Rn,peekX:null,peekDone:!1,isPeeking:!1,lastTripPeeked:!1,lastMood:"",lastTapKind:"",lastArrivalKind:"",lastTs:0,walkRafId:null,wakeTimer:null,startTimer:null,peekTimer:null,peekBlinkTimer:null,tapStrollTimer:null,lookTimer:null,happyTimer:null,isOffscreen:!1,visibleWalkActive:!1,visibleWalkDir:0,blinkTimer:null,blinkOffTimer:null,spontaneousTimer:null,gazeResetTimer:null,lastSpontaneousKind:"",dodgeMode:"none",dodgeSide:1,isUserScrolling:!1,scrollCheckRafId:null,scrollIdleTimer:null,dodgeReenterTimer:null,dodgeGreetTimer:null,scrollCleanupFns:[],obstacleCache:new WeakMap,chronoButtonActive:!1,chronoButtonX:.51,pendingAction:null},B={running:!1,categoryId:null,entryDate:null,baseSeconds:0,startedAtMs:0,lastRenderedSec:-1,lastSemColor:null,tickTimer:null,secondsByKey:new Map},l={authenticated:!1,user:null,profile:null,profiles:[],selectedLoginSlug:null,activeTab:"today",selectedDate:ce(),activeCategoryIndex:0,settings:null,categories:[],entries:[],notes:[],entriesMap:new Map,notesMap:new Map,historyView:"7d",historyYear:new Date().getFullYear(),historyMonth:new Date().getMonth(),chartCategoryId:null,chartType:"line",showArchivedSettings:!1},d={mounted:!1,stageEl:null,refs:null,splitflap:null,chronoSplitflap:null,chamberW:390,chamberH:560,dialH:200,stageW:390,stageH:720,lastMonthLabel:"",lastTimelineDate:"",lastTimelineToday:"",lastTimelineIsos:[],wheelPos:0,wheelTarget:0,wheelVel:0,wheelRafId:null,wheelLastTs:0,wheelDragRafId:null,pendingWheelRawPos:null,pendingWheelLiveSwitch:!1,wheelSpinning:!1,wheelItems:[],wheelListSig:"",wheelDragActive:!1,suppressWheelClick:!1,lastNoteDateRendered:null,noteSaveTimer:null,pendingNoteDate:null,pendingNoteText:null,dragRafId:null,pendingDragX:0,pendingDragY:0,currentDragX:0,currentDragY:0,cleanupListeners:[]};function _t(e){const t=new Date,a=t.getFullYear()*12+t.getMonth(),i=Math.min(a,l.historyYear*12+l.historyMonth+e),s=Math.floor(i/12),r=i%12;return s===l.historyYear&&r===l.historyMonth?!1:(l.historyYear=s,l.historyMonth=r,!0)}function q(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function $a(){const e=new Map;for(const a of l.entries)e.set(`${a.entry_date}::${a.category_id}`,a);l.entriesMap=e;const t=new Map;for(const a of l.notes)t.set(a.entry_date,a);l.notesMap=t}function J(){return l.categories.filter(e=>!e.archived)}function On(){return l.categories.filter(e=>!!e.archived)}function Te(e,t){return l.entriesMap.get(`${e}::${t}`)}function Yt(e){return l.notesMap.get(e)}function Re(e,t){return t?e.type==="semaphore"?!!t.value_color:t.value_num!==null&&t.value_num!==void 0&&Number(t.value_num)>0:!1}const tn=new WeakMap;let Ye=null,qt=null;const se={get rootEl(){return typeof document<"u"?document.getElementById("app-root"):null},get modalBackdrop(){return typeof document<"u"?document.getElementById("modal-backdrop"):null},get modalBox(){return typeof document<"u"?document.getElementById("modal-box"):null},get popoverBackdrop(){return typeof document<"u"?document.getElementById("cell-popover-backdrop"):null},get popoverEl(){return typeof document<"u"?document.getElementById("cell-popover"):null}};function ne(){return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function Ee(e,t,a){if(!e||typeof e.animate!="function"||ne())return null;const i=tn.get(e);if(i)try{i.cancel()}catch{}const s=e.animate(t,a);return tn.set(e,s),s}function at(){try{return localStorage.getItem("oneto_tech_marks")==="1"}catch{return!1}}function Ca(e){try{localStorage.setItem("oneto_tech_marks",e?"1":"0")}catch{}const t=document.getElementById("hab-tech-layer");if(t){const a=l.settings.theme==="light";t.innerHTML=e?Gt({isLight:a}):""}}function _a(){if(Ye!==null)return Ye;try{const t=document.createElement("canvas");t.width=128,t.height=128;const a=t.getContext("2d"),i=a.createImageData(128,128),s=i.data;let r=1337;for(let o=0;o<s.length;o+=4){r=r*16807%2147483647;const u=r&255;s[o]=u,s[o+1]=u,s[o+2]=u,s[o+3]=255}a.putImageData(i,0,0),a.fillStyle="rgba(40, 32, 26, 0.55)";for(let o=8;o<128;o+=16)for(let u=8;u<128;u+=16)a.fillRect(u,o,1,1);Ye=t.toDataURL("image/png")}catch{Ye=""}return Ye}function Fn(e){const t=e==="light"?"light":"dark",a=t==="light";document.documentElement.setAttribute("data-theme",t);const i=document.getElementById("meta-theme-color");i&&i.setAttribute("content",a?"#F2EBE0":"#25211D");try{localStorage.setItem("oneto_theme",t)}catch{}const s=document.getElementById("hab-tech-layer");s&&at()&&(s.innerHTML=Gt({isLight:a}))}function Ra(){try{const e=document.createElement("canvas");e.width=180,e.height=180;const t=e.getContext("2d"),a=`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${Mt(184).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`,i=new Image;i.onload=()=>{t.drawImage(i,0,0,180,180);const s=document.getElementById("apple-touch-icon-link");s&&(s.href=e.toDataURL("image/png"))},i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}catch{}}function he(e){const t=document.getElementById("toast-container");if(!t)return;const a=document.createElement("div");a.className="toast",a.textContent=e,t.appendChild(a),setTimeout(()=>a.remove(),2500)}function Vt(e=null){var t;qt=e,(t=se.modalBackdrop)==null||t.classList.remove("hidden")}function xe(){var t;const e=qt;qt=null,(t=se.modalBackdrop)==null||t.classList.add("hidden"),typeof e=="function"&&e()}function it(){var e,t;(e=se.popoverBackdrop)==null||e.classList.add("hidden"),(t=se.popoverEl)==null||t.classList.add("hidden")}function Da(){var e,t;(e=se.popoverBackdrop)==null||e.addEventListener("click",it),(t=se.modalBackdrop)==null||t.addEventListener("click",a=>{a.target===se.modalBackdrop&&xe()})}function Nn(e,t,a){const i=new Blob([e],{type:a}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}const nn={detent:{web:6,native:{kind:"selection"},minGapMs:26},tap:{web:8,native:{kind:"impact",style:"LIGHT"},minGapMs:24},toggle:{web:10,native:{kind:"impact",style:"LIGHT"},minGapMs:30},step:{web:9,native:{kind:"impact",style:"LIGHT"},minGapMs:24},lens:{web:14,native:{kind:"impact",style:"MEDIUM"},minGapMs:36},clear:{web:7,native:{kind:"impact",style:"LIGHT"},minGapMs:30},grab:{web:12,native:{kind:"impact",style:"MEDIUM"},minGapMs:40},drop:{web:[7,22,9],native:{kind:"impact",style:"LIGHT"},minGapMs:40},flap:{web:5,native:{kind:"impact",style:"LIGHT"},minGapMs:45},happy:{web:[8,34,11],native:{kind:"notification",type:"SUCCESS"},minGapMs:70},confirm:{web:[9,28,12],native:{kind:"notification",type:"SUCCESS"},minGapMs:60},warning:{web:[14,36,14],native:{kind:"notification",type:"WARNING"},minGapMs:70}},an=new Map;function Ba(){var e,t;return typeof window>"u"?null:((t=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:t.Haptics)||null}function Pa(){var e;return!!((e=l.settings)!=null&&e.sound_enabled)}function Oa(e,t){if(!e||!t)return!1;const{native:a,web:i}=t;try{let s;if((a==null?void 0:a.kind)==="selection"&&typeof e.selectionChanged=="function")s=e.selectionChanged();else if((a==null?void 0:a.kind)==="notification"&&typeof e.notification=="function")s=e.notification({type:a.type||"SUCCESS"});else if(typeof e.impact=="function")s=e.impact({style:(a==null?void 0:a.style)||"LIGHT"});else if(typeof e.vibrate=="function"){const r=Array.isArray(i)?i.reduce((o,u)=>o+u,0):Number(i)||10;s=e.vibrate({duration:r})}else return!1;return s&&typeof s.catch=="function"&&s.catch(()=>{}),!0}catch{return!1}}function Fa(e="tap"){if(!Pa())return!1;const t=nn[e]||nn.tap,a=typeof performance<"u"?performance.now():Date.now(),i=an.get(e)||0;if(a-i<(t.minGapMs||24))return!1;an.set(e,a);const s=Ba();if(s&&Oa(s,t))return!0;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{return navigator.vibrate(t.web),!0}catch{return!1}return!1}let Ve=null,ft=null;const sn=new Map,Na={wheel:"detent",tick:"detent",day:"tap",tap:"tap",action:"tap","lens-red":"lens","lens-yellow":"lens","lens-green":"lens",clear:"clear","chrono-up":"step","chrono-down":"step","chrono-start":"lens","chrono-stop":"drop","toggle-on":"toggle","toggle-off":"toggle","drag-grab":"grab","drag-step":"detent","drag-drop":"drop",flap:"flap",happy:"happy",confirm:"confirm",warning:"warning"},qa={wheel:28,tick:24,"drag-step":28,flap:40};function Wa(){const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!e)return null;if(Ve||(Ve=new e),Ve.state==="suspended")try{Ve.resume()}catch{}return Ve}function za(e){if(ft&&ft.sampleRate===e.sampleRate)return ft;const t=Math.max(1,Math.floor(e.sampleRate*.024)),a=e.createBuffer(1,t,e.sampleRate),i=a.getChannelData(0);for(let s=0;s<t;s++)i[s]=(Math.random()*2-1)*Math.exp(-s/(t*.26));return ft=a,a}function re(e,t,{freq:a=1600,q:i=2.4,duration:s=.018,vol:r=.018,offsetSec:o=0}={}){const u=t+o,c=e.createBufferSource();c.buffer=za(e);const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(a,u),f.Q.setValueAtTime(i,u);const h=e.createGain();h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(r,u+.0025),h.gain.exponentialRampToValueAtTime(1e-4,u+s),c.connect(f),f.connect(h),h.connect(e.destination),c.start(u),c.stop(u+s+.008)}function ee(e,t,{freq:a=440,endFreq:i=null,duration:s=.06,vol:r=.022,type:o="sine",attack:u=.008,offsetSec:c=0}={}){const f=t+c,h=e.createOscillator(),p=e.createGain();h.type=o,h.frequency.setValueAtTime(a,f),i!==null&&i!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(40,i),f+s),p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(r,f+Math.min(u,s*.45)),p.gain.exponentialRampToValueAtTime(1e-4,f+s),h.connect(p),p.connect(e.destination),h.start(f),h.stop(f+s+.015)}function Lt(e="tap"){var a;if(!((a=l.settings)!=null&&a.sound_enabled))return!1;const t=qa[e]||0;if(t>0){const i=typeof performance<"u"?performance.now():Date.now(),s=sn.get(e)||0;if(i-s<t)return!1;sn.set(e,i)}try{const i=Wa();if(!i)return!1;const s=i.currentTime;switch(e){case"flap":re(i,s,{freq:1550,q:2.4,duration:.022,vol:.022});break;case"wheel":re(i,s,{freq:2150,q:3.1,duration:.013,vol:.014}),ee(i,s,{freq:310,endFreq:235,duration:.028,vol:.017,attack:.004});break;case"lens-red":re(i,s,{freq:1120,q:2,duration:.015,vol:.016}),ee(i,s,{freq:392,endFreq:384,duration:.072,vol:.026,attack:.007});break;case"lens-yellow":re(i,s,{freq:1220,q:2.1,duration:.015,vol:.016}),ee(i,s,{freq:440,endFreq:432,duration:.072,vol:.026,attack:.007});break;case"lens-green":re(i,s,{freq:1320,q:2.2,duration:.015,vol:.016}),ee(i,s,{freq:523.25,endFreq:516,duration:.076,vol:.026,attack:.007});break;case"clear":re(i,s,{freq:920,q:1.8,duration:.013,vol:.011}),ee(i,s,{freq:335,endFreq:255,duration:.068,vol:.022,attack:.006});break;case"chrono-up":re(i,s,{freq:2450,q:3.4,duration:.011,vol:.013}),ee(i,s,{freq:590,endFreq:640,duration:.042,vol:.02,attack:.005});break;case"chrono-down":re(i,s,{freq:2150,q:3.2,duration:.011,vol:.013}),ee(i,s,{freq:500,endFreq:450,duration:.042,vol:.019,attack:.005});break;case"chrono-start":re(i,s,{freq:1380,q:2.3,duration:.016,vol:.017}),ee(i,s,{freq:440,endFreq:554.37,duration:.058,vol:.023,attack:.006});break;case"chrono-stop":re(i,s,{freq:1120,q:2.1,duration:.016,vol:.016}),ee(i,s,{freq:493.88,endFreq:392,duration:.068,vol:.023,attack:.006});break;case"day":re(i,s,{freq:1750,q:2.6,duration:.012,vol:.011}),ee(i,s,{freq:515,endFreq:475,duration:.044,vol:.019,attack:.005});break;case"toggle-on":re(i,s,{freq:1850,q:2.6,duration:.011,vol:.012}),ee(i,s,{freq:390,endFreq:530,duration:.044,vol:.021,attack:.005});break;case"toggle-off":re(i,s,{freq:1350,q:2.2,duration:.011,vol:.011}),ee(i,s,{freq:455,endFreq:335,duration:.044,vol:.019,attack:.005});break;case"drag-grab":re(i,s,{freq:1200,q:2,duration:.014,vol:.014}),ee(i,s,{freq:270,endFreq:345,duration:.042,vol:.02,attack:.005});break;case"drag-step":re(i,s,{freq:1950,q:3,duration:.012,vol:.012}),ee(i,s,{freq:375,endFreq:340,duration:.026,vol:.016,attack:.004});break;case"drag-drop":re(i,s,{freq:1050,q:1.9,duration:.015,vol:.014}),ee(i,s,{freq:330,endFreq:245,duration:.052,vol:.022,attack:.006});break;case"action":ee(i,s,{freq:485,endFreq:515,duration:.048,vol:.02,attack:.006});break;case"confirm":ee(i,s,{freq:466.16,duration:.055,vol:.018,attack:.006,offsetSec:0}),ee(i,s,{freq:587.33,duration:.085,vol:.021,attack:.007,offsetSec:.055});break;case"warning":ee(i,s,{freq:280,duration:.052,vol:.019,attack:.006,offsetSec:0}),ee(i,s,{freq:250,duration:.062,vol:.018,attack:.006,offsetSec:.068});break;case"tick":re(i,s,{freq:1900,q:2.8,duration:.011,vol:.01}),ee(i,s,{freq:440,duration:.036,vol:.017,attack:.005});break;case"happy":ee(i,s,{freq:523.25,duration:.085,vol:.021,attack:.009,offsetSec:0}),ee(i,s,{freq:659.25,duration:.12,vol:.024,attack:.01,offsetSec:.072});break;case"tap":default:ee(i,s,{freq:560,duration:.068,vol:.024,attack:.007});break}return!0}catch{return!1}}function S(e="tap",{haptic:t=!0,sound:a=!0}={}){var i;if((i=l.settings)!=null&&i.sound_enabled&&(a&&Lt(e),t)){const s=typeof t=="string"?t:Na[e]||"tap";Fa(s)}}const Xa=["button","label.btn","a","input","select",".cat-manage-title",".cat-manage-sub",".toggle-title",".toggle-sub",".settings-account-name",".settings-kicker",".hist-section-kicker",".hist-matrix",".chart-wrap",".chart-stat",".empty-state"].join(", "),Ha=/^(BUTTON|A|INPUT|SELECT|LABEL)$/;function Y(e,t){return e+Math.random()*(t-e)}function qn(e,t=.24){for(let a=0;a<7;a++){const i=Y(.05,.95);if(Math.abs(i-e)>=t)return i}return e>.5?Y(.06,.34):Y(.66,.94)}function ut(e){const t=Math.min(.34,Math.max(.14,n.walkerW/Math.max(1,n.stageW)));if(e===0){const s=Math.max(.47,.94-t),r=n.chronoButtonActive?Math.min(s,Math.max(.66,(n.chronoButtonX||.51)+.16)):.43;return{minX:r,maxX:Math.max(r,s),wf:t}}const a=e+.06,i=e+Math.max(.54,.94-t);return{minX:a,maxX:i,wf:t}}function st(e){const{minX:t,maxX:a}=ut(e),i=n.spotRatioByTab[e]??.72;return t+Math.max(0,Math.min(1,i))*(a-t)}function He(e){if(!n.walker)return;const t=Math.round(Math.max(295,Math.min(485,88/Math.max(.14,e))));n.walker.style.setProperty("--oneto-stride-ms",`${t}ms`)}function De(){var e;clearTimeout(n.peekTimer),clearTimeout(n.peekBlinkTimer),n.peekTimer=null,n.peekBlinkTimer=null,n.peekX=null,n.peekDone=!1,n.isPeeking&&(n.isPeeking=!1,(e=n.walker)==null||e.classList.remove("is-peeking","lean-left","lean-right"))}function be(){n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),clearTimeout(n.wakeTimer),n.wakeTimer=null,clearTimeout(n.startTimer),n.startTimer=null,clearTimeout(n.tapStrollTimer),n.tapStrollTimer=null}function It(e){var t,a;return e==="history"?((t=m.panes)==null?void 0:t.history)||null:e==="settings"&&((a=m.panes)==null?void 0:a.settings)||null}function Ga(e){if(!e)return null;const t=e.getBoundingClientRect();if(!t||t.width<=0||t.height<=0)return null;const a=e.scrollTop||0,i=e.querySelectorAll(Xa),s=[];for(let o=0;o<i.length;o++){const u=i[o],c=u.getBoundingClientRect();!c||c.width<2||c.height<2||s.push({x0:c.left-t.left,x1:c.right-t.left,y0:c.top-t.top+a,y1:c.bottom-t.top+a,interactive:Ha.test(u.tagName)})}const r={paneW:t.width,paneH:t.height,scrollHeight:e.scrollHeight||0,boxes:s};return n.obstacleCache.set(e,r),r}function Wn(e){if(!e)return null;const t=n.obstacleCache.get(e),a=e.scrollHeight||0;return t&&t.scrollHeight===a&&t.paneW>0&&t.paneH>0?t:Ga(e)}function Ae(e,t=1){const a=n.walker,i=n.dodgeEl;if(!a||!i)return;const s=n.dodgeMode;n.dodgeMode=e,n.dodgeSide=t,a.classList.toggle("is-dodging-crouch",e==="crouch"),a.classList.toggle("is-dodging-edge",e==="edge"),a.classList.toggle("dodge-left",e!=="none"&&t<0),a.classList.toggle("dodge-right",e!=="none"&&t>=0),e!=="edge"&&a.classList.remove("is-dodge-greet");const r=n.walkerW||88,o=n.stageW||390;if(e==="none"){i.style.setProperty("--dodge-x","0px"),i.style.setProperty("--dodge-y","0px"),i.style.setProperty("--dodge-sx","1"),i.style.setProperty("--dodge-sy","1"),a.style.setProperty("--dodge-rot","0deg"),s!=="none"&&!n.walking&&!n.isPeeking&&(ae(t<0?"left":"right"),K({gazeX:0,gazeY:0,headRot:0,holdMs:500}));return}if(e==="crouch"){const T=Math.round(t*r*.14),b=Math.round(r*.34);i.style.setProperty("--dodge-x",`${T}px`),i.style.setProperty("--dodge-y",`${b}px`),i.style.setProperty("--dodge-sx","0.88"),i.style.setProperty("--dodge-sy","0.80"),a.style.setProperty("--dodge-rot",`${t*3.5}deg`),s!=="crouch"&&(ae(t<0?"right":"left"),K({gazeX:-t*1.1,gazeY:-1.8,headRot:t*2.6,holdMs:0}));return}const u=Math.max(0,Se.indexOf(l.activeTab)),f=(n.x-u)*o,h=t>0?o-r*.26:-r*.74,p=Math.round(h-f),y=Math.round(r*.08);i.style.setProperty("--dodge-x",`${p}px`),i.style.setProperty("--dodge-y",`${y}px`),i.style.setProperty("--dodge-sx","0.94"),i.style.setProperty("--dodge-sy","0.94"),a.style.setProperty("--dodge-rot","0deg"),s!=="edge"&&(ae(t>0?"left":"right"),K({gazeX:-t*2.1,gazeY:-.6,headRot:-t*4.5,holdMs:0}))}function zn(e,t,a,i){const s=n.stageW||t.paneW||390,r=n.walkerW||88,o=a-i;if(o<-.5||o>1.35)return{inView:!1,hitInteractive:!1,maxOverlap:0,bodyH:r*.86,nearestSide:1};const u=o*s,c=u+r*.1-8,f=u+r*.9+8,h=Math.max(42,r*.86),p=e.scrollTop||0,y=t.paneH-h-14+p,T=t.paneH+6+p;let b=!1,g=0;const E=t.boxes;for(let O=0;O<E.length;O++){const A=E[O];if(A.x1<=c||A.x0>=f||A.y1<=y||A.y0>=T)continue;const V=Math.min(A.y1,T)-Math.max(A.y0,y);V>g&&(g=V),A.interactive&&(b=!0)}const z=u+r*.5<s*.5?-1:1;return{inView:!0,hitInteractive:b,maxOverlap:g,bodyH:h,nearestSide:z}}function At({allowReenter:e=!0,immediateReenter:t=!1}={}){if(!n.mounted||!n.walker||!n.dodgeEl)return;const a=l.activeTab;if(a!=="history"&&a!=="settings"){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.dodgeMode!=="none"&&Ae("none");return}const i=Se.indexOf(a),s=It(a);if(!s||n.isOffscreen&&n.dodgeMode==="none"||n.isPeeking)return;const r=Wn(s);if(!r||r.boxes.length===0){e&&!n.isUserScrolling&&n.dodgeMode!=="none"&&Ae("none");return}const o=zn(s,r,n.x,i);if(!o.inView){n.dodgeMode!=="none"&&Ae("none");return}if(o.hitInteractive||o.maxOverlap>=o.bodyH*.42){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.walking&&!n.isTravel&&(be(),n.walking=!1,n.dir=0,te()),Ae("edge",o.nearestSide);return}if(o.maxOverlap>0){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.walking&&!n.isTravel&&(be(),n.walking=!1,n.dir=0,te()),Ae("crouch",o.nearestSide);return}if(e&&!n.isUserScrolling&&n.dodgeMode!=="none"){if(t||ne()){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,Ae("none",o.nearestSide);return}if(!n.dodgeReenterTimer){const u=Math.round(Y(160,320));n.dodgeReenterTimer=setTimeout(()=>{n.dodgeReenterTimer=null,!(!n.mounted||n.isUserScrolling)&&At({allowReenter:!0,immediateReenter:!0})},u)}}}function Le({fromScroll:e=!1}={}){n.mounted&&(e&&(n.isUserScrolling=!0,clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,clearTimeout(n.scrollIdleTimer),n.scrollIdleTimer=setTimeout(()=>{n.scrollIdleTimer=null,n.isUserScrolling=!1,Le({fromScroll:!1})},260)),!n.scrollCheckRafId&&(n.scrollCheckRafId=requestAnimationFrame(()=>{n.scrollCheckRafId=null,At({allowReenter:!n.isUserScrolling})})))}function on(e=null){if(n.mounted){if(e){const t=It(e);t&&n.obstacleCache.delete(t)}else n.obstacleCache=new WeakMap;(!e||e===l.activeTab)&&Le({fromScroll:!1})}}function Ya(){for(const e of n.scrollCleanupFns)try{e()}catch{}n.scrollCleanupFns=[];for(const e of["history","settings"]){const t=It(e);if(!t)continue;const a=()=>{l.activeTab===e&&Le({fromScroll:!0})};t.addEventListener("scroll",a,{passive:!0}),n.scrollCleanupFns.push(()=>t.removeEventListener("scroll",a))}}function Wt(){var t;if(!n.mounted)return;const e=((t=m.shellEl)==null?void 0:t.clientWidth)||d.stageW||390;if(e>0&&(n.stageW=e),d.chamberW>0&&d.chamberH>0&&n.layerEl){const a=Math.min(d.chamberW*.225,d.chamberH*.192);a>24&&(n.layerEl.style.setProperty("--oneto-world-size",`${a.toFixed(2)}px`),n.walkerW=a)}else if(n.walker){const a=n.walker.clientWidth;a>0&&(n.walkerW=a)}if(!n.walking&&!n.startTimer&&!n.isPeeking){const a=st(n.targetTab);n.x=a,n.targetX=a}else n.targetX=st(n.targetTab);n.obstacleCache=new WeakMap,te(),Le({fromScroll:!1})}function Va(){be(),De(),n.scrollCheckRafId&&(cancelAnimationFrame(n.scrollCheckRafId),n.scrollCheckRafId=null),clearTimeout(n.scrollIdleTimer),clearTimeout(n.dodgeReenterTimer),clearTimeout(n.dodgeGreetTimer),n.scrollIdleTimer=null,n.dodgeReenterTimer=null,n.dodgeGreetTimer=null;for(const e of n.scrollCleanupFns)try{e()}catch{}n.scrollCleanupFns=[],n.obstacleCache=new WeakMap,n.dodgeMode="none",n.dodgeSide=1,n.isUserScrolling=!1,n.chronoButtonActive=!1,n.pendingAction=null,clearTimeout(n.happyTimer),clearTimeout(n.lookTimer),clearTimeout(n.blinkTimer),clearTimeout(n.blinkOffTimer),clearTimeout(n.spontaneousTimer),clearTimeout(n.gazeResetTimer),n.happyTimer=null,n.lookTimer=null,n.blinkTimer=null,n.blinkOffTimer=null,n.spontaneousTimer=null,n.gazeResetTimer=null,n.mounted=!1,n.layerEl=null,n.walker=null,n.dodgeEl=null,n.leanEl=null,n.spriteBtn=null,n.headPivot=null,n.pupils=[],n.earLeft=null,n.earRight=null,n.walking=!1,n.isTravel=!1,n.dir=0,n.lastTs=0,n.isOffscreen=!1,n.visibleWalkActive=!1,n.visibleWalkDir=0}function Ua(){if(!n.mounted||!n.walker)return;if(n.isPeeking){ae("both"),S("happy"),Xn({boosted:!0});return}if(n.dodgeMode==="edge"){const i=n.walker;i.classList.add("is-happy","is-dodge-greet"),n.lastTapKind="edge-greet",ae("both"),ot(!0),K({gazeX:-n.dodgeSide*2.2,gazeY:-.5,headRot:-n.dodgeSide*5.2,holdMs:850}),S("happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),1050),clearTimeout(n.dodgeGreetTimer),n.dodgeGreetTimer=setTimeout(()=>{n.dodgeGreetTimer=null,i.classList.remove("is-dodge-greet"),Le({fromScroll:!1})},720);return}if(n.dodgeMode==="crouch"){const i=n.walker;i.classList.add("is-happy"),n.lastTapKind="crouch-hop",mt(),ae("both"),K({gazeX:0,gazeY:-1.2,headRot:Y(-3,3),holdMs:900}),S("happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),950);return}if(n.walking){const i=n.walker;i.classList.add("is-happy"),n.lastTapKind="walk-hop",mt(),ae("both"),S("happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),950);return}const e=["ears","hop","shy-tilt","look-around"];let t=e[Math.floor(Math.random()*e.length)];if(t===n.lastTapKind&&(t=e[(e.indexOf(t)+1)%e.length]),n.lastTapKind=t,t==="ears"){const i=(Math.random()<.5?-1:1)*Y(1.8,3.2);ae("both"),K({gazeX:Y(-.9,.9),gazeY:-.9,headRot:i,holdMs:950}),S("tap")}else if(t==="hop"){const i=n.walker;i.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>i.classList.remove("is-happy"),1050),mt(),ae("both"),K({gazeX:0,gazeY:-.7,headRot:Y(-2.4,2.4),holdMs:1e3}),S("happy")}else if(t==="shy-tilt"){const i=Math.random()<.5?-1:1;ot(!0),ae(i<0?"left":"right"),K({gazeX:i*1.1,gazeY:-.4,headRot:i*4,holdMs:1200}),S("tap")}else{const i=Math.random()<.5?-1:1;ae(i<0?"left":"right"),K({gazeX:i*2.1,gazeY:-.2,headRot:i*2.2,holdMs:0}),clearTimeout(n.lookTimer),n.lookTimer=setTimeout(()=>{n.lookTimer=null,!(!n.mounted||n.walking)&&K({gazeX:-i*1.8,gazeY:-.3,headRot:-i*1.8,holdMs:650})},360),S("tap")}!n.walking&&!n.startTimer&&!n.isTravel&&!m.isGliding&&n.dodgeMode==="none"&&Math.random()<.24&&(clearTimeout(n.tapStrollTimer),n.tapStrollTimer=setTimeout(()=>{n.tapStrollTimer=null,!(!n.mounted||n.walking||n.isTravel||n.isPeeking||n.dodgeMode!=="none")&&Gn()},Math.round(Y(240,440)))),Fe()}function ja(e=0){var i;const t=document.getElementById("oneto-world-layer"),a=document.getElementById("oneto-walker");if(!(!t||!a)){if(n.mounted=!0,n.layerEl=t,n.walker=a,n.dodgeEl=document.getElementById("oneto-dodge"),n.leanEl=document.getElementById("oneto-lean"),n.spriteBtn=document.getElementById("oneto-sprite-btn"),n.headPivot=a.querySelector(".oneto-head-pivot")||null,n.pupils=Array.from(a.querySelectorAll(".oneto-pupils")),n.earLeft=a.querySelector(".oneto-ear-left")||null,n.earRight=a.querySelector(".oneto-ear-right")||null,n.targetTab=e,n.spotRatioByTab=[Y(.28,.88),Y(.18,.88),Y(.18,.88)],n.walking=!1,n.isTravel=!1,n.isOffscreen=!1,n.isPeeking=!1,n.peekX=null,n.peekDone=!1,n.visibleWalkActive=!1,n.visibleWalkDir=0,n.dodgeMode="none",n.dodgeSide=1,n.isUserScrolling=!1,n.chronoButtonActive=!1,n.pendingAction=null,n.obstacleCache=new WeakMap,(i=n.spriteBtn)==null||i.addEventListener("click",Ua),Ya(),typeof ResizeObserver=="function"&&m.shellEl){const s=new ResizeObserver(Wt);s.observe(m.shellEl),m.cleanupListeners.push(()=>s.disconnect())}requestAnimationFrame(()=>{if(!n.mounted)return;Wt();const s=st(e);n.x=s,n.targetX=s,te(),ti(),Le({fromScroll:!1})})}}function Ka(){if(!n.mounted||!n.walker)return;n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.x=n.peekX,n.walking=!1,n.isPeeking=!0,n.peekDone=!0,n.lastTs=0,te();const e=n.dir||1,t=n.walker;t.classList.remove("lean-left","lean-right","is-traveling","is-walking"),t.classList.add("is-peeking",e>0?"lean-right":"lean-left"),K({gazeX:e*2.4,gazeY:-.55,headRot:e*6.4,holdMs:0}),ae(e>0?"right":"left"),clearTimeout(n.peekBlinkTimer),n.peekBlinkTimer=setTimeout(()=>{n.peekBlinkTimer=null,n.isPeeking&&ot(Math.random()<.35)},Math.round(Y(260,480))),clearTimeout(n.peekTimer),n.peekTimer=setTimeout(()=>{n.peekTimer=null,n.isPeeking&&Xn()},Math.round(Y(780,1420)))}function Xn({boosted:e=!1}={}){var a;if(!n.mounted||!n.isPeeking)return;clearTimeout(n.peekTimer),clearTimeout(n.peekBlinkTimer),n.peekTimer=null,n.peekBlinkTimer=null,n.isPeeking=!1,(a=n.walker)==null||a.classList.remove("is-peeking","lean-left","lean-right");const t=e?1.24:1.12;n.visibleSpeed=Math.min(.32,n.visibleSpeed*t),He(n.visibleSpeed),n.walker&&Math.round(m.tabPos)===n.targetTab&&n.walker.classList.add("is-happy"),n.walking=!0,n.lastTs=performance.now(),te(),we()}function bt(e){if(!n.walking||!n.mounted)return;if(!n.lastTs){n.lastTs=e;return}const t=Math.min(15,Math.max(0,(e-n.lastTs)/1e3));if(n.lastTs=e,t<=0)return;const a=n.targetX-n.x,i=Math.abs(a);if(i<.002){ln();return}const r=(n.isTravel&&n.isOffscreen?n.offscreenSpeed:n.visibleSpeed)*t,o=Math.sign(a);if(n.peekX!==null&&!n.peekDone&&Math.round(m.tabPos)===n.targetTab){const u=(n.peekX-n.x)*o;if(u>=-.02&&r>=Math.max(0,u)){Ka();return}}r>=i?ln():n.x+=o*r}function te(){if(!n.mounted||!n.walker)return;const e=n.x-m.tabPos,t=n.walkerW/Math.max(1,n.stageW),a=e>-(t+.04)&&e<1.04;if(a!==!n.isOffscreen&&(n.isOffscreen=!a,n.walker.classList.toggle("is-offscreen",!a)),a){const s=e*n.stageW;n.walker.style.transform=`translate3d(${s.toFixed(1)}px, 0, 0)`}const i=n.walking&&a;if(i!==n.visibleWalkActive||i&&n.visibleWalkDir!==n.dir)if(n.visibleWalkActive=i,n.visibleWalkDir=i?n.dir:0,n.walker.classList.toggle("is-walking",i),i){const s=n.dir<0?"lean-left":"lean-right";n.walker.classList.remove("lean-left","lean-right","is-peeking"),n.walker.classList.add(s),n.walker.classList.toggle("is-traveling",n.isTravel),K({gazeX:n.dir<0?-1.9:1.9,gazeY:n.isTravel?-.35:.2,headRot:n.dir<0?-2:2,holdMs:0});const r=n.peekX!==null&&!n.peekDone;n.isTravel&&!r&&Math.round(m.tabPos)===n.targetTab&&n.walker.classList.add("is-happy")}else n.isPeeking||n.walker.classList.remove("lean-left","lean-right","is-traveling"),!a&&n.walking&&n.walker.classList.remove("is-happy")}function we(){if(!n.mounted||!n.walking)return;const e=n.walkerW/Math.max(1,n.stageW),t=n.x-m.tabPos;if(t>-(e+.04)&&t<1.04){if(clearTimeout(n.wakeTimer),n.wakeTimer=null,n.walkRafId)return;const i=s=>{n.walkRafId=null,!(!n.mounted||!n.walking)&&(bt(s),te(),n.walking&&we())};n.walkRafId=requestAnimationFrame(i)}else{if(n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.wakeTimer)return;const i=n.isTravel?n.offscreenSpeed:n.visibleSpeed;let s=Math.abs(n.targetX-n.x);if(n.dir>0){const o=m.tabPos-e-.03;n.x<o&&(s=Math.min(s,o-n.x))}else if(n.dir<0){const o=m.tabPos+1.03;n.x>o&&(s=Math.min(s,n.x-o))}const r=Math.max(24,Math.min(12e3,Math.round(s/Math.max(.05,i)*1e3)));n.wakeTimer=setTimeout(()=>{n.wakeTimer=null,!(!n.mounted||!n.walking)&&(bt(performance.now()),te(),n.walking&&we())},r)}}function Za(){!n.leanEl||ne()||Ee(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -7px, 0) scaleY(1.045)",offset:.26},{transform:"translate3d(0, 0, 0) scaleY(0.955)",offset:.5},{transform:"translate3d(0, -3.5px, 0) scaleY(1.025)",offset:.74},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function mt(){!n.leanEl||ne()||Ee(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -5.5px, 0) scaleY(1.04)",offset:.38},{transform:"translate3d(0, 0, 0) scaleY(0.965)",offset:.72},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Rt(e=-1){if(!n.mounted||!n.walker)return;const t=n.walker;t.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>t.classList.remove("is-happy"),850),ae("both"),K({gazeX:e*2.1,gazeY:1.4,headRot:e*4.6,holdMs:420}),n.leanEl&&!ne()&&Ee(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"},{transform:`translate3d(${e*1.5}px, -4px, 0) scaleY(1.03) rotate(${e*2}deg)`,offset:.24},{transform:`translate3d(${e*4.5}px, 4px, 0) scaleY(0.91) rotate(${e*6.5}deg)`,offset:.56},{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function rn(e,t=.51){const a=!!e;if(n.chronoButtonX=t,n.chronoButtonActive===a||(n.chronoButtonActive=a,!a||!n.mounted||l.activeTab!=="today"||n.walking||n.isTravel||n.isPeeking||n.pendingAction))return;const{minX:i,maxX:s}=ut(0);if(n.x<i-.01){const r=Math.min(s,i+Y(.01,Math.max(.02,s-i)));if(n.spotRatioByTab[0]=(r-i)/Math.max(.01,s-i),ne()){n.x=r,n.targetX=r,te();return}be(),n.targetTab=0,n.targetX=r,n.dir=1,n.isTravel=!1,n.visibleSpeed=.34,He(.34),n.walking=!0,n.lastTs=performance.now(),te(),we()}}function Qa(e){const t=()=>{typeof e=="function"&&e()};if(n.pendingAction){const p=n.pendingAction;n.pendingAction=null,be(),n.walking=!1,n.dir=0,te(),Rt(-1),typeof p.onPress=="function"&&p.onPress();return}const a=n.mounted&&!n.isOffscreen&&l.activeTab==="today"&&Math.floor(Math.max(0,Math.min(2.99,n.x)))===0;if(!a||ne()){a&&Rt(-1),t();return}const i=n.chronoButtonX||.51,{minX:s,maxX:r,wf:o}=ut(0),u=Math.max(.42,Math.min(r,i-o*.14)),c=Math.max(s,Math.min(r,i+.18)),f=Math.abs(u-n.x),h=()=>{const p=n.x>=i-o*.35?-1:1;Rt(p),t(),Math.abs(c-n.x)>.04&&(clearTimeout(n.tapStrollTimer),n.tapStrollTimer=setTimeout(()=>{n.tapStrollTimer=null,!(!n.mounted||n.walking||n.pendingAction||l.activeTab!=="today")&&(n.targetTab=0,n.targetX=c,n.dir=c>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=.28,He(.28),n.walking=!0,n.lastTs=performance.now(),te(),we())},340))};if(f<.04){h();return}be(),De(),n.pendingAction={type:"chrono-press",onPress:h},n.targetTab=0,n.targetX=u,n.dir=u>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=.68,He(.68),n.walking=!0,n.lastTs=performance.now(),te(),we()}function Ja(){if(!n.mounted||!n.walker)return;const e=n.walker;e.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>{e.classList.remove("is-happy")},Math.round(Y(1450,2100)));const t=["double-hop","soft-hop","warm-greet"];let a=t[Math.floor(Math.random()*t.length)];if(a===n.lastArrivalKind&&(a=t[(t.indexOf(a)+1)%t.length]),n.lastArrivalKind=a,!ne()){const i=(Math.random()<.5?-1:1)*Y(1.8,3.2);a==="double-hop"?(Za(),ae("both"),K({gazeX:0,gazeY:-.75,headRot:i,holdMs:1550})):a==="soft-hop"?(mt(),ae(Math.random()<.5?"left":"right"),K({gazeX:Y(-.8,.8),gazeY:-.85,headRot:i*1.15,holdMs:1450})):(ae("both"),ot(!0),K({gazeX:0,gazeY:-.6,headRot:i,holdMs:1650}))}a!=="warm-greet"&&Lt("happy")}function ln(){const e=n.isTravel,t=!n.isOffscreen,a=n.pendingAction;if(n.pendingAction=null,be(),De(),n.x=n.targetX,n.walking=!1,n.isTravel=!1,n.dir=0,n.lastTs=0,te(),a&&typeof a.onPress=="function"){a.onPress(),Fe();return}At({allowReenter:!0}),e&&t&&n.dodgeMode==="none"?Ja():n.walker&&n.dodgeMode==="none"&&(n.walker.classList.remove("is-happy"),K({gazeX:0,gazeY:0,headRot:0,holdMs:0})),Fe()}function ei(e){var z;if(!n.mounted)return;const t=Math.max(0,Math.min(2,e)),a=n.targetTab;if(n.pendingAction){const O=n.pendingAction;n.pendingAction=null,typeof O.onPress=="function"&&O.onPress()}clearTimeout(n.dodgeReenterTimer),clearTimeout(n.scrollIdleTimer),clearTimeout(n.dodgeGreetTimer),n.dodgeReenterTimer=null,n.scrollIdleTimer=null,n.dodgeGreetTimer=null,n.isUserScrolling=!1,(z=n.walker)==null||z.classList.remove("is-dodge-greet"),n.dodgeMode!=="none"&&Ae("none");const i=performance.now();n.walking&&bt(i);const s=Math.floor(Math.max(0,Math.min(2.99,n.x)));(t!==a||s!==t)&&(n.spotRatioByTab[t]=qn(n.spotRatioByTab[t],.26));const o=st(t);n.targetTab=t;const u=Math.abs(o-n.x);if(u<.015){De(),n.x=o,n.targetX=o,te(),Le({fromScroll:!1});return}if(ne()){be(),De(),n.walking=!1,n.isTravel=!1,n.x=o,n.targetX=o,te(),Le({fromScroll:!1});return}const c=n.walking&&n.isTravel||n.isPeeking,f=s===t;De(),n.targetX=o,n.dir=o>=n.x?1:-1,n.isTravel=c||!f||u>.45;const h=["eager","eager","casual","casual","dreamy"];let p=h[Math.floor(Math.random()*h.length)];p===n.lastMood&&(p=p==="eager"?"casual":p==="dreamy"?"eager":"dreamy"),n.lastMood=p;let y,T;p==="eager"?(y=Math.round(Y(120,440)),T=Y(.255,.295)):p==="casual"?(y=Math.round(Y(1150,2650)),T=Y(.215,.25)):(y=Math.round(Y(3e3,4800)),T=Y(.185,.222)),n.visibleSpeed=T,He(T);const{wf:b}=ut(t);let g=0;n.dir>0?g=Math.max(0,t-b-n.x):g=Math.max(0,n.x-(t+1));const E=Y(1.02,1.28),L=g>1.3?g/Y(4.1,5.1):0;if(n.offscreenSpeed=Math.max(Rn*.9,Math.min(.39,Math.max(T*E,L))),!f){const O=n.lastTripPeeked?.26:.46;if(Math.random()<O){const A=n.dir>0?t-b*Y(.48,.6):t+1-b*Y(.38,.5),V=(A-n.x)*n.dir>.08,v=(o-A)*n.dir>b*.42;V&&v?(n.peekX=A,n.peekDone=!1,n.lastTripPeeked=!0):n.lastTripPeeked=!1}else n.lastTripPeeked=!1}if(clearTimeout(n.wakeTimer),n.wakeTimer=null,c){n.walking=!0,n.lastTs=i,te(),we();return}be(),n.walking=!1,te(),n.startTimer=setTimeout(()=>{n.startTimer=null,n.mounted&&(n.walking=!0,n.lastTs=performance.now(),te(),we())},y)}function K({gazeX:e=0,gazeY:t=0,headRot:a=0,headTy:i=0,holdMs:s=0}={}){if(!(!n.mounted||ne())){n.headPivot&&(n.headPivot.style.transform=`rotate(${a.toFixed(2)}deg) translateY(${i.toFixed(2)}px)`);for(const r of n.pupils)r.style.transform=`translate(${e.toFixed(2)}px, ${t.toFixed(2)}px)`;clearTimeout(n.gazeResetTimer),s>0&&(n.gazeResetTimer=setTimeout(()=>{if(!(!n.mounted||n.walking||n.isPeeking||n.dodgeMode!=="none")){n.headPivot&&(n.headPivot.style.transform="rotate(0deg) translateY(0px)");for(const r of n.pupils)r.style.transform="translate(0px, 0px)"}},s))}}function ot(e=!1){const t=n.walker;!t||n.isOffscreen||ne()||(t.classList.add("is-blinking"),clearTimeout(n.blinkOffTimer),n.blinkOffTimer=setTimeout(()=>{t.classList.remove("is-blinking"),e&&(n.blinkOffTimer=setTimeout(()=>{t.classList.add("is-blinking"),n.blinkOffTimer=setTimeout(()=>{t.classList.remove("is-blinking")},95)},140))},105))}function ae(e="both"){if(!n.mounted||n.isOffscreen||ne())return;const t={duration:460,easing:"cubic-bezier(0.4, 0, 0.2, 1)"};(e==="left"||e==="both")&&n.earLeft&&Ee(n.earLeft,[{transform:"rotate(0deg)"},{transform:"rotate(-8.5deg)",offset:.36},{transform:"rotate(2.2deg)",offset:.72},{transform:"rotate(0deg)"}],t),(e==="right"||e==="both")&&n.earRight&&Ee(n.earRight,[{transform:"rotate(0deg)"},{transform:"rotate(8.5deg)",offset:.36},{transform:"rotate(-2.2deg)",offset:.72},{transform:"rotate(0deg)"}],t)}function ti(){ne()||(Hn(),Fe())}function Hn(){if(clearTimeout(n.blinkTimer),!n.mounted||ne())return;const e=Y(2400,7200);n.blinkTimer=setTimeout(()=>{n.mounted&&(!n.isOffscreen&&!n.isPeeking&&ot(Math.random()<.17),Hn())},e)}function Fe(){if(clearTimeout(n.spontaneousTimer),!n.mounted||ne())return;const e=Math.random()<.32?Y(2500,4200):Y(4800,9200);n.spontaneousTimer=setTimeout(()=>{if(!n.mounted)return;if(n.walking||n.isPeeking||n.startTimer||n.isOffscreen||m.isGliding||n.dodgeMode!=="none"){Fe();return}const t=n.walker;if(!t)return;const i=l.activeTab==="today"&&Math.floor(n.x)===0?["still","still","ear-l","ear-r","ears-both","glance-sem","glance-up","look-around","head-tilt","posture","stroll","stroll"]:["still","still","still","ear-l","ear-r","glance-up","look-around","head-tilt","posture","stroll"];let s=i[Math.floor(Math.random()*i.length)];if(s===n.lastSpontaneousKind&&s!=="still"&&(s="still"),n.lastSpontaneousKind=s,s==="ear-l")ae("left");else if(s==="ear-r")ae("right");else if(s==="ears-both")ae("both");else if(s==="glance-sem")K({gazeX:-1.9,gazeY:-.5,headRot:-1.9,holdMs:Math.round(Y(1400,2200))});else if(s==="glance-up"){const r=Y(-1.4,1.4);K({gazeX:r,gazeY:-1.35,headRot:r*.9,holdMs:Math.round(Y(1500,2300))})}else if(s==="look-around"){const r=Math.random()<.5?-1:1;K({gazeX:r*2,gazeY:-.2,headRot:r*1.9,holdMs:0}),clearTimeout(n.lookTimer),n.lookTimer=setTimeout(()=>{n.lookTimer=null,!(!n.mounted||n.walking||n.isPeeking||n.dodgeMode!=="none")&&K({gazeX:-r*1.8,gazeY:-.3,headRot:-r*1.6,holdMs:950})},Math.round(Y(520,820)))}else if(s==="head-tilt"){const r=Math.random()<.5?-1:1;K({gazeX:r*.8,gazeY:.2,headRot:r*Y(2.4,3.8),holdMs:Math.round(Y(1800,2600))})}else s==="posture"?(t.classList.add("posture-shift"),setTimeout(()=>t.classList.remove("posture-shift"),Math.round(Y(1800,2600)))):s==="stroll"&&Gn();Fe()},e)}function Gn(){if(!n.mounted||n.isTravel||n.isPeeking||n.dodgeMode!=="none")return;const e=Math.max(0,Se.indexOf(l.activeTab));if(Math.floor(Math.max(0,Math.min(2.99,n.x)))!==e)return;const{minX:a,maxX:i}=ut(e),s=It(l.activeTab),r=s?Wn(s):null;let o=null;for(let c=0;c<5;c++){const f=qn(n.spotRatioByTab[e]??.5,.24),h=a+f*(i-a);if(!r||r.boxes.length===0){o=f;break}const p=zn(s,r,h,e);if(!p.hitInteractive&&p.maxOverlap===0){o=f;break}}if(o===null)return;n.spotRatioByTab[e]=o;const u=st(e);if(!(Math.abs(u-n.x)<.025)){if(ne()){n.x=u,n.targetX=u,te(),At({allowReenter:!0});return}be(),De(),n.targetTab=e,n.targetX=u,n.dir=u>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=Y(en*.82,en*1.18),He(n.visibleSpeed),n.walking=!0,n.lastTs=performance.now(),te(),we()}}const Z={mountHabitat:null,updateHabitat:null,teardownHabitat:null,flushHabitatNote:null,renderHistory:null,syncHistorySelectedDay:null,renderSettings:null};function ni(e){Object.assign(Z,e)}function Be(e){var a;const t=!!e;m.isGliding!==t&&(m.isGliding=t,(a=m.shellEl)==null||a.classList.toggle("is-gliding",t))}function Ke(){m.tabRafId&&(cancelAnimationFrame(m.tabRafId),m.tabRafId=null),m.tabLastTs=0}function Ze(){m.scrubRafId&&(cancelAnimationFrame(m.scrubRafId),m.scrubRafId=null)}function Dt(){m.scrubRafId||(m.scrubRafId=requestAnimationFrame(()=>{m.scrubRafId=null,Pe()}))}function Ut(){m.idleWarmId!==null&&(m.idleWarmIsRic&&typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(m.idleWarmId):clearTimeout(m.idleWarmId),m.idleWarmId=null,m.idleWarmIsRic=!1)}function rt(){if(!m.mounted||m.scrubActive||!m.dirty.history&&!m.dirty.settings)return;Ut();const e=()=>{if(m.idleWarmId=null,m.idleWarmIsRic=!1,!(!m.mounted||m.scrubActive||m.tabRafId)){if(m.dirty.history){me("history"),m.dirty.settings&&rt();return}m.dirty.settings&&me("settings")}};typeof window.requestIdleCallback=="function"?(m.idleWarmIsRic=!0,m.idleWarmId=window.requestIdleCallback(e,{timeout:1100})):(m.idleWarmIsRic=!1,m.idleWarmId=setTimeout(e,220))}function Yn(){var e;Ke(),Ze(),Ut(),Be(!1),Va(),(e=Z.teardownHabitat)==null||e.call(Z);for(const t of m.cleanupListeners)try{t()}catch{}m.cleanupListeners=[],m.mounted=!1,m.shellEl=null,m.trackEl=null,m.wallSeamsEl=null,m.floorTrackEl=null,m.tilesEl=null,m.activeBarEl=null,m.tileBtns=[],m.panes={today:null,history:null,settings:null},m.paneList=[],m.dirty={history:!0,settings:!0},m.tileW=120,m.lastActiveBtnIdx=-1,m.isGliding=!1,m.scrubActive=!1,m.suppressTileClick=!1}function Pe(){if(!m.mounted)return;const e=m.tabPos;if(m.trackEl&&(m.trackEl.style.transform=`translate3d(${(-e*33.333333).toFixed(4)}%, 0, 0)`),m.wallSeamsEl){const i=(e*3%1+1)%1;m.wallSeamsEl.style.transform=`translate3d(${(-i*24).toFixed(3)}%, 0, 0)`}m.floorTrackEl&&(m.floorTrackEl.style.transform=`rotateX(60deg) translate3d(${(-e*20).toFixed(4)}%, 0, 0)`),m.activeBarEl&&(m.activeBarEl.style.transform=`translate3d(${(e*100).toFixed(2)}%, 0, 0)`);const t=m.paneList;for(let i=0;i<t.length;i++){const s=t[i];if(!s)continue;const r=Math.abs(i-e)<.999?"visible":"hidden";s.style.visibility!==r&&(s.style.visibility=r)}n.mounted&&(n.walking&&bt(performance.now()),te(),n.walking&&!n.isOffscreen&&!n.walkRafId&&we());const a=Math.max(0,Math.min(2,Math.round(e)));if(a!==m.lastActiveBtnIdx){m.lastActiveBtnIdx=a;for(let i=0;i<m.tileBtns.length;i++)m.tileBtns[i].classList.toggle("active",i===a)}}function me(e){var t,a,i,s,r;if(m.mounted)if(e==="today"){const o=m.panes.today;if(!o)return;d.mounted?(a=Z.updateHabitat)==null||a.call(Z,{}):(t=Z.mountHabitat)==null||t.call(Z,o)}else e==="history"?m.dirty.history&&m.panes.history?(m.dirty.history=!1,(i=Z.renderHistory)==null||i.call(Z,m.panes.history),on("history")):m.panes.history&&((s=Z.syncHistorySelectedDay)==null||s.call(Z,m.panes.history)):e==="settings"&&m.dirty.settings&&m.panes.settings&&(m.dirty.settings=!1,(r=Z.renderSettings)==null||r.call(Z,m.panes.settings),on("settings"))}function Bt(){Ut(),me("today"),me("history"),me("settings")}function Pt(e){return e<0?e*.22:e>2?2+(e-2)*.22:e}function Ce(e,{immediate:t=!1,initialVelocity:a=null}={}){var c,f,h;const i=typeof e=="number"?Math.max(0,Math.min(2,e)):Math.max(0,Se.indexOf(e)),s=Se[i],r=l.activeTab;it(),me(s),Math.abs(i-m.tabPos)>1.05&&me("history"),r==="today"&&s!=="today"&&((c=Z.flushHabitatNote)==null||c.call(Z,{playAudio:!1}),(f=d.splitflap)==null||f.blur()),l.activeTab=s,document.body.classList.toggle("mode-habitat",s==="today"),s==="today"&&d.mounted&&((h=Z.updateHabitat)==null||h.call(Z,{})),ei(i),m.tabTarget=i;const o=a!==null?a:m.tabVel;if(t||ne()||!m.tabRafId&&Math.abs(i-m.tabPos)<.002&&Math.abs(o)<.015){Ke(),Ze(),m.tabPos=i,m.tabVel=0,Pe(),Be(!1);return}if(a!==null&&(m.tabVel=a),Be(!0),m.tabRafId)return;m.tabLastTs=0;const u=p=>{if(!m.mounted||m.scrubActive){m.tabRafId=null,m.tabLastTs=0;return}const y=m.tabLastTs?Math.min(.032,(p-m.tabLastTs)/1e3):.016;m.tabLastTs=p;const T=m.tabTarget-m.tabPos,b=T*340-m.tabVel*35;if(m.tabVel+=b*y,m.tabPos+=m.tabVel*y,Math.abs(T)<.002&&Math.abs(m.tabVel)<.015){m.tabPos=m.tabTarget,m.tabVel=0,m.tabRafId=null,m.tabLastTs=0,Pe(),Be(!1);return}Pe(),m.tabRafId=requestAnimationFrame(u)};m.tabRafId=requestAnimationFrame(u)}function ai(){const e=m.tilesEl;if(!e)return;const t=()=>{const I=e.clientWidth;I>0&&(m.tileW=Math.max(60,I/3))};if(t(),typeof ResizeObserver=="function"){const I=new ResizeObserver(t);I.observe(e),m.cleanupListeners.push(()=>I.disconnect())}m.tileBtns.forEach((I,x)=>{I.addEventListener("click",()=>{if(m.suppressTileClick){m.suppressTileClick=!1;return}x===Se.indexOf(l.activeTab)&&Math.abs(m.tabPos-x)<.02||(S("tick"),Ce(x))})});let a=!1,i=!1,s=0,r=0,o=0,u=0,c=0,f=0,h=120,p=0;const y=I=>{if(I.touches.length!==1)return;const x=I.touches[0];a=!0,i=!1,s=x.clientX,r=x.clientY,o=x.clientX,u=performance.now(),c=0,f=m.tabPos,h=m.tileW,p=Math.max(0,Math.min(2,Math.round(m.tabPos)))},T=I=>{var D;if(!a||I.touches.length!==1)return;const x=I.touches[0],F=x.clientX-s,k=x.clientY-r;if(!i){if(Math.hypot(F,k)<6)return;if(Math.abs(k)>Math.abs(F)*1.4){a=!1;return}i=!0,m.scrubActive=!0,Ke(),Bt(),Be(!0),it(),(D=d.splitflap)!=null&&D.isFocused()&&d.splitflap.blur()}I.preventDefault();const N=performance.now(),U=Math.max(1,N-u);c=(x.clientX-o)/U,o=x.clientX,u=N,m.tabPos=Pt(f+F/h),Dt();const M=Math.max(0,Math.min(2,Math.round(m.tabPos)));M!==p&&(p=M,S("tick"))},b=()=>{if(!a||(a=!1,!i))return;i=!1,m.scrubActive=!1,Ze(),Pe(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const I=c*1e3/h,x=Math.max(-.55,Math.min(.55,I*.085)),F=Math.max(0,Math.min(2,Math.round(m.tabPos+x)));Ce(F,{initialVelocity:Math.max(-10,Math.min(10,I))})};e.addEventListener("touchstart",y,{passive:!0}),e.addEventListener("touchmove",T,{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0});let g=!1,E=!1,L=0,z=0,O=0,A=0,V=0,v=120,w=0;const $=I=>{I.pointerType!=="mouse"||I.button!==0||(g=!0,E=!1,L=I.clientX,z=I.clientX,O=performance.now(),A=0,V=m.tabPos,v=m.tileW,w=Math.max(0,Math.min(2,Math.round(m.tabPos))))},P=I=>{if(!g)return;const x=I.clientX-L;if(!E&&Math.abs(x)<6)return;E||(E=!0,m.scrubActive=!0,Ke(),Bt(),Be(!0),it());const F=performance.now(),k=Math.max(1,F-O);A=(I.clientX-z)/k,z=I.clientX,O=F,m.tabPos=Pt(V+x/v),Dt();const N=Math.max(0,Math.min(2,Math.round(m.tabPos)));N!==w&&(w=N,S("tick"))},_=()=>{if(!g||(g=!1,!E))return;E=!1,m.scrubActive=!1,Ze(),Pe(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const I=A*1e3/v,x=Math.max(-.55,Math.min(.55,I*.085)),F=Math.max(0,Math.min(2,Math.round(m.tabPos+x)));Ce(F,{initialVelocity:Math.max(-10,Math.min(10,I))})};e.addEventListener("pointerdown",$),window.addEventListener("pointermove",P),window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_);let X=0,G=!1,R=0,C=null;const H=I=>{I.preventDefault(),I.stopPropagation();const x=Math.abs(I.deltaX)>=Math.abs(I.deltaY)?I.deltaX:I.deltaY;if(Math.abs(x)<1)return;if(clearTimeout(C),C=setTimeout(()=>{X=0,G=!1,Ce(l.activeTab)},140),G){if(performance.now()-R<240)return;G=!1}Bt(),Be(!0),X+=x;const F=38,k=Se.indexOf(l.activeTab),N=Math.max(-.42,Math.min(.42,X/F*.38));if(Ke(),m.tabPos=Pt(k+N),Dt(),Math.abs(X)>=F){const U=X>0?1:-1,M=Math.max(0,Math.min(2,k+U));X=0,G=!0,R=performance.now(),Ze(),M!==k&&S("tick"),Ce(M)}};e.addEventListener("wheel",H,{passive:!1}),m.cleanupListeners.push(()=>{clearTimeout(C),e.removeEventListener("touchstart",y),e.removeEventListener("touchmove",T),e.removeEventListener("touchend",b),e.removeEventListener("touchcancel",b),e.removeEventListener("pointerdown",$),e.removeEventListener("wheel",H),window.removeEventListener("pointermove",P),window.removeEventListener("pointerup",_),window.removeEventListener("pointercancel",_)})}function Vn(){Yn();const e=se.rootEl;if(!e)return;e.classList.add("has-shell");const t=Math.max(0,Se.indexOf(l.activeTab));document.body.classList.toggle("mode-habitat",l.activeTab==="today");const a=_a(),i=a?`background-image:url(${a})`:"",s='<span class="sidewalk-slab"></span>'.repeat(15);e.innerHTML=`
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
                                    ${wa()}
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
    `,m.mounted=!0,m.shellEl=document.getElementById("app-stage-shell"),m.trackEl=document.getElementById("app-views-track"),m.wallSeamsEl=document.getElementById("wall-v-seams"),m.floorTrackEl=document.getElementById("sidewalk-floor-track"),m.tilesEl=document.getElementById("sidewalk-tiles"),m.activeBarEl=document.getElementById("sidewalk-active-bar"),m.tileBtns=Array.from(m.tilesEl.querySelectorAll(".nav-tile"));const r=document.getElementById("pane-today"),o=document.getElementById("pane-history"),u=document.getElementById("pane-settings");m.panes={today:r,history:o,settings:u},m.paneList=[r,o,u],m.dirty={history:!0,settings:!0},m.lastActiveBtnIdx=-1,m.isGliding=!1,m.tabPos=t,m.tabTarget=t,m.tabVel=0,ai(),ja(t),me("today"),l.activeTab!=="today"&&me(l.activeTab),Pe(),rt()}function le(){var e;m.mounted&&(m.dirty.history=!0,m.dirty.settings=!0,d.mounted&&((e=Z.updateHabitat)==null||e.call(Z,{})),l.activeTab==="history"?me("history"):l.activeTab==="settings"&&me("settings"),rt())}const zt=3,$e=22,ii=new Set([".",",","!","?",":",";","-","'",'"',"(",")","/","+","&","%","·","…"]);function si(e){if(!e||e==="	"||e==="\r")return" ";if(e==="’"||e==="‘"||e==="`")return"'";if(e==="“"||e==="”")return'"';if(e==="–"||e==="—")return"-";const t=e.toUpperCase();if(/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(t)||ii.has(t))return t;const a=t.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/^[A-Z0-9]$/.test(a)?a:" "}function cn(e,{rows:t=zt,cols:a=$e,caretOffset:i=-1,focused:s=!1}={}){const r=String(e??""),o=Array.from({length:t},()=>Array(a).fill(" "));if(!r.trim()){if(!s){const L="NOTA",z=Math.floor(t/2),O=Math.floor((a-L.length)/2);for(let A=0;A<L.length;A++)o[z][O+A]=L[A];return{grid:o,isPlaceholder:!0,overflow:!1,caret:null}}return{grid:o,isPlaceholder:!1,overflow:!1,caret:{row:0,col:0}}}let c=0,f=0,h=!1,p=null;const y=s&&i>=0,T=(L,z)=>{if(!y||p!==null)return;const O=Math.min(t-1,Math.max(0,L)),A=Math.min(a-1,Math.max(0,z));p={row:O,col:A}},b=r.length;let g=0,E=!1;for(;g<b;){const L=r[g];if(L===`
`){if(y&&i===g&&T(c,f),g++,E=!1,c++,f=0,c>=t){r.slice(g).trim().length>0&&(h=!0);break}continue}if(L===" "||L==="	"||L==="\r"){const v=g;for(;g<b&&(r[g]===" "||r[g]==="	"||r[g]==="\r");)y&&i===g&&T(c,Math.min(a-1,f+(f>0?1:0))),g++;f>0&&g>v&&(E=!0);continue}const z=g;for(;g<b&&r[g]!==" "&&r[g]!==`
`&&r[g]!=="	"&&r[g]!=="\r";)g++;const O=r.slice(z,g),A=E&&f>0,V=A?1:0;if(f>0&&O.length<=a&&f+V+O.length>a){if(c++,f=0,E=!1,c>=t){h=!0;break}}else if(A){if(f+1<a)f+=1;else if(c++,f=0,c>=t){h=!0;break}E=!1}for(let v=0;v<O.length;v++){const w=z+v;if(f>=a&&(c++,f=0,c>=t)){h=!0;break}y&&i===w&&T(c,f),o[c][f]=si(O[v]),f++}if(y&&i===g&&(f<a?T(c,f):c+1<t?T(c+1,0):T(t-1,a-1)),h)break}if(y&&p===null)if(c<t)if(E&&f>=a-1&&c+1<t)p={row:c+1,col:0};else{const L=Math.min(a-1,f+(E&&f>0&&f<a-1?1:0));p={row:c,col:L}}else p={row:t-1,col:a-1};return h&&(o[t-1][a-1]="…"),{grid:o,isPlaceholder:!1,overflow:h,caret:p}}function Un(e,t=" "){return{el:e,topGlyph:e.querySelector(".sf-top .sf-glyph"),botGlyph:e.querySelector(".sf-bot .sf-glyph"),ch:t,placeholder:!1,animTop:null,animBot:null,leafTop:null,leafTopGlyph:null,leafBot:null,leafBotGlyph:null}}function oi(e){if(e.leafTop&&e.leafBot)return;const t=document.createElement("span");t.className="sf-leaf sf-leaf-top";const a=document.createElement("span");a.className="sf-glyph",t.appendChild(a);const i=document.createElement("span");i.className="sf-leaf sf-leaf-bot";const s=document.createElement("span");s.className="sf-glyph",i.appendChild(s),e.el.appendChild(t),e.el.appendChild(i),e.leafTop=t,e.leafTopGlyph=a,e.leafBot=i,e.leafBotGlyph=s}function lt(e){if(e.animTop){try{e.animTop.cancel()}catch{}e.animTop=null}if(e.animBot){try{e.animBot.cancel()}catch{}e.animBot=null}e.el.classList.remove("is-flipping")}function Qe(e,t,a=!1){lt(e),e.ch=t,e.placeholder=a,e.topGlyph.textContent=t,e.botGlyph.textContent=t,e.el.classList.toggle("is-empty",t===" "),e.el.classList.toggle("is-placeholder",a&&t!==" ")}function jn(e,t,a,i,s,r=68){if(s()||a===" "||typeof e.el.animate!="function")return Qe(e,a,i),!1;lt(e),oi(e),e.ch=a,e.placeholder=i,e.topGlyph.textContent=a,e.botGlyph.textContent=t,e.leafTopGlyph.textContent=t,e.leafBotGlyph.textContent=a,e.el.classList.remove("is-empty"),e.el.classList.toggle("is-placeholder",i),e.el.classList.add("is-flipping");const o=e.leafTop.animate([{transform:"perspective(220px) rotateX(0deg)",opacity:1},{transform:"perspective(220px) rotateX(-90deg)",opacity:.78}],{duration:r,easing:"cubic-bezier(0.55, 0.05, 0.85, 0.45)",fill:"forwards"}),u=e.leafBot.animate([{transform:"perspective(220px) rotateX(90deg)",opacity:.78},{transform:"perspective(220px) rotateX(0deg)",opacity:1}],{delay:r,duration:r,easing:"cubic-bezier(0.18, 0.72, 0.35, 1)",fill:"forwards"});return e.animTop=o,e.animBot=u,u.onfinish=()=>{e.animBot===u&&(e.botGlyph.textContent=a,lt(e))},!0}function ri(e,{prefersReducedMotion:t=()=>!1,onInput:a=()=>{},onFocusChange:i=()=>{},onBlurFlush:s=()=>{},onDayFlipSound:r=()=>{},onOpenOverflow:o=()=>{}}={}){if(!e)return null;const u=zt*$e,c=Array.from({length:u},(x,F)=>{const k=Math.floor(F/$e),N=F%$e;return`<span class="sf-cell is-empty" data-r="${k}" data-c="${N}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`}).join("");e.innerHTML=`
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
    `;const f=e.querySelector("#splitflap-housing"),h=e.querySelector("#splitflap-textarea"),p=e.querySelector("#sf-done-btn"),y=e.querySelector("#sf-overflow-btn"),b=Array.from(e.querySelectorAll(".sf-cell")).map(x=>Un(x," "));let g=!1,E="",L=-1,z=null,O=null,A=[];const V=()=>{clearTimeout(z),z=null,O&&(cancelAnimationFrame(O),O=null),A=[]},v=(x,F,k,N)=>{jn(x,F,k,N,t,68)},w=x=>{const F=x?x.row*$e+x.col:-1;L!==F&&(L>=0&&b[L]&&b[L].el.classList.remove("is-caret"),L=F,L>=0&&b[L]&&b[L].el.classList.add("is-caret"))},$=(x,{mode:F="instant"}={})=>{const k=g?h.selectionStart??x.length:-1,N=cn(x,{caretOffset:k,focused:g});y==null||y.classList.toggle("hidden",!N.overflow),w(N.caret);const U=[];for(let M=0;M<zt;M++)for(let D=0;D<$e;D++){const W=M*$e+D,j=b[W],Q=N.grid[M][D];(j.ch!==Q||j.placeholder!==N.isPlaceholder)&&U.push({cell:j,prevCh:j.ch,nextCh:Q,r:M,c:D})}if(U.length===0)return!1;if(F==="instant"||t()){for(const M of U)Qe(M.cell,M.nextCh,N.isPlaceholder);return F==="day"&&t()&&typeof f.animate=="function"&&f.animate([{opacity:.72},{opacity:1}],{duration:140,easing:"ease-out"}),!0}if(F==="type"){for(const M of U)M.nextCh===" "?Qe(M.cell," ",N.isPlaceholder):v(M.cell,M.prevCh,M.nextCh,N.isPlaceholder);return!0}if(F==="day"){const M=performance.now(),D=[];for(const W of U){if(W.nextCh===" "){Qe(W.cell," ",N.isPlaceholder);continue}const j=Math.min(220,Math.round((W.r*2.2+W.c*.65)*15));D.push({cell:W.cell,prevCh:W.prevCh,nextCh:W.nextCh,isPlaceholder:N.isPlaceholder,due:M+j})}if(D.length>0){D.sort((j,Q)=>j.due-Q.due),A=D,r();const W=j=>{for(;A.length>0&&A[0].due<=j;){const Q=A.shift();v(Q.cell,Q.prevCh,Q.nextCh,Q.isPlaceholder)}A.length>0?O=requestAnimationFrame(W):O=null};O=requestAnimationFrame(W)}return!0}return!1},P=()=>{if(!g)return;const x=h.selectionStart??h.value.length,F=cn(h.value,{caretOffset:x,focused:!0});w(F.caret)},_=()=>{V(),E=h.value,$(E,{mode:"type"}),a(E)},X=()=>{V(),g=!0,f.classList.add("is-focused"),$(h.value,{mode:"instant"}),i(!0)},G=()=>{g=!1,f.classList.remove("is-focused"),$(h.value,{mode:"instant"}),i(!1),s(h.value)},R=x=>{x.key==="Escape"&&h.blur()},C=x=>{x.preventDefault(),x.stopPropagation(),h.blur()},H=x=>{x.stopPropagation(),h.blur()},I=x=>{x.stopPropagation(),h.blur(),o()};return h.addEventListener("input",_),h.addEventListener("focus",X),h.addEventListener("blur",G),h.addEventListener("keydown",R),h.addEventListener("keyup",P),h.addEventListener("click",P),p==null||p.addEventListener("mousedown",C),p==null||p.addEventListener("click",H),y==null||y.addEventListener("click",I),$("",{mode:"instant"}),{setValue(x,{animateDay:F=!1}={}){const k=String(x??"");if(V(),E=k,document.activeElement!==h&&(h.value=k),!F){$(k,{mode:"instant"});return}z=setTimeout(()=>{z=null,$(E,{mode:"day"})},115)},focus(){h.focus();try{const x=h.value.length;h.setSelectionRange(x,x),P()}catch{}},blur(){h.blur()},isFocused(){return g},getValue(){return h.value},setSaveIndicator(x){f.classList.toggle("is-saving",x==="saving")},destroy(){V();for(const x of b)lt(x);h.removeEventListener("input",_),h.removeEventListener("focus",X),h.removeEventListener("blur",G),h.removeEventListener("keydown",R),h.removeEventListener("keyup",P),h.removeEventListener("click",P),p==null||p.removeEventListener("mousedown",C),p==null||p.removeEventListener("click",H),y==null||y.removeEventListener("click",I)}}}function li(e){const t=Math.max(0,Math.min(359999,Math.floor(Number(e)||0))),a=Math.floor(t/3600),i=Math.floor(t%3600/60),s=t%60,r=String(a).padStart(2,"0"),o=String(i).padStart(2,"0"),u=String(s).padStart(2,"0"),c=a>0;return{showHours:c,digits:[r[0],r[1],o[0],o[1],u[0],u[1]],text:c?`${r}:${o}:${u}`:`${o}:${u}`}}function ci(e,{prefersReducedMotion:t=()=>!1,onInputFocus:a=()=>{},onInputPreview:i=()=>{},onInputCommit:s=()=>{},onInputCancel:r=()=>{}}={}){if(!e)return null;const o=(v,w=!1)=>`
        <span class="sf-cell chrono-sf-cell${w?" is-hour-slot":""}" data-chrono-digit="${v}">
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
    `;const u=e.querySelector("#chrono-sf-housing"),c=e.querySelector("#hab-time-input"),h=Array.from(e.querySelectorAll(".chrono-sf-cell")).map(v=>Un(v,"0"));let p=0,y="00:00",T=0,b=!1,g=!1,E=!1;const L=()=>{g=!0,E=!1,u.classList.add("is-focused"),a(c);try{c.select()}catch{}},z=()=>{E=!0,i(c.value)},O=v=>{v.key==="Enter"?(v.preventDefault(),c.blur()):v.key==="Escape"&&(v.preventDefault(),E=!1,r(c),c.blur())},A=()=>{g=!1,u.classList.remove("is-focused"),E&&(E=!1,s(c.value))},V=()=>{(!g&&E||g)&&(E=!1,s(c.value))};return c==null||c.addEventListener("focus",L),c==null||c.addEventListener("input",z),c==null||c.addEventListener("keydown",O),c==null||c.addEventListener("blur",A),c==null||c.addEventListener("change",V),{setSeconds(v,{animate:w=!0}={}){const $=Math.max(0,Math.floor(Number(v)||0)),P=li($);p=$,y=P.text,P.showHours!==b&&(b=P.showHours,u.classList.toggle("is-hours",b));let _=0;const X=P.showHours?0:2;for(let G=0;G<6;G++){const R=h[G],C=P.digits[G];R.ch!==C&&(_++,w&&G>=X?jn(R,R.ch,C,!1,t,62):Qe(R,C,!1))}return T=_,_>0&&u.setAttribute("aria-label",`Cronometro ${P.text}`),_},setInputValue(v,w=null){c&&(g||(c.value=String(v??"")),w&&c.setAttribute("aria-label",w))},setRunning(v){u.classList.toggle("is-running",!!v)},isFocused(){return g},blur(){c==null||c.blur()},getInputEl(){return c},getSeconds(){return p},getFormattedText(){return y},getLastChangedCount(){return T},destroy(){for(const v of h)lt(v);c==null||c.removeEventListener("focus",L),c==null||c.removeEventListener("input",z),c==null||c.removeEventListener("keydown",O),c==null||c.removeEventListener("blur",A),c==null||c.removeEventListener("change",V)}}}async function Kn(e,t,{playAudio:a=!1}={}){var f,h,p;if(!l.user||!e)return;const i=String(t??"").trim(),s=Yt(e),r=((s==null?void 0:s.note)||"").trim();if(i===r){(f=d.splitflap)==null||f.setSaveIndicator("idle");return}const o=l.notes,u=l.notesMap.get(e)||null,c=o.filter(y=>y.entry_date!==e);if(i){const y={entry_date:e,note:i,is_demo:!1};c.unshift(y),l.notesMap.set(e,y)}else l.notesMap.delete(e);l.notes=c,m.dirty.history=!0;try{const y=await In(l.user.id,e,i,!1);l.notes=l.notes.filter(T=>T.entry_date!==e),y?(l.notes.unshift(y),l.notesMap.set(e,y)):l.notesMap.delete(e),(h=d.splitflap)==null||h.setSaveIndicator("idle"),a&&Lt("flap")}catch{l.notes=o,u?l.notesMap.set(e,u):l.notesMap.delete(e),(p=d.splitflap)==null||p.setSaveIndicator("idle"),S("warning"),he("Impossibile salvare la nota.")}}function di(e,t){var a;d.pendingNoteDate=e,d.pendingNoteText=t,(a=d.splitflap)==null||a.setSaveIndicator("saving"),clearTimeout(d.noteSaveTimer),d.noteSaveTimer=setTimeout(()=>{const i=d.pendingNoteDate,s=d.pendingNoteText;d.noteSaveTimer=null,d.pendingNoteDate=null,d.pendingNoteText=null,i!==null&&Kn(i,s,{playAudio:!0})},550)}function Ie({playAudio:e=!0}={}){if(clearTimeout(d.noteSaveTimer),d.noteSaveTimer=null,d.pendingNoteDate===null)return;const t=d.pendingNoteDate,a=d.pendingNoteText;d.pendingNoteDate=null,d.pendingNoteText=null,Kn(t,a,{playAudio:e})}let Je=null;function qe(e,t){return`${e}::${t}`}function ye(e,t){return!!(B.running&&B.entryDate===e&&B.categoryId===t)}function Me(e,t){if(ye(e,t)){const o=Math.max(0,Math.floor((Date.now()-B.startedAtMs)/1e3));return Math.max(0,B.baseSeconds+o)}const a=qe(e,t),i=Te(e,t),s=i&&i.value_num!==null&&i.value_num!==void 0?Number(i.value_num):0,r=Math.max(0,Math.round(s*60));if(B.secondsByKey.has(a)){const o=B.secondsByKey.get(a);if(Math.abs(o-r)<=1)return o}return r}function Zn(e){const t=Math.max(0,Math.round(Number(e)||0));return t<=0?null:Math.max(.02,Number((t/60).toFixed(2)))}function dn(e){const t=String(e??"").trim().replace(",",".");if(!t)return 0;if(t.includes(":")){const i=t.split(":").map(s=>Number(s.trim()));if(i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[1]>=0)return Math.min(359999,Math.round(i[0]*60+i[1]));if(i.length===3&&i.every(s=>Number.isFinite(s)&&s>=0))return Math.min(359999,Math.round(i[0]*3600+i[1]*60+i[2]))}const a=Number(t);return!Number.isFinite(a)||a<=0?0:Math.min(359999,Math.round(a*60))}function wt(e){if(e<=0)return"";const t=Number((e/60).toFixed(2));return String(t)}function jt(e,t,a){if(!(e!=null&&e.thresholdBands)||!t)return;const{yellowMin:i,greenMin:s}=Ge(t),r=s-1;e.thRedLabel&&(e.thRedLabel.textContent=`<${i}`),e.thYellowLabel&&(e.thYellowLabel.textContent=r>i?`${i}–${r}`:`${i}`),e.thGreenLabel&&(e.thGreenLabel.textContent=`≥${s}`);for(const o of e.thresholdBands)o.classList.toggle("is-reached",o.dataset.band===a)}function Kt(e,t,{isNumeric:a=!1,isChronoLive:i=!1}={}){var s,r,o,u;(s=e.chassis)==null||s.classList.toggle("is-auto",a),(r=e.chassis)==null||r.classList.toggle("is-chrono-live",i),(o=e.semCap)==null||o.classList.toggle("is-auto",a),(u=e.semCap)==null||u.classList.toggle("is-chrono-live",i),["red","yellow","green"].forEach(c=>{var p,y,T,b,g;const f=e.lenses[c];if(!f)return;const h=t===c;(p=f.btn)==null||p.classList.toggle("active",h),(y=f.btn)==null||y.setAttribute("aria-pressed",String(h)),(T=f.btn)==null||T.setAttribute("aria-disabled",String(a)),(b=f.unit)==null||b.classList.toggle("is-lit",h),(g=f.wash)==null||g.classList.toggle("is-on",h)})}function _e({animateFlip:e=!0}={}){var u,c,f,h;if(!B.running||!d.mounted||!d.refs)return;const t=d.refs,a=J()[l.activeCategoryIndex];if(!!!(a&&a.type==="numeric"&&ye(l.selectedDate,a.id)))return;const s=Me(l.selectedDate,a.id);if(s===B.lastRenderedSec)return;B.lastRenderedSec=s,(u=d.chronoSplitflap)!=null&&u.isFocused()||((c=d.chronoSplitflap)==null||c.setSeconds(s,{animate:e}),(f=d.chronoSplitflap)==null||f.setInputValue(wt(s))),(h=d.chronoSplitflap)==null||h.setRunning(!0);const r=s/60,o=s>0?ve(a,r):null;Kt(t,o,{isNumeric:!0,isChronoLive:!0}),jt(t,a,o),t.timeMinus&&(t.timeMinus.disabled=s<=0),o!==B.lastSemColor&&(B.lastSemColor=o,o&&(Lt(`lens-${o}`),K({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1100}),ae("left")))}async function Zt({silent:e=!1}={}){if(!B.running)return null;const t=B.entryDate,a=B.categoryId,i=Math.max(0,Math.round((Date.now()-B.startedAtMs)/1e3)),s=Math.max(0,B.baseSeconds+i);clearInterval(B.tickTimer),B.tickTimer=null,B.running=!1,B.categoryId=null,B.entryDate=null,B.startedAtMs=0,B.lastRenderedSec=-1,B.lastSemColor=null,B.secondsByKey.set(qe(t,a),s);const r=Zn(s);return e||S("chrono-stop"),await Xe(t,a,{value_color:null,value_num:r,silentFeedback:!0}),{totalSec:s,savedMin:r}}async function ui(e,t){if(!t||t.type!=="numeric")return;B.running&&await Zt({silent:!0});const a=Me(e,t.id);B.running=!0,B.categoryId=t.id,B.entryDate=e,B.baseSeconds=a,B.startedAtMs=Date.now(),B.lastRenderedSec=-1,B.lastSemColor=a>0?ve(t,a/60):null,clearInterval(B.tickTimer),B.tickTimer=setInterval(()=>{_e({animateFlip:!0})},250),S("chrono-start"),d.mounted&&(oe({syncWheel:!1}),_e({animateFlip:!1}))}function gt(e=null){var a;const t=e||((a=d.refs)==null?void 0:a.chronoFloorBtn);t&&(t.classList.add("is-pressing"),clearTimeout(Je),Je=setTimeout(()=>{Je=null,t.classList.remove("is-pressing")},180))}function fi(){const e=J()[l.activeCategoryIndex];if(!e||e.type!=="numeric")return;const t=l.selectedDate,a=e;S("tick"),Qa(()=>{gt(),ye(t,a.id)?Zt({silent:!1}):ui(t,a)})}function pi(){if(Ie({playAudio:!1}),B.running&&Zt({silent:!0}),clearInterval(B.tickTimer),B.tickTimer=null,clearTimeout(Je),Je=null,d.splitflap){try{d.splitflap.destroy()}catch{}d.splitflap=null}if(d.chronoSplitflap){try{d.chronoSplitflap.destroy()}catch{}d.chronoSplitflap=null}d.dragRafId&&cancelAnimationFrame(d.dragRafId),d.wheelRafId&&cancelAnimationFrame(d.wheelRafId),d.wheelDragRafId&&cancelAnimationFrame(d.wheelDragRafId),d.dragRafId=null,d.wheelRafId=null,d.wheelDragRafId=null,d.pendingWheelRawPos=null,d.pendingWheelLiveSwitch=!1,d.wheelSpinning=!1,d.wheelLastTs=0,d.wheelVel=0,d.wheelItems=[],d.wheelListSig="",d.wheelDragActive=!1,d.suppressWheelClick=!1;for(const e of d.cleanupListeners)try{e()}catch{}d.cleanupListeners=[],d.mounted=!1,d.stageEl=null,d.refs=null,d.lastMonthLabel="",d.lastTimelineDate="",d.lastTimelineToday="",d.lastTimelineIsos=[],d.lastNoteDateRendered=null}function hi(e){const t=l.settings.theme==="light",a=at(),i=Array.from({length:7},(o,u)=>`
        <button class="day-slot" data-slot-idx="${u}" data-jump-day="">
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
                    ${a?Gt({isLight:t}):""}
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
                        ${xa()}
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
    `,d.mounted=!0,d.stageEl=document.getElementById("habitat-stage"),d.lastMonthLabel="",d.wheelListSig="",d.wheelItems=[],d.wheelPos=l.activeCategoryIndex,d.wheelTarget=l.activeCategoryIndex,d.wheelVel=0,d.lastNoteDateRendered=null;const s=document.getElementById("day-ruler-track"),r=s?Array.from(s.querySelectorAll(".day-slot")).map(o=>({btn:o,wk:o.querySelector(".day-slot-wk"),num:o.querySelector(".day-slot-num"),dot:o.querySelector(".day-slot-dot")})):[];d.refs={chamber:document.getElementById("hab-chamber"),dayTrack:s,daySlots:r,catWheelDial:document.getElementById("cat-wheel-dial"),monthLabel:document.getElementById("timeline-month-label"),jumpTodayBtn:document.getElementById("day-jump-today"),semCap:document.getElementById("semaphore-cap"),chassis:document.getElementById("semaphore-chassis"),timeBar:document.getElementById("hab-time-bar"),timeMinus:document.getElementById("hab-time-minus"),timePlus:document.getElementById("hab-time-plus"),thRedLabel:document.getElementById("th-red-label"),thYellowLabel:document.getElementById("th-yellow-label"),thGreenLabel:document.getElementById("th-green-label"),thresholdBands:Array.from(document.querySelectorAll("#hab-time-thresholds .chrono-th-band")),chronoFloorDock:document.getElementById("chrono-floor-dock"),chronoFloorBtn:document.getElementById("chrono-floor-btn"),lenses:{red:{unit:document.getElementById("unit-red"),btn:document.getElementById("lens-red"),wash:document.getElementById("wash-red")},yellow:{unit:document.getElementById("unit-yellow"),btn:document.getElementById("lens-yellow"),wash:document.getElementById("wash-yellow")},green:{unit:document.getElementById("unit-green"),btn:document.getElementById("lens-green"),wash:document.getElementById("wash-green")}}},d.splitflap=ri(document.getElementById("splitflap-zone"),{prefersReducedMotion:ne,onInput:o=>{di(l.selectedDate,o)},onBlurFlush:()=>{Ie({playAudio:!0})},onDayFlipSound:()=>{S("flap")},onOpenOverflow:()=>{Ie({playAudio:!1}),S("action"),xi()}}),d.chronoSplitflap=ci(document.getElementById("chrono-splitflap-mount"),{prefersReducedMotion:ne,onInputFocus:o=>{S("tick");const u=J()[l.activeCategoryIndex];if(!u||u.type!=="numeric")return;const c=Me(l.selectedDate,u.id);o.value=wt(c)},onInputPreview:o=>{var h;const u=J()[l.activeCategoryIndex];if(!u||u.type!=="numeric")return;const c=dn(o);(h=d.chronoSplitflap)==null||h.setSeconds(c,{animate:!0});const f=c>0?ve(u,c/60):null;Kt(d.refs,f,{isNumeric:!0,isChronoLive:ye(l.selectedDate,u.id)}),jt(d.refs,u,f)},onInputCancel:o=>{var f;const u=J()[l.activeCategoryIndex];if(!u||u.type!=="numeric")return;const c=Me(l.selectedDate,u.id);o.value=wt(c),(f=d.chronoSplitflap)==null||f.setSeconds(c,{animate:!1}),oe({syncWheel:!1})},onInputCommit:async o=>{const u=J()[l.activeCategoryIndex];if(!u||u.type!=="numeric")return;const c=Me(l.selectedDate,u.id),f=dn(o),h=Zn(f);if(ye(l.selectedDate,u.id)){B.baseSeconds=f,B.startedAtMs=Date.now(),B.lastRenderedSec=-1,S(f===0?"clear":f>=c?"chrono-up":"chrono-down"),_e({animateFlip:!0});return}if(f===c){oe({syncWheel:!1});return}B.secondsByKey.set(qe(l.selectedDate,u.id),f),await Xe(l.selectedDate,u.id,{value_color:null,value_num:h,feedbackKind:h===null?"clear":f>=c?"chrono-up":"chrono-down"})}}),gi(),yi(d.stageEl),requestAnimationFrame(()=>{Qn(),Oe()}),oe({})}function Qn(){const e=d.refs;if(e!=null&&e.chamber){const t=e.chamber.clientWidth,a=e.chamber.clientHeight;t>0&&(d.chamberW=t),a>0&&(d.chamberH=a)}if(e!=null&&e.catWheelDial){const t=e.catWheelDial.clientHeight;t>0&&(d.dialH=t)}if(d.stageEl){const t=d.stageEl.clientWidth,a=d.stageEl.clientHeight;t>0&&(d.stageW=t),a>0&&(d.stageH=a)}Wt()}function ct(){const e=d.chamberW||390,t=d.chamberH||560,a=e/Math.max(1,t)>1.15,i=d.dialH||(a?Math.max(76,t*.48):Math.max(132,Math.min(224,t*.39))),s=Math.max(a?52:82,i*.64),r=s*1.95,o=a?48:40,u=a?72:76,c=o*Math.PI/180,f=Math.max(44,Math.min(76,s*c*.88));return{chW:e,chH:t,dialH:i,isShort:a,radius:s,perspective:r,stepDeg:o,maxAngleDeg:u,slotSpan:f}}function We(e){var a,i;const t=!!e;d.wheelSpinning!==t&&(d.wheelSpinning=t,(i=(a=d.refs)==null?void 0:a.catWheelDial)==null||i.classList.toggle("is-spinning",t))}function Oe(){const e=d.wheelItems;if(!e||e.length===0)return;const{radius:t,perspective:a,stepDeg:i,maxAngleDeg:s}=ct(),r=d.wheelPos,o=l.activeCategoryIndex,u=a.toFixed(1),c=t.toFixed(1),f=s-22;for(let h=0;h<e.length;h++){const p=e[h],{el:y,metaEl:T,dotEl:b}=p,g=h-r,E=-g*i,L=Math.abs(E);if(L>=s){p.hidden||(y.style.opacity="0",y.style.visibility="hidden",y.style.pointerEvents="none",p.hidden=!0);continue}const z=E*Math.PI/180,O=Math.max(0,Math.cos(z)),A=Math.abs(g),V=L>f?Math.max(0,(s-L)/22):1,v=Math.pow(O,1.9)*(.64+.36*Math.pow(O,4))*V,w=Math.max(0,1-A*2.2),$=10-Math.min(9,Math.round(A*3));let P=0;p.dotColor&&A>.42&&A<1.65&&(A<.78?P=(A-.42)/.36:A<=1.25?P=1:P=(1.65-A)/.4),p.hidden&&(y.style.visibility="visible",p.hidden=!1),y.style.opacity=v.toFixed(3),p.zLayer!==$&&(y.style.zIndex=String($),p.zLayer=$);const _=v>.12;p.canTap!==_&&(y.style.pointerEvents=_?"auto":"none",p.canTap=_),y.style.transform=`translate3d(0, -50%, 0) perspective(${u}px) translateZ(-${c}px) rotateX(${E.toFixed(2)}deg) translateZ(${c}px)`;const X=A<.32;p.centered!==X&&(y.classList.toggle("is-centered",X),p.centered=X);const G=h===o;if(p.selected!==G&&(y.setAttribute("aria-selected",String(G)),p.selected=G),T&&(T.style.opacity=w.toFixed(3)),b){const R=P.toFixed(3);p.dotOpacityStr!==R&&(b.style.opacity=R,p.dotOpacityStr=R)}}}function dt(){d.wheelRafId&&(cancelAnimationFrame(d.wheelRafId),d.wheelRafId=null),d.wheelLastTs=0}function yt(){d.wheelDragRafId&&(cancelAnimationFrame(d.wheelDragRafId),d.wheelDragRafId=null),d.pendingWheelRawPos=null}function Jn(){if(d.wheelDragRafId&&(cancelAnimationFrame(d.wheelDragRafId),d.wheelDragRafId=null),d.pendingWheelRawPos===null)return;const e=d.pendingWheelRawPos,t=d.pendingWheelLiveSwitch;d.pendingWheelRawPos=null,ea(e,t)}function Xt(e,t=!0){d.pendingWheelRawPos=e,d.pendingWheelLiveSwitch=t,!d.wheelDragRafId&&(d.wheelDragRafId=requestAnimationFrame(()=>{if(d.wheelDragRafId=null,d.pendingWheelRawPos===null)return;const a=d.pendingWheelRawPos,i=d.pendingWheelLiveSwitch;d.pendingWheelRawPos=null,ea(a,i)}))}function ze(e,{immediate:t=!1,initialVelocity:a=null}={}){const i=Math.max(0,J().length-1),s=Math.max(0,Math.min(i,e));d.wheelTarget=s;const r=a!==null?a:d.wheelVel;if(t||ne()||!d.wheelRafId&&Math.abs(s-d.wheelPos)<.002&&Math.abs(r)<.015){dt(),yt(),d.wheelPos=s,d.wheelVel=0,Oe(),We(!1);return}if(a!==null&&(d.wheelVel=a),We(!0),d.wheelRafId)return;d.wheelLastTs=0;const o=u=>{if(!d.mounted||d.wheelDragActive){d.wheelRafId=null,d.wheelLastTs=0;return}const c=d.wheelLastTs?Math.min(.032,(u-d.wheelLastTs)/1e3):.016;d.wheelLastTs=u;const f=d.wheelTarget-d.wheelPos,h=f*205-d.wheelVel*26;if(d.wheelVel+=h*c,d.wheelPos+=d.wheelVel*c,Math.abs(f)<.002&&Math.abs(d.wheelVel)<.015){d.wheelPos=d.wheelTarget,d.wheelVel=0,d.wheelRafId=null,d.wheelLastTs=0,Oe(),We(!1);return}Oe(),d.wheelRafId=requestAnimationFrame(o)};d.wheelRafId=requestAnimationFrame(o)}function mi(e,t){return e<0?e*.28:e>t?t+(e-t)*.28:e}function ea(e,t=!0){const a=Math.max(0,J().length-1);if(dt(),We(!0),d.wheelVel=0,d.wheelPos=mi(e,a),Oe(),!t)return;const i=Math.max(0,Math.min(a,Math.round(d.wheelPos)));if(i!==l.activeCategoryIndex){const s=i>l.activeCategoryIndex?1:-1;l.activeCategoryIndex=i,S("wheel"),oe({reaction:s>0?"cat-down":"cat-up",syncWheel:!1,fastDrag:!0})}}function gi(){var g,E,L,z,O,A,V;const e=d.refs;(g=e.jumpTodayBtn)==null||g.addEventListener("click",()=>{var v;l.selectedDate!==ce()&&(Ie({playAudio:!1}),(v=d.splitflap)==null||v.blur(),l.selectedDate=ce(),S("day"),oe({slideAxis:"x",slideDir:1,reaction:"day-right",animateNoteDay:!0}))}),(E=e.catWheelDial)==null||E.addEventListener("click",v=>{if(d.suppressWheelClick){d.suppressWheelClick=!1;return}if(v.target.closest("[data-wheel-empty]")){S("action"),Ce("settings");return}const $=v.target.closest("[data-cat-idx]");if(!$)return;v.stopPropagation();const P=Number($.dataset.catIdx);Number.isFinite(P)&&(P===l.activeCategoryIndex?(S("action"),wi($)):ta(P))});let t=!1,a=0,i=0,s=0,r=0,o=0,u=!1;const c=v=>{v.pointerType!=="mouse"||v.button!==0||J().length<=1||(t=!0,u=!1,a=v.clientY,s=v.clientY,r=performance.now(),o=0,i=d.wheelPos,d.wheelDragActive=!0,dt())},f=v=>{if(!t)return;const w=v.clientY-a;if(!u&&Math.abs(w)<6)return;u=!0;const $=performance.now(),P=Math.max(1,$-r),_=(v.clientY-s)/P;o=o*.42+_*.58,s=v.clientY,r=$;const{slotSpan:X}=ct();Xt(i-w/X,!0)},h=()=>{if(t)if(t=!1,d.wheelDragActive=!1,Jn(),u){d.suppressWheelClick=!0,setTimeout(()=>{d.suppressWheelClick=!1},60);const{slotSpan:v}=ct(),w=-(o*1e3)/v,$=Math.max(0,J().length-1),P=Math.round(d.wheelPos+Math.max(-2.1,Math.min(2.1,w*.17))),_=Math.max(0,Math.min($,P));if(_!==l.activeCategoryIndex){const X=_>l.activeCategoryIndex?1:-1;l.activeCategoryIndex=_,S("wheel"),oe({reaction:X>0?"cat-down":"cat-up",syncWheel:!1})}else oe({syncWheel:!1});ze(_,{initialVelocity:Math.max(-11,Math.min(11,w))})}else ze(l.activeCategoryIndex)};(L=e.catWheelDial)==null||L.addEventListener("pointerdown",c),window.addEventListener("pointermove",f),window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h),d.cleanupListeners.push(()=>{window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h)}),(z=e.dayTrack)==null||z.addEventListener("click",v=>{const w=v.target.closest("[data-jump-day]");w&&!w.disabled&&w.dataset.jumpDay&&vi(w.dataset.jumpDay)}),["red","yellow","green"].forEach(v=>{var w,$;($=(w=e.lenses[v])==null?void 0:w.btn)==null||$.addEventListener("click",()=>{pt(v)})}),(O=e.chronoFloorBtn)==null||O.addEventListener("click",v=>{v.stopPropagation(),fi()});const p=()=>{document.visibilityState==="visible"&&B.running&&_e({animateFlip:!1})};typeof document.addEventListener=="function"&&(document.addEventListener("visibilitychange",p),d.cleanupListeners.push(()=>{var v;return(v=document.removeEventListener)==null?void 0:v.call(document,"visibilitychange",p)}));const y=()=>{const v=J()[l.activeCategoryIndex];if(!v||v.type!=="numeric")return null;const w=Te(l.selectedDate,v.id),$=w&&w.value_num!==null&&w.value_num!==void 0?Number(w.value_num):0;return{cat:v,curr:$}};(A=e.timeMinus)==null||A.addEventListener("click",async v=>{v.stopPropagation();const w=y();if(!w)return;if(ye(l.selectedDate,w.cat.id)){const _=Me(l.selectedDate,w.cat.id);if(_<=0)return;gt(e.timeMinus);const X=Math.max(0,_-Ne*60);B.baseSeconds=X,B.startedAtMs=Date.now(),B.lastRenderedSec=-1,S(X===0?"clear":"chrono-down"),_e({animateFlip:!0});return}if(w.curr<=0)return;gt(e.timeMinus);const $=Number((w.curr-Ne).toFixed(2)),P=$<=0?null:$;B.secondsByKey.set(qe(l.selectedDate,w.cat.id),Math.max(0,Math.round((P||0)*60))),await Xe(l.selectedDate,w.cat.id,{value_color:null,value_num:P,feedbackKind:P===null?"clear":"chrono-down"})}),(V=e.timePlus)==null||V.addEventListener("click",async v=>{v.stopPropagation();const w=y();if(!w)return;if(gt(e.timePlus),ye(l.selectedDate,w.cat.id)){const P=Me(l.selectedDate,w.cat.id);B.baseSeconds=P+Ne*60,B.startedAtMs=Date.now(),B.lastRenderedSec=-1,S("chrono-up"),_e({animateFlip:!0});return}const $=Number((w.curr+Ne).toFixed(2));B.secondsByKey.set(qe(l.selectedDate,w.cat.id),Math.round($*60)),await Xe(l.selectedDate,w.cat.id,{value_color:null,value_num:$,feedbackKind:"chrono-up"})});const T=v=>{var $,P,_,X,G;if(l.activeTab!=="today"||!l.authenticated||!(($=se.modalBackdrop)!=null&&$.classList.contains("hidden"))||!((P=se.popoverEl)!=null&&P.classList.contains("hidden")))return;const w=(_=document.activeElement)==null?void 0:_.tagName;if(!(w==="INPUT"||w==="TEXTAREA"||w==="SELECT")){if(v.key==="ArrowDown")v.preventDefault(),Ht(1);else if(v.key==="ArrowUp")v.preventDefault(),Ht(-1);else if(v.key==="ArrowLeft")v.preventDefault(),xt(-1);else if(v.key==="ArrowRight")v.preventDefault(),xt(1);else if(v.key==="1")pt("red");else if(v.key==="2")pt("yellow");else if(v.key==="3")pt("green");else if(v.key==="+"||v.key==="=")(X=e.timePlus)==null||X.click();else if(v.key==="-")(G=e.timeMinus)==null||G.click();else if(v.key==="Backspace"||v.key==="Delete"){const R=y();R&&(R.curr>0||ye(l.selectedDate,R.cat.id))&&(ye(l.selectedDate,R.cat.id)?(B.baseSeconds=0,B.startedAtMs=Date.now(),B.lastRenderedSec=-1,S("clear"),_e({animateFlip:!0})):(B.secondsByKey.delete(qe(l.selectedDate,R.cat.id)),Xe(l.selectedDate,R.cat.id,{value_color:null,value_num:null,feedbackKind:"clear"})))}}};window.addEventListener("keydown",T),d.cleanupListeners.push(()=>window.removeEventListener("keydown",T));const b=()=>{d.mounted&&(Qn(),Oe())};if(window.addEventListener("resize",b),d.cleanupListeners.push(()=>window.removeEventListener("resize",b)),typeof ResizeObserver=="function"&&e.chamber){const v=new ResizeObserver(b);v.observe(e.chamber),d.cleanupListeners.push(()=>v.disconnect())}}function yi(e){if(!e)return;const t=()=>{var C,H;return!((C=se.modalBackdrop)!=null&&C.classList.contains("hidden"))||!((H=se.popoverEl)!=null&&H.classList.contains("hidden"))},a=C=>{var H;return!!((H=C==null?void 0:C.closest)!=null&&H.call(C,"input, textarea, select"))},i=C=>{const H=d.refs;if(!H)return;d.currentDragX=C;const I=C===0?"":`translate3d(${C.toFixed(1)}px, 0, 0)`;H.dayTrack&&(H.dayTrack.style.transform=I)},s=C=>{d.pendingDragX=C,!d.dragRafId&&(d.dragRafId=requestAnimationFrame(()=>{d.dragRafId=null,i(d.pendingDragX)}))},r=()=>{d.dragRafId&&(cancelAnimationFrame(d.dragRafId),d.dragRafId=null),d.pendingDragX=0,d.pendingDragY=0,i(0)},o=()=>{const C=d.currentDragX,H=d.refs;r(),!(!H||ne())&&Math.abs(C)>1&&Ee(H.dayTrack,[{transform:`translate3d(${C}px,0,0)`},{transform:"translate3d(0,0,0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})};let u=0,c=0,f=0,h=0,p=0,y=0,T=0,b=null,g=0,E=0,L=!1,z=12;const O=C=>{var x,F,k,N;if(C.touches.length!==1||t()||a(C.target))return;(x=d.splitflap)!=null&&x.isFocused()&&d.splitflap.blur(),(F=d.chronoSplitflap)!=null&&F.isFocused()&&d.chronoSplitflap.blur();const H=C.touches[0];u=H.clientX,c=H.clientY,h=H.clientY,f=performance.now(),p=f,y=0,T=d.wheelPos,b=null,g=0,E=0;const I=Math.min(d.stageW,d.stageH)||360;z=(N=(k=C.target)==null?void 0:k.closest)!=null&&N.call(k,"#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock")?Math.max(12,I*.045):Math.max(8,I*.03),L=!0},A=C=>{if(!L||C.touches.length!==1)return;const H=C.touches[0];if(g=H.clientX-u,E=H.clientY-c,!b){if(Math.hypot(g,E)<z)return;b=Math.abs(g)>Math.abs(E)*1.12?"x":"y",b==="y"&&(d.wheelDragActive=!0,T=d.wheelPos,dt(),We(!0))}if(C.preventDefault(),b==="x"){const x=l.selectedDate>=ce()&&g<0?.14:.42,F=Math.max(24,d.stageW*.115),k=Math.max(-F,Math.min(F,g*x));s(k)}else{const I=performance.now(),x=Math.max(1,I-p),F=(H.clientY-h)/x;y=y*.42+F*.58,h=H.clientY,p=I;const{slotSpan:k}=ct();Xt(T-E/k,!0)}},V=()=>{if(!L)return;if(L=!1,!b){r();return}const C=Math.max(1,performance.now()-f);if(b==="x"){let H=!1;const I=Math.abs(g)/C,x=Math.max(24,d.stageW*.095),F=Math.max(14,d.stageW*.05);if(Math.abs(g)>=x||I>.34&&Math.abs(g)>=F){const k=g>0?-1:1;k>0&&l.selectedDate>=ce()||(r(),xt(k),H=!0)}H||o()}else{d.wheelDragActive=!1,Jn();const{slotSpan:H}=ct(),I=Math.max(0,J().length-1),x=-(y*1e3)/H,F=Math.max(-2.1,Math.min(2.1,x*.17));let k=Math.round(d.wheelPos+F);if(k===Math.round(T)&&Math.abs(y)>.32&&Math.abs(E)>=14&&(k=Math.round(T)+(E<0?1:-1)),k=Math.max(0,Math.min(I,k)),k!==l.activeCategoryIndex){const N=k>l.activeCategoryIndex?1:-1;l.activeCategoryIndex=k,S("wheel"),oe({reaction:N>0?"cat-down":"cat-up",syncWheel:!1})}else oe({syncWheel:!1});ze(k,{initialVelocity:Math.max(-11,Math.min(11,x))})}b=null};e.addEventListener("touchstart",O,{passive:!0}),e.addEventListener("touchmove",A,{passive:!1}),e.addEventListener("touchend",V,{passive:!0}),e.addEventListener("touchcancel",V,{passive:!0});let v=null,w=0,$=0,P=!1,_=0,X=0,G=null;const R=C=>{if(t()||a(C.target))return;C.preventDefault(),clearTimeout(G),G=setTimeout(()=>{const k=!P&&Math.abs(d.currentDragX)>1,N=!P&&Math.abs($)>1;v=null,w=0,$=0,P=!1,X=0,k?o():r(),N&&(yt(),ze(l.activeCategoryIndex))},145);const H=Math.abs(C.deltaX),I=Math.abs(C.deltaY),x=Math.max(H,I);if(x<1)return;if(P)if(performance.now()-_>260&&x>X*1.65+6)P=!1,v=null,w=0,$=0;else{X=x;return}X=x,v||(v=H>I*1.15?"x":"y");const F=Math.max(32,Math.min(54,(d.stageW||380)*.11));if(v==="x"){w+=C.deltaX;const N=l.selectedDate>=ce()&&w>0?.14:.42,U=Math.max(20,d.stageW*.09);if(s(Math.max(-U,Math.min(U,-w*N))),Math.abs(w)>=F){const M=w>0?1:-1;P=!0,_=performance.now(),w=0,M>0&&l.selectedDate>=ce()?o():(r(),xt(M))}}else{$+=C.deltaY;const k=Math.max(-.45,Math.min(.45,$/F*.42));if(Xt(l.activeCategoryIndex+k,!1),Math.abs($)>=F){const N=$>0?1:-1;P=!0,_=performance.now(),$=0,yt();const U=l.activeCategoryIndex+N;U<0||U>=J().length?ze(l.activeCategoryIndex):Ht(N)}}};e.addEventListener("wheel",R,{passive:!1}),d.cleanupListeners.push(()=>{clearTimeout(G),r(),yt(),dt(),We(!1),e.removeEventListener("touchstart",O),e.removeEventListener("touchmove",A),e.removeEventListener("touchend",V),e.removeEventListener("touchcancel",V),e.removeEventListener("wheel",R)})}function Ht(e){const t=J();if(t.length<=1)return;const a=l.activeCategoryIndex+e;a<0||a>=t.length||(l.activeCategoryIndex=a,S("wheel"),oe({slideAxis:"y",slideDir:e,reaction:e>0?"cat-down":"cat-up"}))}function ta(e){const t=J();if(e<0||e>=t.length||e===l.activeCategoryIndex)return;const a=e>l.activeCategoryIndex?1:-1;l.activeCategoryIndex=e,S("wheel"),oe({slideAxis:"y",slideDir:a,reaction:a>0?"cat-down":"cat-up"})}function xt(e){var a;const t=Et(l.selectedDate,e);t>ce()||(Ie({playAudio:!1}),(a=d.splitflap)==null||a.blur(),l.selectedDate=t,S("day"),oe({slideAxis:"x",slideDir:e,reaction:e<0?"day-left":"day-right",animateNoteDay:!0}))}function vi(e){var a;if(e>ce()||e===l.selectedDate)return;Ie({playAudio:!1}),(a=d.splitflap)==null||a.blur();const t=e>l.selectedDate?1:-1;l.selectedDate=e,S("day"),oe({slideAxis:"x",slideDir:t,reaction:t<0?"day-left":"day-right",animateNoteDay:!0})}async function pt(e){const t=J()[l.activeCategoryIndex];if(!t||t.type!=="semaphore")return;const a=Te(l.selectedDate,t.id),i=(a==null?void 0:a.value_color)===e?null:e;await Xe(l.selectedDate,t.id,{value_color:i,value_num:null,feedbackKind:i?`lens-${i}`:"clear"})}function bi(e,t){const a=d.refs;if(!a||!t||ne())return;const i="cubic-bezier(0.22, 1, 0.36, 1)";if(e==="y"){const s=t>0?"18%":"-18%";a.timeBar&&!a.timeBar.classList.contains("is-hidden")&&Ee(a.timeBar,[{opacity:.25,transform:`translate3d(0, ${s}, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:240,easing:i})}else if(e==="x"){const s=t>0?"6%":"-6%";Ee(a.dayTrack,[{opacity:.65,transform:`translate3d(${s}, 0, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,easing:i})}}function oe({slideAxis:e=null,slideDir:t=0,reaction:a=null,animateNoteDay:i=!1,syncWheel:s=!0,fastDrag:r=!1}={}){var A,V,v,w,$,P,_,X,G,R,C,H,I,x,F;const o=d.refs;if(!d.mounted||!o)return;const u=l.selectedDate,c=J(),f=l.categories;l.activeCategoryIndex>=c.length&&(l.activeCategoryIndex=Math.max(0,c.length-1));const h=c[l.activeCategoryIndex]||null;if(!r){const k=ce(),N=u===k,U=Sa(u);if(o.monthLabel&&U!==d.lastMonthLabel&&(d.lastMonthLabel=U,o.monthLabel.textContent=U),o.daySlots&&o.daySlots.length===7){const D=u!==d.lastTimelineDate||k!==d.lastTimelineToday||d.lastTimelineIsos.length!==7;D&&(d.lastTimelineDate=u,d.lastTimelineToday=k,d.lastTimelineIsos=new Array(7));for(let W=0;W<7;W++){const j=D?Et(u,W-3):d.lastTimelineIsos[W];D&&(d.lastTimelineIsos[W]=j);const Q=o.daySlots[W],ge=j>k;if(D){const ue=j===u;Q.btn.dataset.jumpDay=j,Q.btn.disabled=ge,Q.btn.classList.toggle("is-active",ue),Q.btn.classList.toggle("is-future",ge),Q.wk.textContent=Ea(j),Q.num.textContent=La(j)}let ie="";if(!ge){if(h){const ue=Te(j,h.id);h.type==="semaphore"&&(ue!=null&&ue.value_color)?ie=ue.value_color:h.type==="numeric"&&Re(h,ue)&&(ie=ve(h,ue.value_num)||"")}if(!ie){for(let ue=0;ue<f.length;ue++)if(Re(f[ue],Te(j,f[ue].id))){ie="other";break}}}const ke=ie?`day-slot-dot ${ie}`:"day-slot-dot";Q.dot.className!==ke&&(Q.dot.className=ke)}}(A=o.jumpTodayBtn)==null||A.classList.toggle("hidden",N);const M=d.pendingNoteDate===u?d.pendingNoteText:((V=Yt(u))==null?void 0:V.note)||"";if(d.splitflap&&(i||d.lastNoteDateRendered!==u||!d.splitflap.isFocused())){const D=i&&d.lastNoteDateRendered!==null&&d.lastNoteDateRendered!==u;d.lastNoteDateRendered=u,d.splitflap.setValue(M,{animateDay:D})}}if(!h){o.catWheelDial&&d.wheelListSig!=="__empty__"&&(d.wheelListSig="__empty__",d.wheelItems=[],o.catWheelDial.innerHTML=`
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `),(v=o.timeBar)==null||v.classList.add("is-hidden"),(w=o.chronoFloorDock)==null||w.classList.add("is-retracted"),rn(!1);return}const p=Te(u,h.id),y=c.map(k=>`${k.id}|${k.name}|${k.type}|${k.frequency}`).join(";;"),T=y!==d.wheelListSig;if(T&&o.catWheelDial&&(d.wheelListSig=y,o.catWheelDial.innerHTML=c.map((k,N)=>{const U=(k.name||"").trim().length,M=U>22?" is-xlong":U>13?" is-long":"",D=k.type==="numeric"?"A tempo":k.frequency==="daily"?"Quotidiana":"Flessibile";return`
            <button type="button" class="cat-wheel-item" data-cat-idx="${N}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-status-dot" aria-hidden="true"></span>
                    <span class="cat-wheel-title${M}">${q(k.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${c.length>1?`<span class="cat-code">${N+1}/${c.length}</span><span>·</span>`:""}
                    <span class="${k.type==="numeric"?"cat-mode-time":""}">${D}</span>
                </span>
            </button>
        `}).join(""),d.wheelItems=Array.from(o.catWheelDial.querySelectorAll(".cat-wheel-item")).map(k=>({el:k,metaEl:k.querySelector(".cat-wheel-meta"),dotEl:k.querySelector(".cat-wheel-status-dot"),dotColor:"",dotOpacityStr:"",hidden:!1,canTap:null,centered:null,selected:null,zLayer:null}))),(!r||T)&&d.wheelItems.length===c.length)for(let k=0;k<c.length;k++){const N=c[k],U=d.wheelItems[k],M=Te(u,N.id);let D="";N.type==="semaphore"&&(M!=null&&M.value_color)?D=M.value_color:N.type==="numeric"&&Re(N,M)&&(D=ve(N,M.value_num)||""),U.dotColor!==D&&(U.dotColor=D,U.dotEl&&(U.dotEl.className=D?`cat-wheel-status-dot ${D}`:"cat-wheel-status-dot"))}s?ze(l.activeCategoryIndex,{immediate:T}):r||Oe();const b=h.type==="numeric",g=b&&ye(u,h.id),E=b&&p&&p.value_num!==null&&p.value_num!==void 0&&Number(p.value_num)>0?Number(p.value_num):0,L=b?Me(u,h.id):0,z=g?L/60:E,O=b?z>0?ve(h,z):null:(p==null?void 0:p.value_color)||null;Kt(o,O,{isNumeric:b,isChronoLive:g}),($=o.timeBar)==null||$.classList.toggle("is-hidden",!b),(P=o.timeBar)==null||P.classList.toggle("is-running",g),(_=o.chronoFloorDock)==null||_.classList.toggle("is-retracted",!b),(X=o.chronoFloorBtn)==null||X.classList.toggle("is-running",g),(G=o.chronoFloorBtn)==null||G.setAttribute("aria-pressed",String(g)),(R=o.chronoFloorBtn)==null||R.setAttribute("aria-label",g?"Metti in pausa cronometro":"Avvia cronometro"),o.chronoFloorBtn&&(o.chronoFloorBtn.disabled=!b),o.timePlus&&(o.timePlus.disabled=!b),rn(b,.51),b?((C=d.chronoSplitflap)!=null&&C.isFocused()||((H=d.chronoSplitflap)==null||H.setSeconds(L,{animate:!r}),(I=d.chronoSplitflap)==null||I.setInputValue(wt(L),`${h.name} (${h.unit||"min"}) — tocca per modificare`)),(x=d.chronoSplitflap)==null||x.setRunning(g),jt(o,h,O),o.timeMinus&&(o.timeMinus.disabled=g?L<=0:E<=0)):(F=d.chronoSplitflap)!=null&&F.isFocused()&&d.chronoSplitflap.blur(),e&&t!==0&&bi(e,t),a&&(a==="signal"?(K({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1150}),ae("left")):a==="cleared"?K({gazeX:-1.4,gazeY:0,headRot:-1.2,holdMs:700}):a==="cat-down"?K({gazeX:0,gazeY:1.5,headRot:2,holdMs:680}):a==="cat-up"?K({gazeX:0,gazeY:-1.5,headRot:-2,holdMs:680}):a==="day-left"?K({gazeX:-2.2,gazeY:0,headRot:-1.2,holdMs:620}):a==="day-right"&&K({gazeX:2.2,gazeY:0,headRot:1.2,holdMs:620}),Fe())}function wi(e){const t=se.popoverEl,a=se.popoverBackdrop;if(!t||!a)return;const i=l.selectedDate,s=J();t.innerHTML=`
        <div class="popover-title">Categorie · ${q(Pn(i))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${s.map((y,T)=>{const b=Te(i,y.id);let g="—";return y.type==="semaphore"&&(b!=null&&b.value_color)?g=`<span class="table-dot ${b.value_color}" style="width:11px;height:11px"></span>`:y.type==="numeric"&&Re(y,b)&&(g=`<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${ve(y,b.value_num)}" style="width:10px;height:10px"></span><span>${b.value_num} ${q(y.unit)}</span></span>`),`
                    <button class="cat-index-item ${T===l.activeCategoryIndex?"active":""}" data-pick-idx="${T}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${q(y.name)}</span>
                        </span>
                        <span class="cat-index-val">${g}</span>
                    </button>
                `}).join("")}
        </div>
    `,a.classList.remove("hidden"),t.classList.remove("hidden");const r=e.getBoundingClientRect(),o=t.getBoundingClientRect(),u=Math.max(8,window.innerWidth*.03),c=Math.max(10,window.innerHeight*.02),f=Math.max(6,window.innerHeight*.01),h=Math.max(u,Math.min(window.innerWidth-o.width-u,r.left));let p=r.bottom+f;p+o.height>window.innerHeight-c&&(p=Math.max(c,r.top-o.height-f)),t.style.left=`${(h/Math.max(1,window.innerWidth)*100).toFixed(2)}%`,t.style.top=`${(p/Math.max(1,window.innerHeight)*100).toFixed(2)}%`,t.querySelectorAll("[data-pick-idx]").forEach(y=>{y.addEventListener("click",()=>{const T=Number(y.dataset.pickIdx);it(),ta(T)})})}function xi(){var u,c,f;const e=se.modalBox;if(!e)return;const t=l.selectedDate,a=((u=Yt(t))==null?void 0:u.note)||"";e.innerHTML=`
        <div class="modal-header">
            <h3>Nota serale · ${q(Pn(t))}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <div class="field" style="margin-bottom:8px">
            <label for="daily-note-modal-input">Appunto veloce del giorno (salvataggio automatico)</label>
            <textarea id="daily-note-modal-input" class="note-textarea"
                      placeholder="Un pensiero veloce su questa giornata…">${q(a)}</textarea>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span id="note-save-status" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted)">
                ${a?"Salvata":"Pronta"}
            </span>
            <button id="note-done-btn" class="btn btn-primary btn-sm">Chiudi</button>
        </div>
    `;let i=null;const s=document.getElementById("daily-note-modal-input"),r=document.getElementById("note-save-status"),o=async()=>{clearTimeout(i),i=null;try{const h=await In(l.user.id,t,s.value,!1);l.notes=l.notes.filter(p=>p.entry_date!==t),h?(l.notes.unshift(h),l.notesMap.set(t,h)):l.notesMap.delete(t),r&&(r.textContent="Salvata"),m.dirty.history=!0,l.activeTab==="today"&&oe({})}catch{r&&(r.textContent="Errore salvataggio"),he("Impossibile salvare la nota.")}};Vt(()=>{i&&o()}),s==null||s.addEventListener("input",()=>{r&&(r.textContent="Salvataggio…"),clearTimeout(i),i=setTimeout(o,480)}),(c=document.getElementById("modal-close-btn"))==null||c.addEventListener("click",xe),(f=document.getElementById("note-done-btn"))==null||f.addEventListener("click",xe),s==null||s.focus()}async function Xe(e,t,{value_color:a,value_num:i,feedbackKind:s=null,silentFeedback:r=!1}){const o=a===null&&i==null,u=`${e}::${t}`,c=l.entries,f=l.entriesMap.get(u)||null,h=c.filter(y=>!(y.entry_date===e&&y.category_id===t));if(o)l.entriesMap.delete(u);else{const y={entry_date:e,category_id:t,value_color:a,value_num:i,is_demo:!1};h.unshift(y),l.entriesMap.set(u,y)}l.entries=h;const p=o?"cleared":"signal";if(!r){const y=s||(o?"clear":a?`lens-${a}`:"chrono-up");S(y)}l.activeTab==="today"&&d.mounted?(m.dirty.history=!0,oe({reaction:p}),rt()):le();try{o?await pa(l.user.id,e,t):await fa(l.user.id,{entry_date:e,category_id:t,value_color:a,value_num:i,is_demo:!1})}catch{l.entries=c,f?l.entriesMap.set(u,f):l.entriesMap.delete(u),l.activeTab==="today"&&d.mounted?(m.dirty.history=!0,oe({}),rt()):le(),S("warning"),he("Errore di sincronizzazione con Supabase.")}}function Ue(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function un(e){const[,t,a]=e.split("-");return`${Number(a)}/${Number(t)}`}function je(e){return Number.isFinite(e)?Number.isInteger(e)?String(e):e.toFixed(1).replace(".",","):"—"}function fn(e,t){return e==="green"?"var(--sem-green)":e==="yellow"?"var(--sem-yellow)":e==="red"?"var(--sem-red)":t}function ki(e,{category:t,dateSeries:a,entriesMap:i,chartType:s="line"}){if(!t){e.innerHTML='<div class="empty-state">Aggiungi una categoria a tempo dalle Impostazioni per vedere il grafico.</div>';return}const r=a.map((M,D)=>{const W=i.get(`${M}::${t.id}`),j=W&&W.value_num!==null&&W.value_num!==void 0&&Number(W.value_num)>0?Number(W.value_num):null;return{dateStr:M,idx:D,value:Number.isFinite(j)?j:null}}),o=r.filter(M=>M.value!==null),u=o.length,c=o.map(M=>M.value),f=c.reduce((M,D)=>M+D,0),h=u>0?f/u:NaN,p=u>0?Math.min(...c):NaN,y=u>0?Math.max(...c):NaN;if(u===0){e.innerHTML=`
            <div class="empty-state">
                Nessun tempo registrato per <strong>${Ue(t.name)}</strong> in questo periodo.
            </div>
        `;return}const T=620,b=220,g={top:22,right:16,bottom:32,left:42},E=T-g.left-g.right,L=b-g.top-g.bottom,{yellowMin:z,greenMin:O}=Ge(t),A=Math.max(...c,O,1),V=Math.ceil(A*1.15),v=r.length,w=M=>v===1?g.left+E/2:g.left+M/(v-1)*E,$=M=>g.top+L-M/V*L,P=[0,.33,.66,1].map(M=>{const D=Math.round(V*M),W=$(D);return`
            <line x1="${g.left}" y1="${W}" x2="${T-g.right}" y2="${W}"
                  stroke="var(--border-subtle)" stroke-dasharray="${M===0?"0":"3 4"}"/>
            <text x="${g.left-8}" y="${W+4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${D}</text>
        `}).join(""),_=Math.max(1,Math.ceil(v/6)),X=r.map((M,D)=>D!==0&&D!==v-1&&D%_!==0?"":`<text x="${w(D)}" y="${b-8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${un(M.dateStr)}</text>`).join(""),G=$(O),R=$(z),C=Math.abs(R-G)>=15,H=`
        <line x1="${g.left}" y1="${R}" x2="${T-g.right}" y2="${R}"
              stroke="var(--sem-yellow)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>
        ${C?`<text x="${T-g.right}" y="${R-4}" text-anchor="end"
              font-size="9.5" font-weight="600" fill="var(--sem-yellow)">Giallo ${z}</text>`:""}
        <line x1="${g.left}" y1="${G}" x2="${T-g.right}" y2="${G}"
              stroke="var(--sem-green)" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.82"/>
        <text x="${T-g.right}" y="${G-5}" text-anchor="end"
              font-size="10" font-weight="600" fill="var(--sem-green)">Verde ${O} ${Ue(t.unit)}</text>
    `,I=t.color||"#BD7052";let x="";if(s==="bar"){const M=Math.max(6,Math.min(28,E/Math.max(v,1)*.62));x=r.map((D,W)=>{if(D.value===null)return"";const j=w(W),Q=$(D.value),ge=Math.max(3,g.top+L-Q),ie=fn(ve(t,D.value),I);return`
                <rect class="chart-hit" data-idx="${W}"
                      x="${j-M/2}" y="${Q}" width="${M}" height="${ge}"
                      rx="${Math.min(6,M/2)}" fill="${ie}" opacity="0.9"/>
            `}).join("")}else{const M=o.map((ie,ke)=>`${ke===0?"M":"L"}${w(ie.idx).toFixed(1)},${$(ie.value).toFixed(1)}`).join(" "),D=o[0],W=o[o.length-1],j=o.length>1?`${M} L${w(W.idx).toFixed(1)},${(g.top+L).toFixed(1)} L${w(D.idx).toFixed(1)},${(g.top+L).toFixed(1)} Z`:"",Q=`grad_${t.id.replace(/[^a-zA-Z0-9]/g,"")}`,ge=o.map(ie=>{const ke=fn(ve(t,ie.value),I);return`
                <circle cx="${w(ie.idx)}" cy="${$(ie.value)}" r="5"
                        fill="var(--bg-canvas)" stroke="${ke}" stroke-width="2.8"/>
                <circle class="chart-hit" data-idx="${ie.idx}" cx="${w(ie.idx)}" cy="${$(ie.value)}"
                        r="16" fill="transparent" style="cursor:pointer"/>
            `}).join("");x=`
            <defs>
                <linearGradient id="${Q}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${I}" stop-opacity="0.26"/>
                    <stop offset="100%" stop-color="${I}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${j?`<path d="${j}" fill="url(#${Q})"/>`:""}
            ${o.length>1?`<path d="${M}" fill="none" stroke="${I}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:""}
            ${ge}
        `}e.innerHTML=`
        <div class="chart-wrap">
            <svg class="chart-svg" viewBox="0 0 ${T} ${b}" role="img" aria-label="Grafico ${Ue(t.name)}">
                ${P}
                ${H}
                ${x}
                ${X}
            </svg>
            <div class="chart-tooltip hidden"></div>
        </div>
        <div class="chart-stats-grid">
            <div class="chart-stat">
                <div class="chart-stat-val">${je(h)} <small>${Ue(t.unit)}</small></div>
                <div class="chart-stat-lbl">Media (${u}g)</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${je(p)}</div>
                <div class="chart-stat-lbl">Minimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${je(y)}</div>
                <div class="chart-stat-lbl">Massimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${je(f)}</div>
                <div class="chart-stat-lbl">Totale</div>
            </div>
        </div>
    `;const F=e.querySelector(".chart-wrap"),k=e.querySelector(".chart-tooltip"),N=e.querySelector(".chart-svg"),U=M=>{const D=r[M];if(!D||D.value===null)return;const W=N.getBoundingClientRect(),j=w(M)/T*W.width,Q=$(D.value)/b*W.height,ge=W.width*.16,ie=W.height*.15,ke=Math.max(ge,Math.min(W.width-ge,j)),ue=Math.max(ie,Q);k.innerHTML=`<strong>${un(D.dateStr)}</strong> · ${je(D.value)} ${Ue(t.unit)}`,k.style.left=`${(ke/Math.max(1,W.width)*100).toFixed(2)}%`,k.style.top=`${(ue/Math.max(1,W.height)*100).toFixed(2)}%`,k.classList.remove("hidden")};F.querySelectorAll(".chart-hit").forEach(M=>{const D=Number(M.dataset.idx);M.addEventListener("mouseenter",()=>U(D)),M.addEventListener("pointerdown",W=>{W.stopPropagation(),U(D)})}),F.addEventListener("mouseleave",()=>k.classList.add("hidden"))}function Ti(e,t){return t?e.type==="semaphore"?t.value_color||null:Re(e,t)&&ve(e,t.value_num)||null:null}function Mi(e){if(!e)return;const t=l.selectedDate;e.querySelectorAll("[data-open-day]").forEach(a=>{a.classList.toggle("is-selected",a.dataset.openDay===t)})}function Si(e){var t;!e||e>ce()||(Ie({playAudio:!1}),(t=d.splitflap)==null||t.blur(),l.selectedDate=e,S("day"),Ce("today"))}function Ei(e,t,a){const i=ce(),s=l.selectedDate,r=l.notesMap;return e?a.map(o=>{var u,c;return{iso:o.iso,day:o.day,month:l.historyMonth,wk:Ft[o.weekday],isOdd:o.day%2===1,isToday:o.isToday,isFuture:o.isFuture,isSelected:o.iso===s,hasNote:!!((c=(u=r.get(o.iso))==null?void 0:u.note)!=null&&c.trim())}}):t.map(o=>{var c,f;const u=St(o);return{iso:o,day:u.getDate(),month:u.getMonth(),wk:Ft[u.getDay()],isOdd:u.getDate()%2===1,isToday:o===i,isFuture:o>i,isSelected:o===s,hasNote:!!((f=(c=r.get(o))==null?void 0:c.note)!=null&&f.trim())}})}function Li(e,t){return l.categories.filter(a=>a.archived?e.some(i=>!i.isFuture&&Re(a,t.get(`${i.iso}::${a.id}`))):!0)}function Ii({isMonth:e,dayItems:t,entriesMap:a}){const i=Li(t,a);if(i.length===0)return`<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;const s=e?`style="--m-days:${t.length}"`:"";return`
        <div class="hist-matrix ${e?"is-month":"is-7d"}" ${s} role="region" aria-label="${e?"Storico mensile":"Ultimi 7 giorni"}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${i.map(r=>`
                    <div class="hist-habit-name ${r.archived?"is-archived":""}" title="${q(r.name)}${r.archived?" (archiviata)":""}">
                        <span class="hist-habit-text">${q(r.name)}</span>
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
                                    title="Apri ${r.day} ${Nt[r.month]} nell'Habitat"
                                    aria-label="Apri ${r.day} ${Nt[r.month]} nell'Habitat">
                                ${e?"":`<span class="hist-day-wk">${r.wk}</span>`}
                                <span class="hist-day-num">${r.day}</span>
                            </button>
                        `).join("")}
                </div>

                ${i.map(r=>`
                    <div class="hist-dot-row" aria-label="${q(r.name)}">
                        ${t.map(o=>{const u=o.isFuture?null:a.get(`${o.iso}::${r.id}`),c=o.isFuture?null:Ti(r,u);return`
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${o.isFuture?"is-future":c||"empty"}" aria-hidden="true"></span>
                                </span>
                            `}).join("")}
                    </div>
                `).join("")}
            </div>
        </div>
    `}function Ai(e){const t=l.entriesMap,a=l.historyView==="month",i=ce(),s=Ma(i,7),r=a?Ia(l.historyYear,l.historyMonth):[],o=a&&Aa(l.historyYear,l.historyMonth),u=Ei(a,s,r),c=a?r.filter(p=>!p.isFuture).map(p=>p.iso):s,f=l.categories.filter(p=>p.type!=="numeric"?!1:p.archived?c.some(y=>Re(p,t.get(`${y}::${p.id}`))):!0),h=f.find(p=>p.id===l.chartCategoryId)||f[0]||null;if(h&&(l.chartCategoryId=h.id),e.innerHTML=`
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
                        <span class="hist-month-title">${Dn[l.historyMonth]} ${l.historyYear}</span>
                        ${o?"":'<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>'}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${o?"disabled":""}>›</button>
                </div>
            `:""}

            ${Ii({isMonth:a,dayItems:u,entriesMap:t})}
        </section>

        ${f.length>0?`
            <!-- SEZIONE 2: ANDAMENTO CATEGORIE A TEMPO (INTEGRATO SULLA PARETE) -->
            <section class="chart-section" aria-label="Andamento categorie a tempo">
                <span class="hist-section-kicker">Andamento tempo</span>
                <div class="chart-controls">
                    <select id="chart-cat-select" class="select chart-select">
                        ${f.map(p=>`<option value="${q(p.id)}" ${p.id===(h==null?void 0:h.id)?"selected":""}>${q(p.name)}${p.unit?` (${q(p.unit)})`:""}${p.archived?" · archiviata":""}</option>`).join("")}
                    </select>
                    <div class="segmented">
                        <button class="seg-btn ${l.chartType==="line"?"active":""}" data-chart-type="line">Linea</button>
                        <button class="seg-btn ${l.chartType==="bar"?"active":""}" data-chart-type="bar">Barre</button>
                    </div>
                </div>
                <div id="quant-chart-mount"></div>
            </section>
        `:""}
    `,f.length>0){const p=document.getElementById("quant-chart-mount");ki(p,{category:h,dateSeries:c.length>0?c:s,entriesMap:t,chartType:l.chartType})}$i(a)}function $i(e){var a,i,s,r;document.querySelectorAll("#pane-history [data-hist-view]").forEach(o=>{o.addEventListener("click",()=>{const u=o.dataset.histView;u!==l.historyView&&(l.historyView=u,S("toggle-on"),le())})}),(a=document.getElementById("hist-prev-month"))==null||a.addEventListener("click",()=>{_t(-1)&&(S("tick"),le())}),(i=document.getElementById("hist-next-month"))==null||i.addEventListener("click",()=>{_t(1)&&(S("tick"),le())}),(s=document.getElementById("hist-today-month"))==null||s.addEventListener("click",()=>{const o=new Date;l.historyYear=o.getFullYear(),l.historyMonth=o.getMonth(),S("day"),le()});const t=e?document.getElementById("hist-section"):null;if(t){let o=0,u=0;t.addEventListener("touchstart",c=>{c.touches.length===1&&(o=c.touches[0].clientX,u=c.touches[0].clientY)},{passive:!0}),t.addEventListener("touchend",c=>{if(c.changedTouches.length!==1)return;const f=c.changedTouches[0].clientX-o,h=c.changedTouches[0].clientY-u;if(Math.abs(f)>=48&&Math.abs(f)>Math.abs(h)*1.45){const p=f>0?-1:1;_t(p)&&(S("tick"),le())}},{passive:!0})}document.querySelectorAll("#pane-history [data-open-day]").forEach(o=>{o.addEventListener("click",()=>{o.disabled||Si(o.dataset.openDay)})}),(r=document.getElementById("chart-cat-select"))==null||r.addEventListener("change",o=>{l.chartCategoryId=o.target.value,S("tick"),le()}),document.querySelectorAll("#pane-history [data-chart-type]").forEach(o=>{o.addEventListener("click",()=>{const u=o.dataset.chartType;u!==l.chartType&&(l.chartType=u,S("toggle-on"),le())})})}const fe={onReloadUserState:null,onSignedOut:null};let et=null;function Ci(e){Object.assign(fe,e)}function _i(){const e=l.entriesMap,t=l.notesMap,a=[...new Set([...l.entries.map(o=>o.entry_date),...l.notes.map(o=>o.entry_date)])].sort().reverse(),i=["Data",...l.categories.map(o=>o.unit?`${o.name} (${o.unit})`:o.name),"Nota"],s=a.map(o=>{var f;const u=l.categories.map(h=>{const p=e.get(`${o}::${h.id}`);return p?h.type==="semaphore"?p.value_color||"":p.value_num??"":""}),c=(((f=t.get(o))==null?void 0:f.note)||"").replace(/"/g,'""');return[o,...u,`"${c}"`].join(",")}),r="\uFEFF"+[i.map(o=>`"${o.replace(/"/g,'""')}"`).join(","),...s].join(`
`);Nn(r,`oneto-${l.profile.slug}-${ce()}.csv`,"text/csv;charset=utf-8"),S("confirm"),he("CSV esportato.")}function Ri(){const e={app:pe.APP_NAME,app_version:pe.APP_VERSION,schema_version:pe.SCHEMA_VERSION,exported_at:new Date().toISOString(),profile:l.profile.display_name,settings:l.settings,categories:l.categories,entries:l.entries,notes:l.notes};Nn(JSON.stringify(e,null,2),`oneto-backup-${l.profile.slug}-${ce()}.json`,"application/json"),S("confirm"),he("Backup JSON scaricato.")}async function Di(e){var a,i;const t=(a=e.target.files)==null?void 0:a[0];if(t)try{const s=await t.text(),r=JSON.parse(s),o=ia(r);await ha(l.user.id,o),await((i=fe.onReloadUserState)==null?void 0:i.call(fe)),le(),S("confirm"),he("Backup ripristinato!")}catch(s){S("warning"),he(`Errore ripristino: ${s.message}`)}finally{e.target.value=""}}function pn(e){const t=e.type==="numeric"?Ge(e):null;return`${e.type==="semaphore"?"Semaforo":`A tempo (${q(e.unit||"min")} · G ${t.yellowMin} · V ${t.greenMin})`} · ${e.frequency==="daily"?"Quotidiana":"Flessibile"}`}function Bi(e){et&&(et(),et=null);const t=l.settings,a=J(),i=On(),s=!!l.showArchivedSettings&&i.length>0,r=p=>`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,o='<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>',u=r('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'),c=r('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),f=r('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),h=r('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');e.innerHTML=`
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
                    ${a.map((p,y)=>`
                        <div class="cat-manage-item" data-cat-id="${q(p.id)}" data-idx="${y}" role="listitem">
                            ${a.length>1?`
                                <button type="button" class="cat-drag-handle"
                                        data-drag-handle="1"
                                        aria-label="Trascina ${q(p.name)} per riordinare"
                                        title="Trascina per riordinare">${o}</button>
                            `:""}
                            <div class="cat-manage-info">
                                <div class="cat-manage-title">${q(p.name)}</div>
                                <div class="cat-manage-sub">${pn(p)}</div>
                            </div>
                            <div class="cat-manage-actions">
                                <button type="button" class="mini-icon-btn" data-edit-cat-id="${q(p.id)}" title="Modifica" aria-label="Modifica ${q(p.name)}">${f}</button>
                                <button type="button" class="mini-icon-btn" data-archive-cat-id="${q(p.id)}" title="Archivia" aria-label="Archivia ${q(p.name)}">${u}</button>
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${q(p.id)}" title="Elimina" aria-label="Elimina ${q(p.name)}">${h}</button>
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
                                        <div class="cat-manage-title">${q(p.name)}</div>
                                        <div class="cat-manage-sub">${pn(p)}</div>
                                    </div>
                                    <div class="cat-manage-actions">
                                        <button type="button" class="restore-cat-btn" data-restore-cat-id="${q(p.id)}" aria-label="Ripristina ${q(p.name)}">
                                            ${c}
                                            <span>Ripristina</span>
                                        </button>
                                        <button type="button" class="mini-icon-btn danger" data-del-cat-id="${q(p.id)}" title="Elimina definitivamente" aria-label="Elimina ${q(p.name)}">${h}</button>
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
                <button id="set-tech-marks-switch" class="switch ${at()?"on":""}" role="switch" aria-checked="${at()}"></button>
            </div>
        </section>

        <!-- SEZIONE 3: PROFILO & DATI -->
        <section class="settings-section" aria-label="Profilo e dati">
            <h3 class="settings-kicker">Profilo & Dati</h3>

            <div class="settings-account-row">
                <div class="settings-account-info">
                    <span class="profile-dot" style="background:${q(l.profile.avatar_color||"#BD7052")}">
                        ${q(l.profile.display_name.charAt(0).toUpperCase())}
                    </span>
                    <div>
                        <div class="settings-account-name">${q(l.profile.display_name)}</div>
                        <div class="settings-account-ver">v${pe.APP_VERSION} · schema ${pe.SCHEMA_VERSION}</div>
                    </div>
                </div>
                <button id="settings-logout-btn" class="btn btn-danger btn-sm">Cambia profilo</button>
            </div>

            <div class="actions-grid settings-data-actions">
                <button id="export-csv-btn" class="btn btn-recessed btn-sm">Esporta CSV</button>
                <button id="export-json-btn" class="btn btn-recessed btn-sm">Backup JSON</button>
                <label class="btn btn-recessed btn-sm" style="cursor:pointer">
                    Ripristina JSON
                    <input id="import-json-input" type="file" accept="application/json" class="hidden">
                </label>
            </div>
        </section>
    `,Oi()}async function hn(e){var o;const a=((o=J()[l.activeCategoryIndex])==null?void 0:o.id)||null,i=On(),s=[...e,...i].map((u,c)=>({...u,sort_order:c+1})),r=l.categories;if(l.categories=s,a){const u=e.findIndex(c=>c.id===a);u>=0&&(l.activeCategoryIndex=u)}le();try{await Ln(l.user.id,l.categories)}catch{l.categories=r,le(),S("warning"),he("Impossibile salvare il nuovo ordine.")}}async function mn(e,t){var h;const a=l.categories.find(p=>p.id===e);if(!a||!!a.archived===t)return;const i=l.categories,r=((h=J()[l.activeCategoryIndex])==null?void 0:h.id)||null,o={...a,archived:t},u=l.categories.filter(p=>p.id!==e&&!p.archived),c=l.categories.filter(p=>p.id!==e&&!!p.archived);t?c.unshift(o):u.push(o);const f=[...u,...c].map((p,y)=>({...p,sort_order:y+1}));if(l.categories=f,r&&r!==e){const p=u.findIndex(y=>y.id===r);l.activeCategoryIndex=p>=0?p:Math.max(0,Math.min(l.activeCategoryIndex,u.length-1))}else l.activeCategoryIndex=Math.max(0,Math.min(l.activeCategoryIndex,u.length-1));c.length===0&&(l.showArchivedSettings=!1),S(t?"toggle-off":"confirm"),le();try{const p=f.find(y=>y.id===e)||o;await En(l.user.id,p),await Ln(l.user.id,f),he(t?`"${a.name}" archiviata. Lo storico resta intatto.`:`"${a.name}" ripristinata nell'Habitat.`)}catch{l.categories=i,le(),S("warning"),he("Errore di sincronizzazione con Supabase.")}}function Pi(e){if(!e)return;const t=Array.from(e.querySelectorAll(".cat-manage-item"));if(t.length<=1)return;t.forEach((s,r)=>{const o=s.querySelector("[data-drag-handle]");o==null||o.addEventListener("keydown",async u=>{if(u.key!=="ArrowUp"&&u.key!=="ArrowDown")return;u.preventDefault();const c=u.key==="ArrowUp"?-1:1,f=r+c,h=J();if(f<0||f>=h.length)return;const p=[...h];[p[r],p[f]]=[p[f],p[r]],S("drag-step"),await hn(p)})});let a=null;const i=s=>{var w,$,P;if(s.pointerType==="mouse"&&s.button!==0)return;const r=($=(w=s.target).closest)==null?void 0:$.call(w,"[data-drag-handle]");if(!r)return;const o=r.closest(".cat-manage-item");if(!o)return;const u=Array.from(e.querySelectorAll(".cat-manage-item")),c=u.indexOf(o);if(c<0||u.length<=1)return;s.preventDefault();try{(P=r.setPointerCapture)==null||P.call(r,s.pointerId)}catch{}const f=u.map(_=>_.getBoundingClientRect()),h=f[c].height||54,p=f.map(_=>_.top+_.height/2),y=s.clientY,T=f[0].top-f[c].top-8,b=f[f.length-1].bottom-f[c].bottom+8;e.classList.add("is-reordering"),o.classList.add("is-dragging"),S("drag-grab");let g=c,E=0,L=null;const z=()=>{if(L=null,!a)return;const _=Math.max(T,Math.min(b,E));o.style.transform=`translate3d(0, ${_.toFixed(1)}px, 0) scale(1.015)`;const X=p[c]+_;let G=c;if(_<0)for(let R=c-1;R>=0;R--)X<p[R]&&(G=R);else if(_>0)for(let R=c+1;R<p.length;R++)X>p[R]&&(G=R);if(G!==g){g=G,S("drag-step");for(let R=0;R<u.length;R++){if(R===c)continue;let C=0;c<g&&R>c&&R<=g?C=-h:c>g&&R>=g&&R<c&&(C=h),u[R].style.transform=C?`translate3d(0, ${C.toFixed(1)}px, 0)`:""}}},O=_=>{!a||_.pointerId!==a.pointerId||(_.preventDefault(),E=_.clientY-y,L||(L=requestAnimationFrame(z)))},A=async(_=!1)=>{var G;if(!a)return;const X=g;L&&(cancelAnimationFrame(L),L=null),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",V),window.removeEventListener("pointercancel",v);try{(G=r.releasePointerCapture)==null||G.call(r,a.pointerId)}catch{}a=null,et=null,e.classList.remove("is-reordering"),o.classList.remove("is-dragging");for(const R of u)R.style.transform="";if(!_&&X!==c){const R=J();if(c<R.length&&X<R.length){const C=[...R],[H]=C.splice(c,1);C.splice(X,0,H),S("drag-drop"),await hn(C)}}},V=_=>{!a||_.pointerId!==a.pointerId||A(!1)},v=_=>{!a||_.pointerId!==a.pointerId||A(!0)};a={pointerId:s.pointerId},et=()=>A(!0),window.addEventListener("pointermove",O,{passive:!1}),window.addEventListener("pointerup",V),window.addEventListener("pointercancel",v)};e.addEventListener("pointerdown",i)}function Oi(){var i,s,r,o,u,c;(i=document.getElementById("add-cat-btn"))==null||i.addEventListener("click",()=>{S("action"),gn(null)}),Pi(document.getElementById("active-cats-list")),document.querySelectorAll("#pane-settings [data-edit-cat-id]").forEach(f=>{f.addEventListener("click",()=>{const h=l.categories.find(p=>p.id===f.dataset.editCatId);h&&(S("action"),gn(h))})}),document.querySelectorAll("#pane-settings [data-archive-cat-id]").forEach(f=>{f.addEventListener("click",()=>{mn(f.dataset.archiveCatId,!0)})}),document.querySelectorAll("#pane-settings [data-restore-cat-id]").forEach(f=>{f.addEventListener("click",()=>{mn(f.dataset.restoreCatId,!1)})}),(s=document.getElementById("toggle-archived-btn"))==null||s.addEventListener("click",()=>{l.showArchivedSettings=!l.showArchivedSettings,S(l.showArchivedSettings?"toggle-on":"toggle-off"),le()}),document.querySelectorAll("#pane-settings [data-del-cat-id]").forEach(f=>{f.addEventListener("click",()=>{const h=l.categories.find(p=>p.id===f.dataset.delCatId);h&&(S("warning"),Fi({title:`Elimina "${h.name}"`,message:"Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.",confirmLabel:"Elimina",danger:!0,onConfirm:async()=>{var p;S("clear"),await ua(l.user.id,h.id),await((p=fe.onReloadUserState)==null?void 0:p.call(fe)),le(),he("Abitudine eliminata.")}}))})});const e=document.getElementById("set-theme-switch");e==null||e.addEventListener("click",async()=>{const f=l.settings.theme==="light"?"dark":"light",h=f!=="light";l.settings.theme=f,Fn(f),e.classList.toggle("on",h),e.setAttribute("aria-checked",String(h)),S(h?"toggle-on":"toggle-off");try{await vt(l.user.id,{theme:f})}catch{}});const t=document.getElementById("set-sound-switch");t==null||t.addEventListener("click",async()=>{const f=!l.settings.sound_enabled;l.settings.sound_enabled=f,t.classList.toggle("on",f),t.setAttribute("aria-checked",String(f)),f&&S("toggle-on");try{await vt(l.user.id,{sound_enabled:f})}catch{}});const a=document.getElementById("set-tech-marks-switch");a==null||a.addEventListener("click",()=>{const f=!at();Ca(f),a.classList.toggle("on",f),a.setAttribute("aria-checked",String(f)),S(f?"toggle-on":"toggle-off")}),(r=document.getElementById("settings-logout-btn"))==null||r.addEventListener("click",async()=>{var f;S("action"),await ba(),l.authenticated=!1,l.user=null,l.profile=null,l.profiles=await ga(),(f=fe.onSignedOut)==null||f.call(fe)}),(o=document.getElementById("export-csv-btn"))==null||o.addEventListener("click",_i),(u=document.getElementById("export-json-btn"))==null||u.addEventListener("click",Ri),(c=document.getElementById("import-json-input"))==null||c.addEventListener("change",Di)}function gn(e){const t=se.modalBox;if(!t)return;const a=!!e,i=e||{id:`cat_${Date.now()}`,name:"",icon:"●",type:"semaphore",frequency:"daily",unit:"min",quick_chips:[15,30],target:30,color:"#BD7052",sort_order:J().length+1,archived:!1},{yellowMin:s,greenMin:r}=Ge(i);t.innerHTML=`
        <div class="modal-header">
            <h3>${a?"Modifica abitudine":"Nuova abitudine"}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome (max ${Ct} caratteri)</label>
                <input id="cat-name" class="input" required maxlength="${Ct}" value="${q(i.name)}" placeholder="Es. Lettura">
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
                        <input id="cat-unit" class="input" value="${q(i.unit||"min")}" placeholder="min, ore, pag">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${q(i.color||"#BD7052")}">
                    </div>
                </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:16px">
                <button type="button" id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Salva</button>
            </div>
        </form>
    `,Vt();const o=document.getElementById("cat-type"),u=document.getElementById("quant-extra-fields"),c=document.getElementById("cat-target-yellow"),f=document.getElementById("cat-target-green"),h=document.getElementById("cat-unit"),p=document.getElementById("cat-target-preview"),y=()=>{if(!p)return;const T=Math.max(1,Number(c==null?void 0:c.value)||15),b=Math.max(T+1,Number(f==null?void 0:f.value)||T*2),g=q(((h==null?void 0:h.value)||"min").trim()||"min");p.innerHTML=`
            <span class="target-band"><i class="target-dot red"></i>&lt; ${T} ${g}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${T}–${b-1} ${g}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${b} ${g}</span>
        `};y(),o.addEventListener("change",()=>{u.classList.toggle("hidden",o.value!=="numeric"),S("tick")}),c==null||c.addEventListener("input",y),f==null||f.addEventListener("input",y),h==null||h.addEventListener("input",y),document.getElementById("modal-close-btn").addEventListener("click",xe),document.getElementById("modal-cancel-btn").addEventListener("click",xe),document.getElementById("cat-form").addEventListener("submit",async T=>{var A;T.preventDefault();const b=o.value==="numeric",g=Number(c.value),E=Number(f.value),L=Number.isFinite(g)&&g>=1?g:15,z=Number.isFinite(E)&&E>L?E:L+Ne,O={id:i.id,name:document.getElementById("cat-name").value.trim().slice(0,Ct),icon:i.icon||"●",type:o.value,frequency:document.getElementById("cat-freq").value,unit:b?h.value.trim()||"min":"",step:b?Ne:1,target:b?z:null,color:document.getElementById("cat-color").value||"#BD7052",quick_chips:b?[L,z]:[],sort_order:i.sort_order,archived:!!i.archived};xe(),S("confirm"),await En(l.user.id,O),await((A=fe.onReloadUserState)==null?void 0:A.call(fe)),le(),he(a?"Abitudine aggiornata.":"Abitudine aggiunta.")})}function Fi({title:e,message:t,confirmLabel:a="Conferma",danger:i=!1,onConfirm:s}){const r=se.modalBox;r&&(r.innerHTML=`
        <div class="modal-header">
            <h3>${q(e)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${q(t)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${i?"btn-danger":"btn-primary"}" style="flex:1">${q(a)}</button>
        </div>
    `,Vt(),document.getElementById("modal-close-btn").addEventListener("click",xe),document.getElementById("modal-cancel-btn").addEventListener("click",xe),document.getElementById("modal-confirm-btn").addEventListener("click",async()=>{xe(),await s()}))}ni({mountHabitat:hi,updateHabitat:oe,teardownHabitat:pi,flushHabitatNote:Ie,renderHistory:Ai,syncHistorySelectedDay:Mi,renderSettings:Bi});Ci({onReloadUserState:Qt,onSignedOut:()=>kt()});Da();function yn(e,t=12e3,a="Timeout connessione a Supabase."){let i=null;return Promise.race([e.finally(()=>clearTimeout(i)),new Promise((s,r)=>{i=setTimeout(()=>r(new Error(a)),t)})])}async function na(){var e;if(typeof window<"u"&&(window.__onetoBooted=!0),Ra(),!vn()){Ni();return}try{const t=await yn(ma(),12e3,"Supabase non risponde. Controlla la connessione e riprova.");t.authenticated?(l.authenticated=!0,l.user=t.user,l.profile=t.profile,await yn(Qt(),12e3,"Caricamento dati troppo lento. Riprova."),Vn()):(l.authenticated=!1,l.profiles=t.profiles,kt())}catch(t){console.error(t),document.body.classList.remove("mode-habitat");const a=se.rootEl;if(!a)return;a.classList.remove("has-shell"),a.innerHTML=`
            <div class="login-screen">
                <div class="login-hero">
                    ${Mt(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${q(t.message||"Impossibile raggiungere Supabase.")}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `,(e=document.getElementById("retry-boot-btn"))==null||e.addEventListener("click",na)}}async function Qt(){const e=await Sn(l.user.id);l.settings=e.settings,l.categories=e.categories,l.entries=e.entries,l.notes=e.notes,$a(),Fn(l.settings.theme);const t=J();l.activeCategoryIndex>=t.length&&(l.activeCategoryIndex=Math.max(0,t.length-1));const a=t.find(i=>i.type==="numeric")||l.categories.find(i=>i.type==="numeric");(!l.chartCategoryId||!l.categories.some(i=>i.id===l.chartCategoryId))&&(l.chartCategoryId=a?a.id:null)}function Ni(){document.body.classList.remove("mode-habitat");const e=se.rootEl;e&&(e.classList.remove("has-shell"),e.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Mt(100)}
                <h1>Oneto</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `)}function kt(e=""){Yn(),document.body.classList.remove("mode-habitat");const t=se.rootEl;if(!t)return;t.classList.remove("has-shell");const a=l.profiles.find(s=>s.slug===l.selectedLoginSlug)||null;t.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Mt(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${l.profiles.map(s=>`
                    <button class="profile-card ${s.slug===l.selectedLoginSlug?"selected":""}"
                            data-slug="${q(s.slug)}">
                        <div class="profile-avatar-lg" style="background:${q(s.avatar_color)}">
                            ${q(s.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${q(s.display_name)}</div>
                        <span class="status-badge ${s.activated?"":"new"}">
                            ${s.activated?"Accedi":"Primo accesso"}
                        </span>
                    </button>
                `).join("")}
            </div>

            ${a?qi(a,e):""}
        </div>
    `,t.querySelectorAll(".profile-card").forEach(s=>{s.addEventListener("click",()=>{l.selectedLoginSlug=s.dataset.slug,kt(),setTimeout(()=>{var r;return(r=document.getElementById("auth-password"))==null?void 0:r.focus()},50)})});const i=document.getElementById("auth-form");i&&a&&i.addEventListener("submit",async s=>{var c;s.preventDefault();const r=document.getElementById("auth-submit-btn"),o=document.getElementById("auth-password").value,u=((c=document.getElementById("auth-confirm"))==null?void 0:c.value)||"";r.disabled=!0,r.textContent="Accesso in corso…";try{const f=a.activated?await va(a.slug,o):await ya(a.slug,o,u);l.authenticated=!0,l.user=f.user,l.profile=f.profile,l.selectedLoginSlug=null,await Qt(),Vn(),he(`Bentornato, ${l.profile.display_name}`)}catch(f){kt(f.message)}})}function qi(e,t){const a=!e.activated;return`
        <form id="auth-form" class="auth-panel">
            <h2>${a?`Ciao ${q(e.display_name)}`:`Bentornato, ${q(e.display_name)}`}</h2>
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

            ${t?`<div class="error-text">${q(t)}</div>`:""}

            <button id="auth-submit-btn" type="submit" class="btn btn-primary btn-block">
                ${a?"Attiva profilo ed entra":"Entra"}
            </button>
        </form>
    `}na();
