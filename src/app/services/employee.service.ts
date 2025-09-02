import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

export interface Employee{
id:number;
name:string;
department:string;
salary:number;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
 private apiUrl='https://localhost:7075/Employee';
  constructor(private http:HttpClient) {   }

  getEmployees():Observable<Employee[]>{
    return this.http.get<Employee[]>(this.apiUrl)
  }

  getEmployeeById(id:number):Observable<Employee>{
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  addEmployee(emp:Employee):Observable<Employee>{
    return this.http.post<Employee>(`${this.apiUrl}/create`,emp);
  }

  updateEmployee(emp:Employee):Observable<void>{
   return this.http.put<void>(`${this.apiUrl}/update/${emp.id}`,emp);
  }

  deleteEmployee(id:number):Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
