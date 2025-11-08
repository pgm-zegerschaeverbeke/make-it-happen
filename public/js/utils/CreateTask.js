import { loadTasksByCategory } from "../main.js";
import { showErrorToast } from "./CreateCategory.js";

export const $newTaskForm = document.querySelector(".new-task__form");
export const $newTaskModal = document.querySelector(".modal--new-task");
export const $newTaskBtn = document.querySelector(".btn--new-task");
const $newTaskCloseBtn = document.querySelector(".new-task__close");

export function initNewTask() {
  document.addEventListener("DOMContentLoaded", function () {
    initNewTaskModal();
    setupNewTaskFormSubmission();
  });
}

export function closeTaskModal() {
  $newTaskModal.classList.add("hidden");
  $newTaskModal.classList.remove("display-flex");
}

export function getActiveSlugFromUrl() {
  return window.location.pathname.replace("/", ""); 
}

function openTaskModal() {
  $newTaskModal.classList.remove("hidden");
  $newTaskModal.classList.add("display-flex");
}

function initNewTaskModal() {
  // modal eerst hidden
  $newTaskModal.classList.add("hidden");
  $newTaskModal.classList.remove("display-flex");

  // open en close events voor TaskModal
  $newTaskBtn.addEventListener("click", openTaskModal);
  $newTaskCloseBtn.addEventListener("click", closeTaskModal);
}

function setupNewTaskFormSubmission() {
  $newTaskForm.addEventListener("submit", handleTaskSubmit);

  async function handleTaskSubmit(event) {
    event.preventDefault();

    const taskContent = $newTaskForm.querySelector('input[name="label"]').value;
    const activeSlug = getActiveSlugFromUrl();

    if (!activeSlug) {
      console.error("Cannot add task: No category selected");
      return;
    }

    try {
      const category = await fetchCategoryBySlug(activeSlug);
      await createNewTask(taskContent, category.id);
      await loadTasksByCategory(activeSlug);

      closeAndResetForm();
    } catch (error) {
      console.error("Error creating task:", error);
      showErrorToast("Failed to create task. Please try again.");
    }
  }
}

async function fetchCategoryBySlug(slug) {
  const response = await fetch(`/categories/${slug}`);
  if (!response.ok) {
    throw new Error("Failed to fetch category information");
  }
  return await response.json();
}

async function createNewTask(taskContent, categoryId) {
  const newTask = {
    task_content: taskContent,
    category_id: categoryId,
  };

  const response = await fetch(`/tasks`, {
    method: "POST",
    credentials: 'include',
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTask),
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  return response;
}

function closeAndResetForm() {
  $newTaskModal.classList.add("hidden");
  $newTaskModal.classList.remove("display-flex");
  $newTaskForm.reset();
}
