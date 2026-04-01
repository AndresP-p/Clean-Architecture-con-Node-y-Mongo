import { JwtAdapter } from "../../../config/jwt.js";
import type { SignOptions } from "jsonwebtoken";
import type { RegisterUserDto } from "../../dtos/auth/register-user.dto.js";
import { CustomError } from "../../errors/custom.errors.js";
import type { AuthRepository } from "../../repositories/auth.repository.js";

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

interface RegisterUserUseCase {
    execute(registerUserDto: RegisterUserDto): Promise<UserToken>
}

export class RegisterUser implements RegisterUserUseCase {

    constructor(
        private readonly authRepository: AuthRepository,
        private readonly signToken: SignToken = JwtAdapter.generateToken,
    ) {}

    async execute(registerUserDto: RegisterUserDto): Promise<UserToken> {
        //crear usuario
        const user = await this.authRepository.register(registerUserDto)
        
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