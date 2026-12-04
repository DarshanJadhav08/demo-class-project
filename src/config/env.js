export const APP_ENV = {
  appName: import.meta.env.VITE_APP_NAME || 'Aarambh Scholars Academy',
  demoBadge: import.meta.env.VITE_DEMO_BADGE || 'Interactive Demo',
  supportPhone: import.meta.env.VITE_SUPPORT_PHONE || '+91 20 2565 4400',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '919823055400').replace(/\D/g, ''),
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'admissions@aarambhscholars.in',
  campusAddress: import.meta.env.VITE_CAMPUS_ADDRESS || 'Wisdom Square, FC Road, Pune 411004',
  gstin: import.meta.env.VITE_GSTIN || '27AAACA8912K1Z5',

  // ERP Stakeholder Credentials
  adminEmail: import.meta.env.VITE_ADMIN_EMAIL || 'director@aarambhscholars.in',
  teacherEmail: import.meta.env.VITE_TEACHER_EMAIL || 'priya.patil@aarambhscholars.in',
  studentEmail: import.meta.env.VITE_STUDENT_EMAIL || 'aarav.k@aarambhscholars.in',
  parentEmail: import.meta.env.VITE_PARENT_EMAIL || 'milind.k@gmail.com',
  erpDemoPasscode: import.meta.env.VITE_ERP_DEMO_PASSCODE || 'Aarambh@2026',

  // Footer Attribution
  poweredByName: import.meta.env.VITE_POWERED_BY_NAME || 'Geersoft',
  poweredByUrl: import.meta.env.VITE_POWERED_BY_URL || 'https://www.geersoft.in',

  // Optional Integrations
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  razorpayKeyId: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
};
