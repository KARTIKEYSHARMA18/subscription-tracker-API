import Subscription from "../models/subscription.model.js";
export const createSubscription = async (req, res, next) => {
    try{
        const subscription = await Subscription.create({
            ...req.body, 
            user: req.user._id,


        });
        res.status(201).json({ success: true, data: subscription  });
    }
        catch(e){
            next(e);
        }
}
export const getUserSubscriptions = async (req, res, next) => {
  try {
    // Check if the user is the same as the one in the token
    const subscriptions = await Subscription.find({
      user: req.user._id
    });
    res.status(200).json({ success: true, data: subscriptions });
  } catch (e) {
    next(e);
  }
}