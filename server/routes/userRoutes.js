const express= require('express');
const { userRegister, loginUser, getUserData, getCars } = require('../controllers/userController');
const protect = require('../middleware/auth')
const userRouter = express.Router();


userRouter.post('/register', userRegister)
userRouter.post('/login',loginUser)
userRouter.get('/data',protect,getUserData)
userRouter.get('/cars',getCars)




module.exports= userRouter