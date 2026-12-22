import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  qualifications = [
    {
      icon: 'fa-solid fa-award',
      title: '4 سنوات من الخبرة',
      subtitle: '4 Years of Experience'
    },
    {
      icon: 'fa-solid fa-building-columns',
      title: 'كلية الطب — جامعة المنوفية',
      subtitle: 'Faculty of Medicine, Menoufia University'
    },
    {
      icon: 'fa-solid fa-graduation-cap',
      title: 'ماجستير الأمراض الجلدية',
      subtitle: 'Master’s Degree in Dermatology'
    },
    {
      icon: 'fa-solid fa-certificate',
      title: 'دبلومة التجميل — الجامعة الأمريكية',
      subtitle: 'Aesthetic Medicine Diploma — American University'
    }
  ];

}