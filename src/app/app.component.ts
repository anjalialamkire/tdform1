import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { isSubscription } from 'rxjs/internal/Subscription';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'tdform1';
  @ViewChild('SignUpForm') SignUpForm !:NgForm
email :any

userInfo ={
  userName :'JhonDoe',
  email:'jhon@gmail.com',
  secretquestions:'favBook',
  isSubscribe :true,
  mocOfContact:'phone'
}

mocArr=[
  {
    contactMode :'Email',
    id:'123'
  },
  {
    contactMode:'phone',
    id:'124'
  }
]

ngOnInit(){
  setTimeout(() =>{
    this.SignUpForm.controls['userName'].valueChanges
    .subscribe((res =>{
      console.log(res)
    }))
  })
}


  onSignUp(){
   console.log(this.SignUpForm)
  }

  patchData(){
    this.SignUpForm.form.patchValue(this.userInfo)
  }
}
