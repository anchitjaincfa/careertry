import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SimulationPlayer } from "@/components/sim/simulation-player";
import { editions, getEdition } from "@/data/editions";

export const dynamicParams = false;

export function generateStaticParams() {
  return editions.map((edition) => ({ editionId: edition.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ editionId: string }>;
}): Promise<Metadata> {
  const { editionId } = await params;
  const edition = getEdition(editionId);
  return {
    title: edition ? edition.title : "Simulation",
    description: edition
      ? `Explore an illustrative ${edition.title.toLowerCase()} simulation without points or a career verdict.`
      : "CareerTry illustrative simulation.",
  };
}

export default async function PlayPage({
  params,
}: {
  params: Promise<{ editionId: string }>;
}) {
  const { editionId } = await params;
  const edition = getEdition(editionId);
  if (!edition) notFound();
  return <SimulationPlayer edition={edition} />;
}
