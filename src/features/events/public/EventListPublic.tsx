import { getAllEvents } from "../dal";
import EventsCardList from "./EventsCardList";

export default async function EventListPublic() {
    const events = await getAllEvents();

    return (
        <div>
            <EventsCardList events={events} />
        </div>

    );
}