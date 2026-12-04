var express = require('express');
var mongoose = require('mongoose')
var { ensureAuth } = require("../middleware/auth");
var store = require("../models/taskStore");
var { decorate, todayISO, SORTS } = require("../utils/taskHelpers");
var router = express.Router();

// Bad ids (like /tasks/abc/edit) go back to the list instead of crashing
router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.redirect("/tasks");
  next();
});

/* GET home page. */
router.get('/', function(req, res, next) {
 res.render('index', { title: 'StudyFlow' });
});

/* READ: the logged-in user's tasks */
router.get("/tasks", ensureAuth, async (req, res) => {
  const tasks = (await store.getAll(req.session.userId)).map(decorate);
  res.render("tasks", {
    title: "My Tasks - StudyFlow",
    upcoming: tasks.filter((t) => !t.completed).sort(SORTS.due),
    completed: tasks.filter((t) => t.completed),
  });
});

/* CREATE: show the empty form */
router.get("/add", ensureAuth, (req, res) => {
  res.render("add", {
    title: "Add Task - StudyFlow",
    values: { priority: "medium" },
    errors: [],
    minDate: todayISO(),
  });
});

/* CREATE: validate and save */
router.post("/create", ensureAuth, async (req, res) => {
  const { values, errors } = store.validate(req.body);
  if (errors.length) {
    return res.status(400).render("add", {
      title: "Add Task - StudyFlow",
      values,
      errors,
      minDate: todayISO(),
    });
  }
  await store.create(values, req.session.userId);
  res.redirect("/tasks");
});

/* UPDATE: show the form filled with the task */
router.get("/tasks/:id/edit", ensureAuth, async (req, res) => {
  const task = await store.getById(req.params.id, req.session.userId);
  if (!task) return res.redirect("/tasks");
  res.render("edit", { title: "Edit Task - StudyFlow", taskId: task._id, values: task, errors: [] });
});

/* UPDATE: validate and save changes */
router.post("/tasks/:id/update", ensureAuth, async (req, res) => {
  const { values, errors } = store.validate(req.body);
  if (errors.length) {
    return res.status(400).render("edit", {
      title: "Edit Task - StudyFlow",
      taskId: req.params.id,
      values,
      errors,
    });
  }
  await store.update(req.params.id, req.session.userId, values);
  res.redirect("/tasks");
});

/* UPDATE: mark done / undo */
router.post("/tasks/:id/complete", ensureAuth, async (req, res) => {
  await store.toggleComplete(req.params.id, req.session.userId);
  res.redirect("/tasks");
});

/* DELETE */
router.post("/tasks/:id/delete", ensureAuth, async (req, res) => {
  await store.remove(req.params.id, req.session.userId);
  res.redirect("/tasks");
});

module.exports = router;
