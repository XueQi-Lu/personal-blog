import { Background } from "@/components/site/Background";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { getSite } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();

  return (
    <>
      <Background />
      <Header site={site} />
      <main className="page-in mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-6 md:pb-12">
        {children}
      </main>
      <Footer site={site} />
    </>
  );
}
