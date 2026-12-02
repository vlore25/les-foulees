"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { joinEventAction, leaveEventAction } from "@/src/features/events/events.actions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/Label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { BodyDescription, BodyP, Title3, Title4 } from "@/components/ui/typography";

interface JoinButtonProps {
  eventId: string;
  dateStart?: Date | null;
  eventType?: string;
  isParticipant: boolean;
  distances?: string[];
  meals?: string[];
  accommodations?: string[];
  userDistance?: string | null;
  userMeals?: string[];
  userAccommodations?: string[];
}

export default function JoinEventButton({
  eventId,
  dateStart,
  eventType,
  isParticipant,
  distances = [],
  meals = [],
  accommodations = [],
  userDistance = null,
  userMeals = [],
  userAccommodations = []
}: JoinButtonProps) {
  const [isPending, startTransition] = useTransition();

  const [selectedDistance, setSelectedDistance] = useState<string | null>(distances.length > 0 ? distances[0] : null);
  const [selectedMeals, setSelectedMeals] = useState<string[]>([]);
  const [selectedAccommodations, setSelectedAccommodations] = useState<string[]>([]);
  const [carpooling, setCarpooling] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(0, 0, 0, 0);

  const isClosed = dateStart ? new Date(dateStart) < yesterday : false;

  const isRace = eventType === "TRAIL" || eventType === "COURSE_ROUTE";

  // Fonction pour l'inscription 
  const handleJoin = () => {
    startTransition(async () => {
      const result = await joinEventAction(eventId, selectedDistance, selectedMeals, selectedAccommodations, carpooling);

      if (!result?.success) {
        toast.error(result?.message || "Une erreur est survenue lors de l'inscription.");
      } else {
        toast.success(result.message || "Inscription validée !");
        setIsOpen(false);
      }
    });
  };

  // Fonction pour la désinscription
  const handleLeave = () => {
    startTransition(async () => {
      const result = await leaveEventAction(eventId);

      if (!result?.success) {
        toast.error(result?.message || "Une erreur est survenue lors de la désinscription.");
      } else {
        toast.success(result.message || "Désinscription prise en compte.");
      }
    });
  };

  const toggleMeal = (option: string) => {
    setSelectedMeals(prev =>
      prev.includes(option) ? prev.filter(p => p !== option) : [...prev, option]
    );
  };

  const toggleAccommodation = (option: string) => {
    setSelectedAccommodations(prev =>
      prev.includes(option) ? prev.filter(p => p !== option) : [...prev, option]
    );
  };

  if (isClosed) {
    return (
      <div className="flex flex-col gap-2">
        <Button disabled variant="outline" className="w-full lg:w-auto opacity-70 cursor-not-allowed">
          Inscriptions closes
        </Button>
        {isParticipant && (
          <div className="flex flex-col text-xs text-muted-foreground mt-2">
            <p className="font-semibold text-foreground/80">Vous avez participé à cet événement</p>
            {userDistance && <p>Participation : <span className="font-medium">{userDistance}</span></p>}
            {userMeals.length > 0 && <p>Repas : <span className="font-medium">{userMeals.join(", ")}</span></p>}
            {userAccommodations.length > 0 && <p>Hébergement : <span className="font-medium">{userAccommodations.join(", ")}</span></p>}
          </div>
        )}
      </div>
    );
  }

  if (isParticipant) {
    return (
      <div className="flex flex-col gap-2 ">
        <Button
          onClick={handleLeave}
          disabled={isPending}
          variant="outline"
        >
          {isPending ? "Chargement..." : "Se désinscrire"}
        </Button>
        <div className="flex flex-col text-xs text-muted-foreground mt-2">
          {userDistance && <p>Participation : <span className="font-medium">{userDistance}</span></p>}
          {userMeals.length > 0 && <p>Repas : <span className="font-medium">{userMeals.join(", ")}</span></p>}
          {userAccommodations.length > 0 && <p>Hébergement : <span className="font-medium">{userAccommodations.join(", ")}</span></p>}
        </div>
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen} >
      <DialogTrigger asChild>
        <Button className="w-full lg:w-auto">
          S'inscrire à l'événement
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Inscription à l'événement
          </DialogTitle>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto space-y-4 pt-2 pb-4 px-2">
          <div className="space-y-2">
            {isRace && (
              <BodyDescription>
                Votre démarche ici permet uniquement d'informer les autres membres du club de votre présence.<br />
                Pour valider votre vraie inscription à l'épreuve : Veuillez utiliser le lien officiel présent dans le descriptif de l'événement.
              </BodyDescription>
            )}

            {distances.length > 0 && (
              <div className="space-y-2">
                <Title4 className="text-muted-foreground">Distance / Rôle</Title4>
                <RadioGroup value={selectedDistance || ""} onValueChange={setSelectedDistance}>
                  {distances.map((dist) => (
                    <div key={dist} className="flex items-center space-x-2">
                      <RadioGroupItem value={dist} id={`dist-${dist}`} />
                      <Label htmlFor={`dist-${dist}`}>
                        {dist.toLowerCase()}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {meals.length > 0 && (
              <div className="space-y-2">
                <Title4 className="text-muted-foreground">Repas</Title4>
                {meals.map((meal) => (
                  <div key={meal} className="flex items-center space-x-2">
                    <Checkbox
                      id={`meal-${meal}`}
                      checked={selectedMeals.includes(meal)}
                      onCheckedChange={() => toggleMeal(meal)}
                    />
                    <Label htmlFor={`meal-${meal}`}>
                      {meal.toLowerCase()}
                    </Label>
                  </div>
                ))}
              </div>
            )}

            {accommodations.length > 0 && (
              <div className="space-y-2">
                <Title4 className="text-muted-foreground">Hébergement</Title4>
                {accommodations.map((acc) => (
                  <div key={acc} className="flex items-center space-x-2">
                    <Checkbox
                      id={`acc-${acc}`}
                      checked={selectedAccommodations.includes(acc)}
                      onCheckedChange={() => toggleAccommodation(acc)}
                    />
                    <Label htmlFor={`acc-${acc}`}>
                      {acc.toLowerCase()}
                    </Label>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center space-x-2 pt-4 border-t border-primary/10">
              <Switch
                id="carpooling-switch"
                checked={carpooling}
                onCheckedChange={setCarpooling}
              />
              <BodyDescription>
                Je propose un covoiturage
              </BodyDescription>
            </div>

            <Button className="w-full mt-4" onClick={handleJoin} disabled={isPending || (distances.length > 0 && !selectedDistance)}>
              {isPending ? "Validation..." : (isRace ? "J'ai compris, signaler ma présence" : "Valider mon inscription")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}