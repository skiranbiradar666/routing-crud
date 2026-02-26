import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UserDashboardComponent } from "./shared/components/user-dashboard/user-dashboard.component";
import { UserFormComponent } from "./shared/components/user-form/user-form.component";
import { UserDetailsComponent } from "./shared/components/user-details/user-details.component";

const appRoute : Routes = [
    {
        path : 'users',
        component : UserDashboardComponent
    },
    {
        path : '',
        component : UserDashboardComponent
    },
    {
        path : 'users/addUser',
        component : UserFormComponent
    },
    {
        path : 'users/:id',
        component : UserDetailsComponent
    },
    {
        path : 'users/:id/edit',
        component : UserFormComponent
    }

]



@NgModule({
    
    imports : [RouterModule.forRoot(appRoute)],
    exports : [RouterModule]
})
export class AppRouting{

}