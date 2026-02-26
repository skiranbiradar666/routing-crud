import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ICountry } from '../../model/country';
import { COUNTRIES_META_DATA } from '../../const/country';
import { UserService } from '../../services/user.service';
import { SnackbarService } from '../../services/snackbar.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from '../../model/users';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  userForm !: FormGroup
  userId !: string
  editUserObj !: Iusers

  isInEditMode : boolean = false
  
  countryArr : ICountry[] = COUNTRIES_META_DATA
  private _snackbarService: any;

  constructor(private _userService : UserService,
    private _snackbar : SnackbarService,
    private _activeRoute : ActivatedRoute,
    private _routes : Router
  ) { }

  ngOnInit(): void {
    this.createUserForm()
    this.addSkills()
   this.addressControl()
   this.onSkillEdit()
    this.checkAddSame()
  }

  createUserForm(){
    this.userForm = new FormGroup({
      userName : new FormControl(null, [Validators.required]),
      userRole : new FormControl(null, [Validators.required]),
      profileDescription : new FormControl(null, [Validators.required]),
      profileImage : new FormControl(null, [Validators.required]),
      experienceYears :  new FormControl(null, [Validators.required]),
      isActive :  new FormControl(null, [Validators.required]),
      address : new FormGroup({
        current : new FormGroup({
            city :new FormControl(null, [Validators.required]),
            state : new FormControl(null, [Validators.required]),
            country : new FormControl('India', [Validators.required]),
            zipcode : new FormControl(null, [Validators.required]),
        }),
        permanent : new FormGroup({
             city :new FormControl(null, [Validators.required]),
            state : new FormControl(null, [Validators.required]),
            country : new FormControl('India', [Validators.required]),
            zipcode : new FormControl(null, [Validators.required]),
        })
      }),
      isAddSame : new FormControl({value : null, disabled : true}, [Validators.required]),
      skills : new FormArray([])
    })
      
    
  }
  onUserAdd(){
    console.log(this.userForm.value);
    console.log(this.userForm.controls);
    

    if(this.userForm.valid){
      
      let user = this.userForm.getRawValue()
      this._userService.createUser(user)
            .subscribe({
              next : data =>{
                console.log(data);
                this._routes.navigate(['users'])
                this._snackbar.snackBar('The New User Added Successfully !')
                
              },
              error : err =>{
                console.log(err);
                
              }
            })
    }

  }

  onSkillRemove(i : number){
    this.skillsArr.removeAt(i)

  }
  addSkills(){
    let skillControl = new FormControl(null, [Validators.required])
    this.skillsArr.push(skillControl)

  }
 

  addressControl(){

    this.controls['address'].get('current')?.valueChanges
          .subscribe(res =>{
            if(this.controls['address'].get('current')?.valid){
              this.controls['isAddSame'].enable({emitEvent : false})
            }else{
             this.controls['isAddSame'].disable({emitEvent : false})
             this.controls['isAddSame'].reset() 
            }
          })

    this.controls['isAddSame'].valueChanges
            .subscribe(res =>{
              if(res){
                let current = this.controls['address'].get('current')?.value;
                this.controls['address'].get('permanent')?.patchValue(current)
                this.controls['address'].get('permanent')?.disable({emitEvent : false})
              }else{
                this.controls['address'].get('permanent')?.enable({emitEvent : false})
                this.controls['address'].get('permanent')?.reset()
              }
            })

  }

  checkAddSame(){
    let currentAdd = this.controls['address'].get('current')?.value
    let permanentAdd = this.controls['address'].get('permanent')?.value
    if(this.controls['address'].get('current')?.valid){
        this.controls['isAddSame'].enable({emitEvent : false})    
    
    }
    const isSame = JSON.stringify(currentAdd) === JSON.stringify(permanentAdd)


    if (isSame && this.controls['address'].get('current')?.valid) {
    this.controls['isAddSame'].enable({ emitEvent: false });
    this.controls['isAddSame'].setValue(true, { emitEvent: false });
    this.controls['address'].get('permanent')?.disable({ emitEvent: false });
  } else {
    
    this.controls['isAddSame'].disable({ emitEvent: false });
    this.controls['isAddSame'].reset(null, { emitEvent: false });
    this.controls['address'].get('permanent')?.enable({ emitEvent: false });
  }
  }

   onUpdate(){
    if(this.userForm.valid){
      let updateObj = {...this.userForm.getRawValue(), userId : this.userId}

      this._userService.updateUser(updateObj)
            .subscribe({
              next : data =>{
                console.log(data)
                this._routes.navigate(['users'])
                this._snackbarService.snackBar('The user is updated Successfully!')
              },
              error : err =>{
                console.log(err)
              }
            })
    }
  }
 

   onSkillEdit(){

        this.userId = this._activeRoute.snapshot.params['id']!
    
    console.log(this.userId)

    if(this.userId){
      this.isInEditMode = true
      this._userService.fetchUserById(this.userId)
            .subscribe({
              next : data =>{
                console.log(data)
                this.editUserObj = data
                this.userForm.patchValue({...data, skills : []})
                this.skillsArr.clear()
                data.skills.forEach(sk =>{
                  let formControls = new FormControl(sk, Validators.required)
                  this.skillsArr.push(formControls)
                  this.checkAddSame()
                })
              },
              error : err =>{
                console.log(err)
              }
            }) 

    }
  }


  get controls(){
    return this.userForm.controls
  }
  get skillsArr(){
    return this.controls['skills'] as FormArray
  }

}
