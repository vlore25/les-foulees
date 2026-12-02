import { notFound } from "next/navigation";
import { getEventById } from "@/src/features/events/dal";
import EventForm from "@/src/features/events/admin/forms/EventForm";
import PageContentAdmin from "@/components/common/PageContentAdmin";
import { DynamicPageProps } from "@/src/types/page";


export default async function EditEventPage({ params }: DynamicPageProps) {
    const { id } = await params;

    const event = await getEventById(id);

    if (!event) {
        notFound();
    }

    return (
        <PageContentAdmin title="Modifier l'événement" returnName="aux événements" returnUrl="/evenements">
            <EventForm event={event} />
        </PageContentAdmin>
    );
}