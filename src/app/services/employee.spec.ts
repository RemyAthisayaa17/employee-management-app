
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { EmployeeService } from './employee';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let httpMock: HttpTestingController;

  const apiUrl =
    'https://projectapi.gerasim.in/api/EmployeeManagement';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        EmployeeService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(EmployeeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all employees using GET', () => {
    service.getAllEmployees().subscribe();

    const request = httpMock.expectOne(
      `${apiUrl}/GetAllEmployees`
    );

    expect(request.request.method).toBe('GET');

    request.flush([]);
  });

  it('should fetch an employee by ID using GET', () => {
    const employeeId = 5;

    service.getEmployeeById(employeeId).subscribe();

    const request = httpMock.expectOne(
      `${apiUrl}/GetEmployee/${employeeId}`
    );

    expect(request.request.method).toBe('GET');

    request.flush({});
  });

  it('should delete an employee using DELETE', () => {
    const employeeId = 5;

    service.deleteEmployee(employeeId).subscribe();

    const request = httpMock.expectOne(
      `${apiUrl}/DeleteEmployee/${employeeId}`
    );

    expect(request.request.method).toBe('DELETE');

    request.flush(null);
  });
});
