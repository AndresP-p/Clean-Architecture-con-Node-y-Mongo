import type { LoginUserDto } from "../dtos/auth/login-user.dto.js";
import type { RegisterUserDto } from "../dtos/auth/register-user.dto.js";
import type { UserEntity } from "../entities/user.entity.js";
export declare abstract class AuthRepository {
    abstract login(loginUserDto: LoginUserDto): Promise<UserEntity>;
    abstract register(resgisterUserDto: RegisterUserDto): Promise<UserEntity>;
}
//# sourceMappingURL=auth.repository.d.ts.map