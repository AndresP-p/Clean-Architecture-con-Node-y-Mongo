import type { SignOptions } from "jsonwebtoken";
import type { RegisterUserDto } from "../../dtos/auth/register-user.dto.js";
import type { AuthRepository } from "../../repositories/auth.repository.js";
type SignToken = (payload: Object, duration?: SignOptions["expiresIn"]) => Promise<string | null>;
interface UserToken {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
}
interface RegisterUserUseCase {
    execute(registerUserDto: RegisterUserDto): Promise<UserToken>;
}
export declare class RegisterUser implements RegisterUserUseCase {
    private readonly authRepository;
    private readonly signToken;
    constructor(authRepository: AuthRepository, signToken?: SignToken);
    execute(registerUserDto: RegisterUserDto): Promise<UserToken>;
}
export {};
//# sourceMappingURL=register-user.use-case.d.ts.map