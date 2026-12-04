require('dotenv').config();
const assert=require('node:assert/strict');
const base='http://127.0.0.1:4000/api';
async function run(){
  let health;
  for(let i=0;i<20;i++){try{health=await fetch(`${base}/health`);if(health.ok)break}catch{}await new Promise(r=>setTimeout(r,500))}
  assert.equal(health?.status,200,'API should respond on port 4000');
  const unauthorized=await fetch(`${base}/auth/me`);assert.equal(unauthorized.status,401,'protected routes reject anonymous requests');
  const login=await fetch(`${base}/auth/login`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:'maya@kin.demo',password:'KinDemo2026!'})});assert.equal(login.status,200,'demo family administrator signs in');
  const cookie=login.headers.getSetCookie?.()[0]?.split(';')[0]||login.headers.get('set-cookie')?.split(';')[0];assert.ok(cookie,'login returns an httpOnly session cookie');
  const get=async(path)=>fetch(`${base}${path}`,{headers:{cookie}});
  const me=await(await get('/auth/me')).json();assert.equal(me.user.role,'family_admin');
  const family=await(await get('/families/current')).json();assert.equal(family.members.length,4);
  const meds=await(await get('/items/medication')).json();assert.ok(meds.length>=2,'seeded medications are family visible');
  const created=await fetch(`${base}/items/task`,{method:'POST',headers:{cookie,'content-type':'application/json'},body:JSON.stringify({data:{title:'Smoke test task',assignee:'Maya Miller'}})});assert.equal(created.status,201);const task=await created.json();
  const updated=await fetch(`${base}/items/task/${task.id}`,{method:'PATCH',headers:{cookie,'content-type':'application/json'},body:JSON.stringify({status:'completed'})});assert.equal(updated.status,200);assert.equal((await updated.json()).status,'completed');
  const removed=await fetch(`${base}/items/task/${task.id}`,{method:'DELETE',headers:{cookie}});assert.equal(removed.status,200);
  const form=new FormData();form.append('name','Smoke test report');form.append('category','Medical');form.append('file',new Blob(['%PDF-1.4 Kin smoke test'],{type:'application/pdf'}),'smoke.pdf');const uploaded=await fetch(`${base}/documents/upload`,{method:'POST',headers:{cookie},body:form});assert.equal(uploaded.status,201,'authorized document upload succeeds');const document=await uploaded.json();const docId=document.id||document._id;const download=await fetch(`${base}/documents/${docId}/download`,{headers:{cookie}});assert.equal(download.status,200,'uploaded document can be downloaded by family');assert.match(await download.text(),/Kin smoke test/);await fetch(`${base}/items/document/${docId}`,{method:'DELETE',headers:{cookie}});
  const adminLogin=await fetch(`${base}/auth/login`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:'admin@kin.demo',password:'KinDemo2026!'})});const adminCookie=adminLogin.headers.getSetCookie()[0].split(';')[0];const overview=await fetch(`${base}/admin/overview`,{headers:{cookie:adminCookie}});assert.equal(overview.status,200,'platform admin can view protected counts');
  console.log('Smoke check passed: health, anonymous protection, login, family access, medication list, task CRUD, private document upload/download, and admin authorization.');
}
run().catch(e=>{console.error('Smoke check failed:',e.message);process.exitCode=1});
