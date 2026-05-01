export type Tutor = {
  name: string;
  city: string;
  subject: string;
  style: string;
  rate: string; // PKR per hour, formatted
  blurb: string;
  tone: 'blush' | 'amber';
};

export const featuredTutors: Tutor[] = [
  {
    name: 'Ayesha Tariq',
    city: 'Lahore',
    subject: 'O Level Chemistry',
    style: 'Patient, exam-focused',
    rate: 'PKR 1,200/hr',
    blurb:
      'Ten years walking students through CIE past papers. The kind of teacher who explains the same idea three different ways until it sticks.',
    tone: 'blush',
  },
  {
    name: 'Rahul Verma',
    city: 'Delhi',
    subject: 'Coding for beginners',
    style: 'Hands-on, project led',
    rate: 'PKR 1,800/hr',
    blurb:
      "We won't read slides. We'll build something small in your first lesson — a calculator, a to-do list, your name in the terminal.",
    tone: 'amber',
  },
  {
    name: 'Saima Iqbal',
    city: 'Karachi',
    subject: 'MDCAT — Biology',
    style: 'Structured, weekly plan',
    rate: 'PKR 2,000/hr',
    blurb:
      'Former medical student, now full-time tutor. I treat MDCAT like a long campaign: one weak topic at a time, each week.',
    tone: 'blush',
  },
];

export type Testimonial = {
  name: string;
  city: string;
  role: 'Parent' | 'Student' | 'Tutor';
  body: string;
  tone: 'blush' | 'amber';
};

export const testimonials: Testimonial[] = [
  {
    name: 'Nadia Hussain',
    city: 'Islamabad',
    role: 'Parent',
    body:
      'I stopped asking around in Facebook groups. Three sessions in, my daughter actually looks forward to chemistry. That is the part I did not expect.',
    tone: 'blush',
  },
  {
    name: 'Bilal Khan',
    city: 'Karachi',
    role: 'Student',
    body:
      'I am preparing for MDCAT and learning Spanish on the same week. Same login, same person. It feels normal here in a way it never did anywhere else.',
    tone: 'amber',
  },
  {
    name: 'Fariha Mehmood',
    city: 'Lahore',
    role: 'Tutor',
    body:
      'I have been teaching from my drawing room for eleven years. This is the first time I have a profile that looks like the real me. That matters.',
    tone: 'blush',
  },
];

export const subjectCategories: string[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Urdu',
  'Computer Science',
  'MDCAT Prep',
  'O Levels',
  'A Levels',
  'Coding',
  'Music',
  'Spoken English',
  'Quran',
  'Pashto',
  'Bengali',
  'Hindi',
  'Economics',
  'Accounting',
  'Art',
];

export type Step = {
  number: string;
  title: string;
  body: string;
};

export const learnSteps: Step[] = [
  {
    number: '01',
    title: 'Tell us what you need',
    body: 'Three or four short questions. Subject, level, language, budget. That is the whole start.',
  },
  {
    number: '02',
    title: 'Meet a few tutors',
    body: 'Watch their intro videos. Read how they teach. Pick the one who feels like a fit, not just a credential.',
  },
  {
    number: '03',
    title: 'Book and learn',
    body: 'Pay upfront. Meet in our session room. Money is held safely until your session is done.',
  },
];

export const teachSteps: Step[] = [
  {
    number: '01',
    title: 'Set up your profile',
    body: 'A short intro video, the subjects you teach, your rate. We verify your ID. That is it.',
  },
  {
    number: '02',
    title: 'Get found',
    body: 'Students browse and book directly. No bidding. No chasing leads. The right ones come to you.',
  },
  {
    number: '03',
    title: 'Teach and get paid',
    body: 'Run sessions in our session room. Payment is released when the session ends. Simple.',
  },
];
