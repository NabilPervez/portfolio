
import { pageMeta } from "@/lib/seo";
import SpeakerView from "./SpeakerView";
import { Metadata } from "next";

export const metadata: Metadata = pageMeta("/speaker", "Speaker: AI Adoption, Agile Creativity & Gamer Culture", "Book Nabil Pervez for keynotes and workshops: AI That People Actually Use, The Agile Creative, and Decoding the Gamer Generation. Hundreds of events, crowds up to 70,000.");

export default function SpeakerPage() {
    return <SpeakerView />;
}
