import type { LoginUserDto } from '../../domain/dtos/auth/login-user.dto.js';
import { AuthDatasource, RegisterUserDto, UserEntity } from '../../domain/index.js';
type HashFuntion = (password: string) => string;
type CompareFunction = (password: string, hashed: string) => boolean;
export declare class AuthDatasourceImpl implements AuthDatasource {
    private readonly hashPassword;
    private readonly comparePassword;
    constructor(hashPassword?: HashFuntion, comparePassword?: CompareFunction);
    login(loginUserDto: LoginUserDto): Promise<UserEntity>;
    register(registerUserDto: RegisterUserDto): Promise<UserEntity>;
}
export {};
//# sourceMappingURL=auth.datasource.impl.d.ts.map