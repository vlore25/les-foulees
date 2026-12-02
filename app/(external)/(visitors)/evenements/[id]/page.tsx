import { notFound } from "next/navigation";
import Link from "next/link";
import { getEventById } from "@/src/features/events/dal";
import EventDetails from "@/src/features/events/public/EventDetails";
import { Container } from "@/components/ui/Container";
import { ReturnLink } from "@/components/ui/ReturnLink";
import { Button } from "@/components/ui/button";
import { BodyDetail } from "@/components/ui/typography";

type Params = Promise<{ id: string }>;

export default async function EventDetailsPage({ params }: { params: Params }) {
    const { id } = await params;
    const event = await getEventById(id);

    if (!event) {
        notFound();
    }

    return (
        <Container>
            <section className="flex flex-col space-y-4 mt-1">
                <div className="py-2">
                    <ReturnLink href="/evenements" text="aux événements" />
                </div>
                <EventDetails
                    event={event}
                    showParticipants={false}
                    action={
                        <div className="flex flex-col items-start gap-2">
                            <Button asChild className="w-full lg:w-auto">
                                <Link href="/contact">
                                    S&apos;inscrire au club
                                </Link>
                            </Button>
                            <BodyDetail>
                                L&apos;inscription aux événements est réservée aux membres du club.
                            </BodyDetail>
                        </div>
                    }
                />
            </section>
        </Container>
    );
}
