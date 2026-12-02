import { verifyInvitationToken } from "../auth.actions";
import ErrorCard from "@/components/common/feedback/ErrorCard";
import RegistrationForm from "./forms/RegistrationForm";
import { BodyDescription, Title4 } from "@/components/ui/typography";

interface InscriptionFeatureProps {
  token: string | undefined;
}

export async function InscriptionFeature({ token }: InscriptionFeatureProps) {

  const invitation = token ? await verifyInvitationToken(token) : null;

  if (!invitation) {
    return (
      <ErrorCard
        title="Lien invalide"
        message="Désolé, cette invitation a expiré, n'existe pas, ou a déjà été utilisée."
        link="/"
        linkMessage="Veuillez demander une nouvelle invitation."
      />
    );
  }

  return (
    <div className='
            flex flex-col w-full max-w-xl mx-auto my-10 shadow-xl 
            rounded-none overflow-hidden
            relative
        '>
      <div className="flex flex-col gap-4 p-3 md:p-10">
        <div className="flex flex-col justify-center gap-1 md:justify-start text-center">
          <Title4 className="text-lg lg:text-xl"> Activation de votre espace adhérent</Title4>
          <BodyDescription>En créant votre compte, vous pourrez désormais accéder aux fonctionnalités réservées aux membres de l'association Les Foulées Avrillaises</BodyDescription>
        </div>
        <RegistrationForm email={invitation.email} token={invitation.token} />
      </div>
    </div>


  );
}