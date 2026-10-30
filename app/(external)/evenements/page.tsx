
import EventListVisitor from "@/components/PageComp/EventsPagComp/EventListVisiteur";
import { Container } from "@/components/ui/Container";
import { getAllEvents } from "@/src/features/events/dal";
import { BodyP, Title1 } from "@/components/ui/typography";

export default async function EventsVisitorPage() {
    // On utilise ton DAL existant pour récupérer tous les événements
    const events = await getAllEvents();
    return (
        <Container>
            <div className="space-y-2 mb-10">
                <Title1>Le calendrier des événements</Title1>
                <BodyP>
                    Retrouvez les rendez-vous passés et à venir des Foulées Avrillaises.
                </BodyP>
            </div>
            <EventListVisitor events={events} />
        </Container>
    );
}