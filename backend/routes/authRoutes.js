 const router = require("express").Router();

const {
  signup,
  login,
  logout,
  verifyUser,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

// Verify logged-in user
router.get("/verify", authMiddleware, verifyUser);

module.exports = router;