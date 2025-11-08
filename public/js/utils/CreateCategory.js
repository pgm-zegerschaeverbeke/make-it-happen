import { loadCategories, loadTasksByCategory } from "../main.js";
import { $closeListIcon } from "../components/sidebar-toggle.js";
import { $newTaskModal, closeTaskModal } from "./CreateTask.js";

export function openNewCategoryModal(modal) {
  document.getElementById(`${modal}`).classList.remove("hidden");
}

export function closeNewCategoryModal(modal) {
  document.getElementById(`${modal}`).classList.add("hidden");
}

export function initCreateCategory() {
  $closeListIcon.addEventListener("click", function () {
    closeNewCategoryModal("new-category-modal");
  });
  const $newCategoryButton = document.getElementById("new-list-button");
  $newCategoryButton.addEventListener("click", function () {
    openNewCategoryModal("new-category-modal");
  });
  const $closeButton = document.querySelector(".close");
  $closeButton.addEventListener("click", function () {
    closeNewCategoryModal("new-category-modal");
  });
  const $categorySubmitForm = document.getElementById("new-category-form");
  $categorySubmitForm.addEventListener("submit", handleCategoryFormSubmit);
}

export function showErrorToast(message, duration = 3000) {
  const $toastContainer = document.getElementById('toast-container');
  
  const $toast = document.createElement('div');
  $toast.className = 'toast toast--error';
  $toast.textContent = message;
  
  $toastContainer.appendChild($toast);
  
  // fade in
  setTimeout(() => {
    $toast.style.opacity = '1';
  }, 10);
  
  // fade out
  setTimeout(() => {
    $toast.style.opacity = '0';
    setTimeout(() => {
      $toastContainer.removeChild($toast);
    }, 300);
  }, duration);
}

// nieuwe category toevoegen
async function handleCategoryFormSubmit(event) {
  event.preventDefault();

  const label = document.getElementById("category-label").value.trim();
  const color = document.getElementById("category-color").value;

  try {
    const newCategory = await createCategory(label, color);
    const newSlug = newCategory.category.slug;

    if (!newSlug) throw new Error("No slug returned from API");

    await loadCategories();

    window.history.pushState({}, "", `/${newSlug}`);

    document.querySelectorAll(".sidebar__item").forEach((el) => {
      el.classList.remove("active");
    });

    const newCategoryElement = document.querySelector(
      `[data-slug="${newSlug}"]`
    );
    if (newCategoryElement) {
      newCategoryElement.classList.add("active");
    }

    await loadTasksByCategory(newSlug);

    closeNewCategoryModal("new-category-modal");
    document.getElementById("new-category-form").reset();
    closeTaskModal($newTaskModal);
  } catch (error) {
    console.error("Error adding category:", error);
    showErrorToast(error.message);
  }
}

// category sturen naar back end
async function createCategory(label, color) {
  const response = await fetch("/categories", {
    method: "POST",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ label, color }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create category");
  }

  return data;
}
