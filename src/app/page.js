import Link from 'next/link';

export default function Home() {
   return (
      <main className="flex flex-col items-center justify-center min-h-screen p-8">
         <h1 className="text-4xl font-bold mb-6">Jikan Anime Character Finder</h1>
         <p className="text-lg mb-8">
            Search for your favorite anime characters and view their details.
         </p>
         <Link href="/characters">
            <span className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
               Go to Character Search
            </span>
         </Link>
      </main>
   );
}