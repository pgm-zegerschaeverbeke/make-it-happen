export function attachTaskCompletionListeners() {
  const $checkboxes = document.querySelectorAll('.task-list__checkbox');
  
  $checkboxes.forEach($checkbox => {
    $checkbox.addEventListener('change', async function() {
      const $taskItem = this.closest('.task-list__item');
      const taskId = $taskItem.dataset.taskId;
      const isDone = this.checked;
      
      try {
        const requestData = { taskId, isDone };
        
        const response = await fetch('/api/tasks/update-status', {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestData),
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          console.error("Server error response:", errorData);
          throw new Error('Failed to update task status');
        }
        
      } catch (error) {
        console.error('Error updating task status:', error);
        this.checked = !isDone;
      }
    });
  });
}