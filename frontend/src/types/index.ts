export type ArtistType = 'cwhw' | 'chico';

export interface NewsItem {
  id: string;
  artist: ArtistType;
  date: string;
  category: string;
  title: string;
  content?: string;
}

export interface VideoItem {
  id: string;
  artist: ArtistType;
  videoId: string;
  title: string;
  thumbnail?: string;
}

export interface LiveVenue {
  place: string;
  area: string;
  date: string;
  youbi: string;
}

export interface LiveTour {
  id: string;
  tourName: string;
  artist: ArtistType;
  venues: LiveVenue[];
}

export interface BannerItem {
  id: string;
  title: string;
  image: string;
  url: string;
}

export interface DiscographyItem {
  id: string;
  artist: ArtistType;
  title: string;
  releaseDate: string;
  type: 'Single' | 'Album' | 'Digital Single';
  jacketImage: string;
  tracklist?: string[];
}
