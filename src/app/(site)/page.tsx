import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { bookSchema, faqSchema } from "@/lib/structured-data";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Book } from "@/components/sections/Book";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Faq } from "@/components/sections/Faq";
import { Tagline } from "@/components/sections/Tagline";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <JsonLd data={bookSchema()} />
      <JsonLd data={faqSchema()} />
      <Hero />
      <SelectedWork />
      <Tagline />
      <Book />
      <About />
      <Expertise />
      <Faq />
      <Contact />
    </>
  );
}
