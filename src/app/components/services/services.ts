import { Component, computed, signal } from '@angular/core';
import { categories } from '../../core/data/services';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {

  categories = categories;

  selectedCategory = signal(1);

  openedServices = signal<number[]>([]);

  activeCategory = computed(() =>
    this.categories.find(c => c.id === this.selectedCategory())
  );

  selectCategory(id: number): void {
    this.selectedCategory.set(id);
    this.openedServices.set([]);
  }

  toggleService(id: number): void {
    this.openedServices.update(items =>
      items.includes(id)
        ? items.filter(item => item !== id)
        : [...items, id]
    );
  }

}