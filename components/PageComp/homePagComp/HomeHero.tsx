import Image from "next/image";
import { getSiteConfig } from "@/src/features/site-config/dal";

export default async function HomeHero() {
    const config = await getSiteConfig();

    return (
        <section className="relative flex flex-col w-full bg-background overflow-hidden">
            <div className="relative h-[75vh] md:h-[90vh] w-full overflow-hidden">

                {/* Images Mobile/Desktop */}
                <Image
                    src={config?.heroMobileUrl || "/images/home-hero-mobile.jpg"}
                    alt="Les Foulées Avrillaises en action"
                    fill
                    priority
                    className="object-cover object-center sm:hidden"
                    sizes="100vw"
                />
                <Image
                    src={config?.heroDesktopUrl || "/images/home-hero-desktop.jpg"}
                    alt="Les Foulées Avrillaises en action"
                    fill
                    priority
                    className="object-cover object-center hidden sm:block"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent sm:bg-gradient-to-r sm:from-black/70 sm:via-transparent" />


                <div className="absolute inset-0 flex flex-col justify-end pb-16 px-6 lg:pb-24 lg:px-40">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                        <article className="space-y-4">
                            <div className="inline-block text-white text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-tl-lg rounded-br-lg">
                                Association de course à pied
                            </div>

                            <h1 className="text-5xl lg:text-9xl font-black text-white uppercase italic leading-[0.85] tracking-tighter">
                                Les Foulées <br />
                                <span className="text-primary-400">Avrillaises</span>
                            </h1>

                            <p className="text-lg lg:text-3xl text-white/90 leading-relaxed max-w-xl font-medium border-l-4 border-primary-500 pl-4">
                                Le plaisir de courir ensemble
                            </p>
                        </article>
                    </div>
                </div>


            </div>
        </section>
    );
}