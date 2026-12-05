
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService, TaskInput } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  imports: [RouterLink, FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {

  private taskService = inject(TaskService);
  private router = inject(Router);

  errorMessage = '';
  isLoading = false;

  // Default values for the Add Task form
  task: TaskInput = {
    title: '',
    course: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  };

  // Send the completed form to the backend
  onAddTask(): void {

    this.errorMessage = '';

    if (!this.task.title.trim() || !this.task.dueDate) {
      this.errorMessage = 'Please enter a task title and due date.';
      return;
    }

    this.isLoading = true;

    this.taskService.createTask(this.task).subscribe({
      next: () => {
        this.isLoading = false;

        // Return to the dashboard after saving
        this.router.navigate(['/tasks']);
      },

      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Unable to add task.';
      }
    });
  }
}
