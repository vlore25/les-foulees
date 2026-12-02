import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Title4 } from "@/components/ui/typography";
import { Season } from "@/prisma/generated/client";
import { Archive, ClipboardClock } from "lucide-react";

type SeasonWithCount = Season & {
    _count: {
        memberships: number;
    };
};

interface SeasonListProps {
    archivedSeasons: SeasonWithCount[];
}

export default function SeasonList({ archivedSeasons }: SeasonListProps) {
    if (archivedSeasons.length === 0) {
        return (
            <EmptyCategory
                emptyIcon={ClipboardClock}
                text="Aucune saison archivée."
            />
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <Title4 className="text-muted-foreground">Historique des saisons</Title4>
            <div className="overflow-hidden rounded-sm border bg-background shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[40%]">Saison</TableHead>
                            <TableHead className="w-[40%]">Dates</TableHead>
                            <TableHead className="w-[20%] text-center">Adhérents</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {archivedSeasons.map((season) => (
                            <TableRow
                                key={season.id}
                                className="hover:bg-muted/50 transition-colors"
                            >
                                <TableCell className="font-medium">{season.name}</TableCell>
                                <TableCell className="text-muted-foreground">
                                    {season.startDate.toLocaleDateString("fr-FR")} -{" "}
                                    {season.endDate.toLocaleDateString("fr-FR")}
                                </TableCell>
                                <TableCell className="text-center">
                                    {season._count.memberships}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}