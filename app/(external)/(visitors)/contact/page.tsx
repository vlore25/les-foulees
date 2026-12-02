
import React from 'react';
import { Container } from '@/components/ui/Container';
import { MapPin, Mail, LucideIcon, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/PageComp/ContactPagComp/ContactForm';
import { SiFacebook } from '@icons-pack/react-simple-icons';
import { BodyP, Title1, Title4 } from '@/components/ui/typography';
import CustomLink from '@/components/ui/Customlink';
import { MapWrapper } from '@/components/PageComp/ContactPagComp/MapWrapper';



type ContactDetailItem = {
    icon: LucideIcon;
    title: string;
    content: React.ReactNode;
};

const CONTACT_DETAILS: ContactDetailItem[] = [
    {
        icon: MapPin,
        title: "Notre Adresse",
        content: (
            <address className="not-italic text-muted-foreground leading-relaxed">
                Stade Auguste Delaune<br />
                Rond Point du Général de Gaulle<br />
                49240 Avrillé
            </address>
        ),
    },
    {
        icon: Mail,
        title: "Email",
        content: (
            <CustomLink
                href="mailto:contact@lesfouleesavrillaises.fr"
                text="contact@lesfouleesavrillaises.fr"
                linkIcon={ArrowUpRight}
            />
        ),
    },
    {
        icon: SiFacebook,
        title: "Nous suivre",
        content: (
            <CustomLink
                href="https://www.facebook.com/groups/1248257145351513/"
                text="Facebook"
                linkIcon={ArrowUpRight}
            />
        ),
    },
];


const ContactInfoRow = ({ item }: { item: ContactDetailItem }) => (
    <div className="flex space-x-2 items-center justify-between sm:justify-start">
        <div>
            <Title4 className='text-primary'>{item.title}</Title4>
            {item.content}
        </div>
        <item.icon
            className="w-15 h-15 text-primary-200/80 -rotate-12 group-hover:rotate-0 transition-transform duration-700"
            aria-hidden="true"
        />
    </div>
);

export default function ContactPage() {
    return (
        <Container>
            <div className="mb-10 space-y-4">
                <Title1>Contactez-nous</Title1>
                <BodyP>
                    Que vous soyez débutant ou confirmé, n'hésitez pas à nous contacter pour obtenir plus d'informations sur le club, les entraînements ou les adhésions.
                </BodyP>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-8">
                    {CONTACT_DETAILS.map((detail, index) => (
                        <ContactInfoRow key={index} item={detail} />
                    ))}
                    <MapWrapper />
                </div>
                <div className="lg:col-span-2">
                    <ContactForm />
                </div>
            </div>
        </Container>
    );
}