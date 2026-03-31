const express = require('express')

const {registerController, loginController, updateController, requireSignIn} = require('../controllers/userController')

const router = express.Router()

router.post("/register", registerController)

router.post("/login", loginController)

router.put("/update-user", requireSignIn ,updateController)


module.exports = router
