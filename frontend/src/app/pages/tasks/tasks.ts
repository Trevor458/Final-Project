
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-tasks',
  imports: [RouterLink],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {

  private taskService = inject(TaskService);

  tasks = signal<Task[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');
  isUpdating = signal(false);

  // Load saved tasks when the page opens
  ngOnInit(): void {
    this.loadTasks();
  }

  // Retrieve tasks from MongoDB through the API
  loadTasks(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Unable to load tasks.'
        );
        this.isLoading.set(false);
      }
    });
  }

  // Count pending tasks
  get pendingCount(): number {
    return this.tasks().filter(task => !task.completed).length;
  }

  // Count completed tasks
  get completedCount(): number {
    return this.tasks().filter(task => task.completed).length;
  }

  // Mark a task as completed or incomplete
  toggleComplete(id: string): void {
    this.isUpdating.set(true);
    this.errorMessage.set('');

    this.taskService.toggleComplete(id).subscribe({
      next: () => {
        this.isUpdating.set(false);
        this.loadTasks();
      },
      error: (error) => {
        this.isUpdating.set(false);
        this.errorMessage.set(
          error.error?.message || 'Unable to update task status.'
        );
      }
    });
  }

  // Delete a task after confirmation
  deleteTask(id: string): void {

    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }

    this.isUpdating.set(true);
    this.errorMessage.set('');

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.isUpdating.set(false);
        this.loadTasks();
      },
      error: (error) => {
        this.isUpdating.set(false);
        this.errorMessage.set(
          error.error?.message || 'Unable to delete task.'
        );
      }
    });
  }
}
