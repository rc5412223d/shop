import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag, Heart, UserRound, Menu, X, Plus, Minus, ArrowRight, SlidersHorizontal, Sparkles, ShieldCheck, Truck, Headphones, Star, Trash2 } from "lucide-react";

type Product = { id:number; name:string; category:string; price:number; oldPrice?:number; rating:number; reviews:number; image:string; badge?:string; description:string };
const products:Product[] = [
  {id:1,name:"極簡無線藍牙耳機",category:"3C 電子",price:1290,oldPrice:1690,rating:4.9,reviews:128,badge:"熱銷",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900&auto=format&fit=crop&q=85",description:"輕巧舒適的無線耳機，清晰音質與穩定連線，日常通勤和工作都適合。"},
  {id:2,name:"城市日常帆布托特包",category:"時尚配件",price:680,rating:4.8,reviews:86,badge:"人氣推薦",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&auto=format&fit=crop&q=85",description:"簡約耐看的日常托特包，容量充足，適合上課、通勤與週末出遊。"},
  {id:3,name:"柔霧陶瓷咖啡杯組",category:"居家生活",price:520,oldPrice:650,rating:4.9,reviews:54,image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=900&auto=format&fit=crop&q=85",description:"溫潤釉色陶瓷杯組，為每天的咖啡時光增添一點儀式感。"},
  {id:4,name:"復古造型桌上檯燈",category:"居家生活",price:1580,rating:4.7,reviews:39,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&auto=format&fit=crop&q=85",description:"為閱讀與工作空間打造舒適光線，造型簡潔、容易搭配。"},
  {id:5,name:"輕量隨行保溫瓶",category:"戶外休閒",price:790,oldPrice:990,rating:4.8,reviews:102,badge:"限時優惠",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&auto=format&fit=crop&q=85",description:"方便攜帶的隨行瓶，適合日常補水與戶外活動。"},
  {id:6,name:"經典休閒運動鞋",category:"時尚配件",price:2280,rating:4.9,reviews:73,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85",description:"百搭休閒鞋款，適合日常穿搭與輕度活動。"},
  {id:7,name:"桌面收納木質架",category:"居家生活",price:890,rating:4.6,reviews:31,image:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900&auto=format&fit=crop&q=85",description:"整理桌面小物，讓工作與生活空間更清爽。"},
  {id:8,name:"便攜式藍牙喇叭",category:"3C 電子",price:1490,oldPrice:1790,rating:4.8,reviews:91,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&auto=format&fit=crop&q=85",description:"小巧外型搭配飽滿音效，在家或外出都能輕鬆享受音樂。"},
];
const categories=["全部商品","3C 電子","時尚配件","居家生活","戶外休閒"];
const money=(n:number)=>new Intl.NumberFormat("zh-TW",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(n);

export default function App(){
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("全部商品");
  const [sort,setSort]=useState("featured");
  const [cart,setCart]=useState<Record<number,number>>(()=>{try{return JSON.parse(localStorage.getItem("shop.cart")||"{}") as Record<number,number>}catch{return {};}});
  const [favorites,setFavorites]=useState<number[]>(()=>{try{return JSON.parse(localStorage.getItem("shop.favorites")||"[]") as number[]}catch{return [];}});
  const [selected,setSelected]=useState<Product|null>(null);
  const [cartOpen,setCartOpen]=useState(false); const [mobileMenu,setMobileMenu]=useState(false); const [mobileSearchOpen,setMobileSearchOpen]=useState(false);
  const [notice,setNotice]=useState("");
  useEffect(()=>{localStorage.setItem("shop.cart",JSON.stringify(cart));},[cart]);
  useEffect(()=>{localStorage.setItem("shop.favorites",JSON.stringify(favorites));},[favorites]);
  const filtered=useMemo(()=>products.filter(p=>(category==="全部商品"||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==="price-low"?a.price-b.price:sort==="price-high"?b.price-a.price:sort==="rating"?b.rating-a.rating:a.id-b.id),[category,query,sort]);
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  const total=products.reduce((s,p)=>s+p.price*(cart[p.id]||0),0);
  const add=(id:number)=>setCart(c=>({...c,[id]:(c[id]||0)+1}));
  const change=(id:number,delta:number)=>setCart(c=>{const n=(c[id]||0)+delta;const next={...c};if(n<=0)delete next[id];else next[id]=n;return next;});
  const toast=(s:string)=>{setNotice(s);window.setTimeout(()=>setNotice(""),2200);};
  return <div className="app">
    <div className="announcement">SHOP 年末選物季｜滿 NT$1,500 享免運優惠 <span>探索本週精選 <ArrowRight size={13}/></span></div>
    <header className="header"><div className="nav-wrap">
      <button className="icon-btn mobile-only" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="開啟選單"><Menu/></button>
      <a className="logo" href="#"><span className="logo-mark">s.</span><span>shop<span className="logo-dot">.</span></span></a>
      <nav className={mobileMenu?"nav-links open":"nav-links"}>{["首頁","探索商品","本週精選","關於 Shop"].map((x,i)=><a key={x} href={i===1?"#products":"#"} onClick={()=>setMobileMenu(false)} className={i===0?"active":""}>{x}</a>)}</nav>
      <div className="nav-actions"><label className="nav-search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}} placeholder="搜尋你想找的商品..." /></label><button className="icon-btn mobile-search-toggle" aria-label="搜尋商品" onClick={()=>setMobileSearchOpen(v=>!v)}><Search/></button><button className="icon-btn" aria-label="收藏" onClick={()=>toast("已收藏的商品會顯示在個人中心（會員功能開發中）")}><Heart/></button><button className="icon-btn" aria-label="會員" onClick={()=>toast("會員中心即將推出")}><UserRound/></button><button className="cart-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>購物車</span>{count>0&&<b>{count}</b>}</button></div>
      <label className={mobileSearchOpen?"mobile-search open":"mobile-search"}><Search size={17}/><input autoFocus={mobileSearchOpen} value={query} onChange={e=>{setQuery(e.target.value);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}} placeholder="搜尋你想找的商品..." /><button type="button" className="icon-btn" aria-label="關閉搜尋" onClick={()=>setMobileSearchOpen(false)}><X size={16}/></button></label>
    </div></header>
    <main>
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> CURATED FOR YOUR EVERYDAY</div><h1>發現你的<br/><em>下一件好物。</em></h1><p>精選生活好物，讓每一次挑選都剛剛好。<br/>從日常所需，到值得收藏的小驚喜。</p><a href="#products" className="primary-btn">開始探索 <ArrowRight size={17}/></a><div className="hero-meta"><div><strong>精選好物</strong><span>用心挑選每件商品</span></div><div><strong>安心購物</strong><span>重視每一次消費體驗</span></div></div></div><div className="hero-visual"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&auto=format&fit=crop&q=90" alt="質感生活選物空間"/><div className="hero-sticker"><span>THE NEW</span><strong>GOOD<br/>FINDS.</strong><small>讓日常更美好</small></div></div></section>
      <section className="benefits"><div><Truck/><span><b>滿額免運</b><small>滿 NT$1,500 即享優惠</small></span></div><div><ShieldCheck/><span><b>安心選購</b><small>重視商品與交易體驗</small></span></div><div><Headphones/><span><b>貼心服務</b><small>提供購物問題協助</small></span></div><div><Star/><span><b>精選好物</b><small>為日常挑選好設計</small></span></div></section>
      <section className="products-section" id="products"><div className="section-heading"><div><div className="eyebrow">SHOP THE COLLECTION</div><h2>探索精選商品<span>．</span></h2><p>找到讓生活更順手、更有質感的好物。</p></div><div className="sort-wrap"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="商品排序"><option value="featured">推薦排序</option><option value="price-low">價格由低至高</option><option value="price-high">價格由高至低</option><option value="rating">評價最高</option></select></div></div>
        <div className="category-row">{categories.map(c=><button key={c} className={category===c?"category active":"category"} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="result-line"><span>共 {filtered.length} 件商品</span>{query&&<button onClick={()=>setQuery("")}>清除搜尋 ×</button>}</div>
        <div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><div className="product-image" onClick={()=>setSelected(p)}><img src={p.image} alt={p.name} loading="lazy"/>{p.badge&&<span className="product-badge">{p.badge}</span>}<button className={favorites.includes(p.id)?"favorite active":"favorite"} aria-label="收藏商品" onClick={e=>{e.stopPropagation();setFavorites(f=>f.includes(p.id)?f.filter(x=>x!==p.id):[...f,p.id]);}}><Heart size={17} fill={favorites.includes(p.id)?"currentColor":"none"}/></button><button className="quick-add" onClick={e=>{e.stopPropagation();add(p.id);toast("已加入購物車");}}>快速加入 <Plus size={15}/></button></div><div className="product-info"><div className="product-category">{p.category}</div><h3 onClick={()=>setSelected(p)}>{p.name}</h3><div className="rating"><Star size={13} fill="currentColor"/>{p.rating}<span>({p.reviews})</span></div><div className="price-line"><strong>{money(p.price)}</strong>{p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div></div></article>)}</div>
        {filtered.length===0&&<div className="empty"><Search size={28}/><h3>找不到符合的商品</h3><p>試試其他關鍵字或商品分類。</p></div>}
      </section>
      <section className="newsletter"><div><div className="eyebrow">STAY IN THE LOOP</div><h2>好物消息，不錯過。</h2><p>訂閱最新選物與優惠消息，讓靈感定期到訪。</p></div><form onSubmit={e=>{e.preventDefault();toast("訂閱功能將於會員系統階段開放");}}><input type="email" placeholder="輸入你的 Email" required/><button>訂閱通知 <ArrowRight size={16}/></button></form></section>
    </main>
    <footer><a className="logo" href="#"><span className="logo-mark">s.</span><span>shop<span className="logo-dot">.</span></span></a><span>© 2026 Shop Marketplace. 讓每一次選物都剛剛好。</span><div><a href="#">購物須知</a><a href="#">隱私權政策</a><a href="#">聯絡我們</a></div></footer>
    {notice&&<div className="toast">{notice}</div>}
    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="detail-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><img src={selected.image} alt={selected.name}/><div className="detail-copy"><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><div className="rating"><Star size={14} fill="currentColor"/>{selected.rating} <span>({selected.reviews} 則評價)</span></div><strong className="detail-price">{money(selected.price)}</strong><p>{selected.description}</p><button className="primary-btn" onClick={()=>{add(selected.id);setSelected(null);toast("已加入購物車");}}>加入購物車 <ShoppingBag size={17}/></button></div></div></div>}
    {cartOpen&&<div className="overlay drawer-overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>購物車 <span>({count})</span></h2><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{count===0?<div className="empty cart-empty"><ShoppingBag size={35}/><h3>購物車目前是空的</h3><p>去探索一些喜歡的商品吧。</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>繼續購物 <ArrowRight size={16}/></button></div>:<><div className="cart-items">{products.filter(p=>cart[p.id]).map(p=><div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><b>{p.name}</b><strong>{money(p.price)}</strong><div className="quantity"><button onClick={()=>change(p.id,-1)}><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)}><Plus size={13}/></button><button className="remove" onClick={()=>setCart(c=>{const n={...c};delete n[p.id];return n;})}><Trash2 size={14}/></button></div></div></div>)}</div><div className="cart-summary"><div><span>商品小計</span><b>{money(total)}</b></div><div><span>運費</span><b>{total>=1500?"免費":"結帳時計算"}</b></div><button className="checkout-btn" onClick={()=>toast("結帳功能將於交易系統階段開放")}>前往結帳 <ArrowRight size={17}/></button><small>目前為展示版本，尚未提供真實付款。</small></div></>}</aside></div>}
  </div>;
}
