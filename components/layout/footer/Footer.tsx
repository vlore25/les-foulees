import FouleesLogo from "@/components/common/logo/FouleesLogo";
import { cn } from "@/src/lib/utils";
import navItems, { navItemsFooter, navItemsFooter2 } from "../header/navigation/NavItems";
import { SiFacebook } from '@icons-pack/react-simple-icons';
import Link from "next/link";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import { assoAdress } from "@/components/const/const";
import { BodyDescription, Title3, Title4 } from "@/components/ui/typography";
import CustomLink from "@/components/ui/Customlink";

interface Footer2Props {
  className?: string;
}

const social = [
  {
    title: "Facebook",
    icon: <SiFacebook size={24} />,
    href: "https://www.facebook.com/groups/1248257145351513/"
  },
];

const Footer = ({ className }: Footer2Props) => {
  return (
    <section className={cn("bg-primary  mt-10", className)}>
      <div className="container max-w-6xl mx-auto px-4">
        <footer className="flex flex-col text-center sm:text-start justify-between items-center sm:flex-row py-12 gap-8 sm:items-start">
          <div className="flex flex-col items-center sm:items-start">
            <FouleesLogo size={100} className="!w-[120px] lg:!w-[150px] mb-2" />
            <div className="text-sm space-y-1 mt-2 text-primary-foreground">
              <BodyDescription className="text-primary-foreground">{assoAdress.street}</BodyDescription>
              <BodyDescription className="text-primary-foreground">{assoAdress.codePostal} {assoAdress.city}</BodyDescription>
              <BodyDescription className="text-primary-foreground">{assoAdress.region}, {assoAdress.country}</BodyDescription>
            </div>
            <div className="mt-6">
              <Image
                src="/logo/avrille.png"
                alt="Ville d'Avrillé"
                width={120}
                height={70}
                className="opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
          {/*LIENS*/}
          <div className="flex flex-col items-center sm:items-start">
            <Title4 className="text-primary-foreground sm:mb-1">Liens utiles</Title4>
            <ul className="flex flex-col items-center sm:items-start sm:space-y-1">
              {navItems.map((item) => (
                <CustomLink key={item.title} href={item.href} text={item.title} className="text-primary-foreground text-center" />
              ))}
            </ul>
          </div>
          {/*SOCIAL*/}
          <div className="flex flex-col items-center sm:items-start">
            <Title4 className="text-primary-foreground sm:mb-1">Nous suivre</Title4>
            <ul>
              {social.map((item) => (
                <CustomLink key={item.title} href={item.href} text={item.title} linkIcon={SiFacebook} className="text-primary-foreground" />
              ))}
            </ul>
          </div>
        </footer>
        {/*SOCIAL*/}
        <div className="flex flex-col md:flex-row justify-between items-center py-8 gap-6">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navItemsFooter.map((item) => (
              <Link
                key={item.title}
                href={item.href}
              >
                <BodyDescription className="text-primary-foreground hover:underline">{item.title}</BodyDescription>
              </Link>
            ))}
          </nav>
          <div className="flex flex-col md:flex-row items-center gap-x-2 text-center">
            <BodyDescription className="text-primary-foreground">Copyright © 2026 Les Foulées Avrillaises</BodyDescription>
            <span className="hidden md:inline text-slate-300">|</span>
            <Link href={navItemsFooter2[1].href} className="text-primary-foreground">
              <BodyDescription className="text-primary-foreground hover:underline">Site par {navItemsFooter2[1].title}</BodyDescription>
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
};

export { Footer };