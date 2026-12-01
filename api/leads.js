const {createHmac}=require('node:crypto');
const allowed=host=>['www.berlinagile.de','berlinagile.de',process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL].filter(Boolean).includes(host);
module.exports=async function handler(req,res){
res.setHeader('Cache-Control','no-store');
const host=String(req.headers.host||'').toLowerCase(),token=process.env.BLOB_READ_WRITE_TOKEN;
const enabled=!!token&&allowed(host);
if(req.method==='GET')return res.status(200).json({enabled});
if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).json({error:'method'});}
if(!enabled)return res.status(503).json({error:'unavailable'});
if(req.headers.origin!=='https://'+host||!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(403).json({error:'origin'});
if(Number(req.headers['content-length']||0)>1024)return res.status(413).json({error:'size'});
try{
const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
if(!b||JSON.stringify(b).length>1024||typeof b.email!=='string'||b.email.length>254||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(b.email)||!['en','de'].includes(b.language)||b.consent!==true)return res.status(400).json({error:'invalid'});
const email=b.email.trim().toLowerCase();
const hash=createHmac('sha256',token).update(email).digest('hex');
const {put}=await import('@vercel/blob');
await put('leads/'+hash+'.json',JSON.stringify({email,language:b.language,consent:true,consentVersion:'2026-12-01-v1',consentedAt:new Date().toISOString(),emailVerified:false,status:'unverified_interest_only'}),{access:'private',token,addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'});
return res.status(200).json({saved:true});
}catch{return res.status(503).json({error:'unavailable'});}
};