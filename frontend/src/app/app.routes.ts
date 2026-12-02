import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Tasks } from './pages/tasks/tasks';
import { AddTask } from './pages/add-task/add-task';
import { EditTask } from './pages/edit-task/edit-task';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

// Navigation routes for the StudyFlow application
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'tasks', component: Tasks },
  { path: 'add', component: AddTask },
  { path: 'edit/:id', component: EditTask },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // Redirect invalid URLs to the homepage
  { path: '**', redirectTo: '' }
];