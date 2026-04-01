import { envs } from './envs.js';
import jwt, {} from 'jsonwebtoken';
const JWT_SEED = envs.JWT_SEED;
export class JwtAdapter {
    static async generateToken(payload, duration = '2h') {
        return new Promise((resolve) => {
            // todo: generación del seed
            jwt.sign(payload, JWT_SEED, { expiresIn: duration }, (err, token) => {
                if (err)
                    return resolve(null);
                resolve(token);
            });
        });
    }
    static validateToken(token) {
        return new Promise((resolve) => {
            jwt.verify(token, JWT_SEED, (err, decoded) => {
                if (err)
                    return resolve(null);
                resolve(decoded);
            });
        });
    }
}
//# sourceMappingURL=jwt.js.map