import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dragon Blood — Аджика, рождённая в огне",
  description: "Премиальная аджика Dragon Blood. Традиционные кавказские рецепты, отборные ингредиенты, 5 уникальных вкусов. Закажите прямо сейчас.",
  keywords: "аджика, Dragon Blood, острый соус, кавказская кухня, премиальная аджика",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full flex flex-col" style={{ fontFamily: "'Unbounded', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
