import InviteForm from "@/src/features/users/invite/InviteForm";
import PageContentAdmin from "@/components/common/PageContentAdmin";

export default function InvitePage() {
    return (
        <PageContentAdmin
            title="Inviter un nouveau membre"
            returnUrl="/utilisateurs"
            returnName="à la gestion des utilisateurs"
        >
            <InviteForm />
        </PageContentAdmin>

    );
}
