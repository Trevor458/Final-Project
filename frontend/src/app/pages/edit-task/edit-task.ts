
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService, TaskInput } from '../../services/task.service';

@Component({
  selector: 'app-edit-task',
  imports: [RouterLink, FormsModule],
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.css',
})
export class EditTask implements OnInit {

  private taskService = inject(TaskService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  taskId = '';
  isLoading = signal(true);
  isSaving = signal(false);
  taskLoaded = signal(false);
  errorMessage = signal('');

  // Default form values
  task: TaskInput = {
    title: '',
    course: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  };

  // Get the task ID when the page opens
  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.taskId) {
      this.errorMessage.set('Invalid task ID.');
      this.isLoading.set(false);
      return;
    }

    this.loadTask();
  }

  // Retrieve existing task information
  loadTask(): void {
    this.taskService.getTask(this.taskId).subscribe({
      next: (task) => {
        this.task = {
          title: task.title,
          course: task.course,
          description: task.description,
          dueDate: task.dueDate,
          priority: task.priority
        };

        this.taskLoaded.set(true);
        this.isLoading.set(false);
      },

      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Unable to load task.'
        );

        this.isLoading.set(false);
      }
    });
  }

  // Save the updated task to MongoDB
  onUpdateTask(): void {
    this.errorMessage.set('');

    if (!this.taskLoaded() || this.isSaving()) {
      return;
    }

    if (!this.task.title.trim() || !this.task.dueDate) {
      this.errorMessage.set(
        'Please enter a task title and due date.'
      );
      return;
    }

    this.isSaving.set(true);

    this.taskService.updateTask(this.taskId, this.task).subscribe({
      next: () => {
        this.isSaving.set(false);

        // Return to My Tasks after saving
        this.router.navigate(['/tasks']);
      },

      error: (error) => {
        this.isSaving.set(false);

        this.errorMessage.set(
          error.error?.message || 'Unable to update task.'
        );
      }
    });
  }
}
