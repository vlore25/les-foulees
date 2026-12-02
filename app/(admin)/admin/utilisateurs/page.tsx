import PageContentAdmin from "@/components/common/PageContentAdmin";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminUsersList from "@/src/features/users/admin/user-gestion/AdminUsersList";
import { getAllUsersAdminList } from "@/src/features/users/dal";
import AdminInvitesList from "@/src/features/users/invite/AdminInvitesList";

export default async function UsersPage() {

  const users = await getAllUsersAdminList()
  //Tabs elements
  const tabsContent = [
    {
      name: 'Gestion de utilisateurs',
      value: 'user-gestion',
      content: (
        <AdminUsersList users={users} />
      )
    },
    {
      name: 'Inviter',
      value: 'invite',
      content: (
        <AdminInvitesList />
      )
    },
  ]
  return (
    <PageContentAdmin title="Gestion des utilisateurs">
      <Tabs defaultValue='user-gestion'>
        <TabsList>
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
          <TabsContent key={tab.value} value={tab.value}>
            {tab.content}
          </TabsContent>
        ))}
      </Tabs>
    </PageContentAdmin>
  );
}