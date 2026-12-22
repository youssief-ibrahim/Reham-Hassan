import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  isMenuOpen = signal(false);

  toggleMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  navLinks = [
    { name: 'الرئيسية', link: '#home' },
    { name: 'عن الدكتورة', link: '#about' },
    { name: 'الخدمات', link: '#services' },
    { name: 'النتائج', link: '#results' },
    { name: 'العيادة', link: '#clinic' },
    { name: 'آراء المرضى', link: '#reviews' },
    { name: 'أسئلة شائعة', link: '#faq' },
    { name: 'تواصل معنا', link: '#contact' }
  ];

}