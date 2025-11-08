import { loadCategories, loadTasksByCategory } from "../main.js";
import { showErrorToast } from "./CreateCategory.js";

// functie voor te importen in mijn en de logica te initializen
export function initDeleteCategory() {
  document.addEventListener("click", handleCategoryDelete);
}

// delete category op clicks
async function handleCategoryDelete(event) {
  if (event.target.classList.contains("delete__category")) {
    const $categoryItem = event.target.closest(".sidebar__item");
    if (!$categoryItem) return;
    
    const slug = $categoryItem.getAttribute("data-slug");
    
    if (slug) {
      await deleteCategory($categoryItem, slug);
    }
  }
}

// functie die de delete uitvoert
async function deleteCategory($category, slug) {
  try {
    const newSlug = findNextCategory($category);
    
    const response = await deleteCategoryFromServer(slug);

    if (response.ok) {
      $category.remove();
      await navigateToNewCategory(newSlug);
      await loadCategories();
    } else {
      console.error("Failed to delete category.");
    }
  } catch (error) {
    console.error("Error deleting category:", error);
    showErrorToast("An error occurred while deleting the category.")
  }
}

// vorige category bepalen en active zetten
export function findNextCategory($category) {
  const categories = Array.from(document.querySelectorAll(".sidebar__item"))
  const currentIndex = categories.indexOf($category);
  
  if (currentIndex > 0) {
    return categories[currentIndex - 1].getAttribute("data-slug");
  } else {
    return categories[currentIndex + 1]?.getAttribute("data-slug");
  }
}

// delete category request
async function deleteCategoryFromServer(slug) {
  const response = await fetch(`/categories/${slug}`, {
    credentials: 'include',
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  
  return response;
}

// naar nieuwe active category gaan
export async function navigateToNewCategory(newSlug) {
  if (newSlug) {
    window.history.replaceState({}, "", `/${newSlug}`);
    document.querySelectorAll(".sidebar__item").forEach((el) => {
      el.classList.remove("active");
    });
    
    const $newActiveCategory = document.querySelector(
      `[data-slug="${newSlug}"]`
    );
    
    if ($newActiveCategory) {
      $newActiveCategory.classList.add("active");
      await loadTasksByCategory(newSlug);
    }
  } else {
    window.history.replaceState({}, "", "/");
    await loadTasksByCategory("/");
  }
}