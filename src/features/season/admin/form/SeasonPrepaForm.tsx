"use client"

import { useActionState, useEffect, useRef, type ComponentProps } from "react"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import ErrorBox from "@/components/common/feedback/ErrorBox"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { BodyDescription, Title3, Title4 } from "@/components/ui/typography"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { generateNextSeason } from "../../season.actions"
import { NextSeasonResponse } from "../../dal"

interface SeasonPrepaFormProps {
    preview: NextSeasonResponse | null
}

// --- COMPOSANT PRINCIPAL ---
export default function SeasonPrepaForm({ preview }: SeasonPrepaFormProps) {
    const [state, action, pending] = useActionState(generateNextSeason, undefined)
    const formRef = useRef<HTMLFormElement>(null)

    useEffect(() => {
        if (!state) return

        if (state.success) {
            toast.success(state.message)
        } else {
            toast.error(state.message || "Veuillez corriger les erreurs")
        }
    }, [state])

    if (!preview?.success || !preview.data) {
        return <ErrorBox error="Erreur chargement prévisions." />
    }

    const { name, startDate, endDate, prices } = preview.data
    const start = startDate ? new Date(startDate) : null
    const end = endDate ? new Date(endDate) : null

    return (
        <form ref={formRef} action={action} className="space-y-4 max-w-4xl pb-10" noValidate>
            {/* EN-TÊTE */}
            <div className="space-y-4">
                <Title4 className="text-muted-foreground">Préparer la prochaine saison</Title4>
                <div>
                    <Title4>Saison {name}</Title4>
                    <BodyDescription>Le nom et les dates sont calculés automatiquement.</BodyDescription>
                </div>

            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Informations de la saison</Title4>
                    <div className="grid md:grid-cols-3 gap-3">

                        <FormInput
                            label="Date de début" name="startDateDisplay"
                            value={start ? start.toLocaleDateString("fr-FR") : ""}
                            readOnly className="bg-muted"
                        />
                        <FormInput
                            label="Date de fin" name="endDateDisplay"
                            value={end ? end.toLocaleDateString("fr-FR") : ""}
                            readOnly className="bg-muted"
                        />
                    </div>

                    {/* Valeurs réellement envoyées au serveur */}
                    {start && <input type="hidden" name="startDate" value={start.toISOString().split("T")[0]} />}
                    {end && <input type="hidden" name="endDate" value={end.toISOString().split("T")[0]} />}
                </article>

                {/* PRIX (éditables) */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Prix d&apos;adhésion (€)</Title4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <FormInput
                            label="Individuel" name="priceStandard" type="number" step="0.5"
                            defaultValue={prices.priceStandard}
                        />
                        <FormInput
                            label="Jeune" name="priceYoung" type="number" step="0.5"
                            defaultValue={prices.priceYoung}
                        />
                        <FormInput
                            label="Licence FFA" name="priceFfa" type="number" step="0.5"
                            defaultValue={prices.priceFfa}
                        />
                    </div>
                </article>
            </div>

            {/* ACTION BAR */}
            <div className="flex justify-end pt-4 sticky bottom-4">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button type="button" disabled={pending} className="min-w-37.5">
                            {pending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Enregistrement...
                                </>
                            ) : (
                                "Enregistrer la saison"
                            )}
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirmer la création de la saison ?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Vous êtes sur le point de créer la saison <strong>{name}</strong>.<br />
                                Les dates de début et de fin seront bloquées et ne pourront plus être modifiées après création.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => formRef.current?.requestSubmit()}
                                className="bg-primary text-primary-foreground hover:bg-primary/95"
                            >
                                Confirmer la création
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </form>
    )
}

// --- COMPOSANTS UTILITAIRES ---

interface FormInputProps extends ComponentProps<typeof Input> {
    label: string
    name: string
    error?: string[] | string
}

function FormInput({ label, name, error, ...inputProps }: FormInputProps) {
    return (
        <div>
            <Field>
                <FieldLabel>{label}</FieldLabel>
                <Input id={name} name={name} {...inputProps} />
            </Field>
            {error && <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    )
}