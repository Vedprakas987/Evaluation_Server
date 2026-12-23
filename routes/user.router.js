const express = require("express")
const userRouter = express.Router()
const bcrypt = require("bcrypt")
const jsw = require("jsonwebtoken")
const { UserModel } = require("../model/user.model")
userRouter.use(express.json())

// REGISTER = create a new user
userRouter.post("/register", async (req, res) => {
  try {
    // 1) Get data sent by the client
    const { name, email, password, gender, age, city, is_married } = req.body

    // 2) Convert plain password into a secret hash
    const hashedPassword = await bcrypt.hash(password, 3)

    // 3) Create user with hashed password (not the real password)
    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword,
      gender,
      age,
      city,
      is_married,
    })

    // 4) Save user in database
    await newUser.save()

    // 5) Send success message
    res.send({ msg: "new user is added" })
  } catch (error) {
    res.status(500).send({ msg: "register failed", error: error.message })
  }
})

userRouter.post("/login",async(req,res)=>{
    const {email,password} = req.body
    const user = await UserModel.find({email})
    console.log(user)
    if(user){
    bcrypt.compare(password,user[0].password, function(err, result) {
    if(result){
     res.send({"msg":"login Sucessfull",token:jsw.sign({"userID":user[0]._id},"masai")})
    }else{
     res.send({"msg":"please fill correct detail"})
    }
 });
    }
 })
module.exports={
    userRouter
}