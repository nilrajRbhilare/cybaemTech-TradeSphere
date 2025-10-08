import speaker from '@assets/generated_images/Bluetooth_speaker_product_photo_f06e4717.png';
import led from '@assets/generated_images/LED_lighting_products_photo_b8ecdcd3.png';
import machinery from '@assets/generated_images/Industrial_machinery_parts_photo_4bbcc516.png';
import camera from '@assets/generated_images/Security_camera_product_photo_7c5a8a0c.png';
import textile from '@assets/generated_images/Textile_fabric_rolls_photo_0801b26f.png';
import scooter from '@assets/generated_images/Electric_scooter_product_photo_bee04b4d.png';

export interface Product {
  id: string;
  name: string;
  images: string[];
  price: { min: number; max: number; currency: string };
  moq: number;
  rating: number;
  reviews: number;
  orders: number;
  category: string;
  supplier: {
    id: string;
    name: string;
    location: string;
    verified: boolean;
    gold?: boolean;
    premium?: boolean;
    responseRate: number;
    responseTime: string;
    products: number;
  };
  specifications: Array<{ label: string; value: string }>;
  features: string[];
  shipping: {
    leadTime: string;
    methods: string;
    port: string;
  };
  certifications: string[];
  description: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Bluetooth Speaker with HD Sound Quality',
    images: [speaker, speaker, speaker],
    price: { min: 15.50, max: 22.00, currency: '$' },
    moq: 100,
    rating: 4.8,
    reviews: 2847,
    orders: 2450,
    category: 'Electronics',
    supplier: {
      id: '1',
      name: 'Tech Electronics Manufacturing Co., Ltd',
      location: 'Shenzhen, Guangdong, China',
      verified: true,
      gold: true,
      responseRate: 98,
      responseTime: '< 2 hours',
      products: 1250,
    },
    specifications: [
      { label: 'Brand Name', value: 'TechSound Pro' },
      { label: 'Model Number', value: 'TS-BT500' },
      { label: 'Bluetooth Version', value: '5.0' },
      { label: 'Battery Capacity', value: '2000mAh' },
      { label: 'Playtime', value: '10-12 hours' },
      { label: 'Speaker Output', value: '20W' },
      { label: 'Waterproof Rating', value: 'IPX7' },
      { label: 'Material', value: 'ABS + Aluminum' },
    ],
    features: [
      '360° Surround Sound Technology',
      'Deep Bass Enhancement',
      'Built-in Microphone for Calls',
      'Multi-device Pairing',
      'USB-C Fast Charging',
      'LED Light Effects',
    ],
    shipping: {
      leadTime: '15-20 days',
      methods: 'Sea Freight, Air Freight, Express',
      port: 'Shenzhen Port',
    },
    certifications: ['CE', 'FCC', 'RoHS', 'ISO9001'],
    description: 'Premium quality Bluetooth speaker designed for superior audio performance. Features advanced DSP technology for crystal clear sound and deep bass. Perfect for outdoor activities, home entertainment, and professional use.',
  },
  {
    id: '2',
    name: 'LED Light Panel Commercial Grade',
    images: [led, led, led],
    price: { min: 8.99, max: 12.50, currency: '$' },
    moq: 200,
    rating: 4.6,
    reviews: 1523,
    orders: 1820,
    category: 'Electrical',
    supplier: {
      id: '2',
      name: 'Bright Future Lighting Ltd',
      location: 'Guangzhou, China',
      verified: true,
      gold: true,
      responseRate: 96,
      responseTime: '< 3 hours',
      products: 890,
    },
    specifications: [
      { label: 'Power', value: '36W' },
      { label: 'Voltage', value: '85-265V' },
      { label: 'Color Temperature', value: '3000-6500K' },
      { label: 'Lumens', value: '3600LM' },
      { label: 'Size', value: '600x600mm' },
      { label: 'Material', value: 'Aluminum Frame' },
    ],
    features: [
      'Energy Efficient LED Technology',
      'Adjustable Color Temperature',
      'Long Lifespan 50,000 hours',
      'Easy Installation',
      'Flicker-Free Operation',
    ],
    shipping: {
      leadTime: '10-15 days',
      methods: 'Sea Freight, Air Freight',
      port: 'Guangzhou Port',
    },
    certifications: ['CE', 'RoHS', 'Energy Star'],
    description: 'Commercial grade LED panel light perfect for offices, retail spaces, and warehouses. Energy-efficient design with excellent light distribution.',
  },
  {
    id: '3',
    name: 'Industrial Machinery Parts Set',
    images: [machinery, machinery, machinery],
    price: { min: 45.00, max: 68.00, currency: '$' },
    moq: 50,
    rating: 4.9,
    reviews: 567,
    orders: 890,
    category: 'Machinery',
    supplier: {
      id: '3',
      name: 'Precision Manufacturing Ltd',
      location: 'Shanghai, China',
      verified: true,
      responseRate: 99,
      responseTime: '< 1 hour',
      products: 450,
    },
    specifications: [
      { label: 'Material', value: 'Stainless Steel 304' },
      { label: 'Tolerance', value: '±0.01mm' },
      { label: 'Surface Treatment', value: 'Polished' },
      { label: 'Application', value: 'Industrial Equipment' },
    ],
    features: [
      'High Precision CNC Machining',
      'Corrosion Resistant Material',
      'Custom Sizes Available',
      'Quality Inspection Certified',
    ],
    shipping: {
      leadTime: '20-25 days',
      methods: 'Sea Freight, Express',
      port: 'Shanghai Port',
    },
    certifications: ['ISO9001', 'SGS'],
    description: 'Precision-engineered industrial machinery parts manufactured with high-grade materials for durability and reliability.',
  },
  {
    id: '4',
    name: 'Smart Security Camera System',
    images: [camera, camera, camera],
    price: { min: 28.00, max: 35.00, currency: '$' },
    moq: 100,
    rating: 4.7,
    reviews: 2134,
    orders: 3200,
    category: 'Electronics',
    supplier: {
      id: '4',
      name: 'SecureVision Technology Inc',
      location: 'Shenzhen, China',
      verified: true,
      gold: true,
      responseRate: 97,
      responseTime: '< 2 hours',
      products: 560,
    },
    specifications: [
      { label: 'Resolution', value: '1080P Full HD' },
      { label: 'Night Vision', value: 'Up to 30m' },
      { label: 'Storage', value: 'Cloud & Local SD' },
      { label: 'Connectivity', value: 'WiFi & Ethernet' },
      { label: 'Power', value: 'PoE or 12V DC' },
    ],
    features: [
      'AI Motion Detection',
      'Two-Way Audio',
      'Mobile App Control',
      'Weather Resistant IP66',
      'Remote Access 24/7',
    ],
    shipping: {
      leadTime: '12-18 days',
      methods: 'Air Freight, Express',
      port: 'Shenzhen Port',
    },
    certifications: ['CE', 'FCC', 'RoHS'],
    description: 'Advanced smart security camera with AI-powered motion detection and crystal-clear video quality for comprehensive surveillance.',
  },
  {
    id: '5',
    name: 'Premium Textile Fabric Rolls',
    images: [textile, textile, textile],
    price: { min: 12.50, max: 18.00, currency: '$' },
    moq: 500,
    rating: 4.5,
    reviews: 892,
    orders: 1560,
    category: 'Textiles & Apparel',
    supplier: {
      id: '5',
      name: 'Global Textiles International',
      location: 'Mumbai, India',
      verified: true,
      premium: true,
      responseRate: 95,
      responseTime: '< 4 hours',
      products: 780,
    },
    specifications: [
      { label: 'Material', value: '100% Cotton' },
      { label: 'Width', value: '150cm' },
      { label: 'Weight', value: '200 GSM' },
      { label: 'Pattern', value: 'Solid/Printed' },
    ],
    features: [
      'High Quality Cotton Fabric',
      'Colorfast & Durable',
      'Eco-Friendly Dyeing Process',
      'Custom Printing Available',
    ],
    shipping: {
      leadTime: '25-30 days',
      methods: 'Sea Freight',
      port: 'Mumbai Port',
    },
    certifications: ['OEKO-TEX', 'GOTS'],
    description: 'Premium quality textile fabric perfect for fashion, home décor, and industrial applications with excellent color retention.',
  },
  {
    id: '6',
    name: 'Electric Scooter High Performance',
    images: [scooter, scooter, scooter],
    price: { min: 320.00, max: 450.00, currency: '$' },
    moq: 10,
    rating: 4.8,
    reviews: 423,
    orders: 670,
    category: 'Automotive',
    supplier: {
      id: '6',
      name: 'EcoRide Manufacturing Ltd',
      location: 'Hangzhou, China',
      verified: true,
      gold: true,
      responseRate: 98,
      responseTime: '< 2 hours',
      products: 320,
    },
    specifications: [
      { label: 'Motor Power', value: '500W Brushless' },
      { label: 'Battery', value: '48V 15Ah Lithium' },
      { label: 'Max Speed', value: '45 km/h' },
      { label: 'Range', value: '60-80 km' },
      { label: 'Load Capacity', value: '120 kg' },
    ],
    features: [
      'High Performance Motor',
      'Long Range Battery',
      'Dual Disc Brakes',
      'LED Display Dashboard',
      'Foldable Design',
    ],
    shipping: {
      leadTime: '18-22 days',
      methods: 'Sea Freight, Air Freight',
      port: 'Ningbo Port',
    },
    certifications: ['CE', 'UL', 'DOT'],
    description: 'High-performance electric scooter with powerful motor and long-range battery, perfect for urban commuting and eco-friendly transportation.',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category.toLowerCase().includes(category.toLowerCase()));
};

export const suppliers = [
  {
    id: '1',
    name: 'Tech Electronics Manufacturing Co., Ltd',
    location: 'Shenzhen, Guangdong, China',
    verified: true,
    gold: true,
    products: 1250,
    responseRate: 98,
    responseTime: '< 2 hours',
    established: 2010,
    employees: '500-1000',
    description: 'Leading manufacturer of consumer electronics and audio equipment with over 13 years of experience. We specialize in Bluetooth speakers, headphones, and smart home devices.',
    mainProducts: ['Bluetooth Speakers', 'Wireless Headphones', 'Smart Home Devices', 'Audio Accessories'],
    certifications: ['ISO9001', 'CE', 'FCC', 'RoHS'],
    businessType: 'Manufacturer',
  },
  {
    id: '2',
    name: 'Bright Future Lighting Ltd',
    location: 'Guangzhou, China',
    verified: true,
    gold: true,
    products: 890,
    responseRate: 96,
    responseTime: '< 3 hours',
    established: 2012,
    employees: '200-500',
    description: 'Professional LED lighting manufacturer specializing in commercial and residential lighting solutions.',
    mainProducts: ['LED Panels', 'LED Strips', 'Smart Lights', 'Outdoor Lighting'],
    certifications: ['CE', 'RoHS', 'Energy Star'],
    businessType: 'Manufacturer',
  },
  {
    id: '3',
    name: 'Precision Manufacturing Ltd',
    location: 'Shanghai, China',
    verified: true,
    products: 450,
    responseRate: 99,
    responseTime: '< 1 hour',
    established: 2008,
    employees: '100-200',
    description: 'Precision CNC machining and industrial parts manufacturer with strict quality control.',
    mainProducts: ['CNC Parts', 'Industrial Components', 'Custom Machining', 'Metal Fabrication'],
    certifications: ['ISO9001', 'SGS', 'AS9100'],
    businessType: 'Manufacturer',
  },
  {
    id: '4',
    name: 'SecureVision Technology Inc',
    location: 'Shenzhen, China',
    verified: true,
    gold: true,
    products: 560,
    responseRate: 97,
    responseTime: '< 2 hours',
    established: 2015,
    employees: '300-500',
    description: 'Leading security camera and surveillance equipment manufacturer with advanced AI technology.',
    mainProducts: ['Security Cameras', 'NVR Systems', 'Access Control', 'Alarm Systems'],
    certifications: ['CE', 'FCC', 'RoHS', 'ISO9001'],
    businessType: 'Manufacturer',
  },
  {
    id: '5',
    name: 'Global Textiles International',
    location: 'Mumbai, India',
    verified: true,
    premium: true,
    products: 780,
    responseRate: 95,
    responseTime: '< 4 hours',
    established: 2005,
    employees: '1000+',
    description: 'Premier textile manufacturer offering eco-friendly fabrics and custom printing solutions.',
    mainProducts: ['Cotton Fabric', 'Printed Textiles', 'Home Textiles', 'Fashion Fabric'],
    certifications: ['OEKO-TEX', 'GOTS', 'ISO9001'],
    businessType: 'Manufacturer & Exporter',
  },
  {
    id: '6',
    name: 'EcoRide Manufacturing Ltd',
    location: 'Hangzhou, China',
    verified: true,
    gold: true,
    products: 320,
    responseRate: 98,
    responseTime: '< 2 hours',
    established: 2016,
    employees: '200-500',
    description: 'Eco-friendly electric vehicle manufacturer focusing on sustainable urban transportation solutions.',
    mainProducts: ['Electric Scooters', 'E-Bikes', 'Electric Motorcycles', 'Spare Parts'],
    certifications: ['CE', 'UL', 'DOT', 'ISO9001'],
    businessType: 'Manufacturer',
  },
];

export const getSupplierById = (id: string) => {
  return suppliers.find(s => s.id === id);
};
