import { userService } from "../service/user.service";
import { User } from "../model/user.model";
import { Request, Response } from "express"; 
export class UserController{
    userService: userService;
    constructor(){
        this.userService =new userService();
    }
    async insertUser(request :Request,response:Response): Promise<void>{
        const result = await this.userService.insertUser(request.body);
        response.status(201).json({message:"User inserted",
            data:result
        });
    }
      async getUser(request :Request,response:Response): Promise<void>{
        const result = await this.userService.getAll();
        response.status(202).json({message:"User fetched",
            data:result
        });
    }
      async deleteUser(request :Request,response:Response): Promise<void>{
        const result = await this.userService.deleteUser(parseInt(request.params.id!));
        response.status(201).json({message:"User deleted",
            data:result
        });
    }
      async updateUser(request :Request,response:Response): Promise<void>{
        const result = await this.userService.updateUser(request.body,parseInt(request.params.id!));
        response.status(200).json({message:"User updated",
            data:result
        });
    }
      async getByID(request :Request,response:Response): Promise<void>{
        const result = await this.userService.getUserById(parseInt(request.params.id!));
        response.status(200).json({message:"User inserted",
            data:result
        });
    }

}