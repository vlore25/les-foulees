import PageContentAdmin from "@/components/common/PageContentAdmin";
import { Separator } from "@/components/ui/separator";
import AdminEventGallery from "@/src/features/events/admin/AdminEventsGallery";
import { AdminEventsGphotosLink } from "@/src/features/events/admin/AdminEventsGphotosLink";
import { getEventGallery } from "@/src/features/events/dal";
import { DynamicPageProps } from "@/src/types/page";
import { notFound } from "next/navigation";

export default async function eventsPhotoPage({ params }: DynamicPageProps) {

    const { id } = await params;

    const eventGalleryData = await getEventGallery(id);

    if (!eventGalleryData) {
        notFound();
    }

    return (
        <PageContentAdmin title={"Galerie: " + eventGalleryData.title} returnName="aux evenements" returnUrl="/evenements">
            <AdminEventsGphotosLink data={eventGalleryData} />
            <Separator />
            <AdminEventGallery eventId={eventGalleryData.id} existingPhotos={eventGalleryData.publicPhotos} />
        </PageContentAdmin >
    );
}