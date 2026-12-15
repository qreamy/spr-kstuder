import { A } from "@/components/A";
import { site } from "@/site.config";
import { Cenefa } from "./Azulejo";
import { Logo } from "./Logo";

// Om oss, FAQ, guider, kontakt och policysidorna byggs i nästa steg och läggs till här då.
export function Footer() {
  return (
    <footer className="bg-natt pb-28 text-kalk md:pb-10">
      <Cenefa className="mb-20" />
      <div className="wrap grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo className="text-[2.2rem]" />
          <p className="mt-4 text-kalk/75">
            Vi hjälper svenska elever att plugga spanska på {site.school.name} i Málaga, med kurs, boende och CSN.
          </p>
        </div>
        <FooterCol title="Utforska" links={[...site.nav, { href: "/plugga-i-spanien", label: "Plugga i Spanien" }, { href: "/plugga-spanska", label: "Plugga spanska till ett bra pris" }, { href: "/vanliga-fragor", label: "Vanliga frågor" }]} />
        <div>
          <h2 className="label mb-4 text-kalk/60">Kontakt</h2>
          <ul className="space-y-2">
            <li><a className="lank" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
            {site.contact.phone && (
              <li><a className="lank" href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}>{site.contact.phone}</a></li>
            )}
          </ul>
          <A href={site.cta.href} className="btn btn-sol mt-6">{site.cta.label}</A>
        </div>
      </div>
      <div className="wrap mt-16 flex flex-col gap-4 border-t border-kalk/15 pt-6 text-[0.85rem] text-kalk/60 md:flex-row md:items-center md:gap-10">
        <p>© {new Date().getFullYear()} {site.contact.company || site.name}</p>
        {site.contact.orgNr && <p>Org.nr {site.contact.orgNr}</p>}
        <A href="/integritetspolicy" className="underline-offset-4 hover:text-kalk hover:underline md:ml-auto">Integritetspolicy</A>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: readonly { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="label mb-4 text-kalk/60">{title}</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}><A className="lank" href={l.href}>{l.label}</A></li>
        ))}
      </ul>
    </div>
  );
}
