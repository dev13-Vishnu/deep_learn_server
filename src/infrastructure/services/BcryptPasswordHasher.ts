import { IPasswordHasher } from "../../use-cases/interfaces/IPasswordHasher";
import bcrypt from 'bcrypt';

export class BcryptPasswordHasher implements IPasswordHasher {
    private saltRounds = 10;

    public async hash(plainText: string): Promise<string> {
        return await bcrypt.hash(plainText, this.saltRounds);
    }

    public async compare(plainText: string, hash: string): Promise<boolean> {
        return await bcrypt.compare(plainText, hash);
    }
}