import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  @Output() switchMode = new EventEmitter<void>();
  registerForm: FormGroup;
  errorMessage = '';

  showError = false
  showtoaster = false

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  goToLogin(): void {
    this.showError = false;
    this.router.navigate(['/login']);
  }
  
  handleClose(): void {
    this.showError = false;
  }
  onSubmit() 
  {
    if (this.registerForm.invalid) return;

    const payload = {
        username: this.registerForm.value.name,
        email: this.registerForm.value.email,
        password: this.registerForm.value.password
    };

    this.authService.register(payload).subscribe
    ({
        next: () => {
          this.showtoaster = true
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (err) => {
          this.showError = true;
        }
    });
  }
}
