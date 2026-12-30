import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-results',
  imports: [],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {

  cases = [
    { id: 1, name: 'علاج تجاعيد الجبهة', image: 'forehead' },
    { id: 2, name: 'علاج الندبات', image: 'scar' },
    { id: 3, name: 'إزالة النتوءات الجلدية', image: 'skin-lesions' },
    { id: 4, name: 'علاج آثار الجروح', image: 'wound-scar' },
    { id: 5, name: 'علاج حب الشباب', image: 'acne' },
    { id: 6, name: 'علاج التصبغات', image: 'pigmentation' },
    { id: 7, name: 'علاج ندبات حب الشباب', image: 'acne-scars' }
  ];

  positions = signal<Record<number, number>>({});

  changePosition(id: number, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.positions.update(items => ({ ...items, [id]: value }));
  }

}