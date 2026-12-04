
// JSON API for the Angular frontend
var express = require("express");
var bcrypt = require("bcryptjs");
var mongoose = require("mongoose");

var User = require("../models/User");
var store = require("../models/taskStore");
var { decorate, SORTS } = require("../utils/taskHelpers");

var router = express.Router();

// Protect API routes using the existing login session
function ensureApiAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "Please log in first."
    });
  }

  next();
}

// Return user information without exposing the password
function publicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email
  };
}

// Validate MongoDB task IDs
router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      message: "Invalid task ID."
    });
  }

  next();
});


// ==========================================
// AUTHENTICATION API
// ==========================================

// Register a new user
router.post("/auth/register", async (req, res) => {
  try {
    var name = String(req.body.name || "").trim();
    var email = String(req.body.email || "").trim().toLowerCase();
    var password = String(req.body.password || "");

    if (!name || !email || password.length < 8) {
      return res.status(400).json({
        message: "Complete all fields and use at least 8 password characters."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address."
      });
    }

    if (await User.findOne({ email })) {
      return res.status(400).json({
        message: "That email is already registered."
      });
    }

    var hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Account created successfully."
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        message: "That email is already registered."
      });
    }

    res.status(500).json({
      message: "Unable to register."
    });
  }
});


// Log in an existing user
router.post("/auth/login", async (req, res) => {
  try {
    var email = String(req.body.email || "").trim().toLowerCase();
    var password = String(req.body.password || "");

    var user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    // Create a fresh session after successful authentication
    req.session.regenerate((err) => {
      if (err) {
        return res.status(500).json({
          message: "Unable to create login session."
        });
      }

      req.session.userId = user._id.toString();
      req.session.userName = user.name;

      req.session.save((err) => {
        if (err) {
          return res.status(500).json({
            message: "Unable to save login session."
          });
        }

        res.json(publicUser(user));
      });
    });

  } catch (err) {
    res.status(500).json({
      message: "Unable to log in."
    });
  }
});


// Check the current login session
router.get("/auth/me", ensureApiAuth, async (req, res) => {
  try {
    var user = await User.findById(req.session.userId);

    if (!user) {
      return res.status(401).json({
        message: "User not found."
      });
    }

    res.json(publicUser(user));

  } catch (err) {
    res.status(500).json({
      message: "Unable to check session."
    });
  }
});


// Log out the current user
router.post("/auth/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        message: "Unable to log out."
      });
    }

    res.clearCookie("connect.sid");

    res.json({
      message: "Logged out successfully."
    });
  });
});


// ==========================================
// TASK CRUD API
// ==========================================

// READ: retrieve the current user's tasks
router.get("/tasks", ensureApiAuth, async (req, res) => {
  try {
    var tasks = await store.getAll(req.session.userId);

    res.json(tasks.map(decorate).sort(SORTS.due));

  } catch (err) {
    res.status(500).json({
      message: "Unable to retrieve tasks."
    });
  }
});


// READ: retrieve one task
router.get("/tasks/:id", ensureApiAuth, async (req, res) => {
  try {
    var task = await store.getById(
      req.params.id,
      req.session.userId
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json(decorate(task));

  } catch (err) {
    res.status(500).json({
      message: "Unable to retrieve task."
    });
  }
});


// CREATE: add a new task
router.post("/tasks", ensureApiAuth, async (req, res) => {
  try {
    var { values, errors } = store.validate(req.body);

    if (errors.length) {
      return res.status(400).json({
        message: errors.join(" ")
      });
    }

    var task = await store.create(
      values,
      req.session.userId
    );

    res.status(201).json(decorate(task.toObject()));

  } catch (err) {
    res.status(500).json({
      message: "Unable to create task."
    });
  }
});


// UPDATE: edit an existing task
router.put("/tasks/:id", ensureApiAuth, async (req, res) => {
  try {
    var { values, errors } = store.validate(req.body);

    if (errors.length) {
      return res.status(400).json({
        message: errors.join(" ")
      });
    }

    var task = await store.update(
      req.params.id,
      req.session.userId,
      values
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json({
      message: "Task updated successfully."
    });

  } catch (err) {
    res.status(500).json({
      message: "Unable to update task."
    });
  }
});


// UPDATE: mark a task complete or incomplete
router.patch("/tasks/:id/complete", ensureApiAuth, async (req, res) => {
  try {
    var task = await store.toggleComplete(
      req.params.id,
      req.session.userId
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json(decorate(task.toObject()));

  } catch (err) {
    res.status(500).json({
      message: "Unable to change task status."
    });
  }
});


// DELETE: remove a task
router.delete("/tasks/:id", ensureApiAuth, async (req, res) => {
  try {
    var task = await store.remove(
      req.params.id,
      req.session.userId
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json({
      message: "Task deleted successfully."
    });

  } catch (err) {
    res.status(500).json({
      message: "Unable to delete task."
    });
  }
});

module.exports = router;
