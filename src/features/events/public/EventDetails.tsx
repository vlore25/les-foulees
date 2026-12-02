import type { ReactNode } from "react";
import JoinEventButton from "./JointEventButton";
import { getAssetUrl, formatEventType } from "@/src/lib/utils";
import { Title2, BodyP } from "@/components/ui/typography";
import EventMetaSection, { EventMetaData } from "./EventMetaSection";
import EventDescription from "./EventDescription";
import { getEventWithParticipationStatusType } from "../dal";

export interface EventDetailsBase extends EventMetaData {
    title: string;
    imgUrl: string | null;
    description: string | null;
}

interface EventDetailsProps {
    event: EventDetailsBase | getEventWithParticipationStatusType;
    action?: ReactNode;
    showParticipants?: boolean;
}

function isMemberEvent(
    event: EventDetailsBase | getEventWithParticipationStatusType
): event is getEventWithParticipationStatusType {
    return "isParticipant" in event;
}

export default function EventDetails({
    event,
    action,
    showParticipants,
}: EventDetailsProps) {
    const isMember = isMemberEvent(event);
    const shouldShowParticipants = showParticipants ?? isMember;
    const resolvedAction =
        action !== undefined ? (
            action
        ) : isMember ? (
            <JoinEventButton
                eventId={event.id}
                dateStart={event.dateStart}
                eventType={event.type}
                isParticipant={event.isParticipant}
                distances={event.distances}
                meals={event.meals}
                accommodations={event.accommodations}
                userDistance={event.userDistance}
                userMeals={event.userMeals}
                userAccommodations={event.userAccommodations}
            />
        ) : null;

    return (
        <article className="space-y-8 sm:space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-7 xl:col-span-8 w-full">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-muted group">
                        <img
                            src={getAssetUrl(event.imgUrl)}
                            alt={event.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                        <div className="absolute bottom-0 inset-x-0 p-2 space-y-1">
                            {event.type && (
                                <BodyP className="text-muted font-semibold text-xs sm:text-sm capitalize tracking-wider">
                                    {formatEventType(event.type)}
                                </BodyP>
                            )}
                            <Title2 className="text-muted sm:text-2xl lg:text-3xl font-bold tracking-tight text-balance">
                                {event.title}
                            </Title2>
                        </div>
                    </div>
                </div>
                <aside className="lg:col-span-5 xl:col-span-4 w-full flex flex-col justify-between gap-6 lg:sticky lg:top-8">
                    <EventMetaSection event={event} showParticipants={shouldShowParticipants} />

                    {resolvedAction && (
                        <div className="pt-2">
                            {resolvedAction}
                        </div>
                    )}
                </aside>
            </div>
            <section className="max-w-4xl pt-4 border-t border-border/40">
                <EventDescription description={event.description} />
            </section>
        </article>
    );
}
