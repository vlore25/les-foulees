"use client"

import { useActionState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { FileInput } from "@/components/ui/file-input"
import { updatePPSCertificateAction } from "../memberships.actions"
import { Loader2 } from "lucide-react"
import ErrorText from "@/components/common/feedback/ErrorText"
import { toast } from "sonner"

interface UpdatePPSFormProps {
    currentCertificateUrl?: string | null;
}

const initialState = {
    message: "",
    success: false,
    errors: {}
}

export function UpdatePPSForm({ currentCertificateUrl }: UpdatePPSFormProps) {

    const [state, action, pending] = useActionState(updatePPSCertificateAction, initialState);

    useEffect(() => {
        if (!state?.message) return;

        if (state.success) toast.success(state.message)
        else toast.error(state.message)
    }, [state])

    return (
        <form action={action} className="space-y-6">
            <div className="space-y-2">
                <FileInput
                    id="medicalCertificate"
                    name="medicalCertificate"
                    accept=".pdf,image/*"
                    required
                    label={currentCertificateUrl ? "Sélectionner une nouvelle attestation PPS" : "Sélectionner votre attestation PPS *"}
                />
                {state?.errors?.medicalCertificate && (
                    <ErrorText>{state.errors.medicalCertificate[0]}</ErrorText>
                )}
            </div>
            <Button
                type="submit"
                disabled={pending}
                className="w-full sm:w-auto"
            >
                {pending ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Mise à jour en cours...
                    </>
                ) : (
                    "Mettre à jour l'attestation"
                )}
            </Button>
        </form>
    );
}
