import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { BodyP, Title1 } from "@/components/ui/typography";
import { dateFormat } from "@/src/lib/utils";

interface LegalPageContentProps {
    title: string;
    updatedAt?: Date | string | null;
    htmlContent?: string | null;
    children: ReactNode;
}

const LEGAL_PROSE_CLASSES =
    "max-w-none " +
    "[&_h1]:font-heading [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:text-title [&_h1]:mt-8 [&_h1]:mb-3 [&_h1:first-child]:mt-0 " +
    "[&_h2]:font-heading [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-extralight [&_h2]:tracking-wide [&_h2]:text-primary [&_h2]:mt-8 [&_h2]:mb-3 [&_h2:first-child]:mt-0 " +
    "[&_h3]:font-heading [&_h3]:text-lg [&_h3]:sm:text-xl [&_h3]:font-extralight [&_h3]:tracking-wide [&_h3]:text-title [&_h3]:mt-6 [&_h3]:mb-2 " +
    "[&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4 [&_p:last-child]:mb-0 " +
    "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-muted-foreground [&_ul]:space-y-2 [&_ul]:mb-4 " +
    "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:text-muted-foreground [&_ol]:space-y-2 [&_ol]:mb-4 " +
    "[&_strong]:text-foreground [&_strong]:font-semibold " +
    "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary/80";

export default function LegalPageContent({
    title,
    updatedAt,
    htmlContent,
    children,
}: LegalPageContentProps) {
    const hasDbContent = Boolean(htmlContent?.trim());

    return (
        <Container>
            <div className="space-y-2 mb-10">
                <Title1>{title}</Title1>
                <BodyP className="text-muted-foreground">
                    En vigueur au {updatedAt ? dateFormat(updatedAt) : "10 avril 2026"}
                </BodyP>
            </div>

            <article className="max-w-4xl pt-6 border-t border-border/40">
                {hasDbContent ? (
                    <div
                        className={LEGAL_PROSE_CLASSES}
                        dangerouslySetInnerHTML={{ __html: htmlContent as string }}
                    />
                ) : (
                    <div className={LEGAL_PROSE_CLASSES}>
                        {children}
                    </div>
                )}
            </article>
        </Container>
    );
}
