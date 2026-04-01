import type { LoginUserDto } from "../../domain/dtos/auth/login-user.dto.js";
import type { AuthDatasource, AuthRepository, RegisterUserDto, UserEntity } from "../../domain/index.js";

export class AuthRepositoryImpl implements AuthRepository {
    
    constructor(
        private readonly authDatasource: AuthDatasource,
    ){}
    
    login(loginUserDto: LoginUserDto): Promise<UserEntity> {
        return this.authDatasource.login(loginUserDto);
    }
    
    register(resgisterUserDto: RegisterUserDto): Promise<UserEntity> {
        return this.authDatasource.register(resgisterUserDto);
    }

}