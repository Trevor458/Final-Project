var express = require("express");
var bcrypt = require("bcryptjs");
var User = require("../models/User");
var router = express.Router();

// Show the register form
router.get("/register", (req, res) => {
  res.render("register", { title: "Register - StudyFlow", error: null });
});

// Check the form, hash the password, save the new user, then go to login
router.post("/register", async (req, res) => {
  try {
    var name = String(req.body.name || "").trim();
    var email = String(req.body.email || "").trim().toLowerCase();
    var password = String(req.body.password || "");

    if (!name || !email || password.length < 6) {
      return res.status(400).render("register", {
        title: "Register - StudyFlow",
        error: "Name, email, and a password of at least 6 characters are required.",
      });
    }
    if (await User.findOne({ email })) {
      return res.status(400).render("register", {
        title: "Register - StudyFlow",
        error: "That email is already registered.",
      });
    }

    var hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed });
    res.redirect("/login");
  } catch (err) {
    res.status(500).render("register", {
      title: "Register - StudyFlow",
      error: "Something went wrong. Try again.",
    });
  }
});

// Show the login form
router.get("/login", (req, res) => {
  res.render("login", { title: "Login - StudyFlow", error: null });
});

// Compare the password to the saved hash; if it matches, remember the user in the session
router.post("/login", async (req, res) => {
  try {
    var email = String(req.body.email || "").trim().toLowerCase();
    var user = await User.findOne({ email });
    var ok = user && (await bcrypt.compare(String(req.body.password || ""), user.password));

    if (!ok) {
      return res.status(401).render("login", {
        title: "Login - StudyFlow",
        error: "Invalid email or password.",
      });
    }

    req.session.userId = user._id;
    req.session.userName = user.name;
    res.redirect("/tasks");
  } catch (err) {
    res.status(500).render("login", {
      title: "Login - StudyFlow",
      error: "Something went wrong. Try again.",
    });
  }
});

// End the session and return to the login page
router.get("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

module.exports = router;