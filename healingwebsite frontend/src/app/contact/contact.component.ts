import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Service } from '../service';
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent  implements OnInit{
  contactForm !:FormGroup ;
  responseMessage: string = '';
  showToast = false;
  toastMessage = '';
  constructor(private fb:FormBuilder,private Service:Service){}
  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name:['',Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      service: [''],
      message: ['']
    }) ;
  }
  submitForm() {
  if (this.contactForm.invalid) {
    this.showToastMessage('Please fill all required fields');
    return;
  }

  this.Service.submitContact(this.contactForm.value)
  .subscribe(
    (res: any) => {
        this.showToastMessage(res.message);
        this.contactForm.reset();
      },
      (err: any) => {
        this.showToastMessage('Something went wrong');
      }
  );
  }
  showToastMessage(message: string) {
  this.toastMessage = message;
  this.showToast = true;

  setTimeout(() => {
    this.showToast = false;
  }, 3000);
}
}