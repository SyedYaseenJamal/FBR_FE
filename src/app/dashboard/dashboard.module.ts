import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { InvoiceComponent } from './dashboard/components/invoice/invoice.component';
import { SellerInfoComponent } from './dashboard/components/seller-info/seller-info.component';
import { AddTokensComponent } from './dashboard/components/add-tokens/add-tokens.component';
import { SalesLedgerComponent } from './dashboard/components/sales-ledger/sales-ledger.component';
import { SupportComponent } from './dashboard/components/support/support.component';
import { CoreModule } from '../core/core.module';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    DashboardComponent,
    InvoiceComponent,
    SellerInfoComponent,
    AddTokensComponent,
    SalesLedgerComponent,
    SupportComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    CoreModule,
    ReactiveFormsModule
  ]
})
export class DashboardModule { }
