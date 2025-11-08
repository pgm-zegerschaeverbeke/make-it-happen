import { $newTaskModal, $newTaskForm, closeTaskModal } from "./CreateTask.js";
import { togglePopup } from "../components/SidebarAdjust.js";
import { loadTasksByCategory } from "../main.js";

export function attachCategoryEventListeners($container) {
  // Event listeners voor category switches
  $container.querySelectorAll(".sidebar__item").forEach((item) => {
    item.addEventListener("click", async (event) => {
      //als er op delete word geklikt stopt listener hier
      if (event.target.closest(".delete__category")) {
        return;
      }
      const slug = item.getAttribute("data-slug");

      if (slug) {
        window.history.pushState({}, "", `/${slug}`);

        document.querySelectorAll(".sidebar__item").forEach((el) => {
          el.classList.remove("active");
        });

        item.classList.add("active");

        if ($newTaskModal) {
          closeTaskModal();
        }

        if ($newTaskForm) {
          $newTaskForm.reset();
        }

        await loadTasksByCategory(slug);
      }
    });
  });
}

// Event listeners voor adjust category buttons
export function attachCategoryAdjustEventListeners($container) {
  $container.querySelectorAll(".category__adjust").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const $categoryItem = button.closest(".sidebar__item");
      if ($categoryItem) {
        const slug = $categoryItem.getAttribute("data-slug");
        if (slug) {
          togglePopup(slug);
        }
      }
    });
  });
}
