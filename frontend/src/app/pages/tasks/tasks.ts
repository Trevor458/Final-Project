import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Defines the information stored for each task
interface Task {
  id: string;
  title: string;
  course: string;
  description: string;
  dueDate: string;
  priority: string;
  completed: boolean;
}

@Component({
  selector: 'app-tasks',
  imports: [RouterLink],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {

  // Tasks will be loaded from the backend API
  tasks: Task[] = [];

  // Count tasks that are not completed
  get pendingCount(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  // Count completed tasks
  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }
}