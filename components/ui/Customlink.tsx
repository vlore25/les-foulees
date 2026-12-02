import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface CustomLinkProps {
    text?: string;
    href: string;
    linkIcon?: LucideIcon;
    className?: string;
    download?: boolean | string;
}

export default function CustomLink({
    text,
    href,
    className,
    linkIcon: LinkIcon,
    download
}: CustomLinkProps) {
    return (
        <div className={cn(
            "flex items-center gap-1",
            className)}>
            <Link
                href={href}
                download={download}
                className="hover:underline font-medium"
            >
                {text}
            </Link>
            {LinkIcon ? (
                <LinkIcon className="w-4 h-4 opacity-50 shrink-0" />
            ) : (
                <ArrowRight className="w-4 h-4 opacity-50 shrink-0" />
            )}
        </div>
    );
}