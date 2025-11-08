import Task from "../../models/Task.js";
import Category from "../../models/Category.js";

// Get a single task by ID
export const showByCategory = async (req, res, next) => {
  try {
    const categorySlug = req.params.slug;
    const userId = req.session.userId;

    const category = await Category.query().findOne({ slug: categorySlug }).where('user_id', userId);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    const taskItems = await Task.query()
      .where("user_id", userId)
      .where("category_id", category.id);

    res.json(taskItems);
  } catch (error) {
    console.error("Error fetching tasks for category:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get all tasks for user
export const index = async (req, res, next) => {
  const userId = req.session.userId;

  const tasks = await Task.query()
    .where("user_id", userId)
    .orderBy("category_id", "asc");

  return res.json(tasks);
};

// Create a new task
export const store = async (req, res, next) => {
  try {
    const { task_content, category_id } = req.body;
    const userId = req.session.userId;

    if (!task_content || !category_id) {
      return res
        .status(400)
        .json({
          message:
            "Invalid data provided. task_content and category_id are required.",
        });
    }

    // kijk of de category bestaat
    const categoryExists = await Category.query().findById(category_id).where('user_id', userId);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const task = await Task.query().insert({
      task_content,
      category_id,
      user_id: userId,
    });

    res.json({ message: "Task created successfully.", task });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Something went wrong." });
  }
};

export const update = async (req, res, next) => {
  const { id } = req.params;
  const { task_content, category_id } = req.body;
  const userId = req.session.userId;

  try {
    if (!task_content || !category_id) {
      return res
        .status(400)
        .json({
          message:
            "Invalid data provided. task_content and category_id are required.",
        });
    }

    // kijk of taak bestaat
    const task = await Task.query().findOne({ id, user_id: userId });
    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    // kijk of category bestaat
    const categoryExists = await Category.query().findById(category_id);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    // Update task
    const updatedTask = await Task.query().patchAndFetchById(id, {
      task_content,
      category_id,
      user_id: userId,
    });

    res.json({ message: "Task updated successfully.", task: updatedTask });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Something went wrong." });
  }
};

// Delete a task
export const destroy = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.session.userId;

    const taskExists = await Task.query().findOne({ id, user_id: userId });
    if (!taskExists) {
      return res.status(404).json({ message: "Task not found." });
    }

    await Task.query().deleteById(id);
    res.json({ message: "Task deleted successfully." });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    // kijken of juiste data word doorgegeven
    console.log("Update status request:", req.body);

    const { taskId, isDone } = req.body;
    const userId = req.session.userId;

    if (taskId === undefined || isDone === undefined) {
      return res.status(400).json({
        message:
          "Missing required fields. Both taskId and isDone are required.",
      });
    }

    const task = await Task.query().findOne({ id: taskId, user_id: userId });
    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    // enkel is_done updaten
    const updatedTask = await Task.query().patchAndFetchById(taskId, {
      is_done: isDone,
    });

    res.json({
      message: "Task status updated successfully.",
      task: updatedTask,
    });
  } catch (error) {
    console.error("Error updating task status:", error);
    res.status(500).json({ message: "Something went wrong." });
  }
};
