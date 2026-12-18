import nodemailer from 'nodemailer';
const attempts=[];
export default async function handler(req,res,config=process.env){
 const reply=(status,sent=false)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify({sent}))};
 if(req.method!=='POST')return reply(405);
 const origin=req.headers.origin;
 const allowed=config.VERCEL ? ['https://chat.justiceoncall.ca','https://'+config.VERCEL_URL,'https://'+config.VERCEL_PROJECT_PRODUCTION_URL] : ['http://localhost:5173','http://127.0.0.1:5173'];
 if(!allowed.includes(origin))return reply(403);
 if(!/^application\/json\b/i.test(req.headers['content-type']||''))return reply(415);
 let d=req.body;
 try{
 if(d===undefined){let raw='';for await(const part of req){raw+=part;if(raw.length>4096)return reply(413)}d=raw}
 if(typeof d==='string')d=JSON.parse(d);
 }catch{return reply(400)}
 if(!d||typeof d.project!=='string'||!d.project.trim()||d.project.length>800||/[\x00-\x08\x0b-\x1f\x7f]/.test(d.project.replace(/\r\n/g,'\n')))return reply(400);
 const keys=['person','contact','service','size','stage','due'];
 if(!d||Object.keys(d).length!==7||keys.some(k=>typeof d[k]!=='string'||d[k].length>150||/[\x00-\x1f\x7f]/.test(d[k])))return reply(400);
 if(!d.person.trim()||d.person.length>80||!(/^[\w.+%-]+@[\w.-]+\.[a-z]{2,}$/i.test(d.contact)))return reply(400);
 if(!["Document preparation and drafting","Document review and analysis","Contract and agreement summaries","Research and investigative reports","Business letters and formal complaints","Document translation","Records organization and timelines","Report preparation and data analysis","Forms and application assistance","Business plans and proposals","Administrative support","Business process automation",'Document review','Drafting and correspondence','Research and comparisons','Records and timelines','Document assembly','Other administrative support'].includes(d.service)||!['Unsure','1–5 pages','6–20 pages','21+ pages'].includes(d.size)||!['Notes or ideas','Existing draft','Multiple records','New project'].includes(d.stage))return reply(400);
 if(d.due&&!/^\d{4}-\d{2}-\d{2}$/.test(d.due))return reply(400);
 const user=config.SMTP_USER||config.SMTP_USERNAME,pass=config.SMTP_PASS||config.SMTP_PASSWORD,to=config.CONTACT_RECIPIENT,port=Number(config.SMTP_PORT);
 if(!user||!pass||!to||!config.SMTP_HOST||![465,587].includes(port))return reply(503);
 const now=Date.now();while(attempts.length&&attempts[0]<now-3600000)attempts.shift();
 if(attempts.length>=20||attempts.filter(t=>now-t<60000).length>=3)return reply(429);
 attempts.push(now);
 try{
 const mail=nodemailer.createTransport({host:config.SMTP_HOST,port,secure:port===465,requireTLS:true,auth:{user,pass},connectionTimeout:10000,socketTimeout:15000});
 const result=await mail.sendMail({from:user,to,replyTo:d.contact,subject:'Quote request | '+d.service,text:[...keys,"project"].map(k=>k+' — '+(d[k]||'Flexible')).join('\n')});
 if(!result.accepted?.length)return reply(502);
 return reply(200,true)
 }catch{return reply(502)}
}
