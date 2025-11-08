import { getActiveSlugFromUrl } from "./CreateTask.js";
import { loadTasksByCategory } from "../main.js";
import { showErrorToast } from "./CreateCategory.js";


export default function attachDeleteTaskEventListeners() {
  document.querySelectorAll(".task-list__delete").forEach((deleteBtn) => {
    deleteBtn.addEventListener("click", handleTaskDelete);
  });
}

async function handleTaskDelete(event) {
  const taskItem = event.target.closest(".task-list__item");
  const taskId = taskItem.getAttribute("data-task-id");

  if (!taskId) {
    console.error("Task ID not found");
    return;
  }

  try {
    const response = await fetch(`/tasks/${taskId}`, {
      method: "DELETE",
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error("Failed to delete task");
    }

    // category ophalen uit url
    const activeSlug = getActiveSlugFromUrl();

    // taken herladen na delete -> nodig om de empty task list message te displayen als de list leeg is
    if (activeSlug) {
      await loadTasksByCategory(activeSlug);
    }


  } catch (error) {
    console.error("Error deleting task:", error);
    showErrorToast("Failed to delete task. Please try again.")
  }
}
