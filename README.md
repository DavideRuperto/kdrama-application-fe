# KDRAMA COLLECTION - Cinematic Noir

Benvenuto in **KDRAMA COLLECTION**, un'applicazione web premium ispirata all'estetica "Cinematic Noir" di Netflix, progettata specificamente per gli appassionati di drama coreani.

## 🎬 Caratteristiche Principali

- **Design Cinematico:** Layout editoriale con sfondo nero assoluto e accenti rosso Netflix.
- **Hero Banner:** Immagine a tutto schermo con gradienti atmosferici per i titoli in evidenza.
- **Tracciamento Visione:** Card interattive con barre di progresso rosse per monitorare gli episodi visti.
- **Archivio Intelligente:** Filtri avanzati per rating, data di uscita e statistiche di visione dettagliate.
- **Dettagli Approfonditi:** Pagine dedicate con cast, sinossi, valutazione stellare e link alle piattaforme.
- **Localizzazione Completa:** Interfaccia e contenuti interamente in **italiano**.

## 🛠️ Tecnologie Utilizzate

- **React 18** + **Vite**
- **TypeScript** (Type-safety garantita)
- **Tailwind CSS** (Styling moderno e responsive)
- **Framer Motion** (Animazioni fluide in stile cinematico)
- **Lucide React** (Set di icone pulite ed eleganti)
- **Recharts** (Visualizzazione dati nelle statistiche)

## 🚀 Come Eseguire l'Applicazione

### Prerequisiti
Assicurati di avere installato [Node.js](https://nodejs.org/) (versione 18 o superiore).

### Installazione
1. Clona la repository o scarica i file.
2. Apri il terminale nella cartella del progetto.
3. Installa le dipendenze:
   ```bash
   npm install
   ```

### Esecuzione in Sviluppo
Per avviare il server di sviluppo locale:
```bash
npm run dev
```
L'applicazione sarà accessibile su `http://localhost:3000`.

### Build per Produzione
Per creare una versione ottimizzata per la produzione:
```bash
npm run build
```

## 🐍 Integrazione Backend (Python)

L'applicazione è stata progettata per essere "Backend-Ready". Tutta la logica di business è centralizzata in `src/context/DramaContext.tsx`.

### Schemi Dati Attesi (JSON)

#### 📺 Drama Entity
```json
{
  "id": "string",
  "title": "string",
  "originalTitle": "string",
  "description": "text",
  "releaseYear": 2024,
  "genres": ["string"],
  "rating": 9.5,
  "posterUrl": "url",
  "backdropUrl": "url",
  "episodes": 16,
  "watchedEpisodes": 5,
  "status": "In Corso",
  "isFavorite": true,
  "country": "Corea"
}
```

#### 📂 User List Entity
```json
{
  "id": "string",
  "name": "string",
  "dramaIds": ["id1", "id2"]
}
```

### Endpoint Suggeriti
- `GET /api/dramas`: Ritorna la lista completa dei drama.
- `PATCH /api/dramas/{id}`: Aggiorna il progresso (`watchedEpisodes`) o il rating.
- `GET /api/lists`: Ritorna le liste personalizzate dell'utente.
- `POST /api/lists`: Crea una nuova lista.
- `DELETE /api/lists/{id}`: Rimuove una lista.

### Note per lo Sviluppatore BE
Per collegare il backend vero e proprio:
1. Sostituire le funzioni in `DramaContext.tsx` con chiamate `fetch()` verso l'API Python.
2. Assicurarsi di gestire i CORS se il backend gira su una porta diversa.
3. Utilizzare i tipi definiti in `src/types.ts` come riferimento per i modelli database o Pydantic.

---
Creato con passione per gli amanti del cinema e dei KDrama. 🍿
