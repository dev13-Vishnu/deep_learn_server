import { Request, Response, Router } from "express";
import { MongoUserRepository } from "../../database/MongoUserRepository";
import { BcryptPasswordHasher } from "../../services/BcryptPasswordHasher";
import { RegisterUser } from "../../../use-cases/auth/RegisterUser";
import { RegisterUserController } from "../../../interface-adapters/controllers/auth/RegisterUserController";
import { JwtTokenService } from "../../services/JwtTokenService";
import { LoginUser } from "../../../use-cases/auth/LoginUser";
import { LoginUserController } from "../../../interface-adapters/controllers/auth/LoginUserController";
import { HttpRequest, HttpResponse } from "../../../interface-adapters/interfaces/http";

const expressAdapter = (controller: any) => {
    return  async (req: Request, res: Response) => {
        const httpRequest: HttpRequest = {
            body: req.body,
            query: req.query,
            params: req.params,
            headers: req.headers
        };

        const httpResponse:HttpResponse = await controller.handle(httpRequest);

        res.status(httpResponse.statusCode).json(httpResponse.body);
    }
}

const authRouter = Router();

const userRepository = new MongoUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const tokenService = new JwtTokenService();

const  registerUserUseCase = new RegisterUser(userRepository, passwordHasher);
const loginUserUseCase = new LoginUser(userRepository, passwordHasher, tokenService);

const registerController = new RegisterUserController(registerUserUseCase);
const loginController = new LoginUserController(loginUserUseCase);

authRouter.post('/register', expressAdapter(registerController));
authRouter.post('/login', expressAdapter(loginController));

export { authRouter };