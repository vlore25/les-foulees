import HeaderUser from "@/components/layout/header/HeaderUser";
import { SidebarApp } from "@/components/layout/sidebar/Sidebar";
import { SidebarProvider } from "@/components/ui/side-bat";
import { getCurrentUser } from "@/src/features/users/dal";
import { verifySession } from "@/src/lib/session";
import { redirect } from "next/navigation";


export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await verifySession();
  const user = await getCurrentUser();

  if (user?.role !== 'ADMIN') {
    redirect('/espace-membre');
  }
  return (
    <SidebarProvider>
      <SidebarApp type="ADMIN" />
      <div className="min-h-screen bg-background w-full font-sans antialiased">
        <HeaderUser />
        <main className="bg-background px-2 md:p-2 lg:p-4 lg:px-10 max-w-6xl mb-20">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}