// app/admin/adherants/page.tsx
import PageContentAdmin from "@/components/common/PageContentAdmin";
import Memberships from "@/src/features/membership/admin/Memberships";

// Dans Next.js 15, searchParams est une Promise
export default async function adherantsPage({
  searchParams,
}: {
  searchParams: Promise<{ seasonId?: string }>;
}) {
  return (
    <PageContentAdmin title="Gestion d'adhésions">
      <Memberships searchParams={searchParams} />
    </PageContentAdmin>
  );
}