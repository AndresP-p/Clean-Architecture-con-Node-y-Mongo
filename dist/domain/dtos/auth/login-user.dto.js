import { Validators } from "../../../config/validators.js";
export class LoginUserDto {
    email;
    password;
    constructor(email, password) {
        this.email = email;
        this.password = password;
    }
    static create(object) {
        const { email, password } = object;
        if (!email)
            return ['Missing email', undefined];
        if (!Validators.email.test(email))
            return ['Email is not valid', undefined];
        if (!password)
            return ['Missing password', undefined];
        if (password.length < 6)
            return ['Password too short', undefined];
        return [
            undefined,
            new LoginUserDto(email.toLowerCase(), password)
        ];
    }
}
//# sourceMappingURL=login-user.dto.js.map