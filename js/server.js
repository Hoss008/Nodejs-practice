import http from "http";
import path from "path";
const __dirname = import.meta.dirname; //absolute folder containing server.js

const pathToResource = path.join(__dirname, "scrimba", "index.html"); //the rest of the file path to the resources we're looking for
const relPathToResource = path.join("scrimba", "index.html");
console.log(pathToResource);
console.log(relPathToResource);
const PORT = 8000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  //   res.writeHead(200,{'content-type':'text/html'}) can cuz unexpected behavior
  res.end("<html><h1>The server is working</h1></html>");
});

server.listen(PORT, () => {
  console.log(`server is connecting to ${PORT}`);
});
