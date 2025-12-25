const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

// token
const generateAccessToken = (user) => {
   return jwt.sign ({id: user._id},
      process.env.ACCESS_TOKEN_SECRET,
      {expiresIn: "1m"}
   );
};

const generateRefreshToken = (user) => {
   return jwt.sign ({id: user._id},
      process.env.REFRESH_TOKEN_SECRET,
      {expiresIn: "7d"}
   );
};


//register
router.post("/register", async(req, res) => {

   try{const {name, email, password} = req.body;

   const hashedPassword = await bcrypt.hash(password, 10);

   const user = await User.create({
      name, 
      email,
      password: hashedPassword
   });

   res.status(201).json({message: "User Registered Successfully"});
} catch (err) {
   res.status(400).json({error:err.message});
}
});

//Login

router.post("/login", async(req, res) => {
   const {email, password } = req.body;

   const user = await User.findOne({email});
   if(!user) return res.status(401).json({message:"Invalid token"});

   const isMatch = await bcrypt.compare(password, user.password);
   if(!isMatch) return res.status(401).json({message:"Invalid token"});

   const accessToken = generateAccessToken(user);
   const refreshToken = generateRefreshToken(user);

   user.refreshToken = refreshToken;
   await user.save();

   res.json({
      accessToken,
      refreshToken
   });


});

router.post("/refresh", async(req, res) => {
   const {refreshToken} = req.body;

   if(!refreshToken) return res.sendStatus(401);

   const user = await User.findOne({refreshToken});
   if(!user) return res.sendStatus(401);

   jwt.verify(
      refreshToken, process.env.REFRESH_TOKEN_SECRET,
      (err, decoded) => {
         if(err) return res.sendStatus(401);

         const newAccessToken = generateAccessToken(user);
         res.json({accessToken: newAccessToken});
      }
   )
})

module.exports = router;