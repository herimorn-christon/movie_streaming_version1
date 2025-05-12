import { Movie } from '@/types/movie';

// Mock user library data
const mockWatchlist: Movie[] = [
  {
    id: 1,
    title: 'The Great Adventure',
    thumbnailUrl: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg',
    rating: '4.8',
    duration: '2h 15m',
    releaseYear: '2023',
    genres: ['Action', 'Adventure'],
    isFree: false,
  },
  {
    id: 3,
    title: 'Savannah Dreams',
    thumbnailUrl: 'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg',
    rating: '4.7',
    duration: '2h 05m',
    releaseYear: '2023',
    genres: ['Documentary', 'Nature'],
    isFree: false,
  },
];

const mockHistory: Movie[] = [
  {
    id: 2,
    title: 'Lost in Tanzania',
    thumbnailUrl: 'https://images.pexels.com/photos/7613623/pexels-photo-7613623.jpeg',
    rating: '4.5',
    duration: '1h 48m',
    releaseYear: '2022',
    genres: ['Drama', 'Documentary'],
    isFree: true,
  },
  {
    id: 4,
    title: 'City of Lights',
    thumbnailUrl: 'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg',
    rating: '4.3',
    duration: '1h 55m',
    releaseYear: '2022',
    genres: ['Drama', 'Romance'],
    isFree: true,
  },
  {
    id: 6,
    title: 'Village Stories',
    thumbnailUrl: 'https://images.pexels.com/photos/5875794/pexels-photo-5875794.jpeg',
    rating: '4.4',
    duration: '1h 40m',
    releaseYear: '2022',
    genres: ['Drama', 'Cultural'],
    isFree: true,
  },
];

const mockUploads: Movie[] = [
  {
    id: 8,
    title: 'Market Day',
    thumbnailUrl: 'https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg',
    rating: '4.5',
    duration: '1h 35m',
    releaseYear: '2022',
    genres: ['Documentary', 'Cultural'],
    isFree: true,
  },
];

export const getUserLibrary = async (type: 'watchlist' | 'history'): Promise<Movie[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return type === 'watchlist' ? mockWatchlist : mockHistory;
};

export const getUserUploads = async (): Promise<Movie[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return mockUploads;
};

export const addToWatchlist = async (movieId: number): Promise<boolean> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real app, this would add the movie to the user's watchlist
  return true;
};

export const removeFromWatchlist = async (movieId: number): Promise<boolean> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real app, this would remove the movie from the user's watchlist
  return true;
};