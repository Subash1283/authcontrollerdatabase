import {User} from "../model/user.model";
import {pool} from "../config/database";
import { UserSql } from "../sql/user.sql";
export class userService{
    async getAll():Promise<User[]>{
        const result = await pool.query(UserSql.getAll);
        return result.rows;
    }
    async insertUser(user:Omit<User,"id">):Promise<User>{
        const result = await pool.query(UserSql.insert,[user.name,user.address,user.age,user.email]);
        return result.rows[0];
    }
    async deleteUser(id:number):Promise<void>{
        const result = await pool.query(UserSql.delete,[id]);
    }
    async updateUser(user:User,id:number):Promise<User>{
        const result= await pool.query(UserSql.update,[user.name,user.address,user.age,user.email,user.id]);
        return result.rows[0];
    }
    async getUserById(id:number):Promise<User>{
        const result = await pool.query(UserSql.getById,[id]);
        return result.rows[0];
    }
}