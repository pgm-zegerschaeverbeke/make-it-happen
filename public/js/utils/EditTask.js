import { loadTasksByCategory } from "../main.js";

let currentEditTask = null;

export function handleEditTaskEventListeners() {
  attachCloseEditTaskListeners();
  attachOpenEditTaskEventListeners();
  initializeTaskEditForms();
}

function attachCloseEditTaskListeners() {
  const $editTaskCloseBtns = document.querySelectorAll(".edit-task__close");
  $editTaskCloseBtns.forEach((button) => {
    button.addEventListener("click", handleCloseEditTaskButtonClick);
  });
}

function attachOpenEditTaskEventListeners() {
  const $editTaskOpenBtns = document.querySelectorAll(".task-list__edit");
  $editTaskOpenBtns.forEach((button) => {
    button.addEventListener("click", handleOpenEditTaskButtonClick);
  });
}

function handleCloseEditTaskButtonClick() {
  console.log("Close edit task button clicked!");
  
  const $modal = this.closest(".edit-task");
  if ($modal) {
    $modal.classList.add("hidden");
    currentEditTask = null;
  } else {
    console.error("Edit Task modal not found");
  }
}

function handleOpenEditTaskButtonClick(event) {
  console.log("edit task button clicked!");
  
  const $taskItem = event.target.closest('.task-list__item');
  const $editTaskForm = $taskItem.querySelector('.edit-task');
  
  closeCurrentEditTaskModalIfDifferent($editTaskForm)
  $editTaskForm.classList.remove('hidden');
  
  currentEditTask = $editTaskForm;
}

function closeCurrentEditTaskModalIfDifferent($editTaskForm){
  if (currentEditTask && currentEditTask !== $editTaskForm) {
    currentEditTask.classList.add('hidden');
  }
}

function initializeTaskEditForms() {
  document.querySelectorAll(".edit-task__form").forEach((form) => {
    form.addEventListener("submit", handleTaskEditFormSubmit);
  });
}

async function handleTaskEditFormSubmit(event) {
  event.preventDefault();
  
  const $form = event.target;
  const $taskItem = $form.closest('.task-list__item');
  const taskId = $taskItem.dataset.taskId;
  
  // data ophalen van form
  const formData = new FormData($form);
  const taskData = {
    task_content: formData.get('task_content'),
    category_id: parseInt($taskItem.dataset.categoryId) // moet integer zijn
  };
  
  try {
    // api call
    await updateTask(taskId, taskData);
    
    // sluit de edit-task modal
    const $modal = $form.closest('.edit-task');
    $modal.classList.add('hidden');
    currentEditTask = null;
    
    // refreshed de task display
    await loadTasksByCategory();
  } catch (error) {
    console.error('Error updating task:', error);
  }
}

async function updateTask(taskId, taskData) {
  const response = await fetch(`/tasks/${taskId}`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to update task');
  }
  
  const result = await response.json();
  return result.task; // { message: "Task updated successfully.", task: updatedTask } dus .task om de message eruit te sorteren
}