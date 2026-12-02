"use client";

import { registerUser } from "@/src/features/auth/auth.actions";
import { Button } from "@/components/ui/button";
import { Fragment, useActionState, useState } from "react"; // Import useState
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  MapPin,
  Upload,
  User,
  UsersCollaboration,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/src/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { Label } from "@/components/ui/Label";
import ErrorText from "@/components/common/feedback/ErrorText";
import ErrorBox from "@/components/common/feedback/ErrorBox";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import SuccesCard from "@/components/common/feedback/SuccesCard";
import { BodyDescription, BodyDetail } from "@/components/ui/typography";

const STEPS = [
  {
    id: 0,
    title: "Identité",
    icon: User,
    fields: ["name", "lastname", "genre", "phone", "birthdate"],
  },
  {
    id: 1,
    title: "Adresse",
    icon: MapPin,
    fields: ["address", "zip-code", "city"]
  },
  {
    id: 2,
    title: "Contact d'urgence",
    icon: UsersCollaboration,
    fields: ["emergencyName", "emergencyLastName", "emergencyPhone"],
  },
  {
    id: 3,
    title: "Sécurité",
    icon: Lock,
    fields: ["password", "confirmPassword"]
  },
];

export default function RegistrationForm({
  email,
  token,
}: {
  email: string;
  token: string;
}) {
  const [state, action, pending] = useActionState(registerUser, undefined);
  const [currentStep, setCurrentStep] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  if (state?.success) {
    return (
      <SuccesCard title="Inscription réussie !" message="Votre compte a été créé avec succès." link="/login" linkMessage="Accéder à la connexion"></SuccesCard>
    );
  }

  const handleNext = () => {
    const currentFields = STEPS[currentStep].fields;
    let isValid = true;

    currentFields.forEach((fieldName) => {
      const input = document.querySelector(
        `[name="${fieldName}"]`,
      ) as HTMLInputElement;
      if (input && !input.checkValidity()) {
        input.reportValidity();
        isValid = false;
      }
    });

    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col space-y-8 lg:space-y-12">
      {/* md:pb-6 leaves room for the absolutely positioned labels */}
      <div className="flex items-center px-2 md:pb-6">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isDone = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <Fragment key={step.id}>
              {/* Circle + label */}
              <div className="relative flex flex-col items-center shrink-0">
                <div
                  className={cn(
                    "w-12 h-12 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                    isDone
                      ? "bg-primary border-primary text-white scale-90"
                      : isCurrent
                        ? "border-primary text-primary bg-white scale-110 shadow-lg shadow-primary/20"
                        : "border-slate-200 text-slate-400 bg-white",
                  )}
                >
                  {isDone ? (
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-3" />
                  ) : (
                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  )}
                </div>

                <BodyDescription
                  className={cn(
                    "hidden md:block absolute top-full mt-2 whitespace-nowrap transition-colors duration-300",
                    isCurrent ? "text-primary" : "text-slate-400",
                  )}
                >
                  {step.title}
                </BodyDescription>
              </div>

              {/* Connector between this circle and the next */}
              {index < STEPS.length - 1 && (
                <div className="relative flex-1 h-0.5 mx-1 sm:mx-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-primary transition-all duration-700 ease-in-out"
                    style={{ width: isDone ? "100%" : "0%" }}
                  />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {state?.message && !state.success && (
        <div className="mb-6">
          <ErrorBox error={state.message}></ErrorBox>
        </div>
      )}

      <form
        action={action}
        className="flex flex-col gap-8 "
        noValidate
        encType="multipart/form-data"
      >
        <input type="hidden" name="token" value={token} />

        {/* ÉTAPE 0 : IDENTITÉ */}
        <div
          className={cn(
            "space-y-6 animate-in fade-in slide-in-from-right-4 duration-500",
            currentStep === 0 ? "block" : "hidden",
          )}
        >
          <div className="flex sm:flex-col lg:flex-row justify-center ">
            <div className="flex flex-col items-center gap-4 self-center">
              <label className="cursor-pointer group relative">
                <Avatar className="w-28 h-28 border-2 border-primary-foreground shadow-md transition-all group-hover:scale-105 group-active:scale-95">
                  {previewUrl && (
                    <AvatarImage
                      src={previewUrl}
                      alt="Photo de profil"
                      className="object-cover"
                    />
                  )}
                  <AvatarFallback className="bg-secondary-background flex flex-col items-center justify-center">
                    <User className="w-10 h-10 text-primary" />
                    <BodyDescription className="text-primary">Photo de profil</BodyDescription>
                  </AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 flex items-center justify-center bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                  <div className="bg-primary text-white p-2 rounded-full shadow-lg">
                    <Upload className="w-4 h-4 stroke-3" />
                  </div>
                </div>
                <input
                  type="file"
                  name="profileImage"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
              <ErrorText>{state?.errors?.profileImage}</ErrorText>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="name"
              >
                Prénom
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="Ex: Jean"
                defaultValue={state?.fields?.name}
                required
              />
              <ErrorText>{state?.errors?.name}</ErrorText>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="lastname"
              >
                Nom de famille
              </Label>
              <Input
                id="lastname"
                name="lastname"
                placeholder="Ex: Dupont"
                defaultValue={state?.fields?.lastname}
                required
              />
              <ErrorText>{state?.errors?.lastname}</ErrorText>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor=""
              >
                Genre
              </Label>
              <GenreSelect
                genre="genre"
                initialValue={state?.fields?.genre}
              />
              <ErrorText>{state?.errors?.genre}</ErrorText>
            </div>
            <div>
              <BirthDayPicker
                name="birthdate"
                initialValue={state?.fields?.birthdate}
              />
              <ErrorText>{state?.errors?.birthdate}</ErrorText>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="phone"
              >
                Téléphone
              </Label>
              <Input
                id="phone"
                name="phone"
                placeholder="06 12 34 56 78"
                defaultValue={state?.fields?.phone}
                required
              />
              <ErrorText>{state?.errors?.phone}</ErrorText>
            </div>

          </div>
        </div>

        {/* ÉTAPE 1 : ADRESSE */}
        <div
          className={cn(
            "space-y-6 animate-in fade-in slide-in-from-right-4 duration-500",
            currentStep === 1 ? "block" : "hidden",
          )}
        >
          <div className="space-y-2">
            <Label htmlFor="address">Adresse postale</Label>
            <Input
              id="address"
              name="address"
              placeholder="N° et nom de votre rue"
              defaultValue={state?.fields?.address}
              required
            />
            <ErrorText>{state?.errors?.address}</ErrorText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1 space-y-2">
              <Label htmlFor="zip-code">Code postal</Label>
              <Input
                id="zip-code"
                name="zip-code"
                placeholder="Ex: 49240"
                defaultValue={state?.fields?.zipCode}
                required
              />
              <ErrorText>{state?.errors?.zipCode}</ErrorText>
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="city">Ville</Label>
              <Input
                id="city"
                name="city"
                placeholder="Ex: Avrillé"
                defaultValue={state?.fields?.city}
                required
              />
              <ErrorText>{state?.errors?.city}</ErrorText>
            </div>
          </div>
        </div>

        {/* ÉTAPE 2 : CONTACT D'URGENCE */}
        <div
          className={cn(
            "space-y-6 animate-in fade-in slide-in-from-right-4 duration-500",
            currentStep === 2 ? "block" : "hidden",
          )}
        >
          <div className="space-y-1">
            <BodyDescription>
              Cette personne sera contactée uniquement en cas de problème de santé ou
              d&apos;accident. Merci de vous assurer qu&apos;elle est d&apos;accord
              pour figurer ici.
            </BodyDescription>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyName">Prénom du contact</Label>
              <Input
                id="emergencyName"
                name="emergencyName"
                placeholder="Ex: Marie"
                defaultValue={state?.fields?.emergencyName}
                required
              />
              <ErrorText>{state?.errors?.emergencyName}</ErrorText>
            </div>

            <div className="space-y-2">
              <Label htmlFor="emergencyLastName">Nom du contact</Label>
              <Input
                id="emergencyLastName"
                name="emergencyLastName"
                placeholder="Ex: Dupont"
                defaultValue={state?.fields?.emergencyLastName}
                required
              />
              <ErrorText>{state?.errors?.emergencyLastName}</ErrorText>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="emergencyPhone">Téléphone d&apos;urgence</Label>
              <Input
                id="emergencyPhone"
                name="emergencyPhone"
                type="tel"
                placeholder="06 12 34 56 78"
                defaultValue={state?.fields?.emergencyPhone}
                required
              />
              <ErrorText>{state?.errors?.emergencyPhone}</ErrorText>
            </div>
          </div>
        </div>


        {/* ÉTAPE 3 : SÉCURITÉ */}
        <div
          className={cn(
            "space-y-6 animate-in fade-in slide-in-from-right-4 duration-500",
            currentStep === 3 ? "block" : "hidden",
          )}
        >
          <div className="space-y-2">
            <Label htmlFor="email">Adresse courriel</Label>
            <Input id="email" name="email" value={email} readOnly />
            <p className="text-sm text-muted-foreground">
              Cette adresse est liée à votre invitation et ne peut être modifiée.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                name="password"
                type="password"
                defaultValue={state?.fields?.password}
                required
              />
              <ErrorText>{state?.errors?.password}</ErrorText>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                defaultValue={state?.fields?.confirmPassword}
                required
              />
              <ErrorText>{state?.errors?.confirmPassword}</ErrorText>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-sm font-medium">Confidentialité de l&apos;annuaire</p>
              <p className="text-sm text-muted-foreground">
                Ces informations ne seront visibles que par les membres authentifiés
                de l&apos;association.
              </p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="showPhoneDirectory"
                  name="showPhoneDirectory"
                  defaultChecked={state?.fields?.showPhoneDirectory === true}
                />
                <Label htmlFor="showPhoneDirectory">Diffuser mon numéro</Label>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="showEmailDirectory"
                  name="showEmailDirectory"
                  defaultChecked={state?.fields?.showEmailDirectory === true}
                />
                <Label htmlFor="showEmailDirectory">Diffuser mon courriel</Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Checkbox
                id="terms-conditions"
                name="terms-conditions"
                required
                className="mt-0.5 shrink-0"
              />
              <Label
                htmlFor="terms-conditions"
                className="block text-sm font-normal leading-snug"
              >
                J&apos;accepte les{" "}
                <Link
                  href="/mentions-legales"
                  target="_blank"
                  className="text-primary underline underline-offset-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  Conditions Générales
                </Link>{" "}
                et la{" "}
                <Link
                  href="/politique-de-confidentialite"
                  target="_blank"
                  className="text-primary underline underline-offset-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  Politique de Confidentialité
                </Link>{" "}
                de l&apos;association.
              </Label>
            </div>
            <ErrorText>{state?.errors?.terms}</ErrorText>
          </div>
        </div>

        {/* --- NAVIGATION --- */}
        <div className="flex justify-between items-center pt-4 ">
          <Button
            type="button"
            variant="ghost"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={cn(
              "hover:text-primary",
              currentStep === 0 && "invisible",
            )}
          >
            <ChevronLeft className="w-4 h-4 mr-2" /> Retour
          </Button>

          {currentStep < STEPS.length - 1 ? (
            <Button
              key="next-button"
              type="button"
              onClick={handleNext}
            >
              Suivant <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              key="submit-button"
              type="submit"
              disabled={pending}
            >
              {pending ? "Création..." : "Finaliser l’inscription"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function BirthDayPicker({
  name,
  initialValue,
}: {
  name: string;
  initialValue?: string;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(
    initialValue ? new Date(initialValue) : undefined,
  );

  return (
    <div className="flex flex-col gap-2">
      <Label
        htmlFor=""
      >
        Date de naissance
      </Label>
      <input type="hidden" name={name} value={date ? date.toISOString() : ""} />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            type="button"
            className={cn(
              "w-full h-9 px-3 py-1 justify-between text-left rounded-sm font-normal bg-secondary-background hover:bg-secondary-background hover:border-primary transition-none ",
              date
                ? "text-foreground hover:text-foreground"
                : "text-muted-foreground/75 hover:text-muted-foreground/75",
            )}
          >
            {date
              ? date.toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
              : "Sélectionner une date"}
            <CalendarIcon className="ml-2 h-4 w-4 opacity-50 text-primary" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0 rounded-lg shadow-lg border-slate-100"
          align="start"
        >
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date || new Date(1990, 0)}
            onSelect={(d) => {
              setDate(d);
              setOpen(false);
            }}
            disabled={(day) => day > new Date() || day < new Date(1900, 0, 1)}
            autoFocus
            captionLayout="dropdown"
            startMonth={new Date(1920, 0)}
            endMonth={new Date()}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

function GenreSelect({
  genre,
  initialValue,
}: {
  genre: string;
  initialValue?: string;
}) {
  const [val, setVal] = useState(initialValue || "");

  return (
    <div >
      <input type="hidden" name={genre} value={val} />
      <Select defaultValue={initialValue} onValueChange={setVal} >
        <SelectTrigger>
          <SelectValue placeholder="Genre" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem
              value="FEMALE"
            >
              Femme
            </SelectItem>
            <SelectItem
              value="MALE"
            >
              Homme
            </SelectItem>
            <SelectItem
              value="OTHER"
            >
              Autre
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
