import dsquare from '../assets/dsquare.png';
import elibrary from '../assets/e-library.png';
import greentech from '../assets/greentech.png';
import bodyfitness from '../assets/bodyfitness.png';

export const siteData = {
  name: 'Roshan Porwal',
  role: 'Full Stack Developer (MERN)',
  intro: 'I build fast, scalable web apps with React, Node.js, Express and MongoDB, from responsive UIs to secure REST APIs.',
  bio: "I'm Roshan Porwal, a MERN stack developer with 2 years of experience, currently working as a Software Developer at Sun Innovation Web Tech. I build responsive web apps with React, Node.js, Express and MongoDB, including admin dashboards, authentication systems and payment integrations. Previously, I worked at Ypsilon IT Solutions as a MERN Stack Developer.",
  experience: '2 years',
  stats: [
    { value: '2+', label: ' Years of Experience' },
    { value: '5+', label: 'Projects built' },
    { value: '10+', label: 'Technologies used' },
  ],
  email: 'roshanporwal62@gmail.com',
  github: 'https://github.com/roshanporwal123',
  linkedin: 'https://www.linkedin.com/in/roshanporwal12',
  
  resume: '/resume.pdf',
  photo: '/profile.jpg',
  roles: ['Full Stack Developer', 'MERN Stack Developer', 'React Developer'],
  skills: [
    {
      name: 'Frontend',
      icon: 'frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    },
    {
      name: 'Backend',
      icon: 'backend',
      items: ['Node.js', 'Express', 'REST APIs'],
    },
    { name: 'Database', icon: 'database', items: ['MongoDB'] },
    { name: 'Tools', icon: 'tools', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
  ],
  projects: [
    {
      title: 'D-square',
      description: 'A professional website for a construction company, showcasing services, completed projects and contact details with a clean, responsive design.',
      tech: ['React', 'Node.js', 'MongoDB'],
      icon: 'construction',
      image: dsquare,
      liveUrl: 'https://dsquare-construction.vercel.app/',
    },
    {
      title: 'E-Library',
      description: 'A library management platform with a student portal and an admin panel.',
      tech: ['React', 'Express', 'MongoDB'],
      icon: 'library',
      image: elibrary,
      liveUrl: 'https://e-library-pied-alpha.vercel.app/',
    },
    {
      title: 'GreenTech Website',
      description: 'A clean, modern website for a green technology company with a clear digital presence.',
      tech: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
      icon: 'web',
      image: greentech,
      liveUrl: 'https://green-tech-website-svda.vercel.app/',
    },
    {
      title: 'BodyFitness',
      description: 'A responsive gym website with animations, a background video and a slider.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: 'dumbbell',
      image: bodyfitness,
      liveUrl: 'https://body-website-two.vercel.app/',
    },
  ],
}
