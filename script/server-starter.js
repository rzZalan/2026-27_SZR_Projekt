const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");


const server = http.createServer((request, response) => {

  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  console.log(request.method, request.url)

  const url = new URL(request.url, "http://localhost:3000");

  if (request.method === "GET" && url.pathname === "/") {
    fs.readFile(path.join(__dirname, "../index.html"),(error, html) =>{
    if (error) {
      
      response.writeHead(500, {"Content-Type":"text/plain; charset=utf-8"});
      response.end("A kezdőlap most nem érthető el.");
      return;
    }
    response.writeHead(200, {"Content-Type":"text/html; charset=utf-8"});
    response.end(html);
    });
    return;
  };

  if (request.method === "GET" && url.pathname === "css/style.css") {
    fs.readFile(path.join(__dirname, "../css/style.css"),(error, css) =>{
    if (error) {
      
      response.writeHead(500, {"Content-Type":"text/plain; charset=utf-8"});
      response.end("A kezdőlap most nem érthető el.");
      return;
    }
    response.writeHead(200, {"Content-Type":"text/css; charset=utf-8"});
    response.end(css);
    });
    return;
  };

  if (request.method === "GET" && url.pathname === "script/script.js") {
    fs.readFile(path.join(__dirname, "../script/script.js"),(error, js) =>{
    if (error) {
      
      response.writeHead(500, {"Content-Type":"text/plain; charset=utf-8"});
      response.end("A kezdőlap most nem érthető el.");
      return;
    }
    response.writeHead(200, {"Content-Type":"text/javascript; charset=utf-8"});
    response.end(js);
    });
    return;
  };

  if (request.method === "GET" && url.pathname === "img/") {
    fs.readFile(path.join(__dirname, "../img"),(error, img) =>{
    if (error) {
      
      response.writeHead(500, {"Content-Type":"text/plain; charset=utf-8"});
      response.end("A kezdőlap most nem érthető el.");
      return;
    }
    response.writeHead(200, {"Content-Type":"text/plain; charset=utf-8"});
    response.end(img);
    });
    return;
  };

  if (request.method === "GET" && url.pathname === "/") {
    fs.readFile(path.join(__dirname, "../male.html"),(error, male) =>{
    if (error) {
      
      response.writeHead(500, {"Content-Type":"text/plain; charset=utf-8"});
      response.end("A kezdőlap most nem érthető el.");
      return;
    }
    response.writeHead(200, {"Content-Type":"text/html; charset=utf-8"});
    response.end(male);
    });
    return;
  };




  response.writeHead(404);
  response.end(JSON.stringify({ error: "Nincs ilyen útvonal." }));
});




server.listen(3000, "127.0.0.1", () => {
  console.log("A szerver fut: http://127.0.0.1:3000");
});
