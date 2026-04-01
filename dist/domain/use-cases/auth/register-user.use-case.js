import { JwtAdapter } from "../../../config/jwt.js";
import { CustomError } from "../../errors/custom.errors.js";
export class RegisterUser {
    authRepository;
    signToken;
    constructor(authRepository, signToken = JwtAdapter.generateToken) {
        this.authRepository = authRepository;
        this.signToken = signToken;
    }
    async execute(registerUserDto) {
        //crear usuario
        const user = await this.authRepository.register(registerUserDto);
        //token
        const token = await this.signToken({ id: user.id }, '2h');
        if (!token)
            throw CustomError.internalServer('Error Generating Token');
        return {
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        };
    }
}
//# sourceMappingURL=register-user.use-case.js.map