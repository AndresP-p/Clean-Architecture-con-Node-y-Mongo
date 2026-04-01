import { Validators } from "../../../config/validators.js";


export class LoginUserDto {
    private constructor(
        public email: string,
        public password: string
    ) {}
    
    static create(object: { [key: string]: any }): [string | undefined, LoginUserDto | undefined] {
            
        const { email, password } = object;
    
        if (!email) return ['Missing email', undefined];
    
        if (!Validators.email.test(email)) return ['Email is not valid', undefined];
        if (!password) return ['Missing password', undefined];
        if (password.length < 6) return ['Password too short', undefined];
    
        return [
            undefined,
            new LoginUserDto(email.toLowerCase(), password)
        ];
    }
}