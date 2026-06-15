/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum DramaStatus {
  IN_CORSO = 'In Corso',
  COMPLETATO = 'Completato',
  DA_VEDERE = 'Da Vedere',
  ABBANDONATO = 'Abbandonato'
}

export interface CastMember {
  name: string;
  role: string;
  imageUrl?: string;
}

export interface UserList {
  id: string;
  name: string;
  dramaIds: string[];
}

export interface Drama {
  id: string;
  title: string;
  originalTitle?: string;
  description: string;
  releaseYear: number;
  genres: string[];
  rating: number; // 0-10
  posterUrl: string;
  backdropUrl: string;
  episodes: number;
  watchedEpisodes: number;
  status: DramaStatus;
  isFavorite: boolean;
  cast: CastMember[];
  director: string;
  platforms: string[];
  country: string;
  review?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}
