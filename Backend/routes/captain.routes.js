const { registerCaptain, loginCaptain, profileCaptain, logoutCaptain } = require("../controllers/captainController");
const { captainAuth } = require("../middleware/auth");

const router = require("express").Router();

router.post('/signin',registerCaptain)
router.post('/login',loginCaptain)
router.get('/profile',captainAuth,profileCaptain)
router.get('/logout',captainAuth,logoutCaptain)

module.exports = router;