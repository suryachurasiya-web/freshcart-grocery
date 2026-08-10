async function login(){
 if(!sb)return msg("Add Supabase URL/key in config.js first.");
 const email=document.getElementById("email").value.trim(),password=document.getElementById("password").value;
 const {error}=await sb.auth.signInWithPassword({email,password});
 if(error)return msg(error.message);
 await showDashboard();
}
function msg(x){document.getElementById("loginMsg").textContent=x}
async function logout(){if(sb)await sb.auth.signOut();location.reload()}
async function showDashboard(){
 document.getElementById("loginPanel").hidden=true;document.getElementById("dashboard").hidden=false;loadDashboard();
}
async function loadDashboard(){
 if(!sb)return;
 const [{data:products},{data:orders}]=await Promise.all([
  sb.from("products").select("*").order("created_at",{ascending:false}),
  sb.from("orders").select("*").order("created_at",{ascending:false})
 ]);
 const ps=products||[],os=orders||[];
 document.getElementById("statProducts").textContent=ps.length;
 document.getElementById("statOrders").textContent=os.length;
 document.getElementById("statPending").textContent=os.filter(x=>x.status==="pending").length;
 document.getElementById("statRevenue").textContent="₹"+os.filter(x=>x.status!=="cancelled").reduce((n,x)=>n+Number(x.total||0),0).toFixed(0);
 document.getElementById("productTable").innerHTML=`<table class="table"><tr><th>Product</th><th>Category</th><th>Price</th><th>Active</th><th>Action</th></tr>${ps.map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.category)}</td><td>₹${p.price}</td><td>${p.active?"Yes":"No"}</td><td><button class="secondary" onclick="toggleProduct('${p.id}',${!p.active})">${p.active?"Hide":"Show"}</button></td></tr>`).join("")}</table>`;
 document.getElementById("orderTable").innerHTML=`<table class="table"><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr>${os.map(o=>`<tr><td>${o.id.slice(0,8)}</td><td>${esc(o.customer_name)}<br>${esc(o.customer_phone)}</td><td>₹${Number(o.total).toFixed(0)}</td><td>${esc(o.status)}</td><td><select onchange="updateStatus('${o.id}',this.value)"><option ${o.status==="pending"?"selected":""}>pending</option><option ${o.status==="confirmed"?"selected":""}>confirmed</option><option ${o.status==="delivered"?"selected":""}>delivered</option><option ${o.status==="cancelled"?"selected":""}>cancelled</option></select></td></tr>`).join("")}</table>`;
}
function showProductForm(){document.getElementById("productForm").hidden=false}
function hideProductForm(){document.getElementById("productForm").hidden=true}
async function saveProduct(){
 const p={name:pName.value.trim(),category:pCategory.value.trim(),price:Number(pPrice.value),unit:pUnit.value.trim(),image:pImage.value.trim(),active:true};
 if(!p.name||!p.category||!p.price)return alert("Fill product name, category and price.");
 const {error}=await sb.from("products").insert(p);if(error)return alert(error.message);hideProductForm();loadDashboard();
}
async function toggleProduct(id,active){const {error}=await sb.from("products").update({active}).eq("id",id);if(error)alert(error.message);else loadDashboard()}
async function updateStatus(id,status){const {error}=await sb.from("orders").update({status}).eq("id",id);if(error)alert(error.message);else loadDashboard()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
(async()=>{if(!sb)return;const {data:{session}}=await sb.auth.getSession();if(session)showDashboard()})()