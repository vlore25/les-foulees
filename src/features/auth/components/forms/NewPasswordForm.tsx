"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useActionState } from "react";
import { resetPassword } from "../../auth.actions";
import SuccesCard from "@/components/common/feedback/SuccesCard";
import ErrorBox from "../../../../../components/common/feedback/ErrorBox";
import { ReturnLink } from "@/components/ui/ReturnLink";
import FouleesLogo from "@/components/common/logo/FouleesLogo";
import { BodyDescription, Title4 } from "@/components/ui/typography";

interface NewPasswordFormProps {
    token: string
}

export default function NewPasswordForm({ token }: NewPasswordFormProps) {

    const [state, action, pending] = useActionState(resetPassword, undefined)

    if (state?.success) {
        return (
            <SuccesCard
                title=""
                message={state.message}
                link="/"
                linkMessage="Retour a l'accueil"
            />
        );
    }
    return (
        <div className='
            flex flex-col w-full max-w-md mx-auto my-10 shadow-md 
            rounded-none overflow-hidden lg:min-h-150
            relative
        '>
            <div className='flex flex-col items-center justify-center w-full p-4 py-6 lg:p-8 gap-6 relative'>
                <ReturnLink href='/' text={`à l'accueil`} className='self-start' />
                <div className="flex flex-col items-center gap-2 mt-4">
                    <FouleesLogo size={140} className="w-15 lg:w-35" />
                </div>
                <form action={action} className="w-full space-y-6" noValidate>
                    <div className="text-center">
                        <Title4>Nouveau mot de passe</Title4>
                        <BodyDescription>Choisissez un mot de passe sécurisé.</BodyDescription>
                    </div>
                    <div className='flex flex-col gap-4 w-full'>
                        <div className="flex-1">
                            <Field>
                                <FieldLabel>Mot de passe</FieldLabel>
                                <Input id="password" name="password" type="password" required />
                            </Field>
                            {state?.errors?.password && (
                                <p className="text-xs text-red-500 pl-1">{state.errors.password[0]}</p>
                            )}
                        </div>
                        <div className="flex-1">
                            <Field>
                                <FieldLabel>Confirmer</FieldLabel>
                                <Input id="confirmPassword" name="confirmPassword" type="password" required />
                            </Field>
                            {state?.errors?.confirmPassword && (
                                <p className="text-xs text-red-500 pl-1">{state.errors.confirmPassword[0]}</p>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <input type="hidden" name="token" value={token} />
                        <Button type='submit' className="w-full lg:w-auto" disabled={pending}>
                            {pending ? "Réinitialisation en cours..." : "Réinitialiser le mot de passe"}
                        </Button>
                        {state?.message && !state.success && (
                            <ErrorBox error={state.message} />
                        )}
                    </div>
                </form>
            </div>
        </div >
    )
} 