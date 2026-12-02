"use client";

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { SiGoogle } from "@icons-pack/react-simple-icons";
import { Calendar, ExternalLink, Image, Images } from "lucide-react";

import { EventsPhotos } from "../dal";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import { Title3, Title4 } from "@/components/ui/typography";

interface UserEventsGalleryProps {
    data: EventsPhotos[];
}

export default function UserEventsGallery({ data }: UserEventsGalleryProps) {
    const [selectedEventIndex, setSelectedEventIndex] = useState<number | null>(null);
    const [photoIndex, setPhotoIndex] = useState(0);

    if (!data || data.length === 0) {
        return (
            <EmptyCategory emptyIcon={Image} text="Aucune photo pour le moment." />
        );
    }

    const currentEvent = selectedEventIndex !== null ? data[selectedEventIndex] : null;
    const slides = currentEvent
        ? currentEvent.publicPhotos.map((photo) => ({
            src: photo.imgUrl,
            alt: currentEvent.title,
        }))
        : [];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.map((event, index) => {
                    const coverPhoto = event.publicPhotos[0];
                    if (!coverPhoto) return null;

                    const formattedDate = event.dateStart
                        ? new Date(event.dateStart).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })
                        : null;

                    return (
                        <div
                            key={event.id}
                            onClick={() => {
                                setSelectedEventIndex(index);
                                setPhotoIndex(0);
                            }}
                            className="group relative cursor-pointer overflow-hidden rounded-sm border transition-all duration-300 hover:shadow-md"
                        >
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                                <img
                                    src={coverPhoto.imgUrl}
                                    alt={event.title}
                                    className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />


                                <div className="absolute bottom-0 inset-x-0 p-3 text-white">
                                    {formattedDate && (
                                        <div className="flex items-center gap-1.5 text-md text-muted">
                                            <Calendar className="h-3.5 w-3.5" />
                                            <span>{formattedDate}</span>
                                        </div>
                                    )}
                                    <Title4 className="text-muted sm:text-xs">
                                        {event.title}
                                    </Title4>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <Lightbox
                open={selectedEventIndex !== null}
                close={() => setSelectedEventIndex(null)}
                index={photoIndex}
                slides={slides}
                plugins={[Thumbnails]}
                thumbnails={{
                    position: "bottom",
                    width: 120,
                    height: 80,
                    padding: 2,
                    gap: 12,
                }}
                toolbar={{
                    buttons: [
                        currentEvent?.googlePhotosLink ? (
                            <a
                                key="google-photos-link"
                                href={currentEvent.googlePhotosLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-xs font-medium text-muted bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-sm transition-colors mr-2"
                                title="Voir l'album complet sur Google Photos"
                            >
                                <SiGoogle className="h-3.5 w-3.5" />
                                <span>Album Google Photos</span>
                                <ExternalLink className="h-3 w-3 opacity-80" />
                            </a>
                        ) : null,
                        "close",
                    ],
                }}
                on={{
                    view: ({ index }) => setPhotoIndex(index),
                }}
            />
        </div>
    );
}
