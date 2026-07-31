import { Router } from "express";
import { createUser , getUsers  , getUserById , deleteUser} from "../controllers/user.controller";

const userRouter = Router();

// since base path is already /users in server.ts
userRouter.post("/", createUser);
userRouter.get("/", getUsers);
userRouter.get("/:id", getUserById);
userRouter.delete("/:id", deleteUser);


export default userRouter;