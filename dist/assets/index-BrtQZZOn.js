(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=a(o);fetch(o.href,s)}})();const ke={APP_VERSION:"1.0.0",SCHEMA_VERSION:2,SUPABASE_URL:"https://orgkaqcxqgrxmcvvatxc.supabase.co",SUPABASE_ANON_KEY:"sb_publishable_Ad1CNnUot_AwzUQan6dvbw_f1P4mXoO",INTERNAL_EMAIL_DOMAIN:"oneto.local"};function Wn(){return ke.SUPABASE_URL.startsWith("https://")&&!ke.SUPABASE_URL.includes("INSERISCI_QUI")&&!0&&ke.SUPABASE_ANON_KEY.length>20&&!ke.SUPABASE_ANON_KEY.includes("INSERISCI_QUI")}const La=[{id:"cat_sonno",name:"Sonno & Riposo",icon:"🌙",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#818CF8",sort_order:1},{id:"cat_energia",name:"Energia & Focus",icon:"⚡",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#F59E0B",sort_order:2},{id:"cat_alimentazione",name:"Alimentazione",icon:"🥗",type:"semaphore",frequency:"daily",unit:"",step:1,quick_chips:[],target:null,color:"#34D399",sort_order:3},{id:"cat_lettura",name:"Lettura / Studio",icon:"📖",type:"numeric",frequency:"daily",unit:"min",step:5,quick_chips:[15,30],target:30,color:"#60A5FA",sort_order:4},{id:"cat_sport",name:"Sport / Movimento",icon:"🏃",type:"numeric",frequency:"flexible",unit:"min",step:5,quick_chips:[20,45],target:45,color:"#46B882",sort_order:5},{id:"cat_tempo_me",name:"Tempo per me",icon:"🌿",type:"semaphore",frequency:"flexible",unit:"",step:1,quick_chips:[],target:null,color:"#D98A6C",sort_order:6}],zn=ke.SCHEMA_VERSION,Qt="__arch__:",Ct={schema_version:zn,theme:"light",sound_enabled:!0,reminder_enabled:!0,reminder_time:"21:30",reminder_personality:"gentile",demo_active:!1};function tt(e){const t=(e==null?void 0:e.target)!==null&&(e==null?void 0:e.target)!==void 0&&(e==null?void 0:e.target)!==""&&Number.isFinite(Number(e.target))&&Number(e.target)>0?Number(e.target):null,a=Array.isArray(e==null?void 0:e.quick_chips)?e.quick_chips.map(Number).filter(s=>Number.isFinite(s)&&s>0):[];let i=t,o=null;return a.length===2&&a[0]<a[1]&&(o=a[0],i===null&&(i=a[1])),i===null&&(i=30),(o===null||o>=i)&&(o=Math.max(1,Math.round(i*.5))),{yellowMin:o,greenMin:i}}function Me(e,t){if(t==null||t==="")return null;const a=Number(t);if(!Number.isFinite(a)||a<=0)return null;const{yellowMin:i,greenMin:o}=tt(e);return a>=o?"green":a>=i?"yellow":"red"}function pt(e,t=0){const a=e.type==="numeric"?"numeric":"semaphore",i=e.frequency==="flexible"?"flexible":"daily",o=a==="numeric"?5:1,{yellowMin:s,greenMin:r}=a==="numeric"?tt(e):{yellowMin:null,greenMin:null},l=String(e.icon||"").trim(),c=l.startsWith(Qt),f=c?l.slice(Qt.length).trim():l,p=typeof e.archived=="boolean"?e.archived:c;return{id:String(e.id||`cat_${Date.now()}_${t}`),name:String(e.name||"Nuova abitudine").trim(),icon:f||(a==="numeric"?"📊":"●"),type:a,frequency:i,unit:a==="numeric"?String(e.unit||"min").trim():"",step:o,quick_chips:a==="numeric"?[s,r]:[],target:a==="numeric"?r:null,color:String(e.color||"#60A5FA"),sort_order:Number.isFinite(Number(e.sort_order))?Number(e.sort_order):t+1,archived:p}}const bn={1:e=>(e.settings={...Ct,...e.settings||{},schema_version:1},e.categories=(e.categories||[]).map((t,a)=>pt(t,a)).sort((t,a)=>t.sort_order-a.sort_order),e),2:e=>(e.categories=(e.categories||[]).map((t,a)=>pt(t,a)).sort((t,a)=>t.sort_order-a.sort_order),e.settings={...Ct,...e.settings||{},schema_version:2},e)};function Aa(e){const t={settings:{...Ct,...e.settings||{}},categories:Array.isArray(e.categories)?[...e.categories]:[],entries:Array.isArray(e.entries)?[...e.entries]:[],notes:Array.isArray(e.notes)?[...e.notes]:[]};let i=Number(t.settings.schema_version)||0,o=!1;for(;i<zn;){const s=i+1;typeof bn[s]=="function"&&bn[s](t),i=s,t.settings.schema_version=i,o=!0}return t.categories=t.categories.map((s,r)=>pt(s,r)).sort((s,r)=>s.sort_order-r.sort_order),{state:t,migrated:o}}let Xt=null,It=null;function Ca(e){if(!e)return!1;const t=String(e.message||"").toLowerCase();return e.code==="PGRST204"||t.includes("archived")&&(t.includes("column")||t.includes("schema"))}function $a(e,t,a,i){const o=pt(t,a);if(i)return{user_id:e,...o};const{archived:s,...r}=o;return{user_id:e,...r,icon:s?`${Qt}${o.icon}`:o.icon}}async function cn(e,t,a,{single:i=!1,ignoreDuplicates:o=!1}={}){const s=It!==!1,r=f=>a.map((p,h)=>$a(t,p,p.sort_order??h,f)),l=async f=>{const p=i?r(f)[0]:r(f);let h=e.from("categories").upsert(p,{onConflict:"user_id,id",...o?{ignoreDuplicates:!0}:{}});return i&&(h=h.select().single()),h};let c=await l(s);if(c.error&&s&&Ca(c.error)?(It=!1,c=await l(!1)):!c.error&&s&&(It=!0),c.error)throw c.error;return c.data}function he(){if(!Wn())throw new Error("Supabase non configurato: imposta SUPABASE_URL e SUPABASE_ANON_KEY in js/config.js.");if(!Xt){if(!window.supabase||typeof window.supabase.createClient!="function")throw new Error("SDK Supabase non caricato. Verifica la connessione internet.");Xt=window.supabase.createClient(ke.SUPABASE_URL,ke.SUPABASE_ANON_KEY,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})}return Xt}async function Xn(){const e=he(),{data:t,error:a}=await e.rpc("get_public_profiles");if(a)throw a;return t||[]}async function Ra(e,t){const a=he(),{data:i,error:o}=await a.auth.signUp({email:e,password:t});if(o)throw o;return i}async function Hn(e,t){const a=he(),{data:i,error:o}=await a.auth.signInWithPassword({email:e,password:t});if(o)throw o;return i}async function Da(e){const t=he(),{data:a,error:i}=await t.rpc("activate_profile",{p_slug:e});if(i)throw i;return Array.isArray(a)?a[0]:a}async function Ba(){const e=he(),{data:t,error:a}=await e.auth.getSession();if(a)throw a;return t.session}async function Un(e){const t=he(),{data:a,error:i}=await t.from("app_profiles").select("slug, display_name, avatar_color, activated").eq("user_id",e).maybeSingle();if(i)throw i;return a}async function Fa(){const e=he(),{error:t}=await e.auth.signOut();if(t)throw t}async function Gn(e){const t=he(),{error:a}=await t.from("user_settings").upsert({user_id:e,...Ct,updated_at:new Date().toISOString()},{onConflict:"user_id",ignoreDuplicates:!0});if(a)throw a;const{count:i,error:o}=await t.from("categories").select("id",{count:"exact",head:!0}).eq("user_id",e);if(o)throw o;(!i||i===0)&&await cn(t,e,La,{ignoreDuplicates:!0})}async function Yn(e){const t=he(),[a,i,o,s]=await Promise.all([t.from("user_settings").select("*").eq("user_id",e).maybeSingle(),t.from("categories").select("*").eq("user_id",e).order("sort_order",{ascending:!0}),t.from("daily_entries").select("*").eq("user_id",e).order("entry_date",{ascending:!1}),t.from("daily_notes").select("*").eq("user_id",e).order("entry_date",{ascending:!1})]);if(a.error)throw a.error;if(i.error)throw i.error;if(o.error)throw o.error;if(s.error)throw s.error;if(!a.data)return await Gn(e),Yn(e);Array.isArray(i.data)&&i.data.length>0&&(It=Object.prototype.hasOwnProperty.call(i.data[0],"archived"));const{state:r,migrated:l}=Aa({settings:a.data,categories:i.data||[],entries:o.data||[],notes:s.data||[]});if(l)try{await Jt(e,{schema_version:r.settings.schema_version})}catch(c){console.warn("Aggiornamento schema_version rimandato:",c)}return r}async function Jt(e,t){const a=he(),{data:i,error:o}=await a.from("user_settings").upsert({user_id:e,...t,updated_at:new Date().toISOString()},{onConflict:"user_id"}).select().single();if(o)throw o;return i}async function Vn(e,t){const a=he(),i=await cn(a,e,[t],{single:!0});return pt(i,i.sort_order)}async function jn(e,t){const a=he(),i=t.map((o,s)=>({...o,sort_order:s+1}));await cn(a,e,i)}async function _a(e,t){const a=he(),{error:i}=await a.from("categories").delete().eq("user_id",e).eq("id",t);if(i)throw i}async function Pa(e,{entry_date:t,category_id:a,value_color:i=null,value_num:o=null,is_demo:s=!1}){const r=he(),{data:l,error:c}=await r.from("daily_entries").upsert({user_id:e,entry_date:t,category_id:a,value_color:i,value_num:o,is_demo:s,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date,category_id"}).select().single();if(c)throw c;return l}async function Oa(e,t,a){const i=he(),{error:o}=await i.from("daily_entries").delete().eq("user_id",e).eq("entry_date",t).eq("category_id",a);if(o)throw o}async function Kn(e,t,a,i=!1){const o=he(),s=a.trim();if(!s){const{error:c}=await o.from("daily_notes").delete().eq("user_id",e).eq("entry_date",t);if(c)throw c;return null}const{data:r,error:l}=await o.from("daily_notes").upsert({user_id:e,entry_date:t,note:s,is_demo:i,updated_at:new Date().toISOString()},{onConflict:"user_id,entry_date"}).select().single();if(l)throw l;return r}function Zn(e){return`${String(e).trim().toLowerCase()}@${ke.INTERNAL_EMAIL_DOMAIN}`}async function Na(){const e=await Ba();if(!e||!e.user)return{authenticated:!1,profiles:await Xn()};let t=await Un(e.user.id);if(!t){const a=(e.user.email||"Utente").split("@")[0];t={slug:a,display_name:a.charAt(0).toUpperCase()+a.slice(1),avatar_color:"#D98A6C",activated:!0}}return{authenticated:!0,user:e.user,profile:t}}async function qa(){return Xn()}async function Wa(e,t,a){if(!t||t.length<6)throw new Error("La password deve avere almeno 6 caratteri.");if(t!==a)throw new Error("Le due password non coincidono.");const i=Zn(e);let o;try{o=await Ra(i,t)}catch(r){if(r.message&&r.message.toLowerCase().includes("already registered"))o=await Hn(i,t);else throw new Error(Qn(r))}if(!(o!=null&&o.user))throw new Error('Sessione non creata. Verifica che "Confirm email" sia disattivato su Supabase.');const s=await Da(e);return await Gn(o.user.id),{user:o.user,profile:s}}async function za(e,t){if(!t)throw new Error("Inserisci la tua password personale.");const a=Zn(e);try{const i=await Hn(a,t),o=await Un(i.user.id);return{user:i.user,profile:o||{slug:e,display_name:e.charAt(0).toUpperCase()+e.slice(1),avatar_color:"#D98A6C",activated:!0}}}catch(i){throw new Error(Qn(i))}}async function Xa(){await Fa()}function Qn(e){const t=((e==null?void 0:e.message)||"").toLowerCase();return t.includes("invalid login credentials")?"Password non corretta. Riprova.":t.includes("password should be at least")?"Usa almeno 6 caratteri per la password.":t.includes("rate limit")?"Troppi tentativi ravvicinati: attendi un minuto.":(e==null?void 0:e.message)||"Errore durante l'accesso."}function Jn(e){return`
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
    `}function ea(e="on"){return`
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
    `}function Pt(e=82){const t=`oa_${e}`;return`
    <svg class="oneto-svg" width="${e}" height="${e}" viewBox="0 0 184 184" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${Jn(t)}
        <circle cx="92" cy="94" r="78" fill="rgba(189,112,82,0.12)"/>
        ${ea(t)}
    </svg>`}function Ha(){return`
    <svg class="oneto-sprite-svg" viewBox="10 12 166 168" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${Jn("osp")}
        <!-- Ombra morbida proiettata verso destra-basso (coerente con la luce del semaforo) + AO zoccoli -->
        <ellipse cx="101" cy="172.8" rx="48" ry="6.8" fill="url(#osp_ground)"/>
        <ellipse cx="71" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        <ellipse cx="113" cy="170.6" rx="11.5" ry="2.9" fill="rgba(30,22,17,0.34)"/>
        ${ea("osp")}
    </svg>`}function Ua(){return`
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
    </div>`}function dn({isLight:e=!0}){const t=e?"rgba(68,55,45,0.40)":"rgba(242,232,220,0.32)";return`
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
    </svg>`}const Ge=5,Ht=22,Ee=["today","history","settings"],Qe=.185,Ga=.235,ta=.24,en=["D","L","M","M","G","V","S"],na=["dom","lun","mar","mer","gio","ven","sab"],tn=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],aa=["GENNAIO","FEBBRAIO","MARZO","APRILE","MAGGIO","GIUGNO","LUGLIO","AGOSTO","SETTEMBRE","OTTOBRE","NOVEMBRE","DICEMBRE"];function ia(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${i}`}function fe(){return ia(new Date)}function Tt(e){return new Date(Number(e.slice(0,4)),Number(e.slice(5,7))-1,Number(e.slice(8,10)))}function Ot(e,t){const a=Tt(e);return a.setDate(a.getDate()+t),ia(a)}function Ya(e,t){const a=[];for(let i=t-1;i>=0;i--)a.push(Ot(e,-i));return a}function oa(e){const t=fe();if(e===t)return"Oggi";if(e===Ot(t,-1))return"Ieri";const a=Tt(e);return`${na[a.getDay()]} ${a.getDate()} ${tn[a.getMonth()]}`}function Va(e){const t=Number(e.slice(5,7))-1;return`${aa[t]||""} ${e.slice(0,4)}`}function ja(e){return en[Tt(e).getDay()]}function Ka(e){return String(Number(e.slice(8,10)))}function Za(e,t){const a=fe(),i=new Date(e,t+1,0).getDate(),o=`${e}-${String(t+1).padStart(2,"0")}`,s=[];for(let r=1;r<=i;r++){const l=`${o}-${String(r).padStart(2,"0")}`,c=new Date(e,t,r).getDay();s.push({iso:l,day:r,weekday:c,isMonday:c===1&&r>1,isToday:l===a,isFuture:l>a})}return s}function Qa(e,t){const a=new Date;return e===a.getFullYear()&&t===a.getMonth()}const m={mounted:!1,shellEl:null,trackEl:null,wallConcreteEl:null,floorTrackEl:null,tilesEl:null,activeBarEl:null,tileBtns:[],panes:{today:null,history:null,settings:null},paneList:[],dirty:{history:!0,settings:!0},tileW:120,lastActiveBtnIdx:-1,isGliding:!1,tabPos:0,tabTarget:0,tabVel:0,tabRafId:null,tabLastTs:0,scrubRafId:null,scrubActive:!1,suppressTileClick:!1,idleWarmId:null,idleWarmIsRic:!1,cleanupListeners:[]},n={mounted:!1,layerEl:null,walker:null,dodgeEl:null,leanEl:null,spriteBtn:null,headPivot:null,pupils:[],earLeft:null,earRight:null,stageW:390,walkerW:96,spotRatioByTab:[.78,.72,.68],x:.65,targetX:.65,targetTab:0,walking:!1,isTravel:!1,dir:0,visibleSpeed:Ga,offscreenSpeed:ta,peekX:null,peekDone:!1,isPeeking:!1,lastTripPeeked:!1,lastMood:"",lastTapKind:"",lastArrivalKind:"",lastTs:0,walkRafId:null,wakeTimer:null,startTimer:null,peekTimer:null,peekBlinkTimer:null,tapStrollTimer:null,lookTimer:null,happyTimer:null,isOffscreen:!1,visibleWalkActive:!1,visibleWalkDir:0,blinkTimer:null,blinkOffTimer:null,spontaneousTimer:null,gazeResetTimer:null,lastSpontaneousKind:"",dodgeMode:"none",dodgeSide:1,dodgeGoal:null,manualEdgeLock:!1,isUserScrolling:!1,scrollCheckRafId:null,scrollIdleTimer:null,dodgeReenterTimer:null,walkPauseX:null,walkPauseDone:!1,isWalkPaused:!1,walkPauseTimer:null,scrollCleanupFns:[],obstacleCache:new WeakMap,chronoButtonActive:!1,chronoButtonX:.51,pendingAction:null},_={running:!1,categoryId:null,entryDate:null,baseSeconds:0,startedAtMs:0,lastRenderedSec:-1,lastSemColor:null,tickTimer:null,secondsByKey:new Map},u={authenticated:!1,user:null,profile:null,profiles:[],selectedLoginSlug:null,activeTab:"today",selectedDate:fe(),activeCategoryIndex:0,settings:null,categories:[],entries:[],notes:[],entriesMap:new Map,notesMap:new Map,historyView:"7d",historyYear:new Date().getFullYear(),historyMonth:new Date().getMonth(),chartCategoryId:null,chartType:"line",showArchivedSettings:!1},d={mounted:!1,stageEl:null,refs:null,splitflap:null,chronoSplitflap:null,chamberW:390,chamberH:560,dialH:200,stageW:390,stageH:720,lastMonthLabel:"",lastTimelineDate:"",lastTimelineToday:"",lastTimelineIsos:[],wheelPos:0,wheelTarget:0,wheelVel:0,wheelRafId:null,wheelLastTs:0,wheelDragRafId:null,pendingWheelRawPos:null,pendingWheelLiveSwitch:!1,wheelSpinning:!1,wheelItems:[],wheelListSig:"",wheelDragActive:!1,suppressWheelClick:!1,lastNoteDateRendered:null,noteSaveTimer:null,pendingNoteDate:null,pendingNoteText:null,dragRafId:null,pendingDragX:0,pendingDragY:0,currentDragX:0,currentDragY:0,cleanupListeners:[]};function Ut(e){const t=new Date,a=t.getFullYear()*12+t.getMonth(),i=Math.min(a,u.historyYear*12+u.historyMonth+e),o=Math.floor(i/12),s=i%12;return o===u.historyYear&&s===u.historyMonth?!1:(u.historyYear=o,u.historyMonth=s,!0)}function H(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Ja(){const e=new Map;for(const a of u.entries)e.set(`${a.entry_date}::${a.category_id}`,a);u.entriesMap=e;const t=new Map;for(const a of u.notes)t.set(a.entry_date,a);u.notesMap=t}function ie(){return u.categories.filter(e=>!e.archived)}function sa(){return u.categories.filter(e=>!!e.archived)}function $e(e,t){return u.entriesMap.get(`${e}::${t}`)}function un(e){return u.notesMap.get(e)}function Re(e,t){return t?e.type==="semaphore"?!!t.value_color:t.value_num!==null&&t.value_num!==void 0&&Number(t.value_num)>0:!1}const wn=new WeakMap;let ot=null,nn=null;const le={get rootEl(){return typeof document<"u"?document.getElementById("app-root"):null},get modalBackdrop(){return typeof document<"u"?document.getElementById("modal-backdrop"):null},get modalBox(){return typeof document<"u"?document.getElementById("modal-box"):null},get popoverBackdrop(){return typeof document<"u"?document.getElementById("cell-popover-backdrop"):null},get popoverEl(){return typeof document<"u"?document.getElementById("cell-popover"):null}};function ne(){return!!(typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}function Ce(e,t,a){if(!e||typeof e.animate!="function"||ne())return null;const i=wn.get(e);if(i)try{i.cancel()}catch{}const o=e.animate(t,a);return wn.set(e,o),o}function mt(){try{return localStorage.getItem("oneto_tech_marks")==="1"}catch{return!1}}function ei(e){try{localStorage.setItem("oneto_tech_marks",e?"1":"0")}catch{}const t=document.getElementById("hab-tech-layer");if(t){const a=u.settings.theme==="light";t.innerHTML=e?dn({isLight:a}):""}}function Gt(e,t,a){const i=e*t,o=new Float32Array(i);let s=a>>>0;for(let r=0;r<i;r++)s=Math.imul(s,1664525)+1013904223>>>0,o[r]=s/4294967296*2-1;return o}function Yt(e,t,a,i,o){let s=(i-Math.floor(i))*t,r=(o-Math.floor(o))*a;const l=Math.floor(s),c=Math.floor(r),f=(l+1)%t,p=(c+1)%a,h=s-l,g=r-c,v=h*h*h*(h*(h*6-15)+10),b=g*g*g*(g*(g*6-15)+10),y=c*t,T=p*t,k=e[y+l]+(e[y+f]-e[y+l])*v,I=e[T+l]+(e[T+f]-e[T+l])*v;return k+(I-k)*b}function ti(){if(ot!==null)return ot;try{const t=document.createElement("canvas");t.width=256,t.height=256;const a=t.getContext("2d"),i=a.createImageData(256,256),o=i.data,s=Gt(2,2,13371),r=Gt(48,48,51827),l=Gt(112,112,94117);for(let p=0;p<256;p++){const h=p/256;for(let g=0;g<256;g++){const v=g/256,b=Yt(s,2,2,v,h),y=Yt(r,48,48,v,h),T=Yt(l,112,112,v,h),k=b*.2+y*.38+T*.42,I=(p*256+g)*4;k<0?(o[I]=44,o[I+1]=36,o[I+2]=30,o[I+3]=Math.min(140,Math.round(-k*195))):(o[I]=255,o[I+1]=251,o[I+2]=245,o[I+3]=Math.min(115,Math.round(k*155)))}}a.putImageData(i,0,0);let c=88213;const f=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296);a.fillStyle="rgba(42, 34, 28, 0.26)";for(let p=0;p<14;p++){const h=Math.round(f()*252)+2,g=Math.round(f()*252)+2;a.fillRect(h,g,1,1)}ot=t.toDataURL("image/png")}catch{ot=""}return ot}function ra(e){const t=e==="light"?"light":"dark",a=t==="light";document.documentElement.setAttribute("data-theme",t);const i=document.getElementById("meta-theme-color");i&&i.setAttribute("content",a?"#F2EBE0":"#25211D");try{localStorage.setItem("oneto_theme",t)}catch{}const o=document.getElementById("hab-tech-layer");o&&mt()&&(o.innerHTML=dn({isLight:a}))}function ni(){try{const e=document.createElement("canvas");e.width=180,e.height=180;const t=e.getContext("2d"),a=`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 184 184"><rect width="184" height="184" rx="40" fill="#EEE6DC"/>${Pt(184).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`,i=new Image;i.onload=()=>{t.drawImage(i,0,0,180,180);const o=document.getElementById("apple-touch-icon-link");o&&(o.href=e.toDataURL("image/png"))},i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}catch{}}function Ie(e){const t=document.getElementById("toast-container");if(!t)return;const a=document.createElement("div");a.className="toast",a.textContent=e,t.appendChild(a),setTimeout(()=>a.remove(),2500)}function fn(e=null){var t;nn=e,(t=le.modalBackdrop)==null||t.classList.remove("hidden")}function Ae(){var t;const e=nn;nn=null,(t=le.modalBackdrop)==null||t.classList.add("hidden"),typeof e=="function"&&e()}function gt(){var e,t;(e=le.popoverBackdrop)==null||e.classList.add("hidden"),(t=le.popoverEl)==null||t.classList.add("hidden")}function ai(){var e,t;(e=le.popoverBackdrop)==null||e.addEventListener("click",gt),(t=le.modalBackdrop)==null||t.addEventListener("click",a=>{a.target===le.modalBackdrop&&Ae()})}function ii(e,t,a){const i=e instanceof Blob?e:new Blob([e],{type:a}),o=URL.createObjectURL(i),s=document.createElement("a");s.href=o,s.download=t,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}const xn={detent:{web:6,native:{kind:"selection"},minGapMs:26},tap:{web:8,native:{kind:"impact",style:"LIGHT"},minGapMs:24},toggle:{web:10,native:{kind:"impact",style:"LIGHT"},minGapMs:30},step:{web:9,native:{kind:"impact",style:"LIGHT"},minGapMs:24},lens:{web:14,native:{kind:"impact",style:"MEDIUM"},minGapMs:36},clear:{web:7,native:{kind:"impact",style:"LIGHT"},minGapMs:30},grab:{web:12,native:{kind:"impact",style:"MEDIUM"},minGapMs:40},drop:{web:[7,22,9],native:{kind:"impact",style:"LIGHT"},minGapMs:40},flap:{web:5,native:{kind:"impact",style:"LIGHT"},minGapMs:45},happy:{web:[8,34,11],native:{kind:"notification",type:"SUCCESS"},minGapMs:70},confirm:{web:[9,28,12],native:{kind:"notification",type:"SUCCESS"},minGapMs:60},warning:{web:[14,36,14],native:{kind:"notification",type:"WARNING"},minGapMs:70}},kn=new Map;function oi(){var e,t;return typeof window>"u"?null:((t=(e=window.Capacitor)==null?void 0:e.Plugins)==null?void 0:t.Haptics)||null}function si(){var e;return!!((e=u.settings)!=null&&e.sound_enabled)}function ri(e,t){if(!e||!t)return!1;const{native:a,web:i}=t;try{let o;if((a==null?void 0:a.kind)==="selection"&&typeof e.selectionChanged=="function")o=e.selectionChanged();else if((a==null?void 0:a.kind)==="notification"&&typeof e.notification=="function")o=e.notification({type:a.type||"SUCCESS"});else if(typeof e.impact=="function")o=e.impact({style:(a==null?void 0:a.style)||"LIGHT"});else if(typeof e.vibrate=="function"){const s=Array.isArray(i)?i.reduce((r,l)=>r+l,0):Number(i)||10;o=e.vibrate({duration:s})}else return!1;return o&&typeof o.catch=="function"&&o.catch(()=>{}),!0}catch{return!1}}function li(e="tap"){if(!si())return!1;const t=xn[e]||xn.tap,a=typeof performance<"u"?performance.now():Date.now(),i=kn.get(e)||0;if(a-i<(t.minGapMs||24))return!1;kn.set(e,a);const o=oi();if(o&&ri(o,t))return!0;if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{return navigator.vibrate(t.web),!0}catch{return!1}return!1}let st=null,Mt=null;const Tn=new Map,ci={wheel:"detent",tick:"detent",day:"tap",tap:"tap",action:"tap","lens-red":"lens","lens-yellow":"lens","lens-green":"lens",clear:"clear","chrono-up":"step","chrono-down":"step","chrono-start":"lens","chrono-stop":"drop","toggle-on":"toggle","toggle-off":"toggle","drag-grab":"grab","drag-step":"detent","drag-drop":"drop",flap:"flap",happy:"happy",confirm:"confirm",warning:"warning"},di={wheel:28,tick:24,"drag-step":28,flap:40};function ui(){const e=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;if(!e)return null;if(st||(st=new e),st.state==="suspended")try{st.resume()}catch{}return st}function fi(e){if(Mt&&Mt.sampleRate===e.sampleRate)return Mt;const t=Math.max(1,Math.floor(e.sampleRate*.024)),a=e.createBuffer(1,t,e.sampleRate),i=a.getChannelData(0);for(let o=0;o<t;o++)i[o]=(Math.random()*2-1)*Math.exp(-o/(t*.26));return Mt=a,a}function de(e,t,{freq:a=1600,q:i=2.4,duration:o=.018,vol:s=.018,offsetSec:r=0}={}){const l=t+r,c=e.createBufferSource();c.buffer=fi(e);const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(a,l),f.Q.setValueAtTime(i,l);const p=e.createGain();p.gain.setValueAtTime(1e-4,l),p.gain.linearRampToValueAtTime(s,l+.0025),p.gain.exponentialRampToValueAtTime(1e-4,l+o),c.connect(f),f.connect(p),p.connect(e.destination),c.start(l),c.stop(l+o+.008)}function oe(e,t,{freq:a=440,endFreq:i=null,duration:o=.06,vol:s=.022,type:r="sine",attack:l=.008,offsetSec:c=0}={}){const f=t+c,p=e.createOscillator(),h=e.createGain();p.type=r,p.frequency.setValueAtTime(a,f),i!==null&&i!==a&&p.frequency.exponentialRampToValueAtTime(Math.max(40,i),f+o),h.gain.setValueAtTime(1e-4,f),h.gain.exponentialRampToValueAtTime(s,f+Math.min(l,o*.45)),h.gain.exponentialRampToValueAtTime(1e-4,f+o),p.connect(h),h.connect(e.destination),p.start(f),p.stop(f+o+.015)}function Nt(e="tap"){var a;if(!((a=u.settings)!=null&&a.sound_enabled))return!1;const t=di[e]||0;if(t>0){const i=typeof performance<"u"?performance.now():Date.now(),o=Tn.get(e)||0;if(i-o<t)return!1;Tn.set(e,i)}try{const i=ui();if(!i)return!1;const o=i.currentTime;switch(e){case"flap":de(i,o,{freq:1550,q:2.4,duration:.022,vol:.022});break;case"wheel":de(i,o,{freq:2150,q:3.1,duration:.013,vol:.014}),oe(i,o,{freq:310,endFreq:235,duration:.028,vol:.017,attack:.004});break;case"lens-red":de(i,o,{freq:1120,q:2,duration:.015,vol:.016}),oe(i,o,{freq:392,endFreq:384,duration:.072,vol:.026,attack:.007});break;case"lens-yellow":de(i,o,{freq:1220,q:2.1,duration:.015,vol:.016}),oe(i,o,{freq:440,endFreq:432,duration:.072,vol:.026,attack:.007});break;case"lens-green":de(i,o,{freq:1320,q:2.2,duration:.015,vol:.016}),oe(i,o,{freq:523.25,endFreq:516,duration:.076,vol:.026,attack:.007});break;case"clear":de(i,o,{freq:920,q:1.8,duration:.013,vol:.011}),oe(i,o,{freq:335,endFreq:255,duration:.068,vol:.022,attack:.006});break;case"chrono-up":de(i,o,{freq:2450,q:3.4,duration:.011,vol:.013}),oe(i,o,{freq:590,endFreq:640,duration:.042,vol:.02,attack:.005});break;case"chrono-down":de(i,o,{freq:2150,q:3.2,duration:.011,vol:.013}),oe(i,o,{freq:500,endFreq:450,duration:.042,vol:.019,attack:.005});break;case"chrono-start":de(i,o,{freq:1380,q:2.3,duration:.016,vol:.017}),oe(i,o,{freq:440,endFreq:554.37,duration:.058,vol:.023,attack:.006});break;case"chrono-stop":de(i,o,{freq:1120,q:2.1,duration:.016,vol:.016}),oe(i,o,{freq:493.88,endFreq:392,duration:.068,vol:.023,attack:.006});break;case"day":de(i,o,{freq:1750,q:2.6,duration:.012,vol:.011}),oe(i,o,{freq:515,endFreq:475,duration:.044,vol:.019,attack:.005});break;case"toggle-on":de(i,o,{freq:1850,q:2.6,duration:.011,vol:.012}),oe(i,o,{freq:390,endFreq:530,duration:.044,vol:.021,attack:.005});break;case"toggle-off":de(i,o,{freq:1350,q:2.2,duration:.011,vol:.011}),oe(i,o,{freq:455,endFreq:335,duration:.044,vol:.019,attack:.005});break;case"drag-grab":de(i,o,{freq:1200,q:2,duration:.014,vol:.014}),oe(i,o,{freq:270,endFreq:345,duration:.042,vol:.02,attack:.005});break;case"drag-step":de(i,o,{freq:1950,q:3,duration:.012,vol:.012}),oe(i,o,{freq:375,endFreq:340,duration:.026,vol:.016,attack:.004});break;case"drag-drop":de(i,o,{freq:1050,q:1.9,duration:.015,vol:.014}),oe(i,o,{freq:330,endFreq:245,duration:.052,vol:.022,attack:.006});break;case"action":oe(i,o,{freq:485,endFreq:515,duration:.048,vol:.02,attack:.006});break;case"confirm":oe(i,o,{freq:466.16,duration:.055,vol:.018,attack:.006,offsetSec:0}),oe(i,o,{freq:587.33,duration:.085,vol:.021,attack:.007,offsetSec:.055});break;case"warning":oe(i,o,{freq:280,duration:.052,vol:.019,attack:.006,offsetSec:0}),oe(i,o,{freq:250,duration:.062,vol:.018,attack:.006,offsetSec:.068});break;case"tick":de(i,o,{freq:1900,q:2.8,duration:.011,vol:.01}),oe(i,o,{freq:440,duration:.036,vol:.017,attack:.005});break;case"happy":oe(i,o,{freq:523.25,duration:.085,vol:.021,attack:.009,offsetSec:0}),oe(i,o,{freq:659.25,duration:.12,vol:.024,attack:.01,offsetSec:.072});break;case"tap":default:oe(i,o,{freq:560,duration:.068,vol:.024,attack:.007});break}return!0}catch{return!1}}function R(e="tap",{haptic:t=!0,sound:a=!0}={}){var i;if((i=u.settings)!=null&&i.sound_enabled&&(a&&Nt(e),t)){const o=typeof t=="string"?t:ci[e]||"tap";li(o)}}const hi=["button","label.btn","a","input","select",".cat-manage-item",".toggle-row",".settings-account-row",".settings-data-actions",".settings-kicker",".subview-title",".hist-section-kicker",".hist-month-nav",".hist-matrix",".chart-wrap",".chart-stat",".empty-state"].join(", "),pi=/^(BUTTON|A|INPUT|SELECT|LABEL)$/;function U(e,t){return e+Math.random()*(t-e)}function hn(e,t=.24){for(let a=0;a<7;a++){const i=U(.05,.95);if(Math.abs(i-e)>=t)return i}return e>.5?U(.06,.34):U(.66,.94)}function nt(e){const t=Math.min(.34,Math.max(.14,n.walkerW/Math.max(1,n.stageW)));if(e===0){const o=Math.max(.47,.94-t),s=n.chronoButtonActive?Math.min(o,Math.max(.66,(n.chronoButtonX||.51)+.16)):.43;return{minX:s,maxX:Math.max(s,o),wf:t}}const a=e+.06,i=e+Math.max(.54,.94-t);return{minX:a,maxX:i,wf:t}}function He(e){const{minX:t,maxX:a}=nt(e),i=n.spotRatioByTab[e]??.72;return t+Math.max(0,Math.min(1,i))*(a-t)}function an(e,t){const a=Math.min(.34,Math.max(.14,n.walkerW/Math.max(1,n.stageW)));return t>0?e+1-a*.48:e-a*.52}function qt(){clearTimeout(n.walkPauseTimer),n.walkPauseTimer=null,n.walkPauseX=null,n.walkPauseDone=!1,n.isWalkPaused=!1}function la(e,t){qt();const a=Math.abs(t-e);if(a<.18||ne())return;const i=a>=.48?.72:.45;Math.random()<i&&(n.walkPauseX=e+(t-e)*U(.32,.65),n.walkPauseDone=!1)}function Fe(e){if(!n.walker)return;const t=Math.round(Math.max(295,Math.min(485,88/Math.max(.14,e))));n.walker.style.setProperty("--oneto-stride-ms",`${t}ms`)}function Se(){var e;clearTimeout(n.peekTimer),clearTimeout(n.peekBlinkTimer),n.peekTimer=null,n.peekBlinkTimer=null,n.peekX=null,n.peekDone=!1,n.isPeeking&&(n.isPeeking=!1,(e=n.walker)==null||e.classList.remove("is-peeking","lean-left","lean-right"))}function ge(){n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),clearTimeout(n.wakeTimer),n.wakeTimer=null,clearTimeout(n.startTimer),n.startTimer=null,clearTimeout(n.tapStrollTimer),n.tapStrollTimer=null,qt()}function at(e){var t,a;return e==="history"?((t=m.panes)==null?void 0:t.history)||null:e==="settings"&&((a=m.panes)==null?void 0:a.settings)||null}function mi(e){if(!e)return null;const t=e.getBoundingClientRect();if(!t||t.width<=0||t.height<=0)return null;const a=e.scrollTop||0,i=e.querySelectorAll(hi),o=[];for(let r=0;r<i.length;r++){const l=i[r],c=l.getBoundingClientRect();!c||c.width<2||c.height<2||o.push({x0:c.left-t.left,x1:c.right-t.left,y0:c.top-t.top+a,y1:c.bottom-t.top+a,interactive:pi.test(l.tagName)})}const s={paneW:t.width,paneH:t.height,scrollHeight:e.scrollHeight||0,boxes:o};return n.obstacleCache.set(e,s),s}function Wt(e){if(!e)return null;const t=n.obstacleCache.get(e),a=e.scrollHeight||0;return t&&t.scrollHeight===a&&t.paneW>0&&t.paneH>0?t:mi(e)}function Le(e,t=1){const a=n.walker,i=n.dodgeEl;if(!a||!i)return;const o=a.classList.contains("is-dodging-crouch");a.classList.toggle("is-dodging-crouch",e),e?(a.classList.remove("is-dodging-edge","dodge-left","dodge-right"),i.style.setProperty("--dodge-sx","1.04"),i.style.setProperty("--dodge-sy","0.80"),a.style.setProperty("--dodge-rot",`${t*2.6}deg`),o||(ae(t<0?"right":"left"),Z({gazeX:-t*1.1,gazeY:-1.6,headRot:t*3,headTy:5.5,holdMs:0}))):(i.style.setProperty("--dodge-sx","1"),i.style.setProperty("--dodge-sy","1"),a.style.setProperty("--dodge-rot","0deg"),o&&!n.walking&&!n.isPeeking&&(ae(t<0?"left":"right"),Z({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:650})))}function ca(e=1){const t=n.walker;t&&(Le(!1,e),n.dodgeMode="edge",n.dodgeSide=e,t.classList.remove("lean-left","lean-right","dodge-left","dodge-right"),t.classList.add("is-dodging-edge",e<0?"dodge-left":"dodge-right"),ae(e>0?"left":"right"),Z({gazeX:-e*2.2,gazeY:-.45,headRot:-e*4.8,headTy:0,holdMs:0}))}function yt(){var e;(e=n.walker)==null||e.classList.remove("is-dodging-edge","dodge-left","dodge-right")}function $t(e,t,{allowMidPause:a=!0}={}){if(!n.mounted||!n.walker)return;Le(!1,t),yt(),n.dodgeMode="edge",n.dodgeSide=t;const i=an(e,t);if(Math.abs(i-n.x)<.015||ne()){ge(),Se(),n.dodgeGoal=null,n.walking=!1,n.isTravel=!1,n.dir=0,n.x=i,n.targetX=i,J(),ca(t);return}ge(),Se(),n.dodgeGoal="edge",n.targetTab=e,n.targetX=i,n.dir=i>=n.x?1:-1,n.isTravel=!1;const s=U(Qe*.8,Qe*1.04);n.visibleSpeed=s,Fe(s),a&&la(n.x,i),n.walking=!0,n.lastTs=performance.now(),J(),pe()}function Mn(e){if(!n.mounted||!n.walker)return;const t=at(Ee[e]),a=t?Wt(t):null,{minX:i,maxX:o}=nt(e);let s=He(e);if(a&&a.boxes.length>0){const c=vt(t,a,s,e);if(c.hitInteractive||c.maxOverlap>0){let f=null;for(let p=0;p<5;p++){const h=hn(n.spotRatioByTab[e]??.5,.22),g=i+h*(o-i),v=vt(t,a,g,e);if(!v.hitInteractive&&v.maxOverlap===0){n.spotRatioByTab[e]=h,f=g;break}}if(f===null)return;s=f}}if(yt(),Le(!1),n.dodgeMode="none",n.manualEdgeLock=!1,Math.abs(s-n.x)<.015||ne()){ge(),n.dodgeGoal=null,n.walking=!1,n.isTravel=!1,n.dir=0,n.x=s,n.targetX=s,J(),Z({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:500});return}ge(),Se(),n.dodgeGoal="reenter",n.targetTab=e,n.targetX=s,n.dir=s>=n.x?1:-1,n.isTravel=!1;const l=U(Qe*.8,Qe*1.04);n.visibleSpeed=l,Fe(l),la(n.x,s),n.walking=!0,n.lastTs=performance.now(),J(),pe()}function gi(){if(!n.mounted||!n.walker)return;n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.x=n.walkPauseX,n.walking=!1,n.isWalkPaused=!0,n.walkPauseDone=!0,n.lastTs=0,J();const e=Math.random();let t;e<.55?(Ye(),ae("both"),n.walker.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>{var a;return(a=n.walker)==null?void 0:a.classList.remove("is-happy")},720),Z({gazeX:0,gazeY:-.9,headRot:U(-3,3),headTy:0,holdMs:650}),t=Math.round(U(540,860))):e<.8?(Je(!0),ae(n.dir>0?"right":"left"),Z({gazeX:n.dir*1.6,gazeY:-1.1,headRot:n.dir*3.2,headTy:0,holdMs:750}),setTimeout(()=>{n.isWalkPaused&&n.mounted&&Ye()},280),t=Math.round(U(760,1080))):(ae("both"),Z({gazeX:-n.dir*1.8,gazeY:-.4,headRot:-n.dir*2.5,headTy:0,holdMs:650}),t=Math.round(U(620,960))),clearTimeout(n.walkPauseTimer),n.walkPauseTimer=setTimeout(()=>{n.walkPauseTimer=null,!(!n.mounted||!n.isWalkPaused)&&(n.isWalkPaused=!1,n.walking=!0,n.lastTs=performance.now(),J(),pe())},t)}function vt(e,t,a,i,o=0){const s=n.stageW||t.paneW||390,r=n.walkerW||88,l=a-i;if(l<-.5||l>1.35)return{inView:!1,hitInteractive:!1,maxOverlap:0,bodyH:r*.86,nearestSide:1};const c=l*s,f=c+r*.1-8-o,p=c+r*.9+8+o,h=Math.max(42,r*.86),g=e.scrollTop||0,v=t.paneH-h-14-o+g,b=t.paneH+6+g;let y=!1,T=0;const k=t.boxes;for(let D=0;D<k.length;D++){const B=k[D];if(B.x1<=f||B.x0>=p||B.y1<=v||B.y0>=b)continue;const C=Math.min(B.y1,b)-Math.max(B.y0,v);C>T&&(T=C),B.interactive&&(y=!0)}const A=c+r*.5<s*.5?-1:1;return{inView:!0,hitInteractive:y,maxOverlap:T,bodyH:h,nearestSide:A}}function zt({allowReenter:e=!0,immediateReenter:t=!1}={}){if(!n.mounted||!n.walker||!n.dodgeEl)return;const a=u.activeTab;if(a!=="history"&&a!=="settings"){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.manualEdgeLock=!1,n.dodgeGoal=null,n.dodgeMode!=="none"&&(n.dodgeMode="none",yt(),Le(!1));return}const i=Ee.indexOf(a),o=at(a);if(!o||n.isOffscreen&&n.dodgeMode==="none"||n.isPeeking||n.dodgeGoal==="edge"&&(n.walking||n.isWalkPaused)||n.manualEdgeLock&&n.dodgeMode==="edge")return;const s=Wt(o);if(!s||s.boxes.length===0){e&&!n.isUserScrolling&&n.dodgeMode!=="none"&&(n.dodgeMode==="crouch"?(n.dodgeMode="none",Le(!1)):Mn(i));return}const r=n.dodgeMode==="edge"?He(i):n.x,l=vt(o,s,r,i);if(!l.inView){n.dodgeMode!=="none"&&(n.dodgeMode="none",yt(),Le(!1));return}if(l.hitInteractive||l.maxOverlap>0){if(clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.dodgeMode==="edge")return;if(l.hitInteractive||l.maxOverlap>=l.bodyH*.55){$t(i,l.nearestSide,{allowMidPause:!0});return}if(n.dodgeMode==="crouch")return;Math.random()<.28?(n.walking&&!n.isTravel&&(ge(),n.walking=!1,n.dir=0,J()),n.dodgeMode="crouch",n.dodgeSide=l.nearestSide,Le(!0,l.nearestSide)):$t(i,l.nearestSide,{allowMidPause:!0});return}if(e&&!n.isUserScrolling&&n.dodgeMode!=="none"){if(t||ne()){clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,n.dodgeMode==="crouch"?(n.dodgeMode="none",Le(!1,l.nearestSide)):Mn(i);return}if(!n.dodgeReenterTimer){const c=Math.round(U(320,520));n.dodgeReenterTimer=setTimeout(()=>{n.dodgeReenterTimer=null,!(!n.mounted||n.isUserScrolling||n.manualEdgeLock)&&zt({allowReenter:!0,immediateReenter:!0})},c)}}}function _e({fromScroll:e=!1}={}){n.mounted&&(e&&(n.manualEdgeLock=!1,n.isUserScrolling=!0,clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=null,clearTimeout(n.scrollIdleTimer),n.scrollIdleTimer=setTimeout(()=>{n.scrollIdleTimer=null,n.isUserScrolling=!1,_e({fromScroll:!1})},300)),!n.scrollCheckRafId&&(n.scrollCheckRafId=requestAnimationFrame(()=>{n.scrollCheckRafId=null,zt({allowReenter:!n.isUserScrolling})})))}function Sn(e=null){if(n.mounted){if(e){const t=at(e);t&&n.obstacleCache.delete(t)}else n.obstacleCache=new WeakMap;(!e||e===u.activeTab)&&_e({fromScroll:!1})}}function yi(){for(const e of n.scrollCleanupFns)try{e()}catch{}n.scrollCleanupFns=[];for(const e of["history","settings"]){const t=at(e);if(!t)continue;const a=()=>{u.activeTab===e&&_e({fromScroll:!0})};t.addEventListener("scroll",a,{passive:!0}),n.scrollCleanupFns.push(()=>t.removeEventListener("scroll",a))}}function on(){var t;if(!n.mounted)return;const e=((t=m.shellEl)==null?void 0:t.clientWidth)||d.stageW||390;if(e>0&&(n.stageW=e),d.chamberW>0&&d.chamberH>0&&n.layerEl){const a=Math.min(d.chamberW*.225,d.chamberH*.192);a>24&&(n.layerEl.style.setProperty("--oneto-world-size",`${a.toFixed(2)}px`),n.walkerW=a)}else if(n.walker){const a=n.walker.clientWidth;a>0&&(n.walkerW=a)}if(!n.walking&&!n.startTimer&&!n.isPeeking&&!n.isWalkPaused){const a=n.dodgeMode==="edge"?an(n.targetTab,n.dodgeSide):He(n.targetTab);n.x=a,n.targetX=a}else n.dodgeGoal==="edge"?n.targetX=an(n.targetTab,n.dodgeSide):n.targetX=He(n.targetTab);n.obstacleCache=new WeakMap,J(),_e({fromScroll:!1})}function vi(){ge(),Se(),n.scrollCheckRafId&&(cancelAnimationFrame(n.scrollCheckRafId),n.scrollCheckRafId=null),clearTimeout(n.scrollIdleTimer),clearTimeout(n.dodgeReenterTimer),n.scrollIdleTimer=null,n.dodgeReenterTimer=null;for(const e of n.scrollCleanupFns)try{e()}catch{}n.scrollCleanupFns=[],n.obstacleCache=new WeakMap,n.dodgeMode="none",n.dodgeSide=1,n.dodgeGoal=null,n.manualEdgeLock=!1,n.isUserScrolling=!1,n.chronoButtonActive=!1,n.pendingAction=null,clearTimeout(n.happyTimer),clearTimeout(n.lookTimer),clearTimeout(n.blinkTimer),clearTimeout(n.blinkOffTimer),clearTimeout(n.spontaneousTimer),clearTimeout(n.gazeResetTimer),n.happyTimer=null,n.lookTimer=null,n.blinkTimer=null,n.blinkOffTimer=null,n.spontaneousTimer=null,n.gazeResetTimer=null,n.mounted=!1,n.layerEl=null,n.walker=null,n.dodgeEl=null,n.leanEl=null,n.spriteBtn=null,n.headPivot=null,n.pupils=[],n.earLeft=null,n.earRight=null,n.walking=!1,n.isTravel=!1,n.dir=0,n.lastTs=0,n.isOffscreen=!1,n.visibleWalkActive=!1,n.visibleWalkDir=0}function bi(){if(!n.mounted||!n.walker)return;if(n.isPeeking){ae("both"),R("happy"),da({boosted:!0});return}const e=u.activeTab==="history"||u.activeTab==="settings";if(e&&n.dodgeMode==="edge"){const o=Ee.indexOf(u.activeTab),s=n.walker,r=n.dodgeSide>0?-1:1;n.manualEdgeLock=!0,n.lastTapKind="edge-swap",s.classList.add("is-happy"),ae("both"),Je(!0),R("tap"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>s.classList.remove("is-happy"),1100),$t(o,r,{allowMidPause:!0});return}if(e){const o=Ee.indexOf(u.activeTab),s=at(u.activeTab),r=s?Wt(s):null,l=r?vt(s,r,n.x,o,24):null;if(n.dodgeMode==="crouch"||!!(l&&(l.hitInteractive||l.maxOverlap>0))){const f=n.walker,p=l?l.nearestSide:n.dodgeSide||1;n.manualEdgeLock=!0,n.lastTapKind="tap-to-edge",f.classList.add("is-happy"),ae("both"),R("tap"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>f.classList.remove("is-happy"),1050),$t(o,p,{allowMidPause:!0});return}}if(n.isWalkPaused){const o=n.walker;clearTimeout(n.walkPauseTimer),n.walkPauseTimer=null,n.isWalkPaused=!1,o.classList.add("is-happy"),n.lastTapKind="walk-hop",Ye(),ae("both"),R("happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),950),n.walking=!0,n.lastTs=performance.now(),J(),pe();return}if(n.walking){const o=n.walker;o.classList.add("is-happy"),n.lastTapKind="walk-hop",Ye(),ae("both"),R("happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),950);return}const t=["ears","hop","shy-tilt","look-around"];let a=t[Math.floor(Math.random()*t.length)];if(a===n.lastTapKind&&(a=t[(t.indexOf(a)+1)%t.length]),n.lastTapKind=a,a==="ears"){const o=(Math.random()<.5?-1:1)*U(1.8,3.2);ae("both"),Z({gazeX:U(-.9,.9),gazeY:-.9,headRot:o,holdMs:950}),R("tap")}else if(a==="hop"){const o=n.walker;o.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>o.classList.remove("is-happy"),1050),Ye(),ae("both"),Z({gazeX:0,gazeY:-.7,headRot:U(-2.4,2.4),holdMs:1e3}),R("happy")}else if(a==="shy-tilt"){const o=Math.random()<.5?-1:1;Je(!0),ae(o<0?"left":"right"),Z({gazeX:o*1.1,gazeY:-.4,headRot:o*4,holdMs:1200}),R("tap")}else{const o=Math.random()<.5?-1:1;ae(o<0?"left":"right"),Z({gazeX:o*2.1,gazeY:-.2,headRot:o*2.2,holdMs:0}),clearTimeout(n.lookTimer),n.lookTimer=setTimeout(()=>{n.lookTimer=null,!(!n.mounted||n.walking)&&Z({gazeX:-o*1.8,gazeY:-.3,headRot:-o*1.8,holdMs:650})},360),R("tap")}!n.walking&&!n.startTimer&&!n.isTravel&&!m.isGliding&&n.dodgeMode==="none"&&Math.random()<.24&&(clearTimeout(n.tapStrollTimer),n.tapStrollTimer=setTimeout(()=>{n.tapStrollTimer=null,!(!n.mounted||n.walking||n.isTravel||n.isPeeking||n.dodgeMode!=="none")&&fa()},Math.round(U(240,440)))),De()}function wi(e=0){var i;const t=document.getElementById("oneto-world-layer"),a=document.getElementById("oneto-walker");if(!(!t||!a)){if(n.mounted=!0,n.layerEl=t,n.walker=a,n.dodgeEl=document.getElementById("oneto-dodge"),n.leanEl=document.getElementById("oneto-lean"),n.spriteBtn=document.getElementById("oneto-sprite-btn"),n.headPivot=a.querySelector(".oneto-head-pivot")||null,n.pupils=Array.from(a.querySelectorAll(".oneto-pupils")),n.earLeft=a.querySelector(".oneto-ear-left")||null,n.earRight=a.querySelector(".oneto-ear-right")||null,n.targetTab=e,n.spotRatioByTab=[U(.28,.88),U(.18,.88),U(.18,.88)],n.walking=!1,n.isTravel=!1,n.isOffscreen=!1,n.isPeeking=!1,n.peekX=null,n.peekDone=!1,n.visibleWalkActive=!1,n.visibleWalkDir=0,n.dodgeMode="none",n.dodgeSide=1,n.dodgeGoal=null,n.manualEdgeLock=!1,n.isUserScrolling=!1,qt(),n.chronoButtonActive=!1,n.pendingAction=null,n.obstacleCache=new WeakMap,(i=n.spriteBtn)==null||i.addEventListener("click",bi),yi(),typeof ResizeObserver=="function"&&m.shellEl){const o=new ResizeObserver(on);o.observe(m.shellEl),m.cleanupListeners.push(()=>o.disconnect())}requestAnimationFrame(()=>{if(!n.mounted)return;on();const o=He(e);n.x=o,n.targetX=o,J(),Ei(),_e({fromScroll:!1})})}}function xi(){if(!n.mounted||!n.walker)return;n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.x=n.peekX,n.walking=!1,n.isPeeking=!0,n.peekDone=!0,n.lastTs=0,J();const e=n.dir||1,t=n.walker;t.classList.remove("lean-left","lean-right","is-traveling","is-walking"),t.classList.add("is-peeking",e>0?"lean-right":"lean-left"),Z({gazeX:e*2.4,gazeY:-.55,headRot:e*6.4,holdMs:0}),ae(e>0?"right":"left"),clearTimeout(n.peekBlinkTimer),n.peekBlinkTimer=setTimeout(()=>{n.peekBlinkTimer=null,n.isPeeking&&Je(Math.random()<.35)},Math.round(U(260,480))),clearTimeout(n.peekTimer),n.peekTimer=setTimeout(()=>{n.peekTimer=null,n.isPeeking&&da()},Math.round(U(780,1420)))}function da({boosted:e=!1}={}){var a;if(!n.mounted||!n.isPeeking)return;clearTimeout(n.peekTimer),clearTimeout(n.peekBlinkTimer),n.peekTimer=null,n.peekBlinkTimer=null,n.isPeeking=!1,(a=n.walker)==null||a.classList.remove("is-peeking","lean-left","lean-right");const t=e?1.24:1.12;n.visibleSpeed=Math.min(.32,n.visibleSpeed*t),Fe(n.visibleSpeed),n.walker&&Math.round(m.tabPos)===n.targetTab&&n.walker.classList.add("is-happy"),n.walking=!0,n.lastTs=performance.now(),J(),pe()}function Rt(e){if(!n.walking||!n.mounted)return;if(!n.lastTs){n.lastTs=e;return}const t=Math.min(15,Math.max(0,(e-n.lastTs)/1e3));if(n.lastTs=e,t<=0)return;const a=n.targetX-n.x,i=Math.abs(a);if(i<.002){In();return}const s=(n.isTravel&&n.isOffscreen?n.offscreenSpeed:n.visibleSpeed)*t,r=Math.sign(a);if(n.peekX!==null&&!n.peekDone&&Math.round(m.tabPos)===n.targetTab){const l=(n.peekX-n.x)*r;if(l>=-.02&&s>=Math.max(0,l)){xi();return}}if(n.walkPauseX!==null&&!n.walkPauseDone&&!n.isOffscreen&&!n.pendingAction){const l=(n.walkPauseX-n.x)*r;if(l>=-.02&&s>=Math.max(0,l)){gi();return}}s>=i?In():n.x+=r*s}function J(){if(!n.mounted||!n.walker)return;const e=n.x-m.tabPos,t=n.walkerW/Math.max(1,n.stageW),a=e>-(t+.04)&&e<1.04;if(a!==!n.isOffscreen&&(n.isOffscreen=!a,n.walker.classList.toggle("is-offscreen",!a)),a){const o=e*n.stageW;n.walker.style.transform=`translate3d(${o.toFixed(1)}px, 0, 0)`}const i=n.walking&&a;if(i!==n.visibleWalkActive||i&&n.visibleWalkDir!==n.dir)if(n.visibleWalkActive=i,n.visibleWalkDir=i?n.dir:0,n.walker.classList.toggle("is-walking",i),i){const o=n.dir<0?"lean-left":"lean-right";n.walker.classList.remove("lean-left","lean-right","is-peeking"),n.walker.classList.add(o),n.walker.classList.toggle("is-traveling",n.isTravel),Z({gazeX:n.dir<0?-1.9:1.9,gazeY:n.isTravel?-.35:.2,headRot:n.dir<0?-2:2,holdMs:0});const s=n.peekX!==null&&!n.peekDone;n.isTravel&&!s&&Math.round(m.tabPos)===n.targetTab&&n.walker.classList.add("is-happy")}else n.isPeeking||n.walker.classList.remove("lean-left","lean-right","is-traveling"),!a&&n.walking&&n.walker.classList.remove("is-happy")}function pe(){if(!n.mounted||!n.walking)return;const e=n.walkerW/Math.max(1,n.stageW),t=n.x-m.tabPos;if(t>-(e+.04)&&t<1.04){if(clearTimeout(n.wakeTimer),n.wakeTimer=null,n.walkRafId)return;const i=o=>{n.walkRafId=null,!(!n.mounted||!n.walking)&&(Rt(o),J(),n.walking&&pe())};n.walkRafId=requestAnimationFrame(i)}else{if(n.walkRafId&&(cancelAnimationFrame(n.walkRafId),n.walkRafId=null),n.wakeTimer)return;const i=n.isTravel?n.offscreenSpeed:n.visibleSpeed;let o=Math.abs(n.targetX-n.x);if(n.dir>0){const r=m.tabPos-e-.03;n.x<r&&(o=Math.min(o,r-n.x))}else if(n.dir<0){const r=m.tabPos+1.03;n.x>r&&(o=Math.min(o,n.x-r))}const s=Math.max(24,Math.min(12e3,Math.round(o/Math.max(.05,i)*1e3)));n.wakeTimer=setTimeout(()=>{n.wakeTimer=null,!(!n.mounted||!n.walking)&&(Rt(performance.now()),J(),n.walking&&pe())},s)}}function ki(){!n.leanEl||ne()||Ce(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -7px, 0) scaleY(1.045)",offset:.26},{transform:"translate3d(0, 0, 0) scaleY(0.955)",offset:.5},{transform:"translate3d(0, -3.5px, 0) scaleY(1.025)",offset:.74},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:540,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Ye(){!n.leanEl||ne()||Ce(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1)"},{transform:"translate3d(0, -5.5px, 0) scaleY(1.04)",offset:.38},{transform:"translate3d(0, 0, 0) scaleY(0.965)",offset:.72},{transform:"translate3d(0, 0, 0) scaleY(1)"}],{duration:380,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Vt(e=-1){if(!n.mounted||!n.walker)return;const t=n.walker;t.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>t.classList.remove("is-happy"),850),ae("both"),Z({gazeX:e*2.1,gazeY:1.4,headRot:e*4.6,holdMs:420}),n.leanEl&&!ne()&&Ce(n.leanEl,[{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"},{transform:`translate3d(${e*1.5}px, -4px, 0) scaleY(1.03) rotate(${e*2}deg)`,offset:.24},{transform:`translate3d(${e*4.5}px, 4px, 0) scaleY(0.91) rotate(${e*6.5}deg)`,offset:.56},{transform:"translate3d(0, 0, 0) scaleY(1) rotate(0deg)"}],{duration:300,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function En(e,t=.51){const a=!!e;if(n.chronoButtonX=t,n.chronoButtonActive===a||(n.chronoButtonActive=a,!a||!n.mounted||u.activeTab!=="today"||n.walking||n.isTravel||n.isPeeking||n.pendingAction))return;const{minX:i,maxX:o}=nt(0);if(n.x<i-.01){const s=Math.min(o,i+U(.01,Math.max(.02,o-i)));if(n.spotRatioByTab[0]=(s-i)/Math.max(.01,o-i),ne()){n.x=s,n.targetX=s,J();return}ge(),n.targetTab=0,n.targetX=s,n.dir=1,n.isTravel=!1,n.visibleSpeed=.34,Fe(.34),n.walking=!0,n.lastTs=performance.now(),J(),pe()}}function Ti(e){const t=()=>{typeof e=="function"&&e()};if(n.pendingAction){const h=n.pendingAction;n.pendingAction=null,ge(),n.walking=!1,n.dir=0,J(),Vt(-1),typeof h.onPress=="function"&&h.onPress();return}const a=n.mounted&&!n.isOffscreen&&u.activeTab==="today"&&Math.floor(Math.max(0,Math.min(2.99,n.x)))===0;if(!a||ne()){a&&Vt(-1),t();return}const i=n.chronoButtonX||.51,{minX:o,maxX:s,wf:r}=nt(0),l=Math.max(.42,Math.min(s,i-r*.14)),c=Math.max(o,Math.min(s,i+.18)),f=Math.abs(l-n.x),p=()=>{const h=n.x>=i-r*.35?-1:1;Vt(h),t(),Math.abs(c-n.x)>.04&&(clearTimeout(n.tapStrollTimer),n.tapStrollTimer=setTimeout(()=>{n.tapStrollTimer=null,!(!n.mounted||n.walking||n.pendingAction||u.activeTab!=="today")&&(n.targetTab=0,n.targetX=c,n.dir=c>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=.28,Fe(.28),n.walking=!0,n.lastTs=performance.now(),J(),pe())},340))};if(f<.04){p();return}ge(),Se(),n.pendingAction={type:"chrono-press",onPress:p},n.targetTab=0,n.targetX=l,n.dir=l>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=.68,Fe(.68),n.walking=!0,n.lastTs=performance.now(),J(),pe()}function Mi(){if(!n.mounted||!n.walker)return;const e=n.walker;e.classList.add("is-happy"),clearTimeout(n.happyTimer),n.happyTimer=setTimeout(()=>{e.classList.remove("is-happy")},Math.round(U(1450,2100)));const t=["double-hop","soft-hop","warm-greet"];let a=t[Math.floor(Math.random()*t.length)];if(a===n.lastArrivalKind&&(a=t[(t.indexOf(a)+1)%t.length]),n.lastArrivalKind=a,!ne()){const i=(Math.random()<.5?-1:1)*U(1.8,3.2);a==="double-hop"?(ki(),ae("both"),Z({gazeX:0,gazeY:-.75,headRot:i,holdMs:1550})):a==="soft-hop"?(Ye(),ae(Math.random()<.5?"left":"right"),Z({gazeX:U(-.8,.8),gazeY:-.85,headRot:i*1.15,holdMs:1450})):(ae("both"),Je(!0),Z({gazeX:0,gazeY:-.6,headRot:i,holdMs:1650}))}a!=="warm-greet"&&Nt("happy")}function In(){const e=n.isTravel,t=!n.isOffscreen,a=n.pendingAction,i=n.dodgeGoal;if(n.pendingAction=null,n.dodgeGoal=null,ge(),Se(),n.x=n.targetX,n.walking=!1,n.isTravel=!1,n.dir=0,n.lastTs=0,J(),a&&typeof a.onPress=="function"){a.onPress(),De();return}if(i==="edge"){ca(n.dodgeSide),De(),!n.manualEdgeLock&&!n.isUserScrolling&&(clearTimeout(n.dodgeReenterTimer),n.dodgeReenterTimer=setTimeout(()=>{n.dodgeReenterTimer=null,n.mounted&&!n.manualEdgeLock&&!n.isUserScrolling&&_e({fromScroll:!1})},650));return}zt({allowReenter:!0}),e&&t&&n.dodgeMode==="none"?Mi():n.walker&&n.dodgeMode==="none"&&(n.walker.classList.remove("is-happy"),Z({gazeX:0,gazeY:0,headRot:0,headTy:0,holdMs:0})),De()}function Si(e){if(!n.mounted)return;const t=Math.max(0,Math.min(2,e)),a=n.targetTab;if(n.pendingAction){const I=n.pendingAction;n.pendingAction=null,typeof I.onPress=="function"&&I.onPress()}clearTimeout(n.dodgeReenterTimer),clearTimeout(n.scrollIdleTimer),n.dodgeReenterTimer=null,n.scrollIdleTimer=null,n.dodgeGoal=null,n.manualEdgeLock=!1,n.isUserScrolling=!1,qt(),n.dodgeMode!=="none"&&(n.dodgeMode="none",yt(),Le(!1));const i=performance.now();n.walking&&Rt(i);const o=Math.floor(Math.max(0,Math.min(2.99,n.x)));(t!==a||o!==t)&&(n.spotRatioByTab[t]=hn(n.spotRatioByTab[t],.26));const r=He(t);n.targetTab=t;const l=Math.abs(r-n.x);if(l<.015){Se(),n.x=r,n.targetX=r,J(),_e({fromScroll:!1});return}if(ne()){ge(),Se(),n.walking=!1,n.isTravel=!1,n.x=r,n.targetX=r,J(),_e({fromScroll:!1});return}const c=n.walking&&n.isTravel||n.isPeeking,f=o===t;Se(),n.targetX=r,n.dir=r>=n.x?1:-1,n.isTravel=c||!f||l>.45;const p=["eager","eager","casual","casual","dreamy"];let h=p[Math.floor(Math.random()*p.length)];h===n.lastMood&&(h=h==="eager"?"casual":h==="dreamy"?"eager":"dreamy"),n.lastMood=h;let g,v;h==="eager"?(g=Math.round(U(120,440)),v=U(.255,.295)):h==="casual"?(g=Math.round(U(1150,2650)),v=U(.215,.25)):(g=Math.round(U(3e3,4800)),v=U(.185,.222)),n.visibleSpeed=v,Fe(v);const{wf:b}=nt(t);let y=0;n.dir>0?y=Math.max(0,t-b-n.x):y=Math.max(0,n.x-(t+1));const T=U(1.02,1.28),k=y>1.3?y/U(4.1,5.1):0;if(n.offscreenSpeed=Math.max(ta*.9,Math.min(.39,Math.max(v*T,k))),!f){const I=n.lastTripPeeked?.26:.46;if(Math.random()<I){const A=n.dir>0?t-b*U(.48,.6):t+1-b*U(.38,.5),D=(A-n.x)*n.dir>.08,B=(r-A)*n.dir>b*.42;D&&B?(n.peekX=A,n.peekDone=!1,n.lastTripPeeked=!0):n.lastTripPeeked=!1}else n.lastTripPeeked=!1}if(clearTimeout(n.wakeTimer),n.wakeTimer=null,c){n.walking=!0,n.lastTs=i,J(),pe();return}ge(),n.walking=!1,J(),n.startTimer=setTimeout(()=>{n.startTimer=null,n.mounted&&(n.walking=!0,n.lastTs=performance.now(),J(),pe())},g)}function Z({gazeX:e=0,gazeY:t=0,headRot:a=0,headTy:i=0,holdMs:o=0}={}){if(!(!n.mounted||ne())){n.headPivot&&(n.headPivot.style.transform=`rotate(${a.toFixed(2)}deg) translateY(${i.toFixed(2)}px)`);for(const s of n.pupils)s.style.transform=`translate(${e.toFixed(2)}px, ${t.toFixed(2)}px)`;clearTimeout(n.gazeResetTimer),o>0&&(n.gazeResetTimer=setTimeout(()=>{if(!(!n.mounted||n.walking||n.isPeeking||n.dodgeMode!=="none")){n.headPivot&&(n.headPivot.style.transform="rotate(0deg) translateY(0px)");for(const s of n.pupils)s.style.transform="translate(0px, 0px)"}},o))}}function Je(e=!1){const t=n.walker;!t||n.isOffscreen||ne()||(t.classList.add("is-blinking"),clearTimeout(n.blinkOffTimer),n.blinkOffTimer=setTimeout(()=>{t.classList.remove("is-blinking"),e&&(n.blinkOffTimer=setTimeout(()=>{t.classList.add("is-blinking"),n.blinkOffTimer=setTimeout(()=>{t.classList.remove("is-blinking")},95)},140))},105))}function ae(e="both"){if(!n.mounted||n.isOffscreen||ne())return;const t={duration:460,easing:"cubic-bezier(0.4, 0, 0.2, 1)"};(e==="left"||e==="both")&&n.earLeft&&Ce(n.earLeft,[{transform:"rotate(0deg)"},{transform:"rotate(-8.5deg)",offset:.36},{transform:"rotate(2.2deg)",offset:.72},{transform:"rotate(0deg)"}],t),(e==="right"||e==="both")&&n.earRight&&Ce(n.earRight,[{transform:"rotate(0deg)"},{transform:"rotate(8.5deg)",offset:.36},{transform:"rotate(-2.2deg)",offset:.72},{transform:"rotate(0deg)"}],t)}function Ei(){ne()||(ua(),De())}function ua(){if(clearTimeout(n.blinkTimer),!n.mounted||ne())return;const e=U(2400,7200);n.blinkTimer=setTimeout(()=>{n.mounted&&(!n.isOffscreen&&!n.isPeeking&&Je(Math.random()<.17),ua())},e)}function De(){if(clearTimeout(n.spontaneousTimer),!n.mounted||ne())return;const e=Math.random()<.32?U(2500,4200):U(4800,9200);n.spontaneousTimer=setTimeout(()=>{if(!n.mounted)return;if(n.walking||n.isPeeking||n.isWalkPaused||n.startTimer||n.isOffscreen||m.isGliding||n.dodgeMode!=="none"){De();return}const t=n.walker;if(!t)return;const i=u.activeTab==="today"&&Math.floor(n.x)===0?["still","still","ear-l","ear-r","ears-both","glance-sem","glance-up","look-around","head-tilt","posture","stroll","stroll"]:["still","still","still","ear-l","ear-r","glance-up","look-around","head-tilt","posture","stroll"];let o=i[Math.floor(Math.random()*i.length)];if(o===n.lastSpontaneousKind&&o!=="still"&&(o="still"),n.lastSpontaneousKind=o,o==="ear-l")ae("left");else if(o==="ear-r")ae("right");else if(o==="ears-both")ae("both");else if(o==="glance-sem")Z({gazeX:-1.9,gazeY:-.5,headRot:-1.9,holdMs:Math.round(U(1400,2200))});else if(o==="glance-up"){const s=U(-1.4,1.4);Z({gazeX:s,gazeY:-1.35,headRot:s*.9,holdMs:Math.round(U(1500,2300))})}else if(o==="look-around"){const s=Math.random()<.5?-1:1;Z({gazeX:s*2,gazeY:-.2,headRot:s*1.9,holdMs:0}),clearTimeout(n.lookTimer),n.lookTimer=setTimeout(()=>{n.lookTimer=null,!(!n.mounted||n.walking||n.isPeeking||n.dodgeMode!=="none")&&Z({gazeX:-s*1.8,gazeY:-.3,headRot:-s*1.6,holdMs:950})},Math.round(U(520,820)))}else if(o==="head-tilt"){const s=Math.random()<.5?-1:1;Z({gazeX:s*.8,gazeY:.2,headRot:s*U(2.4,3.8),holdMs:Math.round(U(1800,2600))})}else o==="posture"?(t.classList.add("posture-shift"),setTimeout(()=>t.classList.remove("posture-shift"),Math.round(U(1800,2600)))):o==="stroll"&&fa();De()},e)}function fa(){if(!n.mounted||n.isTravel||n.isPeeking||n.dodgeMode!=="none")return;const e=Math.max(0,Ee.indexOf(u.activeTab));if(Math.floor(Math.max(0,Math.min(2.99,n.x)))!==e)return;const{minX:a,maxX:i}=nt(e),o=at(u.activeTab),s=o?Wt(o):null;let r=null;for(let c=0;c<5;c++){const f=hn(n.spotRatioByTab[e]??.5,.24),p=a+f*(i-a);if(!s||s.boxes.length===0){r=f;break}const h=vt(o,s,p,e);if(!h.hitInteractive&&h.maxOverlap===0){r=f;break}}if(r===null)return;n.spotRatioByTab[e]=r;const l=He(e);if(!(Math.abs(l-n.x)<.025)){if(ne()){n.x=l,n.targetX=l,J(),zt({allowReenter:!0});return}ge(),Se(),n.targetTab=e,n.targetX=l,n.dir=l>=n.x?1:-1,n.isTravel=!1,n.visibleSpeed=U(Qe*.82,Qe*1.18),Fe(n.visibleSpeed),n.walking=!0,n.lastTs=performance.now(),J(),pe()}}const Q={mountHabitat:null,updateHabitat:null,teardownHabitat:null,flushHabitatNote:null,renderHistory:null,syncHistorySelectedDay:null,renderSettings:null};function Ii(e){Object.assign(Q,e)}function We(e){var a;const t=!!e;m.isGliding!==t&&(m.isGliding=t,(a=m.shellEl)==null||a.classList.toggle("is-gliding",t))}function ct(){m.tabRafId&&(cancelAnimationFrame(m.tabRafId),m.tabRafId=null),m.tabLastTs=0}function dt(){m.scrubRafId&&(cancelAnimationFrame(m.scrubRafId),m.scrubRafId=null)}function jt(){m.scrubRafId||(m.scrubRafId=requestAnimationFrame(()=>{m.scrubRafId=null,ze()}))}function pn(){m.idleWarmId!==null&&(m.idleWarmIsRic&&typeof window.cancelIdleCallback=="function"?window.cancelIdleCallback(m.idleWarmId):clearTimeout(m.idleWarmId),m.idleWarmId=null,m.idleWarmIsRic=!1)}function bt(){if(!m.mounted||m.scrubActive||!m.dirty.history&&!m.dirty.settings)return;pn();const e=()=>{if(m.idleWarmId=null,m.idleWarmIsRic=!1,!(!m.mounted||m.scrubActive||m.tabRafId)){if(m.dirty.history){ve("history"),m.dirty.settings&&bt();return}m.dirty.settings&&ve("settings")}};typeof window.requestIdleCallback=="function"?(m.idleWarmIsRic=!0,m.idleWarmId=window.requestIdleCallback(e,{timeout:1100})):(m.idleWarmIsRic=!1,m.idleWarmId=setTimeout(e,220))}function ha(){var e;ct(),dt(),pn(),We(!1),vi(),(e=Q.teardownHabitat)==null||e.call(Q);for(const t of m.cleanupListeners)try{t()}catch{}m.cleanupListeners=[],m.mounted=!1,m.shellEl=null,m.trackEl=null,m.wallConcreteEl=null,m.floorTrackEl=null,m.tilesEl=null,m.activeBarEl=null,m.tileBtns=[],m.panes={today:null,history:null,settings:null},m.paneList=[],m.dirty={history:!0,settings:!0},m.tileW=120,m.lastActiveBtnIdx=-1,m.isGliding=!1,m.scrubActive=!1,m.suppressTileClick=!1}function ze(){if(!m.mounted)return;const e=m.tabPos;m.trackEl&&(m.trackEl.style.transform=`translate3d(${(-e*33.333333).toFixed(4)}%, 0, 0)`),m.wallConcreteEl&&(m.wallConcreteEl.style.transform=`translate3d(${(-e*24).toFixed(3)}%, 0, 0)`),m.floorTrackEl&&(m.floorTrackEl.style.transform=`rotateX(60deg) translate3d(${(-e*20).toFixed(4)}%, 0, 0)`),m.activeBarEl&&(m.activeBarEl.style.transform=`translate3d(${(e*100).toFixed(2)}%, 0, 0)`);const t=m.paneList;for(let i=0;i<t.length;i++){const o=t[i];if(!o)continue;const s=Math.abs(i-e)<.999?"visible":"hidden";o.style.visibility!==s&&(o.style.visibility=s)}n.mounted&&(n.walking&&Rt(performance.now()),J(),n.walking&&!n.isOffscreen&&!n.walkRafId&&pe());const a=Math.max(0,Math.min(2,Math.round(e)));if(a!==m.lastActiveBtnIdx){m.lastActiveBtnIdx=a;for(let i=0;i<m.tileBtns.length;i++)m.tileBtns[i].classList.toggle("active",i===a)}}function ve(e){var t,a,i,o,s;if(m.mounted)if(e==="today"){const r=m.panes.today;if(!r)return;d.mounted?(a=Q.updateHabitat)==null||a.call(Q,{}):(t=Q.mountHabitat)==null||t.call(Q,r)}else e==="history"?m.dirty.history&&m.panes.history?(m.dirty.history=!1,(i=Q.renderHistory)==null||i.call(Q,m.panes.history),Sn("history")):m.panes.history&&((o=Q.syncHistorySelectedDay)==null||o.call(Q,m.panes.history)):e==="settings"&&m.dirty.settings&&m.panes.settings&&(m.dirty.settings=!1,(s=Q.renderSettings)==null||s.call(Q,m.panes.settings),Sn("settings"))}function Kt(){pn(),ve("today"),ve("history"),ve("settings")}function Zt(e){return e<0?e*.22:e>2?2+(e-2)*.22:e}function Ne(e,{immediate:t=!1,initialVelocity:a=null}={}){var c,f,p;const i=typeof e=="number"?Math.max(0,Math.min(2,e)):Math.max(0,Ee.indexOf(e)),o=Ee[i],s=u.activeTab;gt(),ve(o),Math.abs(i-m.tabPos)>1.05&&ve("history"),s==="today"&&o!=="today"&&((c=Q.flushHabitatNote)==null||c.call(Q,{playAudio:!1}),(f=d.splitflap)==null||f.blur()),u.activeTab=o,document.body.classList.toggle("mode-habitat",o==="today"),o==="today"&&d.mounted&&((p=Q.updateHabitat)==null||p.call(Q,{})),Si(i),m.tabTarget=i;const r=a!==null?a:m.tabVel;if(t||ne()||!m.tabRafId&&Math.abs(i-m.tabPos)<.002&&Math.abs(r)<.015){ct(),dt(),m.tabPos=i,m.tabVel=0,ze(),We(!1);return}if(a!==null&&(m.tabVel=a),We(!0),m.tabRafId)return;m.tabLastTs=0;const l=h=>{if(!m.mounted||m.scrubActive){m.tabRafId=null,m.tabLastTs=0;return}const g=m.tabLastTs?Math.min(.032,(h-m.tabLastTs)/1e3):.016;m.tabLastTs=h;const v=m.tabTarget-m.tabPos,b=v*340-m.tabVel*35;if(m.tabVel+=b*g,m.tabPos+=m.tabVel*g,Math.abs(v)<.002&&Math.abs(m.tabVel)<.015){m.tabPos=m.tabTarget,m.tabVel=0,m.tabRafId=null,m.tabLastTs=0,ze(),We(!1);return}ze(),m.tabRafId=requestAnimationFrame(l)};m.tabRafId=requestAnimationFrame(l)}function Li(){const e=m.tilesEl;if(!e)return;const t=()=>{const M=e.clientWidth;M>0&&(m.tileW=Math.max(60,M/3))};if(t(),typeof ResizeObserver=="function"){const M=new ResizeObserver(t);M.observe(e),m.cleanupListeners.push(()=>M.disconnect())}m.tileBtns.forEach((M,x)=>{M.addEventListener("click",()=>{if(m.suppressTileClick){m.suppressTileClick=!1;return}x===Ee.indexOf(u.activeTab)&&Math.abs(m.tabPos-x)<.02||(R("tick"),Ne(x))})});let a=!1,i=!1,o=0,s=0,r=0,l=0,c=0,f=0,p=120,h=0;const g=M=>{if(M.touches.length!==1)return;const x=M.touches[0];a=!0,i=!1,o=x.clientX,s=x.clientY,r=x.clientX,l=performance.now(),c=0,f=m.tabPos,p=m.tileW,h=Math.max(0,Math.min(2,Math.round(m.tabPos)))},v=M=>{var W;if(!a||M.touches.length!==1)return;const x=M.touches[0],O=x.clientX-o,z=x.clientY-s;if(!i){if(Math.hypot(O,z)<6)return;if(Math.abs(z)>Math.abs(O)*1.4){a=!1;return}i=!0,m.scrubActive=!0,ct(),Kt(),We(!0),gt(),(W=d.splitflap)!=null&&W.isFocused()&&d.splitflap.blur()}M.preventDefault();const q=performance.now(),V=Math.max(1,q-l);c=(x.clientX-r)/V,r=x.clientX,l=q,m.tabPos=Zt(f+O/p),jt();const L=Math.max(0,Math.min(2,Math.round(m.tabPos)));L!==h&&(h=L,R("tick"))},b=()=>{if(!a||(a=!1,!i))return;i=!1,m.scrubActive=!1,dt(),ze(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const M=c*1e3/p,x=Math.max(-.55,Math.min(.55,M*.085)),O=Math.max(0,Math.min(2,Math.round(m.tabPos+x)));Ne(O,{initialVelocity:Math.max(-10,Math.min(10,M))})};e.addEventListener("touchstart",g,{passive:!0}),e.addEventListener("touchmove",v,{passive:!1}),e.addEventListener("touchend",b,{passive:!0}),e.addEventListener("touchcancel",b,{passive:!0});let y=!1,T=!1,k=0,I=0,A=0,D=0,B=0,C=120,F=0;const w=M=>{M.pointerType!=="mouse"||M.button!==0||(y=!0,T=!1,k=M.clientX,I=M.clientX,A=performance.now(),D=0,B=m.tabPos,C=m.tileW,F=Math.max(0,Math.min(2,Math.round(m.tabPos))))},S=M=>{if(!y)return;const x=M.clientX-k;if(!T&&Math.abs(x)<6)return;T||(T=!0,m.scrubActive=!0,ct(),Kt(),We(!0),gt());const O=performance.now(),z=Math.max(1,O-A);D=(M.clientX-I)/z,I=M.clientX,A=O,m.tabPos=Zt(B+x/C),jt();const q=Math.max(0,Math.min(2,Math.round(m.tabPos)));q!==F&&(F=q,R("tick"))},E=()=>{if(!y||(y=!1,!T))return;T=!1,m.scrubActive=!1,dt(),ze(),m.suppressTileClick=!0,setTimeout(()=>{m.suppressTileClick=!1},80);const M=D*1e3/C,x=Math.max(-.55,Math.min(.55,M*.085)),O=Math.max(0,Math.min(2,Math.round(m.tabPos+x)));Ne(O,{initialVelocity:Math.max(-10,Math.min(10,M))})};e.addEventListener("pointerdown",w),window.addEventListener("pointermove",S),window.addEventListener("pointerup",E),window.addEventListener("pointercancel",E);let P=0,N=!1,$=0,X=null;const ee=M=>{M.preventDefault(),M.stopPropagation();const x=Math.abs(M.deltaX)>=Math.abs(M.deltaY)?M.deltaX:M.deltaY;if(Math.abs(x)<1)return;if(clearTimeout(X),X=setTimeout(()=>{P=0,N=!1,Ne(u.activeTab)},140),N){if(performance.now()-$<240)return;N=!1}Kt(),We(!0),P+=x;const O=38,z=Ee.indexOf(u.activeTab),q=Math.max(-.42,Math.min(.42,P/O*.38));if(ct(),m.tabPos=Zt(z+q),jt(),Math.abs(P)>=O){const V=P>0?1:-1,L=Math.max(0,Math.min(2,z+V));P=0,N=!0,$=performance.now(),dt(),L!==z&&R("tick"),Ne(L)}};e.addEventListener("wheel",ee,{passive:!1}),m.cleanupListeners.push(()=>{clearTimeout(X),e.removeEventListener("touchstart",g),e.removeEventListener("touchmove",v),e.removeEventListener("touchend",b),e.removeEventListener("touchcancel",b),e.removeEventListener("pointerdown",w),e.removeEventListener("wheel",ee),window.removeEventListener("pointermove",S),window.removeEventListener("pointerup",E),window.removeEventListener("pointercancel",E)})}function pa(){ha();const e=le.rootEl;if(!e)return;e.classList.add("has-shell");const t=Math.max(0,Ee.indexOf(u.activeTab));document.body.classList.toggle("mode-habitat",u.activeTab==="today");const a=ti(),i=a?`background-image:url(${a})`:"";e.innerHTML=`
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
                                    ${Ha()}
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
    `,m.mounted=!0,m.shellEl=document.getElementById("app-stage-shell"),m.trackEl=document.getElementById("app-views-track"),m.wallConcreteEl=document.getElementById("wall-concrete-track"),m.floorTrackEl=document.getElementById("sidewalk-floor-track"),m.tilesEl=document.getElementById("sidewalk-tiles"),m.activeBarEl=document.getElementById("sidewalk-active-bar"),m.tileBtns=Array.from(m.tilesEl.querySelectorAll(".nav-tile"));const o=document.getElementById("pane-today"),s=document.getElementById("pane-history"),r=document.getElementById("pane-settings");m.panes={today:o,history:s,settings:r},m.paneList=[o,s,r],m.dirty={history:!0,settings:!0},m.lastActiveBtnIdx=-1,m.isGliding=!1,m.tabPos=t,m.tabTarget=t,m.tabVel=0,Li(),wi(t),ve("today"),u.activeTab!=="today"&&ve(u.activeTab),ze(),bt()}function ue(){var e;m.mounted&&(m.dirty.history=!0,m.dirty.settings=!0,d.mounted&&((e=Q.updateHabitat)==null||e.call(Q,{})),u.activeTab==="history"?ve("history"):u.activeTab==="settings"&&ve("settings"),bt())}const sn=3,Oe=22,Ai=new Set([".",",","!","?",":",";","-","'",'"',"(",")","/","+","&","%","·","…"]);function Ci(e){if(!e||e==="	"||e==="\r")return" ";if(e==="’"||e==="‘"||e==="`")return"'";if(e==="“"||e==="”")return'"';if(e==="–"||e==="—")return"-";const t=e.toUpperCase();if(/^[A-Z0-9ÀÈÉÌÒÙÄÖÜÇÑ]$/.test(t)||Ai.has(t))return t;const a=t.normalize("NFD").replace(/[\u0300-\u036f]/g,"");return/^[A-Z0-9]$/.test(a)?a:" "}function Ln(e,{rows:t=sn,cols:a=Oe,caretOffset:i=-1,focused:o=!1}={}){const s=String(e??""),r=Array.from({length:t},()=>Array(a).fill(" "));if(!s.trim()){if(!o){const k="NOTA",I=Math.floor(t/2),A=Math.floor((a-k.length)/2);for(let D=0;D<k.length;D++)r[I][A+D]=k[D];return{grid:r,isPlaceholder:!0,overflow:!1,caret:null}}return{grid:r,isPlaceholder:!1,overflow:!1,caret:{row:0,col:0}}}let c=0,f=0,p=!1,h=null;const g=o&&i>=0,v=(k,I)=>{if(!g||h!==null)return;const A=Math.min(t-1,Math.max(0,k)),D=Math.min(a-1,Math.max(0,I));h={row:A,col:D}},b=s.length;let y=0,T=!1;for(;y<b;){const k=s[y];if(k===`
`){if(g&&i===y&&v(c,f),y++,T=!1,c++,f=0,c>=t){s.slice(y).trim().length>0&&(p=!0);break}continue}if(k===" "||k==="	"||k==="\r"){const C=y;for(;y<b&&(s[y]===" "||s[y]==="	"||s[y]==="\r");)g&&i===y&&v(c,Math.min(a-1,f+(f>0?1:0))),y++;f>0&&y>C&&(T=!0);continue}const I=y;for(;y<b&&s[y]!==" "&&s[y]!==`
`&&s[y]!=="	"&&s[y]!=="\r";)y++;const A=s.slice(I,y),D=T&&f>0,B=D?1:0;if(f>0&&A.length<=a&&f+B+A.length>a){if(c++,f=0,T=!1,c>=t){p=!0;break}}else if(D){if(f+1<a)f+=1;else if(c++,f=0,c>=t){p=!0;break}T=!1}for(let C=0;C<A.length;C++){const F=I+C;if(f>=a&&(c++,f=0,c>=t)){p=!0;break}g&&i===F&&v(c,f),r[c][f]=Ci(A[C]),f++}if(g&&i===y&&(f<a?v(c,f):c+1<t?v(c+1,0):v(t-1,a-1)),p)break}if(g&&h===null)if(c<t)if(T&&f>=a-1&&c+1<t)h={row:c+1,col:0};else{const k=Math.min(a-1,f+(T&&f>0&&f<a-1?1:0));h={row:c,col:k}}else h={row:t-1,col:a-1};return p&&(r[t-1][a-1]="…"),{grid:r,isPlaceholder:!1,overflow:p,caret:h}}function ma(e,t=" "){return{el:e,topGlyph:e.querySelector(".sf-top .sf-glyph"),botGlyph:e.querySelector(".sf-bot .sf-glyph"),ch:t,placeholder:!1,animTop:null,animBot:null,leafTop:null,leafTopGlyph:null,leafBot:null,leafBotGlyph:null}}function $i(e){if(e.leafTop&&e.leafBot)return;const t=document.createElement("span");t.className="sf-leaf sf-leaf-top";const a=document.createElement("span");a.className="sf-glyph",t.appendChild(a);const i=document.createElement("span");i.className="sf-leaf sf-leaf-bot";const o=document.createElement("span");o.className="sf-glyph",i.appendChild(o),e.el.appendChild(t),e.el.appendChild(i),e.leafTop=t,e.leafTopGlyph=a,e.leafBot=i,e.leafBotGlyph=o}function wt(e){if(e.animTop){try{e.animTop.cancel()}catch{}e.animTop=null}if(e.animBot){try{e.animBot.cancel()}catch{}e.animBot=null}e.el.classList.remove("is-flipping")}function ut(e,t,a=!1){wt(e),e.ch=t,e.placeholder=a,e.topGlyph.textContent=t,e.botGlyph.textContent=t,e.el.classList.toggle("is-empty",t===" "),e.el.classList.toggle("is-placeholder",a&&t!==" ")}function ga(e,t,a,i,o,s=68){if(o()||a===" "||typeof e.el.animate!="function")return ut(e,a,i),!1;wt(e),$i(e),e.ch=a,e.placeholder=i,e.topGlyph.textContent=a,e.botGlyph.textContent=t,e.leafTopGlyph.textContent=t,e.leafBotGlyph.textContent=a,e.el.classList.remove("is-empty"),e.el.classList.toggle("is-placeholder",i),e.el.classList.add("is-flipping");const r=e.leafTop.animate([{transform:"perspective(220px) rotateX(0deg)",opacity:1},{transform:"perspective(220px) rotateX(-90deg)",opacity:.78}],{duration:s,easing:"cubic-bezier(0.55, 0.05, 0.85, 0.45)",fill:"forwards"}),l=e.leafBot.animate([{transform:"perspective(220px) rotateX(90deg)",opacity:.78},{transform:"perspective(220px) rotateX(0deg)",opacity:1}],{delay:s,duration:s,easing:"cubic-bezier(0.18, 0.72, 0.35, 1)",fill:"forwards"});return e.animTop=r,e.animBot=l,l.onfinish=()=>{e.animBot===l&&(e.botGlyph.textContent=a,wt(e))},!0}function Ri(e,{prefersReducedMotion:t=()=>!1,onInput:a=()=>{},onFocusChange:i=()=>{},onBlurFlush:o=()=>{},onDayFlipSound:s=()=>{},onOpenOverflow:r=()=>{}}={}){if(!e)return null;const l=sn*Oe,c=Array.from({length:l},(x,O)=>{const z=Math.floor(O/Oe),q=O%Oe;return`<span class="sf-cell is-empty" data-r="${z}" data-c="${q}"><span class="sf-half sf-top"><span class="sf-glyph"> </span></span><span class="sf-half sf-bot"><span class="sf-glyph"> </span></span></span>`}).join("");e.innerHTML=`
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
    `;const f=e.querySelector("#splitflap-housing"),p=e.querySelector("#splitflap-textarea"),h=e.querySelector("#sf-done-btn"),g=e.querySelector("#sf-overflow-btn"),b=Array.from(e.querySelectorAll(".sf-cell")).map(x=>ma(x," "));let y=!1,T="",k=-1,I=null,A=null,D=[];const B=()=>{clearTimeout(I),I=null,A&&(cancelAnimationFrame(A),A=null),D=[]},C=(x,O,z,q)=>{ga(x,O,z,q,t,68)},F=x=>{const O=x?x.row*Oe+x.col:-1;k!==O&&(k>=0&&b[k]&&b[k].el.classList.remove("is-caret"),k=O,k>=0&&b[k]&&b[k].el.classList.add("is-caret"))},w=(x,{mode:O="instant"}={})=>{const z=y?p.selectionStart??x.length:-1,q=Ln(x,{caretOffset:z,focused:y});g==null||g.classList.toggle("hidden",!q.overflow),F(q.caret);const V=[];for(let L=0;L<sn;L++)for(let W=0;W<Oe;W++){const G=L*Oe+W,j=b[G],K=q.grid[L][W];(j.ch!==K||j.placeholder!==q.isPlaceholder)&&V.push({cell:j,prevCh:j.ch,nextCh:K,r:L,c:W})}if(V.length===0)return!1;if(O==="instant"||t()){for(const L of V)ut(L.cell,L.nextCh,q.isPlaceholder);return O==="day"&&t()&&typeof f.animate=="function"&&f.animate([{opacity:.72},{opacity:1}],{duration:140,easing:"ease-out"}),!0}if(O==="type"){for(const L of V)L.nextCh===" "?ut(L.cell," ",q.isPlaceholder):C(L.cell,L.prevCh,L.nextCh,q.isPlaceholder);return!0}if(O==="day"){const L=performance.now(),W=[];for(const G of V){if(G.nextCh===" "){ut(G.cell," ",q.isPlaceholder);continue}const j=Math.min(220,Math.round((G.r*2.2+G.c*.65)*15));W.push({cell:G.cell,prevCh:G.prevCh,nextCh:G.nextCh,isPlaceholder:q.isPlaceholder,due:L+j})}if(W.length>0){W.sort((j,K)=>j.due-K.due),D=W,s();const G=j=>{for(;D.length>0&&D[0].due<=j;){const K=D.shift();C(K.cell,K.prevCh,K.nextCh,K.isPlaceholder)}D.length>0?A=requestAnimationFrame(G):A=null};A=requestAnimationFrame(G)}return!0}return!1},S=()=>{if(!y)return;const x=p.selectionStart??p.value.length,O=Ln(p.value,{caretOffset:x,focused:!0});F(O.caret)},E=()=>{B(),T=p.value,w(T,{mode:"type"}),a(T)},P=()=>{B(),y=!0,f.classList.add("is-focused"),w(p.value,{mode:"instant"}),i(!0)},N=()=>{y=!1,f.classList.remove("is-focused"),w(p.value,{mode:"instant"}),i(!1),o(p.value)},$=x=>{x.key==="Escape"&&p.blur()},X=x=>{x.preventDefault(),x.stopPropagation(),p.blur()},ee=x=>{x.stopPropagation(),p.blur()},M=x=>{x.stopPropagation(),p.blur(),r()};return p.addEventListener("input",E),p.addEventListener("focus",P),p.addEventListener("blur",N),p.addEventListener("keydown",$),p.addEventListener("keyup",S),p.addEventListener("click",S),h==null||h.addEventListener("mousedown",X),h==null||h.addEventListener("click",ee),g==null||g.addEventListener("click",M),w("",{mode:"instant"}),{setValue(x,{animateDay:O=!1}={}){const z=String(x??"");if(B(),T=z,document.activeElement!==p&&(p.value=z),!O){w(z,{mode:"instant"});return}I=setTimeout(()=>{I=null,w(T,{mode:"day"})},115)},focus(){p.focus();try{const x=p.value.length;p.setSelectionRange(x,x),S()}catch{}},blur(){p.blur()},isFocused(){return y},getValue(){return p.value},setSaveIndicator(x){f.classList.toggle("is-saving",x==="saving")},destroy(){B();for(const x of b)wt(x);p.removeEventListener("input",E),p.removeEventListener("focus",P),p.removeEventListener("blur",N),p.removeEventListener("keydown",$),p.removeEventListener("keyup",S),p.removeEventListener("click",S),h==null||h.removeEventListener("mousedown",X),h==null||h.removeEventListener("click",ee),g==null||g.removeEventListener("click",M)}}}function Di(e){const t=Math.max(0,Math.min(359999,Math.floor(Number(e)||0))),a=Math.floor(t/3600),i=Math.floor(t%3600/60),o=t%60,s=String(a).padStart(2,"0"),r=String(i).padStart(2,"0"),l=String(o).padStart(2,"0"),c=a>0;return{showHours:c,digits:[s[0],s[1],r[0],r[1],l[0],l[1]],text:c?`${s}:${r}:${l}`:`${r}:${l}`}}function Bi(e,{prefersReducedMotion:t=()=>!1,onInputFocus:a=()=>{},onInputPreview:i=()=>{},onInputCommit:o=()=>{},onInputCancel:s=()=>{}}={}){if(!e)return null;const r=(C,F=!1)=>`
        <span class="sf-cell chrono-sf-cell${F?" is-hour-slot":""}" data-chrono-digit="${C}">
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
    `;const l=e.querySelector("#chrono-sf-housing"),c=e.querySelector("#hab-time-input"),p=Array.from(e.querySelectorAll(".chrono-sf-cell")).map(C=>ma(C,"0"));let h=0,g="00:00",v=0,b=!1,y=!1,T=!1;const k=()=>{y=!0,T=!1,l.classList.add("is-focused"),a(c);try{c.select()}catch{}},I=()=>{T=!0,i(c.value)},A=C=>{C.key==="Enter"?(C.preventDefault(),c.blur()):C.key==="Escape"&&(C.preventDefault(),T=!1,s(c),c.blur())},D=()=>{y=!1,l.classList.remove("is-focused"),T&&(T=!1,o(c.value))},B=()=>{(!y&&T||y)&&(T=!1,o(c.value))};return c==null||c.addEventListener("focus",k),c==null||c.addEventListener("input",I),c==null||c.addEventListener("keydown",A),c==null||c.addEventListener("blur",D),c==null||c.addEventListener("change",B),{setSeconds(C,{animate:F=!0}={}){const w=Math.max(0,Math.floor(Number(C)||0)),S=Di(w);h=w,g=S.text,S.showHours!==b&&(b=S.showHours,l.classList.toggle("is-hours",b));let E=0;const P=S.showHours?0:2;for(let N=0;N<6;N++){const $=p[N],X=S.digits[N];$.ch!==X&&(E++,F&&N>=P?ga($,$.ch,X,!1,t,62):ut($,X,!1))}return v=E,E>0&&l.setAttribute("aria-label",`Cronometro ${S.text}`),E},setInputValue(C,F=null){c&&(y||(c.value=String(C??"")),F&&c.setAttribute("aria-label",F))},setRunning(C){l.classList.toggle("is-running",!!C)},isFocused(){return y},blur(){c==null||c.blur()},getInputEl(){return c},getSeconds(){return h},getFormattedText(){return g},getLastChangedCount(){return v},destroy(){for(const C of p)wt(C);c==null||c.removeEventListener("focus",k),c==null||c.removeEventListener("input",I),c==null||c.removeEventListener("keydown",A),c==null||c.removeEventListener("blur",D),c==null||c.removeEventListener("change",B)}}}async function ya(e,t,{playAudio:a=!1}={}){var f,p,h;if(!u.user||!e)return;const i=String(t??"").trim(),o=un(e),s=((o==null?void 0:o.note)||"").trim();if(i===s){(f=d.splitflap)==null||f.setSaveIndicator("idle");return}const r=u.notes,l=u.notesMap.get(e)||null,c=r.filter(g=>g.entry_date!==e);if(i){const g={entry_date:e,note:i,is_demo:!1};c.unshift(g),u.notesMap.set(e,g)}else u.notesMap.delete(e);u.notes=c,m.dirty.history=!0;try{const g=await Kn(u.user.id,e,i,!1);u.notes=u.notes.filter(v=>v.entry_date!==e),g?(u.notes.unshift(g),u.notesMap.set(e,g)):u.notesMap.delete(e),(p=d.splitflap)==null||p.setSaveIndicator("idle"),a&&Nt("flap")}catch{u.notes=r,l?u.notesMap.set(e,l):u.notesMap.delete(e),(h=d.splitflap)==null||h.setSaveIndicator("idle"),R("warning"),Ie("Impossibile salvare la nota.")}}function Fi(e,t){var a;d.pendingNoteDate=e,d.pendingNoteText=t,(a=d.splitflap)==null||a.setSaveIndicator("saving"),clearTimeout(d.noteSaveTimer),d.noteSaveTimer=setTimeout(()=>{const i=d.pendingNoteDate,o=d.pendingNoteText;d.noteSaveTimer=null,d.pendingNoteDate=null,d.pendingNoteText=null,i!==null&&ya(i,o,{playAudio:!0})},550)}function Pe({playAudio:e=!0}={}){if(clearTimeout(d.noteSaveTimer),d.noteSaveTimer=null,d.pendingNoteDate===null)return;const t=d.pendingNoteDate,a=d.pendingNoteText;d.pendingNoteDate=null,d.pendingNoteText=null,ya(t,a,{playAudio:e})}let ft=null;function Ve(e,t){return`${e}::${t}`}function Te(e,t){return!!(_.running&&_.entryDate===e&&_.categoryId===t)}function Be(e,t){if(Te(e,t)){const r=Math.max(0,Math.floor((Date.now()-_.startedAtMs)/1e3));return Math.max(0,_.baseSeconds+r)}const a=Ve(e,t),i=$e(e,t),o=i&&i.value_num!==null&&i.value_num!==void 0?Number(i.value_num):0,s=Math.max(0,Math.round(o*60));if(_.secondsByKey.has(a)){const r=_.secondsByKey.get(a);if(Math.abs(r-s)<=1)return r}return s}function va(e){const t=Math.max(0,Math.round(Number(e)||0));return t<=0?null:Math.max(.02,Number((t/60).toFixed(2)))}function An(e){const t=String(e??"").trim().replace(",",".");if(!t)return 0;if(t.includes(":")){const i=t.split(":").map(o=>Number(o.trim()));if(i.length===2&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[1]>=0)return Math.min(359999,Math.round(i[0]*60+i[1]));if(i.length===3&&i.every(o=>Number.isFinite(o)&&o>=0))return Math.min(359999,Math.round(i[0]*3600+i[1]*60+i[2]))}const a=Number(t);return!Number.isFinite(a)||a<=0?0:Math.min(359999,Math.round(a*60))}function Dt(e){if(e<=0)return"";const t=Number((e/60).toFixed(2));return String(t)}function mn(e,t,a){if(!(e!=null&&e.thresholdBands)||!t)return;const{yellowMin:i,greenMin:o}=tt(t),s=o-1;e.thRedLabel&&(e.thRedLabel.textContent=`<${i}`),e.thYellowLabel&&(e.thYellowLabel.textContent=s>i?`${i}–${s}`:`${i}`),e.thGreenLabel&&(e.thGreenLabel.textContent=`≥${o}`);for(const r of e.thresholdBands)r.classList.toggle("is-reached",r.dataset.band===a)}const Y={lastCatIdx:-1,lastDate:"",lastSemColor:null,lastFlightMs:0,igniteTimer:null,pendingIgniteCatIdx:-1,pendingIgniteColor:null,outHandoffTimer:null,inHandoffTimer:null,handoffEls:new Set};function _i(){clearTimeout(Y.outHandoffTimer),clearTimeout(Y.inHandoffTimer),Y.outHandoffTimer=null,Y.inHandoffTimer=null;for(const e of Y.handoffEls)e.classList.remove("is-handoff");Y.handoffEls.clear()}function Bt({hideBeads:e=!0}={}){if(clearTimeout(Y.igniteTimer),Y.igniteTimer=null,Y.pendingIgniteCatIdx=-1,Y.pendingIgniteColor=null,_i(),e&&d.refs){const{beadIn:t,beadOut:a}=d.refs;t&&(t.classList.remove("is-active","red","yellow","green"),t.style.opacity="0"),a&&(a.classList.remove("is-active","red","yellow","green"),a.style.opacity="0")}}function St(e,t){if(!e||typeof e.getBoundingClientRect!="function")return null;const a=e.getBoundingClientRect();return!a||a.width===0&&a.height===0?null:{x:a.left-t.left+a.width*.5,y:a.top-t.top+a.height*.5}}function Cn(e,t,{mode:a="in"}={}){const i=t.x,o=[0,.16,.4,.65,.84,.94,1],s=[1,.92,.86,.94,1.42,1.98,2.28],r=[1,1.18,1.32,1.24,1.48,2.02,2.28],l=[.98,1,1,1,.96,.56,0],c=[2.02,1.45,.9,.88,.96,1,.95],f=[2.02,1.52,1.28,1.22,1.08,1,.95],p=[.3,.96,1,1,.96,.88,0];return o.map((h,g)=>{const v=e.y+(t.y-e.y)*h,b=a==="in"?s[g]:c[g],y=a==="in"?r[g]:f[g],T=a==="in"?l[g]:p[g];return{offset:h,transform:`translate3d(${i.toFixed(1)}px, ${v.toFixed(1)}px, 0) scale(${b.toFixed(2)}, ${y.toFixed(2)})`,opacity:T}})}function $n(e,t,a,i){if(!e||typeof e.animate!="function")return null;e.classList.remove("red","yellow","green"),e.classList.add(t,"is-active");const o=Ce(e,a,{duration:i,easing:"cubic-bezier(0.35, 0.04, 0.22, 1)",fill:"forwards"});return o&&(o.onfinish=()=>{e.classList.remove("is-active","red","yellow","green"),e.style.opacity="0"}),o}function Pi({refs:e,prevIdx:t,nextIdx:a,prevColor:i,nextColor:o,isNumeric:s,isRunningHere:r}){var k,I,A,D,B;if(ne()||!(e!=null&&e.chamber)||typeof e.chamber.getBoundingClientRect!="function"||!i&&!o)return!1;const l=e.chamber.getBoundingClientRect();if(!l||l.width<=0||l.height<=0)return!1;const c=performance.now();if(c-Y.lastFlightMs<85)return Bt({hideBeads:!0}),!1;Y.lastFlightMs=c,Bt({hideBeads:!0});const f=d.wheelItems||[],p=(I=(k=e.semDotRail)==null?void 0:k.getBoundingClientRect)==null?void 0:I.call(k),h=St((A=e.lenses.yellow)==null?void 0:A.btn,l);h?h.x:p&&p.width>0?p.left-l.left+p.width*.5:l.width*.205;const g=p&&p.height>0?p.top-l.top+p.height*.5:h?h.y:l.height*.475,{radius:v,perspective:b,stepDeg:y}=et(),T=a>t?1:-1;if(i&&e.beadOut){const C=St((D=e.lenses[i])==null?void 0:D.btn,l),F=f[t];if(C&&F){const S=-Math.max(-1,Math.min(1,t-a))*y*Math.PI/180,E=v*(Math.cos(S)-1),P=b/(b-E),N=-v*Math.sin(S)*P,$={x:C.x,y:g+N},X=Cn(C,$,{mode:"out"});F.dotEl&&Math.abs(t-a)===1&&(F.dotEl.classList.add("is-handoff"),Y.handoffEls.add(F.dotEl),Y.outHandoffTimer=setTimeout(()=>{Y.outHandoffTimer=null,F.dotEl.classList.remove("is-handoff"),Y.handoffEls.delete(F.dotEl)},320)),$n(e.beadOut,i,X,390)}}if(o&&e.beadIn){const C=St((B=e.lenses[o])==null?void 0:B.btn,l),F=f[a];if(C){const w=F&&!F.hidden?St(F.dotEl,l):null,S=T*y*Math.PI/180,E=b/(b-v*(Math.cos(S)-1)),P=g+v*Math.sin(S)*E,N={x:C.x,y:w?w.y:P};F!=null&&F.dotEl&&(F.dotEl.classList.add("is-handoff"),Y.handoffEls.add(F.dotEl),Y.inHandoffTimer=setTimeout(()=>{Y.inHandoffTimer=null,F.dotEl.classList.remove("is-handoff"),Y.handoffEls.delete(F.dotEl)},350)),xt(e,null,{isNumeric:s,isChronoLive:r});const $=Cn(N,C,{mode:"in"});$n(e.beadIn,o,$,360);const X=a;return Y.pendingIgniteCatIdx=X,Y.pendingIgniteColor=o,Y.igniteTimer=setTimeout(()=>{Y.igniteTimer=null,Y.pendingIgniteCatIdx=-1,Y.pendingIgniteColor=null,!(!d.mounted||!d.refs)&&u.activeCategoryIndex===X&&xt(d.refs,o,{isNumeric:s,isChronoLive:r})},275),!0}}return!1}function xt(e,t,{isNumeric:a=!1,isChronoLive:i=!1}={}){var o,s,r,l;(o=e.chassis)==null||o.classList.toggle("is-auto",a),(s=e.chassis)==null||s.classList.toggle("is-chrono-live",i),(r=e.semCap)==null||r.classList.toggle("is-auto",a),(l=e.semCap)==null||l.classList.toggle("is-chrono-live",i),["red","yellow","green"].forEach(c=>{var h,g,v,b,y;const f=e.lenses[c];if(!f)return;const p=t===c;(h=f.btn)==null||h.classList.toggle("active",p),(g=f.btn)==null||g.setAttribute("aria-pressed",String(p)),(v=f.btn)==null||v.setAttribute("aria-disabled",String(a)),(b=f.unit)==null||b.classList.toggle("is-lit",p),(y=f.wash)==null||y.classList.toggle("is-on",p)})}function qe({animateFlip:e=!0}={}){var l,c,f,p;if(!_.running||!d.mounted||!d.refs)return;const t=d.refs,a=ie()[u.activeCategoryIndex];if(!!!(a&&a.type==="numeric"&&Te(u.selectedDate,a.id)))return;const o=Be(u.selectedDate,a.id);if(o===_.lastRenderedSec)return;_.lastRenderedSec=o,(l=d.chronoSplitflap)!=null&&l.isFocused()||((c=d.chronoSplitflap)==null||c.setSeconds(o,{animate:e}),(f=d.chronoSplitflap)==null||f.setInputValue(Dt(o))),(p=d.chronoSplitflap)==null||p.setRunning(!0);const s=o/60,r=o>0?Me(a,s):null;xt(t,r,{isNumeric:!0,isChronoLive:!0}),mn(t,a,r),t.timeMinus&&(t.timeMinus.disabled=o<=0),r!==_.lastSemColor&&(_.lastSemColor=r,r&&(Nt(`lens-${r}`),Z({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1100}),ae("left")))}async function gn({silent:e=!1}={}){if(!_.running)return null;const t=_.entryDate,a=_.categoryId,i=Math.max(0,Math.round((Date.now()-_.startedAtMs)/1e3)),o=Math.max(0,_.baseSeconds+i);clearInterval(_.tickTimer),_.tickTimer=null,_.running=!1,_.categoryId=null,_.entryDate=null,_.startedAtMs=0,_.lastRenderedSec=-1,_.lastSemColor=null,_.secondsByKey.set(Ve(t,a),o);const s=va(o);return e||R("chrono-stop"),await Ze(t,a,{value_color:null,value_num:s,silentFeedback:!0}),{totalSec:o,savedMin:s}}async function Oi(e,t){if(!t||t.type!=="numeric")return;_.running&&await gn({silent:!0});const a=Be(e,t.id);_.running=!0,_.categoryId=t.id,_.entryDate=e,_.baseSeconds=a,_.startedAtMs=Date.now(),_.lastRenderedSec=-1,_.lastSemColor=a>0?Me(t,a/60):null,clearInterval(_.tickTimer),_.tickTimer=setInterval(()=>{qe({animateFlip:!0})},250),R("chrono-start"),d.mounted&&(ce({syncWheel:!1}),qe({animateFlip:!1}))}function Lt(e=null){var a;const t=e||((a=d.refs)==null?void 0:a.chronoFloorBtn);t&&(t.classList.add("is-pressing"),clearTimeout(ft),ft=setTimeout(()=>{ft=null,t.classList.remove("is-pressing")},180))}function Ni(){const e=ie()[u.activeCategoryIndex];if(!e||e.type!=="numeric")return;const t=u.selectedDate,a=e;R("tick"),Ti(()=>{Lt(),Te(t,a.id)?gn({silent:!1}):Oi(t,a)})}function qi(){if(Pe({playAudio:!1}),_.running&&gn({silent:!0}),clearInterval(_.tickTimer),_.tickTimer=null,clearTimeout(ft),ft=null,Bt({hideBeads:!1}),Y.lastCatIdx=-1,Y.lastDate="",Y.lastSemColor=null,Y.lastFlightMs=0,d.splitflap){try{d.splitflap.destroy()}catch{}d.splitflap=null}if(d.chronoSplitflap){try{d.chronoSplitflap.destroy()}catch{}d.chronoSplitflap=null}d.dragRafId&&cancelAnimationFrame(d.dragRafId),d.wheelRafId&&cancelAnimationFrame(d.wheelRafId),d.wheelDragRafId&&cancelAnimationFrame(d.wheelDragRafId),d.dragRafId=null,d.wheelRafId=null,d.wheelDragRafId=null,d.pendingWheelRawPos=null,d.pendingWheelLiveSwitch=!1,d.wheelSpinning=!1,d.wheelLastTs=0,d.wheelVel=0,d.wheelItems=[],d.wheelListSig="",d.wheelDragActive=!1,d.suppressWheelClick=!1;for(const e of d.cleanupListeners)try{e()}catch{}d.cleanupListeners=[],d.mounted=!1,d.stageEl=null,d.refs=null,d.lastMonthLabel="",d.lastTimelineDate="",d.lastTimelineToday="",d.lastTimelineIsos=[],d.lastNoteDateRendered=null}function Wi(e){const t=u.settings.theme==="light",a=mt(),i=Array.from({length:7},(r,l)=>`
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
                    ${a?dn({isLight:t}):""}
                </div>

                <!-- Bagliore GPU-only (3 layer statici crossfaded solo con opacity) -->
                <div class="hab-light-wash" aria-hidden="true">
                    <div class="hab-wash-layer wash-red" id="wash-red"></div>
                    <div class="hab-wash-layer wash-yellow" id="wash-yellow"></div>
                    <div class="hab-wash-layer wash-green" id="wash-green"></div>
                </div>

                <!-- Sfere di luce GPU-only per ingresso/uscita dritta sull'asse del semaforo -->
                <div class="hab-light-bead" id="hab-bead-in" aria-hidden="true"></div>
                <div class="hab-light-bead" id="hab-bead-out" aria-hidden="true"></div>

                <!-- Binario verticale bollini allineato sull'asse centrale del semaforo -->
                <div class="sem-dot-rail" id="sem-dot-rail" aria-hidden="true">
                    <span class="sem-rail-guide" aria-hidden="true"></span>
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
                        ${Ua()}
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
    `,d.mounted=!0,d.stageEl=document.getElementById("habitat-stage"),d.lastMonthLabel="",d.wheelListSig="",d.wheelItems=[],d.wheelPos=u.activeCategoryIndex,d.wheelTarget=u.activeCategoryIndex,d.wheelVel=0,d.lastNoteDateRendered=null;const o=document.getElementById("day-ruler-track"),s=o?Array.from(o.querySelectorAll(".day-slot")).map(r=>({btn:r,wk:r.querySelector(".day-slot-wk"),num:r.querySelector(".day-slot-num"),dot:r.querySelector(".day-slot-dot")})):[];d.refs={chamber:document.getElementById("hab-chamber"),rightPanel:document.getElementById("hab-right-panel"),semDotRail:document.getElementById("sem-dot-rail"),beadIn:document.getElementById("hab-bead-in"),beadOut:document.getElementById("hab-bead-out"),dayTrack:o,daySlots:s,catWheelDial:document.getElementById("cat-wheel-dial"),monthLabel:document.getElementById("timeline-month-label"),jumpTodayBtn:document.getElementById("day-jump-today"),semCap:document.getElementById("semaphore-cap"),chassis:document.getElementById("semaphore-chassis"),timeBar:document.getElementById("hab-time-bar"),timeMinus:document.getElementById("hab-time-minus"),timePlus:document.getElementById("hab-time-plus"),thRedLabel:document.getElementById("th-red-label"),thYellowLabel:document.getElementById("th-yellow-label"),thGreenLabel:document.getElementById("th-green-label"),thresholdBands:Array.from(document.querySelectorAll("#hab-time-thresholds .chrono-th-band")),chronoFloorDock:document.getElementById("chrono-floor-dock"),chronoFloorBtn:document.getElementById("chrono-floor-btn"),lenses:{red:{unit:document.getElementById("unit-red"),btn:document.getElementById("lens-red"),wash:document.getElementById("wash-red")},yellow:{unit:document.getElementById("unit-yellow"),btn:document.getElementById("lens-yellow"),wash:document.getElementById("wash-yellow")},green:{unit:document.getElementById("unit-green"),btn:document.getElementById("lens-green"),wash:document.getElementById("wash-green")}}},d.splitflap=Ri(document.getElementById("splitflap-zone"),{prefersReducedMotion:ne,onInput:r=>{Fi(u.selectedDate,r)},onBlurFlush:()=>{Pe({playAudio:!0})},onDayFlipSound:()=>{R("flap")},onOpenOverflow:()=>{Pe({playAudio:!1}),R("action"),Vi()}}),d.chronoSplitflap=Bi(document.getElementById("chrono-splitflap-mount"),{prefersReducedMotion:ne,onInputFocus:r=>{R("tick");const l=ie()[u.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Be(u.selectedDate,l.id);r.value=Dt(c)},onInputPreview:r=>{var p;const l=ie()[u.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=An(r);(p=d.chronoSplitflap)==null||p.setSeconds(c,{animate:!0});const f=c>0?Me(l,c/60):null;xt(d.refs,f,{isNumeric:!0,isChronoLive:Te(u.selectedDate,l.id)}),mn(d.refs,l,f)},onInputCancel:r=>{var f;const l=ie()[u.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Be(u.selectedDate,l.id);r.value=Dt(c),(f=d.chronoSplitflap)==null||f.setSeconds(c,{animate:!1}),ce({syncWheel:!1})},onInputCommit:async r=>{const l=ie()[u.activeCategoryIndex];if(!l||l.type!=="numeric")return;const c=Be(u.selectedDate,l.id),f=An(r),p=va(f);if(Te(u.selectedDate,l.id)){_.baseSeconds=f,_.startedAtMs=Date.now(),_.lastRenderedSec=-1,R(f===0?"clear":f>=c?"chrono-up":"chrono-down"),qe({animateFlip:!0});return}if(f===c){ce({syncWheel:!1});return}_.secondsByKey.set(Ve(u.selectedDate,l.id),f),await Ze(u.selectedDate,l.id,{value_color:null,value_num:p,feedbackKind:p===null?"clear":f>=c?"chrono-up":"chrono-down"})}}),Xi(),Hi(d.stageEl),requestAnimationFrame(()=>{ba(),Xe()}),ce({})}function ba(){const e=d.refs;if(e!=null&&e.chamber){const t=e.chamber.clientWidth,a=e.chamber.clientHeight;t>0&&(d.chamberW=t),a>0&&(d.chamberH=a)}if(e!=null&&e.catWheelDial){const t=e.catWheelDial.clientHeight;t>0&&(d.dialH=t)}if(d.stageEl){const t=d.stageEl.clientWidth,a=d.stageEl.clientHeight;t>0&&(d.stageW=t),a>0&&(d.stageH=a)}on()}function et(){const e=d.chamberW||390,t=d.chamberH||580,a=e/Math.max(1,t)>1.15,i=d.dialH||(a?Math.max(88,Math.min(160,t*.54)):Math.max(184,Math.min(496,t*.68))),o=a?Math.max(54,i*.52):Math.max(115,i*.6),s=o*2.15,r=a?44:38,l=a?76:88,c=r*Math.PI/180,f=Math.max(54,Math.min(128,o*c*.82));return{chW:e,chH:t,dialH:i,isShort:a,radius:o,perspective:s,stepDeg:r,maxAngleDeg:l,slotSpan:f}}function je(e){var a,i,o,s;const t=!!e;d.wheelSpinning!==t&&(d.wheelSpinning=t,(i=(a=d.refs)==null?void 0:a.catWheelDial)==null||i.classList.toggle("is-spinning",t),(s=(o=d.refs)==null?void 0:o.rightPanel)==null||s.classList.toggle("is-spinning",t))}function Xe(){const e=d.wheelItems;if(!e||e.length===0)return;const{radius:t,perspective:a,stepDeg:i,maxAngleDeg:o}=et(),s=d.wheelPos,r=u.activeCategoryIndex,l=a.toFixed(1),c=t.toFixed(1),f=o>80?16:20,p=o-f;for(let h=0;h<e.length;h++){const g=e[h],{el:v,metaEl:b,dotEl:y}=g,T=h-s,k=-T*i,I=Math.abs(k);if(I>=o){g.hidden||(v.style.opacity="0",v.style.visibility="hidden",v.style.pointerEvents="none",y&&(y.style.opacity="0.000",g.dotOpacityStr="0.000"),g.hidden=!0);continue}const A=k*Math.PI/180,D=Math.max(0,Math.cos(A)),B=Math.sin(A),C=Math.abs(T),F=t*(D-1),w=a/(a-F),S=-t*B*w,E=I>p?Math.max(0,(o-I)/f):1,P=Math.pow(D,1.25)*(.55+.45*Math.pow(D,5))*E,N=Math.max(0,1-C*2.2),$=10-Math.min(9,Math.round(C*3));let X=0;g.dotColor&&C>.62&&C<1.55&&(C<.84?X=(C-.62)/.22:C<=1.22?X=1:X=(1.55-C)/.33),g.hidden&&(v.style.visibility="visible",g.hidden=!1),v.style.opacity=P.toFixed(3),g.zLayer!==$&&(v.style.zIndex=String($),g.zLayer=$);const ee=P>.12;g.canTap!==ee&&(v.style.pointerEvents=ee?"auto":"none",g.canTap=ee),v.style.transform=`translate3d(0, -50%, 0) perspective(${l}px) translateZ(-${c}px) rotateX(${k.toFixed(2)}deg) translateZ(${c}px)`;const M=C<.32;g.centered!==M&&(v.classList.toggle("is-centered",M),g.centered=M);const x=h===r;if(g.selected!==x&&(v.setAttribute("aria-selected",String(x)),g.selected=x),b&&(b.style.opacity=N.toFixed(3)),y){const O=Math.max(.76,Math.min(1,w));y.style.transform=`translate3d(-50%, calc(-50% + ${S.toFixed(1)}px), 0) scale(${O.toFixed(3)})`;const z=X.toFixed(3);g.dotOpacityStr!==z&&(y.style.opacity=z,g.dotOpacityStr=z)}}}function kt(){d.wheelRafId&&(cancelAnimationFrame(d.wheelRafId),d.wheelRafId=null),d.wheelLastTs=0}function At(){d.wheelDragRafId&&(cancelAnimationFrame(d.wheelDragRafId),d.wheelDragRafId=null),d.pendingWheelRawPos=null}function wa(){if(d.wheelDragRafId&&(cancelAnimationFrame(d.wheelDragRafId),d.wheelDragRafId=null),d.pendingWheelRawPos===null)return;const e=d.pendingWheelRawPos,t=d.pendingWheelLiveSwitch;d.pendingWheelRawPos=null,Ma(e,t)}function rn(e,t=!0){d.pendingWheelRawPos=e,d.pendingWheelLiveSwitch=t,!d.wheelDragRafId&&(d.wheelDragRafId=requestAnimationFrame(()=>{if(d.wheelDragRafId=null,d.pendingWheelRawPos===null)return;const a=d.pendingWheelRawPos,i=d.pendingWheelLiveSwitch;d.pendingWheelRawPos=null,Ma(a,i)}))}function Ke(e,{immediate:t=!1,initialVelocity:a=null}={}){const i=Math.max(0,ie().length-1),o=Math.max(0,Math.min(i,e));d.wheelTarget=o;const s=a!==null?a:d.wheelVel;if(t||ne()||!d.wheelRafId&&Math.abs(o-d.wheelPos)<.002&&Math.abs(s)<.015){kt(),At(),d.wheelPos=o,d.wheelVel=0,Xe(),je(!1);return}if(a!==null&&(d.wheelVel=a),je(!0),d.wheelRafId)return;d.wheelLastTs=0;const r=l=>{if(!d.mounted||d.wheelDragActive){d.wheelRafId=null,d.wheelLastTs=0;return}const c=d.wheelLastTs?Math.min(.032,(l-d.wheelLastTs)/1e3):.016;d.wheelLastTs=l;const f=d.wheelTarget-d.wheelPos,p=f*205-d.wheelVel*26;if(d.wheelVel+=p*c,d.wheelPos+=d.wheelVel*c,Math.abs(f)<.002&&Math.abs(d.wheelVel)<.015){d.wheelPos=d.wheelTarget,d.wheelVel=0,d.wheelRafId=null,d.wheelLastTs=0,Xe(),je(!1);return}Xe(),d.wheelRafId=requestAnimationFrame(r)};d.wheelRafId=requestAnimationFrame(r)}function zi(e,t){return e<0?e*.28:e>t?t+(e-t)*.28:e}function xa(e){var r;const t=d.stageEl,a=(r=t==null?void 0:t.getBoundingClientRect)==null?void 0:r.call(t),i=a&&a.width>0?a.width:d.stageW||window.innerWidth||390,o=a&&a.width>0?a.left:0,s=(e-o)/Math.max(1,i);return s<.25||s>.75}function ka(e,t,a){const i=-(t/a),o=Math.abs(i),s=o>.75?Math.sign(i)*(.75+Math.tanh((o-.75)*1.1)*.35):i;return e+s}function Ta(e,t,a,i,o){const s=Math.max(22,i*.34),r=Math.abs(a)>.26&&Math.abs(t)>=14,c=Math.abs(t)>=s||r?t<0?1:-1:0;return Math.max(0,Math.min(o,e+c))}function Ma(e,t=!0){const a=Math.max(0,ie().length-1);if(kt(),je(!0),d.wheelVel=0,d.wheelPos=zi(e,a),Xe(),!t)return;const i=Math.max(0,Math.min(a,Math.round(d.wheelPos)));if(i!==u.activeCategoryIndex){const o=i>u.activeCategoryIndex?1:-1;u.activeCategoryIndex=i,R("wheel"),ce({reaction:o>0?"cat-down":"cat-up",syncWheel:!1,fastDrag:!0})}}function Xi(){var k,I,A,D,B,C,F;const e=d.refs;(k=e.jumpTodayBtn)==null||k.addEventListener("click",()=>{var w;u.selectedDate!==fe()&&(Pe({playAudio:!1}),(w=d.splitflap)==null||w.blur(),u.selectedDate=fe(),R("day"),ce({slideAxis:"x",slideDir:1,reaction:"day-right",animateNoteDay:!0}))}),(I=e.catWheelDial)==null||I.addEventListener("click",w=>{if(d.suppressWheelClick){d.suppressWheelClick=!1;return}if(w.target.closest("[data-wheel-empty]")){R("action"),Ne("settings");return}const E=w.target.closest("[data-cat-idx]");if(!E)return;w.stopPropagation();const P=Number(E.dataset.catIdx);Number.isFinite(P)&&(P===u.activeCategoryIndex?(R("action"),Yi(E)):Sa(P))});let t=!1,a=0,i=0,o=0,s=!1,r=0,l=0,c=0,f=!1;const p=w=>{w.pointerType!=="mouse"||w.button!==0||ie().length<=1||(t=!0,f=!1,a=w.clientY,r=w.clientY,l=performance.now(),c=0,i=d.wheelPos,o=Math.round(d.wheelPos),s=xa(w.clientX),d.wheelDragActive=!0,kt())},h=w=>{if(!t)return;const S=w.clientY-a;if(!f&&Math.abs(S)<6)return;f=!0;const E=performance.now(),P=Math.max(1,E-l),N=(w.clientY-r)/P;c=c*.42+N*.58,r=w.clientY,l=E;const{slotSpan:$}=et(),X=s?ka(o,S,$):i-S/$;rn(X,!0)},g=()=>{if(t)if(t=!1,d.wheelDragActive=!1,wa(),f){d.suppressWheelClick=!0,setTimeout(()=>{d.suppressWheelClick=!1},60);const{slotSpan:w}=et(),S=-(c*1e3)/w,E=Math.max(0,ie().length-1),P=r-a;let N;if(s)N=Ta(o,P,c,w,E);else{const X=Math.round(d.wheelPos+Math.max(-2.1,Math.min(2.1,S*.17)));N=Math.max(0,Math.min(E,X))}if(N!==u.activeCategoryIndex){const X=N>u.activeCategoryIndex?1:-1;u.activeCategoryIndex=N,R("wheel"),ce({reaction:X>0?"cat-down":"cat-up",syncWheel:!1})}else ce({syncWheel:!1});const $=s?4.5:11;Ke(N,{initialVelocity:Math.max(-$,Math.min($,S))})}else Ke(u.activeCategoryIndex)};(A=e.catWheelDial)==null||A.addEventListener("pointerdown",p),window.addEventListener("pointermove",h),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g),d.cleanupListeners.push(()=>{window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g)}),(D=e.dayTrack)==null||D.addEventListener("click",w=>{const S=w.target.closest("[data-jump-day]");S&&!S.disabled&&S.dataset.jumpDay&&Ui(S.dataset.jumpDay)}),["red","yellow","green"].forEach(w=>{var S,E;(E=(S=e.lenses[w])==null?void 0:S.btn)==null||E.addEventListener("click",()=>{Et(w)})}),(B=e.chronoFloorBtn)==null||B.addEventListener("click",w=>{w.stopPropagation(),Ni()});const v=()=>{document.visibilityState==="visible"&&_.running&&qe({animateFlip:!1})};typeof document.addEventListener=="function"&&(document.addEventListener("visibilitychange",v),d.cleanupListeners.push(()=>{var w;return(w=document.removeEventListener)==null?void 0:w.call(document,"visibilitychange",v)}));const b=()=>{const w=ie()[u.activeCategoryIndex];if(!w||w.type!=="numeric")return null;const S=$e(u.selectedDate,w.id),E=S&&S.value_num!==null&&S.value_num!==void 0?Number(S.value_num):0;return{cat:w,curr:E}};(C=e.timeMinus)==null||C.addEventListener("click",async w=>{w.stopPropagation();const S=b();if(!S)return;if(Te(u.selectedDate,S.cat.id)){const N=Be(u.selectedDate,S.cat.id);if(N<=0)return;Lt(e.timeMinus);const $=Math.max(0,N-Ge*60);_.baseSeconds=$,_.startedAtMs=Date.now(),_.lastRenderedSec=-1,R($===0?"clear":"chrono-down"),qe({animateFlip:!0});return}if(S.curr<=0)return;Lt(e.timeMinus);const E=Number((S.curr-Ge).toFixed(2)),P=E<=0?null:E;_.secondsByKey.set(Ve(u.selectedDate,S.cat.id),Math.max(0,Math.round((P||0)*60))),await Ze(u.selectedDate,S.cat.id,{value_color:null,value_num:P,feedbackKind:P===null?"clear":"chrono-down"})}),(F=e.timePlus)==null||F.addEventListener("click",async w=>{w.stopPropagation();const S=b();if(!S)return;if(Lt(e.timePlus),Te(u.selectedDate,S.cat.id)){const P=Be(u.selectedDate,S.cat.id);_.baseSeconds=P+Ge*60,_.startedAtMs=Date.now(),_.lastRenderedSec=-1,R("chrono-up"),qe({animateFlip:!0});return}const E=Number((S.curr+Ge).toFixed(2));_.secondsByKey.set(Ve(u.selectedDate,S.cat.id),Math.round(E*60)),await Ze(u.selectedDate,S.cat.id,{value_color:null,value_num:E,feedbackKind:"chrono-up"})});const y=w=>{var E,P,N,$,X;if(u.activeTab!=="today"||!u.authenticated||!((E=le.modalBackdrop)!=null&&E.classList.contains("hidden"))||!((P=le.popoverEl)!=null&&P.classList.contains("hidden")))return;const S=(N=document.activeElement)==null?void 0:N.tagName;if(!(S==="INPUT"||S==="TEXTAREA"||S==="SELECT")){if(w.key==="ArrowDown")w.preventDefault(),ln(1);else if(w.key==="ArrowUp")w.preventDefault(),ln(-1);else if(w.key==="ArrowLeft")w.preventDefault(),Ft(-1);else if(w.key==="ArrowRight")w.preventDefault(),Ft(1);else if(w.key==="1")Et("red");else if(w.key==="2")Et("yellow");else if(w.key==="3")Et("green");else if(w.key==="+"||w.key==="=")($=e.timePlus)==null||$.click();else if(w.key==="-")(X=e.timeMinus)==null||X.click();else if(w.key==="Backspace"||w.key==="Delete"){const ee=b();ee&&(ee.curr>0||Te(u.selectedDate,ee.cat.id))&&(Te(u.selectedDate,ee.cat.id)?(_.baseSeconds=0,_.startedAtMs=Date.now(),_.lastRenderedSec=-1,R("clear"),qe({animateFlip:!0})):(_.secondsByKey.delete(Ve(u.selectedDate,ee.cat.id)),Ze(u.selectedDate,ee.cat.id,{value_color:null,value_num:null,feedbackKind:"clear"})))}}};window.addEventListener("keydown",y),d.cleanupListeners.push(()=>window.removeEventListener("keydown",y));const T=()=>{d.mounted&&(ba(),Xe())};if(window.addEventListener("resize",T),d.cleanupListeners.push(()=>window.removeEventListener("resize",T)),typeof ResizeObserver=="function"&&e.chamber){const w=new ResizeObserver(T);w.observe(e.chamber),d.cleanupListeners.push(()=>w.disconnect())}}function Hi(e){if(!e)return;const t=()=>{var M,x;return!((M=le.modalBackdrop)!=null&&M.classList.contains("hidden"))||!((x=le.popoverEl)!=null&&x.classList.contains("hidden"))},a=M=>{var x;return!!((x=M==null?void 0:M.closest)!=null&&x.call(M,"input, textarea, select"))},i=M=>{const x=d.refs;if(!x)return;d.currentDragX=M;const O=M===0?"":`translate3d(${M.toFixed(1)}px, 0, 0)`;x.dayTrack&&(x.dayTrack.style.transform=O)},o=M=>{d.pendingDragX=M,!d.dragRafId&&(d.dragRafId=requestAnimationFrame(()=>{d.dragRafId=null,i(d.pendingDragX)}))},s=()=>{d.dragRafId&&(cancelAnimationFrame(d.dragRafId),d.dragRafId=null),d.pendingDragX=0,d.pendingDragY=0,i(0)},r=()=>{const M=d.currentDragX,x=d.refs;s(),!(!x||ne())&&Math.abs(M)>1&&Ce(x.dayTrack,[{transform:`translate3d(${M}px,0,0)`},{transform:"translate3d(0,0,0)"}],{duration:240,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})};let l=0,c=0,f=0,p=0,h=0,g=0,v=0,b=0,y=!1,T=null,k=0,I=0,A=!1,D=12;const B=M=>{var z,q,V,L;if(M.touches.length!==1||t()||a(M.target))return;(z=d.splitflap)!=null&&z.isFocused()&&d.splitflap.blur(),(q=d.chronoSplitflap)!=null&&q.isFocused()&&d.chronoSplitflap.blur();const x=M.touches[0];l=x.clientX,c=x.clientY,p=x.clientY,f=performance.now(),h=f,g=0,v=d.wheelPos,b=Math.round(d.wheelPos),y=xa(x.clientX),T=null,k=0,I=0;const O=Math.min(d.stageW,d.stageH)||360;D=(L=(V=M.target)==null?void 0:V.closest)!=null&&L.call(V,"#semaphore-tower-anchor, #hab-time-bar, #chrono-floor-dock")?Math.max(12,O*.045):Math.max(8,O*.03),A=!0},C=M=>{if(!A||M.touches.length!==1)return;const x=M.touches[0];if(k=x.clientX-l,I=x.clientY-c,!T){if(Math.hypot(k,I)<D)return;T=Math.abs(k)>Math.abs(I)*1.12?"x":"y",T==="y"&&(d.wheelDragActive=!0,v=d.wheelPos,b=Math.round(d.wheelPos),kt(),je(!0))}if(M.preventDefault(),T==="x"){const z=u.selectedDate>=fe()&&k<0?.14:.42,q=Math.max(24,d.stageW*.115),V=Math.max(-q,Math.min(q,k*z));o(V)}else{const O=performance.now(),z=Math.max(1,O-h),q=(x.clientY-p)/z;g=g*.42+q*.58,p=x.clientY,h=O;const{slotSpan:V}=et(),L=y?ka(b,I,V):v-I/V;rn(L,!0)}},F=()=>{if(!A)return;if(A=!1,!T){s();return}const M=Math.max(1,performance.now()-f);if(T==="x"){let x=!1;const O=Math.abs(k)/M,z=Math.max(24,d.stageW*.095),q=Math.max(14,d.stageW*.05);if(Math.abs(k)>=z||O>.34&&Math.abs(k)>=q){const V=k>0?-1:1;V>0&&u.selectedDate>=fe()||(s(),Ft(V),x=!0)}x||r()}else{d.wheelDragActive=!1,wa();const{slotSpan:x}=et(),O=Math.max(0,ie().length-1),z=-(g*1e3)/x;let q;if(y)q=Ta(b,I,g,x,O);else{const L=Math.max(-2.1,Math.min(2.1,z*.17));q=Math.round(d.wheelPos+L),q===Math.round(v)&&Math.abs(g)>.32&&Math.abs(I)>=14&&(q=Math.round(v)+(I<0?1:-1)),q=Math.max(0,Math.min(O,q))}if(q!==u.activeCategoryIndex){const L=q>u.activeCategoryIndex?1:-1;u.activeCategoryIndex=q,R("wheel"),ce({reaction:L>0?"cat-down":"cat-up",syncWheel:!1})}else ce({syncWheel:!1});const V=y?4.5:11;Ke(q,{initialVelocity:Math.max(-V,Math.min(V,z))})}T=null};e.addEventListener("touchstart",B,{passive:!0}),e.addEventListener("touchmove",C,{passive:!1}),e.addEventListener("touchend",F,{passive:!0}),e.addEventListener("touchcancel",F,{passive:!0});let w=null,S=0,E=0,P=!1,N=0,$=0,X=null;const ee=M=>{if(t()||a(M.target))return;M.preventDefault(),clearTimeout(X),X=setTimeout(()=>{const V=!P&&Math.abs(d.currentDragX)>1,L=!P&&Math.abs(E)>1;w=null,S=0,E=0,P=!1,$=0,V?r():s(),L&&(At(),Ke(u.activeCategoryIndex))},145);const x=Math.abs(M.deltaX),O=Math.abs(M.deltaY),z=Math.max(x,O);if(z<1)return;if(P)if(performance.now()-N>260&&z>$*1.65+6)P=!1,w=null,S=0,E=0;else{$=z;return}$=z,w||(w=x>O*1.15?"x":"y");const q=Math.max(32,Math.min(54,(d.stageW||380)*.11));if(w==="x"){S+=M.deltaX;const L=u.selectedDate>=fe()&&S>0?.14:.42,W=Math.max(20,d.stageW*.09);if(o(Math.max(-W,Math.min(W,-S*L))),Math.abs(S)>=q){const G=S>0?1:-1;P=!0,N=performance.now(),S=0,G>0&&u.selectedDate>=fe()?r():(s(),Ft(G))}}else{E+=M.deltaY;const V=Math.max(-.45,Math.min(.45,E/q*.42));if(rn(u.activeCategoryIndex+V,!1),Math.abs(E)>=q){const L=E>0?1:-1;P=!0,N=performance.now(),E=0,At();const W=u.activeCategoryIndex+L;W<0||W>=ie().length?Ke(u.activeCategoryIndex):ln(L)}}};e.addEventListener("wheel",ee,{passive:!1}),d.cleanupListeners.push(()=>{clearTimeout(X),s(),At(),kt(),je(!1),e.removeEventListener("touchstart",B),e.removeEventListener("touchmove",C),e.removeEventListener("touchend",F),e.removeEventListener("touchcancel",F),e.removeEventListener("wheel",ee)})}function ln(e){const t=ie();if(t.length<=1)return;const a=u.activeCategoryIndex+e;a<0||a>=t.length||(u.activeCategoryIndex=a,R("wheel"),ce({slideAxis:"y",slideDir:e,reaction:e>0?"cat-down":"cat-up"}))}function Sa(e){const t=ie();if(e<0||e>=t.length||e===u.activeCategoryIndex)return;const a=e>u.activeCategoryIndex?1:-1;u.activeCategoryIndex=e,R("wheel"),ce({slideAxis:"y",slideDir:a,reaction:a>0?"cat-down":"cat-up"})}function Ft(e){var a;const t=Ot(u.selectedDate,e);t>fe()||(Pe({playAudio:!1}),(a=d.splitflap)==null||a.blur(),u.selectedDate=t,R("day"),ce({slideAxis:"x",slideDir:e,reaction:e<0?"day-left":"day-right",animateNoteDay:!0}))}function Ui(e){var a;if(e>fe()||e===u.selectedDate)return;Pe({playAudio:!1}),(a=d.splitflap)==null||a.blur();const t=e>u.selectedDate?1:-1;u.selectedDate=e,R("day"),ce({slideAxis:"x",slideDir:t,reaction:t<0?"day-left":"day-right",animateNoteDay:!0})}async function Et(e){const t=ie()[u.activeCategoryIndex];if(!t||t.type!=="semaphore")return;const a=$e(u.selectedDate,t.id),i=(a==null?void 0:a.value_color)===e?null:e;await Ze(u.selectedDate,t.id,{value_color:i,value_num:null,feedbackKind:i?`lens-${i}`:"clear"})}function Gi(e,t){const a=d.refs;if(!a||!t||ne())return;const i="cubic-bezier(0.22, 1, 0.36, 1)";if(e==="y"){const o=t>0?"18%":"-18%";a.timeBar&&!a.timeBar.classList.contains("is-hidden")&&Ce(a.timeBar,[{opacity:.25,transform:`translate3d(-50%, ${o}, 0)`},{opacity:1,transform:"translate3d(-50%, 0, 0)"}],{duration:240,easing:i})}else if(e==="x"){const o=t>0?"6%":"-6%";Ce(a.dayTrack,[{opacity:.65,transform:`translate3d(${o}, 0, 0)`},{opacity:1,transform:"translate3d(0, 0, 0)"}],{duration:280,easing:i})}}function ce({slideAxis:e=null,slideDir:t=0,reaction:a=null,animateNoteDay:i=!1,syncWheel:o=!0,fastDrag:s=!1}={}){var E,P,N,$,X,ee,M,x,O,z,q,V,L,W,G;const r=d.refs;if(!d.mounted||!r)return;const l=u.selectedDate,c=ie(),f=u.categories;u.activeCategoryIndex>=c.length&&(u.activeCategoryIndex=Math.max(0,c.length-1));const p=c[u.activeCategoryIndex]||null;if(!s){const j=fe(),K=l===j,se=Va(l);if(r.monthLabel&&se!==d.lastMonthLabel&&(d.lastMonthLabel=se,r.monthLabel.textContent=se),r.daySlots&&r.daySlots.length===7){const re=l!==d.lastTimelineDate||j!==d.lastTimelineToday||d.lastTimelineIsos.length!==7;re&&(d.lastTimelineDate=l,d.lastTimelineToday=j,d.lastTimelineIsos=new Array(7));for(let ye=0;ye<7;ye++){const be=re?Ot(l,ye-3):d.lastTimelineIsos[ye];re&&(d.lastTimelineIsos[ye]=be);const we=r.daySlots[ye],it=be>j;if(re){const me=be===l;we.btn.dataset.jumpDay=be,we.btn.disabled=it,we.btn.classList.toggle("is-active",me),we.btn.classList.toggle("is-future",it),we.wk.textContent=ja(be),we.num.textContent=Ka(be)}let Ue="";if(!it){if(p){const me=$e(be,p.id);p.type==="semaphore"&&(me!=null&&me.value_color)?Ue=me.value_color:p.type==="numeric"&&Re(p,me)&&(Ue=Me(p,me.value_num)||"")}if(!Ue){for(let me=0;me<f.length;me++)if(Re(f[me],$e(be,f[me].id))){Ue="other";break}}}const vn=Ue?`day-slot-dot ${Ue}`:"day-slot-dot";we.dot.className!==vn&&(we.dot.className=vn)}}(E=r.jumpTodayBtn)==null||E.classList.toggle("hidden",K);const te=d.pendingNoteDate===l?d.pendingNoteText:((P=un(l))==null?void 0:P.note)||"";if(d.splitflap&&(i||d.lastNoteDateRendered!==l||!d.splitflap.isFocused())){const re=i&&d.lastNoteDateRendered!==null&&d.lastNoteDateRendered!==l;d.lastNoteDateRendered=l,d.splitflap.setValue(te,{animateDay:re})}}if(!p){r.catWheelDial&&d.wheelListSig!=="__empty__"&&(d.wheelListSig="__empty__",d.wheelItems=[],r.catWheelDial.innerHTML=`
                <button type="button" class="cat-wheel-item is-centered" data-wheel-empty="1" style="transform:translate3d(0,-50%,0)">
                    <span class="cat-wheel-title">Nessuna categoria</span>
                    <span class="cat-wheel-meta">Tocca per aggiungere</span>
                </button>
            `,r.semDotRail&&(r.semDotRail.innerHTML='<span class="sem-rail-guide" aria-hidden="true"></span>')),(N=r.timeBar)==null||N.classList.add("is-hidden"),($=r.chronoFloorDock)==null||$.classList.add("is-retracted"),En(!1);return}const h=$e(l,p.id),g=c.map(j=>`${j.id}|${j.name}|${j.type}|${j.frequency}`).join(";;"),v=g!==d.wheelListSig;if(v&&r.catWheelDial){d.wheelListSig=g,r.catWheelDial.innerHTML=c.map((K,se)=>{const te=(K.name||"").trim(),re=te.length,ye=te?Math.max(...te.split(/\s+/).map(it=>it.length)):0,be=re>20||ye>=16?" is-xlong":re>11||ye>=12?" is-long":"",we=K.type==="numeric"?"A tempo":K.frequency==="daily"?"Quotidiana":"Flessibile";return`
            <button type="button" class="cat-wheel-item" data-cat-idx="${se}" role="option" aria-selected="false">
                <span class="cat-wheel-title-wrap">
                    <span class="cat-wheel-title${be}">${H(K.name)}</span>
                </span>
                <span class="cat-wheel-meta">
                    ${c.length>1?`<span class="cat-code">${se+1}/${c.length}</span><span>·</span>`:""}
                    <span class="${K.type==="numeric"?"cat-mode-time":""}">${we}</span>
                </span>
            </button>
        `}).join(""),r.semDotRail&&(r.semDotRail.innerHTML='<span class="sem-rail-guide" aria-hidden="true"></span>'+c.map((K,se)=>`<span class="cat-wheel-status-dot" data-dot-idx="${se}" aria-hidden="true"></span>`).join(""));const j=r.semDotRail?Array.from(r.semDotRail.querySelectorAll(".cat-wheel-status-dot")):[];d.wheelItems=Array.from(r.catWheelDial.querySelectorAll(".cat-wheel-item")).map((K,se)=>({el:K,metaEl:K.querySelector(".cat-wheel-meta"),dotEl:j[se]||null,dotColor:"",dotOpacityStr:"",hidden:!1,canTap:null,centered:null,selected:null,zLayer:null}))}if((!s||v)&&d.wheelItems.length===c.length)for(let j=0;j<c.length;j++){const K=c[j],se=d.wheelItems[j],te=$e(l,K.id);let re="";K.type==="semaphore"&&(te!=null&&te.value_color)?re=te.value_color:K.type==="numeric"&&Re(K,te)&&(re=Me(K,te.value_num)||""),se.dotColor!==re&&(se.dotColor=re,se.dotEl&&(se.dotEl.className=re?`cat-wheel-status-dot ${re}`:"cat-wheel-status-dot"))}o?Ke(u.activeCategoryIndex,{immediate:v}):s||Xe();const b=p.type==="numeric",y=b&&Te(l,p.id),T=b&&h&&h.value_num!==null&&h.value_num!==void 0&&Number(h.value_num)>0?Number(h.value_num):0,k=b?Be(l,p.id):0,I=y?k/60:T,A=b?I>0?Me(p,I):null:(h==null?void 0:h.value_color)||null,D=Y.lastCatIdx,B=Y.lastDate,C=Y.lastSemColor,F=u.activeCategoryIndex,w=!v&&B===l&&D>=0&&D!==F;let S=!1;w?S=Pi({refs:r,prevIdx:D,nextIdx:F,prevColor:C,nextColor:A,isNumeric:b,isRunningHere:y}):B===l&&Y.igniteTimer!==null&&Y.pendingIgniteCatIdx===F&&Y.pendingIgniteColor===A?S=!0:Bt({hideBeads:!1}),Y.lastCatIdx=F,Y.lastDate=l,Y.lastSemColor=A,S||xt(r,A,{isNumeric:b,isChronoLive:y}),(X=r.timeBar)==null||X.classList.toggle("is-hidden",!b),(ee=r.timeBar)==null||ee.classList.toggle("is-running",y),(M=r.chronoFloorDock)==null||M.classList.toggle("is-retracted",!b),(x=r.chronoFloorBtn)==null||x.classList.toggle("is-running",y),(O=r.chronoFloorBtn)==null||O.setAttribute("aria-pressed",String(y)),(z=r.chronoFloorBtn)==null||z.setAttribute("aria-label",y?"Metti in pausa cronometro":"Avvia cronometro"),r.chronoFloorBtn&&(r.chronoFloorBtn.disabled=!b),r.timePlus&&(r.timePlus.disabled=!b),En(b,.51),b?((q=d.chronoSplitflap)!=null&&q.isFocused()||((V=d.chronoSplitflap)==null||V.setSeconds(k,{animate:!s}),(L=d.chronoSplitflap)==null||L.setInputValue(Dt(k),`${p.name} (${p.unit||"min"}) — tocca per modificare`)),(W=d.chronoSplitflap)==null||W.setRunning(y),mn(r,p,A),r.timeMinus&&(r.timeMinus.disabled=y?k<=0:T<=0)):(G=d.chronoSplitflap)!=null&&G.isFocused()&&d.chronoSplitflap.blur(),e&&t!==0&&Gi(e,t),a&&(a==="signal"?(Z({gazeX:-2.2,gazeY:-.6,headRot:-2.4,holdMs:1150}),ae("left")):a==="cleared"?Z({gazeX:-1.4,gazeY:0,headRot:-1.2,holdMs:700}):a==="cat-down"?Z({gazeX:0,gazeY:1.5,headRot:2,holdMs:680}):a==="cat-up"?Z({gazeX:0,gazeY:-1.5,headRot:-2,holdMs:680}):a==="day-left"?Z({gazeX:-2.2,gazeY:0,headRot:-1.2,holdMs:620}):a==="day-right"&&Z({gazeX:2.2,gazeY:0,headRot:1.2,holdMs:620}),De())}function Yi(e){const t=le.popoverEl,a=le.popoverBackdrop;if(!t||!a)return;const i=u.selectedDate,o=ie();t.innerHTML=`
        <div class="popover-title">Categorie · ${H(oa(i))}</div>
        <div class="popover-date">Seleziona per passare subito</div>
        <div class="cat-index-list">
            ${o.map((g,v)=>{const b=$e(i,g.id);let y="—";return g.type==="semaphore"&&(b!=null&&b.value_color)?y=`<span class="table-dot ${b.value_color}" style="width:11px;height:11px"></span>`:g.type==="numeric"&&Re(g,b)&&(y=`<span style="display:inline-flex;align-items:center;gap:6px"><span class="table-dot ${Me(g,b.value_num)}" style="width:10px;height:10px"></span><span>${b.value_num} ${H(g.unit)}</span></span>`),`
                    <button class="cat-index-item ${v===u.activeCategoryIndex?"active":""}" data-pick-idx="${v}">
                        <span class="cat-index-left">
                            <span class="cat-index-name">${H(g.name)}</span>
                        </span>
                        <span class="cat-index-val">${y}</span>
                    </button>
                `}).join("")}
        </div>
    `,a.classList.remove("hidden"),t.classList.remove("hidden");const s=e.getBoundingClientRect(),r=t.getBoundingClientRect(),l=Math.max(8,window.innerWidth*.03),c=Math.max(10,window.innerHeight*.02),f=Math.max(6,window.innerHeight*.01),p=Math.max(l,Math.min(window.innerWidth-r.width-l,s.left));let h=s.bottom+f;h+r.height>window.innerHeight-c&&(h=Math.max(c,s.top-r.height-f)),t.style.left=`${(p/Math.max(1,window.innerWidth)*100).toFixed(2)}%`,t.style.top=`${(h/Math.max(1,window.innerHeight)*100).toFixed(2)}%`,t.querySelectorAll("[data-pick-idx]").forEach(g=>{g.addEventListener("click",()=>{const v=Number(g.dataset.pickIdx);gt(),Sa(v)})})}function Vi(){var l,c,f;const e=le.modalBox;if(!e)return;const t=u.selectedDate,a=((l=un(t))==null?void 0:l.note)||"";e.innerHTML=`
        <div class="modal-header">
            <h3>Nota serale · ${H(oa(t))}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <div class="field" style="margin-bottom:8px">
            <label for="daily-note-modal-input">Appunto veloce del giorno (salvataggio automatico)</label>
            <textarea id="daily-note-modal-input" class="note-textarea"
                      placeholder="Un pensiero veloce su questa giornata…">${H(a)}</textarea>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px">
            <span id="note-save-status" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted)">
                ${a?"Salvata":"Pronta"}
            </span>
            <button id="note-done-btn" class="btn btn-primary btn-sm">Chiudi</button>
        </div>
    `;let i=null;const o=document.getElementById("daily-note-modal-input"),s=document.getElementById("note-save-status"),r=async()=>{clearTimeout(i),i=null;try{const p=await Kn(u.user.id,t,o.value,!1);u.notes=u.notes.filter(h=>h.entry_date!==t),p?(u.notes.unshift(p),u.notesMap.set(t,p)):u.notesMap.delete(t),s&&(s.textContent="Salvata"),m.dirty.history=!0,u.activeTab==="today"&&ce({})}catch{s&&(s.textContent="Errore salvataggio"),Ie("Impossibile salvare la nota.")}};fn(()=>{i&&r()}),o==null||o.addEventListener("input",()=>{s&&(s.textContent="Salvataggio…"),clearTimeout(i),i=setTimeout(r,480)}),(c=document.getElementById("modal-close-btn"))==null||c.addEventListener("click",Ae),(f=document.getElementById("note-done-btn"))==null||f.addEventListener("click",Ae),o==null||o.focus()}async function Ze(e,t,{value_color:a,value_num:i,feedbackKind:o=null,silentFeedback:s=!1}){const r=a===null&&i==null,l=`${e}::${t}`,c=u.entries,f=u.entriesMap.get(l)||null,p=c.filter(g=>!(g.entry_date===e&&g.category_id===t));if(r)u.entriesMap.delete(l);else{const g={entry_date:e,category_id:t,value_color:a,value_num:i,is_demo:!1};p.unshift(g),u.entriesMap.set(l,g)}u.entries=p;const h=r?"cleared":"signal";if(!s){const g=o||(r?"clear":a?`lens-${a}`:"chrono-up");R(g)}u.activeTab==="today"&&d.mounted?(m.dirty.history=!0,ce({reaction:h}),bt()):ue();try{r?await Oa(u.user.id,e,t):await Pa(u.user.id,{entry_date:e,category_id:t,value_color:a,value_num:i,is_demo:!1})}catch{u.entries=c,f?u.entriesMap.set(l,f):u.entriesMap.delete(l),u.activeTab==="today"&&d.mounted?(m.dirty.history=!0,ce({}),bt()):ue(),R("warning"),Ie("Errore di sincronizzazione con Supabase.")}}function rt(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Rn(e){const[,t,a]=e.split("-");return`${Number(a)}/${Number(t)}`}function lt(e){return Number.isFinite(e)?Number.isInteger(e)?String(e):e.toFixed(1).replace(".",","):"—"}function Dn(e,t){return e==="green"?"var(--sem-green)":e==="yellow"?"var(--sem-yellow)":e==="red"?"var(--sem-red)":t}function ji(e,{category:t,dateSeries:a,entriesMap:i,chartType:o="line"}){if(!t){e.innerHTML='<div class="empty-state">Aggiungi una categoria a tempo dalle Impostazioni per vedere il grafico.</div>';return}const s=a.map((L,W)=>{const G=i.get(`${L}::${t.id}`),j=G&&G.value_num!==null&&G.value_num!==void 0&&Number(G.value_num)>0?Number(G.value_num):null;return{dateStr:L,idx:W,value:Number.isFinite(j)?j:null}}),r=s.filter(L=>L.value!==null),l=r.length,c=r.map(L=>L.value),f=c.reduce((L,W)=>L+W,0),p=l>0?f/l:NaN,h=l>0?Math.min(...c):NaN,g=l>0?Math.max(...c):NaN;if(l===0){e.innerHTML=`
            <div class="empty-state">
                Nessun tempo registrato per <strong>${rt(t.name)}</strong> in questo periodo.
            </div>
        `;return}const v=620,b=220,y={top:22,right:16,bottom:32,left:42},T=v-y.left-y.right,k=b-y.top-y.bottom,{yellowMin:I,greenMin:A}=tt(t),D=Math.max(...c,A,1),B=Math.ceil(D*1.15),C=s.length,F=L=>C===1?y.left+T/2:y.left+L/(C-1)*T,w=L=>y.top+k-L/B*k,S=[0,.33,.66,1].map(L=>{const W=Math.round(B*L),G=w(W);return`
            <line x1="${y.left}" y1="${G}" x2="${v-y.right}" y2="${G}"
                  stroke="var(--border-subtle)" stroke-dasharray="${L===0?"0":"3 4"}"/>
            <text x="${y.left-8}" y="${G+4}" text-anchor="end"
                  font-size="11" fill="var(--text-muted)">${W}</text>
        `}).join(""),E=Math.max(1,Math.ceil(C/6)),P=s.map((L,W)=>W!==0&&W!==C-1&&W%E!==0?"":`<text x="${F(W)}" y="${b-8}" text-anchor="middle"
                      font-size="11" fill="var(--text-muted)">${Rn(L.dateStr)}</text>`).join(""),N=w(A),$=w(I),X=Math.abs($-N)>=15,ee=`
        <line x1="${y.left}" y1="${$}" x2="${v-y.right}" y2="${$}"
              stroke="var(--sem-yellow)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>
        ${X?`<text x="${v-y.right}" y="${$-4}" text-anchor="end"
              font-size="9.5" font-weight="600" fill="var(--sem-yellow)">Giallo ${I}</text>`:""}
        <line x1="${y.left}" y1="${N}" x2="${v-y.right}" y2="${N}"
              stroke="var(--sem-green)" stroke-width="1.4" stroke-dasharray="6 4" opacity="0.82"/>
        <text x="${v-y.right}" y="${N-5}" text-anchor="end"
              font-size="10" font-weight="600" fill="var(--sem-green)">Verde ${A} ${rt(t.unit)}</text>
    `,M=t.color||"#BD7052";let x="";if(o==="bar"){const L=Math.max(6,Math.min(28,T/Math.max(C,1)*.62));x=s.map((W,G)=>{if(W.value===null)return"";const j=F(G),K=w(W.value),se=Math.max(3,y.top+k-K),te=Dn(Me(t,W.value),M);return`
                <rect class="chart-hit" data-idx="${G}"
                      x="${j-L/2}" y="${K}" width="${L}" height="${se}"
                      rx="${Math.min(6,L/2)}" fill="${te}" opacity="0.9"/>
            `}).join("")}else{const L=r.map((te,re)=>`${re===0?"M":"L"}${F(te.idx).toFixed(1)},${w(te.value).toFixed(1)}`).join(" "),W=r[0],G=r[r.length-1],j=r.length>1?`${L} L${F(G.idx).toFixed(1)},${(y.top+k).toFixed(1)} L${F(W.idx).toFixed(1)},${(y.top+k).toFixed(1)} Z`:"",K=`grad_${t.id.replace(/[^a-zA-Z0-9]/g,"")}`,se=r.map(te=>{const re=Dn(Me(t,te.value),M);return`
                <circle cx="${F(te.idx)}" cy="${w(te.value)}" r="5"
                        fill="var(--bg-canvas)" stroke="${re}" stroke-width="2.8"/>
                <circle class="chart-hit" data-idx="${te.idx}" cx="${F(te.idx)}" cy="${w(te.value)}"
                        r="16" fill="transparent" style="cursor:pointer"/>
            `}).join("");x=`
            <defs>
                <linearGradient id="${K}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${M}" stop-opacity="0.26"/>
                    <stop offset="100%" stop-color="${M}" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
            ${j?`<path d="${j}" fill="url(#${K})"/>`:""}
            ${r.length>1?`<path d="${L}" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:""}
            ${se}
        `}e.innerHTML=`
        <div class="chart-wrap">
            <svg class="chart-svg" viewBox="0 0 ${v} ${b}" role="img" aria-label="Grafico ${rt(t.name)}">
                ${S}
                ${ee}
                ${x}
                ${P}
            </svg>
            <div class="chart-tooltip hidden"></div>
        </div>
        <div class="chart-stats-grid">
            <div class="chart-stat">
                <div class="chart-stat-val">${lt(p)} <small>${rt(t.unit)}</small></div>
                <div class="chart-stat-lbl">Media (${l}g)</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${lt(h)}</div>
                <div class="chart-stat-lbl">Minimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${lt(g)}</div>
                <div class="chart-stat-lbl">Massimo</div>
            </div>
            <div class="chart-stat">
                <div class="chart-stat-val">${lt(f)}</div>
                <div class="chart-stat-lbl">Totale</div>
            </div>
        </div>
    `;const O=e.querySelector(".chart-wrap"),z=e.querySelector(".chart-tooltip"),q=e.querySelector(".chart-svg"),V=L=>{const W=s[L];if(!W||W.value===null)return;const G=q.getBoundingClientRect(),j=F(L)/v*G.width,K=w(W.value)/b*G.height,se=G.width*.16,te=G.height*.15,re=Math.max(se,Math.min(G.width-se,j)),ye=Math.max(te,K);z.innerHTML=`<strong>${Rn(W.dateStr)}</strong> · ${lt(W.value)} ${rt(t.unit)}`,z.style.left=`${(re/Math.max(1,G.width)*100).toFixed(2)}%`,z.style.top=`${(ye/Math.max(1,G.height)*100).toFixed(2)}%`,z.classList.remove("hidden")};O.querySelectorAll(".chart-hit").forEach(L=>{const W=Number(L.dataset.idx);L.addEventListener("mouseenter",()=>V(W)),L.addEventListener("pointerdown",G=>{G.stopPropagation(),V(W)})}),O.addEventListener("mouseleave",()=>z.classList.add("hidden"))}function Ki(e,t){return t?e.type==="semaphore"?t.value_color||null:Re(e,t)&&Me(e,t.value_num)||null:null}function Zi(e){if(!e)return;const t=u.selectedDate;e.querySelectorAll("[data-open-day]").forEach(a=>{a.classList.toggle("is-selected",a.dataset.openDay===t)})}function Qi(e){var t;!e||e>fe()||(Pe({playAudio:!1}),(t=d.splitflap)==null||t.blur(),u.selectedDate=e,R("day"),Ne("today"))}function Ji(e,t,a){const i=fe(),o=u.selectedDate,s=u.notesMap;return e?a.map(r=>{var l,c;return{iso:r.iso,day:r.day,month:u.historyMonth,wk:en[r.weekday],isOdd:r.day%2===1,isToday:r.isToday,isFuture:r.isFuture,isSelected:r.iso===o,hasNote:!!((c=(l=s.get(r.iso))==null?void 0:l.note)!=null&&c.trim())}}):t.map(r=>{var c,f;const l=Tt(r);return{iso:r,day:l.getDate(),month:l.getMonth(),wk:en[l.getDay()],isOdd:l.getDate()%2===1,isToday:r===i,isFuture:r>i,isSelected:r===o,hasNote:!!((f=(c=s.get(r))==null?void 0:c.note)!=null&&f.trim())}})}function eo(e,t){return u.categories.filter(a=>a.archived?e.some(i=>!i.isFuture&&Re(a,t.get(`${i.iso}::${a.id}`))):!0)}function to({isMonth:e,dayItems:t,entriesMap:a}){const i=eo(t,a);if(i.length===0)return`<div class="empty-state">Aggiungi un'abitudine dalle Impostazioni per iniziare lo storico.</div>`;const o=e?`style="--m-days:${t.length}"`:"";return`
        <div class="hist-matrix ${e?"is-month":"is-7d"}" ${o} role="region" aria-label="${e?"Storico mensile":"Ultimi 7 giorni"}">
            <div class="hist-names-col">
                <div class="hist-corner-spacer" aria-hidden="true"></div>
                ${i.map(s=>`
                    <div class="hist-habit-name ${s.archived?"is-archived":""}" title="${H(s.name)}${s.archived?" (archiviata)":""}">
                        <span class="hist-habit-text">${H(s.name)}</span>
                    </div>
                `).join("")}
            </div>

            <div class="hist-days-area">
                <div class="hist-days-head">
                    ${t.map(s=>`
                            <button type="button"
                                    class="${["hist-day-btn",s.isToday?"is-today":"",s.isFuture?"is-future":"",s.isSelected?"is-selected":"",s.hasNote?"has-note":"",e?s.isOdd?"is-odd":"is-even":""].filter(Boolean).join(" ")}"
                                    data-open-day="${s.iso}"
                                    ${s.isFuture?"disabled":""}
                                    title="Apri ${s.day} ${tn[s.month]} nell'Habitat"
                                    aria-label="Apri ${s.day} ${tn[s.month]} nell'Habitat">
                                ${e?"":`<span class="hist-day-wk">${s.wk}</span>`}
                                <span class="hist-day-num">${s.day}</span>
                            </button>
                        `).join("")}
                </div>

                ${i.map(s=>`
                    <div class="hist-dot-row" aria-label="${H(s.name)}">
                        ${t.map(r=>{const l=r.isFuture?null:a.get(`${r.iso}::${s.id}`),c=r.isFuture?null:Ki(s,l);return`
                                <span class="hist-dot-slot">
                                    <span class="hist-dot ${r.isFuture?"is-future":c||"empty"}" aria-hidden="true"></span>
                                </span>
                            `}).join("")}
                    </div>
                `).join("")}
            </div>
        </div>
    `}function no(e){const t=u.entriesMap,a=u.historyView==="month",i=fe(),o=Ya(i,7),s=a?Za(u.historyYear,u.historyMonth):[],r=a&&Qa(u.historyYear,u.historyMonth),l=Ji(a,o,s),c=a?s.filter(h=>!h.isFuture).map(h=>h.iso):o,f=u.categories.filter(h=>h.type!=="numeric"?!1:h.archived?c.some(g=>Re(h,t.get(`${g}::${h.id}`))):!0),p=f.find(h=>h.id===u.chartCategoryId)||f[0]||null;if(p&&(u.chartCategoryId=p.id),e.innerHTML=`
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
                        <span class="hist-month-title">${aa[u.historyMonth]} ${u.historyYear}</span>
                        ${r?"":'<button type="button" class="hist-month-today" id="hist-today-month">Oggi</button>'}
                    </div>
                    <button type="button" class="hist-month-arrow" id="hist-next-month" aria-label="Mese successivo" ${r?"disabled":""}>›</button>
                </div>
            `:""}

            ${to({isMonth:a,dayItems:l,entriesMap:t})}
        </section>

        ${f.length>0?`
            <!-- SEZIONE 2: ANDAMENTO CATEGORIE A TEMPO (INTEGRATO SULLA PARETE) -->
            <section class="chart-section" aria-label="Andamento categorie a tempo">
                <span class="hist-section-kicker">Andamento tempo</span>
                <div class="chart-controls">
                    <select id="chart-cat-select" class="select chart-select">
                        ${f.map(h=>`<option value="${H(h.id)}" ${h.id===(p==null?void 0:p.id)?"selected":""}>${H(h.name)}${h.unit?` (${H(h.unit)})`:""}${h.archived?" · archiviata":""}</option>`).join("")}
                    </select>
                    <div class="segmented">
                        <button class="seg-btn ${u.chartType==="line"?"active":""}" data-chart-type="line">Linea</button>
                        <button class="seg-btn ${u.chartType==="bar"?"active":""}" data-chart-type="bar">Barre</button>
                    </div>
                </div>
                <div id="quant-chart-mount"></div>
            </section>
        `:""}
    `,f.length>0){const h=document.getElementById("quant-chart-mount");ji(h,{category:p,dateSeries:c.length>0?c:o,entriesMap:t,chartType:u.chartType})}ao(a)}function ao(e){var a,i,o,s;document.querySelectorAll("#pane-history [data-hist-view]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.histView;l!==u.historyView&&(u.historyView=l,R("toggle-on"),ue())})}),(a=document.getElementById("hist-prev-month"))==null||a.addEventListener("click",()=>{Ut(-1)&&(R("tick"),ue())}),(i=document.getElementById("hist-next-month"))==null||i.addEventListener("click",()=>{Ut(1)&&(R("tick"),ue())}),(o=document.getElementById("hist-today-month"))==null||o.addEventListener("click",()=>{const r=new Date;u.historyYear=r.getFullYear(),u.historyMonth=r.getMonth(),R("day"),ue()});const t=e?document.getElementById("hist-section"):null;if(t){let r=0,l=0;t.addEventListener("touchstart",c=>{c.touches.length===1&&(r=c.touches[0].clientX,l=c.touches[0].clientY)},{passive:!0}),t.addEventListener("touchend",c=>{if(c.changedTouches.length!==1)return;const f=c.changedTouches[0].clientX-r,p=c.changedTouches[0].clientY-l;if(Math.abs(f)>=48&&Math.abs(f)>Math.abs(p)*1.45){const h=f>0?-1:1;Ut(h)&&(R("tick"),ue())}},{passive:!0})}document.querySelectorAll("#pane-history [data-open-day]").forEach(r=>{r.addEventListener("click",()=>{r.disabled||Qi(r.dataset.openDay)})}),(s=document.getElementById("chart-cat-select"))==null||s.addEventListener("change",r=>{u.chartCategoryId=r.target.value,R("tick"),ue()}),document.querySelectorAll("#pane-history [data-chart-type]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.chartType;l!==u.chartType&&(u.chartType=l,R("toggle-on"),ue())})})}const Bn=new TextEncoder,io=(()=>{const e=new Uint32Array(256);for(let t=0;t<256;t++){let a=t;for(let i=0;i<8;i++)a=a&1?3988292384^a>>>1:a>>>1;e[t]=a>>>0}return e})();function oo(e){let t=4294967295;for(let a=0;a<e.length;a++)t=io[(t^e[a])&255]^t>>>8;return(t^4294967295)>>>0}function Ea(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Fn(e){let t=e+1,a="";for(;t>0;){const i=(t-1)%26;a=String.fromCharCode(65+i)+a,t=Math.floor((t-1)/26)}return a}function so(e){const t=[],a=[];let i=0;const o=0,s=23585;for(const v of e){const b=Bn.encode(v.name),y=typeof v.content=="string"?Bn.encode(v.content):v.content,T=oo(y),k=y.length,I=new Uint8Array(30+b.length),A=new DataView(I.buffer);A.setUint32(0,67324752,!0),A.setUint16(4,20,!0),A.setUint16(6,2048,!0),A.setUint16(8,0,!0),A.setUint16(10,o,!0),A.setUint16(12,s,!0),A.setUint32(14,T,!0),A.setUint32(18,k,!0),A.setUint32(22,k,!0),A.setUint16(26,b.length,!0),A.setUint16(28,0,!0),I.set(b,30),t.push(I,y);const D=new Uint8Array(46+b.length),B=new DataView(D.buffer);B.setUint32(0,33639248,!0),B.setUint16(4,20,!0),B.setUint16(6,20,!0),B.setUint16(8,2048,!0),B.setUint16(10,0,!0),B.setUint16(12,o,!0),B.setUint16(14,s,!0),B.setUint32(16,T,!0),B.setUint32(20,k,!0),B.setUint32(24,k,!0),B.setUint16(28,b.length,!0),B.setUint16(30,0,!0),B.setUint16(32,0,!0),B.setUint16(34,0,!0),B.setUint16(36,0,!0),B.setUint32(38,0,!0),B.setUint32(42,i,!0),D.set(b,46),a.push(D),i+=I.length+y.length}const r=i;let l=0;for(const v of a)l+=v.length;const c=new Uint8Array(22),f=new DataView(c.buffer);f.setUint32(0,101010256,!0),f.setUint16(4,0,!0),f.setUint16(6,0,!0),f.setUint16(8,e.length,!0),f.setUint16(10,e.length,!0),f.setUint32(12,l,!0),f.setUint32(16,r,!0),f.setUint16(20,0,!0);const p=r+l+c.length,h=new Uint8Array(p);let g=0;for(const v of t)h.set(v,g),g+=v.length;for(const v of a)h.set(v,g),g+=v.length;return h.set(c,g),h}function ro(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`}function lo({headers:e,rows:t}){const a=Math.max(1,e.length),i=t.length+1,s=`A1:${Fn(a-1)}${i}`,l=e.map((h,g)=>{let v=String(h??"").length;for(let b=0;b<t.length;b++){const y=t[b][g],k=String(y&&typeof y=="object"?y.v??"":y??"").split(`
`)[0].length;k>v&&(v=k)}return Math.max(10,Math.min(44,v+4))}).map((h,g)=>`<col min="${g+1}" max="${g+1}" width="${h}" customWidth="1"/>`).join(""),c=(h,g,v)=>{const b=`${Fn(h)}${g}`;if(v==null||v==="")return"";const y=typeof v=="object",T=y?v.v:v;if(T==null||T==="")return"";const k=y&&Number.isInteger(v.s)?v.s:0;if(typeof T=="number"&&Number.isFinite(T)){const D=y&&Number.isInteger(v.s)?v.s:3;return`<c r="${b}" s="${D}"><v>${T}</v></c>`}const I=Ea(String(T)),A=/^\s|\s$|\n/.test(String(T))?' xml:space="preserve"':"";return`<c r="${b}" t="inlineStr" s="${k}"><is><t${A}>${I}</t></is></c>`},f=e.map((h,g)=>c(g,1,{v:String(h??""),s:1})).join(""),p=t.map((h,g)=>{const v=g+2,b=h.map((y,T)=>c(T,v,y)).join("");return`<row r="${v}">${b}</row>`}).join("");return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
    ${p}
  </sheetData>
  <autoFilter ref="${s}"/>
</worksheet>`}function co({sheetName:e="Oneto",headers:t=[],rows:a=[]}={}){const i=Ea(String(e||"Oneto").replace(/[:\\/?*[\]]/g,"").slice(0,31)||"Oneto"),o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</workbook>`;return so([{name:"[Content_Types].xml",content:o},{name:"_rels/.rels",content:s},{name:"xl/workbook.xml",content:r},{name:"xl/_rels/workbook.xml.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`},{name:"xl/styles.xml",content:ro()},{name:"xl/worksheets/sheet1.xml",content:lo({headers:t,rows:a})}])}function uo(e){const t=co(e);return new Blob([t],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}const xe={onReloadUserState:null,onSignedOut:null};let ht=null;function fo(e){Object.assign(xe,e)}const ho={green:{v:"Verde",s:4},yellow:{v:"Giallo",s:5},red:{v:"Rosso",s:6}};function po(){const e=u.entriesMap,t=u.notesMap,a=[...new Set([...u.entries.map(l=>l.entry_date),...u.notes.map(l=>l.entry_date)])].sort().reverse(),i=u.categories.filter(l=>!l.archived||a.some(c=>Re(l,e.get(`${c}::${l.id}`)))),o=["Data","Giorno",...i.map(l=>{const c=l.type==="numeric"&&l.unit?`${l.name} (${l.unit})`:l.name;return l.archived?`${c} [arch.]`:c}),"Nota"],s=a.map(l=>{var g;const c=Tt(l),f=na[c.getDay()]||"",p=i.map(v=>{const b=e.get(`${l}::${v.id}`);if(!b)return null;if(v.type==="semaphore")return ho[b.value_color]||null;const y=b.value_num!==null&&b.value_num!==void 0?Number(b.value_num):NaN;return Number.isFinite(y)&&y>0?{v:y,s:3}:null}),h=(((g=t.get(l))==null?void 0:g.note)||"").trim();return[{v:l,s:2},{v:f,s:2},...p,h?{v:h,s:0}:null]}),r=uo({sheetName:"Oneto",headers:o,rows:s});ii(r,`oneto-${u.profile.slug}-${fe()}.xlsx`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),R("confirm"),Ie("Tabella Excel esportata.")}function _n(e){const t=e.type==="numeric"?tt(e):null;return`${e.type==="semaphore"?"Semaforo":`A tempo (${H(e.unit||"min")} · G ${t.yellowMin} · V ${t.greenMin})`} · ${e.frequency==="daily"?"Quotidiana":"Flessibile"}`}function mo(e){ht&&(ht(),ht=null);const t=u.settings,a=ie(),i=sa(),o=!!u.showArchivedSettings&&i.length>0,s=h=>`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${h}</svg>`,r='<svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden="true"><circle cx="3.2" cy="3" r="1.25"/><circle cx="8.8" cy="3" r="1.25"/><circle cx="3.2" cy="8" r="1.25"/><circle cx="8.8" cy="8" r="1.25"/><circle cx="3.2" cy="13" r="1.25"/><circle cx="8.8" cy="13" r="1.25"/></svg>',l=s('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'),c=s('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>'),f=s('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>'),p=s('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>');e.innerHTML=`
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
                    ${a.map((h,g)=>`
                        <div class="cat-manage-item" data-cat-id="${H(h.id)}" data-idx="${g}" role="listitem">
                            ${a.length>1?`
                                <button type="button" class="cat-drag-handle"
                                        data-drag-handle="1"
                                        aria-label="Trascina ${H(h.name)} per riordinare"
                                        title="Trascina per riordinare">${r}</button>
                            `:""}
                            <div class="cat-manage-info">
                                <div class="cat-manage-title">${H(h.name)}</div>
                                <div class="cat-manage-sub">${_n(h)}</div>
                            </div>
                            <div class="cat-manage-actions">
                                <button type="button" class="mini-icon-btn" data-edit-cat-id="${H(h.id)}" title="Modifica" aria-label="Modifica ${H(h.name)}">${f}</button>
                                <button type="button" class="mini-icon-btn" data-archive-cat-id="${H(h.id)}" title="Archivia" aria-label="Archivia ${H(h.name)}">${l}</button>
                                <button type="button" class="mini-icon-btn danger" data-del-cat-id="${H(h.id)}" title="Elimina" aria-label="Elimina ${H(h.name)}">${p}</button>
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
                            ${i.map(h=>`
                                <div class="cat-manage-item is-archived" role="listitem">
                                    <div class="cat-manage-info">
                                        <div class="cat-manage-title">${H(h.name)}</div>
                                        <div class="cat-manage-sub">${_n(h)}</div>
                                    </div>
                                    <div class="cat-manage-actions">
                                        <button type="button" class="restore-cat-btn" data-restore-cat-id="${H(h.id)}" aria-label="Ripristina ${H(h.name)}">
                                            ${c}
                                            <span>Ripristina</span>
                                        </button>
                                        <button type="button" class="mini-icon-btn danger" data-del-cat-id="${H(h.id)}" title="Elimina definitivamente" aria-label="Elimina ${H(h.name)}">${p}</button>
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
                <button id="set-tech-marks-switch" class="switch ${mt()?"on":""}" role="switch" aria-checked="${mt()}"></button>
            </div>
        </section>

        <!-- SEZIONE 3: PROFILO & DATI -->
        <section class="settings-section" aria-label="Profilo e dati">
            <h3 class="settings-kicker">Profilo & Dati</h3>

            <div class="settings-account-row">
                <div class="settings-account-info">
                    <span class="profile-dot" style="background:${H(u.profile.avatar_color||"#BD7052")}">
                        ${H(u.profile.display_name.charAt(0).toUpperCase())}
                    </span>
                    <div>
                        <div class="settings-account-name">${H(u.profile.display_name)}</div>
                        <div class="settings-account-ver">v${ke.APP_VERSION} · schema ${ke.SCHEMA_VERSION}</div>
                    </div>
                </div>
                <button id="settings-logout-btn" class="btn btn-danger btn-sm">Cambia profilo</button>
            </div>

            <div class="actions-grid settings-data-actions">
                <button id="export-excel-btn" class="btn btn-recessed btn-sm">Esporta Excel (.xlsx)</button>
            </div>
        </section>
    `,yo()}async function Pn(e){var r;const a=((r=ie()[u.activeCategoryIndex])==null?void 0:r.id)||null,i=sa(),o=[...e,...i].map((l,c)=>({...l,sort_order:c+1})),s=u.categories;if(u.categories=o,a){const l=e.findIndex(c=>c.id===a);l>=0&&(u.activeCategoryIndex=l)}ue();try{await jn(u.user.id,u.categories)}catch{u.categories=s,ue(),R("warning"),Ie("Impossibile salvare il nuovo ordine.")}}async function On(e,t){var p;const a=u.categories.find(h=>h.id===e);if(!a||!!a.archived===t)return;const i=u.categories,s=((p=ie()[u.activeCategoryIndex])==null?void 0:p.id)||null,r={...a,archived:t},l=u.categories.filter(h=>h.id!==e&&!h.archived),c=u.categories.filter(h=>h.id!==e&&!!h.archived);t?c.unshift(r):l.push(r);const f=[...l,...c].map((h,g)=>({...h,sort_order:g+1}));if(u.categories=f,s&&s!==e){const h=l.findIndex(g=>g.id===s);u.activeCategoryIndex=h>=0?h:Math.max(0,Math.min(u.activeCategoryIndex,l.length-1))}else u.activeCategoryIndex=Math.max(0,Math.min(u.activeCategoryIndex,l.length-1));c.length===0&&(u.showArchivedSettings=!1),R(t?"toggle-off":"confirm"),ue();try{const h=f.find(g=>g.id===e)||r;await Vn(u.user.id,h),await jn(u.user.id,f),Ie(t?`"${a.name}" archiviata. Lo storico resta intatto.`:`"${a.name}" ripristinata nell'Habitat.`)}catch{u.categories=i,ue(),R("warning"),Ie("Errore di sincronizzazione con Supabase.")}}function go(e){if(!e)return;const t=Array.from(e.querySelectorAll(".cat-manage-item"));if(t.length<=1)return;t.forEach((o,s)=>{const r=o.querySelector("[data-drag-handle]");r==null||r.addEventListener("keydown",async l=>{if(l.key!=="ArrowUp"&&l.key!=="ArrowDown")return;l.preventDefault();const c=l.key==="ArrowUp"?-1:1,f=s+c,p=ie();if(f<0||f>=p.length)return;const h=[...p];[h[s],h[f]]=[h[f],h[s]],R("drag-step"),await Pn(h)})});let a=null;const i=o=>{var F,w,S;if(o.pointerType==="mouse"&&o.button!==0)return;const s=(w=(F=o.target).closest)==null?void 0:w.call(F,"[data-drag-handle]");if(!s)return;const r=s.closest(".cat-manage-item");if(!r)return;const l=Array.from(e.querySelectorAll(".cat-manage-item")),c=l.indexOf(r);if(c<0||l.length<=1)return;o.preventDefault();try{(S=s.setPointerCapture)==null||S.call(s,o.pointerId)}catch{}const f=l.map(E=>E.getBoundingClientRect()),p=f[c].height||54,h=f.map(E=>E.top+E.height/2),g=o.clientY,v=f[0].top-f[c].top-8,b=f[f.length-1].bottom-f[c].bottom+8;e.classList.add("is-reordering"),r.classList.add("is-dragging"),R("drag-grab");let y=c,T=0,k=null;const I=()=>{if(k=null,!a)return;const E=Math.max(v,Math.min(b,T));r.style.transform=`translate3d(0, ${E.toFixed(1)}px, 0) scale(1.015)`;const P=h[c]+E;let N=c;if(E<0)for(let $=c-1;$>=0;$--)P<h[$]&&(N=$);else if(E>0)for(let $=c+1;$<h.length;$++)P>h[$]&&(N=$);if(N!==y){y=N,R("drag-step");for(let $=0;$<l.length;$++){if($===c)continue;let X=0;c<y&&$>c&&$<=y?X=-p:c>y&&$>=y&&$<c&&(X=p),l[$].style.transform=X?`translate3d(0, ${X.toFixed(1)}px, 0)`:""}}},A=E=>{!a||E.pointerId!==a.pointerId||(E.preventDefault(),T=E.clientY-g,k||(k=requestAnimationFrame(I)))},D=async(E=!1)=>{var N;if(!a)return;const P=y;k&&(cancelAnimationFrame(k),k=null),window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",B),window.removeEventListener("pointercancel",C);try{(N=s.releasePointerCapture)==null||N.call(s,a.pointerId)}catch{}a=null,ht=null,e.classList.remove("is-reordering"),r.classList.remove("is-dragging");for(const $ of l)$.style.transform="";if(!E&&P!==c){const $=ie();if(c<$.length&&P<$.length){const X=[...$],[ee]=X.splice(c,1);X.splice(P,0,ee),R("drag-drop"),await Pn(X)}}},B=E=>{!a||E.pointerId!==a.pointerId||D(!1)},C=E=>{!a||E.pointerId!==a.pointerId||D(!0)};a={pointerId:o.pointerId},ht=()=>D(!0),window.addEventListener("pointermove",A,{passive:!1}),window.addEventListener("pointerup",B),window.addEventListener("pointercancel",C)};e.addEventListener("pointerdown",i)}function yo(){var i,o,s,r;(i=document.getElementById("add-cat-btn"))==null||i.addEventListener("click",()=>{R("action"),Nn(null)}),go(document.getElementById("active-cats-list")),document.querySelectorAll("#pane-settings [data-edit-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=u.categories.find(f=>f.id===l.dataset.editCatId);c&&(R("action"),Nn(c))})}),document.querySelectorAll("#pane-settings [data-archive-cat-id]").forEach(l=>{l.addEventListener("click",()=>{On(l.dataset.archiveCatId,!0)})}),document.querySelectorAll("#pane-settings [data-restore-cat-id]").forEach(l=>{l.addEventListener("click",()=>{On(l.dataset.restoreCatId,!1)})}),(o=document.getElementById("toggle-archived-btn"))==null||o.addEventListener("click",()=>{u.showArchivedSettings=!u.showArchivedSettings,R(u.showArchivedSettings?"toggle-on":"toggle-off"),ue()}),document.querySelectorAll("#pane-settings [data-del-cat-id]").forEach(l=>{l.addEventListener("click",()=>{const c=u.categories.find(f=>f.id===l.dataset.delCatId);c&&(R("warning"),vo({title:`Elimina "${c.name}"`,message:"Cancellazione definitiva: verranno rimossi anche tutti i dati storici associati a questa abitudine.",confirmLabel:"Elimina",danger:!0,onConfirm:async()=>{var f;R("clear"),await _a(u.user.id,c.id),await((f=xe.onReloadUserState)==null?void 0:f.call(xe)),ue(),Ie("Abitudine eliminata.")}}))})});const e=document.getElementById("set-theme-switch");e==null||e.addEventListener("click",async()=>{const l=u.settings.theme==="light"?"dark":"light",c=l!=="light";u.settings.theme=l,ra(l),e.classList.toggle("on",c),e.setAttribute("aria-checked",String(c)),R(c?"toggle-on":"toggle-off");try{await Jt(u.user.id,{theme:l})}catch{}});const t=document.getElementById("set-sound-switch");t==null||t.addEventListener("click",async()=>{const l=!u.settings.sound_enabled;u.settings.sound_enabled=l,t.classList.toggle("on",l),t.setAttribute("aria-checked",String(l)),l&&R("toggle-on");try{await Jt(u.user.id,{sound_enabled:l})}catch{}});const a=document.getElementById("set-tech-marks-switch");a==null||a.addEventListener("click",()=>{const l=!mt();ei(l),a.classList.toggle("on",l),a.setAttribute("aria-checked",String(l)),R(l?"toggle-on":"toggle-off")}),(s=document.getElementById("settings-logout-btn"))==null||s.addEventListener("click",async()=>{var l;R("action"),await Xa(),u.authenticated=!1,u.user=null,u.profile=null,u.profiles=await qa(),(l=xe.onSignedOut)==null||l.call(xe)}),(r=document.getElementById("export-excel-btn"))==null||r.addEventListener("click",po)}function Nn(e){const t=le.modalBox;if(!t)return;const a=!!e,i=e||{id:`cat_${Date.now()}`,name:"",icon:"●",type:"semaphore",frequency:"daily",unit:"min",quick_chips:[15,30],target:30,color:"#BD7052",sort_order:ie().length+1,archived:!1},{yellowMin:o,greenMin:s}=tt(i);t.innerHTML=`
        <div class="modal-header">
            <h3>${a?"Modifica abitudine":"Nuova abitudine"}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>

        <form id="cat-form">
            <div class="field">
                <label for="cat-name">Nome (max ${Ht} caratteri)</label>
                <input id="cat-name" class="input" required maxlength="${Ht}" value="${H(i.name)}" placeholder="Es. Lettura">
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
                        <input id="cat-unit" class="input" value="${H(i.unit||"min")}" placeholder="min, ore, pag">
                    </div>
                    <div class="field">
                        <label for="cat-color">Colore grafico</label>
                        <input id="cat-color" class="input" type="color" style="height:42px;padding:4px" value="${H(i.color||"#BD7052")}">
                    </div>
                </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:16px">
                <button type="button" id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Salva</button>
            </div>
        </form>
    `,fn();const r=document.getElementById("cat-type"),l=document.getElementById("quant-extra-fields"),c=document.getElementById("cat-target-yellow"),f=document.getElementById("cat-target-green"),p=document.getElementById("cat-unit"),h=document.getElementById("cat-target-preview"),g=()=>{if(!h)return;const v=Math.max(1,Number(c==null?void 0:c.value)||15),b=Math.max(v+1,Number(f==null?void 0:f.value)||v*2),y=H(((p==null?void 0:p.value)||"min").trim()||"min");h.innerHTML=`
            <span class="target-band"><i class="target-dot red"></i>&lt; ${v} ${y}</span>
            <span class="target-band"><i class="target-dot yellow"></i>${v}–${b-1} ${y}</span>
            <span class="target-band"><i class="target-dot green"></i>≥ ${b} ${y}</span>
        `};g(),r.addEventListener("change",()=>{l.classList.toggle("hidden",r.value!=="numeric"),R("tick")}),c==null||c.addEventListener("input",g),f==null||f.addEventListener("input",g),p==null||p.addEventListener("input",g),document.getElementById("modal-close-btn").addEventListener("click",Ae),document.getElementById("modal-cancel-btn").addEventListener("click",Ae),document.getElementById("cat-form").addEventListener("submit",async v=>{var D;v.preventDefault();const b=r.value==="numeric",y=Number(c.value),T=Number(f.value),k=Number.isFinite(y)&&y>=1?y:15,I=Number.isFinite(T)&&T>k?T:k+Ge,A={id:i.id,name:document.getElementById("cat-name").value.trim().slice(0,Ht),icon:i.icon||"●",type:r.value,frequency:document.getElementById("cat-freq").value,unit:b?p.value.trim()||"min":"",step:b?Ge:1,target:b?I:null,color:document.getElementById("cat-color").value||"#BD7052",quick_chips:b?[k,I]:[],sort_order:i.sort_order,archived:!!i.archived};Ae(),R("confirm"),await Vn(u.user.id,A),await((D=xe.onReloadUserState)==null?void 0:D.call(xe)),ue(),Ie(a?"Abitudine aggiornata.":"Abitudine aggiunta.")})}function vo({title:e,message:t,confirmLabel:a="Conferma",danger:i=!1,onConfirm:o}){const s=le.modalBox;s&&(s.innerHTML=`
        <div class="modal-header">
            <h3>${H(e)}</h3>
            <button id="modal-close-btn" class="mini-icon-btn" aria-label="Chiudi">✕</button>
        </div>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.88rem">${H(t)}</p>
        <div style="display:flex;gap:8px">
            <button id="modal-cancel-btn" class="btn btn-secondary" style="flex:1">Annulla</button>
            <button id="modal-confirm-btn" class="btn ${i?"btn-danger":"btn-primary"}" style="flex:1">${H(a)}</button>
        </div>
    `,fn(),document.getElementById("modal-close-btn").addEventListener("click",Ae),document.getElementById("modal-cancel-btn").addEventListener("click",Ae),document.getElementById("modal-confirm-btn").addEventListener("click",async()=>{Ae(),await o()}))}Ii({mountHabitat:Wi,updateHabitat:ce,teardownHabitat:qi,flushHabitatNote:Pe,renderHistory:no,syncHistorySelectedDay:Zi,renderSettings:mo});fo({onReloadUserState:yn,onSignedOut:()=>_t()});ai();function qn(e,t=12e3,a="Timeout connessione a Supabase."){let i=null;return Promise.race([e.finally(()=>clearTimeout(i)),new Promise((o,s)=>{i=setTimeout(()=>s(new Error(a)),t)})])}async function Ia(){var e;if(typeof window<"u"&&(window.__onetoBooted=!0),ni(),!Wn()){bo();return}try{const t=await qn(Na(),12e3,"Supabase non risponde. Controlla la connessione e riprova.");t.authenticated?(u.authenticated=!0,u.user=t.user,u.profile=t.profile,await qn(yn(),12e3,"Caricamento dati troppo lento. Riprova."),pa()):(u.authenticated=!1,u.profiles=t.profiles,_t())}catch(t){console.error(t),document.body.classList.remove("mode-habitat");const a=le.rootEl;if(!a)return;a.classList.remove("has-shell"),a.innerHTML=`
            <div class="login-screen">
                <div class="login-hero">
                    ${Pt(92)}
                    <h1>Connessione interrotta</h1>
                    <p>${H(t.message||"Impossibile raggiungere Supabase.")}</p>
                </div>
                <button class="btn btn-primary btn-block" id="retry-boot-btn">Riprova</button>
            </div>
        `,(e=document.getElementById("retry-boot-btn"))==null||e.addEventListener("click",Ia)}}async function yn(){const e=await Yn(u.user.id);u.settings=e.settings,u.categories=e.categories,u.entries=e.entries,u.notes=e.notes,Ja(),ra(u.settings.theme);const t=ie();u.activeCategoryIndex>=t.length&&(u.activeCategoryIndex=Math.max(0,t.length-1));const a=t.find(i=>i.type==="numeric")||u.categories.find(i=>i.type==="numeric");(!u.chartCategoryId||!u.categories.some(i=>i.id===u.chartCategoryId))&&(u.chartCategoryId=a?a.id:null)}function bo(){document.body.classList.remove("mode-habitat");const e=le.rootEl;e&&(e.classList.remove("has-shell"),e.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Pt(100)}
                <h1>Oneto</h1>
                <p>Oneto è pronto, manca solo il collegamento al tuo progetto Supabase.</p>
            </div>
            <div class="config-warning">
                <strong>Passaggio richiesto:</strong> apri <code>js/config.js</code> e inserisci la tua <code>SUPABASE_URL</code> e <code>SUPABASE_ANON_KEY</code>, poi ricarica la pagina.
            </div>
        </div>
    `)}function _t(e=""){ha(),document.body.classList.remove("mode-habitat");const t=le.rootEl;if(!t)return;t.classList.remove("has-shell");const a=u.profiles.find(o=>o.slug===u.selectedLoginSlug)||null;t.innerHTML=`
        <div class="login-screen">
            <div class="login-hero">
                ${Pt(96)}
                <h1>Oneto</h1>
                <p>Habitat industriale. Scegli il tuo profilo per entrare.</p>
            </div>

            <div class="profiles-grid">
                ${u.profiles.map(o=>`
                    <button class="profile-card ${o.slug===u.selectedLoginSlug?"selected":""}"
                            data-slug="${H(o.slug)}">
                        <div class="profile-avatar-lg" style="background:${H(o.avatar_color)}">
                            ${H(o.display_name.charAt(0).toUpperCase())}
                        </div>
                        <div class="profile-card-name">${H(o.display_name)}</div>
                        <span class="status-badge ${o.activated?"":"new"}">
                            ${o.activated?"Accedi":"Primo accesso"}
                        </span>
                    </button>
                `).join("")}
            </div>

            ${a?wo(a,e):""}
        </div>
    `,t.querySelectorAll(".profile-card").forEach(o=>{o.addEventListener("click",()=>{u.selectedLoginSlug=o.dataset.slug,_t(),setTimeout(()=>{var s;return(s=document.getElementById("auth-password"))==null?void 0:s.focus()},50)})});const i=document.getElementById("auth-form");i&&a&&i.addEventListener("submit",async o=>{var c;o.preventDefault();const s=document.getElementById("auth-submit-btn"),r=document.getElementById("auth-password").value,l=((c=document.getElementById("auth-confirm"))==null?void 0:c.value)||"";s.disabled=!0,s.textContent="Accesso in corso…";try{const f=a.activated?await za(a.slug,r):await Wa(a.slug,r,l);u.authenticated=!0,u.user=f.user,u.profile=f.profile,u.selectedLoginSlug=null,await yn(),pa(),Ie(`Bentornato, ${u.profile.display_name}`)}catch(f){_t(f.message)}})}function wo(e,t){const a=!e.activated;return`
        <form id="auth-form" class="auth-panel">
            <h2>${a?`Ciao ${H(e.display_name)}`:`Bentornato, ${H(e.display_name)}`}</h2>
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

            ${t?`<div class="error-text">${H(t)}</div>`:""}

            <button id="auth-submit-btn" type="submit" class="btn btn-primary btn-block">
                ${a?"Attiva profilo ed entra":"Entra"}
            </button>
        </form>
    `}Ia();
