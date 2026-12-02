import { Button } from "@/components/ui/button"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { CalendarClock, Archive, PlayCircle, Trash2 } from "lucide-react"
import { activateSeasonAction, deleteDraftSeason } from "../season.actions"
import { getNextSeasonPreview, getSeasonsData } from "../dal"
import SeasonPrepaForm from "./form/SeasonPrepaForm"
import { BodyDetail, BodyP, Title3, Title4 } from "@/components/ui/typography"
import EmptyCategory from "@/components/common/feedback/EmptyCategory"
import { dateFormat } from "@/src/lib/utils"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default async function SeasonsManager() {

    const seasonData = await getSeasonsData()
    const { activeSeason, draftSeason } = seasonData
    const preview = !draftSeason ? await getNextSeasonPreview() : null

    return (
        <div className="space-y-8 flew flex-col">
            <div className="flex flex-col gap-4 border rounded-sm p-2 w-fit">
                <div className="flex gap-2 items-center">
                    <Title4 className="text-muted-foreground">Saison en cours</Title4>
                    {activeSeason && (
                        <Badge className="font-semibold">
                            Active
                        </Badge>
                    )}
                </div>
                <div>
                    {activeSeason ? (
                        <div className="space-y-1">
                            <div className="flex gap-2">
                                <Title4>{activeSeason.name}</Title4>
                                <BodyP>{activeSeason._count.memberships} adhérents inscrits</BodyP>
                            </div>
                            <BodyDetail>Du {dateFormat(activeSeason.startDate)} au {dateFormat(activeSeason.endDate)}</BodyDetail>
                        </div>
                    ) : (
                        <EmptyCategory text="Aucune saison active actuellement." emptyIcon={Archive}></EmptyCategory>
                    )}
                </div>
            </div>
            {draftSeason ? (
                <div className="space-y-8 max-w-4xl pb-10">
                    <div className="space-y-1 text-center sm:text-start">
                        <div className="flex items-center justify-center sm:justify-start gap-3">
                            <Title3 className="text-md sm:text-lg">{draftSeason.name}</Title3>
                            <Badge className="font-semibold">
                                Prête
                            </Badge>
                        </div>
                        <p className="text-muted-foreground">Prochaine saison</p>
                        <p className="text-xs text-muted-foreground mt-2 italic">
                            Vérifiez les informations avant d&apos;activer la saison.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 px-2">
                        {/* DATES */}
                        <article className="md:col-span-2">
                            <Title4 className="text-muted-foreground mb-1">Informations de la saison</Title4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <ReadOnlyField label="Date de début" value={format(draftSeason.startDate, 'dd/MM/yyyy')} />
                                <ReadOnlyField label="Date de fin" value={format(draftSeason.endDate, 'dd/MM/yyyy')} />
                            </div>
                        </article>

                        {/* PRIX */}
                        <article className="md:col-span-2">
                            <Title4 className="text-muted-foreground mb-1">Prix d&apos;adhésion</Title4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <ReadOnlyField label="Individuel" value={`${60} €`} />
                                <ReadOnlyField label="Jeune" value={`${45} €`} />
                                <ReadOnlyField label="Licence FFA" value={`${100} €`} />
                            </div>
                        </article>
                    </div>
                    <div className="flex justify-end items-center gap-2 pt-4 sticky bottom-4">
                        <form action={async () => {
                            'use server'
                            await deleteDraftSeason(draftSeason.id)
                        }}>
                            <Button type="submit" variant="outline" className="text-rose-600 hover:bg-rose-50 hover:text-rose-700">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Supprimer
                            </Button>
                        </form>

                        <form action={async () => {
                            'use server'
                            await activateSeasonAction("sevsvzev")
                        }}>
                            <Button type="submit" className="min-w-37.5">
                                <PlayCircle className="mr-2 h-4 w-4" />
                                Activer la saison
                            </Button>
                        </form>
                    </div>
                </div>

            ) : (
                <SeasonPrepaForm preview={preview} />
            )}

        </div>
    )
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
    return (
        <Field>
            <FieldLabel>{label}</FieldLabel>
            <Input value={value} readOnly className="bg-muted" />
        </Field>
    )
}