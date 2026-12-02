import { Download } from "lucide-react";

interface DownloadLinkProps {
    url: string;
    text: string;
}

export default function DownloadLink({ url, text }: DownloadLinkProps) {
    return (
        <div className="text-primary flex items-center gap-2">
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
            >
                {text}
            </a>
            <Download size={15} />
        </div>
    );
}