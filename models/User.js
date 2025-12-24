const mongoose  = require("mongoose");

const userSchema = new mongoose.Schema({
   name : {
      type: String
   },
   email: {
      type: String,
      unique: true
   },
   password: {
      type: String,
   },
   refreshToken: String
})

module.exports = mongoose.model("User", userSchema);