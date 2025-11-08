import { fetchData, fetchTasksForCategory } from "./api.js";
import {
  renderList,
  categoryHTML,
  taskHTML,
  getCurrentSlug,
} from "./render.js";
import { initNewTask, $newTaskBtn } from "./utils/CreateTask.js";
import { initDeleteCategory } from "./utils/DeleteCategory.js";
import { initCreateCategory } from "./utils/CreateCategory.js";
import { addLogoutListeners } from "./utils/logout.js";
// const om homepage tasklist te hiden
const $taskList = document.querySelector(".task-list");

export async function loadTasksByCategory(slug) {
  try {
    if (!slug) {
      slug = getCurrentSlug();
    }

    // geen slug = home
    if (!slug || slug === "/") {
      hideTaskInterface();
      return;
    }

    // kijken of category bestaat
    const categories = await fetchData("categories");
    const categoryExists = categories.some((cat) => cat.slug === slug);

    if (!categoryExists) {
      console.error(`Category ${slug} doesn't exist, redirecting to home`);
      window.history.replaceState({}, "", `/`);
      hideTaskInterface();
      return;
    }

    // als category bestaat -> render list met bijhorende taken
    const currentCategory = categories.find((cat) => cat.slug === slug);
    const tasks = await fetchTasksForCategory(slug);

    updateTaskInterface(currentCategory);
    renderList("task-list", tasks, taskHTML);
  } catch (error) {
    console.error("Error loading tasks:", error);
  }
}

function hideTaskInterface() {
  document.querySelector(
    "h2"
  ).textContent = `Get Ready to Conquer the Day (or At Least Check Off One Thing)`;
  if ($taskList) {
    $taskList.style.display = "none";
  }

  if ($newTaskBtn) {
    $newTaskBtn.style.display = "none";
  }
}

function updateTaskInterface(currentCategory) {
  if (!currentCategory) return;

  document.querySelector("h2").textContent = `${currentCategory.label}:`;
  if ($taskList) {
    $taskList.style.display = "flex";
  }

  if ($newTaskBtn) {
    $newTaskBtn.style.display = "flex";
  }
}



export async function loadCategories() {
  const categories = await fetchData("categories");

  renderList("sidebar-list", categories, categoryHTML);

  const currentSlug = getCurrentSlug();

  if (currentSlug) {
    loadTasksByCategory(currentSlug);
  }
}

loadCategories();
initCreateCategory();
initDeleteCategory();
initNewTask();
addLogoutListeners();

