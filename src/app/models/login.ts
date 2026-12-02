export interface LoginRequest {
  userName: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  result: boolean;
  data: {
    employeeId: number;
    employeeName: string;
    contactNo: string;
    emailId: string;
    deptId: number;
    gender: string;
    role: string;
    createdDate: string;
  };
}