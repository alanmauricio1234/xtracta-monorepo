// apps/web/app/admin/page.tsx
import { createClient } from "../../lib/supabase/server";
import { AdminDashboardClient } from "./components/AdminDashboardClient";

export default async function AdminPage() {

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // El layout ya validó los accesos, aquí cargamos la interfaz de control cliente
  return <AdminDashboardClient user={user} />;
}