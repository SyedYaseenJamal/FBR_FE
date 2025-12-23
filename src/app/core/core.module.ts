import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
import { MainContentComponent } from './main-content/main-content.component';
@NgModule({
  declarations: [
    SidebarComponent,
    TopbarComponent,
    MainContentComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
  ],
  exports: [
    SidebarComponent,
    TopbarComponent,
    MainContentComponent
  ]
})
export class CoreModule { }
