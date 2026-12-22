import { Component, signal } from '@angular/core';
import { Navbar } from './layout/navbar/navbar';
import { Home } from './pages/home/home';
import { Footer } from './layout/footer/footer';



@Component({
  selector: 'app-root',
  imports: [Navbar, Home, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Mazag');
}
