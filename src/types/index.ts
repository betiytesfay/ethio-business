export interface Category {
  id: number;
  name: string;
  iconName: string;
  count?: number;
}

export interface MachineryItem {
  name: string;
  spec: string;
  estimatedCostETB?: string;
}

export interface Business {
  id: number;
  name: string;
  amharicName: string;
  englishName?: string;
  description: string;
  category: string;
  categoryId: number;
  city: string;
  phone: string;
  website?: string;
  videoUrl: string;
  videoProvider: 'youtube' | 'vimeo';
  videoId: string;
  thumbnailUrl: string;
  estimatedCapitalETB: string;
  minCapital: number;
  maxCapital: number;
  machinery: MachineryItem[];
  rawMaterials: string[];
  targetMarket: string;
  stepsToStart: string[];
  isFeatured?: boolean;
}

export interface GuideSection {
  title: string;
  content: string;
  tableData?: {
    headers: string[];
    rows: string[][];
  };
  tips?: string[];
}

export interface Guide {
  id: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  readTime: string;
  icon: string;
  route: string;
  sections: GuideSection[];
}

export interface Institution {
  id: number;
  name: string;
  amharicName: string;
  type: 'microfinance' | 'bank' | 'government';
  city: string;
  address: string;
  phone: string;
  website?: string;
  financingFocus: string;
  equityRequirement: string;
  maxLoanAmount?: string;
  description: string;
}

export interface LawResource {
  id: number;
  title: string;
  category: 'licensing' | 'tax' | 'lease' | 'labor';
  summary: string;
  keyPoints: string[];
  referenceNumber?: string;
}

export interface LeaseFinancingSection {
  id: string;
  title: string;
  icon: string;
  intro?: string;
  points?: string[];
  subsections?: {
    subtitle: string;
    text: string;
  }[];
  externalUrl?: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  summary: string;
}

