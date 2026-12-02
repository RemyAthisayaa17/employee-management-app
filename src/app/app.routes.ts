import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { EmployeeList } from './components/employee-list/employee-list';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'employees',
    component: EmployeeList
  }
];