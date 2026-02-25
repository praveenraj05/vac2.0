const http = require("http");
const fs = require("fs");
const path = require("path");

// Use Docker port or default
const PORT = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname, "index.html");

    // Serve app.html for root
    if (req.url === "/") {
        filePath = path.join(__dirname, "index.html");
    } else {
        // Serve other static files (css, js, images)
        filePath = path.join(__dirname, req.url);
    }

    const extname = path.extname(filePath);

    const contentType =
        extname === ".css" ? "text/css" :
        extname === ".js" ? "text/javascript" :
        extname === ".png" ? "image/png" :
        extname === ".jpg" ? "image/jpeg" :
        "text/html";

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end("File not found");
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
});