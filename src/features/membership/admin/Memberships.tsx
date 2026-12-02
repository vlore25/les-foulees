import { Badge } from "@/components/ui/badge";
import getAdhesions from "../dal";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import MembershipSimpleList from "./MembershipList";
import { prisma } from "@/src/lib/prisma";
import SeasonFilter from "./SeasonFilter";
import ExportButton from "./ExportButton";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import { Calendar, File, Plus, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import CustomLink from "@/components/ui/Customlink";
import MembershipList from "./MembershipList";

export default async function Memberships({
    searchParams
}: {
    searchParams: Promise<{ seasonId?: string }>
}) {

    const params = await searchParams;
    const urlSeasonId = params?.seasonId;

    // 2. Charger les saisons
    const allSeasons = await prisma.season.findMany({
        orderBy: { startDate: 'desc' },
        select: { id: true, name: true, isOpenForRegistration: true }
    });

    const activeSeason = allSeasons.find(s => s.isOpenForRegistration);

    // 3. Déterminer l'ID cible
    const targetSeasonId = urlSeasonId || activeSeason?.id || allSeasons[0]?.id;

    if (!targetSeasonId) return <EmptyCategory text="Aucune saison trouvée." emptyIcon={Calendar} />

    const currentSeason = allSeasons.find(s => s.id === targetSeasonId);

    // 4. Charger les données
    const [allMembers, toHandleMembers, validatedMembers] = await Promise.all([
        getAdhesions('ALL', targetSeasonId),
        getAdhesions('TO_HANDLE', targetSeasonId),
        getAdhesions('VALIDATED', targetSeasonId)
    ]);

    // 5. Configurer les onglets
    const tabConfig = [
        {
            key: 'TO_HANDLE',
            label: 'À vérifier',
            count: toHandleMembers.length,
            data: toHandleMembers,
        },
        {
            key: 'VALIDATED',
            label: 'Dossiers Validés',
            count: validatedMembers.length,
            data: validatedMembers,
        },
        {
            key: 'ALL',
            label: 'Tous les dossiers',
            count: allMembers.length,
            data: allMembers,
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between items-start gap-2">
                <SeasonFilter
                    seasons={allSeasons.map(s => ({ id: s.id, name: s.name, isOpenForRegistration: s.isOpenForRegistration }))}
                    currentSeasonId={targetSeasonId}
                />

                <div className="flex items-center justify-between w-full sm:gap-2 sm:justify-normal">
                    <CustomLink text="Ajouter manuellement" href="/admin/adherants/nouveau" linkIcon={PlusIcon} className="text-primary" />
                    <ExportButton
                        data={allMembers}
                        filename={`adherents_${currentSeason?.name || 'export'}`}
                    />
                </div>
            </div>
            <Tabs defaultValue="TO_HANDLE" className="gap-4 sm:max-w-lg" key={targetSeasonId}>
                <TabsList className="flex-col w-full sm:flex-row">
                    {tabConfig.map((tab) => (
                        <TabsTrigger key={tab.key} value={tab.key} className="w-full">
                            {tab.label} ({tab.count})
                        </TabsTrigger>
                    ))}
                </TabsList>
                {tabConfig.map((tab) => (
                    <TabsContent key={tab.key} value={tab.key} className="animate-in fade-in duration-300 w-full ">
                        {tab.data.length === 0 ? (
                            <EmptyCategory text={`Aucun dossier dans ${tab.label}`} emptyIcon={File} />
                        ) : (
                            <MembershipList memberships={tab.data} />
                        )}
                    </TabsContent>
                ))}
            </Tabs>
        </div >
    );
}