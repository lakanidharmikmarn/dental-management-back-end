const express = require("express");
const {
  register,
  verifyOTP,
  login,
  generateNewTokens,
  logout,
} = require("../../../controllers/auth.controller");
const passport = require("passport");
const router = express.Router();

router.post("/register", register);
router.post("/verifyOTP", verifyOTP);
router.post("/login", login);
router.post("/generateNewTokens", generateNewTokens);
router.post("/logout", logout);
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  function (req, res) {
    // Successful authentication, redirect home.
    res.redirect("/");
  },
);

module.exports = router;
