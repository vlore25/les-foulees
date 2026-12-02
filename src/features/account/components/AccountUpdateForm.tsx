'use client'

import { useActionState, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Loader2, User } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'
import { cn, getAssetUrl } from '@/src/lib/utils'
import { updateProfile } from '../user.action'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@radix-ui/react-label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GetProfileType } from '../dal'
import { BodyDetail, Title3, Title4 } from '@/components/ui/typography'
import ErrorText from '@/components/common/feedback/ErrorText'
import { toast } from 'sonner'


interface ProfileFormProps {
    profileData: GetProfileType
}

// --- COMPOSANT PRINCIPAL ---
export const ProfileForm = ({ profileData }: ProfileFormProps) => {

    const { id, email, name,
        genre,
        lastname,
        profileImageUrl,
        birthdate,
        phone,
        address,
        zipCode,
        city,
        emergencyName,
        emergencyLastName,
        emergencyPhone,
        showPhoneDirectory,
        showEmailDirectory,
    } = profileData

    const [state, action, pending] = useActionState(updateProfile, undefined);
    const [isDirty, setIsDirty] = useState(false);

    const [showPhone, setShowPhone] = useState(showPhoneDirectory);
    const [showEmail, setShowEmail] = useState(showEmailDirectory);

    const [previewUrl, setPreviewUrl] = useState<string | null>(profileData.profileImageUrl ? getAssetUrl(profileData.profileImageUrl) : null);
    useEffect(() => {
        if (!state) return;

        if (state.success) {
            toast.success(state.message)
        } else {
            toast.error(state.message || "Veuillez corriger les erreurs")
        }
    }, [state])

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert("L'image est trop volumineuse (maximum 5 Mo).");
                e.target.value = "";
                return;
            }
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            setIsDirty(true);
        }
    };

    useEffect(() => {
        setShowPhone(showPhoneDirectory);
        setShowEmail(showEmailDirectory);
        setPreviewUrl(profileImageUrl ? getAssetUrl(profileImageUrl) : null);
    }, [showPhoneDirectory, showEmailDirectory, profileImageUrl]);

    const handleFormChange = () => {
        if (!isDirty) setIsDirty(true);
    };


    return (

        <form action={action} onChange={handleFormChange} className="space-y-8 max-w-4xl pb-10" noValidate>
            <div className="flex flex-col md:flex-row gap-4  md:items-start mb-8 justify-center sm:justify-start">
                {/*Avatar*/}
                <div className="relative group flex justify-center sm:justify-start">
                    <label className="cursor-pointer block relative">
                        <Avatar className="w-30 h-30 border-2 border-primary transition-all group-hover:border-primary/30">
                            {previewUrl && <AvatarImage src={previewUrl} className="object-cover" />}
                            <AvatarFallback className="text-2xl bg-primary/5 text-primary">
                                {name?.[0]}{lastname?.[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                            <BodyDetail className='text-muted'>Modifier</BodyDetail>
                        </div>
                        <input
                            type="file"
                            name="profileImage"
                            className="hidden"
                            onChange={handleFileChange}
                            accept="image/*"
                        />
                    </label>
                </div>
                <div className="space-y-1 text-center sm:text-start">
                    <Title3 className='text-md sm:text-lg lg:lg'>{name} {lastname}</Title3>
                    <p className="text-muted-foreground">{email}</p>

                    <p className="text-xs text-muted-foreground mt-2 italic">
                        Cliquez sur l'avatar pour modifier votre photo.
                    </p>
                    {state?.error?.profileImage &&
                        <ErrorText>{state?.error?.profileImage[0]}</ErrorText>
                    }
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 px-2">
                <article className='md:col-span-2'>
                    <Title4 className='text-muted-foreground mb-1'>Informations Personnelles</Title4>
                    <div className="space-y-2">
                        <div className="grid md:grid-cols-3 gap-3">
                            <FormInput
                                label="Prénom" name="name"
                                defaultValue={name} error={state?.error?.name}
                            />
                            <FormInput
                                label="Nom" name="lastname"
                                defaultValue={lastname} error={state?.error?.lastname}
                            />
                            <div>
                                <FieldLabel>Genre</FieldLabel>
                                <GenreSelect
                                    name="genre"
                                    defaultValue={genre || ''}
                                    onValueChange={() => setIsDirty(true)}
                                />
                                {state?.error?.genre && <p className="text-red-500 text-xs mt-1">{state?.error?.genre[0]}</p>}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <BirthDayPicker
                                name="birthdate"
                                defaultValue={birthdate}
                                onDateChange={() => setIsDirty(true)}
                            />
                            <FormInput
                                label="Téléphone" name="phone" placeholder="06..."
                                defaultValue={phone || ''} error={state?.error?.phone}
                            />
                        </div>
                    </div>
                </article>

                <article className='md:col-span-2'>
                    <Title4 className='text-muted-foreground mb-1'>Adresse</Title4>
                    <div className="space-y-4">
                        <FormInput
                            label="Numéro et nom de la rue" name="address"
                            defaultValue={address || ''} error={state?.error?.address}
                        />

                        <div className="grid grid-cols-3 gap-4">
                            <div className="col-span-1">
                                <FormInput
                                    label="Code postal" name="zipCode"
                                    defaultValue={zipCode || ''} error={state?.error?.zipCode}
                                />
                            </div>
                            <div className="col-span-2">
                                <FormInput
                                    label="Ville" name="city"
                                    defaultValue={city || ''} error={state?.error?.city}
                                />
                            </div>

                        </div>
                    </div>
                </article>

                <article className='md:col-span-2'>
                    <Title4 className='text-muted-foreground mb-1'>Contact d'urgence</Title4>
                    {(!emergencyName || !emergencyPhone) && (
                        <div>
                            <ErrorText>Pensez à renseigner un contact à prévenir !</ErrorText>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormInput
                            label="Prénom" name="emergencyName"
                            defaultValue={emergencyName || ''}
                        />
                        <FormInput
                            label="Nom" name="emergencyLastName"
                            defaultValue={emergencyLastName || ''}
                        />
                        <FormInput
                            label="Téléphone d'urgence" name="emergencyPhone"
                            defaultValue={emergencyPhone || ''} error={state?.error?.emergencyPhone}
                        />
                    </div>

                </article>
                <article className='space-y-2'>
                    <Title4 className='text-muted-foreground mb-1'>Annuaire des adhérents</Title4>
                    <p className="text-muted-foreground text-xs">Ces informations seront visibles uniquement par les membres connectés.</p>

                    <input type="hidden" name="showPhoneDirectory" value={showPhone ? 'on' : 'off'} />
                    <input type="hidden" name="showEmailDirectory" value={showEmail ? 'on' : 'off'} />

                    <div className="flex items-center gap-3">
                        <Checkbox
                            id="showPhoneDirectory"
                            checked={showPhone}
                            onCheckedChange={(checked) => {
                                setShowPhone(checked === true);
                                setIsDirty(true);
                            }}
                        />
                        <Label htmlFor="showPhoneDirectory">Diffuser mon téléphone</Label>
                    </div>

                    <div className="flex items-center gap-3">
                        <Checkbox
                            id="showEmailDirectory"
                            checked={showEmail}
                            onCheckedChange={(checked) => {
                                setShowEmail(checked === true);
                                setIsDirty(true);
                            }}
                        />
                        <Label htmlFor="showEmailDirectory">Diffuser mon Courriel</Label>
                    </div>
                </article>

            </div>

            {/* ACTION BAR */}
            <div className="flex justify-end pt-4 sticky bottom-4">
                <Button type="submit" disabled={pending || !isDirty} className="min-w-37.5">
                    {pending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Enregistrement...
                        </>
                    ) : (
                        "Enregistrer les modifications"
                    )}
                </Button>
            </div>
        </form >
    );
};

// --- COMPOSANTS UTILITAIRES ---

interface FormInputProps {
    label: string;
    name: string;
    defaultValue?: string;
    error?: string[] | string;
    placeholder?: string;
}

function FormInput({ label, name, defaultValue, error, placeholder }: FormInputProps) {
    return (
        <div>
            <Field>
                <FieldLabel>{label}</FieldLabel>
                <Input id={name} name={name} defaultValue={defaultValue} placeholder={placeholder} />
            </Field>
            {error && <p className="text-red-500 text-xs mt-1">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    )
}

function GenreSelect({ name, defaultValue, onValueChange }: { name: string, defaultValue?: string, onValueChange?: (value: string) => void }) {
    const [val, setVal] = useState(defaultValue || "");

    return (
        <>
            <input type="hidden" name={name} value={val} />
            <Select defaultValue={defaultValue} onValueChange={(value) => {
                setVal(value);
                if (onValueChange) onValueChange(value);
            }}>
                <SelectTrigger className="w-full mt-1">
                    <SelectValue placeholder="Indiquer votre genre" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Genre</SelectLabel>
                        <SelectItem value="FEMALE">Femme</SelectItem>
                        <SelectItem value="MALE">Homme</SelectItem>
                        <SelectItem value="OTHER">Autre</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </>
    );
}

interface BirthDayPickerProps {
    name: string;
    defaultValue?: Date | null;
    onDateChange?: () => void;
}

function BirthDayPicker({ name, defaultValue, onDateChange }: BirthDayPickerProps) {
    const [open, setOpen] = useState(false)
    const [date, setDate] = useState<Date | undefined>(defaultValue ? new Date(defaultValue) : undefined)

    return (
        <div className="flex flex-col flex-1">
            <FieldLabel>Date de naissance</FieldLabel>

            <input type="hidden" name={name} value={date ? date.toISOString() : ''} />

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        className={cn(
                            "bg-muted w-full justify-between text-left font-normal mt-1 hover:bg-accent hover:text-slate-900 hover:scale-100 transition-none",
                            !date && "text-muted-foreground"
                        )}
                    >
                        {date ? date.toLocaleDateString('fr-FR') : "Sélectionner une date"}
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
                            if (onDateChange) onDateChange();
                        }}
                        disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                        }
                        autoFocus
                        captionLayout="dropdown"
                        startMonth={new Date(1920, 0)}
                        toYear={new Date().getFullYear()}
                    />
                </PopoverContent>
            </Popover>
        </div>
    )
}