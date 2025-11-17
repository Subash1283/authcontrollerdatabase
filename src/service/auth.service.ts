import { pool } from "../config/database";
import { UserAuth } from "../model/auth.model";
import { AuthSql } from "../sql/auth.sql";
import { AppError } from "../error/app.error";
import { Result } from "pg";
import bcrypt from "bcryptjs";

export class AuthService {
  async findUserByEmail(email: string): Promise<UserAuth> {
    const result = await pool.query(AuthSql.findUserByEmail, [email]);
    return result.rows[0];
  }

  async insertQuery(UserAuth: Omit<UserAuth, "id">): Promise<UserAuth> {
    const user: UserAuth = await this.findUserByEmail(UserAuth.email!);

    if (user)
      throw new AppError("Email already registered", 409, {
        email: "the email is already used",
      });
    const hashpassword = await bcrypt.hash(UserAuth.password!, 10);
    const result = await pool.query(AuthSql.insert, [
      UserAuth.name,
      UserAuth.email,
      hashpassword,
      UserAuth.role,
    ]);
    return result.rows[0];
  }
}
