export type AnimeStatus = 'watching' | 'queue' | 'finished';

export interface Anime {
  id: number;
  title: string;
  genre: string;
  episodes: number;
  year: number;
  studio: string;
  img: string;
  synopsis: string;
  communityScore: number;
  status?: AnimeStatus;
  score?: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  avatarLetter: string;
  animeId: number;
  animeTitle: string;
  animeImg: string;
  rating: number;
  text: string;
  spoilerEp: number | null;
  shareWithFriends: boolean;
  createdAt: Date;
}

export interface UserProfile {
  uid: string;
  username: string;
  bio: string;
  finishedCount: number;
  episodesCount: number;
  friendsCount: number;
}

export interface Level {
  lv: number;
  name: string;
  meaning: string;
}
