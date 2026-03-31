const http = require("http");
const { getMessage } = require("./app");
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // "/"
  res.writeHead(200, { "content-type": "text/plain" });
  res.end(getMessage());
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
