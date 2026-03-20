import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../use-cases/interfaces/IUserRepository";
import { UserModel } from "./models/UserModel";

export class MongoUserRepository implements IUserRepository {
    public async findByEmail(email: string): Promise<User | null> {
        const userDoc = await UserModel.findOne({email});
        if(!userDoc) return null;

        return new User({
            name: userDoc.name,
            email: userDoc.email,
            passwordHash: userDoc.passwordHash,
            role: userDoc.role as any
        },
        userDoc.id
        );
    }
    public async save(user: User): Promise<void> {
        const existingDoc = await UserModel.findById(user.id);

        if(existingDoc) {
            existingDoc.name = user.name;
            existingDoc.email = user.email;
            existingDoc.passwordHash = user.passwordHash;
            existingDoc.role = user.role;
            await existingDoc.save();
        } else {
            const userDoc = new UserModel({
                _id: user.id,
                name: user.name,
                email: user.email,
                passwordHash: user.passwordHash,
                role: user.role
            });
            await userDoc.save();
        }
    }
}