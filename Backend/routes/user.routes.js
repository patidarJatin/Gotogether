const { registerUser, loginUser, profile, logoutUser } = require("../controllers/userController");
const { userAuth } = require("../middleware/auth");

const router = require("express").Router();

router.post('/register',registerUser)
router.post('/login',loginUser)
router.get('/profile',userAuth,profile)
router.get('/logout',userAuth,logoutUser)

module.exports = router;