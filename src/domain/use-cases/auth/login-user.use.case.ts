import { JwtAdapter } from "../../../config/jwt.js";
import type { SignOptions } from "jsonwebtoken";
import type { RegisterUserDto } from "../../dtos/auth/register-user.dto.js";
import { CustomError } from "../../errors/custom.errors.js";
import type { AuthRepository } from "../../repositories/auth.repository.js";
import type { LoginUserDto } from "../../dtos/auth/login-user.dto.js";

type SignToken = (
    payload: Object,
    duration?: SignOptions["expiresIn"]
) => Promise<string | null>;

interface UserToken {
    token: string;
    user: {
        id: string,
        name: string,
        email: string
    }
}

//type SignToken = (payload: Object, duration?: number | ms.StringValue | undefined) => Promise<string | null>

interface LoginUserUseCase {
    execute(loginUserDto: LoginUserDto): Promise<UserToken>
}

export class LoginUser implements LoginUserUseCase {

    constructor(
        private readonly authRepository: AuthRepository,
        private readonly signToken: SignToken = JwtAdapter.generateToken,
    ) {}

    async execute(loginUserDto: LoginUserDto): Promise<UserToken> {
        //crear usuario
        const user = await this.authRepository.login(loginUserDto)
        
        //token
        const token = await this.signToken({id: user.id}, '2h')
        if (!token) throw CustomError.internalServer('Error Generating Token')

        return {
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        }
    }
}