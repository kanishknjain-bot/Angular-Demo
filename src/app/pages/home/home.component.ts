import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OnpushDemoComponent } from "../onpush-demo/onpush-demo.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, OnpushDemoComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  data = {message : 'Hello'}
  amount = 0;
  error = '';
  
  constructor(private router: Router){}

  updateData(){
    //this.data.message = "Hello, "+ new Date().toLocaleDateString()
    this.data = {message: "Hello, " + new Date().toLocaleTimeString()}
  }

  doPayment(){
    if(this.amount > 0){
      this.router.navigate(['/payments'])
    } else{
      this.error = 'Please Enter valid amount';
    }
  }
}
