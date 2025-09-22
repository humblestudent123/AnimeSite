import { useState } from "react";
import { Search } from "lucide-react"; // иконка поиска

const mockAnime = [
  {
    id: 1,
    title: "Naruto",
    image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
    seasons: [
      { season: 1, episodes: 10 },
      { season: 2, episodes: 10 },
    ],
  },
  {
    id: 2,
    title: "One Piece",
    image: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
    seasons: [
      { season: 1, episodes: 5 },
      { season: 2, episodes: 5 },
    ],
  },
  {
    id: 3,
    title: "Attack on Titan",
    image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
    seasons: [{ season: 1, episodes: 12 }],
  },
  {
    id: 4,
    title: "Demon Slayer",
    image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg",
    seasons: [{ season: 1, episodes: 12 }],
  },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);

  const filtered = mockAnime.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );

  // Случайные рекомендации
  const recommendations = mockAnime.sort(() => 0.5 - Math.random()).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-indigo-950 to-black text-white p-6">
      <h1 className="text-5xl font-extrabold text-center mb-6 tracking-wide drop-shadow-lg">
        AnimeWave 🌊
      </h1>

      {/* Поиск */}
      <div className="flex justify-center mb-8">
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Искать аниме..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-3 pl-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none transition"
          />
        </div>
      </div>

      {/* Рекомендации */}
      {!selectedAnime && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4">🎯 Рекомендуем</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((anime) => (
              <div
                key={anime.id}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-purple-500/50 transition cursor-pointer"
                onClick={() => setSelectedAnime(anime)}
              >
                <img
                  src={anime.image}
                  alt={anime.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 flex justify-between items-center">
                  <h3 className="font-bold">{anime.title}</h3>
                  <span className="text-yellow-400">★ {(Math.random() * 3 + 7).toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Если выбрали аниме */}
      {selectedAnime ? (
        <div className="bg-gray-900 rounded-2xl p-6 shadow-xl">
          <button
            onClick={() => setSelectedAnime(null)}
            className="mb-4 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
          >
            ⬅ Назад
          </button>
          <h2 className="text-2xl font-bold mb-4">{selectedAnime.title}</h2>
          <img
            src={selectedAnime.image}
            alt={selectedAnime.title}
            className="rounded-xl mb-4 w-48"
          />

          {/* Сезоны */}
          <div className="mb-4">
            <label className="mr-2">Сезон:</label>
            <select
              value={selectedSeason}
              onChange={(e) => {
                setSelectedSeason(Number(e.target.value));
                setSelectedEpisode(1);
              }}
              className="text-black rounded p-1"
            >
              {selectedAnime.seasons.map((s) => (
                <option key={s.season} value={s.season}>
                  {s.season}
                </option>
              ))}
            </select>
          </div>

          {/* Серии */}
          <div className="mb-4">
            <label className="mr-2">Серия:</label>
            <select
              value={selectedEpisode}
              onChange={(e) => setSelectedEpisode(Number(e.target.value))}
              className="text-black rounded p-1"
            >
              {selectedAnime.seasons
                .find((s) => s.season === selectedSeason)
                .episodes &&
                Array.from(
                  {
                    length: selectedAnime.seasons.find(
                      (s) => s.season === selectedSeason
                    ).episodes,
                  },
                  (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  )
                )}
            </select>
          </div>

          {/* Плеер */}
          <div className="bg-black rounded-lg p-6 text-center text-lg">
            ▶ Сейчас играет:{" "}
            <span className="font-bold text-purple-400">
              {selectedAnime.title}, сезон {selectedSeason}, серия {selectedEpisode}
            </span>
          </div>
        </div>
      ) : (
        // Список аниме
        <div>
          <h2 className="text-2xl font-bold mb-4">🔥 Популярное</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filtered.map((anime) => (
              <div
                key={anime.id}
                className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-purple-500/50 transition cursor-pointer"
                onClick={() => setSelectedAnime(anime)}
              >
                <img
                  src={anime.image}
                  alt={anime.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 flex justify-between items-center">
                  <h3 className="font-bold">{anime.title}</h3>
                  <span className="text-yellow-400">★ {(Math.random() * 3 + 7).toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
