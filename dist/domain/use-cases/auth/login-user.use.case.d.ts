import type { SignOptions } from "jsonwebtoken";
import type { AuthRepository } from "../../repositories/auth.repository.js";
import type { LoginUserDto } from "../../dtos/auth/login-user.dto.js";
type SignToken = (payload: Object, duration?: SignOptions["expiresIn"]) => Promise<string | null>;
interface UserToken {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
}
interface LoginUserUseCase {
    execute(loginUserDto: LoginUserDto): Promise<UserToken>;
}
export declare class LoginUser implements LoginUserUseCase {
    private readonly authRepository;
    private readonly signToken;
    constructor(authRepository: AuthRepository, signToken?: SignToken);
    execute(loginUserDto: LoginUserDto): Promise<UserToken>;
}
export {};
//# sourceMappingURL=login-user.use.case.d.ts.map