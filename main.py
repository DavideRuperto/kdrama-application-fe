from enum import Enum
from typing import List, Optional
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


class DramaStatus(str, Enum):
    IN_CORSO = "In Corso"
    COMPLETATO = "Completato"
    DA_VEDERE = "Da Vedere"
    ABBANDONATO = "Abbandonato"


class CastMember(BaseModel):
    name: str
    role: str
    imageUrl: Optional[str] = None


class Drama(BaseModel):
    id: str
    title: str
    originalTitle: Optional[str] = None
    description: str
    releaseYear: int
    genres: List[str] = Field(default_factory=list)
    rating: float = Field(ge=0, le=10)
    posterUrl: str
    backdropUrl: str
    episodes: int = Field(gt=0)
    watchedEpisodes: int = Field(ge=0)
    status: DramaStatus
    isFavorite: bool = False
    cast: List[CastMember] = Field(default_factory=list)
    director: str
    platforms: List[str] = Field(default_factory=list)
    country: str
    review: Optional[str] = None


class DramaCreate(BaseModel):
    title: str
    originalTitle: Optional[str] = None
    description: str
    releaseYear: int
    genres: List[str] = Field(default_factory=list)
    rating: float = Field(default=0, ge=0, le=10)
    posterUrl: str
    backdropUrl: str
    episodes: int = Field(gt=0)
    watchedEpisodes: int = Field(default=0, ge=0)
    status: DramaStatus = DramaStatus.DA_VEDERE
    isFavorite: bool = False
    cast: List[CastMember] = Field(default_factory=list)
    director: str
    platforms: List[str] = Field(default_factory=list)
    country: str
    review: Optional[str] = None


class EpisodeUpdate(BaseModel):
    watchedEpisodes: int = Field(ge=0)


class UserList(BaseModel):
    id: str
    name: str
    dramaIds: List[str] = Field(default_factory=list)


class UserListCreate(BaseModel):
    name: str


app = FastAPI(title="KDrama Collection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


dramas: List[Drama] = [
    Drama(
        id="1",
        title="Crash Landing on You",
        originalTitle="Sarangui Bulsichak",
        description=(
            "Una ricca ereditiera sudcoreana atterra accidentalmente in Corea "
            "del Nord durante un volo in parapendio. Qui incontra un ufficiale "
            "dell'esercito nordcoreano che decide di aiutarla a nascondersi e "
            "tornare a casa."
        ),
        releaseYear=2019,
        genres=["Romance", "Comedy", "Drama"],
        rating=9.8,
        posterUrl="https://images.unsplash.com/photo-1542204113-ef371805988e?auto=format&fit=crop&q=80&w=1000",
        backdropUrl="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000",
        episodes=16,
        watchedEpisodes=16,
        status=DramaStatus.COMPLETATO,
        isFavorite=True,
        cast=[
            CastMember(
                name="Hyun Bin",
                role="Ri Jeong-hyeok",
                imageUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
            ),
            CastMember(
                name="Son Ye-jin",
                role="Yoon Se-ri",
                imageUrl="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
            ),
        ],
        director="Lee Jung-hyo",
        platforms=["Netflix"],
        country="Italia",
    ),
    Drama(
        id="2",
        title="Vincenzo",
        originalTitle="Binsenjo",
        description=(
            "Un avvocato della mafia coreana-italiana torna in Corea del Sud "
            "per recuperare dell'oro nascosto, ma finisce per combattere contro "
            "un potente conglomerato corrotto usando i loro stessi metodi spietati."
        ),
        releaseYear=2021,
        genres=["Crime", "Dark Comedy"],
        rating=9.6,
        posterUrl="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000",
        backdropUrl="https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&q=80&w=2000",
        episodes=20,
        watchedEpisodes=12,
        status=DramaStatus.IN_CORSO,
        isFavorite=True,
        cast=[
            CastMember(name="Song Joong-ki", role="Vincenzo Cassano"),
            CastMember(name="Jeon Yeo-been", role="Hong Cha-young"),
        ],
        director="Kim Hee-won",
        platforms=["Netflix"],
        country="Italia",
    ),
]

user_lists: List[UserList] = [
    UserList(id="default", name="IL MIO ARCHIVIO", dramaIds=["1", "2"])
]


def find_drama_or_404(drama_id: str) -> Drama:
    for drama in dramas:
        if drama.id == drama_id:
            return drama
    raise HTTPException(status_code=404, detail="Drama non trovato")


def find_list_or_404(list_id: str) -> UserList:
    for user_list in user_lists:
        if user_list.id == list_id:
            return user_list
    raise HTTPException(status_code=404, detail="Lista non trovata")


def resolve_status(watched_episodes: int, total_episodes: int) -> DramaStatus:
    if watched_episodes >= total_episodes:
        return DramaStatus.COMPLETATO
    if watched_episodes > 0:
        return DramaStatus.IN_CORSO
    return DramaStatus.DA_VEDERE


@app.get("/")
def health_check() -> dict:
    return {"status": "ok", "message": "KDrama Collection API attiva"}


@app.get("/api/dramas", response_model=List[Drama])
def get_dramas() -> List[Drama]:
    return dramas


@app.get("/api/dramas/{drama_id}", response_model=Drama)
def get_drama(drama_id: str) -> Drama:
    return find_drama_or_404(drama_id)


@app.post("/api/dramas", response_model=Drama, status_code=201)
def create_drama(payload: DramaCreate) -> Drama:
    watched_episodes = min(payload.watchedEpisodes, payload.episodes)
    payload_data = payload.dict(exclude={"watchedEpisodes", "status", "isFavorite"})
    drama = Drama(
        **payload_data,
        id=str(uuid4()),
        watchedEpisodes=watched_episodes,
        status=resolve_status(watched_episodes, payload.episodes),
        isFavorite=payload.isFavorite or watched_episodes >= payload.episodes,
    )
    dramas.append(drama)
    return drama


@app.patch("/api/dramas/{drama_id}/episodes", response_model=Drama)
def update_episodes(drama_id: str, payload: EpisodeUpdate) -> Drama:
    drama = find_drama_or_404(drama_id)

    if payload.watchedEpisodes > drama.episodes:
        raise HTTPException(
            status_code=400,
            detail="Gli episodi visti non possono superare gli episodi totali",
        )

    drama.watchedEpisodes = payload.watchedEpisodes
    drama.status = resolve_status(payload.watchedEpisodes, drama.episodes)

    if drama.status == DramaStatus.COMPLETATO:
        drama.isFavorite = True
        default_list = find_list_or_404("default")
        if drama.id not in default_list.dramaIds:
            default_list.dramaIds.append(drama.id)

    return drama


@app.patch("/api/dramas/{drama_id}/favorite", response_model=Drama)
def toggle_favorite(drama_id: str) -> Drama:
    drama = find_drama_or_404(drama_id)
    drama.isFavorite = not drama.isFavorite

    default_list = find_list_or_404("default")
    if drama.isFavorite and drama.id not in default_list.dramaIds:
        default_list.dramaIds.append(drama.id)
    elif not drama.isFavorite and drama.id in default_list.dramaIds:
        default_list.dramaIds.remove(drama.id)

    return drama


@app.get("/api/lists", response_model=List[UserList])
def get_lists() -> List[UserList]:
    return user_lists


@app.post("/api/lists", response_model=UserList, status_code=201)
def create_list(payload: UserListCreate) -> UserList:
    user_list = UserList(id=str(uuid4()), name=payload.name, dramaIds=[])
    user_lists.append(user_list)
    return user_list


@app.post("/api/lists/{list_id}/dramas/{drama_id}", response_model=UserList)
def add_drama_to_list(list_id: str, drama_id: str) -> UserList:
    user_list = find_list_or_404(list_id)
    find_drama_or_404(drama_id)

    if drama_id not in user_list.dramaIds:
        user_list.dramaIds.append(drama_id)

    return user_list


@app.delete("/api/lists/{list_id}", status_code=204)
def delete_list(list_id: str) -> None:
    if list_id == "default":
        raise HTTPException(status_code=400, detail="La lista default non si elimina")

    user_list = find_list_or_404(list_id)
    user_lists.remove(user_list)
