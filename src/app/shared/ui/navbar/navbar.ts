import { Component } from '@angular/core';
import { DesktopNavbar } from '../desktop-navbar/desktop-navbar';
import { MobileNavbar } from '../mobile-navbar/mobile-navbar';

@Component({
  selector: 'app-navbar',
  imports: [DesktopNavbar, MobileNavbar],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {}
