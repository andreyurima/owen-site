// Local stand-in for Cloudflare (Node 22.13+). Serves the site and the store with throwaway codes.
//   node tools/aprovacoes/local.mjs   ->  http://localhost:8788/instatotemaqa/
import http from "node:http";
import {readFile} from "node:fs/promises";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {DatabaseSync} from "node:sqlite";
import {fileURLToPath} from "node:url";
import path from "node:path";
import worker from "./worker.mjs";

const here=path.dirname(fileURLToPath(import.meta.url)), root=path.resolve(here,"../..");
const sha=s=>createHash("sha256").update(s).digest("hex");
export function makeEnv(port){
  const db=new DatabaseSync(":memory:");db.exec(readFileSync(path.join(here,"schema.sql"),"utf8"));
  const DB={prepare:q=>({bind:(...a)=>({all:async()=>({results:db.prepare(q).all(...a)}),run:async()=>db.prepare(q).run(...a)})})};
  return {DB,ORIGIN:`http://localhost:${port}`,KEYS:JSON.stringify({instatotem:{[sha("test-gustavo")]:"Gustavo",[sha("test-andre")]:"André"}})};
}
export function serve(port){
  const env=makeEnv(port);
  return http.createServer(async(req,res)=>{
    const u=new URL(req.url,`http://localhost:${port}`);
    if(u.pathname.startsWith("/v1/")){
      const chunks=[];for await(const c of req)chunks.push(c);
      const r=await worker.fetch(new Request(u,{method:req.method,headers:req.headers,body:chunks.length?Buffer.concat(chunks):undefined}),env);
      res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(await r.text());
    }
    if(u.pathname==="/instatotemaqa/config.js"){res.writeHead(200,{"Content-Type":"text/javascript"});return res.end(`window.APPROVAL_URL="http://localhost:${port}";`)}
    let f=path.join(root,decodeURIComponent(u.pathname));if(u.pathname.endsWith("/"))f=path.join(f,"index.html");
    if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
    try{const body=await readFile(f);res.writeHead(200,{"Content-Type":{".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css"}[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"});res.end(body)}
    catch{res.writeHead(404);res.end("not found")}
  }).listen(port);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){serve(8788);console.log("http://localhost:8788/instatotemaqa/#aprovar&k=test-gustavo")}
