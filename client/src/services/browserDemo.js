const DB_KEY='kin-browser-demo-v1';
const SESSION_KEY='kin-browser-demo-user';
const now=Date.now();
const uid=()=>globalThis.crypto?.randomUUID?.()||`demo-${Math.random().toString(36).slice(2)}`;
const sample={
  family:{_id:'family-miller-demo',id:'family-miller-demo',name:'The Miller Family'},
  families:[{_id:'family-miller-demo',id:'family-miller-demo',name:'The Miller Family'}],
  users:[
    {id:'maya-demo',name:'Maya Miller',email:'maya@kin.demo',role:'family_admin',family:'family-miller-demo'},
    {id:'daniel-demo',name:'Daniel Miller',email:'daniel@kin.demo',role:'family_member',family:'family-miller-demo'},
    {id:'parent-demo',name:'Evelyn Miller',email:'parent@kin.demo',role:'parent',family:'family-miller-demo'},
    {id:'caregiver-demo',name:'Jordan Care',email:'Jordan@kin.demo',role:'caregiver',family:'family-miller-demo'},
    {id:'admin-demo',name:'Kin Platform Admin',email:'admin@kin.demo',role:'admin',family:null}
  ],
  members:[
    {_id:'maya-demo',name:'Maya Miller',email:'maya@kin.demo',role:'family_admin',family:'family-miller-demo'},
    {_id:'daniel-demo',name:'Daniel Miller',email:'daniel@kin.demo',role:'family_member',family:'family-miller-demo'},
    {_id:'parent-demo',name:'Evelyn Miller',email:'parent@kin.demo',role:'parent',family:'family-miller-demo'},
    {_id:'caregiver-demo',name:'Jordan Care',email:'Jordan@kin.demo',role:'caregiver',family:'family-miller-demo'}
  ],
  items:{
    parent:[
      {name:'Evelyn Miller',relationship:'Mom',phone:'+1 555 010 0110'},
      {name:'Arthur Miller',relationship:'Dad',phone:'+1 555 010 0111'}
    ],
    medication:[
      {name:'Vitamin D',dosage:'1000 IU',frequency:'Daily',time:'09:00',instructions:'With breakfast'},
      {name:'Blood pressure medicine',dosage:'As prescribed',frequency:'Daily',time:'20:00',instructions:'Follow clinician instructions'}
    ],
    appointment:[{title:'Dr. Patel Â· Annual check-in',location:'Oakwood Family Clinic',date:new Date(now+86400000).toLocaleString()}],
    task:[
      {title:'Pick up groceries',assignee:'Daniel Miller',priority:'Normal',dueDate:'Tomorrow'},
      {title:'Arrange ride to clinic',assignee:'Maya Miller',priority:'High',description:'Confirm pickup time with Mom'}
    ],
    emergencyContact:[
      {name:'Oakwood Family Clinic',relationship:'Primary clinic',phone:'+1 555 010 0120'},
      {name:'Daniel Miller',relationship:'Son',phone:'+1 555 010 0130'}
    ],
    checkIn:[{status:'Doing Well',note:'Had breakfast with the neighbors.'}],
    document:[
      {name:'Care contacts sheet',category:'Care plan',description:'Demo contact list for appointments and day-to-day support. Example content only.',sample:true,originalName:'care-contacts-demo.pdf'},
      {name:'Medication list',category:'Health record',description:'Demo medication checklist. Confirm all medicines with a qualified clinician.',sample:true,originalName:'medication-list-demo.pdf'}
    ],
    provider:[
      {name:'Willow Home Support (Demo)',category:'Home caregiver',location:'Oakwood Â· Demo listing',experience:'6 years',price:'From $28/hr Â· indicative',description:'Fictional sample profile. Availability and credentials are not verified.'},
      {name:'Kindred Companions (Demo)',category:'Companionship',location:'Oakwood Â· Demo listing',experience:'4 years',price:'From $22/hr Â· indicative',description:'Fictional sample profile. Availability and credentials are not verified.'}
    ],
    serviceRequest:[]
  },
  notifications:[
    {user:'maya-demo',title:'Welcome to the family space',message:'This is sample data stored in this browser.',kind:'welcome',read:false,createdAt:new Date(now).toISOString()},
    {user:'maya-demo',title:'Appointment coming up',message:'Dr. Patel Â· Annual check-in is tomorrow.',kind:'appointment',read:false,createdAt:new Date(now-3600000).toISOString()},
    {user:'daniel-demo',title:'Task shared with you',message:'Pick up groceries has been added to family tasks.',kind:'task',read:false,createdAt:new Date(now).toISOString()}
  ]
};
function read(){try{const stored=JSON.parse(localStorage.getItem(DB_KEY));if(stored?.items&&stored?.users){stored.family||=sample.family;stored.families||=[stored.family];stored.members=(stored.members||[]).map(m=>({...m,family:m.family||stored.family._id}));if(!stored.items.document?.length)stored.items.document=sample.items.document.map(data=>{const id=uid();return{id,_id:id,type:'document',family:stored.family._id,createdBy:'maya-demo',data:{...data},status:'active',createdAt:new Date().toISOString()}});localStorage.setItem(DB_KEY,JSON.stringify(stored));return stored}}catch{}const initial=structuredClone(sample);for(const[type,entries]of Object.entries(initial.items))initial.items[type]=entries.map(data=>{const id=uid();return{id,_id:id,type,family:initial.family._id,createdBy:'maya-demo',data,status:'active',createdAt:new Date().toISOString()}});localStorage.setItem(DB_KEY,JSON.stringify(initial));return initial}
function write(db){localStorage.setItem(DB_KEY,JSON.stringify(db))}
function result(data){return Promise.resolve({data})}
function failure(message,status=400){const e=new Error(message);e.response={status,data:{error:message}};return Promise.reject(e)}
function userNow(db){const id=localStorage.getItem(SESSION_KEY);return db.users.find(u=>u.id===id)||null}
function publicUser(user){return user?{...user}:null}
function records(db,type){db.items[type]||=[];return db.items[type]}
function item(type,data,user){const id=uid();return{id,_id:id,type,family:user.family||dbFamily()._id,createdBy:user.id,data,status:data.status||'active',createdAt:new Date().toISOString()}}
function dbFamily(){return read().family}
async function request(method,url,payload){
  const db=read();const path=url.split('?')[0];const parts=path.split('/').filter(Boolean);
  if(parts[0]==='auth'&&parts[1]==='login'&&method==='post'){
    const user=db.users.find(u=>u.email.toLowerCase()===String(payload.email).toLowerCase());
    if(!user||payload.password!=='KinDemo2026!')return failure('Use one of the demo accounts and the password shown on this page.',401);
    localStorage.setItem(SESSION_KEY,user.id);return result({user:publicUser(user)});
  }
  if(parts[0]==='auth'&&parts[1]==='register'&&method==='post'){
    if(db.users.some(u=>u.email.toLowerCase()===payload.email.toLowerCase()))return failure('That email is already registered.',409);
    const user={id:uid(),name:payload.name,email:payload.email,role:'family_member',family:null};db.users.push(user);write(db);localStorage.setItem(SESSION_KEY,user.id);return result({user:publicUser(user)});
  }
  if(parts[0]==='auth'&&parts[1]==='logout'){localStorage.removeItem(SESSION_KEY);return result({ok:true})}
  const user=userNow(db);
  if(parts[0]==='auth'&&parts[1]==='me')return user?result({user:publicUser(user)}):failure('Choose a demo account to enter the app.',401);
  if(!user)return failure('Choose a demo account to enter the app.',401);
  if(parts[0]==='profile'&&method==='get')return result({user:publicUser(user)});
  if(parts[0]==='profile'&&method==='patch'){user.name=payload.name;write(db);return result(publicUser(user))}
  if(parts[0]==='families'&&parts[1]==='current'){const family=db.families.find(f=>(f._id||f.id)===user.family);return result({family:user.family?family||db.family:null,members:user.family?db.members.filter(m=>m.family===user.family):[]})}
  if(parts[0]==='families'&&parts[1]==='members'&&parts[2]){const member=db.members.find(m=>(m._id||m.id)===parts[2]&&m.family===user.family);if(!member)return failure('Family member not found.',404);if(method==='patch'){const adminCount=db.members.filter(m=>m.role==='family_admin'&&m.family===user.family).length;if(member.role==='family_admin'&&payload.role!=='family_admin'&&adminCount<=1)return failure('A family must keep at least one family admin.',409);member.name=payload.name;member.email=payload.email;member.role=payload.role;const inviteRecord=db.invitations?.find(i=>i.id===parts[2]);if(inviteRecord){inviteRecord.name=payload.name;inviteRecord.email=payload.email;inviteRecord.role=payload.role}const userRecord=db.users.find(u=>u.id===parts[2]);if(userRecord){userRecord.name=payload.name;userRecord.email=payload.email;userRecord.role=payload.role}write(db);return result(member)}if(method==='delete'){if(member._id===user.id||member.id===user.id)return failure('You cannot remove your own account from the family.',400);if(member.role==='family_admin'&&db.members.filter(m=>m.role==='family_admin'&&m.family===user.family).length<=1)return failure('A family must keep at least one family admin.',409);db.members=db.members.filter(m=>(m._id||m.id)!==parts[2]);db.invitations=(db.invitations||[]).filter(i=>i.id!==parts[2]);const userRecord=db.users.find(u=>u.id===parts[2]);if(userRecord){userRecord.family=null;userRecord.role='family_member'}write(db);return result({ok:true})}}
  if(parts[0]==='families'&&parts.length===1&&method==='post'){
    const family={id:uid(),_id:null,name:payload.name};family._id=family.id;db.families||=[db.family];db.families.push(family);db.family=family;user.family=family.id;if(user.role!=='admin')user.role='family_admin';let member=db.members.find(m=>(m._id||m.id)===user.id);if(member){member.name=user.name;member.email=user.email;member.role=user.role;member.family=family.id}else db.members.push({_id:user.id,id:user.id,name:user.name,email:user.email,role:user.role,family:family.id});write(db);return result({family,user:publicUser(user)});
  }
  if(parts[0]==='families'&&parts[1]==='invitations'&&method==='post'){
    const token=uid()+uid(),id=uid();db.invitations||=[];db.invitations.push({id,token,name:payload.name,email:payload.email,role:payload.role||'family_member',family:user.family});db.members.push({_id:id,id,name:payload.name,email:payload.email,role:payload.role||'family_member',family:user.family,pending:true});write(db);return result({message:'Demo invite created. Share the token manually.',token,expiresAt:new Date(Date.now()+7*86400000).toISOString()});
  }
  if(parts[0]==='families'&&parts[1]==='accept-invitation'&&method==='post'){
    const invite=db.invitations?.find(i=>i.token===payload.token&&i.email.toLowerCase()===user.email.toLowerCase());if(!invite)return failure('Invitation token is invalid or does not match this account.');user.name=invite.name||user.name;user.family=invite.family;user.role=invite.role;const member=db.members.find(m=>m.family===invite.family&&(m._id===invite.id||m.email.toLowerCase()===user.email.toLowerCase()));if(member){member._id=user.id;member.id=user.id;member.name=user.name;member.pending=false}else db.members.push({_id:user.id,id:user.id,name:user.name,email:user.email,role:user.role,family:user.family});write(db);return result({ok:true,family:user.family,role:user.role});
  }
  if(parts[0]==='admin'&&parts[1]==='overview'){
    if(user.role!=='admin')return failure('Administrator access is required.',403);
    return result({users:db.users.length,families:(db.families||[]).length,providers:records(db,'provider').length,requests:records(db,'serviceRequest').length});
  }
  if(parts[0]==='notifications'){
    if(method==='get')return result(db.notifications.filter(n=>n.user===user.id).map(n=>({...n,_id:n.id||n.kind})));
    if(parts.length===1&&method==='delete'){db.notifications=db.notifications.filter(n=>n.user!==user.id);write(db);return result({ok:true})}
    if(parts[2]==='read'&&method==='patch'){const n=db.notifications.find(x=>(x.id||x.kind)===parts[1]&&x.user===user.id);if(!n)return failure('Notification not found.',404);n.read=true;write(db);return result(n)}
  }
  if(parts[0]==='documents'&&parts[1]==='upload'&&method==='post'){
    const file=payload.get('file');if(!file)return failure('Choose a file first.');if(file.size>1024*1024)return failure('Browser demo uploads are limited to 1 MB.');
    const fileData=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});
    const row=item('document',{name:payload.get('name')||file.name,description:payload.get('description')||'',category:payload.get('category')||'Other',originalName:file.name,fileData},user);records(db,'document').unshift(row);write(db);return result(row);
  }
  if(parts[0]==='items'&&parts.length===2){const type=parts[1];if(method==='get'){const visible=type==='provider'?records(db,type).filter(row=>!row.family||row.family===user.family):records(db,type).filter(row=>user.family?row.family===user.family:row.createdBy===user.id);return result(visible.map(row=>({...row,data:{...row.data}})))}if(method==='post'){const data=payload?.data||payload;const row=item(type,data,user);records(db,type).unshift(row);if(type==='checkIn'||type==='task')db.notifications.unshift({user:user.id,title:type==='checkIn'?'New family check-in':'Task added',message:data.status||data.title||'A family item was added.',kind:uid(),read:false,createdAt:new Date().toISOString()});write(db);return result(row)}}
  if(parts[0]==='items'&&parts.length===3){const[type,id]=parts.slice(1);const rows=records(db,type),index=rows.findIndex(row=>(row.id===id||row._id===id)&&(user.role==='admin'||(user.family?row.family===user.family:row.createdBy===user.id)));if(index<0)return failure('Item not found.',404);if(method==='patch'){rows[index]={...rows[index],...payload,data:{...rows[index].data,...(payload.data||{})}};write(db);return result(rows[index])}if(method==='delete'){const[row]=rows.splice(index,1);write(db);return result({ok:true})}}
  return failure('This action is not available in the browser demo.',404);
}
export const browserDemo={
  demoMode:true,
  get:(url,config)=>request('get',url,config?.params),
  post:(url,data,config)=>request('post',url,data,config),
  patch:(url,data)=>request('patch',url,data),
  delete:(url)=>request('delete',url)
};
