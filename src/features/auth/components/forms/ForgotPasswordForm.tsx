"use client"

import { sendPasswordResetEmail } from "../../auth.actions";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useActionState } from "react";
import ErrorBox from "../../../../../components/common/feedback/ErrorBox";
import FouleesLogo from "@/components/common/logo/FouleesLogo";
import SuccesCard from "@/components/common/feedback/SuccesCard";
import { Label } from "@/components/ui/Label";
import ErrorText from "@/components/common/feedback/ErrorText";
import { ReturnLink } from "@/components/ui/ReturnLink";
import { BodyDescription, Title4 } from "@/components/ui/typography";

export default function ForgotPasswordForm() {

    const [state, action, pending] = useActionState(sendPasswordResetEmail, undefined);

    return (
        <main className='
            flex flex-col w-full max-w-md mx-auto my-10 shadow-xl
            rounded-none overflow-hidden lg:min-h-150
            relative
        '>
            <div className='flex flex-col items-center justify-center w-full p-4 py-6 lg:p-8 gap-6 relative'>
                <ReturnLink href='/login' text='à la connexion' className='self-start' />

                <div className="flex flex-col items-center gap-2 mt-4">
                    <FouleesLogo size={140} className="w-15 lg:w-25" />
                </div>

                {state?.success ? (
                    <SuccesCard
                        title=""
                        message={state.message}
                        link="/"
                        linkMessage="Retour a l'accueil"
                    />
                ) : (
                    <form action={action} className='w-full space-y-5' noValidate>
                        <div className="text-center space-y-2">
                            <Title4>Mot de passe oublié ?</Title4>
                            <BodyDescription>Entrez votre email. Vous recevrez un lien de réinitialisation valide pendant <strong>1 heure</strong>.</BodyDescription>
                        </div>

                        {state?.message && (
                            <ErrorBox error={state.message} />
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="credentials-email">Email</Label>
                            <InputGroup>
                                <InputGroupInput
                                    name="email"
                                    type="email"
                                    placeholder="votre@email.com"
                                    id="credentials-email"
                                    required
                                />
                                <InputGroupAddon>
                                    <UserCircle />
                                </InputGroupAddon>
                            </InputGroup>
                            {state?.errors?.email && (
                                <ErrorText>{state.errors.email[0]}</ErrorText>
                            )}
                        </div>

                        <div className="space-y-4 pt-2 flex justify-center">
                            <Button
                                type='submit'
                                disabled={pending}
                                className="w-full lg:w-auto"
                            >
                                {pending ? "Envoi en cours..." : "Envoyer le lien"}
                            </Button>
                        </div>
                    </form>
                )}
            </div>
        </main>
    );
}