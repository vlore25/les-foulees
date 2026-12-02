import { Footer } from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";


export default function ELayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col">
            <main className="min-h-screen mt-10">
                {children}
            </main>
        </div>
    );
}