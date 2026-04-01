import { Router } from 'express';
interface Options {
    port?: number;
    routes: Router;
}
export declare class Server {
    readonly app: import("express-serve-static-core").Express;
    private readonly port;
    private readonly routes;
    constructor(options: Options);
    start(): Promise<void>;
}
export {};
//# sourceMappingURL=server.d.ts.map