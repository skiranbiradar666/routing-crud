import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../model/users';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  usersArr : Array<Iusers> = []

  constructor(private _userService : UserService) { }

  ngOnInit(): void {
    this.fetchUsers()
  }

  trackByUser(index : number, user : Iusers){
    return user.userId

  }

  fetchUsers(){
    this._userService.fetchAllUsers()
          .subscribe({
            next : data =>{
                console.log(data)
                this.usersArr = data
            },
            error : err =>{
              console.log(err);
              
            }
          })
  }

}
