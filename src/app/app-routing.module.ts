import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './dashboard/dashboard/dashboard.component';
import { InvoiceComponent } from './dashboard/dashboard/components/invoice/invoice.component';
import { SellerInfoComponent } from './dashboard/dashboard/components/seller-info/seller-info.component';
import { AddTokensComponent } from './dashboard/dashboard/components/add-tokens/add-tokens.component';
import { SalesLedgerComponent } from './dashboard/dashboard/components/sales-ledger/sales-ledger.component';
import { SupportComponent } from './dashboard/dashboard/components/support/support.component';
import { MainContentComponent } from './core/main-content/main-content.component';
import { AuthGuard } from './auth/guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: MainContentComponent },
      { path: 'invoice', component: InvoiceComponent },
      { path: 'seller-info', component: SellerInfoComponent },
      { path: 'add-tokens', component: AddTokensComponent },
      { path: 'sales-ledger', component: SalesLedgerComponent },
      { path: 'support', component: SupportComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
