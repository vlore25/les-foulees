import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getLegalDocById } from "@/src/features/docs/dal";
import LegalDocForm from "@/src/features/docs/components/admin/LegalDocsForm";
import PageContentAdmin from "@/components/common/PageContentAdmin";

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditLegalDocPage({ params }: PageProps) {
    const { id } = await params;

    const legalDoc = await getLegalDocById(id);

    if (!legalDoc) {
        notFound();
    }

    return (
        <PageContentAdmin title="Modifier le document" returnName="aux documents" returnUrl="/documents">
            <LegalDocForm doc={legalDoc} />
        </PageContentAdmin>
    );
}