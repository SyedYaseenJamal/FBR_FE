import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InvoiceService } from './invoice.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css']
})
export class InvoiceComponent {

  showSuccessToast = false;
  showErrorToast = false;
  toastMessage = '';

  invoiceForm!: FormGroup;

  invoiceTypes = ['Normal', 'Credit', 'Debit'];
  saleTypes = ['Local', 'Export'];
  buyerTypes = ['Registered', 'Unregistered'];
  provinces = ['Punjab', 'Sindh', 'KP', 'Balochistan'];

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService,
    private toastr: ToastrService,
    private router: Router
  ) {
    this.buildForm();
  }

  buildForm() {
    this.invoiceForm = this.fb.group({
      invoiceNumber: ['', Validators.required],
      dateTime: ['', Validators.required],
      sellerId: [0, Validators.required],
      buyerId: [0, Validators.required],
      buyerRegistrationNo: [''],
      buyerName: ['', Validators.required],
      buyerType: ['', Validators.required],
      buyerAddress: [''],
      invoiceType: ['', Validators.required],
      destinationOfSupply: [''],
      saleOriginProvince: ['', Validators.required],
      saleType: ['', Validators.required],
      totalAmount: [0],
      salesTax: [0],
      fbrInvoiceId: [''],
      qrCode: [''],
      items: this.fb.array([this.createItem()])
    });
  }

  get items(): FormArray {
    return this.invoiceForm.get('items') as FormArray;
  }

  createItem(): FormGroup {
    return this.fb.group({
      description: ['', Validators.required],
      quantity: [1, Validators.required],
      unitPrice: [0, Validators.required],
      taxRate: [0],
      taxAmount: [0],
      total: [0],
      itemHsCode: [''],
      uom: [''],
      valueOfSalesExclST: [0],
      stWithheldAtSource: [0],
      extraTax: [0],
      furtherTax: [0],
      fixedRetailPrice: [0],
      sroScheduleNo: [''],
      itemSrNo: [0],
      totalValue: [0]
    });
  }

  addItem() {
    this.items.push(this.createItem());
  }

  removeItem(index: number) {
    this.items.removeAt(index);
    this.calculateTotals();
  }

  recalculateItem(index: number) {
    const row = this.items.at(index);

    const qty = row.get('quantity')?.value || 0;
    const price = row.get('unitPrice')?.value || 0;
    const taxRate = row.get('taxRate')?.value || 0;

    const total = qty * price;
    const taxAmount = total * taxRate / 100;

    row.patchValue({
      total: total,
      taxAmount: taxAmount,
      totalValue: total + taxAmount,
      valueOfSalesExclST: total
    }, { emitEvent: false });

    this.calculateTotals();
  }

  calculateTotals() {
    let total = 0;
    let tax = 0;

    this.items.controls.forEach(i => {
      total += i.get('total')?.value || 0;
      tax += i.get('taxAmount')?.value || 0;
    });

    this.invoiceForm.patchValue({
      totalAmount: total,
      salesTax: tax
    });
  }

  validate(form: FormGroup): boolean {
  let valid = true;

  const checkControls = (ctrl: any) => {
    Object.keys(ctrl.controls).forEach(key => {
      const control = ctrl.get(key);

      if (control instanceof FormGroup) {
        checkControls(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(fg => {
          if (fg instanceof FormGroup) checkControls(fg);
        });
      } else {
        const hasRequired = control?.validator && control.validator({} as any)?.['required'] !== undefined;
        const value = control?.value;

        if (hasRequired) {
          if (value === null || value === undefined || value === '') {
            valid = false;
          }
        }
      }
    });
  };
  checkControls(form);

  if (!valid) {
      this.toastr.error('Please fill all required fields!', 'Error');
    } else {
      this.toastr.success('All fields are properly filled!', 'Success');
    }
    return valid;
}

  onSubmit() {
    const payload = {
      ...this.invoiceForm.value,
      dateTime: new Date(this.invoiceForm.value.dateTime).toISOString(),
      items: this.invoiceForm.value.items.map((x: any, i: number) => ({
        ...x,
        itemSrNo: i + 1
      }))
    };

    this.invoiceService.createInvoice(payload).subscribe({
      next: (res: any) => {
        console.log('Invoice Created:', res);
        this.showSuccessToast = true;
        setTimeout(() => {
            this.showSuccessToast = false
          }, 5000);
        this.resetForm();
      },
      error: (err: any) => {
        console.error('Error creating invoice:', err);
        this.showErrorToast = true;
        setTimeout(() => {
            this.showErrorToast = false
          }, 5000);
      }
    });
  }

  resetForm() {
    this.invoiceForm.reset();
    this.items.clear();
    this.addItem();
  }
}
