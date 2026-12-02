import { prisma } from "@/src/lib/prisma";
import { ManualMembershipForm } from "@/src/features/membership/admin/ManualMembershipForm";
import PageContentAdmin from "@/components/common/PageContentAdmin";

export default async function NouveauAdherantPage() {

    const seasons = await prisma.season.findMany({
        orderBy: { startDate: 'desc' },
        select: {
            id: true,
            name: true,
            priceStandard: true,
            priceCouple: true,
            priceYoung: true,
            priceFfa: true,
            isOpenForRegistration: true,
        }
    });

    return (
        <PageContentAdmin title="Nouvelle Adhésion" returnName="aux adhésions" returnUrl="/adherants">
            <ManualMembershipForm seasons={seasons} />
        </PageContentAdmin>
    );
}
