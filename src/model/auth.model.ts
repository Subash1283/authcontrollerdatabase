import { isNotEmpty, MinLength, minLength } from "class-validator";
import { IsString,IsEmail,IsNotEmpty,IsPositive,IsStrongPassword,MIN_LENGTH } from "class-validator";

export class UserAuth{

    @IsPositive({message:"Number must be in positive"})
    id?:number;

    @IsString({message:"Name must be in string Format"})
    name?:string;

    @IsEmail({},{message:"Email must be in valid formal like @gmail.com"})
    @IsNotEmpty({message:"Email must not be empty"})
    email?:string;
     
    @IsNotEmpty({message:"password must not be empty"})
     @MinLength(8, { message: "Password must be at least 8 characters long" })
    password?:string;

    @IsString({message:"role must not be empty"})
    role?:string;

    constructor(id:number,name:string,email:string,password:string,role:string){
        this.id=id;
        this.name=name;
        this.email=email;
        this.password=password;
        this.role=role;
    }
}