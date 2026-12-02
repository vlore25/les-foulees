import { FileText } from "lucide-react";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import { LegalDocItem } from "../dal";
import { BodyDescription, BodyDetail, Title4 } from "@/components/ui/typography";
import DownloadLink from "@/components/ui/DownloadLink";

interface LegalDocsListProps {
  docs?: LegalDocItem[];
}

export default async function LegalDocsList({ docs = [] }: LegalDocsListProps) {

  if (!docs || docs.length === 0) {
    return (
      <EmptyCategory
        emptyIcon={FileText}
        text="Aucun document disponible."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {docs.map((doc) => (
        <DocumentCard key={doc.id} doc={doc} />
      ))}
    </div>
  );
}

function DocumentCard({ doc }: { doc: LegalDocItem }) {
  return (
    <div className="h-full flex flex-col space-y-2">
      <div className="flex items-start justify-between gap-2">
        <Title4 className="text-muted-foreground">{doc.title}</Title4>
      </div>
      <BodyDescription>
        {doc.description || "Aucune description pour ce document."}
      </BodyDescription>
      <div className="mt-auto">
        {doc.Url ? (
          <DownloadLink url={doc.Url} text="Télécharger" />
        ) : (
          <BodyDetail>Indisponible</BodyDetail>
        )}
      </div>
    </div>
  );
}
