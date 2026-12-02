import PageContentMembers from "@/components/common/PageContentMembers";
import { BodyP } from "@/components/ui/typography";
import { getAllEvents } from "@/src/features/events/dal";
import EventsListMembers from "@/src/features/events/public/EventsListMembers";

export default async function EventsPage() {

    const events = await getAllEvents();
    return (
        <PageContentMembers
            title="Événements"
        >
            <BodyP>
                Votre démarche ici permet uniquement d'informer les autres membres du club de votre présence (pour s'organiser, covoiturer, etc.).<br />
                Pour valider votre vraie inscription à l'épreuve : Veuillez utiliser le lien officiel présent dans le descriptif de l'événement.
            </BodyP>
            <EventsListMembers events={events} />
        </PageContentMembers >

    );

}