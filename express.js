const http = require('http');
class status {
    constructor(status_code, res) {
        this.status_code = status_code;
        this.res = res;
    }
    send(obj) {
        console.log("status code ", this.status_code)
        this.res.setHeader("Content-Type", "application/json");
        this.res.writeHead(this.status_code).end(JSON.stringify(obj));

    }
}
class router {
    constructor() {
        this.route = [];
    }
    get(path, handler) {
        this.route.push({ method: "GET", handler, path });

    }
        
    use(path, handler) {
        if (handler) {
            this.route = [...this.route, ...handler.route.map(route => ({
                ...route,
                path: path + route.path
            }))]
        }
        return this;
    }
}
class Server extends router {
    constructor() {
        super();
        http.ServerResponse.prototype.send = function (obj) {
            this.setHeader("Content-Type", "application/json");
            this.end(JSON.stringify(obj));
        };
        http.ServerResponse.prototype.status = function (code, res = this) {
            return new status(code, res);
        };
        this.server = http.createServer(this.handleRequest.bind(this));

    }



    handleRequest(req, res) {
        const [currentRoute] = this.route.filter(route => route.method == req.method && route.path == req.url);
        if (currentRoute) {
            currentRoute.handler(req, res);
        } else {
            res.writeHead(400).end("Bad Route!")
        }

    }


    listen(PORT, operation) {
        this.server.listen(PORT, operation);
    }
}

const express = () => new Server();
express.Router = () => new router();

module.exports = express;
