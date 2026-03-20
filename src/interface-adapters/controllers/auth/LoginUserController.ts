import { LoginUser } from "../../../use-cases/auth/LoginUser";
import { HttpRequest, HttpResponse } from "../../interfaces/http";

export class LoginUserController {
    private useCase: LoginUser;

    constructor(useCase: LoginUser) {
        this.useCase = useCase;
    }

    public handle = async (httpRequest: HttpRequest): Promise<HttpResponse> => {
        try {
            const { email, passwordRaw } = httpRequest.body;

            const result = await this.useCase.execute({
                email,
                passwordRaw
            });

            return {
                statusCode: 200,
                body: {
                    success: true,
                    message: 'Login successful',
                    data: result
                }
            };
        } catch (error: any) {
            return {
                statusCode: 401,
                body: {
                    success: false,
                    message: error.message || 'Authentication failed'
                }
            };
        }
    }
}