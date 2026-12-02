"use client";

import { useActionState, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { FileInput } from "@/components/ui/file-input";
import { BodyDescription, Title4 } from "@/components/ui/typography";
import { SearchAllUsers } from "./SearchAllUsers";
import { SearchUser } from "../public/SearchUser";
import { createManualMembershipAction } from "../memberships.actions";
import { toast } from "sonner";
import { Euro, Info, Loader2 } from "lucide-react";

interface SeasonInfo {
    id: string;
    name: string;
    priceStandard: number;
    priceCouple: number;
    priceYoung: number;
    priceFfa: number;
    isOpenForRegistration: boolean;
}

interface ManualMembershipFormProps {
    seasons: SeasonInfo[];
}

const initialState = {
    message: "",
    success: false,
    errors: {}
};

function getPrice(season: SeasonInfo | undefined, type: string) {
    if (!season) return 0;
    switch (type) {
        case "COUPLE": return season.priceCouple;
        case "YOUNG": return season.priceYoung;
        case "LICENSE_RUNNING": return season.priceFfa;
        default: return season.priceStandard;
    }
}

// --- COMPOSANT PRINCIPAL ---
export function ManualMembershipForm({ seasons }: ManualMembershipFormProps) {
    const router = useRouter();
    const [state, action, pending] = useActionState(createManualMembershipAction, initialState);

    const activeSeason = seasons.find(s => s.isOpenForRegistration) || seasons[0];
    const [selectedSeasonId, setSelectedSeasonId] = useState(activeSeason?.id || "");
    const [membershipType, setMembershipType] = useState<string>("INDIVIDUAL");
    const [amount, setAmount] = useState<string>("0");
    const [isAmountDirty, setIsAmountDirty] = useState(false);

    const [hasLicense, setHasLicense] = useState(false);
    const [partnerHasLicense, setPartnerHasLicense] = useState(false);

    // Auto-calculate the amount unless the admin typed their own
    useEffect(() => {
        if (isAmountDirty) return;
        const season = seasons.find(s => s.id === selectedSeasonId);
        if (season) setAmount(getPrice(season, membershipType).toString());
    }, [selectedSeasonId, membershipType, seasons, isAmountDirty]);

    // Toasts + redirect
    useEffect(() => {
        if (!state) return;

        if (state.success) {
            toast.success(state.message || "Adhésion manuelle créée avec succès !");
            router.push("/admin/adherants");
            router.refresh();
        } else if (state.message) {
            toast.error(state.message);
        }
    }, [state, router]);

    const selectedSeason = seasons.find(s => s.id === selectedSeasonId);

    return (
        <form action={action} encType="multipart/form-data" className="space-y-8 max-w-4xl pb-10" noValidate>
            <BodyDescription>
                Créer directement un dossier d'adhésion et son paiement associé pour un utilisateur.
            </BodyDescription>

            <div className="grid gap-6 md:grid-cols-2 px-2">

                {/* 1. Adhérent */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Adhérent</Title4>
                    <div className="space-y-2">
                        <FieldLabel>
                            Chercher un compte utilisateur <span className="text-red-500">*</span>
                        </FieldLabel>
                        <SearchAllUsers />
                        <FieldError error={state?.errors?.userId} />
                    </div>
                </article>

                {/* 2. Détails de l'adhésion */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Détails de l'adhésion</Title4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <SelectField
                            label="Saison de l'adhésion" required
                            name="seasonId" placeholder="Sélectionner la saison"
                            value={selectedSeasonId} onValueChange={setSelectedSeasonId}
                            error={state?.errors?.seasonId}
                            options={seasons.map(s => ({
                                value: s.id,
                                label: `Saison ${s.name}${s.isOpenForRegistration ? " (Active)" : ""}`,
                            }))}
                        />
                        <SelectField
                            label="Type d'adhésion" required
                            name="type" placeholder="Sélectionner le type"
                            value={membershipType} onValueChange={setMembershipType}
                            error={state?.errors?.type}
                            options={[
                                { value: "INDIVIDUAL", label: "Individuel" },
                                { value: "COUPLE", label: "Couple" },
                                { value: "YOUNG", label: "Jeune (-18 ans)" },
                                { value: "LICENSE_RUNNING", label: "Licence Running FFA" },
                            ]}
                        />
                    </div>
                </article>

                {/* Partenaire (Couple) */}
                {membershipType === "COUPLE" && (
                    <article className="md:col-span-2 space-y-4">
                        <Title4 className="text-muted-foreground mb-1">Conjoint / partenaire</Title4>
                        <div className="space-y-2">
                            <FieldLabel>
                                Chercher le conjoint / partenaire <span className="text-red-500">*</span>
                            </FieldLabel>
                            <p className="text-muted-foreground text-xs">
                                Un deuxième dossier d'adhésion Couple sera automatiquement créé pour ce partenaire.
                            </p>
                            <SearchUser />
                            <FieldError error={state?.errors?.partnerUserId} />
                        </div>

                        <LicenseSwitch
                            id="partner-has-license-switch"
                            label="Partenaire licencié FFA ?"
                            description="Cochez si le partenaire a déjà une licence active."
                            checked={partnerHasLicense}
                            onCheckedChange={setPartnerHasLicense}
                        />

                        {partnerHasLicense ? (
                            <div className="grid sm:grid-cols-2 gap-4">
                                <FormInput
                                    label="N° licence FFA du partenaire" name="partnerFfaLicenseNumber"
                                    placeholder="Ex: 1234567" error={state?.errors?.partnerFfaLicenseNumber}
                                />
                                <FormInput
                                    label="Club précédent du partenaire" name="partnerPreviousClub"
                                    placeholder="Nom du club" error={state?.errors?.partnerPreviousClub}
                                />
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <FileInput
                                    id="partnerMedicalCertificate"
                                    name="partnerMedicalCertificate"
                                    accept=".pdf,image/*"
                                    label="Attestation PPS du partenaire (Optionnel)"
                                />
                                <FieldError error={state?.errors?.partnerMedicalCertificate} />
                            </div>
                        )}
                    </article>
                )}

                {/* Dossier adhérent principal */}
                <article className="md:col-span-2 space-y-4">
                    <Title4 className="text-muted-foreground mb-1">Dossier de l'adhérent</Title4>

                    <LicenseSwitch
                        id="has-license-switch"
                        label="Licencié FFA ?"
                        description="Cochez si l'adhérent a déjà une licence active."
                        checked={hasLicense}
                        onCheckedChange={setHasLicense}
                    />

                    {hasLicense ? (
                        <div className="grid sm:grid-cols-2 gap-4">
                            <FormInput
                                label="Numéro de licence FFA" name="ffaLicenseNumber"
                                placeholder="Ex: 1234567" error={state?.errors?.ffaLicenseNumber}
                            />
                            <FormInput
                                label="Club précédent / mutation" name="previousClub"
                                placeholder="Nom du club" error={state?.errors?.previousClub}
                            />
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <FileInput
                                id="medicalCertificate"
                                name="medicalCertificate"
                                accept=".pdf,image/*"
                                label="Charger l'attestation PPS (Optionnel)"
                            />
                            <FieldError error={state?.errors?.medicalCertificate} />
                        </div>
                    )}
                </article>

                {/* 3. Règlement & cotisation */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Règlement & cotisation</Title4>
                    <div className="space-y-4">
                        <div className="grid sm:grid-cols-3 gap-4">
                            <SelectField
                                label="Moyen de règlement" required
                                name="paymentMethod" placeholder="Choisir..."
                                defaultValue="CASH" error={state?.errors?.paymentMethod}
                                options={[
                                    { value: "CASH", label: "Espèces" },
                                    { value: "CHECK", label: "Chèque" },
                                    { value: "TRANSFER", label: "Virement Bancaire" },
                                ]}
                            />
                            <SelectField
                                label="Statut du paiement" required
                                name="paymentStatus"
                                defaultValue="PAID" error={state?.errors?.paymentStatus}
                                options={[
                                    { value: "PAID", label: "Payé" },
                                    { value: "PENDING", label: "En attente" },
                                ]}
                            />
                            <SelectField
                                label="Statut de l'adhésion" required
                                name="membershipStatus"
                                defaultValue="VALIDATED" error={state?.errors?.membershipStatus}
                                options={[
                                    { value: "VALIDATED", label: "Validée (Actif)" },
                                    { value: "PENDING", label: "À vérifier (En attente)" },
                                ]}
                            />
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4 items-start">
                            <div className="relative">
                                <FormInput
                                    label="Montant de la cotisation (€)" name="amount" required
                                    type="number" step="0.01"
                                    value={amount}
                                    onChange={(e) => {
                                        setAmount(e.target.value);
                                        setIsAmountDirty(true);
                                    }}
                                    className="pl-9"
                                    error={state?.errors?.amount}
                                />
                                <Euro className="absolute left-3 top-7.5 w-4 h-4 text-muted-foreground pointer-events-none" />
                            </div>

                            {isAmountDirty && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsAmountDirty(false)}
                                    className="sm:mt-6 justify-self-start text-xs text-primary"
                                >
                                    Réinitialiser
                                </Button>
                            )}
                        </div>
                    </div>
                </article>
            </div>

            {/* ACTION BAR */}
            <div className="flex items-center justify-end gap-4 pt-4 sticky bottom-4">
                <p className="text-sm text-muted-foreground">
                    {selectedSeason?.name ? `Saison ${selectedSeason.name} · ` : ""}
                    <span className="font-semibold text-foreground">
                        {parseFloat(amount || "0").toFixed(2)} €
                    </span>
                </p>
                <Button type="submit" disabled={pending} className="min-w-37.5">
                    {pending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Création...
                        </>
                    ) : (
                        "Créer l'adhésion"
                    )}
                </Button>
            </div>
        </form>
    );
}

// --- COMPOSANTS UTILITAIRES ---

type ErrorValue = string[] | string | undefined;

function FieldError({ error }: { error?: ErrorValue }) {
    if (!error) return null;
    return <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>;
}

interface FormInputProps extends Omit<React.ComponentProps<"input">, "name"> {
    label: string;
    name: string;
    error?: ErrorValue;
}

function FormInput({ label, name, error, required, ...inputProps }: FormInputProps) {
    return (
        <div>
            <Field>
                <FieldLabel>
                    {label}
                    {required && <span className="text-red-500"> *</span>}
                </FieldLabel>
                <Input id={name} name={name} {...inputProps} />
            </Field>
            <FieldError error={error} />
        </div>
    );
}

interface SelectFieldProps {
    label: string;
    name: string;
    options: { value: string; label: string }[];
    placeholder?: string;
    required?: boolean;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    error?: ErrorValue;
}

function SelectField({ label, name, options, placeholder, required, error, ...selectProps }: SelectFieldProps) {
    return (
        <div>
            <FieldLabel>
                {label}
                {required && <span className="text-red-500"> *</span>}
            </FieldLabel>
            <Select name={name} {...selectProps}>
                <SelectTrigger className="w-full mt-1">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {options.map(o => (
                        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <FieldError error={error} />
        </div>
    );
}

interface LicenseSwitchProps {
    id: string;
    label: string;
    description: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

function LicenseSwitch({ id, label, description, checked, onCheckedChange }: LicenseSwitchProps) {
    return (
        <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
                <label htmlFor={id} className="text-sm font-medium">{label}</label>
                <p className="text-muted-foreground text-xs">{description}</p>
            </div>
            <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} type="button" />
        </div>
    );
}