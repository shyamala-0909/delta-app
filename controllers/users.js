const User = require("../models/user.js");

module.exports.createUser = async(req,res)=>{
    try{
      let {username ,email ,password} = req.body;
      const newUser = new User({email,username});
      const registerdUser = await User.register(newUser,password);
      req.login(registerdUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Registration Successful!");
      res.redirect("/listings");
      });
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    } 
}

module.exports.renderUserSignUp =(req,res) =>{
    res.render("users/signup.ejs");
}

module.exports.renderUserLogin = (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login =  async(req,res)=>{
        req.flash("success","Logged In successfully");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
}


module.exports.logout = (req,res)=>{
   req.logout((err)=>{
     if(err){
        return next(err);
     }
     req.flash("success","you are logged out!!!");
     res.redirect("/listings");
   });
}