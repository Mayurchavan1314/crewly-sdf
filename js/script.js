const $=(s,e=document)=>e.querySelector(s);
const uid=()=>Math.random().toString(36).slice(2,8);
const pad=n=>String(n).padStart(2,'0');
const fmt=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>fmt(new Date());
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return fmt(d)};
const fwd=n=>ago(-n);
const nowT=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const SEED_V=2;
const NEW_EMPS=['E4','E5','E6','E7','E8','E9','E10','E11','E12','E13','E14','E15'];
const NEW_DEPTS=['D4','D5','D6','D7'];
function seed(){
  const A=(emp,date,i,o,note='')=>({id:uid(),emp,date,in:i,out:o,note});
  const sal=b=>({basic:b,hra:Math.round(b*.4),allow:Math.round(b*.1),bonus:0});
  return{ver:SEED_V,
    users:[{u:'admin',p:'admin123',role:'Admin',emp:'E1'},{u:'hr',p:'hr123',role:'HR Manager',emp:'E2'},{u:'asha',p:'emp123',role:'Employee',emp:'E3'}],
    depts:[{id:'D1',name:'Engineering',sup:'E1'},{id:'D2',name:'Human Resources',sup:'E2'},{id:'D3',name:'Finance',sup:'E4'},
           {id:'D4',name:'Sales',sup:'E7'},{id:'D5',name:'Marketing',sup:'E8'},{id:'D6',name:'Design',sup:'E6'},{id:'D7',name:'Operations',sup:'E11'}],
    emps:[{id:'E1',name:'Ravi Kumar',email:'ravi@company.com',role:'Engineering Lead',dept:'D1',join:'2022-03-14'},
      {id:'E2',name:'Meera Nair',email:'meera@company.com',role:'HR Manager',dept:'D2',join:'2021-07-01'},
      {id:'E3',name:'Asha Rao',email:'asha@company.com',role:'Software Engineer',dept:'D1',join:'2023-01-09'},
      {id:'E4',name:'Priya Sharma',email:'priya@company.com',role:'Finance Manager',dept:'D3',join:'2021-11-22'},
      {id:'E5',name:'Arjun Mehta',email:'arjun@company.com',role:'Senior Backend Developer',dept:'D1',join:'2022-08-01'},
      {id:'E6',name:'Sneha Iyer',email:'sneha@company.com',role:'Product Designer',dept:'D6',join:'2023-04-17'},
      {id:'E7',name:'Vikram Singh',email:'vikram@company.com',role:'Sales Lead',dept:'D4',join:'2022-01-10'},
      {id:'E8',name:'Ananya Reddy',email:'ananya@company.com',role:'Marketing Lead',dept:'D5',join:'2022-06-06'},
      {id:'E9',name:'Rohan Das',email:'rohan@company.com',role:'Frontend Developer',dept:'D1',join:'2023-09-04'},
      {id:'E10',name:'Kavya Menon',email:'kavya@company.com',role:'HR Executive',dept:'D2',join:'2023-02-13'},
      {id:'E11',name:'Imran Khan',email:'imran@company.com',role:'Operations Lead',dept:'D7',join:'2021-09-20'},
      {id:'E12',name:'Tanvi Joshi',email:'tanvi@company.com',role:'QA Engineer',dept:'D1',join:'2024-01-08'},
      {id:'E13',name:'Karthik Subramanian',email:'karthik@company.com',role:'Accountant',dept:'D3',join:'2023-07-24'},
      {id:'E14',name:'Neha Kapoor',email:'neha@company.com',role:'Content Strategist',dept:'D5',join:'2024-03-11'},
      {id:'E15',name:'Aditya Verma',email:'aditya@company.com',role:'Account Manager',dept:'D4',join:'2023-11-06'}],
    att:[A('E1',today(),'09:02',''),A('E2',today(),'09:10',''),A('E3',today(),'09:05',''),A('E5',today(),'09:15',''),A('E6',today(),'09:40',''),
      A('E8',today(),'08:58',''),A('E9',today(),'09:22',''),A('E11',today(),'08:45',''),A('E12',today(),'09:31',''),
      A('E1',ago(1),'09:00','18:05'),A('E2',ago(1),'09:12','17:50'),A('E3',ago(1),'09:20','13:00'),A('E3',ago(1),'14:00','18:10'),
      A('E4',ago(1),'09:05','17:45'),A('E5',ago(1),'09:30','18:30'),A('E7',ago(1),'10:02','19:00'),A('E9',ago(1),'09:18','18:02'),
      A('E1',ago(2),'08:55','18:00'),A('E3',ago(2),'09:10','18:00'),A('E4',ago(2),'09:00','17:30'),A('E6',ago(2),'09:45','18:15'),
      A('E8',ago(2),'09:05','17:55'),A('E10',ago(2),'09:15','17:40'),A('E13',ago(2),'09:25','18:05')],
    reviews:[{id:uid(),emp:'E3',period:'2026 H1',rating:4,comment:'Delivers reliably and communicates well.'},
      {id:uid(),emp:'E5',period:'2026 H1',rating:5,comment:'Owns complex backend work end to end.'},
      {id:uid(),emp:'E6',period:'2026 H1',rating:4,comment:'Beautiful, thoughtful design work.'},
      {id:uid(),emp:'E7',period:'2026 H1',rating:4,comment:'Consistently beats quarterly targets.'}],
    jobs:[{id:uid(),title:'Backend Developer',dept:'D1',cands:[{id:uid(),name:'Kiran P',stage:'Applied'},{id:uid(),name:'Divya S',stage:'Interview'}]},
      {id:uid(),title:'Sales Executive',dept:'D4',cands:[{id:uid(),name:'Manish Gupta',stage:'Screening'}]}],
    docs:[{id:uid(),emp:'E3',type:'Certificate',title:'AWS Cloud Practitioner',file:'aws-cert.pdf',date:today()},
      {id:uid(),emp:'E5',type:'Certificate',title:'Kubernetes Administrator (CKA)',file:'cka.pdf',date:today()}],
    sal:{E1:{basic:90000,hra:36000,allow:9000,bonus:0},E2:{basic:65000,hra:26000,allow:6000,bonus:0},E3:{basic:50000,hra:20000,allow:5000,bonus:0},
      E4:sal(80000),E5:sal(78000),E6:sal(60000),E7:sal(70000),E8:sal(68000),E9:sal(48000),E10:sal(40000),E11:sal(66000),E12:sal(45000),E13:sal(42000),E14:sal(44000),E15:sal(52000)},
    leaves:[{id:uid(),emp:'E3',type:'Casual',from:'2026-11-10',to:'2026-11-11',days:2,reason:'Family function',status:'Approved',by:'hr'},
      {id:uid(),emp:'E6',type:'Sick',from:fwd(2),to:fwd(3),days:2,reason:'Fever and rest',status:'Pending',by:''},
      {id:uid(),emp:'E9',type:'Earned',from:fwd(10),to:fwd(14),days:5,reason:'Trip to Coorg',status:'Pending',by:''},
      {id:uid(),emp:'E11',type:'Casual',from:ago(6),to:ago(6),days:1,reason:'Bank work',status:'Approved',by:'hr'}],
    ann:[{id:uid(),title:'Welcome to Crewly',body:'Payroll, leave and expense modules are now live.',date:today(),by:'admin'},
      {id:uid(),title:'Year-end team lunch',body:'Join us this Friday at 1 PM in the cafeteria. Everyone is invited!',date:ago(1),by:'hr'}],
    exp:[{id:uid(),emp:'E3',cat:'Travel',amt:1800,desc:'Client visit cab',date:today(),status:'Pending',paidIn:''},
      {id:uid(),emp:'E7',cat:'Meals',amt:2400,desc:'Client dinner',date:ago(1),status:'Pending',paidIn:''}],
    pay:[],
    tasks:[{id:uid(),title:'Ship onboarding flow v2',emp:'E3',due:today(),status:'Doing'},
      {id:uid(),title:'Design the new pricing page',emp:'E6',due:fwd(3),status:'Doing'},
      {id:uid(),title:'Close Q4 books',emp:'E4',due:fwd(6),status:'To do'},
      {id:uid(),title:'Launch winter campaign',emp:'E8',due:fwd(4),status:'To do'},
      {id:uid(),title:'Regression test for v2.4',emp:'E12',due:ago(1),status:'Done'}],
    tickets:[{id:uid(),emp:'E3',cat:'IT',title:'Need a second monitor',status:'Open',date:today()},
      {id:uid(),emp:'E9',cat:'IT',title:'VPN keeps disconnecting',status:'In progress',date:ago(1)}],
    assets:[{id:uid(),name:'MacBook Air M3',tag:'LAP-001',emp:'E3',cond:'Good'},{id:uid(),name:'Dell 27" Monitor',tag:'MON-014',emp:'',cond:'New'},
      {id:uid(),name:'MacBook Pro 14"',tag:'LAP-002',emp:'E5',cond:'Good'},{id:uid(),name:'iPad Pro',tag:'TAB-003',emp:'E6',cond:'New'}],
    hols:[{id:uid(),date:'2026-12-25',name:'Christmas'},{id:uid(),date:'2027-01-01',name:"New Year's Day"},{id:uid(),date:'2027-01-14',name:'Pongal / Makar Sankranti'},{id:uid(),date:'2027-01-26',name:'Republic Day'}],
    kudos:[{id:uid(),from:'E2',to:'E3',msg:'Crushed the release, thank you!',date:today()},
      {id:uid(),from:'E1',to:'E5',msg:'Brilliant fix on the payments bug.',date:ago(1)},
      {id:uid(),from:'E8',to:'E6',msg:'The campaign visuals look stunning.',date:ago(2)}]
  };
}

let db,me=null,view='dash',portal='user',loginPortal='user';
function fill(d){
  const had=new Set(Object.keys(d)),oldV=d.ver||1,b=seed();
  for(const k in b)if(!(k in d))d[k]=b[k];
  if(oldV<SEED_V){
    const have=new Set((d.emps||[]).map(e=>e.id)),fresh=b.emps.filter(e=>NEW_EMPS.includes(e.id)&&!have.has(e.id)),ids=new Set(fresh.map(e=>e.id));
    if(had.has('emps'))fresh.forEach(e=>d.emps.push(e));
    if(had.has('depts')){const hd=new Set(d.depts.map(x=>x.id));b.depts.filter(x=>NEW_DEPTS.includes(x.id)&&!hd.has(x.id)).forEach(x=>d.depts.push(x));
      const fin=d.depts.find(x=>x.id==='D3');if(fin&&!fin.sup&&ids.has('E4'))fin.sup='E4'}
    if(had.has('sal'))ids.forEach(id=>{if(!d.sal[id])d.sal[id]=b.sal[id]});
    [['att','emp'],['reviews','emp'],['docs','emp'],['leaves','emp'],['exp','emp'],['tasks','emp'],['tickets','emp'],['assets','emp'],['kudos','to']].forEach(([k,f])=>{
      if(had.has(k))b[k].filter(x=>ids.has(x[f])).forEach(x=>d[k].push(x))});
    if(had.has('hols'))b.hols.forEach(h=>{if(!d.hols.find(x=>x.date===h.date))d.hols.push(h)});
    if(had.has('ann'))b.ann.forEach(a=>{if(!d.ann.find(x=>x.title===a.title))d.ann.push(a)});
  }
  d.ver=SEED_V;return d;
}
function load(){try{const s=localStorage.getItem('cms_db');if(s)return fill(JSON.parse(s))}catch(e){}return seed()}
function save(){try{localStorage.setItem('cms_db',JSON.stringify(db))}catch(e){}}
try{const th=localStorage.getItem('crewly_theme');if(th)document.documentElement.dataset.theme=th}catch(e){}
const ENV=window.__ENV__||{};
const sb=(window.supabase&&ENV.SUPABASE_URL&&ENV.SUPABASE_ANON_KEY)?window.supabase.createClient(ENV.SUPABASE_URL,ENV.SUPABASE_ANON_KEY):null;
let sbState={status:sb?'checking':'unconfigured',detail:sb?'Checking Supabase...':'Add credentials in .env and run node scripts/sync-env.js'};
async function checkSupabase(){
  if(!sb){sbState={status:'unconfigured',detail:'No SUPABASE_URL / SUPABASE_ANON_KEY loaded.'};return sbState}
  try{
    const h=await fetch(`${ENV.SUPABASE_URL}/auth/v1/health`,{headers:{apikey:ENV.SUPABASE_ANON_KEY}});
    if(!h.ok){sbState={status:'offline',detail:`Auth health returned HTTP ${h.status}`};return sbState}
    const {error}=await sb.from('employees').select('id',{count:'exact',head:true});
    if(!error){sbState={status:'connected',detail:'Connected to Supabase & public.employees schema is live.'}}
    else if(error.code==='PGRST205'||/schema cache|does not exist/i.test(error.message||'')){sbState={status:'no-schema',detail:'API reachable, but tables not found. Run supabase/schema.sql in SQL Editor.'}}
    else{sbState={status:'connected',detail:`Connected (${error.message})`}}
  }catch(e){sbState={status:'offline',detail:e.message||'Network error'}}
  return sbState;
}
checkSupabase();
db=load();save();

function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2400)}

/* ===== Crisp SVG Icons ===== */
const svg=(d,cls='ic')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC={
  bolt:svg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
  dash:svg('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
  att:svg('<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>'),
  leave:svg('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'),
  tasks:svg('<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'),
  ann:svg('<path d="M3 11l18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>'),
  hol:svg('<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>'),
  kudos:svg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>'),
  emps:svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  depts:svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="8.5" y="14" width="7" height="7" rx="1"/><path d="M6.5 10v2h11v-2M12 12v2"/>'),
  jobs:svg('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>'),
  perf:svg('<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>'),
  docs:svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>'),
  pay:svg('<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>'),
  exp:svg('<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/>'),
  assets:svg('<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'),
  help:svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>'),
  rep:svg('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
  prof:svg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  users:svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
  backup:svg('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>'),
  theme:svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  out:svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'),
  swap:svg('<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>'),
  shield:svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
  user:svg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  check:svg('<polyline points="20 6 9 17 4 12"/>')
};

const EYE='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.9 10.9 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 4.06-5.06M9.9 4.24A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>';

const STAGES=['Applied','Screening','Interview','Offer','Hired'];
const ALL=['Admin','HR Manager','Employee'],STAFF=['Admin','HR Manager'];

/* ===== Dual-Portal Navigation ===== */
const USER_NAV=[
  ['dash','Overview','My Workspace'],
  ['att','Attendance','My Workspace'],
  ['leave','Leave Requests','My Workspace'],
  ['tasks','My Tasks','My Workspace'],
  ['pay','My Payslips','Pay & Claims'],
  ['exp','Expense Claims','Pay & Claims'],
  ['docs','Documents','Pay & Claims'],
  ['perf','Performance','Pay & Claims'],
  ['ann','Announcements','Company'],
  ['hol','Holidays','Company'],
  ['kudos','Kudos Wall','Company'],
  ['help','Helpdesk','Company'],
  ['prof','My Profile','Account']
];

const ADMIN_NAV=[
  ['dash','Admin Overview',STAFF,'Command Center'],
  ['att','Team Attendance',STAFF,'Command Center'],
  ['emps','Employees',STAFF,'Workforce'],
  ['depts','Departments',STAFF,'Workforce'],
  ['jobs','Recruitment',STAFF,'Workforce'],
  ['perf','Performance',STAFF,'Workforce'],
  ['docs','Documents',STAFF,'Workforce'],
  ['pay','Payroll Run',STAFF,'Finance & Ops'],
  ['leave','Leave Approvals',STAFF,'Finance & Ops'],
  ['exp','Expense Approvals',STAFF,'Finance & Ops'],
  ['assets','Assets',STAFF,'Finance & Ops'],
  ['help','Helpdesk Queue',STAFF,'Finance & Ops'],
  ['rep','Reports & CSV',STAFF,'Finance & Ops'],
  ['ann','Announcements',STAFF,'Organization'],
  ['hol','Holidays',STAFF,'Organization'],
  ['kudos','Kudos Wall',STAFF,'Organization'],
  ['users','Users & Roles',['Admin'],'System'],
  ['backup','Backup & Reset',['Admin'],'System'],
  ['prof','My Profile',STAFF,'System']
];

const isStaff=()=>me&&me.role!=='Employee';
const isAdminView=()=>portal==='admin'&&isStaff();
const ename=id=>(db.emps.find(e=>e.id===id)||{}).name||'—';
const dname=id=>(db.depts.find(d=>d.id===id)||{}).name||'—';
const mine=a=>isAdminView()?a:a.filter(x=>x.emp===me.emp);
const initials=n=>String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const avatar=n=>`<span class="av" aria-hidden="true">${esc(initials(n))}</span>`;
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
const badge=(txt,cls)=>`<span class="badge badge-${cls}">${esc(txt)}</span>`;
const st=x=>badge(x,x==='Approved'||x==='Paid'||x==='Resolved'?'ok':x==='Rejected'?'bad':x==='In progress'?'info':'warn');

function toggleTheme(){
  const r=document.documentElement;
  const d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  const next=d?'light':'dark';
  r.dataset.theme=next;
  try{localStorage.setItem('crewly_theme',next)}catch(e){}
}

function wirePasswordEyes(){
  document.querySelectorAll('input[type="password"]').forEach(inp=>{
    if(inp.parentNode.classList.contains('pw'))return;
    const w=document.createElement('div');w.className='pw';
    inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
    const b=document.createElement('button');b.type='button';b.className='eye';
    b.setAttribute('aria-label','Show password');b.title='Show password';b.innerHTML=EYE;
    b.onclick=()=>{
      const show=inp.type==='password';
      inp.type=show?'text':'password';
      b.innerHTML=show?EYE_OFF:EYE;
      const l=show?'Hide password':'Show password';
      b.setAttribute('aria-label',l);b.title=l;
      b.classList.toggle('on',show);inp.focus();
    };
    w.appendChild(b);
  });
}

function render(){
  if(!me){
    document.documentElement.dataset.portal=loginPortal;
    return renderLogin(false);
  }
  if(!isStaff())portal='user';
  document.documentElement.dataset.portal=portal;

  const items=isAdminView()
    ?ADMIN_NAV.filter(n=>n[2].includes(me.role)).map(n=>[n[0],n[1],n[3]])
    :USER_NAV;

  if(!items.find(n=>n[0]===view))view='dash';
  const cur=items.find(n=>n[0]===view);
  const emp=db.emps.find(e=>e.id===me.emp)||{name:me.u};
  const first=String(emp.name||me.u).split(' ')[0];

  let last='',navH='';
  items.forEach(n=>{
    if(n[2]!==last){navH+=`<div class="ns">${n[2]}</div>`;last=n[2]}
    navH+=`<a class="${n[0]===view?'on':''}" data-v="${n[0]}"><span class="ni">${IC[n[0]]||''}</span><span>${n[1]}</span></a>`;
  });

  const switcher=isStaff()
    ?`<button type="button" class="portal-switcher-btn" id="swPortal"><span>${isAdminView()?'Switch to User Portal':'Switch to Admin Console'}</span>${IC.swap}</button>`
    :'';

  const topSwitch=isStaff()
    ?`<button type="button" class="sm ghost" id="topSwPortal">${IC.swap}<span>${isAdminView()?'User Portal':'Admin Console'}</span></button>`
    :'';

  $('#root').innerHTML=`<div class="app">
    <nav>
      <div class="nav-head">
        <div class="brand"><span class="brand-mark">${IC.bolt}</span><span>Crewly</span></div>
        <span class="portal-pill">${isAdminView()?'Admin':'User'}</span>
      </div>
      ${switcher}
      ${navH}
      <div class="sp"></div>
      <div class="nav-foot">
        <a id="th"><span class="ni">${IC.theme}</span><span>Toggle Theme</span></a>
        <a id="out"><span class="ni">${IC.out}</span><span>Sign Out</span></a>
      </div>
    </nav>
    <main>
      <div class="top">
        <div>
          <h1>${cur[1]}</h1>
          <div class="sub">${greet()}, ${esc(first)} &middot; ${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div>
        </div>
        <div class="top-right">
          ${topSwitch}
          <span class="who">${avatar(emp.name)}<span>${esc(emp.name)} <small>&middot; ${esc(me.role)}</small></span></span>
        </div>
      </div>
      <div id="v" class="fade"></div>
    </main>
  </div>`;

  document.querySelectorAll('nav a[data-v]').forEach(a=>a.onclick=()=>{view=a.dataset.v;render()});
  const doSwitch=()=>{portal=isAdminView()?'user':'admin';view='dash';toast(portal==='admin'?'Switched to Admin Console':'Switched to User Portal');render()};
  if($('#swPortal'))$('#swPortal').onclick=doSwitch;
  if($('#topSwPortal'))$('#topSwPortal').onclick=doSwitch;
  $('#out').onclick=()=>{loginPortal=portal;me=null;view='dash';render()};
  $('#th').onclick=toggleTheme;

  ({dash,emps,depts,att,leave,pay,exp,perf,jobs,docs,ann,rep,prof,users,backup,tasks,help,assets,hol,kudos})[view]($('#v'));
  wirePasswordEyes();
}

function renderLogin(reg){
  document.documentElement.dataset.portal=loginPortal;
  const isAdm=loginPortal==='admin';
  const feats=isAdm
    ?['Workforce directory, departments & recruitment pipeline','One-click payroll generation & tax/PF breakdown','Leave & expense approval queues with CSV exports','Role-based access control & system backups']
    :['Instant daily clock-in / clock-out & attendance history','Apply for leave & track balances in real time','Download monthly payslips & submit expense claims','Manage personal tasks, documents, kudos & helpdesk'];

  $('#root').innerHTML=`<div class="auth-page"><div class="auth-shell">
    <div class="auth-aside">
      <div>
        <div class="auth-brand"><span class="brand-mark">${IC.bolt}</span><span>Crewly</span></div>
        <div style="margin-top:28px">
          <span class="pill" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.2);color:#fff;margin-bottom:12px">
            ${isAdm?'Admin &amp; HR Console':'Employee Self-Service'}
          </span>
          <h2>${isAdm?'Run your entire organization from one command center.':'Everything your workday needs, in one calm workspace.'}</h2>
          <p>${isAdm?'Manage people, payroll, approvals, assets, and analytics with precision.':'Clock in, request time off, view payslips, and collaborate with your crew.'}</p>
        </div>
        <div class="auth-features">
          ${feats.map(f=>`<div class="auth-feat">${IC.check}<span>${f}</span></div>`).join('')}
        </div>
      </div>
      <div class="auth-foot">
        <span>Crewly HR &amp; Ops Platform</span>
        <button type="button" class="xs ghost" id="authTh" style="color:#fff;border-color:rgba(255,255,255,.25)">Theme</button>
      </div>
    </div>
    <div class="auth-main">
      <div class="portal-switch" role="tablist" aria-label="Select portal">
        <button type="button" class="portal-tab ${!isAdm?'active':''}" data-p="user">${IC.user} User Portal</button>
        <button type="button" class="portal-tab ${isAdm?'active':''}" data-p="admin">${IC.shield} Admin Portal</button>
      </div>
      <div class="auth-title">${reg?'Create Employee Account':isAdm?'Admin Console Sign In':'Employee Portal Sign In'}</div>
      <div class="auth-sub">${reg?'Register for self-service employee access.':isAdm?'Restricted to Admin and HR Manager accounts.':'Sign in to access your personal workspace.'}</div>
      <form id="f" onsubmit="return false">
        <label>Username</label>
        <input id="u" autocomplete="username" placeholder="${isAdm?'e.g. admin or hr':'e.g. asha'}">
        <label>Password</label>
        <input id="p" type="password" autocomplete="${reg?'new-password':'current-password'}" placeholder="Enter your password">
        ${reg?`<label>Full name</label><input id="n" placeholder="e.g. Priya Sharma">`:''}
        <div class="err" id="e"></div>
        <div class="auth-actions">
          <button id="go" type="submit">${reg?'Create Account':'Sign In'}</button>
          ${!isAdm?`<button class="ghost" id="sw" type="button">${reg?'Back to Sign In':'Create Account'}</button>`:''}
        </div>
      </form>
      ${reg?'':`<div class="demo">
        <div class="demo-t">${isAdm?'Admin &amp; HR Demo Accounts':'Employee Demo Account'} — click to fill</div>
        <div class="row">
          ${isAdm
            ?`<button type="button" class="chip" data-u="admin" data-p="admin123">Admin (admin / admin123)</button>
              <button type="button" class="chip" data-u="hr" data-p="hr123">HR Manager (hr / hr123)</button>`
            :`<button type="button" class="chip" data-u="asha" data-p="emp123">Employee (asha / emp123)</button>`}
        </div>
      </div>`}
    </div>
  </div></div>`;

  $('#authTh').onclick=toggleTheme;
  document.querySelectorAll('.portal-tab').forEach(b=>b.onclick=()=>{loginPortal=b.dataset.p;renderLogin(false)});
  if($('#sw'))$('#sw').onclick=()=>renderLogin(!reg);
  document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{$('#u').value=c.dataset.u;$('#p').value=c.dataset.p;$('#e').textContent='';$('#go').focus()});

  $('#go').onclick=()=>{
    const u=$('#u').value.trim(),p=$('#p').value;
    if(!u||!p){$('#e').textContent='Enter username and password.';return}
    if(reg){
      const n=$('#n').value.trim();
      if(!n){$('#e').textContent='Enter your full name.';return}
      if(p.length<6){$('#e').textContent='Password must be at least 6 characters.';return}
      if(db.users.find(x=>x.u===u)){$('#e').textContent='Username already taken.';return}
      const id='E'+uid();
      db.emps.push({id,name:n,email:'',role:'New employee',dept:'',join:today()});
      db.users.push({u,p,role:'Employee',emp:id});
      save();toast('Account created — please sign in');renderLogin(false);return;
    }
    const f=db.users.find(x=>x.u===u&&x.p===p);
    if(!f){$('#e').textContent='Invalid username or password.';return}
    if(loginPortal==='admin'&&f.role==='Employee'){
      $('#e').textContent='Employee accounts cannot access the Admin Portal. Switch to the User Portal tab.';
      return;
    }
    me=f;portal=loginPortal;view='dash';render();
  };
  wirePasswordEyes();
  $('#u').focus();
}

function table(cols,rows){
  return `<div class="scroll"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${cols.length}" style="color:var(--mut);text-align:center;padding:24px">No records found.</td></tr>`}</tbody></table></div>`;
}
const opts=(arr,sel,blank)=>(blank?`<option value="">${blank}</option>`:'')+arr.map(([v,l])=>`<option value="${v}" ${v===sel?'selected':''}>${esc(l)}</option>`).join('');
const statCard=(icon,val,label)=>`<div class="card stat"><div class="stat-top"><div class="stat-ic">${icon}</div></div><b>${val}</b><span>${label}</span></div>`;

function annList(n){
  return db.ann.slice().sort((x,y)=>y.date.localeCompare(x.date)).slice(0,n).map(a=>`<div class="list-row">
    <div><b>${esc(a.title)}</b><div style="color:var(--mut);font-size:13px;margin-top:2px">${esc(a.body)}</div></div>
    <span class="pill">${a.date}</span>
  </div>`).join('')||'<p style="color:var(--mut);margin:0">No announcements yet.</p>';
}
const gross=id=>{const s=db.sal[id];return s?s.basic+s.hra+s.allow:0};

/* ===== Dashboards (User vs Admin) ===== */
function dash(el){
  if(isAdminView())return adminDash(el);
  return userDash(el);
}

function userDash(el){
  const t=today(),e=db.emps.find(x=>x.id===me.emp)||{};
  const mineToday=db.att.filter(a=>a.emp===me.emp&&a.date===t).sort((a,b)=>a.in.localeCompare(b.in));
  const open=mineToday.find(a=>!a.out),worked=mineToday.reduce((s,a)=>s+mins(a),0),last=mineToday.filter(a=>a.out).pop();
  const ps=mine(db.pay).sort((a,b)=>b.month.localeCompare(a.month))[0];
  const left=Object.keys(LEAVE_TYPES).reduce((a,k)=>a+bal(me.emp,k),0);
  const myTasks=mine(db.tasks).filter(tk=>tk.status!=='Done');
  const upHols=db.hols.filter(h=>h.date>=t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
  const recentKudos=db.kudos.slice().reverse().slice(0,3);

  el.innerHTML=`
  <div class="card hero">
    <div>
      <h3>${esc(e.name)} <span class="pill" style="margin-left:6px">${esc(e.role||'Employee')} &middot; ${esc(dname(e.dept))}</span></h3>
      <div class="state">
        <span class="dot ${open?'dot-ok':mineToday.length?'dot-warn':'dot-mut'}"></span>
        ${open?`Clocked in since <b>${open.in}</b>`:mineToday.length?`Clocked out${last?` (last at <b>${last.out}</b>)`:''}`:'Not clocked in yet today'}
      </div>
      <div class="meta">${mineToday.length} session${mineToday.length===1?'':'s'} today &middot; ${worked?hm(worked):'0h 00m'} logged</div>
    </div>
    <div class="row">
      <button id="dci" ${open?'disabled':''}>Clock In</button>
      <button id="dco" class="ghost" ${open?'':'disabled'}>Clock Out</button>
    </div>
  </div>

  <div class="grid" style="margin-top:16px">
    ${statCard(IC.att,mine(db.att).length,'Attendance Records')}
    ${statCard(IC.leave,left,'Paid Leave Days Left')}
    ${statCard(IC.tasks,myTasks.length,'Active Tasks')}
    ${statCard(IC.pay,ps?inr(ps.net):'—','Last Net Pay'+(ps?' ('+ps.month+')':''))}
  </div>

  <div class="two">
    <div>
      <div class="card">
        <div class="card-head"><h3>Leave Balances</h3><button class="xs ghost" data-go="leave">Apply</button></div>
        ${Object.entries(LEAVE_TYPES).map(([k,tot])=>{const b=bal(me.emp,k);return `<div style="margin-bottom:12px">
          <div class="row" style="justify-content:space-between;font-size:13px;margin-bottom:5px"><span><b>${k}</b></span><span style="color:var(--mut)">${b} / ${tot} days left</span></div>
          <div class="bar"><i style="width:${Math.max(0,Math.min(100,(b/tot)*100))}%"></i></div>
        </div>`}).join('')}
      </div>
      <div class="card">
        <div class="card-head"><h3>My Open Tasks</h3><button class="xs ghost" data-go="tasks">View Board</button></div>
        ${myTasks.length?myTasks.slice(0,4).map(tk=>`<div class="list-row">
          <div><b>${esc(tk.title)}</b><div style="color:var(--mut);font-size:12px">Due ${tk.due}</div></div>
          ${badge(tk.status,tk.status==='Doing'?'info':'warn')}
        </div>`).join(''):'<p style="color:var(--mut);margin:0">All caught up! No pending tasks.</p>'}
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h3>Latest Announcements</h3><button class="xs ghost" data-go="ann">All</button></div>
        ${annList(3)}
      </div>
      <div class="card">
        <div class="card-head"><h3>Upcoming Holidays</h3><button class="xs ghost" data-go="hol">Calendar</button></div>
        ${upHols.length?upHols.map(h=>`<div class="list-row"><b>${esc(h.name)}</b><span class="pill">${h.date}</span></div>`).join(''):'<p style="color:var(--mut);margin:0">No upcoming holidays.</p>'}
      </div>
      <div class="card">
        <div class="card-head"><h3>Recent Kudos</h3><button class="xs ghost" data-go="kudos">Send Kudos</button></div>
        ${recentKudos.map(k=>`<div class="list-row"><div><b>${esc(ename(k.from))}</b> &rarr; <b>${esc(ename(k.to))}</b><div style="color:var(--mut);font-size:13px">${esc(k.msg)}</div></div></div>`).join('')||'<p style="color:var(--mut);margin:0">No kudos yet.</p>'}
      </div>
    </div>
  </div>`;

  $('#dci',el).onclick=()=>{if(db.att.find(a=>a.emp===me.emp&&a.date===today()&&!a.out))return;db.att.push({id:uid(),emp:me.emp,date:today(),in:nowT(),out:'',note:''});save();toast('Clocked in');dash(el)};
  $('#dco',el).onclick=()=>{const o=db.att.find(a=>a.emp===me.emp&&a.date===today()&&!a.out);if(!o)return;o.out=nowT();save();toast('Clocked out');dash(el)};
  el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{view=b.dataset.go;render()});
}

function adminDash(el){
  const t=today();
  const present=new Set(db.att.filter(a=>a.date===t).map(a=>a.emp)).size;
  const now=new Set(db.att.filter(a=>a.date===t&&!a.out).map(a=>a.emp)).size;
  const cost=db.emps.reduce((a,e)=>a+gross(e.id),0);
  const pendLeaves=db.leaves.filter(l=>l.status==='Pending');
  const pendExp=db.exp.filter(x=>x.status==='Pending');
  const openTickets=db.tickets.filter(tk=>tk.status!=='Resolved').length;
  const maxDeptCost=Math.max(1,...db.depts.map(d=>db.emps.filter(e=>e.dept===d.id).reduce((a,e)=>a+gross(e.id),0)));

  el.innerHTML=`
  <div class="grid">
    ${statCard(IC.emps,db.emps.length,'Total Employees')}
    ${statCard(IC.att,`${present} / ${db.emps.length}`,`Present Today (${now} active)`)}
    ${statCard(IC.leave,pendLeaves.length+pendExp.length,'Pending Approvals')}
    ${statCard(IC.pay,inr(cost),'Monthly Payroll Cost')}
    ${statCard(IC.jobs,db.jobs.length,'Open Positions')}
    ${statCard(IC.help,openTickets,'Open Support Tickets')}
  </div>

  <div class="two-wide">
    <div class="card">
      <div class="card-head"><h3>Pending Approvals Queue</h3><span class="pill">${pendLeaves.length} leave &middot; ${pendExp.length} expense</span></div>
      ${(pendLeaves.length||pendExp.length)?`
        ${pendLeaves.map(l=>`<div class="list-row">
          <div>
            <div><b>${esc(ename(l.emp))}</b> ${badge('Leave: '+l.type,'info')}</div>
            <div style="color:var(--mut);font-size:12.5px;margin-top:2px">${l.from} to ${l.to} (${l.days}d) &mdash; ${esc(l.reason||'No reason')}</div>
          </div>
          <div class="row">
            <button class="xs ok-soft" data-lap="${l.id}">Approve</button>
            <button class="xs danger-soft" data-lrj="${l.id}">Reject</button>
          </div>
        </div>`).join('')}
        ${pendExp.map(x=>`<div class="list-row">
          <div>
            <div><b>${esc(ename(x.emp))}</b> ${badge('Expense: '+x.cat,'warn')}</div>
            <div style="color:var(--mut);font-size:12.5px;margin-top:2px">${inr(x.amt)} &mdash; ${esc(x.desc)} (${x.date})</div>
          </div>
          <div class="row">
            <button class="xs ok-soft" data-xap="${x.id}">Approve</button>
            <button class="xs danger-soft" data-xrj="${x.id}">Reject</button>
          </div>
        </div>`).join('')}
      `:'<p style="color:var(--mut);margin:0">All caught up! No pending leave or expense approvals.</p>'}
    </div>

    <div class="card">
      <div class="card-head"><h3>Latest Announcements</h3><button class="xs ghost" data-go="ann">Manage</button></div>
      ${annList(4)}
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h3>Department Headcount &amp; Cost</h3><button class="xs ghost" data-go="depts">Manage Departments</button></div>
    ${table(['Department','Supervisor','Headcount','Monthly Cost','Budget Share'],db.depts.map(d=>{
      const cnt=db.emps.filter(e=>e.dept===d.id).length;
      const dc=db.emps.filter(e=>e.dept===d.id).reduce((a,e)=>a+gross(e.id),0);
      return `<tr><td><b>${esc(d.name)}</b></td><td>${esc(ename(d.sup))}</td><td>${cnt}</td><td>${inr(dc)}</td><td style="min-width:140px"><div class="bar"><i style="width:${(dc/maxDeptCost)*100}%"></i></div></td></tr>`;
    }))}
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h3>Crew Directory (${db.emps.length})</h3><button class="xs ghost" data-go="emps">Directory</button></div>
    <div class="crew">${db.emps.map(e=>`<div class="mem">${avatar(e.name)}<div><b>${esc(e.name)}</b><span>${esc(e.role)} &middot; ${esc(dname(e.dept))}</span></div></div>`).join('')}</div>
  </div>`;

  el.querySelectorAll('[data-lap]').forEach(b=>b.onclick=()=>{const l=db.leaves.find(x=>x.id===b.dataset.lap);l.status='Approved';l.by=me.u;save();toast('Leave approved');adminDash(el)});
  el.querySelectorAll('[data-lrj]').forEach(b=>b.onclick=()=>{const l=db.leaves.find(x=>x.id===b.dataset.lrj);l.status='Rejected';l.by=me.u;save();toast('Leave rejected');adminDash(el)});
  el.querySelectorAll('[data-xap]').forEach(b=>b.onclick=()=>{db.exp.find(x=>x.id===b.dataset.xap).status='Approved';save();toast('Expense approved');adminDash(el)});
  el.querySelectorAll('[data-xrj]').forEach(b=>b.onclick=()=>{db.exp.find(x=>x.id===b.dataset.xrj).status='Rejected';save();toast('Expense rejected');adminDash(el)});
  el.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{view=b.dataset.go;render()});
}

/* ===== Employees ===== */
function emps(el){
  const draw=()=>{
    el.innerHTML=`<div class="card"><h3>Add New Employee</h3><div class="form">
      <div><label>Name</label><input id="n" placeholder="Full name"></div>
      <div><label>Email</label><input id="m" type="email" placeholder="name@company.com"></div>
      <div><label>Job title</label><input id="r" placeholder="e.g. Product Designer"></div>
      <div><label>Department</label><select id="d">${opts(db.depts.map(d=>[d.id,d.name]),'','Select...')}</select></div>
      <div><label>Joining date</label><input id="j" type="date" value="${today()}"></div>
      <div><label>Monthly basic salary (₹)</label><input id="sb" type="number" min="0" placeholder="50000"></div>
      <div><button id="add" style="width:100%">Add Employee</button></div>
    </div></div>
    <div class="card">
      <div class="card-head"><h3>All Employees (${db.emps.length})</h3><input id="q" placeholder="Search employees..." style="max-width:240px"></div>
      <div id="all">${table(['ID','Employee','Email','Title','Department','Joined','Actions'],db.emps.map(e=>`<tr>
        <td><span class="pill">${e.id}</span></td>
        <td>${avatar(e.name)}<b>${esc(e.name)}</b></td>
        <td>${esc(e.email)||'—'}</td>
        <td>${esc(e.role)}</td>
        <td>${esc(dname(e.dept))}</td>
        <td>${e.join}</td>
        <td><div class="row"><button class="sm ghost" data-ed="${e.id}">Edit</button><button class="sm danger-soft" data-x="${e.id}">Remove</button></div></td>
      </tr>`))}</div>
    </div>`;
    $('#q',el).oninput=ev=>{const v=ev.target.value.toLowerCase();el.querySelectorAll('#all tbody tr').forEach(r=>r.style.display=r.textContent.toLowerCase().includes(v)?'':'none')};
    $('#add',el).onclick=()=>{
      const n=$('#n',el).value.trim();if(!n)return toast('Name is required');
      const sb=+$('#sb',el).value||0;if(sb<0)return toast('Salary cannot be negative');
      const id='E'+uid();
      db.emps.push({id,name:n,email:$('#m',el).value.trim(),role:$('#r',el).value.trim(),dept:$('#d',el).value,join:$('#j',el).value});
      if(sb>0)db.sal[id]={basic:sb,hra:Math.round(sb*.4),allow:Math.round(sb*.1),bonus:0};
      save();toast('Employee added');draw();
    };
    el.querySelectorAll('[data-ed]').forEach(b=>b.onclick=async()=>{
      const e=db.emps.find(x=>x.id===b.dataset.ed);
      const v=await askForm('Edit Employee',[['Name',e.name],['Email',e.email],['Job Title',e.role]]);
      if(!v||!v[0].trim())return;
      e.name=v[0].trim();e.email=v[1].trim();e.role=v[2].trim();save();toast('Employee updated');draw();
    });
    el.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{
      const id=b.dataset.x;
      if(id===me.emp)return toast('You cannot remove your own employee record');
      if(!await ask('Remove this employee and their login?'))return;
      db.emps=db.emps.filter(e=>e.id!==id);db.users=db.users.filter(u=>u.emp!==id);delete db.sal[id];
      db.depts.forEach(d=>{if(d.sup===id)d.sup=''});save();draw();
    });
  };
  draw();
}

/* ===== Departments ===== */
function depts(el){
  const draw=()=>{
    const E=db.emps.map(e=>[e.id,e.name]);
    el.innerHTML=`<div class="card"><h3>Create Department</h3><div class="form">
      <div><label>Department name</label><input id="dn" placeholder="e.g. Customer Success"></div>
      <div><label>Supervisor</label><select id="ds">${opts(E,'','None')}</select></div>
      <div><button id="da" style="width:100%">Create Department</button></div>
    </div></div>
    <div class="card"><h3>Departments &amp; Supervisors</h3>${table(['Department','Supervisor','Members'],db.depts.map(d=>`<tr>
      <td><b>${esc(d.name)}</b></td>
      <td><select data-s="${d.id}" style="width:auto">${opts(E,d.sup,'None')}</select></td>
      <td style="white-space:normal">${db.emps.filter(e=>e.dept===d.id).map(e=>esc(e.name)).join(', ')||'—'}</td>
    </tr>`))}
    <h3 style="margin-top:20px">Assign Employee to Department</h3>
    <div class="form">
      <div><label>Employee</label><select id="ae">${opts(E,'')}</select></div>
      <div><label>Department</label><select id="ad">${opts(db.depts.map(d=>[d.id,d.name]),'')}</select></div>
      <div><button id="ab" style="width:100%">Assign</button></div>
    </div></div>`;
    $('#da',el).onclick=()=>{const n=$('#dn',el).value.trim();if(!n)return toast('Enter a department name');db.depts.push({id:'D'+uid(),name:n,sup:$('#ds',el).value});save();toast('Department created');draw()};
    el.querySelectorAll('[data-s]').forEach(s=>s.onchange=()=>{db.depts.find(d=>d.id===s.dataset.s).sup=s.value;save();toast('Supervisor updated');draw()});
    $('#ab',el).onclick=()=>{const e=db.emps.find(x=>x.id===$('#ae',el).value);if(e&&$('#ad',el).value){e.dept=$('#ad',el).value;save();toast('Employee assigned');draw()}};
  };
  draw();
}

/* ===== Attendance ===== */
function mins(a){if(!a.in||!a.out)return 0;const[h1,m1]=a.in.split(':').map(Number),[h2,m2]=a.out.split(':').map(Number);return Math.max(0,(h2*60+m2)-(h1*60+m1))}
const hm=m=>m?`${Math.floor(m/60)}h ${pad(m%60)}m`:'—';
function att(el){
  const draw=()=>{
    const t=today(),mineToday=db.att.filter(a=>a.emp===me.emp&&a.date===t).sort((a,b)=>a.in.localeCompare(b.in)),open=mineToday.find(a=>!a.out);
    const worked=mineToday.reduce((s,a)=>s+mins(a),0),last=mineToday.filter(a=>a.out).pop();
    const niceDay=new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
    const teamRows=db.emps.map(e=>{
      const r=db.att.filter(a=>a.emp===e.id&&a.date===t).sort((a,b)=>a.in.localeCompare(b.in));
      const o=r.find(a=>!a.out),first=r[0],lastOut=r.filter(a=>a.out).pop();
      const status=o?badge('Active','ok'):r.length?badge('Clocked out','warn'):badge('Not in yet','mut');
      return `<tr><td>${avatar(e.name)}${esc(e.name)}</td><td>${esc(dname(e.dept))}</td><td>${status}</td><td>${first?first.in:'—'}</td><td>${lastOut?lastOut.out:'—'}</td><td>${hm(r.reduce((s,a)=>s+mins(a),0))}</td></tr>`;
    });
    const hist=mine(db.att).slice().sort((a,b)=>b.date.localeCompare(a.date)||b.in.localeCompare(a.in));
    el.innerHTML=`<div class="card hero">
      <div>
        <h3>Today &middot; ${niceDay}</h3>
        <div class="state"><span class="dot ${open?'dot-ok':mineToday.length?'dot-warn':'dot-mut'}"></span>
        ${open?`Clocked in since <b>${open.in}</b>`:mineToday.length?`Clocked out${last?` (last at <b>${last.out}</b>)`:''}`:'You haven\'t clocked in yet today'}</div>
        <div class="meta">${mineToday.length} session${mineToday.length===1?'':'s'} today &middot; ${worked?hm(worked):'0h 00m'} worked${open?' (current session in progress)':''}</div>
      </div>
      <div class="row"><button id="ci" ${open?'disabled':''}>Clock In</button><button id="co" class="ghost" ${open?'':'disabled'}>Clock Out</button></div>
    </div>`+
    (isAdminView()?`<div class="card"><h3>Team Presence Today</h3>${table(['Employee','Department','Status','First In','Last Out','Hours'],teamRows)}</div>`:'')+
    `<div class="card"><h3>${isAdminView()?'All Attendance Logs':'My Attendance Logs'}</h3>${table(['Employee','Date','In','Out','Hours','Note',''],hist.map(a=>`<tr>
      <td>${avatar(ename(a.emp))}${esc(ename(a.emp))}</td>
      <td>${a.date}</td><td>${a.in||'—'}</td>
      <td>${a.out||(a.date===t?badge('Active','ok'):'—')}</td>
      <td>${hm(mins(a))}</td><td>${esc(a.note)||'—'}</td>
      <td><button class="sm ghost" data-c="${a.id}">Correct</button></td>
    </tr>`))}</div>`;
    $('#ci',el).onclick=()=>{if(db.att.find(a=>a.emp===me.emp&&a.date===today()&&!a.out))return;db.att.push({id:uid(),emp:me.emp,date:today(),in:nowT(),out:'',note:''});save();toast('Clocked in');draw()};
    $('#co',el).onclick=()=>{const o=db.att.find(a=>a.emp===me.emp&&a.date===today()&&!a.out);if(!o)return;o.out=nowT();save();toast('Clocked out');draw()};
    el.querySelectorAll('[data-c]').forEach(b=>b.onclick=async()=>{
      const a=db.att.find(x=>x.id===b.dataset.c);
      const v=await askForm('Correct Attendance',[['Clock-in time (HH:MM)',a.in],['Clock-out time (HH:MM)',a.out],['Reason for correction',a.note||'']]);
      if(!v)return;
      const ok=tm=>tm===''||/^([01]\d|2[0-3]):[0-5]\d$/.test(tm);
      if(!ok(v[0].trim())||!ok(v[1].trim()))return toast('Use HH:MM format (e.g. 09:30)');
      a.in=v[0].trim();a.out=v[1].trim();a.note=v[2].trim()||'Corrected';save();toast('Attendance updated');draw();
    });
  };
  draw();
}

/* ===== Performance ===== */
function stars(n){return '★'.repeat(n)+'☆'.repeat(5-n)}
function perf(el){
  const draw=()=>{
    el.innerHTML=(isAdminView()?`<div class="card"><h3>Add Performance Review</h3><div class="form">
      <div><label>Employee</label><select id="pe">${opts(db.emps.map(e=>[e.id,e.name]),'')}</select></div>
      <div><label>Period</label><input id="pp" value="2026 H2"></div>
      <div><label>Rating</label><select id="pr">${[5,4,3,2,1].map(n=>`<option value="${n}">${n} &ndash; ${stars(n)}</option>`).join('')}</select></div>
      <div><label>Comment</label><input id="pc" placeholder="Key feedback..."></div>
      <div><button id="pa" style="width:100%">Save Review</button></div>
    </div></div>`:'')+
    `<div class="card"><h3>${isAdminView()?'All Performance Reviews':'My Performance Reviews'}</h3>${table(['Employee','Period','Rating','Feedback'],mine(db.reviews).map(r=>`<tr>
      <td>${avatar(ename(r.emp))}${esc(ename(r.emp))}</td>
      <td><span class="pill">${esc(r.period)}</span></td>
      <td class="warn" style="letter-spacing:1px">${stars(r.rating)}</td>
      <td style="white-space:normal">${esc(r.comment)}</td>
    </tr>`))}</div>`;
    if(isAdminView())$('#pa',el).onclick=()=>{db.reviews.push({id:uid(),emp:$('#pe',el).value,period:$('#pp',el).value,rating:+$('#pr',el).value,comment:$('#pc',el).value});save();toast('Review saved');draw()};
  };
  draw();
}

/* ===== Recruitment ===== */
function jobs(el){
  const draw=()=>{
    el.innerHTML=`<div class="card"><h3>Create Job Opening</h3><div class="form">
      <div><label>Job title</label><input id="jt" placeholder="e.g. Senior Frontend Engineer"></div>
      <div><label>Department</label><select id="jd">${opts(db.depts.map(d=>[d.id,d.name]),'')}</select></div>
      <div><button id="ja" style="width:100%">Create Opening</button></div>
    </div></div>`+
    db.jobs.map(j=>`<div class="card">
      <div class="card-head">
        <h3>${esc(j.title)} <span class="pill" style="margin-left:6px">${esc(dname(j.dept))}</span></h3>
        <div class="row"><input data-cn="${j.id}" placeholder="Candidate name" style="width:180px"><button class="sm" data-ca="${j.id}">Add Candidate</button></div>
      </div>
      <div class="kan">${STAGES.map((s,i)=>{const list=j.cands.filter(c=>c.stage===s);return `<div class="col">
        <h4><span>${s}</span><span class="pill">${list.length}</span></h4>
        ${list.map(c=>`<div class="item"><b>${esc(c.name)}</b><div class="row" style="margin-top:8px">
          ${i>0?`<button class="xs ghost" data-mv="${c.id}" data-d="-1">&larr;</button>`:''}
          ${i<4?`<button class="xs ghost" data-mv="${c.id}" data-d="1">&rarr;</button>`:''}
        </div></div>`).join('')}
      </div>`}).join('')}</div>
    </div>`).join('');
    $('#ja',el).onclick=()=>{const t=$('#jt',el).value.trim();if(!t)return toast('Enter a title');db.jobs.push({id:uid(),title:t,dept:$('#jd',el).value,cands:[]});save();toast('Opening created');draw()};
    el.querySelectorAll('[data-ca]').forEach(b=>b.onclick=()=>{const n=$(`[data-cn="${b.dataset.ca}"]`,el).value.trim();if(!n)return;db.jobs.find(j=>j.id===b.dataset.ca).cands.push({id:uid(),name:n,stage:'Applied'});save();draw()});
    el.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{db.jobs.forEach(j=>j.cands.forEach(c=>{if(c.id===b.dataset.mv)c.stage=STAGES[STAGES.indexOf(c.stage)+ +b.dataset.d]}));save();draw()});
  };
  draw();
}

/* ===== Documents ===== */
function docs(el){
  const draw=()=>{
    el.innerHTML=`<div class="card"><h3>Upload Certificate / Document</h3><div class="form">
      ${isAdminView()?`<div><label>Employee</label><select id="de">${opts(db.emps.map(e=>[e.id,e.name]),'')}</select></div>`:''}
      <div><label>Type</label><select id="dt">${opts(['Certificate','ID proof','Offer letter','Other'].map(x=>[x,x]),'')}</select></div>
      <div><label>Title / details</label><input id="dtl" placeholder="e.g. AWS Solutions Architect"></div>
      <div><label>File</label><input id="df" type="file"></div>
      <div><button id="du" style="width:100%">Upload</button></div>
    </div>
    <p style="font-size:12px;color:var(--mut);margin:10px 0 0">Demo note: only the file name and metadata are stored in this browser.</p></div>
    <div class="card"><h3>${isAdminView()?'All Documents':'My Documents'}</h3>${table(['Employee','Type','Details','File','Date',''],mine(db.docs).map(d=>`<tr>
      <td>${avatar(ename(d.emp))}${esc(ename(d.emp))}</td>
      <td><span class="pill">${esc(d.type)}</span></td>
      <td>${esc(d.title)}</td><td>${esc(d.file)}</td><td>${d.date}</td>
      <td><button class="sm danger-soft" data-x="${d.id}">Delete</button></td>
    </tr>`))}</div>`;
    $('#du',el).onclick=()=>{
      const f=$('#df',el).files[0],t=$('#dtl',el).value.trim();if(!t&&!f)return toast('Add details or select a file');
      db.docs.push({id:uid(),emp:isAdminView()?$('#de',el).value:me.emp,type:$('#dt',el).value,title:t,file:f?f.name:'—',date:today()});
      save();toast('Document stored');draw();
    };
    el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{db.docs=db.docs.filter(d=>d.id!==b.dataset.x);save();draw()});
  };
  draw();
}

/* ===== Users & Roles ===== */
function users(el){
  const draw=()=>{
    el.innerHTML=`<div class="card"><h3>Role-Based Access Control</h3>
      ${table(['Username','Employee','Portal Access','Role'],db.users.map(u=>`<tr>
        <td><b>${esc(u.u)}</b></td>
        <td>${avatar(ename(u.emp))}${esc(ename(u.emp))}</td>
        <td>${u.role==='Employee'?badge('User Portal Only','info'):badge('Admin + User Portals','ok')}</td>
        <td><select data-u="${esc(u.u)}" style="width:auto">${opts(['Admin','HR Manager','Employee'].map(r=>[r,r]),u.role)}</select></td>
      </tr>`))}
      <p style="font-size:13px;color:var(--mut);margin:12px 0 0"><b>Admin:</b> Full access to Admin Console &amp; System settings. <b>HR Manager:</b> Workforce, payroll, approvals &amp; reports. <b>Employee:</b> User Portal self-service only.</p>
    </div>`;
    el.querySelectorAll('[data-u]').forEach(s=>s.onchange=async()=>{
      const u=db.users.find(x=>x.u===s.dataset.u);
      if(u===me&&s.value!=='Admin'&&!(await ask('You will lose admin access. Continue?'))){s.value='Admin';return}
      u.role=s.value;save();toast('Role updated');if(u===me)render();else draw();
    });
  };
  draw();
}

/* ===== Backup ===== */
function backup(el){
  const sbBadge=sbState.status==='connected'?badge('Connected','ok'):sbState.status==='no-schema'?badge('Schema Missing','warn'):sbState.status==='unconfigured'?badge('Not Configured','mut'):badge('Offline','bad');
  el.innerHTML=`<div class="card">
    <div class="card-head"><h3>Supabase Connection</h3>${sbBadge}</div>
    <p style="color:var(--mut);margin-top:0">${esc(sbState.detail)}</p>
    <div class="row">
      <button id="sbTest" class="ghost">Test Connection</button>
      ${ENV.SUPABASE_URL?`<span class="pill">${esc(ENV.SUPABASE_URL)}</span>`:''}
    </div>
  </div>
  <div class="card"><h3>Backup &amp; Restore</h3>
    <p style="color:var(--mut);margin-top:0">Export your workspace JSON for safekeeping, or paste a saved backup to restore all company data.</p>
    <textarea id="bk" rows="10" spellcheck="false" placeholder="Click 'Create Backup' to generate JSON..."></textarea>
    <div class="row" style="margin-top:12px">
      <button id="mk">Create Backup</button>
      <button class="ghost" id="cp">Copy JSON</button>
      <button class="ghost" id="rs">Restore from Text</button>
      <button class="danger-soft" id="rd">Reset Demo Data</button>
    </div>
  </div>`;
  $('#sbTest',el).onclick=async()=>{toast('Testing Supabase...');await checkSupabase();toast(sbState.detail);backup(el)};
  $('#mk',el).onclick=()=>{$('#bk',el).value=JSON.stringify(db,null,2);toast('Backup created')};
  $('#cp',el).onclick=()=>{$('#bk',el).select();try{document.execCommand('copy');toast('Copied to clipboard')}catch(e){toast('Select and copy manually')}};
  $('#rs',el).onclick=()=>{try{const d=JSON.parse($('#bk',el).value);if(!d.emps||!d.users)throw 0;db=fill(d);save();me=db.users.find(u=>u.u===me.u)||db.users[0];toast('Data restored');render()}catch(e){toast('Invalid backup JSON')}};
  $('#rd',el).onclick=async()=>{if(!await ask('Reset all data to the original demo set?'))return;db=seed();save();me=db.users[0];portal='admin';render()};
}

/* ===== In-page dialogs ===== */
function dlg(html,wire){
  return new Promise(res=>{
    const m=document.createElement('div');m.className='modal';
    m.innerHTML=`<div class="card sheet" style="max-width:440px">${html}</div>`;
    document.body.appendChild(m);
    const done=v=>{m.remove();res(v)};
    m.onclick=e=>{if(e.target===m)done(wire.cancel)};
    wire.init(m,done);
  });
}
const ask=msg=>dlg(`<h3 style="margin-bottom:8px">Confirm Action</h3><p style="color:var(--mut);margin-bottom:16px">${esc(msg)}</p><div class="row"><button id="y">Confirm</button><button class="ghost" id="n">Cancel</button></div>`,
  {cancel:false,init:(m,d)=>{$('#y',m).onclick=()=>d(true);$('#n',m).onclick=()=>d(false)}});
const askForm=(title,fields)=>dlg(`<h3>${esc(title)}</h3><div class="form" style="grid-template-columns:1fr">${fields.map((f,i)=>`<div><label>${esc(f[0])}</label><input data-i="${i}" value="${esc(f[1])}"></div>`).join('')}</div><div class="row" style="margin-top:16px"><button id="y">Save Changes</button><button class="ghost" id="n">Cancel</button></div>`,
  {cancel:null,init:(m,d)=>{$('#y',m).onclick=()=>d([...m.querySelectorAll('input')].map(i=>i.value));$('#n',m).onclick=()=>d(null)}});

const inr=n=>'₹'+Math.round(n||0).toLocaleString('en-IN');
const monthKey=()=>today().slice(0,7);
function modal(html){
  const m=document.createElement('div');m.className='modal';
  m.innerHTML=`<div class="card sheet">${html}<div class="row noprint" style="margin-top:16px;justify-content:flex-end"><button class="ghost" id="mp" onclick="window.print()">Print Payslip</button><button id="mc">Close</button></div></div>`;
  document.body.appendChild(m);$('#mc',m).onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()};
}
async function csv(name,rows){
  const q=c=>{let v=String(c??'');if(/^[=+\-@]/.test(v)&&isNaN(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
  const text=rows.map(r=>r.map(q).join(',')).join('\n');
  try{const dl=window.claude&&await window.claude.use('downloads');
    if(dl){await dl.save({filename:name,data:text});toast('Saved '+name);return}}catch(e){if(e&&e.code==='declined')return;toast('Download failed');return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Downloaded '+name);
}

/* ===== Payroll ===== */
function monthlyTax(m){
  const a=m*12,S=[[300000,0],[700000,.05],[1000000,.10],[1200000,.15],[1500000,.20],[Infinity,.30]];let t=0,prev=0;
  for(const [lim,r] of S){if(a>prev)t+=(Math.min(a,lim)-prev)*r;prev=lim}return Math.round(t/12);
}
function calc(emp,month){
  const s=db.sal[emp]||{basic:0,hra:0,allow:0,bonus:0},g=s.basic+s.hra+s.allow,bonus=s.bonus||0;
  let lopDays=0;
  db.leaves.filter(l=>l.emp===emp&&l.status==='Approved'&&l.type==='Unpaid').forEach(l=>{
    for(const d=new Date(l.from);d<=new Date(l.to);d.setUTCDate(d.getUTCDate()+1))if(d.toISOString().slice(0,7)===month)lopDays++;
  });
  const lop=Math.round(g/30*Math.min(lopDays,30));
  const reimb=db.exp.filter(x=>x.emp===emp&&x.status==='Approved'&&!x.paidIn).reduce((a,x)=>a+x.amt,0);
  const pf=Math.round(s.basic*.12),tax=monthlyTax(g-lop+bonus);
  return{basic:s.basic,hra:s.hra,allow:s.allow,bonus,gross:g,lopDays,lop,reimb,pf,tax,net:g-lop+bonus+reimb-pf-tax};
}
function payslipHTML(p){
  const e=db.emps.find(x=>x.id===p.emp)||{},[y,m]=p.month.split('-'),mn=new Date(+y,+m-1,1).toLocaleString('en-IN',{month:'long',year:'numeric'});
  const r=(a,b)=>`<tr><td>${a}</td><td style="text-align:right">${inr(b)}</td></tr>`;
  return `<div class="card-head" style="border-bottom:1px solid var(--bd);padding-bottom:12px">
    <div><h2 style="margin:0">Crewly Payslip</h2><div style="color:var(--mut);font-size:13px">${mn}</div></div>
    ${st(p.status)}
  </div>
  <div class="two" style="margin-bottom:14px">
    <div><b>${esc(e.name)}</b><br><span style="color:var(--mut)">${esc(e.role)} &middot; ${esc(dname(e.dept))}</span></div>
    <div style="text-align:right;color:var(--mut);font-size:13px">ID: ${esc(e.id)}<br>Joined: ${esc(e.join)}${p.paidOn?'<br>Paid: '+p.paidOn:''}</div>
  </div>
  <div class="two">
    <div><h3>Earnings</h3><table>${r('Basic',p.basic)}${r('HRA',p.hra)}${r('Allowances',p.allow)}${p.bonus?r('Bonus',p.bonus):''}${p.reimb?r('Reimbursements',p.reimb):''}</table></div>
    <div><h3>Deductions</h3><table>${r('Provident Fund (12%)',p.pf)}${r('Income Tax (TDS)',p.tax)}${p.lop?r(`Loss of Pay (${p.lopDays}d)`,p.lop):''}</table></div>
  </div>
  <div class="card" style="margin-top:16px;background:var(--bg-sub);display:flex;justify-content:space-between;align-items:center">
    <span style="font-weight:700">Net Take-Home Pay</span>
    <span style="font-size:22px;font-weight:800;color:var(--pri)">${inr(p.net)}</span>
  </div>
  <p style="font-size:12px;color:var(--mut);margin:10px 0 0">Demo payslip. Tax uses simplified annual slabs.</p>`;
}
function pay(el){
  const draw=()=>{
    const slips=mine(db.pay).sort((a,b)=>b.month.localeCompare(a.month)||ename(a.emp).localeCompare(ename(b.emp)));
    const reg=table(isAdminView()?['Employee','Month','Gross','Deductions','Net Pay','Status','']:['Month','Gross','Deductions','Net Pay','Status',''],slips.map(p=>{
      const ded=p.pf+p.tax+p.lop;
      const acts=`<div class="row"><button class="sm ghost" data-vw="${p.id}">View</button>${isAdminView()&&p.status==='Generated'?`<button class="sm ok-soft" data-pd="${p.id}">Mark Paid</button><button class="sm danger-soft" data-dl="${p.id}">Delete</button>`:''}</div>`;
      return `<tr>${isAdminView()?`<td>${avatar(ename(p.emp))}${esc(ename(p.emp))}</td>`:''}<td>${p.month}</td><td>${inr(p.gross)}</td><td>${inr(ded)}</td><td><b>${inr(p.net)}</b></td><td>${st(p.status)}</td><td>${acts}</td></tr>`;
    }));
    if(isAdminView()){
      el.innerHTML=`<div class="card"><h3>Salary Structure (Monthly, ₹)</h3>${table(['Employee','Basic','HRA','Allowances','One-time Bonus','Gross',''],db.emps.map(e=>{
        const s=db.sal[e.id]||{basic:0,hra:0,allow:0,bonus:0};
        return `<tr><td>${avatar(e.name)}${esc(e.name)}</td>${['basic','hra','allow','bonus'].map(f=>`<td><input type="number" min="0" data-e="${e.id}" data-f="${f}" value="${s[f]||0}" style="width:105px"></td>`).join('')}<td><b>${inr(s.basic+s.hra+s.allow)}</b></td><td><button class="sm" data-sv="${e.id}">Save</button></td></tr>`;
      }))}
      <p style="font-size:12px;color:var(--mut);margin:10px 0 0">Bonus applies to the next payroll run only. PF is 12% of basic. Unpaid leave is deducted per day (gross &divide; 30). Approved expenses are reimbursed automatically.</p></div>
      <div class="card"><h3>Run Monthly Payroll</h3><div class="form"><div><label>Payroll month</label><input id="pm" type="month" value="${monthKey()}"></div><div><button id="pr" style="width:100%">Generate Payslips</button></div></div></div>
      <div class="card"><h3>Payroll Register</h3>${reg}</div>`;
      el.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{
        const id=b.dataset.sv,o={};
        for(const i of el.querySelectorAll(`[data-e="${id}"]`)){const v=+i.value;if(!isFinite(v)||v<0)return toast('Enter valid non-negative amounts');o[i.dataset.f]=v}
        db.sal[id]=o;save();toast('Salary saved');draw();
      });
      $('#pr',el).onclick=()=>{
        const m=$('#pm',el).value;if(!m)return toast('Pick a month');let n=0,sk=0;
        db.emps.forEach(e=>{
          if(gross(e.id)<=0)return;
          if(db.pay.find(p=>p.emp===e.id&&p.month===m)){sk++;return}
          db.pay.push({id:uid(),emp:e.id,month:m,...calc(e.id,m),status:'Generated',paidOn:''});
          db.exp.filter(x=>x.emp===e.id&&x.status==='Approved'&&!x.paidIn).forEach(x=>x.paidIn=m);
          db.sal[e.id].bonus=0;n++;
        });
        save();toast(`${n} payslip(s) generated`+(sk?`, ${sk} already existed`:''));draw();
      };
      el.querySelectorAll('[data-pd]').forEach(b=>b.onclick=()=>{const p=db.pay.find(x=>x.id===b.dataset.pd);p.status='Paid';p.paidOn=today();save();toast('Marked as paid');draw()});
      el.querySelectorAll('[data-dl]').forEach(b=>b.onclick=async()=>{
        const p=db.pay.find(x=>x.id===b.dataset.dl);
        if(!await ask('Delete this payslip? Bonus and expenses will be restored.'))return;
        db.exp.filter(x=>x.emp===p.emp&&x.paidIn===p.month).forEach(x=>x.paidIn='');
        if(db.sal[p.emp])db.sal[p.emp].bonus=p.bonus;
        db.pay=db.pay.filter(x=>x.id!==p.id);save();draw();
      });
    }else{
      const s=db.sal[me.emp]||{basic:0,hra:0,allow:0};
      el.innerHTML=`<div class="grid">
        ${statCard(IC.pay,inr(s.basic),'Basic / month')}
        ${statCard(IC.pay,inr(s.hra),'HRA / month')}
        ${statCard(IC.pay,inr(s.allow),'Allowances / month')}
        ${statCard(IC.pay,inr(s.basic+s.hra+s.allow),'Gross / month')}
      </div>
      <div class="card"><h3>My Payslips</h3>${reg}</div>`;
    }
    el.querySelectorAll('[data-vw]').forEach(b=>b.onclick=()=>modal(payslipHTML(db.pay.find(x=>x.id===b.dataset.vw))));
  };
  draw();
}

/* ===== Leave management ===== */
const LEAVE_TYPES={Casual:12,Sick:10,Earned:15};
function bal(emp,type){
  const y=today().slice(0,4);
  return LEAVE_TYPES[type]-db.leaves.filter(l=>l.emp===emp&&l.type===type&&l.status!=='Rejected'&&l.from.slice(0,4)===y).reduce((a,l)=>a+l.days,0);
}
function leave(el){
  const draw=()=>{
    const list=mine(db.leaves).sort((a,b)=>b.from.localeCompare(a.from));
    el.innerHTML=(!isAdminView()?`<div class="grid">${Object.keys(LEAVE_TYPES).map(k=>statCard(IC.leave,bal(me.emp,k),`${k} leave left (of ${LEAVE_TYPES[k]})`)).join('')}</div>
    <div class="card"><h3>Apply for Leave</h3><div class="form">
      <div><label>Type</label><select id="lt">${opts([...Object.keys(LEAVE_TYPES),'Unpaid'].map(x=>[x,x]),'')}</select></div>
      <div><label>From</label><input id="lf" type="date" value="${today()}"></div>
      <div><label>To</label><input id="ll" type="date" value="${today()}"></div>
      <div><label>Reason</label><input id="lr" placeholder="Optional note"></div>
      <div><button id="la" style="width:100%">Submit Request</button></div>
    </div><p style="font-size:12px;color:var(--mut);margin:10px 0 0">Days are counted as calendar days. Unpaid leave is deducted from salary in payroll.</p></div>`:'')+
    `<div class="card"><h3>${isAdminView()?'All Leave Requests':'My Leave Requests'}</h3>${table(['Employee','Type','From','To','Days','Reason','Status',''],list.map(l=>{
      let a='';
      if(l.status==='Pending'){
        if(isAdminView()&&l.emp!==me.emp)a+=`<button class="sm ok-soft" data-ap="${l.id}">Approve</button><button class="sm danger-soft" data-rj="${l.id}">Reject</button>`;
        if(l.emp===me.emp)a+=`<button class="sm ghost" data-cn="${l.id}">Cancel</button>`;
      }
      return `<tr><td>${avatar(ename(l.emp))}${esc(ename(l.emp))}</td><td>${esc(l.type)}</td><td>${l.from}</td><td>${l.to}</td><td>${l.days}</td><td style="white-space:normal">${esc(l.reason)||'—'}</td><td>${st(l.status)}${l.by&&l.status!=='Pending'?` <span style="color:var(--mut);font-size:12px">by ${esc(l.by)}</span>`:''}</td><td><div class="row">${a}</div></td></tr>`;
    }))}</div>`;
    if($('#la',el))$('#la',el).onclick=()=>{
      const t=$('#lt',el).value,f=$('#lf',el).value,to=$('#ll',el).value;
      if(!f||!to)return toast('Pick both dates');if(to<f)return toast('End date is before start date');
      const days=Math.round((new Date(to)-new Date(f))/864e5)+1;
      if(db.leaves.some(l=>l.emp===me.emp&&l.status!=='Rejected'&&f<=l.to&&to>=l.from))return toast('Overlaps an existing request');
      if(t!=='Unpaid'&&days>bal(me.emp,t))return toast(`Only ${bal(me.emp,t)} ${t} day(s) left`);
      db.leaves.push({id:uid(),emp:me.emp,type:t,from:f,to,days,reason:$('#lr',el).value.trim(),status:'Pending',by:''});
      save();toast('Leave request submitted');draw();
    };
    const dec=(attr,v)=>el.querySelectorAll(`[${attr}]`).forEach(b=>b.onclick=()=>{const l=db.leaves.find(x=>x.id===b.getAttribute(attr));l.status=v;l.by=me.u;save();toast('Leave '+v.toLowerCase());draw()});
    dec('data-ap','Approved');dec('data-rj','Rejected');
    el.querySelectorAll('[data-cn]').forEach(b=>b.onclick=()=>{db.leaves=db.leaves.filter(x=>x.id!==b.dataset.cn);save();draw()});
  };
  draw();
}

/* ===== Expense claims ===== */
function exp(el){
  const draw=()=>{
    const list=mine(db.exp).sort((a,b)=>b.date.localeCompare(a.date));
    el.innerHTML=(!isAdminView()?`<div class="card"><h3>Submit Expense Claim</h3><div class="form">
      <div><label>Category</label><select id="xc">${opts(['Travel','Food','Equipment','Training','Other'].map(x=>[x,x]),'')}</select></div>
      <div><label>Amount (₹)</label><input id="xa" type="number" min="1" placeholder="1200"></div>
      <div><label>Description</label><input id="xd" placeholder="Client meeting cab"></div>
      <div><button id="xs" style="width:100%">Submit Claim</button></div>
    </div></div>`:'')+
    `<div class="card"><h3>${isAdminView()?'All Expense Claims':'My Expense Claims'}</h3>${table(['Employee','Date','Category','Description','Amount','Status',''],list.map(x=>{
      let a='';
      if(x.status==='Pending'){
        if(isAdminView()&&x.emp!==me.emp)a+=`<button class="sm ok-soft" data-ap="${x.id}">Approve</button><button class="sm danger-soft" data-rj="${x.id}">Reject</button>`;
        if(x.emp===me.emp)a+=`<button class="sm ghost" data-cn="${x.id}">Withdraw</button>`;
      }
      return `<tr><td>${avatar(ename(x.emp))}${esc(ename(x.emp))}</td><td>${x.date}</td><td><span class="pill">${esc(x.cat)}</span></td><td style="white-space:normal">${esc(x.desc)}</td><td><b>${inr(x.amt)}</b></td><td>${st(x.status)}${x.paidIn?` <span style="color:var(--mut);font-size:12px">paid ${x.paidIn}</span>`:''}</td><td><div class="row">${a}</div></td></tr>`;
    }))}</div>`;
    if($('#xs',el))$('#xs',el).onclick=()=>{
      const amt=+$('#xa',el).value;if(!(amt>0))return toast('Enter a valid amount');
      db.exp.push({id:uid(),emp:me.emp,cat:$('#xc',el).value,amt,desc:$('#xd',el).value.trim(),date:today(),status:'Pending',paidIn:''});
      save();toast('Expense claim submitted');draw();
    };
    const dec=(attr,v)=>el.querySelectorAll(`[${attr}]`).forEach(b=>b.onclick=()=>{db.exp.find(x=>x.id===b.getAttribute(attr)).status=v;save();toast('Claim '+v.toLowerCase());draw()});
    dec('data-ap','Approved');dec('data-rj','Rejected');
    el.querySelectorAll('[data-cn]').forEach(b=>b.onclick=()=>{db.exp=db.exp.filter(x=>x.id!==b.dataset.cn);save();draw()});
  };
  draw();
}

/* ===== Announcements ===== */
function ann(el){
  const draw=()=>{
    const list=db.ann.slice().sort((a,b)=>b.date.localeCompare(a.date));
    el.innerHTML=(isAdminView()?`<div class="card"><h3>Post Announcement</h3><div class="form">
      <div><label>Title</label><input id="at" placeholder="Announcement headline"></div>
      <div><label>Message</label><input id="ab" placeholder="Details for the team..."></div>
      <div><button id="ap" style="width:100%">Publish</button></div>
    </div></div>`:'')+
    `<div class="card"><h3>Company Announcements</h3>${list.map(a=>`<div class="list-row">
      <div><b>${esc(a.title)}</b> <span class="pill" style="margin-left:6px">${a.date} &middot; ${esc(a.by)}</span><div style="color:var(--mut);margin-top:4px">${esc(a.body)}</div></div>
      ${isAdminView()?`<button class="sm danger-soft" data-x="${a.id}">Delete</button>`:''}
    </div>`).join('')||'<p style="color:var(--mut)">No announcements.</p>'}</div>`;
    if(isAdminView()){
      $('#ap',el).onclick=()=>{const t=$('#at',el).value.trim();if(!t)return toast('Enter a title');db.ann.push({id:uid(),title:t,body:$('#ab',el).value.trim(),date:today(),by:me.u});save();toast('Announcement published');draw()};
      el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{db.ann=db.ann.filter(a=>a.id!==b.dataset.x);save();draw()});
    }
  };
  draw();
}

/* ===== Reports & CSV ===== */
function rep(el){
  const mk=monthKey(),y=today().slice(0,4);
  const D=db.depts.map(d=>{const es=db.emps.filter(e=>e.dept===d.id);return{n:d.name,c:es.length,cost:es.reduce((a,e)=>a+gross(e.id),0)}});
  const max=Math.max(1,...D.map(d=>d.cost));
  const lastRating=id=>{const r=db.reviews.filter(x=>x.emp===id);return r.length?stars(r[r.length-1].rating):'—'};
  el.innerHTML=`<div class="card"><h3>Salary Cost by Department (Monthly)</h3>${table(['Department','Employees','Total Gross','Average','Share'],D.map(d=>`<tr><td><b>${esc(d.n)}</b></td><td>${d.c}</td><td>${inr(d.cost)}</td><td>${d.c?inr(d.cost/d.c):'—'}</td><td style="min-width:140px"><div class="bar"><i style="width:${d.cost/max*100}%"></i></div></td></tr>`))}</div>
  <div class="card"><h3>Employee Summary</h3>${table(['Employee','Present ('+mk+')','Leave ('+y+')','Latest Rating','Gross Salary'],db.emps.map(e=>`<tr><td>${avatar(e.name)}${esc(e.name)}</td><td>${db.att.filter(a=>a.emp===e.id&&a.date.startsWith(mk)).length}</td><td>${db.leaves.filter(l=>l.emp===e.id&&l.status==='Approved'&&l.from.startsWith(y)).reduce((a,l)=>a+l.days,0)}</td><td class="warn">${lastRating(e.id)}</td><td><b>${inr(gross(e.id))}</b></td></tr>`))}</div>
  <div class="card"><h3>Export Data to CSV</h3><div class="row"><button class="ghost" id="c1">Employees CSV</button><button class="ghost" id="c2">Attendance CSV</button><button class="ghost" id="c3">Payroll CSV</button><button class="ghost" id="c4">Leaves CSV</button><button class="ghost" id="c5">Expenses CSV</button></div></div>`;
  $('#c1',el).onclick=()=>csv('employees.csv',[['ID','Name','Email','Title','Department','Joined','Monthly gross'],...db.emps.map(e=>[e.id,e.name,e.email,e.role,dname(e.dept),e.join,gross(e.id)])]);
  $('#c2',el).onclick=()=>csv('attendance.csv',[['Employee','Date','In','Out','Note'],...db.att.map(a=>[ename(a.emp),a.date,a.in,a.out,a.note])]);
  $('#c3',el).onclick=()=>csv('payroll.csv',[['Employee','Month','Gross','Bonus','Reimbursement','PF','Tax','Loss of pay','Net','Status'],...db.pay.map(p=>[ename(p.emp),p.month,p.gross,p.bonus,p.reimb,p.pf,p.tax,p.lop,p.net,p.status])]);
  $('#c4',el).onclick=()=>csv('leaves.csv',[['Employee','Type','From','To','Days','Reason','Status'],...db.leaves.map(l=>[ename(l.emp),l.type,l.from,l.to,l.days,l.reason,l.status])]);
  $('#c5',el).onclick=()=>csv('expenses.csv',[['Employee','Date','Category','Description','Amount','Status'],...db.exp.map(x=>[ename(x.emp),x.date,x.cat,x.desc,x.amt,x.status])]);
}

/* ===== Profile ===== */
function prof(el){
  const e=db.emps.find(x=>x.id===me.emp)||{};
  el.innerHTML=`<div class="card">
    <div class="row" style="gap:14px;margin-bottom:16px">
      ${avatar(e.name)}
      <div><h3 style="margin:0">${esc(e.name)}</h3><div style="color:var(--mut);font-size:13px">${esc(e.role)} &middot; ${esc(dname(e.dept))} &middot; Joined ${esc(e.join)} &middot; ${esc(me.role)}</div></div>
    </div>
    <div class="form">
      <div><label>Email</label><input id="pe" type="email" value="${esc(e.email)}"></div>
      <div><label>Phone</label><input id="pp" value="${esc(e.phone||'')}" placeholder="+91 98765 43210"></div>
      <div><button id="ps" style="width:100%">Save Details</button></div>
    </div>
  </div>
  <div class="card"><h3>Change Password</h3><div class="form">
    <div><label>Current password</label><input id="o" type="password" autocomplete="current-password"></div>
    <div><label>New password</label><input id="n1" type="password" autocomplete="new-password"></div>
    <div><label>Confirm new password</label><input id="n2" type="password" autocomplete="new-password"></div>
    <div><button id="pw" style="width:100%">Update Password</button></div>
  </div><div class="err" id="pe2"></div></div>`;
  $('#ps',el).onclick=()=>{e.email=$('#pe',el).value.trim();e.phone=$('#pp',el).value.trim();save();toast('Profile saved')};
  $('#pw',el).onclick=()=>{
    const m=t=>{$('#pe2',el).textContent=t};
    if($('#o',el).value!==me.p)return m('Current password is incorrect.');
    const n=$('#n1',el).value;if(n.length<6)return m('New password must be at least 6 characters.');
    if(n!==$('#n2',el).value)return m('Passwords do not match.');
    me.p=n;save();m('');toast('Password updated');$('#o',el).value=$('#n1',el).value=$('#n2',el).value='';
  };
}

/* ===== Tasks, Helpdesk, Assets, Holidays, Kudos ===== */
const empOpts=()=>db.emps.map(e=>[e.id,e.name]);
const rm=(el,k,fn)=>el.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{db[k]=db[k].filter(x=>x.id!==b.dataset.x);save();fn()});

function tasks(el){
  const S=['To do','Doing','Done'];
  const draw=()=>{
    const L=mine(db.tasks).sort((a,b)=>a.due.localeCompare(b.due));
    el.innerHTML=(isAdminView()?`<div class="card"><h3>Assign a Task</h3><div class="form">
      <div><label>Task</label><input id="tt" placeholder="Task title"></div>
      <div><label>Assign to</label><select id="te">${opts(empOpts(),'')}</select></div>
      <div><label>Due date</label><input id="td" type="date" value="${today()}"></div>
      <div><button id="ta" style="width:100%">Add Task</button></div>
    </div></div>`:'')+
    `<div class="kan">${S.map((s,i)=>{const col=L.filter(t=>t.status===s);return `<div class="col">
      <h4><span>${s}</span><span class="pill">${col.length}</span></h4>
      ${col.map(t=>`<div class="item"><b>${esc(t.title)}</b><div style="color:var(--mut);font-size:12px;margin-top:3px">${esc(ename(t.emp))} &middot; due ${t.due}</div>
        <div class="row" style="margin-top:8px">${i?`<button class="xs ghost" data-mv="${t.id}" data-d="-1">&larr;</button>`:''}${i<2?`<button class="xs ghost" data-mv="${t.id}" data-d="1">&rarr;</button>`:''}${isAdminView()?`<button class="xs danger-soft" data-x="${t.id}">Delete</button>`:''}</div>
      </div>`).join('')}
    </div>`}).join('')}</div>`;
    if(isAdminView())$('#ta',el).onclick=()=>{const t=$('#tt',el).value.trim();if(!t)return toast('Enter a task');db.tasks.push({id:uid(),title:t,emp:$('#te',el).value,due:$('#td',el).value||today(),status:'To do'});save();draw()};
    el.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{const t=db.tasks.find(x=>x.id===b.dataset.mv);t.status=S[S.indexOf(t.status)+ +b.dataset.d];save();draw()});
    rm(el,'tasks',draw);
  };
  draw();
}

function help(el){
  const ST=['Open','In progress','Resolved'];
  const draw=()=>{
    const L=mine(db.tickets).sort((a,b)=>b.date.localeCompare(a.date));
    el.innerHTML=(!isAdminView()?`<div class="card"><h3>Raise a Support Ticket</h3><div class="form">
      <div><label>Category</label><select id="hc">${opts(['IT','HR','Payroll','Facilities','Other'].map(x=>[x,x]),'')}</select></div>
      <div><label>Describe your issue</label><input id="ht" placeholder="e.g. Need VPN access"></div>
      <div><button id="ha" style="width:100%">Submit Ticket</button></div>
    </div></div>`:'')+
    `<div class="card"><h3>${isAdminView()?'All Helpdesk Tickets':'My Tickets'}</h3>${table(['Employee','Date','Category','Issue','Status'],L.map(t=>`<tr>
      <td>${avatar(ename(t.emp))}${esc(ename(t.emp))}</td><td>${t.date}</td><td><span class="pill">${esc(t.cat)}</span></td>
      <td style="white-space:normal">${esc(t.title)}</td>
      <td>${isAdminView()?`<select data-s="${t.id}" style="width:auto">${opts(ST.map(x=>[x,x]),t.status)}</select>`:st(t.status)}</td>
    </tr>`))}</div>`;
    if($('#ha',el))$('#ha',el).onclick=()=>{const t=$('#ht',el).value.trim();if(!t)return toast('Describe the issue');db.tickets.push({id:uid(),emp:me.emp,cat:$('#hc',el).value,title:t,status:'Open',date:today()});save();toast('Ticket submitted');draw()};
    el.querySelectorAll('[data-s]').forEach(s=>s.onchange=()=>{db.tickets.find(x=>x.id===s.dataset.s).status=s.value;save();toast('Ticket status updated');draw()});
  };
  draw();
}

function assets(el){
  const C=['New','Good','Needs repair'];
  const draw=()=>{
    el.innerHTML=`<div class="card"><h3>Add Company Asset</h3><div class="form">
      <div><label>Asset name</label><input id="an" placeholder="e.g. MacBook Pro 14"></div>
      <div><label>Tag / Serial</label><input id="ag" placeholder="LAP-009"></div>
      <div><label>Assigned to</label><select id="ae">${opts(empOpts(),'','Unassigned')}</select></div>
      <div><button id="aa" style="width:100%">Add Asset</button></div>
    </div></div>
    <div class="card"><h3>Company Assets (${db.assets.length})</h3>${table(['Asset','Tag','Assigned To','Condition',''],db.assets.map(a=>`<tr>
      <td><b>${esc(a.name)}</b></td><td><span class="pill">${esc(a.tag)}</span></td>
      <td><select data-o="${a.id}" style="width:auto">${opts(empOpts(),a.emp,'Unassigned')}</select></td>
      <td><select data-c="${a.id}" style="width:auto">${opts(C.map(x=>[x,x]),a.cond)}</select></td>
      <td><button class="sm danger-soft" data-x="${a.id}">Remove</button></td>
    </tr>`))}</div>`;
    $('#aa',el).onclick=()=>{const n=$('#an',el).value.trim();if(!n)return toast('Enter an asset name');db.assets.push({id:uid(),name:n,tag:$('#ag',el).value.trim(),emp:$('#ae',el).value,cond:'New'});save();draw()};
    el.querySelectorAll('[data-o]').forEach(s=>s.onchange=()=>{db.assets.find(x=>x.id===s.dataset.o).emp=s.value;save();toast('Asset reassigned')});
    el.querySelectorAll('[data-c]').forEach(s=>s.onchange=()=>{db.assets.find(x=>x.id===s.dataset.c).cond=s.value;save();toast('Condition updated')});
    rm(el,'assets',draw);
  };
  draw();
}

function hol(el){
  const draw=()=>{
    const L=db.hols.slice().sort((a,b)=>a.date.localeCompare(b.date)),t=today();
    el.innerHTML=(isAdminView()?`<div class="card"><h3>Add Holiday</h3><div class="form">
      <div><label>Holiday name</label><input id="hn" placeholder="e.g. Diwali"></div>
      <div><label>Date</label><input id="hd" type="date"></div>
      <div><button id="ha" style="width:100%">Add Holiday</button></div>
    </div></div>`:'')+
    `<div class="card"><h3>Company Holidays</h3>${table(['Date','Holiday','When',''],L.map(h=>{
      const d=Math.round((new Date(h.date)-new Date(t))/864e5);
      const when=d<0?badge('Passed','mut'):d===0?badge('Today','ok'):badge('In '+d+' days','info');
      return `<tr><td>${h.date}</td><td><b>${esc(h.name)}</b></td><td>${when}</td><td>${isAdminView()?`<button class="sm danger-soft" data-x="${h.id}">Remove</button>`:''}</td></tr>`;
    }))}</div>`;
    if(isAdminView()){$('#ha',el).onclick=()=>{const n=$('#hn',el).value.trim(),d=$('#hd',el).value;if(!n||!d)return toast('Add a name and date');db.hols.push({id:uid(),date:d,name:n});save();draw()};rm(el,'hols',draw)}
  };
  draw();
}

function kudos(el){
  const draw=()=>{
    const L=db.kudos.slice().reverse();
    el.innerHTML=`<div class="card"><h3>Give Someone a Shout-out</h3><div class="form">
      <div><label>Recipient</label><select id="kt">${opts(empOpts().filter(e=>e[0]!==me.emp),'')}</select></div>
      <div><label>Message</label><input id="km" maxlength="140" placeholder="Recognize great work..."></div>
      <div><button id="ks" style="width:100%">Send Kudos</button></div>
    </div></div>
    <div class="card"><h3>Recognition Wall</h3>${L.map(k=>`<div class="list-row">
      <div><b>${esc(ename(k.from))}</b> &rarr; <b>${esc(ename(k.to))}</b><div style="color:var(--mut);margin-top:3px">${esc(k.msg)}</div></div>
      <span class="pill">${k.date}</span>
    </div>`).join('')||'<p style="color:var(--mut)">No kudos yet. Be the first!</p>'}</div>`;
    $('#ks',el).onclick=()=>{const m=$('#km',el).value.trim(),t=$('#kt',el).value;if(!m||!t)return toast('Pick someone and write a message');db.kudos.push({id:uid(),from:me.emp,to:t,msg:m,date:today()});save();toast('Kudos sent');draw()};
  };
  draw();
}

render();
