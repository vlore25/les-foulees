import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface CustomLinkProps {
    text: string;
    href: string;
    linkIcon?: LucideIcon;
    className?: string;
}

export default function CustomLink({ text, href, className, linkIcon: LinkIcon }: CustomLinkProps) {
    return (
        <div className={cn(
            "pt-2 mt-auto border-t border-primary/5 flex items-center gap-2",
            className)}>
            <Link href={href} className="hover:underline font-medium">
                {text}
            </Link>
            {LinkIcon ? (
                <LinkIcon className="w-5 h-5 opacity-50 shrink-0" />
            ) : (
                <ArrowRight className="w-5 h-5 opacity-50 shrink-0" />
            )}
        </div>
    );
}