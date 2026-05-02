import ratelimit from "../config/upstash.js";

const rateLimiter = async (req,res,next) =>{
    try{
        const {success} = await ratelimit.limit("my-limit-key") //in original use case we use userid/ip-address so that rate limit happens for specific user not all users

        if(!success){
            return res.status(429).json({
                message: "too many requests, please try again later"
            });
        }
        
        next();

    }catch(error){
        console.log("Rate limit error", error);
        next(error);
    }
};

export default rateLimiter;