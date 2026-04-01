import { Router } from "express";
import { AuthController } from "./controller.js";
import { AuthDatasource, AuthRepository } from "../../domain/index.js";
import { AuthDatasourceImpl, AuthRepositoryImpl } from "../../infrastructure/index.js";
import { AuthMiddleware } from "../middlewares/auth.middleware.js";
export class AuthRoutes {
    static get routes() {
        const router = Router();
        const datasource = new AuthDatasourceImpl();
        const authRepository = new AuthRepositoryImpl(datasource);
        const controller = new AuthController(authRepository);
        //definir rutas principales]
        router.post('/login', controller.loginUser);
        router.post('/register', controller.registerUser);
        router.get('/', AuthMiddleware.validateJWT, controller.getUsers);
        return router;
    }
}
//# sourceMappingURL=routes.js.map