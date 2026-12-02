"use client"

import { useActionState, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Loader2, FileText } from "lucide-react"
import { cn } from "@/src/lib/utils"
import { createMembershipRequest } from "../memberships.actions"
import { Label } from "@/components/ui/Label"
import { Switch } from "@/components/ui/switch"
import { SearchUser } from "./SearchUser"
import { FileInput } from "@/components/ui/file-input"
import { BodyDetail, BodyP, Title3, Title4 } from "@/components/ui/typography"
import { toast } from "sonner"
import DownloadLink from "@/components/ui/DownloadLink"
import { Item, ItemContent, ItemMedia } from "@/components/ui/item"
import ErrorText from "@/components/common/feedback/ErrorText"



interface MembershipFormProps {
    userProfile: any;
    season: any
    initialData?: any;
}

const initialState = {
    message: "",
    success: false,
    errors: {}
}

export function MembershipForm({ userProfile, season, initialData }: MembershipFormProps) {

    const [state, action, pending] = useActionState(createMembershipRequest, initialState)
    const [membershipType, setMembershipType] = useState(initialData?.type || 'INDIVIDUAL')
    const [paymentMethod, setPaymentMethod] = useState(initialData?.paymentMethod || initialData?.payment?.method || "TRANSFER")

    const [hasLicense, setHasLicense] = useState(
        initialData ? !!initialData.ffaLicenseNumber : !!userProfile.ffaNumber
    );
    const [licenseSource, setLicenseSource] = useState<"RENEWAL" | "MUTATION">(
        initialData?.licenseType || "RENEWAL"
    );

    useEffect(() => {
        if (state?.errors?.medicalCertificate) {
            setHasLicense(false);
        }
    }, [state?.errors?.medicalCertificate]);

    useEffect(() => {
        if (!state?.message) return

        if (state.success) {
            toast.success(state.message)
        } else {
            toast.error(state.message || "Veuillez corriger les erreurs")
        }
    }, [state])

    const isInvitedPartner = initialData && !!initialData.partnerId;

    return (
        <form action={action} className="space-y-8 pb-10">

            {initialData?.id && <input type="hidden" name="membershipId" value={initialData.id} />}
            {hasLicense && <input type="hidden" name="licenseType" value={licenseSource} />}

            {!isInvitedPartner ? (
                <div className="space-y-4">
                    {initialData && (
                        <Title4 className='text-muted-foreground'>Modification de dossier</Title4>
                    )}
                    <Title4 className='text-muted-foreground'>1. Type d'adhésion</Title4>
                    {initialData && <ErrorText>Le type d'adhésion ne peut plus être modifié une fois la demande soumise!</ErrorText>}
                    <RadioGroup
                        name="type"
                        value={membershipType}
                        onValueChange={setMembershipType}
                        disabled={!!initialData}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full sm:w-md"
                    >
                        <div className="flex flex-row gap-2">
                            <RadioGroupItem value="INDIVIDUAL" id="t-indi" disabled={!!initialData} />
                            <Label htmlFor="t-indi" className={cn(membershipType === "INDIVIDUAL" && "text-primary")}>Individuel {season.priceStandard} €</Label>
                        </div>
                        <div className="flex flex-row gap-2">
                            <RadioGroupItem value="COUPLE" id="t-couple" disabled={!!initialData} />
                            <Label htmlFor="t-couple" className={cn(membershipType === "COUPLE" && "text-primary")}>Couple {season.priceCouple} €</Label>
                        </div>
                        <div className="flex flex-row gap-2">
                            <RadioGroupItem value="YOUNG" id="t-young" disabled={!!initialData} />
                            <Label htmlFor="t-young" className={cn(membershipType === "YOUNG" && "text-primary")}>Jeune -18 ans {season.priceYoung} €</Label>
                        </div>
                        <div className="flex flex-row gap-2">
                            <RadioGroupItem value="LICENSE_RUNNING" id="t-run" disabled={!!initialData} />
                            <Label htmlFor="t-run" className={cn(membershipType === "LICENSE_RUNNING" && "text-primary")}>Licence Running FFA {season.priceFfa} €</Label>
                        </div>
                    </RadioGroup>
                    {initialData && <input type="hidden" name="type" value={membershipType} />}
                    <FieldError errors={state?.errors?.type} />
                    {membershipType === "COUPLE" && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300 pt-4 space-y-3 border-t border-dashed mt-4">
                            <Label>Chercher votre conjoint(e) <span className="text-red-500">*</span></Label>
                            <p className="text-xs text-muted-foreground italic">Votre partenaire doit déjà avoir un compte sur le site.</p>

                            {initialData ? (
                                <div className="p-3 bg-accent border rounded-sm text-xs font-bold text-slate-500 w-full sm:w-xs">
                                    Partenaire déjà lié.
                                    <input type="hidden" name="partnerUserId" value={initialData.partnerId || initialData.partnerOf?.userId || "ALREADY_LINKED"} />
                                </div>
                            ) : (
                                <>
                                    <SearchUser />
                                    <FieldError errors={state?.errors?.partnerUserId} />
                                </>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    <Title4 className='text-muted-foreground'>1. Type d'adhésion</Title4>
                    <div>
                        <p className="text-sm font-bold text-primary uppercase">Offre Couple</p>
                        <BodyDetail>Adhésion groupée avec votre partenaire.</BodyDetail>
                        <input type="hidden" name="type" value="COUPLE" />
                        <input type="hidden" name="partnerUserId" value={initialData.partnerId || "ALREADY_LINKED"} />
                    </div>
                </div>
            )}

            <div className="space-y-4">
                <Title4 className='text-muted-foreground'>2. Infos & Licence</Title4>
                <div>
                    <div className="flex items-center justify-between gap-4 w-fit">
                        <div className="space-y-0.5">
                            <Label htmlFor="has-license-switch">Êtes-vous déjà licencié FFA ?</Label>
                            <BodyDetail>Renouvellement ou Mutation depuis un autre club.</BodyDetail>
                        </div>
                        <Switch
                            id="has-license-switch"
                            checked={hasLicense}
                            onCheckedChange={setHasLicense}
                            type="button"
                        />
                    </div>

                    {hasLicense ? (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-5 pt-4">
                            <div className="space-y-3">
                                <Label>Votre situation :</Label>
                                <RadioGroup
                                    value={licenseSource}
                                    onValueChange={(v) => setLicenseSource(v as "RENEWAL" | "MUTATION")}
                                    className="flex flex-col sm:flex-row gap-3"
                                >
                                    <div className="flex gap-2">
                                        <RadioGroupItem value="RENEWAL" id="src-renew" />
                                        <Label htmlFor="src-renew" className={cn(licenseSource === "RENEWAL" && "text-primary")}>Renouvellement</Label>
                                    </div>
                                    <div className="flex gap-2">
                                        <RadioGroupItem value="MUTATION" id="src-mut" />
                                        <Label htmlFor="src-mut" className={cn(licenseSource === "MUTATION" && "text-primary")}>Mutation (Autre club)</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div className="space-y-2 w-full sm:w-sm">
                                <Label htmlFor="ffa">Numéro de licence <span className="text-red-500">*</span></Label>
                                <Input
                                    id="ffa"
                                    name="ffa"
                                    placeholder="Votre n° de licence"
                                    defaultValue={initialData?.ffaLicenseNumber || userProfile.ffaNumber || ""}
                                    required={hasLicense}
                                />
                                <FieldError errors={state?.errors?.ffaLicenseNumber} />
                            </div>

                            {licenseSource === "MUTATION" && (
                                <div className="space-y-2 animate-in fade-in w-full sm:w-sm">
                                    <Label htmlFor="club">Ancien club <span className="text-red-500">*</span></Label>
                                    <Input
                                        id="club"
                                        name="club"
                                        placeholder="Nom du club précédent"
                                        defaultValue={initialData?.previousClub || ""}
                                        required={licenseSource === "MUTATION"}
                                    />
                                    <FieldError errors={state?.errors?.previousClub} />
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
                            {initialData?.certificateUrl && (
                                <InfoActionCard
                                    message="Attestation PPS déjà fournie"
                                    actionText="Consulter"
                                    actionHref={initialData.certificateUrl}
                                />
                            )}

                            <FileInput
                                id="medicalCertificate"
                                name="medicalCertificate"
                                accept=".pdf,image/*"
                                required={!hasLicense && !initialData?.certificateUrl}
                                label={`${initialData?.certificateUrl ? "Mettre à jour l'attestation PPS" : "Charger votre attestation PPS"}${!initialData?.certificateUrl ? " *" : ""}`}
                            />
                            <FieldError errors={state?.errors?.medicalCertificate} />
                        </div>
                    )}
                </div>
            </div>
            {/*passe to false after edit */}
            {isInvitedPartner ? (
                <div className="space-y-4 pt-2">
                    <Title4 className="text-muted-foreground">3. Règlement</Title4>
                    <div className="space-y-2">
                        <Label>Moyen de paiement</Label>
                        <Select name="paymentMethod" value={paymentMethod} onValueChange={setPaymentMethod}>
                            <SelectTrigger>
                                <SelectValue placeholder="Choisir..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="CHECK">Chèque</SelectItem>
                                <SelectItem value="TRANSFER">Virement Bancaire</SelectItem>
                            </SelectContent>
                        </Select>
                        <FieldError errors={state?.errors?.paymentMethod} />
                        {paymentMethod === "TRANSFER" && (
                            <InfoActionCard
                                className="mt-2"
                                message="Vous avez besoin de réaliser ce virement manuellement au RIB de l'association."
                                actionText="Télécharger le RIB"
                                actionHref="/rib.pdf"
                            />
                        )}
                    </div>
                </div>
            ) : (

                <input type="hidden" name="paymentMethod" value={initialData?.payment?.method || "TRANSFER"} />
            )}                <div className="pt-6">
                <Button type="submit" disabled={pending} className="w-full sm:w-auto">
                    {pending ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Traitement...</> : initialData ? "Mettre à jour ma demande" : "Soumettre mon adhésion"}
                </Button>

            </div>
        </form>
    )
}

function FieldError({ errors }: { errors?: string[] | string }) {
    if (!errors) return null
    return (
        <p className="text-xs text-red-500 font-bold italic">
            {Array.isArray(errors) ? errors[0] : errors}
        </p>
    )
}

function InfoActionCard({ message, actionText, actionHref, className }: { message: string, actionText: string, actionHref: string, className?: string }) {
    return (
        <Item className={className}>
            <ItemMedia>
                <FileText />
            </ItemMedia>
            <ItemContent>
                <BodyP>{message}</BodyP>
                <DownloadLink url={actionHref} text={actionText} />
            </ItemContent>
        </Item>
    );
}