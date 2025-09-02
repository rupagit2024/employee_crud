import { bootstrapApplication } from '@angular/platform-browser';
import { EmployeeListComponent } from './app/components/employee-list/employee-list.component';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(EmployeeListComponent,{
  providers:[provideHttpClient()]
}).catch(err=>console.error(err));
