import { membersBureau, membersCA } from "@/components/const/const"
import { tableDd, tableDt, Title2, Title3 } from "@/components/ui/typography"

export default function BureauMembers() {
    return (
        <section aria-labelledby="equipe-title">
            <Title2 id="equipe-title" className="mb-4 sm:mb-6 text-muted-foreground">
                Notre Équipe
            </Title2>
            <div className="flex flex-col gap-2">
                <section className="flex flex-col gap-2" aria-labelledby="bureau-title">
                    <Title3 id="bureau-title" className="text-primary">
                        Membres du bureau
                    </Title3>
                    <dl className="flex flex-col gap-2">
                        {membersBureau.map((member) => (
                            <div key={member.name}>
                                <dt className={tableDt}>{member.pos}</dt>
                                <dd className={tableDd}>{member.name}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
                <section className="flex flex-col gap-2" aria-labelledby="ca-title">
                    <Title3 id="ca-title" className="text-primary">
                        Membres du conseil d'administration
                    </Title3>
                    <ul className="flex flex-col gap-2">
                        {membersCA.map((member) => (
                            <li key={member} className={tableDd}>{member}</li>
                        ))}
                    </ul>
                </section>
            </div>
        </section>
    )
}