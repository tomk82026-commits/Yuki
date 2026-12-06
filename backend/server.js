import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
const app=express();
app.use(helmet());
app.use(express.json({limit:'10kb'}));
app.get('/',(_req,res)=>res.json({app:'Yuki backend',status:'online'}));
app.post('/chat',rateLimit({windowMs:60000,limit:20}),async(req,res)=>{
  const message=typeof req.body?.message==='string'?req.body.message.trim():'';
  if(!message||message.length>2000)return res.status(400).json({error:'Message must be 1 to 2000 characters.'});
  const key=process.env.OPENAI_API_KEY,model=process.env.OPENAI_MODEL;
  if(!key||!model)return res.status(503).json({error:'The server owner must finish private AI setup first.'});
  try{
    const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${key}`},body:JSON.stringify({model,instructions:'You are Yuki, a friendly anime-style helper. Be warm, concise, age-appropriate, and helpful. Do not act as a romantic partner. Help with learning, creativity, everyday questions, and Android app use. Do not invent facts.',input:message,max_output_tokens:350}),signal:AbortSignal.timeout(30000)});
    const data=await r.json();
    if(!r.ok){console.error('AI provider status:',r.status);return res.status(502).json({error:'Yuki cannot get a reply right now.'});}
    const reply=typeof data.output_text==='string'?data.output_text.trim():'';
    if(!reply)return res.status(502).json({error:'Yuki received an empty reply.'});
    res.json({reply});
  }catch(e){console.error('Request failed:',e.name);res.status(500).json({error:'Yuki has a connection problem. Try again.'});}
});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Yuki backend listening on ${port}`));
