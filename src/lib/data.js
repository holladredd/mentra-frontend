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
