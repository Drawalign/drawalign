import Link from "next/link";
import { workSans } from "@/lib/font";

export default function NotFound() {
  return (
    <html lang="fr">
      <body className={`${workSans.variable} antialiased`}>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-8">
          <h2 className="font-bold text-2xl">Page introuvable</h2>
          <Link
            href="/"
            className="text-sm underline underline-offset-4 hover:text-zinc-600"
          >
            Retour à l&apos;accueil
          </Link>
        </main>
      </body>
    </html>
  );
}
