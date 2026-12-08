const items=[
 {name:'Classic Silog',type:'Silog',price:99,emoji:'🍳',desc:'A comforting rice, egg, and savory favorite.'},
 {name:'Spam Musubi',type:'Musubi',price:65,emoji:'🍙',desc:'Savory, satisfying, and easy to take along.'},
 {name:'Chicken Silog',type:'Silog',price:115,emoji:'🍗',desc:'A hearty meal for your busy day.'},
 {name:'Tuna Musubi',type:'Musubi',price:70,emoji:'🍣',desc:'A tasty handheld bite with a little twist.'},
 {name:'Iced Tea',type:'Drinks',price:35,emoji:'🧋',desc:'A cool sip to go with your lunch.'},
 {name:'Garlic Rice Bowl',type:'Silog',price:89,emoji:'🍚',desc:'Simple, warm, and full of flavor.'}
];
let cart=0,category='All';const products=document.querySelector('#products');
function render(){products.innerHTML='';items.filter(x=>category==='All'||x.type===category).forEach(x=>{const card=document.createElement('article');card.className='product';card.innerHTML=`<div class="product-art" aria-hidden="true">${x.emoji}</div><h3>${x.name}</h3><p>${x.desc}</p><div class="product-bottom"><strong>₱${x.price}</strong><button type="button">Add +</button></div>`;card.querySelector('button').addEventListener('click',()=>{cart++;document.querySelector('#cart-count').textContent=cart;const toast=document.querySelector('#toast');toast.textContent=x.name+' added to your sample box!';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1600)});products.append(card)})}
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>x.classList.toggle('active',x===b));render()}));
document.querySelector('#cart-button').addEventListener('click',()=>{const toast=document.querySelector('#toast');toast.textContent=`You have ${cart} item(s) in your sample box. Checkout is not connected.`;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)});
render();
