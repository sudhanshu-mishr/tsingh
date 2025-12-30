
export enum ProjectCategory {
  RESEARCH = 'Research',
  ANALYSIS = 'Analysis',
  DATA = 'Data',
  COMMENTARY = 'Commentary'
}

export interface PortfolioItem {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tags: string[];
  fullContent?: string;
}

export interface Skill {
  name: string;
  description: string;
  icon: string;
}

export interface Aspiration {
  title: string;
  period: 'Short-term' | 'Medium-term' | 'Long-term';
  goals: string[];
}
