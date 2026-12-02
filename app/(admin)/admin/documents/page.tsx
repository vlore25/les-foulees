import PageContentAdmin from "@/components/common/PageContentAdmin";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LegalDocForm from "@/src/features/docs/components/admin/LegalDocsForm";
import LegalDocsTable from "@/src/features/docs/components/admin/LegalDocsTable";

export default function documentsPage() {
    const tabsContent = [
        {
            name: "Gestion des documents",
            value: "docs-gestion",
            content: <LegalDocsTable />,
        },
        {
            name: "Ajouter un document",
            value: "doc-add",
            content: <LegalDocForm />,
        },
    ];

    return (
        <PageContentAdmin title="Gestion des documents administratifs">
            <Tabs defaultValue="docs-gestion" className="gap-4">
                <TabsList className="bg-background">
                    {tabsContent.map((tab) => (
                        <TabsTrigger key={tab.value} value={tab.value}>
                            {tab.name}
                        </TabsTrigger>
                    ))}
                </TabsList>
                {tabsContent.map((tab) => (
                    <TabsContent key={tab.value} value={tab.value}>
                        {tab.content}
                    </TabsContent>
                ))}
            </Tabs>
        </PageContentAdmin>
    );
}
