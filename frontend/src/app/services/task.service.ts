
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Information needed to create or edit a task
export interface TaskInput {
  title: string;
  course: string;
  description: string;
  dueDate: string;
  priority: string;
}

// Information returned from MongoDB
export interface Task extends TaskInput {
  _id: string;
  completed: boolean;
  status: string;
  statusLabel: string;
  dueDisplay: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);
  private apiUrl = '/api/tasks';

  // Retrieve all tasks
  getTasks() {
    return this.http.get<Task[]>(this.apiUrl, {
      withCredentials: true
    });
  }

  // Retrieve one task
  getTask(id: string) {
    return this.http.get<Task>(`${this.apiUrl}/${id}`, {
      withCredentials: true
    });
  }

  // Create a task
  createTask(task: TaskInput) {
    return this.http.post<Task>(this.apiUrl, task, {
      withCredentials: true
    });
  }

  // Update a task
  updateTask(id: string, task: TaskInput) {
    return this.http.put(`${this.apiUrl}/${id}`, task, {
      withCredentials: true
    });
  }

  // Delete a task
  deleteTask(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      withCredentials: true
    });
  }

  // Mark a task as complete or incomplete
  toggleComplete(id: string) {
    return this.http.patch<Task>(
      `${this.apiUrl}/${id}/complete`,
      {},
      { withCredentials: true }
    );
  }
}
