import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { bookSchema } from "@/lib/structured-data";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Book } from "@/components/sections/Book";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Stack } from "@/components/sections/Stack";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <JsonLd data={bookSchema()} />
      <Hero />
      <SelectedWork />
      <Book />
      <About />
      <Expertise />
      <Stack />
      <Approach />
      <Contact />
    </>
  );
}
