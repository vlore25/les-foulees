import { ReactNode } from "react";
import { Title1 } from "../ui/typography";
import { ReturnLink } from "../ui/ReturnLink";

interface PageContentAdminProps {
    title?: string;
    returnUrl?: string;
    returnName?: string;
    children: ReactNode;
}

export default function PageContentAdmin({ title, returnUrl, returnName, children }: PageContentAdminProps) {
    return (
        <section className="flex flex-col space-y-4 mt-1">
            <div className="py-2">
                {returnUrl && <ReturnLink href={"/admin" + returnUrl} text={returnName} />}
                <Title1 className="capitalize">{title}</Title1>
            </div>
            {children}
        </section>
    );
}


