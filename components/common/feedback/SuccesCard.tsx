import CustomLink from "@/components/ui/Customlink";
import { BodyP } from "@/components/ui/typography";
import { CircleCheck } from "lucide-react";
import { ReactNode } from "react";

interface SuccesCardProps {
    title: string | null | undefined;
    message: ReactNode | null | undefined;
    link?: string | null
    linkMessage?: string
}
export default function SuccesCard({ title, message, link, linkMessage }: SuccesCardProps) {
    return (
        <div className="w-full max-w-xs py-3 flex flex-col items-center text-center space-y-2 self-center">
            <div className="flex flex-row items-center gap-2 text-primary">
                <CircleCheck size={20} />
                <BodyP>{title}</BodyP>
            </div>
            <div className="flex flex-col">
                {message}
                {link &&
                    <CustomLink href={link} text={linkMessage} className="self-center text-primary" />
                }
            </div>
        </div>
    );
}