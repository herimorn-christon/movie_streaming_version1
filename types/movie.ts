export type Movie = {
  id: number;
  title: string;
  thumbnailUrl: string;
  heroImage?: string;
  rating: string;
  duration: string;
  releaseYear: string;
  genres: string[];
  isFree: boolean;
};

export type AdData = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  ctaUrl?: string;
  duration: number;
};

export type MovieDetail = Movie & {
  description: string;
  director?: string;
  cast?: string[];
  videoUrl: string;
  isInWatchlist: boolean;
  hasAds: boolean;
  ads?: AdData[];
  relatedMovies?: Movie[];
};

export type HomeContentType = {
  featuredMovie: Movie;
  trending: Movie[];
  tanzanian: Movie[];
  african: Movie[];
  european: Movie[];
};