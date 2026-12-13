import { speakers } from "@/features/speakers/data/speakers";
import SpeakersPage from "@/features/speakers/components/SpeakersPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Speakers", "Speaker information for E-Summit at IIIT Nagpur.", "/speakers");

export default function Page() {
  return <SpeakersPage speakers={speakers} />;
}
