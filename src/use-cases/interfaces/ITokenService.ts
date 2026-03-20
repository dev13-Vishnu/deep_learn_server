import { User } from "../../domain/entities/User";

export interface ITokenService {
    generateToken(user: User): string;
}