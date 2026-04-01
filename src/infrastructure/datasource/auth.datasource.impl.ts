import { BcryptAdapter } from '../../config/bcrypt.js';
import { UserModel } from '../../data/mongodb/index.js';
import type { LoginUserDto } from '../../domain/dtos/auth/login-user.dto.js';
import { AuthDatasource, CustomError, RegisterUserDto, UserEntity } from '../../domain/index.js';
import { UserMapper } from '../mappers/user-mapper.js';

type HashFuntion = (password: string) => string;
type CompareFunction = (password: string, hashed: string ) => boolean;


export class AuthDatasourceImpl implements AuthDatasource {
    constructor(
        private readonly hashPassword: HashFuntion = BcryptAdapter.hash,
        private readonly comparePassword: CompareFunction = BcryptAdapter.compare,
    ){}
    
    /*async login(loginUserDto: LoginUserDto): Promise<UserEntity> {
        const {email, password} = loginUserDto;

        try {
            const user = await UserModel.findOne({email});
            if (!user) throw CustomError.badRequest('User does not exists - email')

            const isMatching = this.comparePassword(password, user.password);
            if (!isMatching) throw CustomError.badRequest('Password not matching');


            return UserMapper.userEntityFromObject(user);
        } catch (error) {
            console.log(error);
            throw CustomError.internalServer();
        }
    }*/

    async login(loginUserDto: LoginUserDto): Promise<UserEntity> {
        const {email, password} = loginUserDto;

        try {
            const user = await UserModel.findOne({email});
            if (!user) throw CustomError.badRequest('User does not exists - email')

            const isMatching = this.comparePassword(password, user.password);
            if (!isMatching) throw CustomError.badRequest('Password not matching');

            return UserMapper.userEntityFromObject(user);

        } catch (error) {

            if (error instanceof CustomError) {
                throw error;
        }

        console.log(error);
        throw CustomError.internalServer();
    }
}

    
    
    async register(registerUserDto: RegisterUserDto): Promise<UserEntity> {
        //throw new Error('Method not implemented');
        const {name, email , password} = registerUserDto;
        try {
            //Verificar si el correo existe
            const exist = await UserModel.findOne({email});
            if (exist) throw CustomError.badRequest('User already exists');
            
            //hashear la constraseña
            const user = await UserModel.create({
                name: name,
                email: email,
                password: this.hashPassword(password),
            });
            
            await user.save();
            
            //Mapear la respuesta a la entidad
            //todo: falta mappear
            return UserMapper.userEntityFromObject(user);

        } catch (error) {
            if (error instanceof CustomError) {
                throw error;
            }
            throw CustomError.internalServer();
        }
    }

}