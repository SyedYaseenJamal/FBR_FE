import { Component, Input, Output, EventEmitter } from '@angular/core';

interface MenuItem {
  icon: string;
  label: string;
  active: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

menuItems = [
  {
    label: 'Dashboard',
    route: '/dashboard',
    icon: '/assets/icons/Dashboard.png'
  },
  {
    label: 'Invoice',
    route: '/dashboard/invoice',
    icon: '/assets/icons/AddInvoice.png'
  },
  {
    label: 'Add Tokens',
    route: '/dashboard/add-tokens',
    icon: '/assets/icons/AddToken.png'
  },
  {
    label: 'Seller Info',
    route: '/dashboard/seller-info',
    icon: '/assets/icons/SellerInfo.png'
  },
  {
    label: 'Sales Ledger',
    route: '/dashboard/sales-ledger',
    icon: '/assets/icons/SalesLedger.png'
  },
  {
    label: 'Support',
    route: '/dashboard/support',
    icon: '/assets/icons/Support.png'
  }
];


  onClose() {
    this.close.emit();
  }
}
