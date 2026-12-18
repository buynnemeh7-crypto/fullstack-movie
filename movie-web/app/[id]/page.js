"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const API = "http://localhost:9000";

export default function Home() {
  const [movie, setMovie] = useState(null);
  const [customer, setCustomer] = useState("");
  const params = useParams();
  const id = params.id;

  const getMovieDetails = async () => {
    const movieDetailsResponse = await fetch(`${API}/movies/${id}`);
    const movieData = await movieDetailsResponse.json();
    setMovie(movieData);
  };

  const buyTicket = async () => {
    if (!customer.trim()) {
      alert("Нэрээ оруулна уу!");
      return;
    }

    const response = await fetch(`${API}/movies/${id}/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Тасалбар амжилттай захиалагдлаа!");
      setCustomer("");
      getMovieDetails();
    } else {
      alert(data.errorMessage || "Алдаа гарлаа");
    }
  };

  useEffect(() => {
    if (id) {
      getMovieDetails();
    }
  }, [id]);

  return (
    <div className="flex justify-center gap-4 items-center">
      {movie ? (
        <div className="flex pt-[70px] gap-[50px]">
          <div className="flex justify-center items-center text-[80px] rounded-lg shadow  w-[180px] bg-black h-[170px]">
            {movie.emoji}
          </div>
          <div className="rounded-lg shadow  w-[350px] flex flex-col gap-[10px] p-[20px]">
            <h1 className="font-bold text-[20px]">{movie.title}</h1>
            <p>Seats: {movie.seats}</p>
            <input
              type="text"
              value={customer}
              placeholder="Нэрээ оруулна уу..."
              onChange={(name) => setCustomer(name.target.value)}
              className=" w-[300px] h-[30px] rounded-lg px-2"
            />
            <button
              onClick={buyTicket}
              className="border w-[300px] h-[30px] bg-black text-white font-bold rounded-lg cursor-pointer"
            >
              taslbar avah
            </button>
          </div>
        </div>
      ) : (
        <p className="pt-[70px]">Loading...</p>
      )}
    </div>
  );
}
