import { content } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Fig1 } from "@/components/Fig1";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Claims, History, Materials } from "@/components/Record";
import { Ask, Contact, Footer, NinetyDays } from "@/components/Closing";
import { Missing } from "@/components/ui";
import { DevIslands } from "@/components/DevIslands";

function JsonLd() {
  const { site } = content;
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: site.name,
    url: `${SITE_URL}/`,
    jobTitle: "Full Stack Developer and ML/AI Engineer",
    description: site.positioning,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Sri Krishna College of Technology" },
    sameAs: site.links.map((l) => l.href),
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: `${SITE_URL}/`, name: site.name, mainEntity: { "@id": person["@id"] } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <JsonLd />
      <Nav />
      <main id="main">
        {/* PersonalisationBanner: filled via textContent from ?for=&role= ; hidden otherwise. */}
        <div
          className="prepared"
          hidden
          data-prepared=""
          data-template={content.hero.preparedFor.template}
          data-template-no-role={content.hero.preparedFor.templateNoRole}
        >
          <p className="wrap" data-prepared-text="" />
        </div>

        <Hero />
        <Fig1 />
        <Work />
        <Experience />
        <Claims />
        <Materials />
        <History />
        <NinetyDays />
        <Ask />
        <Contact />
      </main>
      <Footer />
      <DevIslands />
    </>
  );
}
