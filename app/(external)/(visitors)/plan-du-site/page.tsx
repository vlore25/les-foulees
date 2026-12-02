import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { BodyP, Title1, Title3 } from "@/components/ui/typography";
import CustomLink from "@/components/ui/Customlink";
import navItems, { navItemsFooter } from "@/components/layout/header/navigation/NavItems";

export const metadata: Metadata = {
    title: "Plan du site | Les Foulées Avrillaises",
    description: "Retrouvez l'ensemble des pages du site des Foulées Avrillaises.",
};

const SITEMAP_SECTIONS = [
    {
        id: "sitemap-visitors",
        title: "Visiteurs",
        links: [
            ...navItems,
            { title: "Connexion", href: "/login" },
        ],
    },
    {
        id: "sitemap-legal",
        title: "Informations légales",
        links: navItemsFooter,
    },
];

export default function PlanDuSitePage() {
    return (
        <Container>
            <div className="space-y-2 mb-10">
                <Title1>Plan du site</Title1>
                <BodyP>
                    Retrouvez l&apos;ensemble des pages du site des Foulées Avrillaises.
                </BodyP>
            </div>

            <div className="pt-6 border-t border-border/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {SITEMAP_SECTIONS.map((section) => (
                    <section key={section.id} className="flex flex-col gap-3" aria-labelledby={section.id}>
                        <Title3 id={section.id} className="text-primary">
                            {section.title}
                        </Title3>
                        <ul className="flex flex-col gap-2">
                            {section.links.map((link) => (
                                <li key={link.href}>
                                    <CustomLink href={link.href} text={link.title} />
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </Container>
    );
}
