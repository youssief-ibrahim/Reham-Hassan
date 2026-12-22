import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { About } from '../../components/about/about';
import { Services } from '../../components/services/services';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Services],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
