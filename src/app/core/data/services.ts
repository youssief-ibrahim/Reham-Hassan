import { IServiceCategory } from '../interfaces/iservice';

export const categories: IServiceCategory[] = [
  {
    id: 1,
    name: 'الأمراض الجلدية',
    englishName: 'Clinical Dermatology',
    icon: 'fa-solid fa-stethoscope',
    services: [
      {
        id: 1,
        name: 'علاج حب الشباب',
        englishName: 'Acne Vulgaris',
        treatment: 'حب الشباب والبثور والتهابات البشرة.',
        benefits: 'تقليل الالتهابات وتحسين مظهر البشرة.',
        sideEffects: 'قد تشمل الجفاف والاحمرار والتهيج.',
        medicalInfo: 'يتم تحديد العلاج حسب نوع البشرة وشدة الحالة.'
      },
      {
        id: 2,
        name: 'علاج الإكزيما',
        englishName: 'Eczema',
        treatment: 'التهابات الجلد والحكة والجفاف.',
        benefits: 'تخفيف الحكة والالتهابات وتحسين حاجز البشرة.',
        sideEffects: 'تختلف حسب نوع العلاج المستخدم.',
        medicalInfo: 'تحتاج بعض الحالات إلى متابعة دورية لتجنب الانتكاسات.'
      },
      {
        id: 3,
        name: 'علاج الوردية',
        englishName: 'Rosacea',
        treatment: 'احمرار الوجه والالتهابات المصاحبة للوردية.',
        benefits: 'السيطرة على الاحمرار وتحسين مظهر البشرة.',
        sideEffects: 'قد يحدث جفاف أو تهيج مؤقت.',
        medicalInfo: 'يُنصح بتجنب المحفزات واستخدام واقي الشمس.'
      },
      {
        id: 4,
        name: 'النخالية الوردية',
        englishName: 'Pityriasis Rosea',
        treatment: 'الطفح الجلدي والبقع الوردية المصحوبة بالحكة.',
        benefits: 'تخفيف الحكة والأعراض المصاحبة.',
        sideEffects: 'تختلف حسب العلاج المستخدم.',
        medicalInfo: 'تتحسن معظم الحالات تلقائياً خلال عدة أسابيع.'
      },
      {
        id: 5,
        name: 'الفطريات الجلدية والتينيا',
        englishName: 'Fungal Infections',
        treatment: 'العدوى الفطرية التي تصيب الجلد.',
        benefits: 'السيطرة على العدوى وتخفيف الأعراض.',
        sideEffects: 'قد يحدث تهيج موضعي مع بعض العلاجات.',
        medicalInfo: 'يتم اختيار العلاج وفقاً لنوع العدوى ومكان الإصابة.'
      },
      {
        id: 6,
        name: 'علاج ندبات حب الشباب',
        englishName: 'Acne Scars',
        treatment: 'الندبات والحفر الناتجة عن حب الشباب.',
        benefits: 'تحسين ملمس البشرة وتقليل ظهور الندبات.',
        sideEffects: 'احمرار أو تورم أو تغيرات في التصبغ حسب الإجراء.',
        medicalInfo: 'تختلف خطة العلاج وعدد الجلسات حسب نوع الندبات.'
      },
      {
        id: 7,
        name: 'علاج جفاف البشرة',
        englishName: 'Dry Skin',
        treatment: 'جفاف الجلد والتشققات والخشونة.',
        benefits: 'تحسين ترطيب البشرة واستعادة حاجز الجلد.',
        sideEffects: 'قد تحدث حساسية تجاه بعض المستحضرات.',
        medicalInfo: 'يتم تحديد السبب واختيار روتين العناية المناسب.'
      }
    ]
  },
  {
    id: 2,
    name: 'أمراض وعلاجات الشعر',
    englishName: 'Hair Disorders',
    icon: 'fa-solid fa-spa',
    services: [
      {
        id: 8,
        name: 'علاج تساقط الشعر',
        englishName: 'Hair Loss Treatment',
        treatment: 'تساقط الشعر وضعف كثافته.',
        benefits: 'السيطرة على التساقط وتحسين نمو الشعر في بعض الحالات.',
        sideEffects: 'تختلف حسب نوع العلاج.',
        medicalInfo: 'يتم تشخيص أسباب التساقط قبل تحديد خطة العلاج.'
      },
      {
        id: 9,
        name: 'حقن البلازما للشعر',
        englishName: 'PRP Hair Treatment',
        treatment: 'بعض حالات تساقط الشعر والصلع الوراثي.',
        benefits: 'قد تساعد على تحسين كثافة الشعر وتحفيز نموه.',
        sideEffects: 'ألم بسيط أو تورم أو كدمات مؤقتة.',
        medicalInfo: 'تختلف الاستجابة وعدد الجلسات من شخص لآخر.'
      },
      {
        id: 10,
        name: 'الميزوثيرابي للشعر',
        englishName: 'Hair Mesotherapy',
        treatment: 'بعض حالات ضعف الشعر وتساقطه.',
        benefits: 'قد يساعد على تحسين حالة الشعر لدى بعض المرضى.',
        sideEffects: 'تهيج أو تورم أو حساسية أو عدوى.',
        medicalInfo: 'الأدلة على فعاليته محدودة وتختلف حسب المواد المستخدمة.'
      },
      {
        id: 11,
        name: 'الإكسوسوم للشعر',
        englishName: 'Hair Exosomes',
        treatment: 'تقنية قيد الدراسة لبعض حالات تساقط الشعر.',
        benefits: 'تتم دراسة إمكانية دعم نمو الشعر.',
        sideEffects: 'لم تُحدد جميع المخاطر طويلة المدى بشكل كافٍ.',
        medicalInfo: 'تقنية ناشئة تحتاج إلى مزيد من الدراسات وتقييم الوضع التنظيمي.'
      }
    ]
  },
  {
    id: 3,
    name: 'الفيلر والبوتوكس',
    englishName: 'Fillers & Botox',
    icon: 'fa-solid fa-syringe',
    services: [
      {
        id: 12,
        name: 'حقن البوتوكس',
        englishName: 'Botox',
        treatment: 'التجاعيد التعبيرية وبعض حالات فرط التعرق.',
        benefits: 'تقليل ظهور التجاعيد التعبيرية بشكل مؤقت.',
        sideEffects: 'كدمات أو صداع أو ضعف مؤقت في العضلات.',
        medicalInfo: 'تختلف مدة النتائج حسب المنطقة والحالة.'
      },
      {
        id: 13,
        name: 'حقن الفيلر',
        englishName: 'Dermal Fillers',
        treatment: 'فقدان حجم الوجه وبعض الخطوط والتجاعيد.',
        benefits: 'استعادة الحجم وتحسين تناسق ملامح الوجه.',
        sideEffects: 'تورم وكدمات، وقد تحدث مضاعفات وعائية خطيرة في حالات نادرة.',
        medicalInfo: 'يتم اختيار المادة والكمية المناسبة بعد التقييم الطبي.'
      },
      {
        id: 14,
        name: 'محفزات الكولاجين',
        englishName: 'Biostimulators',
        treatment: 'فقدان مرونة البشرة وحجمها.',
        benefits: 'تحفيز إنتاج الكولاجين وتحسين مظهر البشرة تدريجياً.',
        sideEffects: 'تورم أو كدمات أو تكون تكتلات.',
        medicalInfo: 'تظهر النتائج تدريجياً وتختلف حسب المادة المستخدمة.'
      },
      {
        id: 21,
        name: 'حقن النضارة',
        englishName: 'Skin Boosters',
        treatment: 'جفاف البشرة وفقدان النضارة والمرونة.',
        benefits: 'تحسين ترطيب البشرة ومرونتها ومظهرها العام.',
        sideEffects: 'احمرار أو تورم أو كدمات مؤقتة.',
        medicalInfo: 'يتم اختيار المادة وعدد الجلسات حسب احتياجات البشرة.'
      },
      {
        id: 22,
        name: 'الميزوثيرابي للبشرة',
        englishName: 'Skin Mesotherapy',
        treatment: 'البشرة الباهتة وبعض مشكلات الجفاف وفقدان النضارة.',
        benefits: 'قد يساعد على تحسين ترطيب البشرة ومظهرها.',
        sideEffects: 'احمرار أو تورم أو حساسية أو عدوى محتملة.',
        medicalInfo: 'تختلف الفعالية حسب المواد المستخدمة وطبيعة البشرة.'
      }
    ]
  },
  {
    id: 4,
    name: 'العلاجات بالليزر',
    englishName: 'Laser Therapies',
    icon: 'fa-solid fa-wand-magic-sparkles',
    services: [
      {
        id: 15,
        name: 'الفراكشنال ليزر',
        englishName: 'Fractional CO2 Laser',
        treatment: 'ندبات حب الشباب وبعض التجاعيد ومشكلات ملمس البشرة.',
        benefits: 'تحسين ملمس البشرة وتقليل ظهور الندبات.',
        sideEffects: 'احمرار وتقشر وتغيرات محتملة في التصبغ.',
        medicalInfo: 'يتم تحديد الإعدادات وفترة التعافي حسب نوع البشرة.'
      },
      {
        id: 16,
        name: 'إزالة الشعر بالليزر',
        englishName: 'Laser Hair Removal',
        treatment: 'الشعر غير المرغوب فيه بمناطق الجسم المختلفة.',
        benefits: 'تقليل نمو الشعر على المدى الطويل.',
        sideEffects: 'احمرار أو تهيج أو تغيرات في التصبغ.',
        medicalInfo: 'تحتاج النتائج إلى عدة جلسات حسب طبيعة الشعر والبشرة.'
      },
      {
        id: 23,
        name: 'علاج الكلف',
        englishName: 'Melasma Treatment',
        treatment: 'البقع الداكنة والتصبغات الناتجة عن الكلف.',
        benefits: 'تقليل ظهور التصبغات وتحسين توحيد لون البشرة.',
        sideEffects: 'احمرار أو تهيج أو زيادة التصبغات في بعض الحالات.',
        medicalInfo: 'يتم تقييم الحالة قبل استخدام الليزر مع الالتزام بواقي الشمس.'
      },
      {
        id: 24,
        name: 'علاج النمش',
        englishName: 'Freckles Treatment',
        treatment: 'النمش والبقع الصبغية السطحية.',
        benefits: 'تقليل ظهور النمش وتحسين توحيد لون البشرة.',
        sideEffects: 'احمرار أو تقشر أو تغيرات مؤقتة في التصبغ.',
        medicalInfo: 'تختلف النتائج حسب نوع البشرة ودرجة التصبغات.'
      },
      {
        id: 25,
        name: 'علاج الوحمات',
        englishName: 'Birthmark Treatment',
        treatment: 'بعض أنواع الوحمات الصبغية والوعائية.',
        benefits: 'تقليل ظهور الوحمات وتحسين مظهر الجلد.',
        sideEffects: 'احمرار أو تورم أو تغيرات في لون الجلد.',
        medicalInfo: 'يتم تحديد إمكانية العلاج ونوع الليزر بعد فحص الوحمة.'
      },
      {
        id: 26,
        name: 'إزالة التاتو بالليزر',
        englishName: 'Laser Tattoo Removal',
        treatment: 'الوشم والتاتو غير المرغوب فيه.',
        benefits: 'تقليل ظهور التاتو تدريجياً.',
        sideEffects: 'احمرار أو تورم أو فقاعات أو تغيرات في التصبغ.',
        medicalInfo: 'يعتمد عدد الجلسات والنتائج على لون التاتو وعمقه وحجمه.'
      }
    ]
  },
  {
    id: 5,
    name: 'الجراحات الجلدية',
    englishName: 'Surgical Dermatology',
    icon: 'fa-solid fa-user-doctor',
    services: [
      {
        id: 17,
        name: 'إزالة الزوائد الجلدية',
        englishName: 'Skin Tag Removal',
        treatment: 'الزوائد الجلدية الحميدة.',
        benefits: 'إزالة الزوائد المزعجة وتحسين مظهر الجلد.',
        sideEffects: 'احمرار أو نزيف بسيط أو ندبات محتملة.',
        medicalInfo: 'يتم فحص الزوائد قبل اختيار طريقة الإزالة.'
      },
      {
        id: 18,
        name: 'علاج السنط والثآليل',
        englishName: 'Warts Treatment',
        treatment: 'الثآليل الجلدية الناتجة عن العدوى الفيروسية.',
        benefits: 'إزالة الثآليل وتقليل انتشارها.',
        sideEffects: 'ألم أو احمرار أو ظهور فقاعات حسب طريقة العلاج.',
        medicalInfo: 'قد تحتاج بعض الحالات إلى أكثر من جلسة وقد تتكرر الإصابة.'
      },
      {
        id: 27,
        name: 'علاج آثار الجروح',
        englishName: 'Scar Treatment',
        treatment: 'الندبات الناتجة عن الجروح والإصابات والعمليات الجراحية.',
        benefits: 'تحسين ملمس الجلد وتقليل ظهور الندبات.',
        sideEffects: 'احمرار أو تورم أو تغيرات في التصبغ حسب الإجراء.',
        medicalInfo: 'يتم اختيار طريقة العلاج حسب نوع الندبة وعمقها وعمرها.'
      }
    ]
  },
  {
    id: 6,
    name: 'أجهزة العيادة المتقدمة',
    englishName: 'Advanced Devices',
    icon: 'fa-solid fa-microscope',
    services: [
      {
        id: 19,
        name: 'الهيدرافيشل',
        englishName: 'HydraFacial',
        treatment: 'تراكم الشوائب وجفاف البشرة.',
        benefits: 'تنظيف البشرة وترطيبها وتحسين مظهرها.',
        sideEffects: 'احمرار أو حساسية مؤقتة.',
        medicalInfo: 'يتم تقييم البشرة واختيار المستحضرات المناسبة لها.'
      },
      {
        id: 20,
        name: 'الديرمابن',
        englishName: 'Dermapen',
        treatment: 'بعض الندبات والخطوط الدقيقة ومشكلات ملمس البشرة.',
        benefits: 'تحفيز الكولاجين وتحسين ملمس البشرة تدريجياً.',
        sideEffects: 'احمرار أو تورم أو تهيج أو عدوى محتملة.',
        medicalInfo: 'يتم تحديد عمق الإبر وعدد الجلسات حسب الحالة.'
      },
      {
        id: 28,
        name: 'العلاج بالتبريد (الكرايو)',
        englishName: 'Cryotherapy',
        treatment: 'الثآليل وبعض الزوائد والآفات الجلدية الحميدة.',
        benefits: 'علاج الآفات الجلدية المناسبة باستخدام التبريد.',
        sideEffects: 'ألم أو احمرار أو فقاعات أو تغيرات في لون الجلد.',
        medicalInfo: 'يتم تحديد مدة التبريد وعدد الجلسات حسب نوع الإصابة.'
      },
      {
        id: 29,
        name: 'الإكزيمر ليزر',
        englishName: 'Excimer Laser',
        treatment: 'بعض حالات البهاق والصدفية الموضعية.',
        benefits: 'قد يساعد على استعادة التصبغ في حالات البهاق وتحسين أعراض الصدفية.',
        sideEffects: 'احمرار أو حكة أو تهيج أو حروق جلدية محتملة.',
        medicalInfo: 'يتم تحديد جرعة العلاج وعدد الجلسات حسب الحالة واستجابة الجلد.'
      }
    ]
  }
];
