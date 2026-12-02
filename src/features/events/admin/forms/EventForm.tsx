'use client'

import { useActionState, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { CalendarIcon, Loader2, MapPin, UploadCloud } from 'lucide-react'
import { cn, getAssetUrl } from '@/src/lib/utils'
import { BodyDetail, Title3, Title4 } from '@/components/ui/typography'
import ErrorText from '@/components/common/feedback/ErrorText'
import { toast } from 'sonner'
import { createEvent, updateEventAction } from '../../events.actions'
import type { EventFormState } from '@/src/lib/definitions'
import { Event } from '@/prisma/generated/client'
import DynamicListManager from './ParticipationManage'

interface EventFormProps {
    event?: Event | null
}

export default function EventForm({ event }: EventFormProps) {
    const actionToUse = event
        ? updateEventAction.bind(null, event.id)
        : createEvent

    const [state, action, pending] = useActionState<EventFormState, FormData>(
        actionToUse,
        undefined
    )
    const [isDirty, setIsDirty] = useState(false)
    const [previewUrl, setPreviewUrl] = useState<string | null>(
        event?.imgUrl ? getAssetUrl(event.imgUrl) : null
    )

    useEffect(() => {
        if (!state) return

        if (state.message?.includes('succès') || (!state.error && state.message)) {
            toast.success(state.message)
        } else if (state.message || state.error) {
            toast.error(state.message || "Veuillez corriger les erreurs")
        }
    }, [state])

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 4 * 1024 * 1024) {
                toast.error("L'image est trop volumineuse (maximum 4 Mo).")
                e.target.value = ""
                return
            }
            const url = URL.createObjectURL(file)
            setPreviewUrl(url)
            setIsDirty(true)
        }
    }

    const handleFormChange = () => {
        if (!isDirty) setIsDirty(true)
    }

    return (
        <form action={action} onChange={handleFormChange} className="space-y-8 max-w-4xl pb-10" noValidate>
            <div className="flex flex-col md:flex-row gap-4 md:items-start mb-8 justify-center sm:justify-start">
                <div className="relative group flex justify-center sm:justify-start">
                    <label className="cursor-pointer block relative">
                        <div className="w-44 h-28 sm:w-56 sm:h-32 overflow-hidden transition-all group-hover:border-primary/30 relative bg-muted flex items-center justify-center">
                            {previewUrl ? (
                                <img
                                    src={previewUrl}
                                    alt={event?.title || "Image de couverture"}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center text-primary/60 gap-1 p-2 text-center">
                                    <UploadCloud className="w-7 h-7" />
                                    <span className="text-xs font-medium">Ajouter une image</span>
                                </div>
                            )}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                                <BodyDetail className="text-white">Modifier</BodyDetail>
                            </div>
                        </div>
                        <input
                            type="file"
                            name="picture"
                            className="hidden"
                            onChange={handleFileChange}
                            accept="image/png, image/jpeg, image/webp"
                        />
                    </label>
                </div>
                <div className="space-y-1 text-center sm:text-start flex-1">
                    <Title4 className="text-md sm:text-lg lg:lg">
                        {event?.title || "Nouvel événement"}
                    </Title4>
                    <p className="text-muted-foreground text-sm">
                        {event?.location || "Lieu à définir"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2 italic">
                        Cliquez sur le visuel pour choisir l'image de couverture (JPG, PNG, WEBP, max 4 Mo).
                    </p>
                    {state?.error?.picture && (
                        <ErrorText>{state.error.picture[0]}</ErrorText>
                    )}
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 px-2">
                {/* INFORMATIONS GÉNÉRALES */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Informations Générales</Title4>
                    <div className="space-y-3">
                        <div className="grid md:grid-cols-3 gap-3">
                            <FormInput
                                label="Titre de l'événement"
                                name="title"
                                defaultValue={event?.title || ""}
                                placeholder="Ex: Trail de la Forêt"
                                error={state?.error?.title}
                            />
                            <FormInput
                                label="Lieu / Localisation"
                                name="location"
                                defaultValue={event?.location || ""}
                                placeholder="Ex: Avrillé, Maine-et-Loire"
                                error={state?.error?.location}
                                icon={<MapPin className="h-4 w-4 text-primary/40" />}
                            />
                            <div>
                                <EventTypeSelect
                                    name="eventtype"
                                    defaultValue={event?.type || ""}
                                    error={state?.error?.eventtype}
                                    onValueChange={() => setIsDirty(true)}
                                />
                            </div>
                        </div>
                    </div>
                </article>

                {/* DATES DE L'ÉVÉNEMENT */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Dates de l'événement</Title4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <EventDatePicker
                            label="Date de début"
                            name="dateStart"
                            defaultValue={event?.dateStart}
                            error={state?.error?.dateStart}
                            onDateChange={() => setIsDirty(true)}
                        />
                        <EventDatePicker
                            label="Date de fin (Optionnel)"
                            name="dateEnd"
                            defaultValue={event?.dateEnd}
                            error={state?.error?.dateEnd}
                            onDateChange={() => setIsDirty(true)}
                        />
                    </div>
                </article>

                {/* OPTIONS DE PARTICIPATION */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Options de participation</Title4>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <FieldLabel>Distances / Rôles</FieldLabel>
                            <div className="p-3 border border-border/60 rounded-sm bg-muted/20">
                                <DynamicListManager
                                    name="distances"
                                    placeholder="Ex: 10km, 5km, Bénévole"
                                    initialItems={event?.distances}
                                    onChange={() => setIsDirty(true)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <FieldLabel>Options de Repas</FieldLabel>
                            <div className="p-3 border border-border/60 rounded-sm bg-muted/20">
                                <DynamicListManager
                                    name="meals"
                                    placeholder="Ex: Repas samedi"
                                    initialItems={event?.meals}
                                    onChange={() => setIsDirty(true)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <FieldLabel>Options d'Hébergement</FieldLabel>
                            <div className="p-3 border border-border/60 rounded-sm bg-muted/20">
                                <DynamicListManager
                                    name="accommodations"
                                    placeholder="Ex: Nuit du 12"
                                    initialItems={event?.accommodations}
                                    onChange={() => setIsDirty(true)}
                                />
                            </div>
                        </div>
                    </div>
                </article>

                {/* DESCRIPTION */}
                <article className="md:col-span-2">
                    <Title4 className="text-muted-foreground mb-1">Description détaillée</Title4>
                    <div>
                        <Field>
                            <FieldLabel>Description</FieldLabel>
                            <Textarea
                                id="description"
                                name="description"
                                defaultValue={event?.description || ""}
                                placeholder="Décrivez l'événement, le programme, les modalités..."
                                className="min-h-30"
                            />
                        </Field>
                        {state?.error?.description && (
                            <p className="text-red-500 text-xs mt-1">{state.error.description[0]}</p>
                        )}
                    </div>
                </article>
            </div>

            {/* ACTION BAR */}
            <div className="flex justify-end pt-4 sticky bottom-4">
                <Button
                    type="submit"
                    disabled={pending || (event ? !isDirty : false)}
                    className="min-w-37.5"
                >
                    {pending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Enregistrement...
                        </>
                    ) : (
                        event ? "Enregistrer les modifications" : "Publier l'événement"
                    )}
                </Button>
            </div>
        </form>
    )
}


interface FormInputProps {
    label: string
    name: string
    defaultValue?: string
    error?: string[] | string
    placeholder?: string
    icon?: React.ReactNode
}

function FormInput({ label, name, defaultValue, error, placeholder, icon }: FormInputProps) {
    return (
        <div>
            <Field>
                <FieldLabel>{label}</FieldLabel>
                <div className="relative">
                    {icon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            {icon}
                        </div>
                    )}
                    <Input
                        id={name}
                        name={name}
                        defaultValue={defaultValue}
                        placeholder={placeholder}
                        className={cn(icon && "pl-9")}
                    />
                </div>
            </Field>
            {error && <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    )
}

function EventTypeSelect({
    name,
    defaultValue,
    error,
    onValueChange,
}: {
    name: string
    defaultValue?: string
    error?: string[] | string
    onValueChange?: (value: string) => void
}) {
    const [val, setVal] = useState(defaultValue || "")

    return (
        <div>
            <FieldLabel>Type d'activité</FieldLabel>
            <input type="hidden" name={name} value={val} />
            <Select
                defaultValue={defaultValue}
                onValueChange={(value) => {
                    setVal(value)
                    if (onValueChange) onValueChange(value)
                }}
            >
                <SelectTrigger className="w-full mt-1">
                    <SelectValue placeholder="Sélectionner un type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Sport</SelectLabel>
                        <SelectItem value="TRAIL">Trail</SelectItem>
                        <SelectItem value="COURSE_ROUTE">Course sur route</SelectItem>
                        <SelectItem value="ENTRAINEMENT">Entraînement</SelectItem>
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectGroup>
                        <SelectLabel>Association</SelectLabel>
                        <SelectItem value="VIE_DU_CLUB">Vie du club</SelectItem>
                        <SelectItem value="SORTIE">Sortie détente</SelectItem>
                        <SelectItem value="AUTRE">Autre</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            {error && <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    )
}

interface EventDatePickerProps {
    label: string
    name: string
    defaultValue?: Date | null
    error?: string[] | string
    onDateChange?: () => void
}

function EventDatePicker({ label, name, defaultValue, error, onDateChange }: EventDatePickerProps) {
    const [open, setOpen] = useState(false)
    const [date, setDate] = useState<Date | undefined>(
        defaultValue ? new Date(defaultValue) : undefined
    )

    const getNoonUtcString = (d: Date) => {
        return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0)).toISOString()
    }

    return (
        <div className="flex flex-col flex-1">
            <FieldLabel>{label}</FieldLabel>
            <input type="hidden" name={name} value={date ? getNoonUtcString(date) : ""} />
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        className={cn(
                            "bg-muted w-full justify-between text-left font-normal mt-1 hover:bg-accent hover:text-slate-900 hover:scale-100 transition-none",
                            !date && "text-muted-foreground"
                        )}
                    >
                        {date
                            ? date.toLocaleDateString("fr-FR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                                timeZone: "Europe/Paris",
                            })
                            : "Sélectionner une date"}
                        <CalendarIcon className="ml-2 h-4 w-4 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(d) => {
                            setDate(d)
                            setOpen(false)
                            if (onDateChange) onDateChange()
                        }}
                        autoFocus
                    />
                </PopoverContent>
            </Popover>
            {error && <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    )
}
