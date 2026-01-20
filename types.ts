
export interface LinkItem {
  id: string;
  title: string;
  url: string;
  category: string;
  description?: string;
}

export interface Microsite {
  id: string;
  name: string;
  url: string;
  platform: 'linktree' | 'bento' | 'campsite' | 'other';
  links: LinkItem[];
  lastScraped: string;
  tags: string[];
}

export interface ScrapedResult {
  links: {
    title: string;
    url: string;
    category: string;
    description: string;
  }[];
  platform: string;
  suggestedName: string;
}
