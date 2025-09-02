"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "../../lib/supabase";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Movie {
  id: string;
  movie_name: string;
  release_date: string;
  image_url: string;
}

export default function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      const { data, error } = await supabase
        .from("movies")
        .select("*")
        .order("release_date", { ascending: false });

      if (error) {
        console.error("Error fetching movies:", error);
      } else {
        setMovies(data || []);
      }
    };

    fetchMovies();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollAmount = container.clientWidth; // move by one full view
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="px-6 py-8 bg-black">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
          Bingeworthy TV Dramas
        </h2>
      </div>

      {/* Movie Row Container - relative so arrows center to it */}
      <div className="relative">
        {/* Left Scroll Button */}
        <button
          onClick={() => scroll("left")}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black p-2 rounded-full z-10"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        {/* Movie Row */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-hidden scroll-smooth"
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="flex-shrink-0 w-[250px] group relative cursor-pointer"
            >
              {/* Netflix-style thumbnail */}
              <div className="rounded-md overflow-hidden transform transition-transform duration-300 group-hover:scale-105 shadow-lg">
                <img
                  src={movie.image_url}
                  alt={movie.movie_name}
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll("right")}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black p-2 rounded-full z-10"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
}
