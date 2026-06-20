// apps/web/app/blog/[id]/page.tsx
import { createClient } from "../../../lib/supabase/server";
import { notFound } from "next/navigation";
import { PostHeader } from "./components/PostHeader";
import { PostInteractive } from "./components/PostInteractive";
import { CommentsSection } from "./components/CommentsSection";
import { TableOfContents } from "./components/TableOfContents";
import { RelatedPostsServer } from "./components/RelatedPostsServer";
import { AnimatedImage } from "./components/AnimatedImage";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const supabase = await createClient();
    
    // Consulta ultrarrápida solo para el SEO
    const { data: post } = await supabase
      .from("posts")
      .select("title, summary, image_url")
      .eq("id", id)
      .single();

    if (!post) {
      return { title: 'Post no encontrado' };
    }

    // Retornamos el objeto de SEO perfecto
    return {
      title: post.title, // El layout se encargará de agregarle " | Xtracta"
      description: post.summary,
      openGraph: {
        title: post.title,
        description: post.summary,
        images: post.image_url ? [post.image_url] : [],
        type: 'article',
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.summary,
        images: post.image_url ? [post.image_url] : [],
      }
    };
  } catch (error) {
    // Si la base de datos falla, evitamos que la página se rompa
    return { title: 'Artículo' }; 
  }
}

export default async function SinglePostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: post, error } = await supabase
    .from("posts")
    .select("id, title, summary, content, image_url, published_at, read_time, authors(name, username, avatar), categories(name)")
    .eq("id", id).single();

  if (error || !post) notFound();

  // EXTRACCIÓN DE H2 PARA EL ÍNDICE
  const h2Regex = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  const toc: { id: string; title: string }[] = [];
  let match;
  let index = 0;
  const safeContent = post.content || '';
  while ((match = h2Regex.exec(safeContent)) !== null) {
    const rawTitle = match[1] ?? '';
    toc.push({ id: `seccion-${index}`, title: rawTitle.replace(/<[^>]+>/g, '').trim() });
    index++;
  }

  // INYECCIÓN DE IDS EN LOS H2
  let dynamicContent = safeContent;
  toc.forEach((item) => {
    dynamicContent = dynamicContent.replace(/<h2>/i, `<h2 id="${item.id}" style="scroll-margin-top: 120px;">`);
  });

  return (
    <main className="bg-white min-h-screen pt-20 md:pt-24 pb-20">
      {/* GRID MAESTRO DE 12 COLUMNAS */}
      <div className="max-w-7xl mx-auto px-4 md:px-0 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        
        {/* COLUMNA IZQUIERDA (9 columnas): Título y Artículo */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-12">
          <PostHeader post={post} />
          
          {/* Usamos el componente de cliente que creamos */}
          {post.image_url && (
            <AnimatedImage src={post.image_url} alt={post.title} />
          )}

          <PostInteractive post={{...post, content: dynamicContent}} user={user} />
          <CommentsSection postId={post.id} user={user} />
        </div>

        {/* COLUMNA DERECHA (3/4 columnas): Tabla de Contenidos */}
        <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
          <TableOfContents toc={toc} />
        </div>

      </div>

      {/* SECCIÓN INFERIOR: Relacionados (Ocupa todo el ancho) */}
      <div className="max-w-7xl mx-auto px-4 md:px-0 mt-20">
        <RelatedPostsServer currentPostId={post.id} />
      </div>
    </main>
  );
}