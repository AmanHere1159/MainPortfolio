import bhavstream from '../assets/images/bhavstream.png';
import blog from '../assets/images/blog.png';
import crud from '../assets/images/crud.png';

export const personal = {
  name: 'Aman Rawat',
  role: 'Full Stack Developer',
  tagline: 'Passionate MERN Stack Developer focused on building scalable and user-friendly web applications.',
  bio: 'Experienced with React.js, Node.js, Express.js, MongoDB, and modern frontend tools like Tailwind CSS. Built full-stack projects featuring authentication, role-based access, payment integration, and real-time workflows. Currently exploring Kafka, Docker, and backend system design to craft faster and more reliable applications.',
  available: true,
  email: 'amnrwt4@gmail.com',
  phone: '7247887624',
  github: 'https://github.com/AmanHere1159',
  linkedin: 'https://www.linkedin.com/in/aman-rawat-414436377/',
};

export const projects = [
  {
    id: 1,
    name: 'BhavStream',
    description: 'A real-time stock market data streaming platform built with Apache Kafka for high-throughput event streaming, live price updates, and market analytics dashboard.',
    image: bhavstream,
    tags: ['Node.js', 'Apache Kafka', 'React.js', 'MongoDB', 'WebSocket'],
    link: 'https://github.com/AmanHere1159/Bhav-Stream',
    accent: '#FF2D20',
  },
  {
    id: 2,
    name: 'Blog Platform',
    description: 'A full-stack blogging platform with rich text editing, JWT authentication, role-based access control, comment system, and an admin dashboard.',
    image: blog,
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    link: 'https://github.com/AmanHere1159/Blog-Platform',
    accent: '#FF8FCB',
  },
  {
    id: 3,
    name: 'CRUD with MySQL',
    description: 'A RESTful API application demonstrating full CRUD operations with MySQL, featuring a clean admin panel with data tables, filtering, pagination and form validation.',
    image: crud,
    tags: ['Node.js', 'Express.js', 'MySQL', 'REST API', 'JavaScript'],
    link: 'https://github.com/AmanHere1159/Curd_operation_With-MYsql',
    accent: '#FFCB41',
  },
];

export const skills = {
  'Frontend': ['React.js', 'Framer Motion', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  'Backend': ['Node.js', 'Express.js', 'REST APIs', 'Apache Kafka'],
  'Database': ['MongoDB', 'Mongoose', 'MySQL'],
  'Auth & Security': ['JWT', 'bcrypt.js', 'Cookie-based Sessions'],
  'Tools': ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker'],
  'Other': ['Responsive Design', 'Debugging', 'Performance Optimization'],
};

export const services = [
  {
    icon: '⚡',
    title: 'Full Stack Development',
    desc: 'End-to-end MERN stack apps — from database schema to polished UI.',
  },
  {
    icon: '🔐',
    title: 'Auth & Security',
    desc: 'JWT, bcrypt, role-based access and cookie sessions done right.',
  },
  {
    icon: '📡',
    title: 'Real-Time Systems',
    desc: 'Kafka-powered streaming, WebSockets, and event-driven architectures.',
  },
  {
    icon: '🎨',
    title: 'UI Engineering',
    desc: 'Pixel-perfect, responsive, animated UIs with React & Tailwind.',
  },
];
