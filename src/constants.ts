/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Drama, DramaStatus } from './types';

export const DRAMAS: Drama[] = [
  {
    id: '1',
    title: 'Crash Landing on You',
    originalTitle: 'Sarangui Bulsichak',
    description: 'Una ricca ereditiera sudcoreana atterra accidentalmente in Corea del Nord durante un volo in parapendio. Qui incontra un ufficiale dell\'esercito nordcoreano che decide di aiutarla a nascondersi e tornare a casa.',
    releaseYear: 2019,
    genres: ['Romance', 'Comedy', 'Drama'],
    rating: 9.8,
    posterUrl: 'https://images.unsplash.com/photo-1542204113-ef371805988e?auto=format&fit=crop&q=80&w=1000',
    backdropUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000',
    episodes: 16,
    watchedEpisodes: 16,
    status: DramaStatus.COMPLETATO,
    isFavorite: true,
    cast: [
      { name: 'Hyun Bin', role: 'Ri Jeong-hyeok', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
      { name: 'Son Ye-jin', role: 'Yoon Se-ri', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' }
    ],
    director: 'Lee Jung-hyo',
    platforms: ['Netflix'],
    country: 'Italia'
  },
  {
    id: '2',
    title: 'Vincenzo',
    originalTitle: 'Binsenjo',
    description: 'Un avvocato della mafia coreana-italiana torna in Corea del Sud per recuperare dell\'oro nascosto, ma finisce per combattere contro un potente conglomerato corrotto usando i loro stessi metodi spietati.',
    releaseYear: 2021,
    genres: ['Crime', 'Dark Comedy'],
    rating: 9.6,
    posterUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000',
    backdropUrl: 'https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&q=80&w=2000',
    episodes: 20,
    watchedEpisodes: 12,
    status: DramaStatus.IN_CORSO,
    isFavorite: true,
    cast: [
      { name: 'Song Joong-ki', role: 'Vincenzo Cassano', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
      { name: 'Jeon Yeo-been', role: 'Hong Cha-young', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' }
    ],
    director: 'Kim Hee-won',
    platforms: ['Netflix'],
    country: 'Italia'
  },
  {
    id: '3',
    title: 'Alchemy of Souls',
    originalTitle: 'Hwanhon',
    description: 'In una nazione fittizia chiamata Daeho, una potente strega intrappolata nel corpo di una serva cieca incontra un nobile che desidera il suo aiuto per cambiare il proprio destino tramite la magia dello scambio delle anime.',
    releaseYear: 2022,
    genres: ['Fantasy', 'Romance', 'Action'],
    rating: 9.7,
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000',
    backdropUrl: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&q=80&w=2000',
    episodes: 30,
    watchedEpisodes: 0,
    status: DramaStatus.DA_VEDERE,
    isFavorite: false,
    cast: [
      { name: 'Lee Jae-wook', role: 'Jang Uk' },
      { name: 'Jung So-min', role: 'Mu-deok' }
    ],
    director: 'Park Joon-hwa',
    platforms: ['Netflix', 'Viki'],
    country: 'Canada'
  },
  {
    id: '4',
    title: 'The Glory',
    originalTitle: 'Deo Guellori',
    description: 'Anni dopo essere stata vittima di un terribile bullismo scolastico, una donna mette in atto un elaborato piano di vendetta per distruggere le vite dei suoi aguzzini e di chi ha voltato lo sguardo.',
    releaseYear: 2022,
    genres: ['Thriller', 'Revenge'],
    rating: 9.9,
    posterUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=1000',
    backdropUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2000',
    episodes: 16,
    watchedEpisodes: 16,
    status: DramaStatus.COMPLETATO,
    isFavorite: true,
    cast: [
      { name: 'Song Hye-kyo', role: 'Moon Dong-eun' },
      { name: 'Lee Do-hyun', role: 'Joo Yeo-jeong' }
    ],
    director: 'Ahn Gil-ho',
    platforms: ['Netflix'],
    country: 'Corea'
  }
];

export const GENRES = [
  'Romance', 'Comedy', 'Drama', 'Action', 'Thriller', 'Fantasy', 'Crime', 'Historical', 'School', 'Medical'
];

export const PLATFORMS = ['Netflix', 'Viki', 'Disney+', 'Prime Video', 'Apple TV+'];
export const COUNTRIES = ['Corea', 'Giappone', 'Cina', 'Italia', 'USA', 'Canada'];
