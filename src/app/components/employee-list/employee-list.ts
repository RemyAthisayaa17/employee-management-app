
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { DatePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';
import { NotificationService } from '../../shared/services/notification';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  // Employee data
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];

  // Search
  searchText = '';

  onSearch(): void {
    const search = this.searchText.trim().toLowerCase();

    this.filteredEmployees = this.employees.filter(employee => {
      return [
        employee.employeeName,
        employee.emailId,
        employee.contactNo,
        employee.role,
        employee.employeeId,
        employee.deptId
      ].some(value =>
        String(value ?? '').toLowerCase().includes(search)
      );
    });

    // Reset to first page after searching
    this.currentPage = 1;
  }

  // Sorting
  sortColumn = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  sortEmployees(column: keyof Employee): void {

    if (this.sortColumn === column) {
      this.sortDirection =
        this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.filteredEmployees.sort((a, b) => {

      const valueA = a[column];
      const valueB = b[column];

      let comparison = 0;

      if (typeof valueA === 'number' && typeof valueB === 'number') {
        comparison = valueA - valueB;
      } else {
        comparison = String(valueA ?? '').localeCompare(
          String(valueB ?? ''),
          undefined,
          { numeric: true, sensitivity: 'base' }
        );
      }

      return this.sortDirection === 'asc'
        ? comparison
        : -comparison;
    });

    // Keep the current page valid
    this.currentPage = 1;
  }

  // Pagination
  currentPage = 1;
  pageSize = 15;

  get totalPages(): number {
    return Math.ceil(this.filteredEmployees.length / this.pageSize);
  }

  get paginatedEmployees(): Employee[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;

    return this.filteredEmployees.slice(
      startIndex,
      startIndex + this.pageSize
    );
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }

    this.currentPage = page;
  }

  previousPage(): void {
    this.changePage(this.currentPage - 1);
  }

  nextPage(): void {
    this.changePage(this.currentPage + 1);
  }

  // Form and employee details
  showForm = false;
  selectedEmployee: Employee | null = null;

  isEditMode = false;
  editingEmployeeId: number | null = null;
  editingCreatedDate = '';

  submitted = false;
  deleteConfirmId: number | null = null;

  employee = {
    employeeName: '',
    emailId: '',
    contactNo: '',
    deptId: 0,
    password: '',
    gender: '',
    role: ''
  };

  constructor(
    private employeeService: EmployeeService,
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getEmployees();
  }

  // Convert API errors into user-friendly messages
  private getApiErrorMessage(
    error: HttpErrorResponse,
    action: string
  ): string {

    const serverMessage =
      typeof error.error?.message === 'string'
        ? error.error.message
        : '';

    switch (error.status) {
      case 0:
        return 'Unable to connect to the server. Please check your internet connection.';

      case 400:
        return serverMessage || `Please check the information before ${action}.`;

      case 401:
        return 'Your session may have expired. Please log in again.';

      case 403:
        return 'You do not have permission to perform this action.';

      case 404:
        return 'The requested employee could not be found.';

      case 409:
        return serverMessage || 'This operation conflicts with existing data.';

      case 500:
        return 'Something went wrong on the server. Please try again later.';

      default:
        return `Unable to ${action}. Please try again.`;
    }
  }

  // GET: Load all employees
  getEmployees(): void {
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.filteredEmployees = [...data];

        // Reset pagination after refreshing employee data
        this.currentPage = 1;

        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.notificationService.error(
          this.getApiErrorMessage(error, 'load employees')
        );
      }
    });
  }

  openAddForm(): void {
    this.resetForm();
    this.isEditMode = false;
    this.showForm = true;
  }

  backToList(): void {
    this.resetForm();
    this.showForm = false;
  }

  // GET: Load one employee for viewing
  viewEmployee(id: number): void {
    this.employeeService.getEmployeeById(id).subscribe({
      next: (data) => {
        this.selectedEmployee = data;
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.notificationService.error(
          this.getApiErrorMessage(error, 'load employee details')
        );
      }
    });
  }

  closeView(): void {
    this.selectedEmployee = null;
  }

  // GET: Load employee details for editing
  editEmployee(id: number): void {
    this.employeeService.getEmployeeById(id).subscribe({
      next: (data) => {
        this.editingEmployeeId = data.employeeId;
        this.editingCreatedDate = data.createdDate;

        this.employee = {
          employeeName: data.employeeName,
          emailId: data.emailId,
          contactNo: data.contactNo,
          deptId: data.deptId,
          password: data.password,
          gender: data.gender,
          role: data.role
        };

        this.isEditMode = true;
        this.showForm = true;
        this.cdr.detectChanges();
      },
      error: (error: HttpErrorResponse) => {
        this.notificationService.error(
          this.getApiErrorMessage(error, 'load employee for editing')
        );
      }
    });
  }

  // POST: Create / PUT: Update
  onSubmit(form: NgForm): void {

    this.submitted = true;

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const employeeData: Employee = {
      employeeId:
        this.isEditMode && this.editingEmployeeId !== null
          ? this.editingEmployeeId
          : 0,

      ...this.employee,

      createdDate: this.isEditMode
        ? this.editingCreatedDate
        : new Date().toISOString()
    };

    if (this.isEditMode && this.editingEmployeeId !== null) {

      this.employeeService.updateEmployee(
        this.editingEmployeeId,
        employeeData
      ).subscribe({
        next: () => {
          this.notificationService.success(
            'Employee updated successfully!'
          );

          this.resetForm();
          this.showForm = false;
          this.getEmployees();
        },
        error: (error: HttpErrorResponse) => {
          this.notificationService.error(
            this.getApiErrorMessage(error, 'update employee')
          );
        }
      });

    } else {

      this.employeeService.createEmployee(employeeData).subscribe({
        next: () => {
          this.notificationService.success(
            'Employee created successfully!'
          );

          this.resetForm();
          this.showForm = false;
          this.getEmployees();
        },
        error: (error: HttpErrorResponse) => {
          this.notificationService.error(
            this.getApiErrorMessage(error, 'create employee')
          );
        }
      });
    }
  }

  resetForm(): void {
    this.employee = {
      employeeName: '',
      emailId: '',
      contactNo: '',
      deptId: 0,
      password: '',
      gender: '',
      role: ''
    };

    this.editingEmployeeId = null;
    this.editingCreatedDate = '';
    this.isEditMode = false;
    this.submitted = false;
  }

  // Start in-page delete confirmation
  deleteEmployee(id: number): void {
    this.deleteConfirmId = id;
  }

  cancelDelete(): void {
    this.deleteConfirmId = null;
  }

  // DELETE: Delete employee after confirmation
  confirmDelete(): void {

    if (this.deleteConfirmId === null) {
      return;
    }

    const id = this.deleteConfirmId;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.deleteConfirmId = null;

        this.notificationService.success(
          'Employee deleted successfully!'
        );

        this.getEmployees();
      },
      error: (error: HttpErrorResponse) => {
        this.deleteConfirmId = null;

        this.notificationService.error(
          this.getApiErrorMessage(error, 'delete employee')
        );
      }
    });
  }
}
