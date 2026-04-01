import { Router } from "express";
import { AuthRoutes } from "./auth/routes.js";
export class AppRoutes {
    static get routes() {
        const router = Router();
        //definir rutas principales]
        router.use('/api/auth', AuthRoutes.routes);
        return router;
    }
}
//# sourceMappingURL=routes.js.map