import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { SellerInfoService } from './seller-info.service';

interface Seller {
  id: number;
  name: string;
  ntn: string;
  email: string;
  businessName: string;
  address: string;
  contactNumber: string;
}

@Component({
  selector: 'app-seller-info',
  templateUrl: './seller-info.component.html',
  styleUrls: ['./seller-info.component.css']
})
export class SellerInfoComponent implements OnInit {
  sellerForm: FormGroup;
  sellers: Seller[] = [];
  isLoading: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  private apiUrl = '/api/seller';

  constructor(
    private fb: FormBuilder,
    private SellerInfoService : SellerInfoService,
    private http: HttpClient,
  ) {
    this.sellerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      ntn: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(15)]],
      email: ['', [Validators.required, Validators.email]],
      businessName: ['', [Validators.required, Validators.minLength(2)]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      contactNumber: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(15)]]
    });
  }

  ngOnInit(): void {
    this.loadSellers();
  }

  loadSellers(): void {
  this.isLoading = true;

  this.SellerInfoService.getAllSellers().subscribe({
    next: (data) => {
      this.sellers = data;
      this.isLoading = false;
    },
    error: () => {
      this.showError('Failed to load sellers. Please Try Again Later!');
      this.isLoading = false;
    }
  });
}

  onSubmit(): void {
  if (this.sellerForm.invalid) {
    this.markFormGroupTouched(this.sellerForm);
    this.showError('Please fill in all required fields correctly.');
    return;
  }

  this.isLoading = true;
  this.clearMessages();

  this.SellerInfoService.registerSeller(this.sellerForm.value).subscribe({
    next: () => {
      this.showSuccess('Seller registered successfully!');
      this.sellerForm.reset();
      this.loadSellers();
      this.isLoading = false;
    },
    error: () => {
      this.showError('Failed to register seller.');
      this.isLoading = false;
    }
  });
}


  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  private showSuccess(message: string): void {
    this.successMessage = message;
    this.errorMessage = '';
    setTimeout(() => {
      this.successMessage = '';
    }, 5000);
  }

  private showError(message: string): void {
    this.errorMessage = message;
    this.successMessage = '';
    setTimeout(() => {
      this.errorMessage = '';
    }, 5000);
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  getErrorMessage(fieldName: string): string {
    const control = this.sellerForm.get(fieldName);
    if (control?.hasError('required') && control.touched) {
      return `${this.getFieldLabel(fieldName)} is required`;
    }
    if (control?.hasError('email') && control.touched) {
      return 'Please enter a valid email address';
    }
    if (control?.hasError('minlength') && control.touched) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `${this.getFieldLabel(fieldName)} must be at least ${minLength} characters`;
    }
    if (control?.hasError('maxlength') && control.touched) {
      const maxLength = control.errors?.['maxlength'].requiredLength;
      return `${this.getFieldLabel(fieldName)} must not exceed ${maxLength} characters`;
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      name: 'Name',
      ntn: 'NTN',
      email: 'Email',
      businessName: 'Business Name',
      address: 'Address',
      contactNumber: 'Contact Number'
    };
    return labels[fieldName] || fieldName;
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.sellerForm.get(fieldName);
    return !!(control && control.invalid && control.touched);
  }
}
