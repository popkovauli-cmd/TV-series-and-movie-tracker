const API_KEY = '6dd82c5a-2cce-4963-901e-4ff382127d5c';
const BASE_URL = 'https://kinopoiskapiunofficial.tech' + '/api';

const FALLBACK_MOVIES = [
  {
    id: '258687',
    title: 'Интерстеллар',
    year: 2014,
    type: 'movie',
    genre: 'Фантастика',
    rating: 8.6,
    poster: 'https://media-amazon.com',
    description: 'Когда засуха приводит человечество к продовольственному кризису, коллектив исследователей отправляется сквозь червоточину в путешествие.',
    cast: ['Мэттью Макконахи', 'Энн Хэтэуэй', 'Джессика Честейн'],
    trailerUrl: 'https://youtube.com',
    status: 'none',
    userRating: null,
    note: '',
  },
  {
    id: '447301',
    title: 'Начало',
    year: 2010,
    type: 'movie',
    genre: 'Фантастика',
    rating: 8.7,
    poster: 'https://media-amazon.com',
    description: 'Кобб — талантливый вор, лучший из лучших в опасном искусстве извлечения: он крадёт ценные секреты из глубин подсознания во время сна.',
    cast: ['Леонардо ДиКаприо', 'Джозеф Гордон-Левитт', 'Том Харди'],
    trailerUrl: 'https://youtube.com',
    status: 'none',
    userRating: null,
    note: '',
  },
  {
    id: '915196',
    title: 'Очень странные дела',
    year: 2016,
    type: 'series',
    genre: 'Фантастика',
    rating: 8.4,
    poster: 'https://media-amazon.com',
    description: '1980-е годы, тихий провинциальный американский городок. Благоприятное течение местной жизни нарушает загадочное исчезновение подростка.',
    cast: ['Милли Бобби Браун', 'Финн Вулфхард', 'Вайнона Райдер'],
    trailerUrl: 'https://youtube.com',
    status: 'none',
    userRating: null,
    note: '',
  },
  {
    id: '404900',
    title: 'Во все тяжкие',
    year: 2008,
    type: 'series',
    genre: 'Криминал',
    rating: 8.9,
    poster: 'https://media-amazon.com',
    description: 'Школьный учитель химии Уолтер Уайт узнаёт, что болен раком лёгких. Чтобы обеспечить семью, он начинает производить метамфетамин.',
    cast: ['Брайан Крэнстон', 'Аарон Пол', 'Анна Ганн'],
    trailerUrl: 'https://youtube.com',
    status: 'none',
    userRating: null,
    note: '',
  },
  {
    id: '462682',
    title: 'Волк с Уолл-стрит',
    year: 2013,
    type: 'movie',
    genre: 'Драма',
    rating: 8.0,
    poster: 'https://media-amazon.com',
    description: 'История Джордана Белфорта — от стремительного взлёта на Уолл-стрит до громкого падения.',
    cast: ['Леонардо ДиКаприо', 'Джона Хилл', 'Марго Робби'],
    trailerUrl: 'https://youtube.com',
    status: 'none',
    userRating: null,
    note: '',
  },
  {
    id: '535341',
    title: '1+1',
    year: 2011,
    type: 'movie',
    genre: 'Драма',
    rating: 8.8,
    poster: 'https://media-amazon.com',
    description: 'Пострадав в результате несчастного случая, богатый аристократ Филипп нанимает в помощники человека, который менее всего подходит для этой работы.',
    cast: ['Франсуа Клюзе', 'Омар Си'],
    trailerUrl: 'https://youtube.com',
    status: 'none',
    userRating: null,
    note: '',
  },
];

// Превращаем ссылку YouTube (watch?v=... или youtu.be/...) в формат embed для WebView
const formatVideoUrl = (url) => {
  if (!url) return null;
  if (url.includes('https://youtube.com')) {
    const videoId = url.split('v=')[1]?.split('&')[0];
    return `https://youtube.com{videoId}`;
  }
  if (url.includes('youtu.be/')) {
    const videoId = url.split('youtu.be/')[1]?.split('?')[0];
    return `https://youtube.com{videoId}`;
  }
  return url;
};

const kpFetch = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: {
      'X-API-KEY': API_KEY,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
};

const mapMovie = (item) => {
  const id = String(item.kinopoiskId || item.filmId);
  const isSeries =
    item.type === 'TV_SERIES' ||
    item.type === 'MINI_SERIES' ||
    item.type === 'TV_SHOW';

  return {
    id,
    title: item.nameRu || item.nameEn || item.nameOriginal || 'Без названия',
    year: Number(item.year) || 2024,
    type: isSeries ? 'series' : 'movie',
    genre: item.genres?.[0]?.genre
      ? item.genres[0].genre[0].toUpperCase() + item.genres[0].genre.slice(1)
      : 'Кино',
    rating: Number(item.ratingKinopoisk || item.rating || 7.5),
    poster: item.posterUrlPreview || item.posterUrl,
    description: item.description || item.shortDescription || 'Описание загружается...',
    cast: [],
    trailerUrl: null,
    status: 'none',
    userRating: null,
    note: '',
  };
};

export const fetchPopularMovies = async () => {
  try {
    const data = await kpFetch('/v2.2/films/collections?type=TOP_POPULAR_ALL&page=1');
    const list = data.items || [];
    if (list.length > 0) return list.map(mapMovie);
  } catch (e) {
    try {
      const data = await kpFetch('/v2.2/films?order=NUM_VOTE&type=ALL&page=1');
      const list = data.items || [];
      if (list.length > 0) return list.map(mapMovie);
    } catch (err) {
      console.log('Включён резервный каталог:', err.message);
    }
  }
  return FALLBACK_MOVIES;
};

export const searchMoviesByKeyword = async (keyword) => {
  try {
    const data = await kpFetch(
      `/v2.1/films/search-by-keyword?keyword=${encodeURIComponent(keyword)}&page=1`
    );
    const list = data.films || [];
    if (list.length > 0) return list.map(mapMovie);
  } catch (e) {
    console.log('Ищем по резервному каталогу:', e.message);
  }

  return FALLBACK_MOVIES.filter((m) =>
    m.title.toLowerCase().includes(keyword.toLowerCase())
  );
};

// Загрузка описания, актёров и трейлеров (/v2.2/films/{id}/videos)
export const fetchMovieDetails = async (id) => {
  try {
    const [filmData, staffData, videosData] = await Promise.all([
      kpFetch(`/v2.2/films/${id}`),
      kpFetch(`/v1/staff?filmId=${id}`),
      kpFetch(`/v2.2/films/${id}/videos`),
    ]);

    const staffList = Array.isArray(staffData) ? staffData : [];
    const actors = staffList
      .filter((person) => person.professionKey === 'ACTOR')
      .slice(0, 8)
      .map((person) => person.nameRu || person.nameEn)
      .filter(Boolean);

    // Ищем первый доступный трейлер из ответа /videos
    const videosList = videosData?.items || [];
    const trailer =
      videosList.find((v) => v.site === 'YOUTUBE') || videosList[0];

    return {
      description: filmData.description || 'Описание отсутствует.',
      cast: actors,
      trailerUrl: formatVideoUrl(trailer?.url) || null,
    };
  } catch (e) {
    const fallback = FALLBACK_MOVIES.find((m) => m.id === id);
    return {
      description: fallback?.description || 'Описание временно недоступно.',
      cast: fallback?.cast || [],
      trailerUrl: fallback?.trailerUrl || null,
    };
  }
};
