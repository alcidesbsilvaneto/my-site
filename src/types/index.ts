export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  url?: string;
  repo?: string;
  status: 'live' | 'wip' | 'archived';
  category: 'work' | 'personal' | 'open-source';
  company?: string;
  year: number;
}

export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  status: 'watched' | 'watching' | 'want';
  poster?: string;
}

export interface Series {
  id: string;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  status: 'completed' | 'watching' | 'want' | 'dropped';
  seasons?: number;
  poster?: string;
}

export interface Game {
  id: string;
  title: string;
  platform: string[];
  genre: string[];
  rating: number;
  status: 'completed' | 'playing' | 'want' | 'dropped';
  year?: number;
  cover?: string;
}
