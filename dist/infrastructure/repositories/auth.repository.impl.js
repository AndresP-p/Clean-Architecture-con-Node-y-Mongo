export class AuthRepositoryImpl {
    authDatasource;
    constructor(authDatasource) {
        this.authDatasource = authDatasource;
    }
    login(loginUserDto) {
        return this.authDatasource.login(loginUserDto);
    }
    register(resgisterUserDto) {
        return this.authDatasource.register(resgisterUserDto);
    }
}
//# sourceMappingURL=auth.repository.impl.js.map