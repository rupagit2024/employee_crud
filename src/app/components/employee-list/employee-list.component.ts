import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService,Employee } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
employees:Employee[]=[];
newEmployee:Employee = {id: 0, name:'', department:'',salary:0};
editEmployee:Employee | null = null;

constructor(private empSrv:EmployeeService){}

ngOnInit(): void {
  this.loadEmployees();
}
loadEmployees(){
this.empSrv.getEmployees().subscribe(data=>this.employees=data);
}

addEmployees(){
  this.empSrv.addEmployee(this.newEmployee).subscribe(()=>{
    this.loadEmployees();
    this.newEmployee={id: 0, name:'', department:'',salary:0};
  });
}

startEdit(emp:Employee){
  this.editEmployee ={...emp};
}

updateEmployee(){
  if(this.editEmployee){
    this.empSrv.updateEmployee(this.editEmployee).subscribe(()=>{
       this.loadEmployees();
       this.editEmployee = null;
    });
  }
}

cancelEdit(){
  this.editEmployee=null;
}

deleteEmployees(id:number){
this.empSrv.deleteEmployee(id).subscribe(()=>this.loadEmployees());
}









}
