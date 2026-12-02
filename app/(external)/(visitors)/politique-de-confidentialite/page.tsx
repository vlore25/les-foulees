import type { Metadata } from "next";
import { getSiteConfig } from "@/src/features/site-config/dal";
import LegalPageContent from "@/src/features/site-config/public/LegalPageContent";

export const metadata: Metadata = {
    title: "Politique de Confidentialité | Les Foulées Avrillaises",
    description: "Politique de confidentialité et gestion des données de l'association Les Foulées Avrillaises.",
};

export default async function PolitiqueConfidentialitePage() {
    const config = await getSiteConfig();

    return (
        <LegalPageContent
            title="Politique de confidentialité"
            updatedAt={config?.updatedAt}
            htmlContent={config?.privacyPolicy}
        >
            <section>
                <h2>1. Introduction</h2>
                <p>
                    L&apos;association Les Foulées Avrillaises accorde une grande importance à la protection de vos données personnelles. Cette politique détaille comment nous collectons et traitons vos données sur notre Site.
                </p>
            </section>

            <section>
                <h2>2. Données collectées</h2>
                <p>
                    Dans le cadre de l&apos;utilisation du Site, nous collectons les données suivantes :
                </p>
                <ul>
                    <li><strong>Identité :</strong> Nom, prénom, genre, date de naissance.</li>
                    <li><strong>Contact :</strong> Adresse email, numéro de téléphone, adresse postale.</li>
                    <li><strong>Urgence :</strong> Nom et téléphone de la personne à prévenir en cas d&apos;accident.</li>
                    <li><strong>Technique :</strong> Cookies de session (essentiels) et cookies de mesure d&apos;audience (avec votre consentement).</li>
                </ul>
            </section>

            <section>
                <h2>3. Utilisation des Cookies</h2>
                <p>Nous utilisons deux types de cookies :</p>
                <div className="pl-4 space-y-4 border-l-2 border-primary/20 py-1 mb-4">
                    <div>
                        <strong className="block mb-1">A. Cookies essentiels (Session)</strong>
                        <p>Ces cookies sont indispensables pour rester connecté à votre espace membre. Ils ne peuvent pas être désactivés car le site ne fonctionnerait plus.</p>
                    </div>
                    <div>
                        <strong className="block mb-1">B. Cookies de mesure d&apos;audience (Trafic)</strong>
                        <p>Nous utilisons Google Tag Manager pour comprendre comment les visiteurs utilisent le site. Ces cookies ne sont activés que si vous cliquez sur &quot;Tout accepter&quot; dans le bandeau de cookies.</p>
                    </div>
                </div>
            </section>

            <section>
                <h2>4. Finalités du traitement</h2>
                <ul>
                    <li>Gestion de votre adhésion et accès à l&apos;espace membre.</li>
                    <li>Envoi de communications liées à l&apos;association.</li>
                    <li>Amélioration du site via l&apos;analyse du trafic.</li>
                </ul>
            </section>

            <section>
                <h2>5. Vos droits (RGPD)</h2>
                <p>
                    Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et de portabilité de vos données. Vous pouvez exercer ces droits en nous contactant à : <strong>contact@lesfouleesavrillaises.fr</strong>.
                </p>
            </section>
        </LegalPageContent>
    );
}
