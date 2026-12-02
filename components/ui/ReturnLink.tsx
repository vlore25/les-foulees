import { cn } from "@/src/lib/utils";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ReturnLinkProps {
    text?: string;
    href?: string;
    className?: string;
}

export function ReturnLink({ text, href = "#", className }: ReturnLinkProps) {
    return (
        <div className={cn("flex items-center gap-2 my-2", className)}>
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <Link href={href} className="hover:underline font-medium">
                {"Retour " + text}
            </Link>
        </div>
    );
}