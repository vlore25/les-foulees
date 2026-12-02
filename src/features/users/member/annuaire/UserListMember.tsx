"use client"

import { useState } from "react";
import { PublicUserList, PublicUserDetails } from "@/src/lib/dto";
import { Search, Mail, Phone, ChevronRight, User2 } from "lucide-react";
import { getAssetUrl } from "@/src/lib/utils";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getUserDetailsAction } from "../../user.action";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserName } from "@/components/ui/user-name";
import { BodyDetail, BodyP, Title3 } from "@/components/ui/typography";
import { Item, ItemContent, ItemMedia } from "@/components/ui/item";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";

export default function UserListMember({ initialUsers }: { initialUsers: PublicUserList[] }) {
    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState<PublicUserDetails | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const filteredUsers = initialUsers.filter(user =>
        user.status === "ACTIVE" &&
        (`${user.name} ${user.lastname}`.toLowerCase().includes(search.toLowerCase()))
    );

    const handleSeeMore = async (id: string) => {
        setIsLoading(true);
        const details = await getUserDetailsAction(id);
        setSelectedUser(details);
        setIsLoading(false);
    };

    return (
        <div className="space-y-6">
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Rechercher un membre..."
                    className="pl-10"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div>
                {filteredUsers.map((user) => (
                    <Dialog key={user.id}>
                        <DialogTrigger asChild>
                            <div
                                onClick={() => handleSeeMore(user.id)}
                                className="flex items-center justify-between p-4 hover:bg-accent transition-colors cursor-pointer text-left group"
                            >
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-10 w-10 border border-slate-100">
                                        <AvatarImage src={user.profileImageUrl ? getAssetUrl(user.profileImageUrl) : undefined} className="object-cover" />
                                        <AvatarFallback className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                                            {user.name[0]}{user.lastname[0]}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="text-slate-900 text-sm tracking-tight">
                                            <UserName name={user.name} lastname={user.lastname} />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-2 text-slate-400 group-hover:text-primary transition-colors">
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle asChild>
                                    <Title3>Profil</Title3>
                                </DialogTitle>
                            </DialogHeader>
                            {isLoading ? (
                                <div className="py-8 text-center text-slate-400 animate-pulse">Chargement...</div>
                            ) : selectedUser && (
                                <div className="space-y-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <Avatar className="h-14 w-14 border border-slate-200">
                                            <AvatarImage src={selectedUser.profileImageUrl ? getAssetUrl(selectedUser.profileImageUrl) : undefined} className="object-cover" />
                                            <AvatarFallback className="bg-slate-50 text-slate-500 text-lg font-bold uppercase">
                                                {selectedUser.name[0]}{selectedUser.lastname[0]}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <UserName name={selectedUser.name} lastname={selectedUser.lastname} />
                                            <BodyDetail>Inscrit le {selectedUser.createdAt}</BodyDetail>
                                        </div>
                                    </div>
                                    <div>
                                        <Item>
                                            <ItemMedia>
                                                <Mail />
                                            </ItemMedia>
                                            <ItemContent>
                                                <BodyP>{selectedUser.email || "Non partagé"}</BodyP>
                                            </ItemContent>
                                        </Item>
                                        <Item>
                                            <ItemMedia>
                                                <Phone />
                                            </ItemMedia>
                                            <ItemContent>
                                                <BodyP>{selectedUser.phone || "Non partagé"}</BodyP>
                                            </ItemContent>
                                        </Item>
                                    </div>
                                </div>
                            )}
                        </DialogContent>
                    </Dialog>
                ))}
            </div>

            {filteredUsers.length === 0 && (
                <EmptyCategory emptyIcon={User2} text="Aucun membre trouvé" />
            )}
        </div>
    );
}
