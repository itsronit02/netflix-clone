/*
Netflix-clone (single-file React app)
- This is a compact, single-file React component (App.jsx) demonstrating a Netflix-like UI:
  header, hero, category grids, movie card, video player modal, simple "auth" stub.

How to run (quick):
1) Create a new Vite React project (recommended) or CRA.
   npm create vite@latest netflix-clone -- --template react
   cd netflix-clone
2) Install dependencies (Tailwind):
   npm install
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   // Add to tailwind.config.js: content: ["./index.html","./src/**/*.{js,jsx}"]
   // Add to src/index.css: @tailwind base; @tailwind components; @tailwind utilities;
3) Replace src/App.jsx with the code below. Ensure src/main.jsx imports './index.css'.
4) npm run dev

This file is intentionally self-contained and uses mock data. Replace images & video urls with your assets.
*/

import React, { useState } from "react";

const mockMovies = [
  {
    id: 1,
    title: "The Red Meadow",
    year: 2021,
    genre: "Drama",
    description:
      "A visually rich drama about choices, community and the cost of home.",
    thumbnail: "https://picsum.photos/seed/movie1/400/600",
    backdrop: "https://picsum.photos/seed/back1/1200/600",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 2,
    title: "Skybound",
    year: 2019,
    genre: "Sci-Fi",
    description: "A small team tries to save a world on the brink of atmospheric collapse.",
    thumbnail: "https://picsum.photos/seed/movie2/400/600",
    backdrop: "https://picsum.photos/seed/back2/1200/600",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 3,
    title: "Midnight Runner",
    year: 2023,
    genre: "Thriller",
    description: "Fast-paced crime thriller with a moral heart.",
    thumbnail: "https://picsum.photos/seed/movie3/400/600",
    backdrop: "https://picsum.photos/seed/back3/1200/600",
    video: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  // add more mock items as needed
];

function Header({ onSignOut, onOpenSearch }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/70 to-transparent fixed w-full z-20">
      <div className="flex items-center gap-6">
        <div className="text-red-500 font-extrabold text-xl">Neflix—</div>
        <nav className="hidden md:flex gap-4 text-sm text-white/80">
          <button className="hover:text-white">Home</button>
          <button className="hover:text-white">TV Shows</button>
          <button className="hover:text-white">Movies</button>
          <button className="hover:text-white">My List</button>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onOpenSearch}
          className="text-white/80 hover:text-white text-sm"
        >
          Search
        </button>
        <button className="px-3 py-1 bg-white/10 text-white rounded text-sm">Kids</button>
        <button
          onClick={onSignOut}
          className="bg-red-600 px-3 py-1 rounded text-sm text-white"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}

function Hero({ movie, onPlay }) {
  if (!movie) return null;
  return (
    <section
      className="relative h-[60vh] md:h-[70vh] text-white flex items-end"
      style={{
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2)), url(${movie.backdrop})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="p-8 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-bold drop-shadow">{movie.title}</h1>
        <p className="mt-2 text-sm text-white/90">{movie.genre} • {movie.year}</p>
        <p className="mt-4 text-sm text-white/90 hidden md:block">{movie.description}</p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => onPlay(movie)}
            className="px-5 py-2 bg-white text-black rounded font-semibold"
          >
            Play
          </button>
          <button className="px-4 py-2 bg-white/10 text-white rounded">More info</button>
        </div>
      </div>
    </section>
  );
}

function MovieCard({ m, onPlay, onSelect }) {
  return (
    <div className="group relative cursor-pointer" onClick={() => onSelect(m)}>
      <img
        src={m.thumbnail}
        alt={m.title}
        className="w-full h-56 object-cover rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-300"
      />
      <div className="mt-2 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">{m.title}</div>
          <div className="text-xs text-white/70">{m.year}</div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onPlay(m); }}
          className="bg-white/90 px-3 py-1 rounded text-sm font-medium"
        >
          ▶
        </button>
      </div>
    </div>
  );
}

function BrowseGrid({ movies, onPlay, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {movies.map((m) => (
        <MovieCard key={m.id} m={m} onPlay={onPlay} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [playing, setPlaying] = useState(null);
  const featured = mockMovies[0];

  const handleSignIn = (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value || "Guest";
    setUser({ name });
  };

  const handleSignOut = () => {
    setUser(null);
  };

  const filtered = mockMovies.filter((m) =>
    `${m.title} ${m.genre} ${m.year}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Header onSignOut={handleSignOut} onOpenSearch={() => setSearchOpen(s => !s)} />

      {!user ? (
        <main className="h-screen flex items-center justify-center">
          <div className="bg-black/70 p-8 rounded max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Sign in to continue</h2>
            <form onSubmit={handleSignIn} className="flex flex-col gap-3">
              <input name="name" placeholder="Your name" className="p-2 rounded bg-white/5" />
              <button className="bg-red-600 py-2 rounded">Sign in</button>
              <p className="text-xs text-white/70 mt-2">This is a local demo — no backend.</p>
            </form>
          </div>
        </main>
      ) : (
        <>
          <main className="pt-24">
            <Hero movie={featured} onPlay={(m) => setPlaying(m)} />

            <section className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Popular on Neflix—</h3>
                <div className="text-sm text-white/70">Signed in as {user.name}</div>
              </div>

              {searchOpen && (
                <div className="mb-4">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search movies, shows, genres..."
                    className="w-full p-3 bg-white/5 rounded"
                  />
                </div>
              )}

              <BrowseGrid movies={filtered} onPlay={(m) => setPlaying(m)} onSelect={(m) => setSelected(m)} />

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-2">Because you watched {featured.title}</h4>
                <div className="overflow-x-auto">
                  <div className="flex gap-4 w-max">
                    {mockMovies.map((m) => (
                      <div key={`rec-${m.id}`} className="w-44">
                        <img src={m.thumbnail} className="rounded-lg h-28 w-full object-cover" />
                        <div className="text-sm mt-2">{m.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* Selected info drawer */}
          {selected && (
            <div className="fixed inset-0 bg-black/60 flex items-end md:items-center justify-center z-30" onClick={() => setSelected(null)}>
              <div className="bg-[#111] max-w-3xl w-full p-6 rounded-t-lg md:rounded-lg" onClick={(e) => e.stopPropagation()}>
                <div className="flex gap-4">
                  <img src={selected.thumbnail} className="w-36 h-52 object-cover rounded" />
                  <div>
                    <h3 className="text-2xl font-bold">{selected.title}</h3>
                    <p className="text-sm text-white/80 mt-2">{selected.description}</p>
                    <div className="mt-4 flex gap-3">
                      <button onClick={() => { setPlaying(selected); setSelected(null); }} className="px-4 py-2 bg-white text-black rounded">Play</button>
                      <button className="px-4 py-2 bg-white/10 rounded">Add to list</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Video player modal */}
          {playing && (
            <div className="fixed inset-0 z-40 bg-black/80 flex items-center justify-center" onClick={() => setPlaying(null)}>
              <div className="w-full max-w-4xl h-[60vh] md:h-[70vh] relative" onClick={(e) => e.stopPropagation()}>
                <video
                  controls
                  autoPlay
                  src={playing.video}
                  className="w-full h-full object-cover rounded"
                />
                <button
                  className="absolute top-3 right-3 bg-white/10 text-white px-3 py-1 rounded"
                  onClick={() => setPlaying(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* small footer */}
      <footer className="p-6 text-sm text-white/60 text-center">Demo Netflix-clone UI • Replace mock data with your backend API & CDN</footer>
    </div>
  );
}
