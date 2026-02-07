import { Router } from "express";
import  { signup,signin, signout } from '../controllers/auth.controller';
const authRouter = Router();


//path:/api/v1/auth/sign-up -> POST BODY -> {name, email, password} -> create a new user

authRouter.post('/sign-up', signup);
authRouter.post('/sign-in', signin);
authRouter.post('/sign-out', signout);
export default authRouter;