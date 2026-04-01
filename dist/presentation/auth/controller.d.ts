import type { Request, Response } from "express";
import { AuthRepository } from "../../domain/index.js";
export declare class AuthController {
    private readonly authRepository;
    constructor(authRepository: AuthRepository);
    private handleError;
    registerUser: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
    loginUser: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
    getUsers: (req: Request, res: Response) => void;
}
//# sourceMappingURL=controller.d.ts.map