"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const API = "http://localhost:9000";
  const [movies, Setmovies] = useState([]);

  const GetMovieList = async () => {
    const movieserpons = await fetch(`${API}/movies`);
    const movielist = await movieserpons.json();
    Setmovies(movielist);
  };

  useEffect(() => {
    GetMovieList();
  }, []);

  return (
    <div className="flex justify-center items-center p-6">
      <div className="grid grid-cols-2 gap-4 ">
        {movies.map((movie) => (
          <Link
            href={`/${movie.id}`}
            key={movie.id}
            className="rounded-lg shadow hover:bg-gray-100 w-[250px] "
          >
            <div className="flex text-4xl">
              <h1
                className="bg-black h-[150px] text-center rounded-lg
                 w-full pt-[40px] text-[60px]
              "
              >
                {movie.emoji}
              </h1>
            </div>
            <div className="p-[10px]">
              <h1 className="font-bold mt-2">{movie.title}</h1>
              <p className="text-sm text-gray-600">Seats: {movie.seats}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
