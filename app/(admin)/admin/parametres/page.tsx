import { getSiteConfig, getTrainingSchedules } from "@/src/features/site-config/dal";
import { SiteConfigManager } from "@/src/features/site-config/admin/SiteConfigManager";
import PageContentAdmin from "@/components/common/PageContentAdmin";

export const metadata = {
    title: "Paramètres du site | Admin",
};

export default async function AdminSiteConfigPage() {
    const config = await getSiteConfig();
    const schedules = await getTrainingSchedules();

    return (
        <PageContentAdmin title="Paramètres du site">
            <SiteConfigManager
                initialConfig={config}
                initialSchedules={schedules}
            />
        </PageContentAdmin>
    );
}
