import { HomeContentType, Movie, MovieDetail, AdData } from '@/types/movie';

// Sample ad data
const mockAds: AdData[] = [
  {
    id: 1,
    title: 'Stream Premium Content Today',
    description: 'Subscribe to our monthly plan and get access to all premium content',
    imageUrl: 'https://images.pexels.com/photos/6407774/pexels-photo-6407774.jpeg',
    ctaUrl: '/subscription',
    duration: 15,
  },
  {
    id: 2,
    title: 'Become a Content Creator',
    description: 'Share your films with the world on our platform',
    imageUrl: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg',
    ctaUrl: '/apply-uploader',
    duration: 15,
  },
];

// Mock movie data
const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'The Great Adventure',
    thumbnailUrl: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg',
    heroImage: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg',
    rating: '4.8',
    duration: '2h 15m',
    releaseYear: '2023',
    genres: ['Action', 'Adventure'],
    isFree: false,
  },
  {
    id: 2,
    title: 'Lost in Tanzania',
    thumbnailUrl: 'https://images.pexels.com/photos/7613623/pexels-photo-7613623.jpeg',
    heroImage: 'https://images.pexels.com/photos/7613623/pexels-photo-7613623.jpeg',
    rating: '4.5',
    duration: '1h 48m',
    releaseYear: '2022',
    genres: ['Drama', 'Documentary'],
    isFree: true,
  },
  {
    id: 3,
    title: 'Savannah Dreams',
    thumbnailUrl: 'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg',
    heroImage: 'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg',
    rating: '4.7',
    duration: '2h 05m',
    releaseYear: '2023',
    genres: ['Documentary', 'Nature'],
    isFree: false,
  },
  {
    id: 4,
    title: 'City of Lights',
    thumbnailUrl: 'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg',
    heroImage: 'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg',
    rating: '4.3',
    duration: '1h 55m',
    releaseYear: '2022',
    genres: ['Drama', 'Romance'],
    isFree: true,
  },
  {
    id: 5,
    title: 'Mountain Escape',
    thumbnailUrl: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg',
    heroImage: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg',
    rating: '4.6',
    duration: '2h 10m',
    releaseYear: '2023',
    genres: ['Adventure', 'Thriller'],
    isFree: false,
  },
  {
    id: 6,
    title: 'Village Stories',
    thumbnailUrl: 'https://images.pexels.com/photos/5875794/pexels-photo-5875794.jpeg',
    heroImage: 'https://images.pexels.com/photos/5875794/pexels-photo-5875794.jpeg',
    rating: '4.4',
    duration: '1h 40m',
    releaseYear: '2022',
    genres: ['Drama', 'Cultural'],
    isFree: true,
  },
  {
    id: 7,
    title: 'European Sunset',
    thumbnailUrl: 'https://images.pexels.com/photos/753639/pexels-photo-753639.jpeg',
    heroImage: 'https://images.pexels.com/photos/753639/pexels-photo-753639.jpeg',
    rating: '4.2',
    duration: '1h 50m',
    releaseYear: '2021',
    genres: ['Romance', 'Drama'],
    isFree: false,
  },
  {
    id: 8,
    title: 'Market Day',
    thumbnailUrl: 'https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg',
    heroImage: 'https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg',
    rating: '4.5',
    duration: '1h 35m',
    releaseYear: '2022',
    genres: ['Documentary', 'Cultural'],
    isFree: true,
  },
];

export const getHomeContent = async (): Promise<HomeContentType> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    featuredMovie: mockMovies[0],
    trending: mockMovies.slice(0, 6),
    tanzanian: mockMovies.filter((_, index) => index % 3 === 0),
    african: mockMovies.filter((_, index) => index % 3 === 1),
    european: mockMovies.filter((_, index) => index % 3 === 2),
  };
};

export const getMovieDetails = async (id: number): Promise<MovieDetail> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const movie = mockMovies.find(m => m.id === id);
  
  if (!movie) {
    throw new Error('Movie not found');
  }
  
  return {
    ...movie,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies lacinia, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies lacinia, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl.',
    director: 'Jane Director',
    cast: ['Actor One', 'Actor Two', 'Actor Three'],
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', // Example video URL
    isInWatchlist: Math.random() > 0.5, // Random for demo
    hasAds: !movie.isFree,
    ads: mockAds,
    relatedMovies: mockMovies.filter(m => 
      m.id !== id && 
      m.genres.some(g => movie.genres.includes(g))
    ).slice(0, 4),
  };
};

export const searchMovies = async (
  query: string, 
  genre: string | null
): Promise<Movie[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 700));
  
  let results = mockMovies.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
  
  if (genre) {
    results = results.filter(movie => 
      movie.genres.some(g => g.toLowerCase() === genre.toLowerCase())
    );
  }
  
  return results;
};