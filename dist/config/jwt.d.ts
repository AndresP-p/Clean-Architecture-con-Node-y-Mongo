import { type SignOptions } from 'jsonwebtoken';
export declare class JwtAdapter {
    static generateToken(payload: Object, duration?: SignOptions["expiresIn"]): Promise<string | null>;
    static validateToken<T>(token: string): Promise<T | null>;
}
//# sourceMappingURL=jwt.d.ts.map