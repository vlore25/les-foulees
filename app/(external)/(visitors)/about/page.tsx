import { Container } from "@/components/ui/Container";
import { BodyP, Title1 } from "@/components/ui/typography";
import BureauMembers from "@/components/PageComp/AboutPageComp/BureauMembers";

export default function AboutPage() {
    return (
        <Container>
            <div className="space-y-2 mb-10">
                <Title1>À propos de l'association</Title1>
                <BodyP>
                    Courir pour le plaisir, dans une ambiance conviviale à Avrillé.
                </BodyP>
            </div>
            <BureauMembers />
        </Container>
    )
}