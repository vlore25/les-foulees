import { getAllEvents } from "../../dal";
import AdminEventCard from "./AdminEventCard";

export default async function EventList() {

    const events = await getAllEvents({ includeParticipants: true });

    return (
        <div className="w-full">
            <AdminEventCard events={events} />
        </div>
    );
}