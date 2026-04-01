import { JwtAdapter } from "../../../config/jwt.js";
import { CustomError } from "../../errors/custom.errors.js";
export class LoginUser {
    authRepository;
    signToken;
    constructor(authRepository, signToken = JwtAdapter.generateToken) {
        this.authRepository = authRepository;
        this.signToken = signToken;
    }
    async execute(loginUserDto) {
        //crear usuario
        const user = await this.authRepository.login(loginUserDto);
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
//# sourceMappingURL=login-user.use.case.js.map