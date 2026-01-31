import { Component } from '@angular/core';
import { NgIcon } from '@ng-icons/core';

interface NavBarItem {
  icon: string;
  name: string;
}

@Component({
  selector: 'app-mobile-navbar',
  imports: [NgIcon],
  templateUrl: './mobile-navbar.html',
  styleUrl: './mobile-navbar.scss',
})
export class MobileNavbar {
  NavBarList: NavBarItem[] = [
    {
      icon: 'ionCodeSlash',
      name: 'What I do ',
    },
    {
      icon: 'ionClipboard',
      name: 'Mentorship',
    },
    {
      icon: 'ionArchive',
      name: 'Portafolio',
    },
    {
      icon: 'ionEllipsisVerticalSharp',
      name: 'More',
    },
  ];
}
