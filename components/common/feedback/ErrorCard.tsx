import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Title4 } from "@/components/ui/typography";
import Link from "next/link";

interface ErrorCardProps {
    title: string
    message: string
    link?: string
    linkMessage?: string
}
export default function ErrorCard({ title, message, link, linkMessage }: ErrorCardProps) {
    return (
        <div className="w-full max-w-md shadow-none rounded-none p-1 border-l-4 border-red-500 ">
            <Title4 className="text-red-500 text-center font-extralight sm:text-left">{title}</Title4>
            <div className="flex flex-col text-center space-y-2 sm:text-left">
                {message}
                {link &&
                    <Link href={link} className="text-sm font-semibold text-red-800 underline hover:text-red-900 hover:no-underline transition-all">{linkMessage}</Link>
                }
            </div>
        </div>
    );
}