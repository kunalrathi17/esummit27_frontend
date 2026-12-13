import Link from "next/link";

export default function SpeakersPage({ speakers }: { speakers: { slug: string; name: string }[] }) {
  return (
    <>
      <h1>Speakers</h1>
      <ul>
        {speakers.map(({ slug, name }) => (
          <li key={slug}><Link href={`/speakers/${slug}`}>{name}</Link></li>
        ))}
      </ul>
    </>
  );
}
