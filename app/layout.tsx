import "./globals.css";

export const metadata = {
  title: "PokéDex",
  description: "Pokédex com Next.js e PokeAPI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}