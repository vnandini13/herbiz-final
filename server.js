import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {PRODUCTS,CATEGORIES} from './public/products.js';

const app=express(), sessions=new Map(), hits=new Map();
const users=existsSync('users.json')?JSON.parse(readFileSync('users.json')):[];
app.set('trust proxy',1); // real visitor IP behind a hosting proxy
app.use(express.json({limit:'30kb'}));
app.use(express.static('public'));

const posts=existsSync('posts.json')?JSON.parse(readFileSync('posts.json')):[];
app.get('/api/posts',(req,res)=>res.json(posts.slice(-50).reverse()));
app.post('/api/posts',(req,res)=>{
  const u=sessions.get(sid(req)), text=String(req.body.text||'').trim();
  if(!u) return res.status(401).json({error:'Please log in again.'});
  if(!text||text.length>500) return res.status(400).json({error:'Write 1 to 500 characters.'});
  posts.push({name:u.name,text,at:Date.now()});writeFileSync('posts.json',JSON.stringify(posts.slice(-200)));res.json({});
});

const hash=(pw,salt)=>scryptSync(pw,salt,64);
const start=(res,u)=>{const t=randomBytes(32).toString('hex');sessions.set(t,{name:u.name,email:u.email,role:u.role});
  res.cookie('sid',t,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production'}).json(sessions.get(t));};
const sid=req=>/(?:^|; )sid=([a-f0-9]+)/.exec(req.headers.cookie||'')?.[1];
const fail=(res,m,c=400)=>res.status(c).json({error:m});

app.post('/api/register',(req,res)=>{
  const name=String(req.body.name||'').trim(), email=String(req.body.email||'').trim().toLowerCase(), password=String(req.body.password||'');
  if(name.length<2) return fail(res,'Enter your name.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res,'Enter a valid email.');
  if(password.length<8||password.length>100) return fail(res,'Password must be 8 to 100 characters.');
  if(users.some(u=>u.email===email)) return fail(res,'That email already has an account.',409);
  const salt=randomBytes(16).toString('hex');
  const u={name,email,role:req.body.role==='owner'?'owner':'customer',salt,hash:hash(password,salt).toString('hex')};
  users.push(u);writeFileSync('users.json',JSON.stringify(users));start(res,u);
});
app.post('/api/login',(req,res)=>{
  const u=users.find(u=>u.email===String(req.body.email||'').trim().toLowerCase());
  if(!u||!timingSafeEqual(hash(String(req.body.password||''),u.salt),Buffer.from(u.hash,'hex'))) return fail(res,'Wrong email or password.',401);
  start(res,u);
});
app.post('/api/demo',(req,res)=>start(res,req.body.role==='owner'?{name:'Demo Owner',role:'owner'}:{name:'Demo Customer',role:'customer'}));
app.get('/api/me',(req,res)=>res.json(sessions.get(sid(req))||null));
app.post('/api/logout',(req,res)=>{sessions.delete(sid(req));res.clearCookie('sid').json({});});

const SYSTEM=`You are the HerBiz assistant. HerBiz is a marketplace for women-led small businesses in India.
Site pages: Home, Marketplace (search, sort, category chips: All, ${CATEGORIES.join(', ')}), Login and registration, Resources (short business guides), Community (logged-in members post messages).
Buying: open Marketplace, choose a category, View Product, Add to Cart, then open the Cart button. Online payment and ordering are not available yet.
Selling: click Start Your Business and register as a business owner. Self-service product listing is not available yet; you may give general advice on photos, pricing and descriptions.
Never invent products, policies, fees or contacts. Say when you don't know. Politely decline unrelated topics. Reply briefly in plain text.
Listings (sample:true means an example, not a real item): ${JSON.stringify(PRODUCTS)}`;

app.post('/api/chat',async(req,res)=>{
  if(!process.env.ANTHROPIC_API_KEY) return fail(res,'The assistant is not set up yet: add ANTHROPIC_API_KEY to .env and restart.',503);
  const now=Date.now(), recent=(hits.get(req.ip)||[]).filter(t=>now-t<60000);
  if(recent.length>=15) return fail(res,'Too many messages. Please wait a minute.',429);
  hits.set(req.ip,[...recent,now]);
  const m=Array.isArray(req.body.messages)?req.body.messages.slice(-11):[];
  if(!m.length||m.some((x,i)=>x?.role!==(i%2?'assistant':'user')||typeof x.content!=='string'||!x.content.trim()||x.content.length>2000)||m.at(-1).role!=='user') return fail(res,'Invalid message.');
  try{
    const r=await new Anthropic().messages.create({model:process.env.CLAUDE_MODEL||'claude-haiku-5-5',max_tokens:1000,system:SYSTEM,messages:m.map(({role,content})=>({role,content}))});
    res.json({reply:r.content.filter(b=>b.type==='text').map(b=>b.text).join('\n')});
  }catch(e){console.error(e.status,e.message);fail(res,'The assistant is unavailable right now. Please try again.',502);}
});
app.listen(process.env.PORT||3000,()=>console.log(`HerBiz: http://localhost:${process.env.PORT||3000}`));
