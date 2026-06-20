// apps/web/hooks/services.comments.ts
import { createClientBrowser } from "@repo/db";

export interface Comment {
  id: string;
  content: string;
  post_id: string;
  user_id: string;
  parent_comment_id: string | null;
  created_at: string;
  users: {
    id: string;
    name: string;
    email: string;
    avatar_url: string;
  };
  replies?: Comment[];
}

export const commentsService = {
  async getCommentsByPost(postId: string): Promise<Comment[]> {
    const supabase = createClientBrowser();
    try {
      const { data, error } = await supabase
        .from("comments")
        .select(`id, content, post_id, user_id, parent_comment_id, created_at, users (id, name, email, avatar_url)`)
        .eq("post_id", postId)
        .order("created_at", { ascending: true });

      if (error) throw error;

      const allComments = (data || []).map((comment: any) => ({
        ...comment,
        users: Array.isArray(comment.users) ? comment.users[0] : comment.users,
        replies: [] as Comment[],
      })) as Comment[];

      const parents = allComments.filter((c) => !c.parent_comment_id);
      const replies = allComments.filter((c) => c.parent_comment_id);

      parents.forEach((parent) => {
        parent.replies = replies.filter((reply) => reply.parent_comment_id === parent.id);
      });

      return parents.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  async createComment(postId: string, userId: string, content: string, parentCommentId: string | null = null): Promise<Comment | null> {
    const supabase = createClientBrowser();
    try {
      const { data: newComment, error: insertError } = await supabase
        .from("comments")
        .insert({ post_id: postId, user_id: userId, content: content.trim(), parent_comment_id: parentCommentId })
        .select().single();

      if (insertError) throw insertError;

      const { data, error } = await supabase
        .from("comments")
        .select(`id, content, post_id, user_id, parent_comment_id, created_at, users!comments_user_id_fkey (id, name, email, avatar_url)`)
        .eq("id", newComment.id)
        .single();

      if (error) throw error;

      return {
        ...data,
        // Si no viene usuario, ponemos un objeto vacío de seguridad para que TS no llore
        users: Array.isArray(data.users) ? data.users[0] : (data.users || { id: '', name: 'Usuario', email: '', avatar_url: '' }),
      } as Comment; // 👈 EL CHALECO ANTIBALAS "as Comment"
    } catch (error) {
      console.error(error);
      return null;
    }
  }
};