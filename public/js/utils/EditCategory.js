import { loadCategories, loadTasksByCategory } from "../main.js";
import { showErrorToast } from "./CreateCategory.js";


// om te tracken wat de huidige open edit category modal is
let currentOpenModal = null;

export function handleEditCategoryEventListeners() {
  attachCloseButtonListeners();
  attachOpenButtonListeners();
  initializeCategoryEditForms();
}

function attachCloseButtonListeners() {
  document.querySelectorAll(".close__edit-category").forEach((button) => {
    button.addEventListener("click", handleCloseButtonClick);
  });
}

function handleCloseButtonClick() {
  const modal = this.closest(".modal");
  if (modal) {
    modal.classList.add("hidden");
    currentOpenModal = null;
  } else {
    console.error("Edit Category modal not found");
  }
}

function attachOpenButtonListeners() {
  document.querySelectorAll(".edit__category").forEach((button) => {
    button.addEventListener("click", handleOpenButtonClick);
  });
}

function handleOpenButtonClick() {
  const sidebarItem = this.closest(".list__item").querySelector(".sidebar__item");
  
  if (!sidebarItem) {
    console.error("Sidebar item not found.");
    return;
  }
  
  const categorySlug = sidebarItem.getAttribute("data-slug");
  const modalId = `edit-category-${categorySlug}`;
  const $popup = document.getElementById(`popup-${categorySlug}`);
  
  const modal = document.getElementById(modalId);
  if (!modal) {
    console.error(`Modal with ID '${modalId}' not found.`);
    return;
  }
  
  attachSlugToForm(modal, categorySlug);
  closeCurrentEditCategoryModalIfDifferent(modal);
  
  // toon huidige popup
  modal.classList.remove("hidden");
  
  // sluit de delete/edit popup
  if ($popup) {
    $popup.classList.add("hidden");
  }
  
  // zet dit als de huidige open edit form
  currentOpenModal = modal;
}

function attachSlugToForm(modal, categorySlug) {
  // slug op form voor gebruik later
  const $form = modal.querySelector(".edit-category__form");
  if ($form) {
    $form.setAttribute("data-original-slug", categorySlug);
  }
}

function closeCurrentEditCategoryModalIfDifferent(newModal) {
  // Als er al een edit popup open staat gaat deze dicht bij aanklikken
  if (currentOpenModal && currentOpenModal !== newModal) {
    currentOpenModal.classList.add("hidden");
  }
}

// Initialize functie voor edit category logica
function initializeCategoryEditForms() {
  document.querySelectorAll(".edit-category__form").forEach((form) => {
    form.addEventListener("submit", handleCategoryEditFormSubmit);
  });
}

// edit category form submissie
async function handleCategoryEditFormSubmit(event) {
  event.preventDefault();

  const $form = event.target;
  const oldSlug = $form.getAttribute("data-original-slug");
  const formData = new FormData($form);

  const categoryData = {
    label: formData.get("label").trim(),
    color: formData.get("color"),
  };

  if (!validateEditCategoryFormData(categoryData)) return;

  const newSlug = generateSlugFromLabel(categoryData.label);
  try {
    // kijken of slug bestaat
    if (await doesSlugExist(newSlug, oldSlug)) {
      showErrorToast("A category with this name already exists. Please choose another.");
      return;
    }

    const updatedCategory = await updateCategory(oldSlug, categoryData);
    await handleSuccessfulCategoryEdit(
      $form.closest(".modal"),
      updatedCategory
    );
  } catch (error) {
    handleEditCategoryError(error);
  }
}

// check of data in de edit category form goed is
function validateEditCategoryFormData(data) {
  if (!data.label || !data.color) {
    showErrorToast("Please fill in all fields.")
    return false;
  }
  return true;
}

// slug maken van label, spaties weg en speciale tekens weg
function generateSlugFromLabel(label) {
  return label
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// kijken of category al bestaat
async function doesSlugExist(newSlug, oldSlug) {
  const categoriesResponse = await fetch("/categories");
  const categories = await categoriesResponse.json();

  return categories.some(
    (category) => category.slug === newSlug && category.slug !== oldSlug
  );
}

// Update category
async function updateCategory(oldSlug, categoryData) {
  const response = await fetch(`/categories/${oldSlug}`, {
    method: "PUT",
    credentials: 'include',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(categoryData),
  });

  if (!response.ok) {
    throw new Error("Failed to update category.");
  }

  const result = await response.json();

  if (!result.category.slug) {
    throw new Error("Updated category does not contain a slug.");
  }

  return result;
}

// sucesvolle update
async function handleSuccessfulCategoryEdit(modal, updatedCategory) {
  // edit popup sluiten
  modal.classList.add("hidden");
  currentOpenModal = null;

  // url veranderen naar nieuwe slug
  const newSlug = updatedCategory.category.slug;
  
  // slug vervangen
  window.history.replaceState({}, "", `/${newSlug}`);

  // Categories opnieuw ophalen
  await loadCategories();

  // active category instellen
  updateActiveCategory(newSlug);

  // taken laden voor de category
  await loadTasksByCategory(newSlug);
}

// active category updaten in sidebar
function updateActiveCategory(slug) {
  document
    .querySelectorAll(".sidebar__item")
    .forEach((el) => el.classList.remove("active"));

  const updatedSidebarItem = document.querySelector(`[data-slug="${slug}"]`);
  if (updatedSidebarItem) {
    updatedSidebarItem.classList.add("active");
  } else {
    console.error("Updated sidebar item not found in the DOM.");
  }
}

// Handle update errors
function handleEditCategoryError(error) {
  console.error("Error updating category:", error);
}
