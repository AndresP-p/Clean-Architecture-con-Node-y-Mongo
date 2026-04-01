import { Validators } from "../../../config/validators.js";
export class RegisterUserDto {
    name;
    email;
    password;
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }
    static create(object) {
        const { name, email, password } = object;
        if (!name)
            return ['Missing name', undefined];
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
            new RegisterUserDto(name, email.toLowerCase(), password)
        ];
    }
}
//# sourceMappingURL=register-user.dto.js.map