import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileText } from "lucide-react";
import LegalDocRowActions from "./LegalDocRowActions";
import { getLegalDocs, LegalDocItem } from "../../dal";
import DownloadLink from "@/components/ui/DownloadLink";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";

interface LegalDocsTableProps {
  docs?: LegalDocItem[];
}

export default async function LegalDocsTable({ docs: initialDocs }: LegalDocsTableProps = {}) {
  const docs = initialDocs ?? (await getLegalDocs());

  if (!docs || docs.length === 0) {
    return (
      <EmptyCategory
        emptyIcon={FileText}
        text="Aucun document administratif trouvé."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-sm border bg-background shadow-sm sm:max-w-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[45%]">Titre</TableHead>
            <TableHead className="w-[45%]">Fichier</TableHead>
            <TableHead className="w-[10%] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {docs.map((doc) => (
            <TableRow key={doc.id} className="hover:bg-muted/50 transition-colors">
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <span>{doc.title}</span>
                </div>
              </TableCell>
              <TableCell>
                {doc.Url ? (
                  <DownloadLink url={doc.Url} text="Télécharger" />
                ) : (
                  <span className="text-xs italic text-muted-foreground">
                    Non disponible
                  </span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <LegalDocRowActions docId={doc.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
