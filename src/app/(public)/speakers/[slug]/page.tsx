import { notFound } from "next/navigation";
import { SpeakerDetails } from "@/features/speakers/components/SpeakerDetails";
import { speakers } from "@/features/speakers/data/speakers";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

type Props = PageProps<"/speakers/[slug]">;

async function resolveSpeaker({ params }: Props) {
  const { slug } = await params;
  return speakers.find((speaker) => speaker.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return speakers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props) {
  const speaker = await resolveSpeaker(props);
  return pageMetadata(speaker.name, `Speaker information for ${speaker.name}.`, `/speakers/${speaker.slug}`);
}

export default async function Page(props: Props) {
  const speaker = await resolveSpeaker(props);
  return <SpeakerDetails name={speaker.name} />;
}
