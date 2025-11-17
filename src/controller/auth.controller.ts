import { UserAuth } from "../model/auth.model";
import { AuthService } from "../service/auth.service";
import { Request, Response, NextFunction } from "express";
import { validate } from "class-validator";
import { AppError } from "../error/app.error";

export class AuthController {

  authService: AuthService;

  constructor() {
    this.authService = new AuthService;
  }

  async insertUser(request: Request, response: Response, next: NextFunction): Promise<void> {
    let user = new UserAuth(
      request.body.id,
      request.body.name,
      request.body.email,
      request.body.password,
      request.body.role
    );

  
    const errors = await validate(user);

    if (errors.length > 0) {
      const validationErrors: Record<string, string> = {};

      for (const err of errors) {
        if (err.constraints) {
          const message = Object.values(err.constraints);
         if(message.length>0 && typeof message[0]==="string"){
          validationErrors[err.property]=message[0];
         }
        }
      }

      throw new AppError("Validation failed", 400, validationErrors);
    }
    const result = await this.authService.insertQuery(user);
    response.status(201).json({
      message:"Data has been inserted successfully"
    });
  }
}
