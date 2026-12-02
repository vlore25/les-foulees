import { ArrowRightIcon, Calendar, MapPin, Tag } from "lucide-react";
import { formatEventType, dateFormat } from "@/src/lib/utils";
import { BodyDescription } from "@/components/ui/typography";
import EventParticipantsModal from "../../../../components/ui/EventParticipantsModal";

export interface EventMetaData {
    id: string;
    dateStart: Date | null;
    dateEnd: Date | null;
    location: string | null;
    type: string | null;
    participantCount?: number;
}

interface EventMetaSectionProps {
    event: EventMetaData;
    showParticipants?: boolean;
}

export default function EventMetaSection({ event, showParticipants = true }: EventMetaSectionProps) {
    const formattedDate = dateFormat(event.dateStart);
    const formattedEndDate = event.dateEnd ? dateFormat(event.dateEnd) : null;

    return (
        <ul className="space-y-2">
            {/* Date */}
            <li className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary shrink-0" />
                <div className="flex items-center gap-1.5 flex-wrap">
                    <time
                        dateTime={event.dateStart ? new Date(event.dateStart).toISOString() : undefined}
                    >
                        <BodyDescription className="font-semibold">{formattedDate || "Date à venir"}</BodyDescription>
                    </time>
                    {formattedEndDate && formattedEndDate !== formattedDate && (
                        <>
                            <ArrowRightIcon size={12} />
                            <time dateTime={new Date(event.dateEnd!).toISOString()}>
                                <BodyDescription className="font-semibold">{formattedEndDate}</BodyDescription>
                            </time>
                        </>
                    )}
                </div>
            </li>

            {/* Location */}
            {event.location && (
                <li className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <BodyDescription className="font-semibold">{event.location}</BodyDescription>
                </li>
            )}

            {/* Type */}
            {event.type && (
                <li className="flex items-center gap-3">
                    <Tag className="w-5 h-5 text-primary shrink-0" />
                    <BodyDescription className="font-semibold">{formatEventType(event.type)}</BodyDescription>
                </li>
            )}

            {/* Participants Modal Trigger */}
            {showParticipants && (
                <li>
                    <EventParticipantsModal
                        eventId={event.id}
                        participantCount={event.participantCount}
                    />
                </li>
            )}
        </ul>
    );
}
