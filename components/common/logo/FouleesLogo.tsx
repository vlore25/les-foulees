import Image from "next/image";
import Link from "next/link";

interface FouleesLogoProps {
    size?: number;
    className?: string;
}

const FouleesLogo = ({ size = 100, className }: FouleesLogoProps) => {
    return (
        <Link href="/">
            <Image
                width={300}
                height={100}
                style={{
                    width: size,
                    height: "auto",
                }}
                src="/logo/foulees-logo.png"
                alt="Les Foulées avrillaises logo"
                className={`h-auto w-auto ${className}`}
            />
        </Link>
    );
}

export default FouleesLogo;