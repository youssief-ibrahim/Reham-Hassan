import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {

  private readonly fb = inject(FormBuilder);

  services = [
    'كشف جلدية وتشخيص',
    'علاج حب الشباب وآثاره',
    'الأمراض الجلدية المزمنة',
    'علاج تساقط الشعر',
    'بوتوكس وفيلر',
    'محفزات الكولاجين',
    'إزالة الشعر بالليزر',
    'الفراكشنال ليزر',
    'علاج التصبغات',
    'إزالة الزوائد الجلدية والسنط',
    'هيدرافيشل وديرمابن',
    'استشارة أخرى'
  ];

  bookingForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    service: ['', Validators.required],
    notes: [''],
    date: ['']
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

    window.open(`https://wa.me/201206257181?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

}