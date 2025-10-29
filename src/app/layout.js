import "./globals.css";

export const metadata = {
  title: "Jikan Anime Character Finder",
  description: "Find your favorite anime characters",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}