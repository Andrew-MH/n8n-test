const http = require("http");

function getGreeting(name) {
    return `Hola ${name}`;
}

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(
            JSON.stringify({
                message: getGreeting("Mundo")
            })
        );

        return;
    }

    if (req.url === "/health") {
        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(
            JSON.stringify({
                status: "ok"
            })
        );

        return;
    }

    res.writeHead(404);
    res.end("Not Found");
});

server.listen(3000, () => {
    console.log("Servidor iniciado en puerto 3000");
});