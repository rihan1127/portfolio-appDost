import {IoBookOutline, IoChatbubbleOutline } from 'react-icons/io5';
import { BsIncognito } from 'react-icons/bs'; // Using BsIncognito for DeepFake
import { FaRobot } from 'react-icons/fa';  

export const innovationProjects = [
  {
    icon: BsIncognito,
    title: 'DeepFake Detection',
    subtitle: 'AI/ML, Summer Internship Project',
    description: 'Advanced deep learning model for detecting manipulated media using computer vision and neural networks. Summer internship research project.',
    tech: ['AI/ML', 'Jupyter'],
    gradient: 'from-fuchsia-400 to-indigo-500',
  },
  {
    icon: FaRobot,
    title: 'NeoBot',
    subtitle: 'Intelligent Python Automation Bot',
    description: 'Smart automation bot built with Python for task scheduling, data processing, and intelligent workflow automation.',
    tech: ['Python', 'Automation'],
    gradient: 'from-green-400 to-teal-500',
  },
  {
    icon: IoBookOutline,
    title: 'EduTools',
    subtitle: 'Educational Web Platform',
    description: 'Collection of educational tools and utilities for students and teachers. Interactive learning resources and study aids.',
    tech: ['HTML/CSS', 'Education'],
    gradient: 'from-pink-400 to-red-500',
  },
  {
    icon: IoChatbubbleOutline,
    title: 'DialogFlow Chatbot',
    subtitle: 'Conversational AI Assistant',
    description: 'Intelligent chatbot using Google\'s DialogFlow CX for natural language processing and automated customer support.',
    tech: ['DialogFlow', 'NLP'],
    gradient: 'from-purple-400 to-cyan-500',
  },
];