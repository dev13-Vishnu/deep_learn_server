import { ITokenService } from "../../use-cases/interfaces/ITokenService";
import { User } from "../../domain/entities/User";
import jwt from 'jsonwebtoken';

export class JwtTokenService implements ITokenService {
    private secret: string;

    constructor() {
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error('CRITICAL ERROR: JWT_SECRET is missing from the .env file. Please add it and restart the server.');
        }

        this.secret = secret;
    }

    public generateToken(user: User): string {
        const payload = {
            id: user.id,
            email: user.email,
            role: user.role
        };

        return jwt.sign(payload, this.secret, { expiresIn: '1d' });
    }
}