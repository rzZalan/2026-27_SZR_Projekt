const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

// const events = [
//   { id: 1, name: "Jazz az Esten", category: "Zene", day: "Péntek", price: 1800 },
//   { id: 2, name: "Kertészeti Vásár", category: "Kert", day: "Szombat", price: 900 },
//   { id: 3, name: "Street Food Market", category: "Étel", day: "Vasárnap", price: 1500 },
// ];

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
    fs.readFile(path.join(__dirname, "index.html"),(error, html) =>{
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

  if (request.method === "GET" && url.pathname === "/style.css") {
    fs.readFile(path.join(__dirname, "style.css"),(error, css) =>{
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

  if (request.method === "GET" && url.pathname === "/script.js") {
    fs.readFile(path.join(__dirname, "script.js"),(error, js) =>{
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



//   if (request.method === "GET" && url.pathname === "/api/esemenyek") {
//     response.writeHead(200, {
//       "Content-Type": "application/json; charset=utf-8",
//     });
//     response.end(JSON.stringify(events));
//     return;
//   }

  response.writeHead(404);
  response.end(JSON.stringify({ error: "Nincs ilyen útvonal." }));
});




server.listen(3000, "127.0.0.1", () => {
  console.log("A szerver fut: http://127.0.0.1:3000");
});
