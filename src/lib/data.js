export const dummyCoaches = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    title: 'Senior Frontend Developer & Architect',
    rating: 4.9,
    reviews: 124,
    rate: 15000,
    billingType: 'hourly',
    location: 'San Francisco, CA (Remote)',
    tags: ['React', 'Next.js', 'Tailwind', 'TypeScript'],
    image: 'S',
    color: 'from-blue-500 to-indigo-600',
    availability: 'Available Today',
    hasTrained: true,
    about: "I'm a Senior Frontend Engineer with over 8 years of experience building scalable applications at top tech companies. I specialize in modern JavaScript frameworks, specifically React and Next.js.\n\nMy coaching style is hands-on and project-based. Instead of just reading docs, we will build real-world applications together. Whether you are prepping for your first junior role or aiming to level up to senior, I can help you bridge the gap.",
    experience: '8+ Years',
    studentsTaught: 340,
    languages: ['English', 'Spanish'],
    curriculum: [
      { title: 'React Performance Optimization', duration: '1.5 hrs', level: 'Advanced' },
      { title: 'Next.js 14 App Router Deep Dive', duration: '2 hrs', level: 'Intermediate' },
      { title: 'Mock Technical Interview', duration: '1 hr', level: 'All Levels' }
    ],
    reviewsList: [
      { id: 1, author: 'Alex Rivera', rating: 5, date: '2 weeks ago', text: 'Sarah helped me land my first dev job! Her mock interviews are incredibly realistic and the feedback is spot on.' },
      { id: 2, author: 'Jessica M.', rating: 5, date: '1 month ago', text: 'Cleared up so much confusion I had around Next.js server components. Highly recommend.' }
    ]
  },
  {
    id: 2,
    name: 'Mark Taylor',
    title: 'Full Stack Engineer',
    rating: 4.8,
    reviews: 89,
    rate: 150000,
    billingType: 'flat_rate',
    packageDetails: {
      durationMonths: 1,
      daysPerWeek: 2
    },
    location: 'London, UK (Remote)',
    tags: ['Node.js', 'Express', 'MongoDB', 'Python'],
    image: 'M',
    color: 'from-green-500 to-emerald-600',
    availability: 'Available Tomorrow',
    hasTrained: false,
    about: 'Backend specialist teaching scalable API design and database architecture for production applications. I offer a structured 1-month bootcamp to take you from basic backend knowledge to deploying a fully secure REST API in the cloud.',
    experience: '10+ Years',
    studentsTaught: 120,
    languages: ['English'],
    curriculum: [
      { title: 'API Design Patterns', duration: '2 hrs', level: 'Intermediate' },
      { title: 'Database Indexing & Queries', duration: '1.5 hrs', level: 'Advanced' }
    ],
    reviewsList: [
      { id: 1, author: 'Sam T.', rating: 4, date: '3 months ago', text: 'Solid understanding of backend architecture. Very patient.' }
    ]
  },
  {
    id: 3,
    name: 'Lisa Chen',
    title: 'UI/UX Designer & Developer',
    rating: 5.0,
    reviews: 215,
    rate: 25000,
    billingType: 'hourly',
    location: 'Toronto, Canada (Remote)',
    tags: ['Figma', 'CSS', 'Framer Motion'],
    image: 'L',
    color: 'from-purple-500 to-pink-600',
    availability: 'Available Next Week',
    about: 'Bridging the gap between design and code. Learn how to build pixel-perfect, accessible, and animated UIs. I will teach you the fundamentals of design thinking and how to implement it directly in code.',
    experience: '6 Years',
    studentsTaught: 210,
    languages: ['English', 'Mandarin'],
    curriculum: [
      { title: 'Figma to React', duration: '2 hrs', level: 'Beginner' },
      { title: 'Advanced CSS Animations', duration: '1 hr', level: 'Advanced' }
    ],
    reviewsList: [
      { id: 1, author: 'Katie H.', rating: 5, date: '1 week ago', text: 'Lisa completely changed how I look at frontend development. Her design tips are gold!' }
    ]
  },
  {
    id: 4,
    name: 'David Rodriguez',
    title: 'Mobile App Developer',
    rating: 4.7,
    reviews: 62,
    rate: 100000,
    billingType: 'flat_rate',
    packageDetails: {
      durationMonths: 3,
      daysPerWeek: 3
    },
    location: 'Austin, TX (Remote)',
    tags: ['React Native', 'Swift', 'Kotlin'],
    image: 'D',
    color: 'from-orange-500 to-red-600',
    availability: 'Available Today',
    about: 'Expert in cross-platform mobile development. Build apps that run smoothly on both iOS and Android. My 3-month comprehensive mentorship program guarantees you will publish an app to both app stores.',
    experience: '5 Years',
    studentsTaught: 80,
    languages: ['English'],
    curriculum: [
      { title: 'React Native Fundamentals', duration: '2 hrs', level: 'Beginner' },
      { title: 'App Store Deployment', duration: '1.5 hrs', level: 'Advanced' }
    ],
    reviewsList: [
      { id: 1, author: 'Mike G.', rating: 5, date: '2 months ago', text: 'Finally got my app approved by Apple thanks to David.' }
    ]
  }
];

export const categories = ['All', 'Frontend', 'Backend', 'UI/UX Design', 'Mobile', 'Data Science'];

export const DAYS_OF_WEEK = [
  { id: 0, label: 'Sun' },
  { id: 1, label: 'Mon' },
  { id: 2, label: 'Tue' },
  { id: 3, label: 'Wed' },
  { id: 4, label: 'Thu' },
  { id: 5, label: 'Fri' },
  { id: 6, label: 'Sat' },
];

export const contacts = [
  { id: 1, name: 'Sarah Jenkins', lastMsg: 'I will review your code tonight.', time: '10:30 AM', unread: 2 },
  { id: 2, name: 'Mark Taylor', lastMsg: 'Can we reschedule our session?', time: 'Yesterday', unread: 0 },
  { id: 3, name: 'Lisa Chen', lastMsg: 'Here are the design files.', time: 'Monday', unread: 0 },
];

export const studentClasses = [
  { title: 'Advanced React Patterns', coach: 'Sarah K.', time: 'Today, 2:00 PM', status: 'upcoming' },
  { title: 'UI/UX Design Fundamentals', coach: 'Mark J.', time: 'Tomorrow, 10:00 AM', status: 'upcoming' },
  { title: 'Node.js Deep Dive', coach: 'Lisa T.', time: 'Yesterday, 3:00 PM', status: 'completed' },
];

export const coachStudents = [
  { name: 'Alex M.', course: 'Advanced React Patterns', progress: 72, status: 'Active' },
  { name: 'Jamie L.', course: 'UI/UX Design Fundamentals', progress: 45, status: 'Active' },
  { name: 'Casey R.', course: 'Advanced React Patterns', progress: 100, status: 'Completed' },
];

export const adminUsers = [
  { name: 'Alex M.', email: 'alex@example.com', role: 'Student', joined: 'Jul 28, 2026', status: 'Active' },
  { name: 'Sarah K.', email: 'sarah@example.com', role: 'Coach', joined: 'Jun 15, 2026', status: 'Active' },
  { name: 'Jamie L.', email: 'jamie@example.com', role: 'Student', joined: 'Aug 1, 2026', status: 'Pending' },
  { name: 'Mark J.', email: 'mark@example.com', role: 'Coach', joined: 'May 10, 2026', status: 'Active' },
];

export const coachClassrooms = [
  { id: 1, name: 'Advanced React Patterns', students: 8, schedule: 'Mon, Wed · 2:00 PM', status: 'Active' },
  { id: 2, name: 'UI/UX Design Fundamentals', students: 4, schedule: 'Tue, Thu · 10:00 AM', status: 'Active' },
];

export const coachSessions = [
  { id: 1, classroomId: 1, title: 'Advanced React Patterns', student: 'Alex M.', studentId: 1, time: 'Today, 2:00 PM', status: 'upcoming' },
  { id: 2, classroomId: 2, title: 'UI/UX Design Fundamentals', student: 'Jamie L.', studentId: 2, time: 'Tomorrow, 10:00 AM', status: 'upcoming' },
  { id: 3, classroomId: 1, title: 'Advanced React Patterns', student: 'Casey R.', studentId: 3, time: 'Yesterday, 3:00 PM', status: 'completed' },
];
