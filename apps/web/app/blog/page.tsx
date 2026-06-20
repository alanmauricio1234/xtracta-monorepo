// apps/web/app/blog/page.tsx
import { createClient } from "../../lib/supabase/server";
import { BlogHeader } from "./components/BlogHeader";
import { CategoryBar } from "./components/CategoryBar";
import { SocialFeaturedCard, SocialPostCard } from "./components/SocialCards";

export const metadata = {
  title: 'Blog ',
  description: 'Pasión por la contabilidad inteligente y la tecnología.',
};

// 👇 1. Avisamos que searchParams ahora es una Promesa
export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; buscar?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const now = new Date().toISOString();

  // 👇 2. EXTRAEMOS LA PROMESA (LA CLAVE DE TODO)
  const params = await searchParams;
  const currentCategory = params.categoria || "Todas";
  const currentSearch = params.buscar || "";

  // 3. Consulta base de posts (El inner join de categories es la magia)
  let query = supabase
    .from("posts")
    .select("id, title, summary, image_url, published_at, views, likes, shares, authors(name,username,avatar), categories!inner(name)")
    .eq('is_published', true)
    .lte('published_at', now) // 👈 LA REGLA DE ORO: Solo posts del pasado o presente
    .order("published_at", { ascending: false });

  // 4. Aplicamos los filtros exactos de Supabase
  if (currentCategory !== "Todas" && currentCategory !== "Likes") {
    query = query.eq('categories.name', currentCategory);
  }
  if (currentSearch) {
    query = query.ilike('title', `%${currentSearch}%`);
  }

  const { data: posts } = await query;
  const { data: categories } = await supabase.from("categories").select("id, name").order("name");

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 lg:px-0 max-w-7xl mx-auto">
      <BlogHeader defaultSearch={currentSearch} />
      <CategoryBar categories={categories || []} selectedCategory={currentCategory} isLoggedIn={!!user} />

      <section className="mt-8">
        {!posts || posts.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-2xl text-slate-400 italic">No encontramos resultados para tu búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => {
              if (index === 0) {
                return <SocialFeaturedCard key={post.id} post={post} user={user} />;
              }
              // Los demás son pequeños
              return <SocialPostCard key={post.id} post={post} user={user} />;
            })}
          </div>
        )}
      </section>
    </main>
  );
}