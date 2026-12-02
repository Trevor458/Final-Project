import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-edit-task',
  imports: [RouterLink],
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.css',
})
export class EditTask {

  // Existing task information will be loaded
  // from the backend API during integration.

}