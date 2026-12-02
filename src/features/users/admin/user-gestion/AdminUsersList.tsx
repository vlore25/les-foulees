"use client"

import { useState } from "react";
import { AdminUserList } from "@/src/lib/dto";
import { Search, Calendar, User2, Star, UserStar, UserX, UserCheck } from "lucide-react";
import { cn, getAssetUrl } from "@/src/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { UserRowActions } from "./UserRowActions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserName } from "@/components/ui/user-name";
import { useRouter } from "next/navigation";
import InputSearch from "@/components/ui/InputSearch";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import { BodyDetail } from "@/components/ui/typography";

export default function AdminUsersList({ users }: { users: AdminUserList[] }) {
    const [search, setSearch] = useState("");
    const router = useRouter();

    const filteredUsers = users.filter(user =>
        (`${user.name} ${user.lastname}`.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-6">
            <InputSearch
                placeholder="Rechercher un utilisateur"
                value={search}
                onChange={setSearch}
            />
            {filteredUsers.map((user) => (
                <div
                    key={user.id}
                    onClick={() => router.push(`/admin/utilisateurs/${user.id}`)}
                    className="flex items-center justify-between hover:bg-accent transition-colors cursor-pointer text-left group w-full lg:max-w-md"
                >
                    <div className="flex items-center gap-1.5">
                        <Avatar className="h-10 w-10 border border-slate-100">
                            <AvatarImage src={user.profileImageUrl ? getAssetUrl(user.profileImageUrl) : undefined} className="object-cover" />
                            <AvatarFallback className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                                {user.name[0]}{user.lastname[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <div className="text-slate-900 text-sm tracking-tight">
                                <UserName name={user.name} lastname={user.lastname} />
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={12} className="text-primary/50" />
                                <BodyDetail>Inscrit le {user.createdAt}</BodyDetail>
                            </div>
                        </div>
                        {user.role === "ADMIN" && (
                            <UserStar className="text-primary" size={20} />
                        )}
                        {user.status === "INACTIVE" && (
                            <UserX className="text-red-700" />
                        )}
                    </div>

                    <div
                        className="flex items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <UserRowActions userId={user.id} role={user.role} />
                    </div>
                </div>
            ))}
            {filteredUsers.length === 0 && (
                <EmptyCategory emptyIcon={User2} text="Aucun utilisateur trouvé" />
            )}
        </div>
    );
}
