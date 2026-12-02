import type { Metadata } from "next";
import { getSiteConfig } from "@/src/features/site-config/dal";
import LegalPageContent from "@/src/features/site-config/public/LegalPageContent";

export const metadata: Metadata = {
    title: "Mentions Légales | Les Foulées Avrillaises",
    description: "Mentions légales de l'association Les Foulées Avrillaises.",
};

export default async function MentionsLegalesPage() {
    const config = await getSiteConfig();

    return (
        <LegalPageContent
            title="Mentions légales"
            updatedAt={config?.updatedAt}
            htmlContent={config?.legalNotice}
        >
            <section>
                <h2>1. Édition du site</h2>
                <p>
                    Le présent site, accessible à l&apos;URL <strong>www.lesfouleesavrillaises.fr</strong>, est édité par :
                    <br /><br />
                    <strong>L&apos;association Les Foulées Avrillaises</strong>, enregistrée sous le numéro W491000000, ayant son siège social situé à :
                    <br />
                    Mairie d&apos;Avrillé, 1 Esplanade de l&apos;Hôtel de Ville, 49240 Avrillé.
                </p>
            </section>

            <section>
                <h2>2. Hébergement</h2>
                <p>
                    Le Site est hébergé par la société <strong>IONOS SE</strong>, situé au :
                    <br />
                    7 place de la Gare, BP 70109, 57200 Sarreguemines Cedex, France.
                </p>
            </section>

            <section>
                <h2>3. Directeur de publication</h2>
                <p>
                    Le Directeur de la publication du Site est le Président de l&apos;association Les Foulées Avrillaises.
                </p>
            </section>

            <section>
                <h2>4. Nous contacter</h2>
                <p>
                    Par téléphone : +33 (0)0 00 00 00 00<br />
                    Par email : contact@lesfouleesavrillaises.fr<br />
                    Par courrier : Mairie d&apos;Avrillé, 1 Esplanade de l&apos;Hôtel de Ville, 49240 Avrillé.
                </p>
            </section>

            <section>
                <h2>5. Propriété intellectuelle</h2>
                <p>
                    L&apos;ensemble de ce site relève de la législation française et internationale sur le droit d&apos;auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
                </p>
            </section>
        </LegalPageContent>
    );
}
