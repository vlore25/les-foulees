import PageContentMembers from "@/components/common/PageContentMembers";
import { getAllUsersPublicList } from "@/src/features/users/dal";
import UserListMember from "@/src/features/users/member/annuaire/UserListMember";
import { verifyValidatedMembership } from "@/src/lib/session";

export default async function annuaire() {

    await verifyValidatedMembership();

    const users = await getAllUsersPublicList();

    return (
        <PageContentMembers title="Annuaire des membres">
            <UserListMember initialUsers={users} />
        </PageContentMembers>
    );
}