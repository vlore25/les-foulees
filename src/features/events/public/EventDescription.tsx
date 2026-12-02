import { Title2 } from "@/components/ui/typography";

interface EventDescriptionProps {
    description?: string | null;
}

export default function EventDescription({ description }: EventDescriptionProps) {
    if (!description) {
        return (
            <div className="space-y-4">
                <Title2 className="text-xl sm:text-2xl">À propos de l'événement</Title2>
                <p className="text-muted-foreground text-sm sm:text-base italic">
                    Aucune description fournie pour cet événement.
                </p>
            </div>
        );
    }

    const urlRegex = /(https?:\/\/[^\s]+|(?:www\.)?[a-zA-Z0-9.-]+\.(?:com|fr|net|org)(?:\/[^\s]*)?)/gi;
    const parts = description.split(urlRegex);

    return (
        <div className="space-y-4">
            <Title2 className="text-xl sm:text-2xl">À propos de l'événement</Title2>
            <p className="whitespace-pre-wrap text-foreground sm:text-lg font-medium leading-relaxed">
                {parts.map((part, i) => {
                    if (!part) return null;
                    const isUrl = /^(https?:\/\/[^\s]+|(?:www\.)?[a-zA-Z0-9.-]+\.(?:com|fr|net|org)(?:\/[^\s]*)?)$/i.test(part);
                    if (isUrl) {
                        const href = part.toLowerCase().startsWith("http") ? part : `https://${part}`;
                        return (
                            <a
                                key={i}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary underline underline-offset-4 font-semibold break-all hover:text-primary/80 transition-colors"
                            >
                                {part}
                            </a>
                        );
                    }
                    return part;
                })}
            </p>
        </div>
    );
}
