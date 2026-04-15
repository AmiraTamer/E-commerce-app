import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css',
})
export class ContactUsComponent {
  private readonly fb =inject(FormBuilder);

  isSubmitted = signal(false);


  contactForm : FormGroup = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required],
    });
  

  submitForm(e:Event): void {
    e.preventDefault();
if (this.contactForm.valid) {

  this.isSubmitted.set(true);

    setTimeout(() => {
      this.isSubmitted.set(false);
      this.contactForm.reset();
    }, 5000);
  }
}
}