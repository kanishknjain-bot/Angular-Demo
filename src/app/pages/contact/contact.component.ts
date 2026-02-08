import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NonNullAssert } from '@angular/compiler';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm = new FormGroup({
    name: new FormControl<string>('', {nonNullable: true}),
    age: new FormControl<number>(0),
    message: new FormControl('')
  })


  handleSubmit(){
    console.log(this.contactForm.value)
    const data = this.contactForm.value
    console.log("Age type is ", typeof data.age)
    this.contactForm.reset() 
  }

}
