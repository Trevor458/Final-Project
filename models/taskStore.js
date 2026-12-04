// Task data access using MongoDB
var Task = require('./Task');


var PRIORITIES = ["low", "medium", "high"];


// Clean up the raw form input and collect any error messages.
function validate(input = {}) {
  var errors = [];
  var values = {
    title: String(input.title || "").trim(),
    course: String(input.course || "").trim(),
    description: String(input.description || "").trim(),
    dueDate: String(input.dueDate || "").trim(),
    priority: String(input.priority || "medium").toLowerCase(),
  };

  if (!values.title) errors.push("Task title is required.");
  else if (values.title.length > 100) errors.push("Title must be 100 characters or fewer.");
  if (values.course.length > 50) errors.push("Course must be 50 characters or fewer.");
  if (values.description.length > 500) errors.push("Notes must be 500 characters or fewer.");
  if (!values.dueDate) errors.push("A due date is required.");
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate) || isNaN(Date.parse(values.dueDate))) {
    errors.push("Due date is not a valid date.");
  }
  if (!PRIORITIES.includes(values.priority)) errors.push("Priority must be low, medium, or high.");

  return { values, errors };
}

// Every query includes the user id, so people can only touch their own tasks.
async function getAll(userId) {
  return Task.find({ user: userId }).lean();
}

async function getById(id, userId) {
  return Task.findOne({ _id: id, user: userId }).lean();
}

async function create(values, userId) {
  return Task.create({ ...values, user: userId });
}

async function update(id, userId, values) {
  return Task.findOneAndUpdate({ _id: id, user: userId }, values, { runValidators: true });
}

async function toggleComplete(id, userId) {
  var task = await Task.findOne({ _id: id, user: userId });
  if (!task) return null;
  task.completed = !task.completed;
  task.completedAt = task.completed ? new Date() : null;
  return task.save();
}

async function remove(id, userId) {
  return Task.findOneAndDelete({ _id: id, user: userId });
}

module.exports = { validate, getAll, getById, create, update, toggleComplete, remove };