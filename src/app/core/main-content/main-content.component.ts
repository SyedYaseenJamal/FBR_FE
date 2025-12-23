import { Component } from '@angular/core';

interface SalesData {
  month: string;
  sales: number;
}

interface Product {
  name: string;
  value: string;
}

@Component({
  selector: 'app-main-content',
  templateUrl: './main-content.component.html',
  styleUrls: ['./main-content.component.css']
})
export class MainContentComponent {
  salesData: SalesData[] = [
    { month: '2024-04', sales: 0 },
    { month: '2024-05', sales: 1250000 },
  ];

  topProducts: Product[] = [
    {
      name: 'HOUSEHOLD / JAMS/PICKLES / CORDIALS / CIDER&PERFY / TOOTHBRUSHES / RAZORS / PLASTERS / DIY FIXTURES/TOOL...',
      value: '858'
    },
    {
      name: 'HAIRSPRAY / TOYS / GAMES JUICES/SOFT DRO JUICES / TRAY JUGS / ACCESSORIES FASHION / BATTERIES BOTTLES / SAFETY...',
      value: '600'
    }
  ];

  topBuyers: Product[] = [
    { name: 'Product 1', value: '500' },
    { name: 'Product 2', value: '400' }
  ];

  getBarHeight(value: number): string {
    const maxSales = Math.max(...this.salesData.map(d => d.sales));
    return maxSales > 0 ? `${(value / maxSales) * 100}%` : '0%';
  }
}

