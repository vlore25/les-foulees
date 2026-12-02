import { InscriptionFeature } from "@/src/features/auth/components/InscriptionFeature";
import { getSession } from "@/src/lib/session";
import { redirect } from "next/navigation";

type Params = Promise<{ token?: string }>;

export default async function InscriptionPage({ searchParams }: { searchParams: Params }) {
    const session = await getSession();

    if (session?.isAuth) {
        redirect('/espace-membre/annuaire');
    }

    const params = await searchParams;

    return (
        <InscriptionFeature token={params.token} />
    );
}