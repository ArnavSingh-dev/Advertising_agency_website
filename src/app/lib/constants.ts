import { Service, PortfolioItem, TeamMember, NavItem, Client } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Billboard Advertising',
    description: 'Strategic placement of large-scale advertisements in high-traffic areas for maximum brand visibility and impact.',
    icon: 'billboard',
    features: [
      'Prime locations in high-traffic areas',
      '24/7 brand exposure',
      'Digital and static options available',
      'Customizable sizes and formats',
      'Professional installation and maintenance',
      'Comprehensive coverage reports'
    ]
  },
  {
    id: 2,
    title: 'Transit Advertising',
    description: 'Mobile advertising on buses, trains, and other public transportation vehicles reaching diverse audiences.',
    icon: 'bus',
    features: [
      'Mobile advertising across multiple routes',
      'High frequency exposure',
      'Diverse audience reach',
      'Interior and exterior options',
      'Cost-effective solutions',
      'Real-time tracking available'
    ]
  },
  {
    id: 3,
    title: 'Digital Signage',
    description: 'Dynamic digital displays with rotating content for engaging and interactive advertising experiences.',
    icon: 'digital',
    features: [
      'Dynamic content rotation',
      'Real-time content updates',
      'High-resolution displays',
      'Interactive capabilities',
      'Scheduled content playback',
      'Remote management system'
    ]
  },
  {
    id: 4,
    title: 'Wall Branding',
    description: 'Large-format wall paintings and murals that transform urban spaces into captivating brand canvases.',
    icon: 'wall',
    features: [
      'Large-format brand visibility',
      'Custom artwork and designs',
      'Durable weather-resistant materials',
      'Urban and rural locations',
      'Long-term brand presence',
      'Artistic and creative solutions'
    ]
  },
  {
    id: 5,
    title: 'Airport Advertising',
    description: 'Premium advertising spaces in airports targeting high-value travelers and business audiences.',
    icon: 'airport',
    features: [
      'Premium airport locations',
      'High-value audience targeting',
      'International traveler reach',
      'Multiple format options',
      '24/7 operational visibility',
      'Luxury brand positioning'
    ]
  },
  {
    id: 6,
    title: 'Mall Advertising',
    description: 'Strategic advertising placements inside shopping malls targeting engaged shoppers and visitors.',
    icon: 'mall',
    features: [
      'High footfall locations',
      'Targeted shopper audience',
      'Multiple placement options',
      'Interactive displays available',
      'Seasonal campaign support',
      'Demographic targeting'
    ]
  }
]

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: 'City Center Digital Billboard',
    category: 'Digital Billboards',
    image: '/images/portfolio/project1.jpg',
    description: 'Large format digital billboard in the heart of the city with dynamic content rotation and high-resolution display.',
    client: 'Major Retail Brand',
    location: 'Mumbai Downtown'
  },
  {
    id: 2,
    title: 'Metro Transit Campaign',
    category: 'Transit Advertising',
    image: '/images/portfolio/project2.jpg',
    description: 'Comprehensive metro train branding campaign reaching millions of daily commuters across the city.',
    client: 'Transport Corporation',
    location: 'Delhi Metro'
  },
  {
    id: 3,
    title: 'Shopping Mall Digital Network',
    category: 'Digital Signage',
    image: '/images/portfolio/project3.jpg',
    description: 'Network of digital screens throughout premium shopping malls targeting high-value shoppers.',
    client: 'Luxury Retail Chain',
    location: 'Multiple Cities'
  },
  {
    id: 4,
    title: 'Urban Wall Mural',
    category: 'Wall Branding',
    image: '/images/portfolio/project4.jpg',
    description: 'Large-scale artistic wall mural transforming urban landscape into brand storytelling canvas.',
    client: 'Beverage Company',
    location: 'Bangalore City'
  },
  {
    id: 5,
    title: 'Airport Terminal Branding',
    category: 'Airport Advertising',
    image: '/images/portfolio/project5.jpg',
    description: 'Complete terminal branding at international airport targeting business and luxury travelers.',
    client: 'Aviation Group',
    location: 'International Airport'
  },
  {
    id: 6,
    title: 'Bus Shelter Network',
    category: 'Transit Advertising',
    image: '/images/portfolio/project6.jpg',
    description: 'City-wide bus shelter advertising network with illuminated displays and strategic placements.',
    client: 'FMCG Brand',
    location: 'Hyderabad City'
  }
]

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: 'Ranjeet Sharma',
    position: 'Founder & CEO',
    bio: 'With over 15 years of experience in outdoor advertising, Ranjeet has built the company from ground up with a vision to transform urban advertising.',
    image: '/images/team/ceo.jpg'
  },
  {
    id: 2,
    name: 'Priya Patel',
    position: 'Creative Director',
    bio: 'Priya brings innovative design thinking and creative strategy to every campaign, ensuring maximum visual impact and brand recall.',
    image: '/images/team/creative-director.jpg'
  },
  {
    id: 3,
    name: 'Amit Kumar',
    position: 'Operations Manager',
    bio: 'Amit oversees all operational aspects ensuring seamless execution and maintenance of advertising campaigns across multiple cities.',
    image: '/images/team/operations.jpg'
  },
  {
    id: 4,
    name: 'Neha Singh',
    position: 'Client Relations',
    bio: 'Neha manages client relationships and ensures exceptional service delivery, building long-term partnerships with brands.',
    image: '/images/team/client-relations.jpg'
  }
]

export const CLIENTS: Client[] = [
  {
    id: 1,
    name: 'Tata Group',
    logo: '/images/clients/tata.png',
    website: 'https://www.tata.com'
  },
  {
    id: 2,
    name: 'Reliance',
    logo: '/images/clients/reliance.png',
    website: 'https://www.ril.com'
  },
  {
    id: 3,
    name: 'Aditya Birla',
    logo: '/images/clients/birla.png',
    website: 'https://www.adityabirla.com'
  },
  {
    id: 4,
    name: 'Mahindra',
    logo: '/images/clients/mahindra.png',
    website: 'https://www.mahindra.com'
  },
  {
    id: 5,
    name: 'Infosys',
    logo: '/images/clients/infosys.png',
    website: 'https://www.infosys.com'
  },
  {
    id: 6,
    name: 'Wipro',
    logo: '/images/clients/wipro.png',
    website: 'https://www.wipro.com'
  },
  {
    id: 7,
    name: 'HDFC Bank',
    logo: '/images/clients/hdfc.png',
    website: 'https://www.hdfcbank.com'
  },
  {
    id: 8,
    name: 'ICICI Bank',
    logo: '/images/clients/icici.png',
    website: 'https://www.icicibank.com'
  },
  {
    id: 9,
    name: 'Amazon',
    logo: '/images/clients/amazon.png',
    website: 'https://www.amazon.in'
  },
  {
    id: 10,
    name: 'Flipkart',
    logo: '/images/clients/flipkart.png',
    website: 'https://www.flipkart.com'
  }
]