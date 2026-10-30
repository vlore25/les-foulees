import { Calendar } from "lucide-react";

import { getTrainingSchedules } from "@/src/features/site-config/dal";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import { BodyP, Title2, Title3 } from "@/components/ui/typography";
import { Separator } from "@/components/ui/separator";

export default async function TrainingSchedule() {

    let scheduleData = await getTrainingSchedules();
    if (scheduleData.length === 0) {
        return (
            <EmptyCategory emptyIcon={Calendar} text="Horaires des entraînements bientôt disponibles" />
        )
    } else {
        return (

            <section>
                <section>
                    <Title2 className="mb-3 sm:mb-6 text-muted-foreground">
                        Nos séances d'entraînement
                    </Title2>
                    <div className="flex flex-col gap-5">
                        {scheduleData.map((item) => {
                            return (
                                <div key={item.id}>
                                    <article className="flex flex-row justify-between">
                                        <div>
                                            <Title3 className="text-primary">{item.day}</Title3>
                                            <BodyP>{item.place}</BodyP>
                                        </div>
                                        <Title3 className="text-primary">{item.hour}</Title3>
                                    </article>
                                    <Separator />
                                </div>
                            )
                        })
                        }
                    </div>
                </section>

            </section>
        );
    }
}