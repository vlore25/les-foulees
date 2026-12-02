import { verifyValidatedMembership } from "@/src/lib/session";

export default async function EvenementsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await verifyValidatedMembership();

  return <>{children}</>;
}
