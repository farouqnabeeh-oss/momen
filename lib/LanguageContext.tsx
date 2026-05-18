'use strict';
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Locale = 'en' | 'ar';

interface LanguageContextType {
  locale: Locale;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Navbar
    'nav.work': 'Work',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.gear': 'Gear',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'nav.hire': 'Hire Me',

    // Hero
    'hero.badge': 'FILMMAKER / PALESTINE',
    'hero.explore': 'Explore Works',
    'hero.inquire': 'Inquire Project',
    'hero.showreel': 'Run Showreel',

    // Experience
    'exp.badge': "DIRECTOR'S ARCHIVE",
    'exp.title': 'Field & Editorial',
    'exp.titleItalic': 'Experience',
    'exp.desc': 'Documenting historic transitions, human resilience, and profound narratives across conflict zones and global media organizations.',
    'exp.scene': 'SCENE',

    // Skills
    'skills.badge': 'SKILLSET / COMPETENCIES',
    'skills.title': 'Editorial & Technical',
    'skills.titleItalic': 'Competencies',
    'skills.desc': 'Mastering advanced editing tools, camera operation standards, and visual storytelling principles to capture exceptional frames.',

    // Gear
    'gear.badge': 'CINEMA TOOLKIT',
    'gear.title': 'Production Gear &',
    'gear.titleItalic': 'Equipment',
    'gear.desc': 'Professional cameras, precision optics, and high-performance stabilizers utilized to bring visual narratives to life.',
    'gear.camera': 'Camera Rigs',
    'gear.lens': 'Lens Optics',
    'gear.other': 'Stabilizers & Audio',

    // Education
    'edu.badge': 'ACADEMIC CREDS',
    'edu.title': 'Education &',
    'edu.titleItalic': 'Certifications',
    'edu.desc': 'Academic background, media specialized coursework, and continuous visual technologies training.',
    'edu.present': 'Present',

    // Contact
    'contact.badge': 'COLLABORATION / HIRE',
    'contact.title': "Let's Frame Something",
    'contact.titleItalic': 'Exceptional',
    'contact.inquiry': 'Send an Inquiry',
    'contact.label.phone': 'Direct Line',
    'contact.label.location': 'Location',
    'contact.label.insta': 'Instagram',
    'contact.form.title': 'Or Send a Message',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Your Message',
    'contact.form.send': 'Send Message',
    'contact.form.sending': 'Sending...',
    'contact.form.success': 'Your message has been sent successfully!',
    'contact.form.error': 'Something went wrong. Please try again.',

    // Footer
    'footer.copyright': 'All Rights Reserved.',
    'footer.subtitle': 'Cinematic Digital Portfolio',

    // Admin Dashboard General
    'admin.title': 'Admin Control Center',
    'admin.subtitle': 'Synchronized Live / ISR Engine',
    'admin.sync': 'Sync DB',
    'admin.logout': 'Sign Out',
    'admin.saving': 'Saving Changes...',
    'admin.save': 'Save Changes',
    'admin.add': 'Add New Entry',
    'admin.edit': 'Edit Record',
    'admin.delete': 'Delete Record',
    'admin.confirm.delete': 'Are you sure you want to delete this record?',
    'admin.confirm.undone': 'This action cannot be undone.',
    'admin.cancel': 'Cancel',
    'admin.delete.btn': 'Delete',
    'admin.success.save': 'Record saved successfully!',
    'admin.success.delete': 'Record deleted successfully!',

    // Dashboard Tabs
    'admin.tab.profile': 'Profile Settings',
    'admin.tab.experiences': 'Experiences',
    'admin.tab.skills': 'Skills',
    'admin.tab.gear': 'Cinema Gear',
    'admin.tab.education': 'Education',
    'admin.tab.messages': 'Inbox Messages',
    'admin.tab.sections': 'Sections Layout',

    // Dashboard Fields (EN / AR labels)
    'admin.field.name.en': 'Full Name (English)',
    'admin.field.name.ar': 'Full Name (Arabic)',
    'admin.field.title.en': 'Display Title (English)',
    'admin.field.title.ar': 'Display Title (Arabic)',
    'admin.field.bio.en': 'Biography (English)',
    'admin.field.bio.ar': 'Biography (Arabic)',
    'admin.field.location.en': 'Location (English)',
    'admin.field.location.ar': 'Location (Arabic)',
    'admin.field.photo': 'Personal Photo URL',
    'admin.field.email': 'Email Address',
    'admin.field.phone': 'Phone Number',
    'admin.field.instagram': 'Instagram Handle',
    'admin.field.section.visible': 'Show Section in Portfolio?',
    'admin.field.order': 'Display Order Index',
    
    'admin.field.company.en': 'Company Name (English)',
    'admin.field.company.ar': 'Company Name (Arabic)',
    'admin.field.role.en': 'Role / Description (English)',
    'admin.field.role.ar': 'Role / Description (Arabic)',
    'admin.field.year': 'Year Badge (e.g. 2023 or 2019-2023)',
    'admin.field.image': 'Work / Cover Image URL',

    'admin.field.skill.en': 'Skill Name (English)',
    'admin.field.skill.ar': 'Skill Name (Arabic)',

    'admin.field.gear.category': 'Equipment Category',
    'admin.field.gear.name.en': 'Model Name (English)',
    'admin.field.gear.name.ar': 'Model Name (Arabic)',

    'admin.field.edu.institution.en': 'Institution Name (English)',
    'admin.field.edu.institution.ar': 'Institution Name (Arabic)',
    'admin.field.edu.field.en': 'Field of Study (English)',
    'admin.field.edu.field.ar': 'Field of Study (Arabic)',
    'admin.field.edu.start': 'Year Start',
    'admin.field.edu.end': 'Year End',

    // Message Inbox
    'admin.msg.sender': 'Sender Name',
    'admin.msg.email': 'Email',
    'admin.msg.subject': 'Subject',
    'admin.msg.date': 'Received Date',
    'admin.msg.message': 'Message Content',
    'admin.msg.actions': 'Actions',
    'admin.msg.view': 'View',
    'admin.msg.empty': 'No messages received yet in your inbox.',
  },
  ar: {
    // Navbar
    'nav.work': 'الأعمال',
    'nav.experience': 'الخبرة',
    'nav.skills': 'المهارات',
    'nav.gear': 'المعدات',
    'nav.education': 'التعليم',
    'nav.contact': 'التواصل',
    'nav.hire': 'وظفني',

    // Hero
    'hero.badge': 'صانع أفلام / فلسطين',
    'hero.explore': 'استكشف الأعمال',
    'hero.inquire': 'طلب مشروع',
    'hero.showreel': 'عرض أعمال الفيديو',

    // Experience
    'exp.badge': 'أرشيف المخرج',
    'exp.title': 'الخبرة الميدانية',
    'exp.titleItalic': 'والتحريرية',
    'exp.desc': 'توثيق التحولات التاريخية، مرونة الإنسان، والروايات العميقة في مناطق الصراع والمؤسسات الإعلامية العالمية.',
    'exp.scene': 'مشهد',

    // Skills
    'skills.badge': 'المهارات والقدرات',
    'skills.title': 'القدرات التحريرية',
    'skills.titleItalic': 'والفنية',
    'skills.desc': 'إتقان أدوات المونتاج المتقدمة، معايير تشغيل الكاميرات، ومبادئ السرد القصصي البصري لالتقاط كادرات استثنائية.',

    // Gear
    'gear.badge': 'حقيبة المعدات السينمائية',
    'gear.title': 'أدوات ومعدات',
    'gear.titleItalic': 'الإنتاج',
    'gear.desc': 'كاميرات احترافية، عدسات دقيقة، وأنظمة ثبات وصوت متطورة تُستخدم لتجسيد القصص المرئية على أرض الواقع.',
    'gear.camera': 'الكاميرات الاحترافية',
    'gear.lens': 'العدسات البصرية',
    'gear.other': 'أنظمة الصوت والمانعات',

    // Education
    'edu.badge': 'المؤهلات العلمية',
    'edu.title': 'التعليم الأكاديمي',
    'edu.titleItalic': 'والشهادات',
    'edu.desc': 'الخلفية الأكاديمية، المساقات الإعلامية المتخصصة، والتدريب المستمر على أحدث التقنيات البصرية.',
    'edu.present': 'الآن',

    // Contact
    'contact.badge': 'التعاون / التوظيف',
    'contact.title': 'لنصنع كادراً',
    'contact.titleItalic': 'استثنائياً',
    'contact.inquiry': 'أرسل استفساراً',
    'contact.label.phone': 'خط الاتصال المباشر',
    'contact.label.location': 'الموقع الجغرافي',
    'contact.label.insta': 'إنستغرام',
    'contact.form.title': 'أو أرسل رسالة مباشرة',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.subject': 'موضوع الرسالة',
    'contact.form.message': 'نص الرسالة',
    'contact.form.send': 'إرسال الرسالة',
    'contact.form.sending': 'جاري الإرسال...',
    'contact.form.success': 'تم إرسال رسالتك بنجاح! شكراً لتواصلك.',
    'contact.form.error': 'حدث خطأ ما أثناء الإرسال. يرجى المحاولة مرة أخرى.',

    // Footer
    'footer.copyright': 'جميع الحقوق محفوظة.',
    'footer.subtitle': 'معرض رقمي سينمائي متكامل',

    // Admin Dashboard General
    'admin.title': 'مركز تحكم المسؤول',
    'admin.subtitle': 'محرك البث والـ ISR المتزامن',
    'admin.sync': 'مزامنة البيانات',
    'admin.logout': 'تسجيل الخروج',
    'admin.saving': 'جاري حفظ التغييرات...',
    'admin.save': 'حفظ التغييرات',
    'admin.add': 'إضافة إدخال جديد',
    'admin.edit': 'تعديل السجل',
    'admin.delete': 'حذف السجل',
    'admin.confirm.delete': 'هل أنت متأكد من رغبتك في حذف هذا السجل؟',
    'admin.confirm.undone': 'لا يمكن التراجع عن هذا الإجراء بعد التنفيذ.',
    'admin.cancel': 'إلغاء',
    'admin.delete.btn': 'حذف نهائي',
    'admin.success.save': 'تم حفظ البيانات بنجاح وتحديث الموقع!',
    'admin.success.delete': 'تم حذف السجل بنجاح من قاعدة البيانات!',

    // Dashboard Tabs
    'admin.tab.profile': 'إعدادات الملف الشخصي',
    'admin.tab.experiences': 'الخبرات والأعمال',
    'admin.tab.skills': 'المهارات الفنية',
    'admin.tab.gear': 'معدات التصوير',
    'admin.tab.education': 'التعليم الأكاديمي',
    'admin.tab.messages': 'صندوق الرسائل الواردة',
    'admin.tab.sections': 'ترتيب وتفعيل الأقسام',

    // Dashboard Fields (EN / AR labels)
    'admin.field.name.en': 'الاسم الكامل (بالإنجليزية)',
    'admin.field.name.ar': 'الاسم الكامل (بالعربية)',
    'admin.field.title.en': 'المسمى الوظيفي (بالإنجليزية)',
    'admin.field.title.ar': 'المسمى الوظيفي (بالعربية)',
    'admin.field.bio.en': 'السيرة المهنية (بالإنجليزية)',
    'admin.field.bio.ar': 'السيرة المهنية (بالعربية)',
    'admin.field.location.en': 'الموقع الجغرافي (بالإنجليزية)',
    'admin.field.location.ar': 'الموقع الجغرافي (بالعربية)',
    'admin.field.photo': 'رابط الصورة الشخصية',
    'admin.field.email': 'البريد الإلكتروني',
    'admin.field.phone': 'رقم الهاتف/الاتصال',
    'admin.field.instagram': 'حساب إنستغرام',
    'admin.field.section.visible': 'تفعيل وعرض القسم في الموقع؟',
    'admin.field.order': 'رقم ترتيب العرض',

    'admin.field.company.en': 'اسم الجهة/الشركة (بالإنجليزية)',
    'admin.field.company.ar': 'اسم الجهة/الشركة (بالعربية)',
    'admin.field.role.en': 'الدور / تفاصيل العمل (بالإنجليزية)',
    'admin.field.role.ar': 'الدور / تفاصيل العمل (بالعربية)',
    'admin.field.year': 'السنة (مثال: 2023 أو 2019-2023)',
    'admin.field.image': 'رابط صورة العمل/الخبرة',

    'admin.field.skill.en': 'اسم المهارة (بالإنجليزية)',
    'admin.field.skill.ar': 'اسم المهارة (بالعربية)',

    'admin.field.gear.category': 'فئة الجهاز/المعدة',
    'admin.field.gear.name.en': 'اسم الموديل (بالإنجليزية)',
    'admin.field.gear.name.ar': 'اسم الموديل (بالعربية)',

    'admin.field.edu.institution.en': 'اسم المؤسسة التعليمية (بالإنجليزية)',
    'admin.field.edu.institution.ar': 'اسم المؤسسة التعليمية (بالعربية)',
    'admin.field.edu.field.en': 'مجال الدراسة/التخصص (بالإنجليزية)',
    'admin.field.edu.field.ar': 'مجال الدراسة/التخصص (بالعربية)',
    'admin.field.edu.start': 'سنة البدء',
    'admin.field.edu.end': 'سنة التخرج/الانتهاء',

    // Message Inbox
    'admin.msg.sender': 'اسم المرسل',
    'admin.msg.email': 'البريد الإلكتروني',
    'admin.msg.subject': 'الموضوع',
    'admin.msg.date': 'تاريخ الاستلام',
    'admin.msg.message': 'محتوى الرسالة الواردة',
    'admin.msg.actions': 'الإجراءات',
    'admin.msg.view': 'عرض كامل',
    'admin.msg.empty': 'لا توجد أي رسائل مستلمة في صندوق الوارد حتى الآن.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  // Load preferred locale from localStorage on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem('momen_portfolio_locale') as Locale;
    if (savedLocale === 'en' || savedLocale === 'ar') {
      setLocaleState(savedLocale);
    } else {
      // Default to Arabic if browser is in Arabic
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('ar')) {
        setLocaleState('ar');
      }
    }
  }, []);

  // Update DOM direction and lang attribute whenever locale changes
  useEffect(() => {
    document.documentElement.lang = locale;
    if (locale === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.classList.add('rtl');
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.classList.remove('rtl');
    }
    localStorage.setItem('momen_portfolio_locale', locale);
  }, [locale]);

  const toggleLocale = () => {
    setLocaleState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
  };

  const t = (key: string): string => {
    return translations[locale][key] || translations['en'][key] || key;
  };

  const isRtl = locale === 'ar';

  return (
    <LanguageContext.Provider value={{ locale, toggleLocale, setLocale, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
