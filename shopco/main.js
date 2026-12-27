const asset = (file) => './assets/' + file;
const icon = (file, alt = '') => `<img class="icon" src="${asset(file + '.svg')}" alt="${alt}">`;
const money = n => '$' + Number(n).toFixed(2).replace(/\.00$/, '');
const query = new URLSearchParams(location.search);
const allowedStyles = ['Casual','Formal','Party','Gym'];
const selectedStyle = allowedStyles.includes(query.get('style')) ? query.get('style') : '';
const page = document.body.dataset.page;
const sizes = ['XX-Small','X-Small','Small','Medium','Large','X-Large','XX-Large','3X-Large','4X-Large'];
const palette = ['#00c12b','#f50606','#f5dd06','#f57906','#06caf5','#063af5','#7d06f5','#f506a4','#fff','#000'];
const products = [
 {id:1,name:'T-shirt with Tape Details',price:120,rating:4.5,image:'a1441871b750cedb',type:'T-shirts',color:'Black',style:'Casual'},
 {id:2,name:'Skinny Fit Jeans',price:240,old:260,discount:20,rating:3.5,image:'3a2053626976e6d3',type:'Jeans',color:'Blue',style:'Casual'},
 {id:3,name:'Checkered Shirt',price:180,rating:4.5,image:'07778ce2af4111df',type:'Shirts',color:'Red',style:'Casual'},
 {id:4,name:'Sleeve Striped T-shirt',price:130,old:160,discount:30,rating:4.5,image:'5c121f02a0c60f09',type:'T-shirts',color:'Orange',style:'Casual'},
 {id:5,name:'Vertical Striped Shirt',price:212,old:232,discount:20,rating:5,image:'3d9715583fec1d91',type:'Shirts',color:'Green',style:'Formal'},
 {id:6,name:'Courage Graphic T-shirt',price:145,rating:4,image:'c426b7db56e0dcbb',type:'T-shirts',color:'Orange',style:'Casual'},
 {id:7,name:'Loose Fit Bermuda Shorts',price:80,rating:3,image:'8af1fdc6e14c174c',type:'Shorts',color:'Blue',style:'Gym'},
 {id:8,name:'Faded Skinny Jeans',price:210,rating:4.5,image:'37f3203d875ed458',type:'Jeans',color:'Black',style:'Casual'},
 {id:9,name:'One Life Graphic T-shirt',price:260,old:300,discount:40,rating:4.5,image:'27541020ecb4b715',type:'T-shirts',color:'Olive',style:'Casual',gallery:['27541020ecb4b715','3d0c179817de7fca','a0bdcbf20795398a']},
 {id:10,name:'Gradient Graphic T-shirt',price:145,rating:3.5,image:'76387985aeeb9d78',type:'T-shirts',color:'White',style:'Party'},
 {id:11,name:'Polo with Tipping Details',price:180,rating:4.5,image:'3d7697c1a578e184',type:'T-shirts',color:'Pink',style:'Formal'},
 {id:12,name:'Black Striped T-shirt',price:120,old:150,discount:30,rating:5,image:'0ffb3bdf90d8b19d',type:'T-shirts',color:'Black',style:'Casual'},
 {id:13,name:'Polo with Contrast Trims',price:212,old:242,discount:20,rating:4,image:'e74e89ffe1468504',type:'T-shirts',color:'Blue',style:'Formal'}
];
const getProduct = id => products.find(p=>p.id===Number(id));
const ratingFiles = {3:'ad8cb265ddcd99ce',3.5:'963115b5fac340c4',4:'3fffdd34d1bc4881',4.5:'05592fb434f14a1b',5:'1e8de2c9c547cf9a'};
const stars = r => `<span class="rating">${icon(ratingFiles[r] || ratingFiles[5])}<span>${r.toFixed(1)}<span class="muted">/5</span></span></span>`;
const price = p => `<div class="price"><strong>${money(p.price)}</strong>${p.old?`<del>${money(p.old)}</del><span class="discount">-${p.discount}%</span>`:''}</div>`;
const card = p => `<a class="card" href="product.html?id=${p.id}"><div class="card-photo product-${p.id}"><img src="${asset(p.image+'.png')}" alt="${p.name}" loading="lazy"></div><h3>${p.name}</h3>${stars(p.rating)}${price(p)}</a>`;
const grid = list => list.map(card).join('');
const byIds = ids=>ids.map(getProduct);
function readStore(key, fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}}
function saveStore(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
let cart = readStore('shopco-cart', [{id:10,size:'Large',color:'White',qty:1},{id:3,size:'Medium',color:'Red',qty:1},{id:2,size:'Large',color:'Blue',qty:1}]);
function persistCart(){saveStore('shopco-cart',cart);updateBadge()}
function updateBadge(){const badge=document.querySelector('#cart-count');if(badge)badge.textContent=cart.reduce((s,x)=>s+x.qty,0)||''}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2800)}
function openModal(html){const d=document.querySelector('#modal');d.innerHTML=`<button class="modal-close" aria-label="Close">×</button>${html}`;d.querySelector('.modal-close').onclick=()=>d.close();d.showModal();return d}
function header(){
 document.querySelector('#header').innerHTML=`<div class="promo">Sign up and get 20% off to your first order. <button id="signup">Sign Up Now</button><button id="promo-close" aria-label="Dismiss offer">${icon('7900a186e9cf6ee7')}</button></div>
 <div class="wrapper nav"><button class="mobile-menu icon-btn" aria-label="Menu">${icon('efa492c2176d61de')}</button><a href="index.html" class="logo">SHOP.CO</a>
 <nav><a href="category.html">Shop ${icon('6db7794449f21085')}</a><a href="category.html?sale=1">On Sale</a><a href="category.html?collection=new">New Arrivals</a><a href="index.html#brands">Brands</a></nav>
 <form class="search" action="category.html">${icon('7ec04283c2e03dd6')}<input name="q" placeholder="Search for products..." aria-label="Search for products"></form>
 <div class="nav-icons"><button class="mobile-search icon-btn" aria-label="Search">${icon('a067684e3744e3ae')}</button><a class="cart-link" href="cart.html" aria-label="Cart">${icon('a71b4cc9b0d2216a')}<span id="cart-count"></span></a><button class="icon-btn" id="account" aria-label="Account">${icon('1cc7eeb41b400704')}</button></div></div>`;
 document.querySelector('#promo-close').onclick=()=>document.querySelector('.promo').remove();
 document.querySelector('.mobile-menu').onclick=()=>document.querySelector('nav').classList.toggle('open');
 document.querySelector('.mobile-search').onclick=()=>{document.querySelector('.search').classList.toggle('open');document.querySelector('.search input').focus()};
 document.querySelector('#account').onclick=document.querySelector('#signup').onclick=()=>{const d=openModal('<h2>Your account</h2><p class="muted">Enter your email to try this demo.</p><form id="account-form"><input required type="email" placeholder="Email address"><button class="black-btn">Continue</button></form>');d.querySelector('form').onsubmit=e=>{e.preventDefault();d.close();toast('Demo only — no account was created.')}};
 updateBadge();
}
const footerGroups = [['COMPANY','About','Features','Works','Career'],['HELP','Customer Support','Delivery Details','Terms & Conditions','Privacy Policy'],['FAQ','Account','Manage Deliveries','Orders','Payments'],['RESOURCES','Free eBooks','Development Tutorial','How to - Blog','Youtube Playlist']];
function footer(){
 document.querySelector('#footer').innerHTML=`<div class="wrapper newsletter"><h2>STAY UP TO DATE ABOUT OUR LATEST OFFERS</h2><form id="newsletter"><label>${icon('3b03c7c0c73ce77a')}<input type="email" required placeholder="Enter your email address" aria-label="Email address"></label><button>Subscribe to Newsletter</button></form></div>
 <div class="footer-bg"><div class="wrapper footer-content"><div class="footer-columns"><div class="footer-about"><a class="logo" href="index.html">SHOP.CO</a><p>We have clothes that suits your style and which you’re proud to wear. From women to men.</p><div class="social">${['c934180b992ea197','e5da8b8daad0d22f','32e6768c3b14e208','6672dd2b635b6b28'].map((f,i)=>`<span class="social-icon ${i===1?'solid':''}">${icon(f)}</span>`).join('')}</div></div>${footerGroups.map(g=>`<div><h4>${g[0]}</h4>${g.slice(1).map(x=>`<button class="footer-link" data-info="${x}">${x}</button>`).join('')}</div>`).join('')}</div>
 <div class="footer-bottom"><p>Shop.co © 2000-2023, All Rights Reserved</p><div class="payments">${['76e1fb055bf3c0ef','545545403aa748e3','f6383e20cbc0155e','c75fdd478b9e5c90','61456184c0d27f56'].map(f=>icon(f)).join('')}</div></div></div></div>`;
 document.querySelector('#newsletter').onsubmit=e=>{e.preventDefault();toast('Thanks! Demo subscription received.');e.target.reset()};
 document.querySelectorAll('.footer-link').forEach(b=>b.onclick=()=>openModal(`<h2>${b.textContent}</h2><p>This information page is not included in the demo.</p>`));
}
const reviews = [
 ['Sarah M.',"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to evening wear, every piece I've bought has exceeded my expectations."],
 ['Alex K.',"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."],
 ['James L.',"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."],
 ['Moosa M.',"Great quality and comfortable clothing."]
];
const detailReviews=[
 ['Samantha D.',"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt!",4.5],
 ['Alex M.',"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.",4],
 ['Ethan R.',"This t-shirt is a must-have for anyone who appreciates good design. The minimalist yet stylish pattern caught my eye, and the fit is perfect.",3.5],
 ['Olivia P.',"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear.",4],
 ['Liam K.',"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill.",4],
 ['Ava H.',"I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.",4.5]
];
function reviewCard(r,i,detail=false){return `<article class="review">${icon(ratingFiles[r[2]||5])}<h3>${r[0]} <span class="verified">✓</span></h3><p>“${r[1]}”</p>${detail?`<small>Posted on August ${14+i}, 2023</small>`:''}</article>`}
function home(){
 const styles=[['Casual','bd9301f2feb45cfa'],['Formal','e8ddfb353a4659d3'],['Party','2bf1546f2260efac'],['Gym','20bcfba6a322029f']];
 document.querySelector('#main').innerHTML=`<section class="hero"><div class="wrapper hero-inner"><div class="hero-copy"><h1>FIND CLOTHES THAT MATCHES YOUR STYLE</h1><p>Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</p><a class="black-btn shop-now" href="category.html">Shop Now</a><div class="stats">${[['200+','International Brands'],['2,000+','High-Quality Products'],['30,000+','Happy Customers']].map(s=>`<div><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join('')}</div></div><div class="hero-image"><img class="hero-model" src="${asset('3675315a7f97be59.png')}" alt="Fashion models"><img class="sparkle large" src="${asset('07aa7b6aedfb6777.svg')}" alt=""><img class="sparkle small" src="${asset('b909b509714652d1.svg')}" alt=""></div></div></section>
 <section class="brandbar" id="brands"><div class="wrapper brands">${['6ee2e8bdb84d0aa5','11c98ec0c9bda309','899eca1b53d3cf95','b49cb96e60c5da4d','50658ccd8e73da46'].map((f,i)=>icon(f,['Versace','Zara','Gucci','Prada','Calvin Klein'][i])).join('')}</div></section>
 <section class="wrapper product-section" id="new"><h2>NEW ARRIVALS</h2><div class="product-grid scroll-grid">${grid(byIds([1,2,3,4]))}</div><a class="outline-btn" href="category.html?collection=new">View All</a></section>
 <section class="wrapper product-section top-selling"><h2>TOP SELLING</h2><div class="product-grid scroll-grid">${grid(byIds([5,6,7,8]))}</div><a class="outline-btn" href="category.html?collection=top">View All</a></section>
 <section class="wrapper style-section"><h2>BROWSE BY DRESS STYLE</h2><div class="styles">${styles.map(([name,f])=>`<a class="style-card ${name.toLowerCase()}" href="category.html?style=${name}"><img src="${asset(f+'.png')}" alt=""><strong>${name}</strong></a>`).join('')}</div></section>
 <section class="wrapper happy-section"><div class="section-title"><h2>OUR HAPPY CUSTOMERS</h2><div><button id="prev-review" aria-label="Previous review">${icon('9113cf773b716cec')}</button><button id="next-review" aria-label="Next review">${icon('ebcfcbcfa622ecf6')}</button></div></div><div class="review-carousel">${reviews.map((r,i)=>reviewCard(r,i)).join('')}</div></section>`;
 const carousel=document.querySelector('.review-carousel');document.querySelector('#prev-review').onclick=()=>carousel.scrollBy({left:-410,behavior:'smooth'});document.querySelector('#next-review').onclick=()=>carousel.scrollBy({left:410,behavior:'smooth'});
}
function breadcrumb(...parts){return `<div class="breadcrumb"><a href="index.html">Home</a>${parts.map((x,i)=>`<span>›</span><span>${x}</span>`).join('')}</div>`}
const filterState={type:'',style:selectedStyle,color:'',size:'',min:0,max:300};
const colorNames=['Green','Red','Yellow','Orange','Cyan','Blue','Purple','Pink','White','Black'];
function filters(){return `<div class="filter-heading"><h3>Filters</h3><button id="close-filter" aria-label="Close filters">×</button>${icon('1fe3040723398223')}</div>
 <div class="filter-group types">${['T-shirts','Shorts','Shirts','Hoodie','Jeans'].map(t=>`<button data-filter="type" data-value="${t}">${t}<span>›</span></button>`).join('')}</div>
 <div class="filter-group"><h3>Price</h3><label>Minimum <output id="min-value">$0</output><input id="min-price" type="range" min="0" max="300" value="0"></label><label>Maximum <output id="max-value">$300</output><input id="max-price" type="range" min="0" max="300" value="300"></label></div>
 <div class="filter-group"><h3>Colors</h3><div class="colors">${palette.map((c,i)=>`<button class="swatch" style="--swatch:${c}" data-filter="color" data-value="${colorNames[i]}" aria-label="${colorNames[i]}"></button>`).join('')}</div></div>
 <div class="filter-group"><h3>Size</h3><div class="chips">${sizes.map(s=>`<button data-filter="size" data-value="${s}">${s}</button>`).join('')}</div></div>
 <div class="filter-group types"><h3>Dress Style</h3>${['Casual','Formal','Party','Gym'].map(s=>`<button data-filter="style" data-value="${s}">${s}<span>›</span></button>`).join('')}</div>
 <button class="black-btn" id="apply-filter">Apply Filter</button><button class="clear-filters" id="clear-filters">Clear filters</button>`}
function category(){
 const title=query.get('q')?'Search results':query.has('sale')?'On Sale':query.get('collection')==='new'?'New Arrivals':query.get('collection')==='top'?'Top Selling':selectedStyle||'Casual';
 document.querySelector('#main').innerHTML=`<div class="wrapper category-page">${breadcrumb(title)}<div class="category-layout"><aside id="filters" class="filters">${filters()}</aside><section class="catalog"><div class="catalog-head"><h1>${title}</h1><span id="result-count"></span><label class="sort">Sort by: <select id="sort"><option value="popular">Most Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Rating</option></select></label><button id="open-filter" aria-label="Filters">${icon('1fe3040723398223')}</button></div><div class="category-grid" id="catalog"></div><div id="pagination" class="pagination"></div></section></div></div>`;
 let current=1;const perPage=()=>innerWidth<=700?6:9;
 function render(){let list=byIds([10,11,12,2,3,4,5,6,7,1,8,9,13]);
 if(query.get('collection')==='new')list=byIds([1,2,3,4]);if(query.get('collection')==='top')list=byIds([5,6,7,8]);if(query.has('sale'))list=list.filter(p=>p.old);
 const term=(query.get('q')||'').toLowerCase();list=list.filter(p=>p.name.toLowerCase().includes(term)&&(!filterState.type||p.type===filterState.type)&&(!filterState.style||p.style===filterState.style)&&(!filterState.color||p.color===filterState.color)&&(!filterState.size||['Small','Medium','Large','X-Large'].includes(filterState.size))&&p.price>=filterState.min&&p.price<=filterState.max);
 const sort=document.querySelector('#sort').value;if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);
 const total=Math.max(1,Math.ceil(list.length/perPage()));current=Math.min(current,total);const start=(current-1)*perPage();
 document.querySelector('#result-count').textContent=list.length?`Showing ${start+1}-${Math.min(start+perPage(),list.length)} of ${list.length} Products`:'0 Products';
 document.querySelector('#catalog').innerHTML=list.length?grid(list.slice(start,start+perPage())):'<p>No products match your filters.</p>';
 document.querySelector('#pagination').innerHTML=`<button data-page="${current-1}" ${current===1?'disabled':''}>← Previous</button><div>${Array.from({length:total},(_,i)=>`<button data-page="${i+1}" class="${current===i+1?'active':''}">${i+1}</button>`).join('')}</div><button data-page="${current+1}" ${current===total?'disabled':''}>Next →</button>`;
 document.querySelectorAll('[data-page]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{current=Number(b.dataset.page);render();document.querySelector('.catalog').scrollIntoView({behavior:'smooth'})}})}
 const aside=document.querySelector('#filters');
 function updateSelected(){aside.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('selected',filterState[b.dataset.filter]===b.dataset.value))}
 aside.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{let k=b.dataset.filter;filterState[k]=filterState[k]===b.dataset.value?'':b.dataset.value;updateSelected()});
 ['min','max'].forEach(k=>{const input=document.querySelector('#'+k+'-price');input.oninput=()=>{filterState[k]=Number(input.value);document.querySelector('#'+k+'-value').textContent=money(input.value)}});
 document.querySelector('#apply-filter').onclick=()=>{if(filterState.min>filterState.max){toast('Minimum price must be below maximum.');return}current=1;render();aside.classList.remove('open')};
 document.querySelector('#clear-filters').onclick=()=>{Object.assign(filterState,{type:'',style:'',color:'',size:'',min:0,max:300});['min','max'].forEach(k=>{document.querySelector('#'+k+'-price').value=filterState[k];document.querySelector('#'+k+'-value').textContent=money(filterState[k])});updateSelected();current=1;render()};
 document.querySelector('#open-filter').onclick=()=>aside.classList.add('open');document.querySelector('#close-filter').onclick=()=>aside.classList.remove('open');document.querySelector('#sort').onchange=()=>{current=1;render()};updateSelected();render();window.addEventListener('resize',render);
}
function quantity(num, key=''){return `<div class="quantity" data-key="${key}"><button data-change="-1" aria-label="Decrease quantity">−</button><span>${num}</span><button data-change="1" aria-label="Increase quantity">+</button></div>`}
function product(){
 const p=getProduct(query.get('id'))||getProduct(9), images=p.gallery||[p.image];
 let qty=1,size='Large',color=p.color,all=false,addedReviews=[];
 document.querySelector('#main').innerHTML=`<div class="wrapper product-page">${breadcrumb('Shop','Men',p.type)}<div class="product-layout"><div class="gallery"><div class="thumbs">${images.map((f,i)=>`<button class="${i===0?'selected':''}" data-image="${f}"><img src="${asset(f+'.png')}" alt="Product view ${i+1}"></button>`).join('')}</div><div class="big-photo"><img id="big-img" src="${asset(p.image+'.png')}" alt="${p.name}"></div></div><div class="product-info"><h1>${p.name.toUpperCase()}</h1>${stars(p.rating)}${price(p)}<p>${p.id===9?"This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.":"Explore this piece from our collection. Choose your preferred size and color before adding it to your cart."}</p><div class="info-group"><p>Select Colors</p><div class="colors">${['#4f4631','#314f4a','#31344f'].map((c,i)=>`<button class="swatch ${i===0?'selected':''}" data-color="${[p.color,'Green','Navy'][i]}" style="--swatch:${c}" aria-label="${[p.color,'Green','Navy'][i]}"></button>`).join('')}</div></div><div class="info-group"><p>Choose Size</p><div class="chips">${['Small','Medium','Large','X-Large'].map(s=>`<button data-size="${s}" class="${s===size?'selected':''}">${s}</button>`).join('')}</div></div><div class="purchase">${quantity(qty)}<button id="add-cart" class="black-btn">Add to Cart</button></div></div></div>
 <div class="tabs"><button data-tab="details">Product Details</button><button data-tab="reviews" class="active">Rating & Reviews</button><button data-tab="faq">FAQs</button></div><section id="tab-panel"></section><section class="product-section related"><h2>YOU MIGHT ALSO LIKE</h2><div class="product-grid scroll-grid">${grid(byIds([13,10,11,12]))}</div></section></div>`;
 document.querySelectorAll('[data-image]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-image]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');document.querySelector('#big-img').src=asset(b.dataset.image+'.png')});
 ['size','color'].forEach(k=>document.querySelectorAll('[data-'+k+']').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-'+k+']').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');if(k==='size')size=b.dataset.size;else color=b.dataset.color}));
 document.querySelectorAll('.quantity button').forEach(b=>b.onclick=()=>{qty=Math.max(1,qty+Number(b.dataset.change));document.querySelector('.quantity span').textContent=qty});
 document.querySelector('#add-cart').onclick=()=>{const item=cart.find(x=>x.id===p.id&&x.size===size&&x.color===color);if(item)item.qty+=qty;else cart.push({id:p.id,size,color,qty});persistCart();toast('Added to your cart')};
 const panel=document.querySelector('#tab-panel');
 function showTab(tab){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));if(tab==='details'){panel.innerHTML='<div class="simple-panel"><h3>Product Details</h3><p>Comfortable everyday clothing with a graphic design. See available sizes and colors above.</p></div>';return}if(tab==='faq'){panel.innerHTML='<div class="simple-panel"><details><summary>How do I choose a size?</summary><p>Choose one of the available sizes before adding this item to the cart.</p></details><details><summary>Can I change my order?</summary><p>You can change the quantity or remove items from your demo cart.</p></details></div>';return}const list=[...addedReviews,...detailReviews];panel.innerHTML=`<div class="reviews-head"><h3>All Reviews <small>(${list.length})</small></h3><div><select id="review-sort"><option>Latest</option><option>Highest rated</option></select><button class="black-btn" id="write-review">Write a Review</button></div></div><div class="reviews-grid" id="reviews-list">${list.map((r,i)=>reviewCard(r,i,true)).join('')}</div><button id="more-review" class="outline-btn">Load More Reviews</button>`;document.querySelector('#review-sort').onchange=e=>{let sorted=e.target.selectedIndex?[...list].sort((a,b)=>b[2]-a[2]):list;document.querySelector('#reviews-list').innerHTML=sorted.map((r,i)=>reviewCard(r,i,true)).join('')};document.querySelector('#more-review').onclick=()=>{all=!all;document.querySelector('.reviews-grid').classList.toggle('expanded',all);toast(all?'All demo reviews are displayed.':'Showing default reviews.')};document.querySelector('#write-review').onclick=()=>{const d=openModal('<h2>Write a Review</h2><form id="review-form"><input name="name" required placeholder="Your name"><select name="rating"><option>5</option><option>4</option><option>3</option></select><textarea name="review" required placeholder="Your review"></textarea><button class="black-btn">Submit Review</button></form>');d.querySelector('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);const safe=t=>String(t).replace(/[&<>"\']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));addedReviews.unshift([safe(f.get('name')),safe(f.get('review')),Number(f.get('rating'))]);d.close();showTab('reviews');toast('Review added to this demo')}}}
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));showTab('reviews');
}
function cartPage(){
 let discount=.2;
 document.querySelector('#main').innerHTML=`<div class="wrapper cart-page">${breadcrumb('Cart')}<h1>YOUR CART</h1><div class="cart-layout"><section class="cart-items" id="cart-items"></section><aside class="summary" id="summary"></aside></div></div>`;
 function render(){
 cart=cart.filter(x=>getProduct(x.id));const subtotal=cart.reduce((s,x)=>s+getProduct(x.id).price*x.qty,0),delivery=cart.length?15:0,off=subtotal*discount;
 document.querySelector('#cart-items').innerHTML=cart.length?cart.map((x,i)=>{let p=getProduct(x.id);return `<article class="cart-item"><a href="product.html?id=${p.id}" class="cart-photo"><img src="${asset(p.image+'.png')}" alt="${p.name}"></a><div class="cart-desc"><h3>${p.name}</h3><div>Size: <span>${x.size}</span></div><div>Color: <span>${x.color}</span></div><strong>${money(p.price)}</strong></div><div class="cart-actions"><button class="remove" data-remove="${i}" aria-label="Remove ${p.name}">${icon('7be5ab70f01e150c')}</button>${quantity(x.qty,i)}</div></article>`}).join(''):'<div class="empty-cart"><h2>Your cart is empty</h2><a href="category.html" class="black-btn">Continue Shopping</a></div>';
 document.querySelector('#summary').innerHTML=`<h2>Order Summary</h2><div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-row"><span>Discount (-${discount*100}%)</span><strong class="red">-${money(off)}</strong></div><div class="summary-row"><span>Delivery Fee</span><strong>${money(delivery)}</strong></div><div class="summary-row total"><span>Total</span><strong>${money(subtotal-off+delivery)}</strong></div><form id="coupon"><label>${icon('fbb2c8dc9e2f466c')}<input placeholder="Add promo code" aria-label="Promo code"></label><button class="black-btn">Apply</button></form><button class="black-btn checkout" ${cart.length?'':'disabled'}>Go to Checkout ${icon('ae6581de87f3544c')}</button>`;
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.remove),1);persistCart();render()});
 document.querySelectorAll('.quantity button').forEach(b=>b.onclick=()=>{const x=cart[Number(b.parentElement.dataset.key)];x.qty=Math.max(1,x.qty+Number(b.dataset.change));persistCart();render()});
 document.querySelector('#coupon').onsubmit=e=>{e.preventDefault();if(e.target.querySelector('input').value.trim().toUpperCase()==='SHOP20'){discount=.2;render();toast('SHOP20 applied — 20% discount')}else toast('Unknown promo code. Try SHOP20.')};
 document.querySelector('.checkout').onclick=()=>openModal('<h2>Checkout</h2><p>This is a frontend demo. No payment will be processed.</p>');
 }
 render();
}
header();footer();
if(page==='index')home();else if(page==='category')category();else if(page==='product')product();else if(page==='cart')cartPage();
