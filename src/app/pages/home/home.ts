import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { About } from '../../components/about/about';
import { Services } from '../../components/services/services';
import { Faq } from '../../components/faq/faq';
import { Results } from '../../components/results/results';
import { Clinic } from '../../components/clinic/clinic';
import { Reviews } from '../../components/reviews/reviews';
import { Booking } from '../../components/booking/booking';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Services, Faq, Results, Clinic, Reviews, Booking],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
