"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FileInput } from "@/components/ui/file-input";
import { updateSiteConfigAction, upsertTrainingScheduleAction, deleteTrainingScheduleAction, uploadHeroImagesAction } from "../actions";
import { Loader2, Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";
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
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import { BodyP, Title4 } from "@/components/ui/typography";

// --- COMPOSANT PRINCIPAL ---
export function SiteConfigManager({ initialConfig, initialSchedules }: { initialConfig: any, initialSchedules: any[] }) {
    const [savingHero, setSavingHero] = useState(false);
    const [schedules, setSchedules] = useState(initialSchedules);
    const [savingScheduleId, setSavingScheduleId] = useState<string | null>(null);

    const handleSaveHero = async (formData: FormData) => {
        setSavingHero(true);
        const res = await uploadHeroImagesAction(formData);
        setSavingHero(false);
        if (res.success) {
            toast.success("Images mises à jour !");
            window.location.reload();
        } else {
            toast.error(res.message || "Erreur lors de l'upload.");
        }
    };

    const handleScheduleChange = (index: number, field: string, value: string) => {
        const newSchedules = [...schedules];
        newSchedules[index] = { ...newSchedules[index], [field]: value };
        setSchedules(newSchedules);
    };

    const handleSaveSchedule = async (schedule: any, index: number, formElement: HTMLFormElement) => {
        if (!schedule.day || !schedule.hour || !schedule.place) {
            toast.error("Veuillez remplir le jour, l'heure et le lieu.");
            return;
        }
        setSavingScheduleId(schedule.id || `temp-${index}`);

        const formData = new FormData(formElement);
        if (schedule.id) formData.append("id", schedule.id);
        formData.append("order", schedule.order?.toString() || index.toString());

        const res = await upsertTrainingScheduleAction(formData);
        if (res.success) {
            toast.success("Horaire sauvegardé avec succès !");
            // Refresh to get real IDs for new items
            if (!schedule.id) setTimeout(() => window.location.reload(), 1500);
        } else {
            toast.error("Erreur lors de la sauvegarde.");
        }
        setSavingScheduleId(null);
    };

    const handleDeleteSchedule = async (id: string, index: number) => {
        if (id) {
            await deleteTrainingScheduleAction(id);
        }
        setSchedules(schedules.filter((_, i) => i !== index));
        toast.success("Horaire supprimé.");
    };

    const handleAddSchedule = () => {
        setSchedules([...schedules, { day: "", hour: "", place: "", imgUrl: "", order: schedules.length }]);
    };

    return (
        <div>
            {/* HERO SECTION */}
            <article>
                <Title4 className="text-muted-foreground mb-1">Images d'accueil</Title4>
                <p className="text-muted-foreground text-xs mb-4">
                    Personnalisez les images de la page d'accueil.
                </p>

                <form action={handleSaveHero} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FileInput
                            name="heroDesktop"
                            accept="image/*"
                            label="Image Grand Écran (Desktop)"
                        />
                        <FileInput
                            name="heroMobile"
                            accept="image/*"
                            label="Image Téléphone (Mobile)"
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" disabled={savingHero} className="min-w-37.5">
                            {savingHero ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Enregistrement...
                                </>
                            ) : (
                                "Enregistrer les images"
                            )}
                        </Button>
                    </div>
                </form>
            </article>

            {/* SCHEDULES SECTION */}
            <article>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                        <Title4 className="text-muted-foreground">Horaires d'entraînement</Title4>
                        <p className="text-muted-foreground text-xs">
                            Ajoutez ou supprimez les créneaux d'entraînement proposés par le club.
                        </p>
                    </div>
                    <Button type="button" onClick={handleAddSchedule} variant="outline" size="sm">
                        <Plus className="w-4 h-4 mr-2" /> Ajouter un horaire
                    </Button>
                </div>

                <div className="space-y-6">
                    {schedules.map((schedule, index) => {
                        const isSaving = savingScheduleId === (schedule.id || `temp-${index}`);
                        return (
                            <form
                                key={schedule.id || index}
                                className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end last:pb-0"
                                onSubmit={(e) => { e.preventDefault(); handleSaveSchedule(schedule, index, e.currentTarget); }}
                            >
                                <div className="md:col-span-3">
                                    <FormInput
                                        label="Jour (ex: Mardi et jeudi)" name="day" required
                                        value={schedule.day}
                                        onChange={(e) => handleScheduleChange(index, "day", e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <FormInput
                                        label="Heures (ex: 18h30)" name="hour" required
                                        value={schedule.hour}
                                        onChange={(e) => handleScheduleChange(index, "hour", e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <FormInput
                                        label="Lieu (ex: Stade)" name="place" required
                                        value={schedule.place}
                                        onChange={(e) => handleScheduleChange(index, "place", e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <FileInput name="imgFile" accept="image/*" label="Nouvelle Image" />
                                </div>
                                <div className="md:col-span-1 flex gap-2">
                                    <Button
                                        type="submit"
                                        className="flex-1"
                                        disabled={isSaving}
                                        aria-label="Enregistrer l'horaire"
                                    >
                                        {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button type="button" variant="destructive" className="flex-1" aria-label="Supprimer l'horaire">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Supprimer cet horaire ?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Cette action supprimera définitivement cet horaire d'entraînement du site.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                                <AlertDialogAction
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleDeleteSchedule(schedule.id, index);
                                                    }}
                                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                >
                                                    Supprimer
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </form>
                        );
                    })}
                    {schedules.length === 0 && (
                        <BodyP className="text-muted-foreground text-sm">Aucun horaire configuré.</BodyP>
                    )}
                </div>
            </article>

            {/* TEXTES LEGAUX SECTION */}
            <article className="mt-6">
                <Title4 className="text-muted-foreground mb-1">Textes légaux</Title4>
                <p className="text-muted-foreground text-xs mb-4">
                    Gérez la politique de confidentialité et les mentions légales de l'association. Ces pages sont obligatoires et accessibles par tous les visiteurs.
                </p>

                <div className="space-y-4">
                    <LegalLink
                        title="Politique de confidentialité"
                        description="Explications sur la gestion des données, formulaires, RGPD."
                        href="/admin/parametres/confidentialite"
                    />
                    <LegalLink
                        title="Mentions légales"
                        description="Informations sur l'association (SIRET, Adresse) et l'hébergement."
                        href="/admin/parametres/mentions-legales"
                    />
                </div>
            </article>
        </div>
    );
}

// --- COMPOSANTS UTILITAIRES ---

interface FormInputProps extends React.ComponentProps<"input"> {
    label: string;
    name: string;
    error?: string[] | string;
}

function FormInput({ label, name, error, required, ...inputProps }: FormInputProps) {
    return (
        <div>
            <Field>
                <FieldLabel>
                    {label}
                    {required && <span className="text-red-500"> *</span>}
                </FieldLabel>
                <Input id={name} name={name} required={required} {...inputProps} />
            </Field>
            {error && <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    );
}

function LegalLink({ title, description, href }: { title: string; description: string; href: string }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 last:border-b-0 last:pb-0">
            <div>
                <p className="text-sm font-medium">{title}</p>
                <p className="text-muted-foreground text-xs mt-1">{description}</p>
            </div>
            <Button asChild variant="outline">
                <Link href={href}>Modifier</Link>
            </Button>
        </div>
    );
}