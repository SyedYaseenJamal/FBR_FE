import { Component, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMessage = '';

  showError = false;        

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  handleClose(): void {
    this.showError = false
  }

  goToRegister() {
  this.showError = false;
  this.router.navigate(['/register']);
}

  onSubmit() {
    if (this.loginForm.invalid) return;
    const email = this.loginForm.value.email; 

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.authService.setToken(res.token);
        localStorage.setItem('userEmail', email);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.showError = true;
      }
      
    });
  }
}
