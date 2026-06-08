import agricultureImage from '../assets/agriculture.jpg';
import educationImage from '../assets/education.jpg';
import pharmaImage from '../assets/pharma.jpg';
import milkDairyImage from '../assets/milk-dairy.jpg';
import chemicalEthanolImage from '../assets/chemical-ethanol.jpg';
import distillerySpiritsImage from '../assets/distillery-spirits.jpg';
import bankingFinanceImage from '../assets/banking-finance.jpg';
import itImage from '../assets/it.jpg';

export const sectors = [
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Empowering farmers with modern techniques and ensuring fair returns.',
    image: agricultureImage,
    details: 'Our foundation lies in agriculture, supporting thousands of farmers with guidance and sustainable practices.'
  },
  {
    id: 'education',
    title: 'Education',
    description: 'Sanjivani Group of Institutes provides world-class education from engineering to science.',
    image: educationImage,
    details: 'From engineering to pharmaceutical research, our educational institutes are among the most preferred in the country.'
  },
  {
    id: 'pharma',
    title: 'Pharma',
    description: 'Developing high-quality active pharmaceutical ingredients for global healthcare.',
    image: pharmaImage,
    details: 'Our pharma division focuses on producing essential ingredients for life-saving medicines with global standards.'
  },
  {
    id: 'milk-dairy',
    title: 'Milk & Dairy Products',
    description: 'Fresh and pure dairy products delivered to millions of homes.',
    image: milkDairyImage,
    details: 'We maintain the highest standards of hygiene and nutrition in our dairy operations, supporting rural milk producers.'
  },
  {
    id: 'chemical-ethanol',
    title: 'Chemical & Ethanol',
    description: 'Major producer of industrial chemicals and fuel-grade ethanol.',
    image: chemicalEthanolImage,
    details: 'Contributing significantly to India\'s renewable energy goals through large-scale ethanol production and industrial chemicals.'
  },
  {
    id: 'distillery-spirits',
    title: 'Distillery & Spirits',
    description: 'Highly reputed and well-managed production of quality spirits.',
    image: distillerySpiritsImage,
    details: 'Our state-of-the-art distillery division maintains premium quality standards for various industrial and beverage applications.'
  },
  {
    id: 'banking-finance',
    title: 'Banking & Finance',
    description: 'Providing robust financial services to support rural and urban growth.',
    image: bankingFinanceImage,
    details: 'Offering a range of banking and financial solutions aimed at empowering local businesses and individuals.'
  },
  {
    id: 'it',
    title: 'Information Technology',
    description: 'Driving digital transformation with cutting-edge IT solutions.',
    image: itImage,
    details: 'Our IT division focuses on software development, digital platforms, and tech-driven efficiency across the group.'
  }
];

export const news = [
  {
    id: 1,
    title: 'Sanjivani Group wins Excellence in CSR Award',
    date: 'March 10, 2026',
    excerpt: 'Recognized for our continuous efforts in rural development and community welfare.',
    category: 'CSR'
  },
  {
    id: 2,
    title: 'New Ethanol Production Facility Inaugurated',
    date: 'February 25, 2026',
    excerpt: 'Expanding our capacity to support Indias renewable energy goals.',
    category: 'Business'
  },
  {
    id: 3,
    title: 'Digital Initiatives for Farmers Launched',
    date: 'January 15, 2026',
    excerpt: 'Providing real-time data and support to our partner farmers through mobile apps.',
    category: 'Innovation'
  }
];

export const products = [
  {
    id: 'agri-seeds',
    name: 'High-Yield Seeds',
    sectorId: 'agriculture',
    category: 'Agriculture',
    image: agricultureImage,
    description: 'Improved seed varieties that support higher yield, resilience, and quality.'
  },
  {
    id: 'agri-irrigation',
    name: 'Smart Irrigation Support',
    sectorId: 'agriculture',
    category: 'Agriculture',
    image: agricultureImage,
    description: 'Guidance and systems for water efficiency, better soil health, and stable output.'
  },
  {
    id: 'agri-procurement',
    name: 'Farm Procurement Network',
    sectorId: 'agriculture',
    category: 'Agriculture',
    image: agricultureImage,
    description: 'Transparent procurement that helps farmers receive timely and fair returns.'
  },
  {
    id: 'edu-engineering',
    name: 'Engineering Programs',
    sectorId: 'education',
    category: 'Education',
    image: educationImage,
    description: 'Industry-aligned curriculum with labs, projects, internships, and placements.'
  },
  {
    id: 'edu-pharma-research',
    name: 'Pharma Research Labs',
    sectorId: 'education',
    category: 'Education',
    image: educationImage,
    description: 'Research-led learning in pharmaceuticals and applied sciences.'
  },
  {
    id: 'edu-skill',
    name: 'Skill Development',
    sectorId: 'education',
    category: 'Education',
    image: educationImage,
    description: 'Practical training programs designed for employability and entrepreneurship.'
  },
  {
    id: 'pharma-api',
    name: 'Active Pharmaceutical Ingredients',
    sectorId: 'pharma',
    category: 'Pharma',
    image: pharmaImage,
    description: 'High-quality APIs produced with strong compliance and global standards.'
  },
  {
    id: 'pharma-intermediates',
    name: 'Pharma Intermediates',
    sectorId: 'pharma',
    category: 'Pharma',
    image: pharmaImage,
    description: 'Reliable intermediates for essential medicines with consistent quality.'
  },
  {
    id: 'pharma-quality',
    name: 'Quality & Compliance',
    sectorId: 'pharma',
    category: 'Pharma',
    image: pharmaImage,
    description: 'Robust QA and traceability across manufacturing and supply.'
  },
  {
    id: 'dairy-milk',
    name: 'Fresh Milk',
    sectorId: 'milk-dairy',
    category: 'Dairy',
    image: milkDairyImage,
    description: 'Pure and fresh milk sourced responsibly with strong hygiene controls.'
  },
  {
    id: 'dairy-ghee',
    name: 'Ghee & Butter',
    sectorId: 'milk-dairy',
    category: 'Dairy',
    image: milkDairyImage,
    description: 'High-quality dairy products built for taste, purity, and nutrition.'
  },
  {
    id: 'dairy-value',
    name: 'Value-Added Dairy',
    sectorId: 'milk-dairy',
    category: 'Dairy',
    image: milkDairyImage,
    description: 'Dairy products that meet modern consumer needs with consistent quality.'
  },
  {
    id: 'chem-ethanol',
    name: 'Fuel-Grade Ethanol',
    sectorId: 'chemical-ethanol',
    category: 'Energy',
    image: chemicalEthanolImage,
    description: 'Supporting renewable blending goals through scalable ethanol production.'
  },
  {
    id: 'chem-solvents',
    name: 'Industrial Solvents',
    sectorId: 'chemical-ethanol',
    category: 'Chemicals',
    image: chemicalEthanolImage,
    description: 'Process-grade solvents for industrial applications with stable supply.'
  },
  {
    id: 'chem-specialty',
    name: 'Specialty Chemicals',
    sectorId: 'chemical-ethanol',
    category: 'Chemicals',
    image: chemicalEthanolImage,
    description: 'Chemicals engineered for performance, reliability, and compliance.'
  },
  {
    id: 'dist-spirit',
    name: 'Quality Spirits',
    sectorId: 'distillery-spirits',
    category: 'Distillery',
    image: distillerySpiritsImage,
    description: 'Well-managed distillery operations with premium quality processes.'
  },
  {
    id: 'dist-industrial',
    name: 'Industrial Alcohol',
    sectorId: 'distillery-spirits',
    category: 'Distillery',
    image: distillerySpiritsImage,
    description: 'Reliable supply for industrial use cases with strict standards.'
  },
  {
    id: 'dist-quality',
    name: 'State-of-the-Art Production',
    sectorId: 'distillery-spirits',
    category: 'Distillery',
    image: distillerySpiritsImage,
    description: 'Modern facilities designed for quality, safety, and efficiency.'
  },
  {
    id: 'fin-banking',
    name: 'Rural Banking Services',
    sectorId: 'banking-finance',
    category: 'Finance',
    image: bankingFinanceImage,
    description: 'Accessible banking services supporting rural and urban growth.'
  },
  {
    id: 'fin-credit',
    name: 'Credit & Lending',
    sectorId: 'banking-finance',
    category: 'Finance',
    image: bankingFinanceImage,
    description: 'Credit solutions designed to empower farmers and local businesses.'
  },
  {
    id: 'fin-advisory',
    name: 'Financial Advisory',
    sectorId: 'banking-finance',
    category: 'Finance',
    image: bankingFinanceImage,
    description: 'Practical guidance and products aligned to long-term stability.'
  },
  {
    id: 'it-platforms',
    name: 'Digital Platforms',
    sectorId: 'it',
    category: 'IT',
    image: itImage,
    description: 'Platforms that improve productivity, service delivery, and transparency.'
  },
  {
    id: 'it-software',
    name: 'Software Development',
    sectorId: 'it',
    category: 'IT',
    image: itImage,
    description: 'Modern software solutions built for speed, scale, and reliability.'
  },
  {
    id: 'it-automation',
    name: 'Automation & Analytics',
    sectorId: 'it',
    category: 'IT',
    image: itImage,
    description: 'Automation that streamlines operations and delivers actionable insights.'
  }
];

export const digitalInitiatives = [
  {
    title: 'E-Farmer Portal',
    description: 'A comprehensive digital platform for farmers to access real-time market rates and agricultural advice.',
    icon: 'Smartphone'
  },
  {
    title: 'Smart Logistics',
    description: 'Digital tracking and optimization of our supply chain to ensure efficiency and transparency.',
    icon: 'Truck'
  },
  {
    title: 'Sanjivani Learning App',
    description: 'An educational app for students of Sanjivani Group of Institutes to access learning resources anywhere.',
    icon: 'BookOpen'
  }
];
