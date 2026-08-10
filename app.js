const demoProducts=[
{name:"Fresh Apples",category:"Fruits",price:120,unit:"1 kg",image:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80"},
{name:"Bananas",category:"Fruits",price:55,unit:"1 dozen",image:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80"},
{name:"Tomatoes",category:"Vegetables",price:40,unit:"1 kg",image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80"},
{name:"Broccoli",category:"Vegetables",price:80,unit:"500 g",image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=80"},
{name:"Milk",category:"Dairy",price:62,unit:"1 litre",image:"https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80"},
{name:"Eggs",category:"Dairy",price:90,unit:"12 eggs",image:"https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=700&q=80"},
{name:"Rice",category:"Staples",price:75,unit:"1 kg",image:"https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80"},
{name:"Potatoes",category:"Vegetables",price:35,unit:"1 kg",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80"}
];
let products=[...demoProducts],cart=JSON.parse(localStorage.getItem("fcCart")||"[]"),category="All";

async function loadProducts(){
 if(sb){const {data,error}=await sb.from("products").select("*").eq("active",true).order("created_at",{ascending:false});if(!error&&data?.length)products=data}
 renderProducts();
}
function saveCart(){localStorage.setItem("fcCart",JSON.stringify(cart));updateCount()}
function updateCount(){document.getElementById("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0)}
function renderProducts(){
 const q=(document.getElementById("search").value||"").toLowerCase();
 const cats=["All",...new Set(products.map(p=>p.category))];
 document.getElementById("categories").innerHTML=cats.map(c=>`<button class="chip ${c===category?"active":""}" onclick="category='${esc(c)}';renderProducts()">${esc(c)}</button>`).join("");
 const a=products.filter(p=>(category==="All"||p.category===category)&&p.name.toLowerCase().includes(q));
 document.getElementById("productCount").textContent=a.length+" products";
 document.getElementById("products").innerHTML=a.map(p=>`<article class="product"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"><div class="info"><h3>${esc(p.name)}</h3><div class="muted">${esc(p.category)} • ${esc(p.unit||"")}</div><div class="price">₹${Number(p.price).toFixed(0)}</div><button class="add" onclick="addToCart('${esc(p.name)}')">Add to cart</button></div></article>`).join("");
}
function addToCart(name){const p=products.find(x=>x.name===name);if(!p)return;const x=cart.find(x=>x.name===name);x?x.qty++:cart.push({name,qty:1,price:Number(p.price)});saveCart();openCart()}
function openCart(){document.getElementById("cartModal").classList.add("show");drawCart()}
function closeCart(){document.getElementById("cartModal").classList.remove("show")}
function drawCart(){
 let total=0;const box=document.getElementById("cartItems");
 box.innerHTML=cart.map((x,i)=>{const p=products.find(p=>p.name===x.name)||x;total+=Number(p.price)*x.qty;return `<div class="cartRow"><span><b>${esc(x.name)}</b><br><small>₹${p.price} × ${x.qty}</small></span><span class="qty"><button onclick="changeQty(${i},-1)">−</button> ${x.qty} <button onclick="changeQty(${i},1)">+</button></span></div>`}).join("")||"<p>Your cart is empty.</p>";
 document.getElementById("cartTotal").textContent="₹"+total.toFixed(2);
}
function changeQty(i,n){cart[i].qty+=n;if(cart[i].qty<=0)cart.splice(i,1);saveCart();drawCart()}
async function placeWhatsAppOrder(){
 if(!cart.length)return alert("Your cart is empty.");
 const name=document.getElementById("customerName").value.trim(),phone=document.getElementById("customerPhone").value.trim(),address=document.getElementById("customerAddress").value.trim();
 if(!name||!phone||!address)return alert("Please fill name, phone and address.");
 let total=0;const items=cart.map(x=>{const p=products.find(p=>p.name===x.name)||x;total+=Number(p.price)*x.qty;return {product_name:x.name,quantity:x.qty,unit_price:Number(p.price)}});

 if(sb){const {error}=await sb.from("orders").insert({customer_name:name,customer_phone:phone,address,items,total,status:"pending"});if(error)return alert("Order could not be saved. Check Supabase setup.")}
 const text=`New FreshCart Order%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AAddress: ${encodeURIComponent(address)}%0A%0A${items.map(x=>encodeURIComponent(x.product_name)+" x "+x.quantity+" = ₹"+x.unit_price*x.quantity).join("%0A")}%0A%0ATotal: ₹${total}`;
 if(!STORE_WHATSAPP.includes("X"))window.open("https://wa.me/"+STORE_WHATSAPP+"?text="+text,"_blank");else alert("Order saved. Add your WhatsApp number in config.js to enable WhatsApp.");
 cart=[];saveCart();closeCart();
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
loadProducts();updateCount();