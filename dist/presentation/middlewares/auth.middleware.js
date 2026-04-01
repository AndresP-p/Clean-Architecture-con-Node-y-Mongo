import { JwtAdapter } from '../../config/jwt.js';
import { UserModel } from '../../data/mongodb/index.js';
export class AuthMiddleware {
    static validateJWT = async (req, res, next) => {
        const authorization = req.header('Authorization');
        if (!authorization)
            return res.status(401).json({ error: 'No token provided' });
        if (!authorization.startsWith('Bearer '))
            return res.status(401).json({ error: 'Invalid Bearer token' });
        const token = authorization.split(' ').at(1) || '';
        try {
            const payload = await JwtAdapter.validateToken(token);
            if (!payload)
                return res.status(401).json({ error: 'Invalid token' });
            const user = await UserModel.findById(payload.id);
            if (!user)
                return res.status(401).json({ error: 'Invalid token - user not found' });
            req.user = user;
            next();
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };
}
//# sourceMappingURL=auth.middleware.js.map