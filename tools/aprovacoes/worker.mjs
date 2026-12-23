// Approval store for Owen client pages (Cloudflare Worker + D1).
// Secret KEYS (JSON): {"<client>":{"<sha256 of private code>":"<name>"}}. Codes never live in the repository.
const CLIENT=/^[a-z0-9-]{1,40}$/, POST=/^[a-z0-9-]{1,60}$/, VERSION=/^[a-z0-9]{1,16}$/;

async function who(request,env,client){
  const code=(request.headers.get("Authorization")||"").replace(/^Bearer /,"");
  if(!code)return "";
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(code));
  const hex=[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
  const table=JSON.parse(env.KEYS||"{}");
  return (Object.hasOwn(table,client)&&Object.hasOwn(table[client],hex))?table[client][hex]:"";
}

export default {
  async fetch(request,env){
    const headers={"Access-Control-Allow-Origin":env.ORIGIN,"Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Allow-Methods":"GET, POST","Vary":"Origin","Cache-Control":"no-store"};
    const reply=(status,body)=>Response.json(body,{status,headers});
    if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
    const [,v1,client,extra]=new URL(request.url).pathname.split("/");
    if(v1!=="v1"||!CLIENT.test(client||"")||extra!==undefined)return reply(404,{error:"not found"});
    const you=await who(request,env,client);

    if(request.method==="GET"){
      // The latest answer per post wins. Notes are only shown to people with a private code.
      const {results}=await env.DB.prepare("SELECT post,status,note,version,author,at FROM answers WHERE id IN (SELECT MAX(id) FROM answers WHERE client=?1 GROUP BY post)").bind(client).all();
      const items={};
      for(const r of results)items[r.post]={status:r.status,version:r.version,by:r.author,at:r.at,note:you?r.note:""};
      return reply(200,{you,items});
    }
    if(request.method==="POST"){
      if(!you)return reply(401,{error:"private link required"});
      let b;try{b=JSON.parse((await request.text()).slice(0,4000))}catch{return reply(400,{error:"bad json"})}
      const note=typeof b?.note==="string"?b.note.slice(0,500):"";
      if(!b||typeof b.post!=="string"||!POST.test(b.post)||!["sim","ajuste"].includes(b.status)||typeof b.version!=="string"||!VERSION.test(b.version))return reply(400,{error:"bad answer"});
      const at=new Date().toISOString();
      // Insert only, never update: the table doubles as the history of who said what and when.
      await env.DB.prepare("INSERT INTO answers (client,post,status,note,version,author,at) VALUES (?1,?2,?3,?4,?5,?6,?7)").bind(client,b.post,b.status,note,b.version,you,at).run();
      return reply(200,{item:{status:b.status,version:b.version,by:you,at,note}});
    }
    return reply(405,{error:"method not allowed"});
  }
};
