import express, { Router } from 'express';
export class Server {
    app = express();
    port;
    routes;
    constructor(options) {
        const { port = 3100, routes } = options;
        this.port = port;
        this.routes = routes;
    }
    async start() {
        //Middlewares
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use;
        //Usar rutas definidas
        this.app.use(this.routes);
        this.app.listen(this.port, () => {
            console.log(`Server running on ${this.port}`);
        });
    }
}
//# sourceMappingURL=server.js.map