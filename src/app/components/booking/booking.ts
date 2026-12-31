import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder,ReactiveFormsModule, Validators } from '@angular/forms';
import { categories } from '../../core/data/services';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {

  private readonly fb = inject(FormBuilder);
  today = new Date().toLocaleDateString('en-CA');

 services = categories.flatMap(category =>
  category.services.map(service => service.name)
);

  bookingForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    service: ['', Validators.required],
    notes: [''],
    date: ['', (control: AbstractControl) =>
    control.value && control.value < this.today ? { pastDate: true } : null]
  });

  bookNow(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    const { name, phone, service, notes, date } = this.bookingForm.getRawValue();

    const message = [
      'طلب حجز كشف مع د. ريهام حسان',
      `الاسم: ${name}`,
      `رقم الموبايل: ${phone}`,
      `الخدمة: ${service}`,
      `ملاحظات: ${notes || 'لا يوجد'}`,
      `التاريخ المناسب: ${date || 'يتم تحديده بالتواصل'}`
    ].join('\n');

    window.open(`https://wa.me/201064663370?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

}