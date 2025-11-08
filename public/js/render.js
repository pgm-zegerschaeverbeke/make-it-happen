import { handleEditCategoryEventListeners } from "./utils/EditCategory.js";
import attachDeleteTaskEventListeners from "./utils/DeleteTask.js";
import { getActiveSlugFromUrl } from "./utils/CreateTask.js";
import {
  attachCategoryEventListeners,
  attachCategoryAdjustEventListeners,
} from "./utils/categoryListeners.js";
import { handleEditTaskEventListeners } from "./utils/EditTask.js";
import { attachTaskCompletionListeners } from "./utils/TaskCompletion.js";

export function getCurrentSlug() {
  return getActiveSlugFromUrl();
}

export function renderList(htmlContainer, items, createHTML) {
  const $container = document.getElementById(htmlContainer);
  if (!$container) {
    console.error(`Container with id ${htmlContainer} not found.`);
    return;
  }
  const currentSlug = getCurrentSlug();

  if (items.length === 0) {
    // lege variable voor de empty message
    let emptyMessage = "";

    if (htmlContainer === "task-list") {
      emptyMessage = `
        <li class="task-list__item"><div class="task-list__item-content">This list is empty! Looks like you need to add some tasks!</div></li>
      `;
    } else if (htmlContainer === "sidebar-list") {
      emptyMessage = `
        <li class="sidebar__item">Try creating a new category by pressing the "Create New List" button!</li>
      `;
    }

    $container.innerHTML = emptyMessage;
  } else {
    $container.innerHTML = items
      .map((item) => createHTML(item, currentSlug))
      .join("");

    if (htmlContainer === "sidebar-list") {
      attachCategoryEventListeners($container);
      attachCategoryAdjustEventListeners($container);
      handleEditCategoryEventListeners();
    } else if (htmlContainer === "task-list") {
      attachDeleteTaskEventListeners();
      handleEditTaskEventListeners();
      attachTaskCompletionListeners();
    }
  }
}

export function categoryHTML(category, currentSlug) {
  const isActive = `${category.slug}` === currentSlug ? "active" : "";

  return `
    <li class="list__item">
        <div class="sidebar__item ${isActive}" data-slug="${category.slug}">
                <div class="category__left">
                    <svg fill="${category.color}" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg"
                        xmlns:xlink="http://www.w3.org/1999/xlink" width="12px" height="12px"
                        viewBox="0 0 483.48 483.48" xml:space="preserve">
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                        <g id="SVGRepo_iconCarrier">
                            <g>
                                <g>
                                    <path
                                        d="M361.08,0H122.4C54.799,0,0,54.798,0,122.4v238.68c0,67.602,54.799,122.4,122.4,122.4h238.68 c67.602,0,122.4-54.799,122.4-122.4V122.4C483.48,54.798,428.682,0,361.08,0z">
                                    </path>
                                </g>
                            </g>
                        </g>
                    </svg>
                    <p>${category.label}</p>
                </div>

                <svg class="category__adjust" width="24px" height="24px" viewBox="0 0 24 24"  xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M12 12H12.01M12 6H12.01M12 18H12.01M13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12C11 11.4477 11 11 12 11C12.5523 11 13 11.4477 13 12ZM13 18C13 18.5523 12.5523 19 12 19C11.4477 19 11 18.5523 11 18C11 17.4477 11.4477 17 12 17C12.5523 17 13 17.4477 13 18ZM13 6C13 6.55228 12.5523 7 12 7C11.4477 7 11 6.55228 11 6C11 5.44772 11.4477 5 12 5C12.5523 5 13 5.44772 13 6Z"
                         stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    </path>
                </svg>

                 <ul class="adjust-popup hidden" id="popup-${category.slug}">
                    <li class="adjust-popup__item edit__category">Edit</li>
                    <li class="adjust-popup__item delete__category">Delete</li>
                 </ul>
        </div>
        <div id="edit-category-${category.slug}" class="modal hidden">
        <span class="close__edit-category">&times;</span>
        <form  class="form edit-category__form">
        
            <label>
                <span>Label:</span>
                <input type="text" name="label" value="${category.label}" required />
            </label>
            <label>
                <span>Color:</span>
                <input type="color" name="color" value="${category.color}" />
            </label>
            <button type="submit" class="btn btn--submit-category">Edit Category</button>
        </form>
        </div>
        
    </li>
  `;
}

export function taskHTML(task) {
  return `
<li class="task-list__item" data-task-id="${task.id}" data-category-id="${
    task.category_id
  }">
    <div class="task-list__item-content">
        <input type="checkbox" class="task-list__checkbox" ${
          task.is_done ? "checked" : ""
        }>
        <span class="task-list__text">${task.task_content}</span>
        <div class="task-list__item-options">
            <span class="task-list__edit">
                <svg width="1.2rem" height="1.2rem" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path
                            d="M21.2799 6.40005L11.7399 15.94C10.7899 16.89 7.96987 17.33 7.33987 16.7C6.70987 16.07 7.13987 13.25 8.08987 12.3L17.6399 2.75002C17.8754 2.49308 18.1605 2.28654 18.4781 2.14284C18.7956 1.99914 19.139 1.92124 19.4875 1.9139C19.8359 1.90657 20.1823 1.96991 20.5056 2.10012C20.8289 2.23033 21.1225 2.42473 21.3686 2.67153C21.6147 2.91833 21.8083 3.21243 21.9376 3.53609C22.0669 3.85976 22.1294 4.20626 22.1211 4.55471C22.1128 4.90316 22.0339 5.24635 21.8894 5.5635C21.7448 5.88065 21.5375 6.16524 21.2799 6.40005V6.40005Z"
                            stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                        <path
                            d="M11 4H6C4.93913 4 3.92178 4.42142 3.17163 5.17157C2.42149 5.92172 2 6.93913 2 8V18C2 19.0609 2.42149 20.0783 3.17163 20.8284C3.92178 21.5786 4.93913 22 6 22H17C19.21 22 20 20.2 20 18V13"
                            stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                    </g>
                </svg></span>
            <span class="task-list__delete">&times;</span>
        </div>
    </div>
    <div class="edit-task hidden">
        <span class="edit-task__close">&times;</span>
        <form  class="form edit-task__form">
        
            <label class="edit-task__input">
                <span>Edit your task:</span>
                <input type="text" name="task_content" value="${
                  task.task_content
                }" required />
            </label>
            <button type="submit" class="btn btn--submit-task">Edit Task</button>
        </form>
    </div>
</li>
  `;
}
