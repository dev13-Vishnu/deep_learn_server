import { User } from "../../domain/entities/User";
import { IPasswordHasher } from "../interfaces/IPasswordHasher";
import { IUserRepository } from "../interfaces/IUserRepository";


export interface RegisterUserDTO {
    name: string;
    email: string;
    passwordRaw: string;
    role: 'Student' | 'Instructor' | 'Admin';
}

export class RegisterUser {
    private userRepository: IUserRepository;
    private passwordHasher: IPasswordHasher;

    constructor(userRepo: IUserRepository, passwordHasher:IPasswordHasher){
        this.userRepository = userRepo;
        this.passwordHasher = passwordHasher;
    }

    public async execute(request: RegisterUserDTO): Promise<User> {
        const existingUser = await this.userRepository.findByEmail(request.email);

        if(existingUser) {
            throw new Error("The email is already registered to an accound.");
       }
       
       const hashPassword = await this.passwordHasher.hash(request.passwordRaw);

       const user = new User({
        name: request.name,
        email:request.email,
        passwordHash: hashPassword,
        role: request.role
       });

       await this.userRepository.save(user);

       return user;
    }
}