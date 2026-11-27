import React,{useState,useEffect} from 'react'
import {IMG} from './images'
import {WA,PROPS,EXPS,POSTS,MQ,GAL,DET} from './data'

function useHash(){const g=()=>location.hash.slice(1)||"home";const[h,s]=useState(g());useEffect(()=>{const f=()=>{s(g());window.scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);return h}
const wa=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
const Ph=({k,c="",label})=>IMG[k]?(<img className="ph" src={IMG[k]} alt={label} loading="lazy"/>):(<div className={"ph "+c}>{label} · add photo</div>);
const Btn=({m,children,cls=""})=>(<a className={"btn "+cls} href={wa(m)} target="_blank" rel="noopener">{children}</a>);

function Header({page}){
 const[o,setO]=useState(false);const L=[["home","Home"],["properties","Properties"],["experiences","Experiences"],["gallery","Gallery"],["blog","Blog"],["contact","Book"]];
 const cur=page.startsWith("post-")?"blog":page.startsWith("property-")?"properties":page;
 return (<header><div className="wrap bar"><a className="logo" href="#home">Wild Water Creek</a>
 <button className="burger" onClick={()=>setO(!o)} aria-label="Menu">{o?"✕":"☰"}</button>
 <nav className={o?"open":""} onClick={()=>setO(false)}>{L.map(([k,v])=>(<a key={k} href={"#"+k} className={cur===k?"on":""}>{v}</a>))}</nav></div></header>)}

function PropCard({p}){return (<article className="pc"><Ph k={p.img} c={p.c} label={p.name}/><div className="ov"><span className="tag">📍 {p.place}</span><h3 style={{fontSize:"1.8rem"}}>{p.name}</h3><p>{p.text}</p><div>{p.tags.map(t=>(<span className="tag" key={t}>{t}</span>))}</div><div className="row" style={{margin:"6px 0 0"}}><a className="btn" href={"#property-"+p.id}>View details →</a><Btn m={"Hi! I’d like to book "+p.name+"."} cls="ghost">WhatsApp</Btn></div></div></article>)}
const Exp=({e})=>(<div className="card bc" style={e.img?{backgroundImage:`linear-gradient(to top,rgba(4,17,12,.88),rgba(4,17,12,.15) 70%),url(${IMG[e.img]})`,backgroundSize:"cover",backgroundPosition:"center",minHeight:340}:null}><div className="ico">{e.i}</div><h3>{e.t}</h3><p className="mute" style={{margin:0}}>{e.d}</p></div>);
const PostCard=({p})=>(<a href={"#post-"+p.id} className="card"><Ph k={p.i} c="c" label={p.tag}/><div className="pad"><span className="tag">{p.tag} · {p.min} min read</span><h3>{p.t}</h3><p className="mute" style={{margin:0}}>{p.ex}</p></div></a>);

function Home(){return (<div>
<div className="hero">{IMG.hero&&(<img className="bg" src={IMG.hero} alt="Wild Water Creek river"/>)}<div className="wrap">
 <span className="pill">🌊 Two retreats · One river spirit</span>
 <h1 style={{marginTop:14}}>Heaven for <span className="grad">anglers</span>,<br/>in the Himalayan foothills.</h1>
 <p>Golden Mahseer fishing, Goonch expeditions, trekking and birding at Wild Water Creek, Bhikiyasain and Pancheshwar.</p>
 <div className="row"><Btn m="Hi! I’d like to plan a trip to Wild Water Creek.">Book on WhatsApp</Btn><a className="btn ghost" href="#properties">Explore properties</a></div><div><span className="pill">🎣 Golden Mahseer</span><span className="pill">🐟 Goonch</span><span className="pill">🥾 Trekking</span><span className="pill">🦜 Birding</span></div></div></div>
<div className="mq"><div className="mqi">{[...MQ,...MQ].map((x,i)=>(<span key={i}>{x}</span>))}</div></div>
<section><div className="wrap"><div className="stats"><div><b>2</b>Riverside properties</div><div><b>5+</b>Outdoor experiences</div><div><b>Mahseer</b>&amp; Goonch</div><div><b>All year</b>Guided trips</div></div></div></section>
<section><div className="wrap"><div className="eyebrow">Our properties</div><h2>Choose your <span className="grad">river</span></h2><div className="grid">{PROPS.map(p=>(<PropCard key={p.id} p={p}/>))}</div></div></section>
<section><div className="wrap"><div className="split"><Ph k="mahseer" c="b" label="Golden Mahseer"/><div><div className="eyebrow">Signature experience</div><h2>Golden Mahseer at Wild Water Creek</h2><p className="mute">Cold, fast, clean water and a fish that tests every angler. Our guides know the pools, the timing and the techniques, and we support responsible catch-and-release.</p><a className="btn line" href="#experiences">All experiences</a></div></div></div></section>
<section><div className="wrap"><div className="band"><h2>Ready for the river?</h2><p>Tell us your dates and group size. We’ll reply on WhatsApp with availability and a custom plan.</p><Btn m="Hi! Please share availability and rates.">Chat on WhatsApp</Btn></div></div></section>
<section><div className="wrap"><div className="eyebrow">From the journal</div><h2>Stories from the <span className="grad">water</span></h2><div className="grid">{POSTS.slice(0,3).map(p=>(<PostCard key={p.id} p={p}/>))}</div></div></section><Strip/></div>)}

const Properties=()=>(<section><div className="wrap"><div className="eyebrow">Properties</div><h2>Two retreats, two rivers</h2><p className="mute" style={{maxWidth:620}}>Whether you want a calm family escape or a hard-core expedition base, there is a Wild Water Creek for you.</p><div className="grid">{PROPS.map(p=>(<PropCard key={p.id} p={p}/>))}</div></div></section>);
const Experiences=()=>(<section><div className="wrap"><div className="eyebrow">Experiences</div><h2>More than fishing</h2><div className="bento" style={{marginBottom:48}}>{EXPS.map(e=>(<Exp key={e.t} e={e}/>))}</div>
<div className="split rev"><Ph k="goonch" c="b" label="Goonch Expedition"/><div><h3>Goonch Expedition at Wild Water Creek</h3><p className="mute">Multi-day trips built around the river’s giants, with guides, tackle advice and riverside stays at Pancheshwar.</p><Btn m="Hi! I’m interested in the Goonch Expedition.">Ask about expeditions</Btn></div></div></div></section>);
const Blog=()=>(<section><div className="wrap"><div className="eyebrow">Journal</div><h2>Angling, trails and wildlife</h2><div className="grid">{POSTS.map(p=>(<PostCard key={p.id} p={p}/>))}</div></div></section>);
function Post({id}){const p=POSTS.find(x=>x.id===id);if(!p)return (<Blog/>);
 return (<section><div className="wrap post"><a href="#blog" className="mute">← All stories</a><div className="eyebrow" style={{marginTop:18}}>{p.tag} · {p.min} min read</div><h1 style={{fontSize:"clamp(2rem,6vw,3rem)"}}>{p.t}</h1><Ph k={p.i} c="c" label={p.tag}/><div style={{marginTop:24}}>{[...p.b,...(p.x||[])].map((x,i)=>(<p key={i}>{x}</p>))}</div>{p.k&&(<div className="card pad" style={{margin:"8px 0"}}><h3>Quick tips</h3><ul className="gl">{p.k.map(t=>(<li key={t}>{t}</li>))}</ul></div>)}
 <h3 style={{marginTop:40}}>Keep reading</h3><div className="grid">{POSTS.filter(x=>x.id!==p.id).slice(0,2).map(x=>(<PostCard key={x.id} p={x}/>))}</div><div className="band" style={{marginTop:30}}><h3>Plan your own trip</h3><Btn m={"Hi! I read “"+p.t+"” and want to plan a trip."}>Book on WhatsApp</Btn></div></div></section>)}
function Contact(){const[f,s]=useState({n:"",p:"Wild Water Creek Bhikiyasain",d:"",g:"2"});const u=k=>e=>s({...f,[k]:e.target.value});
 const go=e=>{e.preventDefault();window.open(wa(`Hi! I’m ${f.n||"a guest"}. I’d like to book ${f.p} around ${f.d||"flexible dates"} for ${f.g} guest(s).`),"_blank")};
 return (<section><div className="wrap"><div className="split"><div><div className="eyebrow">Book your stay</div><h2>Plan your trip on WhatsApp</h2><p className="mute">Fill in the details and we’ll open WhatsApp with your message ready. Our team replies with availability, rates and a custom plan.</p><p>📍 Bhikiyasain, Almora<br/>📍 Pancheshwar, Champawat<br/>Uttarakhand, India</p></div>
 <form className="card pad" onSubmit={go}><input placeholder="Your name" value={f.n} onChange={u("n")}/><select value={f.p} onChange={u("p")}>{PROPS.map(p=>(<option key={p.id}>{p.name}</option>))}</select><div className="two"><input type="date" value={f.d} onChange={u("d")} aria-label="Date"/><input type="number" min="1" value={f.g} onChange={u("g")} aria-label="Guests"/></div><button className="btn" type="submit">Send on WhatsApp</button></form></div></div></section>)}

function Gallery(){const[f,setF]=useState("All");const[o,setO]=useState(null);const x0=React.useRef(0);
 const L=f==="All"?GAL:GAL.filter(g=>g[1]===f),n=L.length,go=d=>setO(i=>(i+d+n)%n);
 useEffect(()=>{if(o===null)return;const k=e=>{if(e.key==="Escape")setO(null);if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)};addEventListener("keydown",k);document.body.style.overflow="hidden";return()=>{removeEventListener("keydown",k);document.body.style.overflow=""}},[o===null,f]);
 const g=o!==null&&L[o];
 return (<section><div className="wrap"><div className="eyebrow">Gallery</div><h2>Life at the <span className="grad">creek</span></h2><p className="mute">Big fish, quiet mornings and campfire evenings. Tap any photo to view it full screen.</p>
 <div className="chips">{["All","Goonch","Mahseer","Pancheshwar","Bhikiyasain","Scenery"].map(c=>(<button key={c} className={f===c?"on":""} onClick={()=>{setF(c);setO(null)}}>{c}</button>))}</div>
 <div className="mas">{L.map((x,i)=>(<button className="gi" key={x[0]} onClick={()=>setO(i)}><img src={IMG[x[0]]} alt={x[2]} loading="lazy"/><span>{x[2]}</span></button>))}</div></div>
 {g&&(<div className="lb" onClick={()=>setO(null)} onTouchStart={e=>{x0.current=e.touches[0].clientX}} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-x0.current;if(Math.abs(d)>50)go(d<0?1:-1)}}>
 <img src={IMG[g[0]]} alt={g[2]} onClick={e=>e.stopPropagation()}/><p>{g[2]} · {o+1}/{n}</p>
 <button className="x" aria-label="Close" onClick={()=>setO(null)}>✕</button><button className="pv" aria-label="Previous" onClick={e=>{e.stopPropagation();go(-1)}}>‹</button><button className="nx" aria-label="Next" onClick={e=>{e.stopPropagation();go(1)}}>›</button></div>)}</section>)}
const Strip=()=>(<section><div className="wrap"><div className="eyebrow">Moments at the creek</div><h2>Where the river <span className="grad">tells the story</span></h2><p className="mute">Big fish, quiet mornings and campfire evenings, all by the water.</p></div><div className="sc">{["goonch3","mahseer","ptent","bhill","mah4","fire"].map(k=>(<a href="#gallery" key={k}><img src={IMG[k]} alt="Wild Water Creek" loading="lazy"/></a>))}</div><div className="wrap" style={{marginTop:20}}><a className="btn" href="#gallery">View full gallery →</a></div></section>);
function Property({id}){const p=PROPS.find(x=>x.id===id),d=DET[id];if(!p||!d)return (<Properties/>);const o=PROPS.find(x=>x.id!==id);const m="Hi! I’d like to book "+p.name+".";
 return (<div><div className="pb"><Ph k={d.bnr} c={p.c} label={p.name}/><div className="pbt wrap"><a className="pill" href="#properties">← All properties</a><h1 style={{fontSize:"clamp(2.2rem,8vw,4rem)",marginTop:14}}>{p.name}</h1><p>📍 {p.place}</p><Btn m={m}>Book on WhatsApp</Btn></div></div>
 <section><div className="wrap"><div className="split" style={{alignItems:"start"}}><div><div className="eyebrow">Overview</div>{d.over.map((t,i)=>(<p key={i}>{t}</p>))}<div>{p.tags.map(t=>(<span className="tag" key={t}>{t}</span>))}</div></div>
 <div className="card pad"><h3>Good to know</h3><ul className="gl">{d.good.map(t=>(<li key={t}>{t}</li>))}</ul><h3 style={{marginTop:20}}>Things to do</h3><ul className="gl">{d.acts.map(t=>(<li key={t}>{t}</li>))}</ul></div></div></div></section>
 <section style={{paddingTop:0}}><div className="wrap"><h2>What you’ll find</h2><div className="grid">{d.feat.map(f=>(<Exp key={f[1]} e={{i:f[0],t:f[1],d:f[2]}}/>))}</div></div></section>
 <section style={{paddingTop:0}}><div className="wrap"><h2>Photos</h2><div className="mas">{d.gal.map(k=>(<a className="gi" key={k} href="#gallery"><img src={IMG[k]} alt={p.name} loading="lazy"/></a>))}</div></div></section>
 <section style={{paddingTop:0}}><div className="wrap"><div className="band"><h2>Ready to book {p.name.replace("Wild Water Creek ","")}?</h2><p>Share your dates and group size. We’ll reply with availability, rates and a plan.</p><Btn m={m}>Chat on WhatsApp</Btn><p style={{marginTop:22}}><a href={"#property-"+o.id} style={{textDecoration:"underline"}}>Also explore {o.name} →</a></p></div></div></section></div>)}
function Footer(){return (<footer><div className="wrap grid"><div><div className="logo" style={{color:"#fff"}}>Wild Water Creek</div><p style={{opacity:.75}}>Angling, trekking and birding retreats in Uttarakhand.</p></div><div><b>Explore</b><a href="#properties">Properties</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a><a href="#blog">Blog</a></div><div><b>Book</b><a href={wa("Hi!")} target="_blank" rel="noopener">WhatsApp us</a><a href="#contact">Booking form</a></div></div><div className="wrap" style={{opacity:.6,fontSize:".85rem",marginTop:24}}>© 2026 Wild Water Creek. All rights reserved.</div></footer>)}

function App(){const h=useHash();let v;
 if(h.startsWith("post-"))v=(<Post id={h.slice(5)}/>);
 else if(h.startsWith("property-"))v=(<Property id={h.slice(9)}/>);
 else{const C={home:Home,properties:Properties,experiences:Experiences,blog:Blog,contact:Contact,gallery:Gallery}[h]||Home;v=(<C/>)}
 return (<div><Header page={h}/>{v}<Footer/><a className="wa" href={wa("Hi! I’d like to book a stay at Wild Water Creek.")} target="_blank" rel="noopener">💬 Book on WhatsApp</a></div>)}

export default App
