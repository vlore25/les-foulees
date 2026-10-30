import CustomLink from "@/components/ui/customlink";
import { BodyDescription, BodyP, Title2, Title3 } from "@/components/ui/typography";
import { getFeaturedEvent } from "@/src/features/events/dal";
import { dateFormat } from "@/src/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default async function FeaturedEvent() {
    const featuredEventData = await getFeaturedEvent();

    if (!featuredEventData) {
        return null;
    }

    const { id, title, imgUrl, description, dateStart, dateEnd } = featuredEventData;

    return (
        <section className="p-10 bg-primary">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
                    <div className="relative w-full lg:w-1/2 aspect-[16/9] rounded-xs overflow-hidden shrink-0">
                        <Image
                            src={imgUrl}
                            fill
                            alt={title}
                            className="object-cover"
                        />
                    </div>
                    <div className="flex flex-col gap-2 lg:w-1/2">
                        <Title2 className="text-primary-foreground">
                            À la une
                        </Title2>
                        <Title3 className="line-clamp-2 text-primary-foreground">
                            {title}
                        </Title3>
                        <div className="flex flex-row items-center gap-2 text-primary-foreground">
                            <BodyP className="text-primary-foreground ">{dateFormat(dateStart)}</BodyP>
                            {dateEnd && <BodyP className="text-primary-foreground ">- {dateFormat(dateStart)}</BodyP>}
                        </div>
                        <BodyDescription className="text-primary-foreground line-clamp-4">{description}</BodyDescription>
                        <CustomLink className="text-primary-foreground" text="En savoir plus" href={`/evenements/${id}`} />
                        <CustomLink className="text-primary-foreground" text="Voir tous les événements" href="/evenements" linkIcon={ArrowUpRight} />
                    </div>
                </div>
            </div>
        </section>
    );
}