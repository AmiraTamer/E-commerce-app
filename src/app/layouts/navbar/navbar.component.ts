import { Component } from '@angular/core';
import { NgClass } from "@angular/common";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [NgClass],
})
export class NavbarComponent {
  isMenuOpened: boolean = false;

  openSideNav(): void {
    this.isMenuOpened = true;
    console.log('Menu opened:', this.isMenuOpened);
  }

  closeSideNav(): void {
    this.isMenuOpened = false;
    console.log('Menu closed:', this.isMenuOpened);
  }
}