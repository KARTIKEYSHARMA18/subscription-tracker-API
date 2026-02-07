import  { Router } from "express";
import  {authorize}  from "../middlewares/auth.middleware.js";
import { createSubscription,getUserSubscriptions } from "../controllers/subscription.controller.js";
const subscriptionRouter = Router();
subscriptionRouter.get('/upcoming-renewals', (req, res) => 
    res.send({title: 'GET upcoming renweals '})
    );
subscriptionRouter.get('/', (req, res) => 
    res.send({title: 'GET all subscriptition'})
);
subscriptionRouter.get('/:id', (req, res) => 
    res.send({title: 'GET subscriptition details'})
);
subscriptionRouter.post('/',authorize, createSubscription);
subscriptionRouter.put('/:id', (req, res) => 
    res.send({title: 'update the  subscriptition'})
);
subscriptionRouter.delete('/:id', (req, res) => 
    res.send({title: 'delete subscriptition'})
);
subscriptionRouter.get('/users/:id',authorize, getUserSubscriptions);
subscriptionRouter.put('/:id/cancel', (req, res) => 
    res.send({title: 'cancel subscriptition'})
);
export default subscriptionRouter;