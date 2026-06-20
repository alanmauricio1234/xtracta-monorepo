// apps/web/app/blog/[id]/components/RelatedPostsServer.tsx
import { createClient } from "../../../../lib/supabase/server";
import { SocialPostCard } from "../../components/SocialCards"; // Reutilizamos las tarjetas que ya hicimos
import Link from "next/link";

export async function RelatedPostsServer({ currentPostId }: { currentPostId: string }) {
  const supabase = await createClient();

  // El servidor busca los últimos posts directamente, excluyendo el actual
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, summary, image_url, published_at, views, likes, shares, authors(name,username,avatar), categories(name)')
    .neq('id', currentPostId)
    .eq('is_published', true)
    .order('published_at', { ascending: false })
    .limit(3); // Mostramos 3 como en Odoo/Amazon para mantener un grid limpio

  if (!posts || posts.length === 0) return null;

  return (
    <section className="mt-20 md:mt-32 border-t border-slate-100 pt-16 md:pt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 leading-tight">
            Artículos relacionados
          </h2>
          <p className="text-slate-500 font-medium mt-2">
            Tendencias y guías que definen el sector contable hoy.
          </p>
        </div>
        <Link href="/blog" className="inline-flex items-center text-primary font-bold hover:underline transition-colors">
          Ver todo <span className="material-symbols-rounded ml-1">arrow_forward</span>
        </Link>
      </div>

      {/* Grid Server-Rendered perfecto para SEO */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post: any) => (
          <SocialPostCard key={post.id} post={post} user={post.authors?.[0]} />
        ))}
      </div>
    </section>
  );
}