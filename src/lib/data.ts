export type Tutor = {
  name: string;
  city: string;
  subject: string;
  style: string;
  rate: string;
  blurb: string;
  tone: 'sky' | 'ink' | 'paper';
};

export const featuredTutors: Tutor[] = [
  {
    name: 'Ayesha Tariq',
    city: 'Lahore',
    subject: 'O Level Chemistry',
    style: 'Patient, exam-focused',
    rate: 'PKR 1,200/hr',
    blurb:
      "Ten years on CIE past papers. I'll explain the same idea three different ways until one of them sticks. The third way usually does it.",
    tone: 'sky',
  },
  {
    name: 'Rahul Verma',
    city: 'Delhi',
    subject: 'Coding for beginners',
    style: 'Hands-on, project led',
    rate: 'PKR 1,800/hr',
    blurb:
      "Skip the slides. First lesson, we build something tiny together. A calculator. A to-do list. Your name on a webpage. You pick.",
    tone: 'ink',
  },
  {
    name: 'Saima Iqbal',
    city: 'Karachi',
    subject: 'MDCAT Biology',
    style: 'Structured, weekly plan',
    rate: 'PKR 2,000/hr',
    blurb:
      "I treated MDCAT like a long campaign. One weak topic each week. That's how I'll teach you too. No miracles, just a real plan.",
    tone: 'paper',
  },
];

export type Testimonial = {
  name: string;
  city: string;
  role: 'Parent' | 'Student' | 'Tutor';
  body: string;
  tone: 'sky' | 'ink' | 'paper';
};

export const testimonials: Testimonial[] = [
  {
    name: 'Nadia Hussain',
    city: 'Islamabad',
    role: 'Parent',
    body:
      "I stopped asking around in Facebook groups. Three sessions in, my daughter actually looks forward to chemistry. Nobody warned me about that part.",
    tone: 'sky',
  },
  {
    name: 'Bilal Khan',
    city: 'Karachi',
    role: 'Student',
    body:
      "Right now I'm prepping for MDCAT and learning Spanish in the same week. Same login, same person. It just feels normal here.",
    tone: 'ink',
  },
  {
    name: 'Fariha Mehmood',
    city: 'Lahore',
    role: 'Tutor',
    body:
      "Eleven years teaching from my drawing room. This is the first time my profile online actually looks like me. That matters more than I expected.",
    tone: 'paper',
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
    body: "Four short questions. Subject, level, language, budget. That's the whole start.",
  },
  {
    number: '02',
    title: 'Meet a few tutors',
    body: 'Watch their intro videos. Read how they teach. Pick the one who actually feels like a fit.',
  },
  {
    number: '03',
    title: 'Book and learn',
    body: "Pay upfront. Meet in the session room. We hold the money until your session is done.",
  },
];

export const teachSteps: Step[] = [
  {
    number: '01',
    title: 'Set up your profile',
    body: "A short intro video, the subjects you teach, the rate you set. We verify your ID. That's it.",
  },
  {
    number: '02',
    title: 'Get found',
    body: 'Students browse and book directly. No bidding. No chasing leads. The right ones find you.',
  },
  {
    number: '03',
    title: 'Teach and get paid',
    body: "Teach in the session room. Get paid the moment the session ends. Same loop, every time.",
  },
];
