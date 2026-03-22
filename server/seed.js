import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Project from './models/Project.js';
import Education from './models/Education.js';
import Achievement from './models/Achievement.js';

await connectDB();

/* ========== CLEAR EXISTING DATA ========== */
await Project.deleteMany({});
await Education.deleteMany({});
await Achievement.deleteMany({});
console.log('🗑️  Cleared existing projects, education & achievements.');

/* ========== PROJECTS ========== */
const projects = [
    {
        title: 'Imagine (AI-Powered Image Generation Platform)',
        slug: 'imagine-ai-image-generation',
        description:
            'Built a full-stack web application where users can generate high-quality images from text prompts using Google Gemini AI, featuring secure user authentication via Clerk and a personal gallery with instant download support.',
        category: 'Full-Stack AI',
        techStack: [
            'React',
            'Vite',
            'TailwindCSS',
            'Node.js',
            'Express',
            'MongoDB',
            'Clerk Auth',
            'Google Gemini AI',
            'shadcn/ui',
        ],
        thumbnail: '',
        liveUrl: '',
        repoUrl: 'https://github.com/akashkumar930',
        caseStudy: {
            problem:
                'Users lacked an accessible way to generate high-quality AI images with a modern, intuitive interface, secure authentication, and personal gallery management.',
            process:
                'Designed and developed a RESTful API with Node.js & Express, integrating MongoDB for user and image data persistence. Implemented Clerk webhooks for real-time user synchronization between the auth provider and the database. Crafted a modern, responsive React frontend with dark mode, smooth animations, and a clean UI using TailwindCSS and shadcn/ui, deployed with Vite for optimized performance.',
            result:
                'Delivered a production-ready AI image generation platform with seamless authentication, real-time gallery updates, and an elegant user experience.',
        },
        featured: true,
        order: 1,
    },
    {
        title: 'Market Segment Dashboards',
        slug: 'market-segment-dashboards',
        description:
            'Transformed raw market data into actionable insights by building a dynamic Power BI reporting suite, identifying key consumer behavioral patterns to guide business strategy.',
        category: 'Data Analytics',
        techStack: [
            'Power BI Desktop',
            'Power BI Services',
            'Power BI Report Builder',
            'NumPy',
            'Pandas',
            'DAX',
        ],
        thumbnail: '',
        liveUrl: '',
        repoUrl: '',
        caseStudy: {
            problem:
                'Raw market data was scattered and hard to interpret, making it difficult for stakeholders to derive actionable insights and make data-driven business decisions.',
            process:
                'Enhanced report functionality by developing 50+ specialized DAX measures for dynamic aggregation and leveraging AI-powered visuals to provide predictive insights. Built interactive dashboards that transform complex datasets into clear, visual stories.',
            result:
                'Delivered a comprehensive Power BI reporting suite that enables stakeholders to quickly identify consumer behavioral patterns and make informed strategic decisions.',
        },
        featured: true,
        order: 2,
    },
];

await Project.insertMany(projects);
console.log(`✅ Seeded ${projects.length} projects.`);

/* ========== EDUCATION ========== */
const education = [
    {
        institution: 'Lovely Professional University',
        degree: 'Bachelor of Technology - Computer Science & Engineering',
        field: 'Computer Science & Engineering | CGPA: 7.97',
        startDate: new Date('2023-08-01'),
        endDate: null,
        description: 'Punjab, India',
        type: 'education',
        order: 1,
    },
    {
        institution: 'D.K Carmel Residential High School',
        degree: 'Intermediate',
        field: 'Percentage: 74',
        startDate: new Date('2020-04-01'),
        endDate: new Date('2021-03-31'),
        description: 'Ara, Bihar',
        type: 'education',
        order: 2,
    },
    {
        institution: 'D.K Carmel Residential High School',
        degree: 'Matriculation',
        field: 'Percentage: 93',
        startDate: new Date('2018-05-01'),
        endDate: new Date('2019-04-30'),
        description: 'Ara, Bihar',
        type: 'education',
        order: 3,
    },
    {
        institution: 'Advanced DSA Training',
        degree: 'Completed Advanced Data Structures & Algorithms (DSA)',
        field: 'Summer Training — May 2024 to July 2024',
        startDate: new Date('2024-05-01'),
        endDate: new Date('2024-07-31'),
        description:
            'Completed Advanced Data Structures & Algorithms during Summer Training, covering arrays, linked lists, stacks, queues, trees, graphs, and hashing. Implemented efficient algorithms including sorting, searching, recursion, greedy techniques, and dynamic programming. Solved 100+ DSA problems to improve problem-solving skills and time-space complexity analysis.',
        type: 'experience',
        order: 0,
    },
];

await Education.insertMany(education);
console.log(`✅ Seeded ${education.length} education entries.`);

/* ========== ACHIEVEMENTS ========== */
const achievements = [
    // — Achievements —
    {
        title: 'LeetCode — 250+ Problems Solved',
        issuer: 'LeetCode',
        date: new Date('2024-09-01'),
        description:
            'Solved over 250 problems with a Global ranking of 298,104 (Java and Data Structure and Algorithms).',
        icon: 'trophy',
        link: '',
        order: 1,
    },
    {
        title: 'HackerRank — 3-Star Rating',
        issuer: 'HackerRank',
        date: new Date('2024-11-01'),
        description:
            'Achieved a 3-star rating, with a Global ranking of 769,669 (SQL).',
        icon: 'award',
        link: '',
        order: 2,
    },
    {
        title: "Dean's List — Top 10%",
        issuer: 'Lovely Professional University',
        date: null,
        description:
            "One among Dean's top 10% students at University.",
        icon: 'medal',
        link: '',
        order: 3,
    },
    // — Certificates —
    {
        title: 'Cloud Computing by NPTEL',
        issuer: 'NPTEL',
        date: new Date('2025-11-01'),
        description: 'Cloud Computing certification from NPTEL.',
        icon: 'award',
        link: '',
        order: 4,
    },
    {
        title: 'Data Structures and Algorithms',
        issuer: 'Certification Provider',
        date: new Date('2025-01-01'),
        description: 'Data Structures and Algorithms certification.',
        icon: 'award',
        link: '',
        order: 5,
    },
    {
        title: 'Build Generative AI Apps and Solutions with No-Code Tools',
        issuer: 'Certification Provider',
        date: new Date('2024-09-01'),
        description:
            'Certification in building Generative AI applications and solutions using no-code tools.',
        icon: 'award',
        link: '',
        order: 6,
    },
];

await Achievement.insertMany(achievements);
console.log(`✅ Seeded ${achievements.length} achievements.`);

console.log('\n🎉 Database seeded successfully!');
process.exit(0);
