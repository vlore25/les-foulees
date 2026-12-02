import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SeasonManager from "@/src/features/season/admin/SeasonManager";
import SeasonList from "@/src/features/season/admin/SeasonList";
import { getSeasonsData } from "@/src/features/season/dal";
import PageContentAdmin from "@/components/common/PageContentAdmin";

export default async function SeasonsPage() {

    const seasonData = await getSeasonsData()

    const tabsContent = [
        {
            name: "Gestionnaire de saison",
            value: 'manager',
            content: (
                <SeasonManager />
            )
        },
        {
            name: 'Historique des saisons',
            value: 'history',
            content: (
                <SeasonList archivedSeasons={seasonData.archivedSeasons} />
            )
        },
    ]

    return (
        <PageContentAdmin title="Saisons">
            <Tabs defaultValue='manager' className='gap-4'>
                <TabsList className='bg-background'>
                    {tabsContent.map(tab => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                        >
                            {tab.name}
                        </TabsTrigger>
                    ))}
                </TabsList>
                {tabsContent.map(tab => (
                    <TabsContent key={tab.value} value={tab.value} className="mt-4">
                        {tab.content}
                    </TabsContent>
                ))}
            </Tabs>
        </PageContentAdmin>
    );
}