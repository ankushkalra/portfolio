import Artwork from "../Artwork/Artwork";
import Introduction from "../Introduction/Introduction";
import Section from "../ui/Section/Section";

export default function Hero() {
  return (
    <Section>
      <Artwork />
      <Introduction />
    </Section>
  );
}
