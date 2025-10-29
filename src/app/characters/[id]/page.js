"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CharacterDetailPage({ params }) {
   const { id } = params;
   const [character, setCharacter] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      if (!id) return;

      const fetchCharacterDetails = async () => {
         setLoading(true);
         setError(null);
         try {
            const response = await fetch(
               `https://api.jikan.moe/v4/characters/${id}/full`
            );
            if (!response.ok) {
               throw new Error("Character not found or API error");
            }
            const data = await response.json();
            setCharacter(data.data);
         } catch (err) {
            setError(err.message);
         } finally {
            setLoading(false);
         }
      };

      fetchCharacterDetails();
   }, [id]);

   if (loading) return <p className="p-8">Loading character details...</p>;
   if (error) return <p className="p-8 text-red-500">Error: {error}</p>;
   if (!character) return null;

   return (
      <div className="p-8">
         <Link href="/characters">
            <span className="text-blue-500 hover:underline mb-6 block">
               &larr; Back to Character List
            </span>
         </Link>

         <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
               <h1 className="text-4xl font-bold mb-4">{character.name}</h1>
               <img
                  src={character.images?.jpg?.image_url}
                  alt={character.name}
                  className="w-full rounded-lg shadow-lg"
               />
            </div>

            <div className="md:w-2/3">
               <h2 className="text-2xl font-semibold mb-2">Biography</h2>
               <p className="text-gray-700 whitespace-pre-line">{character.about}</p>

               <h2 className="text-2xl font-semibold mt-6 mb-2">
                  Anime Appearances
               </h2>
               <ul className="list-disc list-inside">
                  {character.anime?.map((item) => (
                     <li key={item.anime?.mal_id}>
                        {item.anime?.title} ({item.role})
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </div>
   );
}