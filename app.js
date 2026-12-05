// Load the secrets from the .env file
require("dotenv").config();

var express = require("express");
var path = require("path");
var mongoose = require("mongoose");
var session = require("express-session");
var connectMongo = require("connect-mongo");
var MongoStore = connectMongo.MongoStore || connectMongo.default || connectMongo;
var { setUser } = require("./middleware/auth");

var app = express();

// Set up EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "node_modules")));

// Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

// Sessions remember who is logged in. They are stored in Atlas so they survive restarts.
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
  })
);

// Make the logged-in user's name available to every page
app.use(setUser);

// Import the Express Generator routes
var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var authRouter = require("./routes/auth");
// JSON API used by the Angular frontend
var apiRouter = require("./routes/api");

// Connect the routes
app.use("/api", apiRouter);
app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/", authRouter);

// Export the app for Express Generator's bin/www
module.exports = app;