import PageContentMembers from "@/components/common/PageContentMembers";
import LegalDocsList from "@/src/features/docs/components/LegalDocsList";
import { getLegalDocs } from "@/src/features/docs/dal";

export default async function DocumentsPage() {
    const docsData = await getLegalDocs();
    return (
        <PageContentMembers
            title="Documents administratifs"
        >
            <LegalDocsList docs={docsData} />
        </PageContentMembers>
    );
}
