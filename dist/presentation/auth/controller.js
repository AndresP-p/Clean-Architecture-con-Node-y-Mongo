import { JwtAdapter } from "../../config/jwt.js";
import { UserModel } from "../../data/mongodb/index.js";
import { LoginUserDto } from "../../domain/dtos/auth/login-user.dto.js";
import { AuthRepository, CustomError, RegisterUser, LoginUser, RegisterUserDto } from "../../domain/index.js";
export class AuthController {
    authRepository;
    constructor(authRepository) {
        this.authRepository = authRepository;
    }
    handleError = (error, res) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        console.log(error);
        return res.status(500).json({ error: 'Internal Server Error' });
    };
    registerUser = (req, res) => {
        const [error, registerUserDto] = RegisterUserDto.create(req.body);
        if (error)
            return res.status(400).json({ error });
        new RegisterUser(this.authRepository)
            .execute(registerUserDto)
            .then(data => res.json(data))
            .catch(error => this.handleError(error, res));
    };
    loginUser = (req, res) => {
        const [error, loginUserDto] = LoginUserDto.create(req.body);
        if (error)
            return res.status(400).json({ error });
        new LoginUser(this.authRepository)
            .execute(loginUserDto)
            .then(data => res.json(data))
            .catch(error => this.handleError(error, res));
    };
    getUsers = (req, res) => {
        UserModel.find()
            .then(users => {
            res.json({
                users,
                user: req.user
            });
        })
            .catch(() => res.status(500).json({ error: 'Internal Server Error' }));
    };
}
//# sourceMappingURL=controller.js.map