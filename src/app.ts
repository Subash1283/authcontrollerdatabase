import express, { Router } from "express";
import dotenv from "dotenv";
import userRouter from "./router/user.router";
import assignmentRouter from "./router/assignment.router"
import  teacherLogbook  from "./router/logbook.router"
import authuser from "./router/auth.router"

import { errorHandler } from "./middleware/errorhandler";
dotenv.config();

const app = express();
app.use(express.json());
app.use("/user", userRouter);
app.use("/assignment",assignmentRouter);
app.use("/logbook",teacherLogbook);
app.use("/auth",authuser);


app.use(errorHandler)
export default app;