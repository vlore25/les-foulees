import * as React from "react";
import { Calendar, MapPin } from "lucide-react";
import { cn, getAssetUrl, formatEventType, dateFormat } from "@/src/lib/utils";
import { Title3, BodyP, BodyDescription } from "@/components/ui/typography";
import CustomLink from "@/components/ui/Customlink";

export interface EventCardData {
    id: string;
    title: string;
    type?: string | null;
    imgUrl?: string | null;
    dateStart?: string | Date | null;
    location?: string | null;
    description?: string | null;
}

export interface EventCardProps extends React.ComponentProps<"li"> {
    eventData?: EventCardData;
    /**
     * Custom footer slot to override or supplement the bottom action area.
     * Receives eventData as parameter if provided.
     */
    footer?: React.ReactNode | ((eventData?: EventCardData) => React.ReactNode);
    /**
     * Custom link/action href if using the default "En savoir plus" link.
     * Defaults to `/evenements/${eventData.id}`.
     */
    detailsHref?: string;
    /**
     * Label for the default details link. Defaults to "En savoir plus".
     */
    detailsLabel?: string;
}

export function EventCardHeader({
    imgUrl,
    title,
    type,
    className,
    children,
}: {
    imgUrl?: string | null;
    title?: string;
    type?: string | null;
    className?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className={cn("relative h-60 w-full overflow-hidden rounded-sm", className)}>
            <img
                src={getAssetUrl(imgUrl)}
                alt={title || "Illustration événement"}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-3 left-3">
                {type && <BodyP className="text-muted font-semibold">{formatEventType(type)}</BodyP>}
                {title && <Title3 className="text-muted">{title}</Title3>}
            </div>
            {children}
        </div>
    );
}

export function EventCardBody({
    className,
    children,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div className={cn("py-1 flex flex-col grow space-y-1", className)} {...props}>
            {children}
        </div>
    );
}

export function EventCardInfo({
    dateStart,
    location,
    className,
}: {
    dateStart?: string | Date | null;
    location?: string | null;
    className?: string;
}) {
    return (
        <ul className={cn("py-1", className)}>
            <li className="flex items-center gap-2 ">
                <Calendar size={15} className="shrink-0 font-semibold" />
                {dateStart ? (
                    <time dateTime={new Date(dateStart).toISOString()}>
                        <BodyDescription className="font-semibold">{dateFormat(dateStart)}</BodyDescription>
                    </time>
                ) : (
                    <BodyP>Date à venir</BodyP>
                )}
            </li>
            {location && (
                <li className="flex items-center gap-2">
                    <MapPin size={15} className="shrink-0 font-semibold" />
                    <BodyDescription className="font-semibold">{location}</BodyDescription>
                </li>
            )}
        </ul>
    );
}

export function EventCardFooter({
    className,
    children,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div className={cn(" flex items-center justify-end gap-3 pt-2", className)} {...props}>
            {children}
        </div>
    );
}

export function EventCardItem({
    eventData,
    footer,
    detailsHref,
    detailsLabel = "En savoir plus",
    className,
    children,
    ...props
}: EventCardProps) {
    // Compositional mode if children provided
    if (children) {
        return (
            <li className={cn("group flex flex-col h-full overflow-hidden", className)} {...props}>
                {children}
            </li>
        );
    }

    if (!eventData) return null;

    const { id, imgUrl, title, type, dateStart, location, description } = eventData;
    const finalHref = detailsHref ?? `/evenements/${id}`;

    return (
        <li className={cn("group flex flex-col h-full overflow-hidden", className)} {...props}>
            <EventCardHeader imgUrl={imgUrl} title={title} type={type} />
            <EventCardBody>
                <EventCardInfo dateStart={dateStart} location={location} />
                <BodyDescription className="line-clamp-4">
                    {description || "Aucune description disponible."}
                </BodyDescription>
                {footer ? (
                    typeof footer === "function" ? footer(eventData) : footer
                ) : (
                    <EventCardFooter>
                        <CustomLink href={finalHref} text={detailsLabel} className="text-primary" />
                    </EventCardFooter>
                )}
            </EventCardBody>
        </li>
    );
}

export const EventCard = EventCardItem;
export default EventCard;
