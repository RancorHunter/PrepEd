import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=process.env.PREPED_ROOT?path.resolve(process.env.PREPED_ROOT):path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml"};
const port=Number(process.env.PORT||4173);
http.createServer((request,response)=>{
  let pathname;
  try{pathname=decodeURIComponent(new URL(request.url,"http://localhost").pathname);}catch{response.writeHead(400);response.end("Bad request");return;}
  const relative=pathname==="/"?"index.html":pathname.replace(/^\/+/, "");
  const file=path.resolve(root,relative);
  if(file!==root&&!file.startsWith(root+path.sep)){response.writeHead(403);response.end("Forbidden");return;}
  fs.readFile(file,(error,data)=>{
    if(error){response.writeHead(error.code==="ENOENT"?404:500,{"Content-Type":"text/plain; charset=utf-8"});response.end(error.code==="ENOENT"?"Not found":"Unable to read file");return;}
    response.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});
    response.end(data);
  });
}).listen(port,"127.0.0.1",()=>process.stdout.write("PrepEd is running at http://localhost:"+port+"\n"));
