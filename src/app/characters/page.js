"use client";

import { useState } from "react";
import Link from "next/link";

export default function CharactersPage() {
   const [searchTerm, setSearchTerm] = useState("");
   const [characters, setCharacters] = useState([]);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState(null);

   const handleSearch = async () => {
      if (!searchTerm) return;
      setLoading(true);
      setError(null);

      try {
         const response = await fetch(
            `https://api.jikan.moe/v4/characters?q=${encodeURIComponent(
               searchTerm
            )}`
         );
         if (!response.ok) {
            throw new Error("Failed to fetch data");
         }
         const data = await response.json();
         setCharacters(data.data || []);
      } catch (err) {
         setError(err.message);
      } finally {
         setLoading(false);
      }
   };

   return (
      <main className="p-8">
         <h1 className="text-3xl font-bold mb-6">Search for a Character</h1>

         <div className="flex mb-6">
            <input
               type="text"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               placeholder="e.g., Naruto"
               className="border rounded-l px-4 py-2 w-full"
            />
            <button
               onClick={handleSearch}
               className="bg-blue-600 text-white px-6 py-2 rounded-r"
            >
               Search
            </button>
         </div>

         {loading && <p>Loading...</p>}
         {error && <p className="text-red-500">Error: {error}</p>}

         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((character) => (
               <div key={character.mal_id} className="border p-4 rounded-lg shadow-md">
                  <Link href={`/characters/${character.mal_id}`}>
                     <div>
                        <img
                           src={character.images?.jpg?.image_url}
                           alt={character.name}
                           className="w-full h-48 object-cover mb-4 rounded"
                        />
                        <h2 className="text-xl font-semibold text-center">
                           {character.name}
                        </h2>
                     </div>
                  </Link>
               </div>
            ))}
         </div>
      </main>
   );
}