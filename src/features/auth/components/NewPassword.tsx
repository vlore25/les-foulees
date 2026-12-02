import { verifyRecoveryToken } from "@/src/features/auth/auth.actions";
import ErrorCard from "@/components/common/feedback/ErrorCard";
import FouleesLogo from "@/components/common/logo/FouleesLogo";
import NewPasswordForm from "./forms/NewPasswordForm";

interface NewPasswordProps {
    token: string;
}

export default async function NewPassword({ token }: NewPasswordProps) {

    const existingToken = await verifyRecoveryToken(token);
    return (
        <>
            {!existingToken ? (
                <div className="flex flex-col items-center gap-8">
                    <FouleesLogo size={140} className="w-15 lg:w-35" />
                    <ErrorCard
                        title="Lien invalide"
                        message="Désolé, ce lien a expiré de récupération, n'existe pas, ou a déjà été utilisé."
                        link="/recuperation"
                        linkMessage="Demander un nouveau lien"
                    />
                </div>
            ) : (
                <NewPasswordForm token={token} />
            )}
        </>
    );
}