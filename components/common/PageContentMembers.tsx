import { ReactNode } from "react";
import { Title1 } from "../ui/typography";
import { ReturnLink } from "../ui/ReturnLink";

interface PageContentMembersProps {
    title?: string;
    returnUrl?: string;
    returnName?: string;
    children: ReactNode;
}

export default function PageContentMembers({ title, returnUrl, returnName, children }: PageContentMembersProps) {
    return (
        <section className="flex flex-col space-y-4 mt-1">
            <div className="py-2">
                {returnUrl && <ReturnLink href={"/espace-membre" + returnUrl} text={returnName} />}
                <Title1 className="capitalize">{title}</Title1>
            </div>
            {children}
        </section>
    );
}


