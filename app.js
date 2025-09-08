// OG Vault — Minimal Server with Redirect (no dependencies)
const http = require('http'), fs=require('fs'), path=require('path'), url=require('url');
const PORT = process.env.PORT || 5000, HOST='0.0.0.0';

function serve(req,res){
  let p=url.parse(req.url).pathname;
  if(p==='/') p='/front-end.html'; // redirect root -> app
  const f=path.join(__dirname,p);
  if(!f.startsWith(__dirname)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(f,(e,c)=>{
    if(e){ res.writeHead(404); return res.end('Not found'); }
    const m={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
    res.writeHead(200,{'Content-Type': m[path.extname(f)]||'application/octet-stream'});
    res.end(c);
  });
}

const server=http.createServer((req,res)=>{
  if (req.url==='/health'){
    res.writeHead(200,{'Content-Type':'application/json'});
    res.end(JSON.stringify({ok:true}));
    return;
  }
  serve(req,res);
});
server.listen(PORT,HOST,()=>console.log(`OG Vault live on http://${HOST}:${PORT}`));
