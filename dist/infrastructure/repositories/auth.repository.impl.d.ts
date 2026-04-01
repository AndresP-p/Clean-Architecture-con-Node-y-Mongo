import type { LoginUserDto } from "../../domain/dtos/auth/login-user.dto.js";
import type { AuthDatasource, AuthRepository, RegisterUserDto, UserEntity } from "../../domain/index.js";
export declare class AuthRepositoryImpl implements AuthRepository {
    private readonly authDatasource;
    constructor(authDatasource: AuthDatasource);
    login(loginUserDto: LoginUserDto): Promise<UserEntity>;
    register(resgisterUserDto: RegisterUserDto): Promise<UserEntity>;
}
//# sourceMappingURL=auth.repository.impl.d.ts.map