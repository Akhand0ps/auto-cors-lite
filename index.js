
/**
 * auto-cors-lite
 * A zero-dependency CORS middleware for Express.
 * Automatically handles preflight requests and mirros or restricts origins
*/






function autoCorsLite(options = {}){

    const { allowOrigins=["*"],allowedCredentials = true} = options;

    return function(req,res,next){

        const origin = req.headers.origin;


        //Determine if origin is allowed

        const isAllowed = allowOrigins.include("*") || (origin && allowOrigins.includes(origin));

        if(isAllowed && origin){
            res.setHeader('Access-Control-Allow-Origin',origin);
        }else if(allowOrigins.include("*")){
            res.setHeader('Access-Control-Allow-Origin',"*");
        }




        res.setHeader(
            "Access-Control-Allow-Methods",
            "GET,POST,PUT,DELETE,OPTIONS"
        );
        res.setHeader(
            "Access-Control-Allow-Headers",
            "Conten-Type,Authorization"
        );

        if(allowedCredentials){

            res.setHeader("Access-Control-Allow-Crendentials","true");
        }

        //handle preflight requests

        if(req.method ==="OPTIONS"){
            return res.sendStatus(204);
        }
        next();
    };
}


module.exports = autoCorsLite;