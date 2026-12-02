import PageContentMembers from "@/components/common/PageContentMembers";
import { getEventsWithPhotos } from "@/src/features/events/dal";
import UserEventsGallery from "@/src/features/events/public/UserEventsGallery";

export default async function EventsPage() {

    const eventGalleryData = await getEventsWithPhotos()
    return (
        <PageContentMembers title="Galerie de photos"
        >
            <UserEventsGallery data={eventGalleryData} />
        </PageContentMembers>

    );

}