import { BodyP } from "@/components/ui/typography";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

interface SuccesCardProps {
    title: string | null | undefined;
    message: ReactNode | null | undefined;
    link?: string | null
    linkMessage?: string
}
export default function SuccesCard({ title, message, link, linkMessage }: SuccesCardProps) {
    return (
        <div className="w-full max-w-xs  border py-3 rounded-sm flex flex-col items-center text-center space-y-2">
            <div className="flex flex-row items-center">
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <BodyP className="text-primary text-center">{title}</BodyP>
            </div>
            <div className="flex flex-col text-center">
                {message}
                {link &&
                    <Link href={link} className="text-sm font-semibold text-green-800 underline hover:text-green-900 hover:no-underline transition-all">
                        {linkMessage}
                    </Link>}
            </div>
        </div>
    );
}