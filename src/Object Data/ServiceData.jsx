import {
  IoPhonePortraitOutline, IoGlobeOutline, IoColorPaletteOutline,
  IoBriefcaseOutline, IoCloudOutline, IoLockClosedOutline
} from 'react-icons/io5';

// 1. Define the services data with features and specific colors
export const services = [
  {
    icon: IoPhonePortraitOutline,
    title: 'Android App Development',
    description: 'Custom Android applications built with the latest technologies to bring your ideas to life.',
    features: ['Native & Hybrid Apps', 'Play Store Deployment', 'Maintenance & Support'],
    color: 'text-blue-500',
    borderColor: 'border-blue-200'
  },
  {
    icon: IoGlobeOutline,
    title: 'Web Development',
    description: 'Responsive and scalable web applications tailored to your business needs.',
    features: ['Responsive Design', 'E-commerce Solutions', 'Progressive Web Apps'],
    color: 'text-sky-500',
    borderColor: 'border-sky-200'
  },
  {
    icon: IoColorPaletteOutline,
    title: 'UI/UX Development',
    description: 'Beautiful, intuitive user interfaces that enhance user experience and engagement.',
    features: ['User Research', 'Wireframing', 'Brand Identity'],
    color: 'text-yellow-500',
    borderColor: 'border-yellow-200'
  },
  {
    icon: IoBriefcaseOutline,
    title: 'CRM Software',
    description: 'Comprehensive CRM solutions to manage customer relationships and boost productivity.',
    features: ['Custom Development', 'Integration Services', 'Training & Support'],
    color: 'text-amber-700',
    borderColor: 'border-amber-200'
  },
  {
    icon: IoCloudOutline,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services for modern businesses.',
    features: ['AWS, Azure, GCP', 'Migration Services', 'Performance Tuning'],
    color: 'text-gray-500',
    borderColor: 'border-gray-200'
  },
  {
    icon: IoLockClosedOutline,
    title: 'Cybersecurity',
    description: 'Protect your business with robust security solutions and best practices.',
    features: ['Security Audits', 'Penetration Testing', 'Compliance'],
    color: 'text-orange-500',
    borderColor: 'border-orange-200'
  },
];