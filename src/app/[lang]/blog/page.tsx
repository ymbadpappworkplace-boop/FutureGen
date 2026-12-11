import type { Metadata } from "next";
import Image from "next/image";
import technologyPhoto from "../../../../public/blog/technology.jpg";
import educationPhoto from "../../../../public/blog/education.jpg";
import communityPhoto from "../../../../public/blog/community.jpg";
import dhammaPhoto from "../../../../public/blog/dhamma.jpg";
import { posts, ui, type PostCategory } from "@/lib/content";
import { formatDate, getLang, href } from "@/lib/i18n";
import { BlogExplorer, categoryAccent, type PostCard } from "@/components/BlogExplorer";
import { Wheel } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

const mosaic: { cat: PostCategory; photo: typeof dhammaPhoto; className: string }[] = [
  { cat: "dhamma", photo: dhammaPhoto, className: "row-span-2" },
  { cat: "education", photo: educationPhoto, className: "" },
  { cat: "community", photo: communityPhoto, className: "" },
  { cat: "technology", photo: technologyPhoto, className: "col-span-2" },
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  return { title: ui.blog.title[lang], description: ui.blog.intro[lang] };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = ui.blog;
  // dates are formatted on the server so the client never has to guess locale output
  const cards: PostCard[] = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({
      slug: p.slug,
      url: href(lang, `/blog/${p.slug}`),
      category: p.category,
      title: p.title[lang],
      excerpt: p.excerpt[lang],
      dateLabel: formatDate(p.date, lang, { day: "numeric", month: "short", year: "numeric" }),
      readLabel: t.minRead[lang].replace("{n}", String(p.read)),
      seed: p.seed,
    }));
  const count = (c: PostCategory) => posts.filter((p) => p.category === c).length;

  return (
    <>
      <header className="relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px]" style={{ background: "radial-gradient(55% 75% at 30% 0%, var(--glow), transparent 72%)" }} />
        <Wheel className="spin-slow pointer-events-none absolute -left-24 top-24 h-72 w-72 text-lamp opacity-[0.06]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="display text-[2.75rem] sm:text-7xl">
              <span className="text-gradient">{t.title[lang]}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{t.intro[lang]}</p>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {mosaic.map(({ cat }) => (
                <div key={cat} className="surface relative overflow-hidden rounded-2xl px-4 py-3">
                  <span className="absolute inset-x-0 top-0 h-0.5" style={{ background: categoryAccent[cat] }} />
                  <p className="text-2xl font-bold tabular-nums">{count(cat)}</p>
                  <p className="text-sm text-muted">{t.cat[cat][lang]}</p>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="hidden sm:block">
            <div className="grid h-[26rem] grid-cols-2 grid-rows-[1fr_1fr_0.8fr] gap-3 lg:rotate-[1.5deg]">
              {mosaic.map(({ cat, photo, className }, i) => (
                <div key={cat} className={`group relative overflow-hidden rounded-3xl shadow-xl ${className}`}>
                  <Image src={photo} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" placeholder="blur" priority={i === 0} className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: categoryAccent[cat] }} />
                    {t.cat[cat][lang]}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </header>

      <div className="wrap pb-16">
        <BlogExplorer lang={lang} posts={cards} featured />
      </div>
    </>
  );
}
