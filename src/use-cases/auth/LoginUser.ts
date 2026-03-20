import { IPasswordHasher } from "../interfaces/IPasswordHasher";
import { ITokenService } from "../interfaces/ITokenService";
import { IUserRepository } from "../interfaces/IUserRepository";

export interface LoginUserDTO {
    email: string;
    passwordRaw: string;
}

export interface LoginResponse {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
        role: string;
    }
}

export class LoginUser {
    private userRepository: IUserRepository;
    private passwordHasher: IPasswordHasher;
    private tokenService: ITokenService;

    constructor(
        userRepo: IUserRepository,
        passwordHasher:IPasswordHasher,
        tokenService: ITokenService
    ) {
        this.userRepository = userRepo;
        this.passwordHasher = passwordHasher;
        this.tokenService = tokenService;
    }

    public async execute(request: LoginUserDTO): Promise<LoginResponse> {
        const user = await this.userRepository.findByEmail(request.email);

        if(!user) {
            throw new Error('Invalid email or password');
        }

        const isPasswordValid = await this.passwordHasher.compare(request.passwordRaw, user.passwordHash);

        if(!isPasswordValid) {
            throw new Error('Invalid email or password');
        }

        const token = this.tokenService.generateToken(user);

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }
}