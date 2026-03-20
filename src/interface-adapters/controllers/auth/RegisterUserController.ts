import { RegisterUser } from "../../../use-cases/auth/RegisterUser";
import { HttpRequest, HttpResponse } from "../../interfaces/http";

export class RegisterUserController {
    private useCase: RegisterUser;

    constructor(useCase: RegisterUser) {
        this.useCase = useCase;
    }

    public handle = async (httpRequest: HttpRequest, httpResponse: HttpResponse): Promise<HttpResponse> => {
        try {
            const {name, email, passwordRaw, role} = httpRequest.body;

            const user = await this.useCase.execute({name, email, passwordRaw, role : role || 'Student'});

            return {
                statusCode: 201,
                body: {
                    success: true,
                    message: 'User registered successfully',
                    data: {
                        id: user.id,
                        name: user.name,
                    email: user.email,
                    role: user.role
                }
            }
        };
        } catch (error:any) {
            return {
                statusCode: 400,
                body: {
                    success: false,
                    message: error.message || 'An unexpected error occurred'
                }
            };
        }
    }
}