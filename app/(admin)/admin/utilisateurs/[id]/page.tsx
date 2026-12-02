import UserInfo from "@/src/features/users/admin/user-gestion/UserInfo";
import ErrorCard from "@/components/common/feedback/ErrorCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getUserDetailsAdmin } from "@/src/features/users/dal";
import PageContentAdmin from "@/components/common/PageContentAdmin";

// 1. CORRECTION ICI : Dans Next.js 15+, params doit être typé comme une Promesse
interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function UserDetailsPage({ params }: PageProps) {
    const { id } = await params;

    const user = await getUserDetailsAdmin(id);

    if (!user) {
        return (
            <ErrorCard
                title={"Utilisateur non trouvé"}
                message={""}
                link={"/admin/utilisateurs"}
                linkMessage={"Retour aux utilisateurs"}
            />
        )
    }

    return (
        <>
            <PageContentAdmin
                title="Informations du membre"
                returnUrl="/utilisateurs"
                returnName="aux utilisateurs"
            >
                <UserInfo user={user} />
            </PageContentAdmin>

        </>
    );
}