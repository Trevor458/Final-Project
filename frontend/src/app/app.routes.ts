
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Tasks } from './pages/tasks/tasks';
import { AddTask } from './pages/add-task/add-task';
import { EditTask } from './pages/edit-task/edit-task';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { authGuard } from './guards/auth.guard';

// Navigation routes for the StudyFlow application
export const routes: Routes = [

  // Public pages
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // Protected pages require an active login session
  {
    path: 'tasks',
    component: Tasks,
    canActivate: [authGuard]
  },
  {
    path: 'add',
    component: AddTask,
    canActivate: [authGuard]
  },
  {
    path: 'edit/:id',
    component: EditTask,
    canActivate: [authGuard]
  },

  // Redirect invalid URLs to the homepage
  { path: '**', redirectTo: '' }
];
