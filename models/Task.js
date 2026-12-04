var mongoose = require("mongoose");

var taskSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    course: { type: String, trim: true, maxlength: 50, default: "" },
    description: { type: String, trim: true, maxlength: 500, default: "" },
    dueDate: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);