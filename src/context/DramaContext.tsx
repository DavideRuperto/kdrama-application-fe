import React, { createContext, useContext, useState, useEffect } from 'react';
import { Drama, UserList, DramaStatus } from '../types';
import { DRAMAS } from '../constants';

interface DramaContextType {
  dramas: Drama[];
  userLists: UserList[];
  updateEpisodes: (dramaId: string, watchedCount: number) => void;
  toggleFavorite: (dramaId: string) => void;
  addToList: (listId: string, dramaId: string) => void;
  createNewList: (name: string) => void;
  deleteList: (listId: string) => void;
}

const DramaContext = createContext<DramaContextType | undefined>(undefined);

export const DramaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dramas, setDramas] = useState<Drama[]>(DRAMAS);
  const [userLists, setUserLists] = useState<UserList[]>([
    { id: 'default', name: 'IL MIO ARCHIVIO', dramaIds: DRAMAS.filter(d => d.isFavorite).map(d => d.id) }
  ]);

  // Simulazione caricamento dati dal backend
  useEffect(() => {
    // Qui andrebbe la fetch('/api/dramas')
  }, []);

  const updateEpisodes = (dramaId: string, watchedCount: number) => {
    setDramas(prev => prev.map(d => {
      if (d.id === dramaId) {
        const isNowCompleted = watchedCount === d.episodes;
        const status = isNowCompleted ? DramaStatus.COMPLETATO : (watchedCount > 0 ? DramaStatus.IN_CORSO : DramaStatus.DA_VEDERE);
        
        // Auto-add to default list if completed
        if (isNowCompleted) {
          setUserLists(currentLists => currentLists.map(list => {
            if (list.id === 'default' && !list.dramaIds.includes(dramaId)) {
              return { ...list, dramaIds: [...list.dramaIds, dramaId] };
            }
            return list;
          }));
        }

        return { 
          ...d, 
          watchedEpisodes: watchedCount, 
          status,
          // Set as favorite if completed to show checkmark in UI
          isFavorite: isNowCompleted ? true : d.isFavorite
        };
      }
      return d;
    }));
  };

  const toggleFavorite = (dramaId: string) => {
    setDramas(prev => prev.map(d => d.id === dramaId ? { ...d, isFavorite: !d.isFavorite } : d));
    
    // Aggiorna anche la lista default "LA MIA LISTA"
    setUserLists(prev => prev.map(list => {
      if (list.id === 'default') {
        const alreadyIn = list.dramaIds.includes(dramaId);
        return {
          ...list,
          dramaIds: alreadyIn 
            ? list.dramaIds.filter(id => id !== dramaId)
            : [...list.dramaIds, dramaId]
        };
      }
      return list;
    }));
  };

  const addToList = (listId: string, dramaId: string) => {
    setUserLists(prev => prev.map(list => {
      if (list.id === listId && !list.dramaIds.includes(dramaId)) {
        return { ...list, dramaIds: [...list.dramaIds, dramaId] };
      }
      return list;
    }));
  };

  const createNewList = (name: string) => {
    const newList: UserList = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      dramaIds: []
    };
    setUserLists(prev => [...prev, newList]);
  };

  const deleteList = (listId: string) => {
    if (listId === 'default') return; // Non cancelliamo la lista default
    setUserLists(prev => prev.filter(l => l.id !== listId));
  };

  return (
    <DramaContext.Provider value={{ 
      dramas, 
      userLists, 
      updateEpisodes, 
      toggleFavorite, 
      addToList, 
      createNewList,
      deleteList
    }}>
      {children}
    </DramaContext.Provider>
  );
};

export const useDramas = () => {
  const context = useContext(DramaContext);
  if (!context) throw new Error('useDramas must be used within a DramaProvider');
  return context;
};
