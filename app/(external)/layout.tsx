import { Footer } from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";


export default function ExternalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="min-h-screen my-3">
        {children}
      </main>
      <Footer />
    </div>
  );
}