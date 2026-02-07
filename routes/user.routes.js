import { Router } from "express";
import { getUsers, getUser } from "../controllers/user.controller.js";
const userRouter = Router();

import { authorize } from "../middlewares/auth.middleware.js";


//GET /users -> get all users
//GET /users/:id ->get user by id //123 4123 1234
userRouter.get('/',authorize, getUsers);
userRouter.get('/:id',authorize, getUser);
userRouter.post('/', (req, res) => 
    res.send({title: 'create new user'})
);
userRouter.put('/:id', (req, res) => 
    res.send({title: 'update user'})
);
userRouter.delete('/:id', (req, res) => 
    res.send({title: 'delete the user'})
);
export default userRouter;