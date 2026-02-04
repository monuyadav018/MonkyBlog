const {validateToken} = require("../services/authentication");
function checkforAuthenticationCookie(cookieName){
    return (req,res, next)=>{
        // req.user = null; 
        if (!req.cookies) {
            return next();
        }
        const tokenCookieValue = req.cookies[cookieName];
        if(!tokenCookieValue){
          return  next();
        }
        try{
            const userPayload = validateToken(tokenCookieValue);
            req.user = userPayload;
        }catch(error){}

       return next();
    };
}

module.exports = { checkforAuthenticationCookie};


