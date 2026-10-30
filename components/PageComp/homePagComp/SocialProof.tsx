import { BodyP, Title2, Title3 } from "@/components/ui/typography";
import { getEventsCountCurrentYear } from "@/src/features/events/dal";
import { getUsersCount } from "@/src/features/users/dal";
import { Cake, Calendars, Users } from "lucide-react";

export default async function SocialProof() {
    const eventsOfYears = await getEventsCountCurrentYear();
    const userCount = await getUsersCount();
    const clubYears = (new Date().getFullYear() - 2014);

    const socials = [
        {
            number: eventsOfYears,
            text: `Événements en ${new Date().getFullYear()}`,
            icon: Calendars,
            description: "Un calendrier rythmé tout au long de l'année avec des rassemblements, des courses et des moments conviviaux pour se retrouver et relever de nouveaux défis ensemble."
        },
        {
            number: userCount,
            text: "Membres Actifs",
            icon: Users,
            description: "Une communauté passionnée et soudée de tous niveaux, où l'entraide, le partage et la bonne humeur sont au cœur de chaque sortie."
        },
        {
            number: clubYears,
            text: "Années d'existence",
            icon: Cake,
            description: "Plus d'une décennie d'histoire, de passion partagée et d'ancrage local pour faire faire grandir l'association d'année en année."

        }
    ];

    return (
        <section>
            <Title2 className="mb-3 sm:mb-6 text-muted-foreground">
                L'association en quelques chiffres
            </Title2>
            <div className="flex flex-col gap-5">
                {socials.map((item) => {
                    const IconTag = item.icon;
                    return (
                        <article key={item.text} className="flex justify-between">
                            <div>
                                <Title3 className="text-primary">{item.number} {item.text}</Title3>
                                <BodyP>{item.description}</BodyP>
                            </div>
                            <IconTag
                                className="w-25 h-25 text-primary-300 -rotate-12 group-hover:rotate-0 transition-transform duration-700 self-center"
                                aria-hidden="true"
                            />
                        </article>
                    )
                })
                }
            </div>
        </section>
    );
}