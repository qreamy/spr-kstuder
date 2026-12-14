"use client";

import { useEffect, useId, useState } from "react";

/**
 * Intresseanmälan. Skickas direkt till Malaca CRM (POST /api/public/lead), som skapar en lead med status Ny.
 * CRM:et tar emot: name, email, phone, birth_year, interest, desired_start, message, source, consent, website (robotfälla).
 * Kurs, veckor och förälder har inga egna fält i CRM:et och skrivs därför in i meddelandet.
 * Webbplatsens domän måste finnas i CRM:ets LEAD_FORM_ORIGINS, annars stoppar webbläsaren anropet.
 * I den statiska förhandsvisningen skickas ingenting.
 */
const endpoint =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "1"
    ? ""
    : process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "https://malaca-crm.vercel.app/api/public/lead";

/** Kursvalet översatt till CRM:ets intressen (sommarkurs, mellanar, annan_kurs, vet_ej). */
const interestFor: Record<string, string> = {
  "young-adults": "sommarkurs",
  sabbatsar: "mellanar",
  intensiv: "annan_kurs",
  "dans-och-mat": "annan_kurs",
  dele: "annan_kurs",
  "vet-inte": "vet_ej",
};

const courses = [
  ["young-adults", "Young Adults (15–20 år)"],
  ["intensiv", "Intensiv"],
  ["sabbatsar", "Sabbatsår: Spanska + Hispanic Studies"],
  ["dans-och-mat", "Spanska med dans eller matlagning"],
  ["dele", "DELE-förberedelse"],
  ["vet-inte", "Vet inte än"],
] as const;

type Status = "idle" | "sending" | "done" | "error" | "offline";

export function LeadForm() {
  const uid = useId();
  const [course, setCourse] = useState("vet-inte");
  const [weeks, setWeeks] = useState("vet-inte");
  const [message, setMessage] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const k = q.get("kurs");
    if (k && courses.some(([v]) => v === k)) setCourse(k);
    // Från priskalkylatorn: antal veckor och valen som text.
    const v = Number(q.get("veckor"));
    if (v > 0) setWeeks(v === 1 ? "1" : v === 2 ? "2" : v <= 4 ? "3-4" : v <= 12 ? "5-12" : v <= 24 ? "13-24" : "36");
    const val = q.get("val");
    if (val) setMessage(`Jag räknade på ${val.slice(0, 200)} i priskalkylatorn.`);
  }, []);

  const age = birthYear.length === 4 ? new Date().getFullYear() - Number(birthYear) : null;
  const minor = age !== null && age < 18;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const err: Record<string, string> = {};
    if (!String(f.get("name") ?? "").trim()) err.name = "Skriv ditt namn.";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email") ?? ""))) err.email = "Skriv en e-postadress, till exempel namn@exempel.se.";
    if (!/^\d{4}$/.test(String(f.get("birthYear") ?? ""))) err.birthYear = "Skriv ditt födelseår med fyra siffror.";
    if (!f.get("consent")) err.consent = "Vi behöver ditt godkännande för att kunna kontakta dig.";
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`${uid}-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    if (!endpoint) {
      setStatus("offline");
      return;
    }
    setStatus("sending");
    try {
      const params = new URLSearchParams(window.location.search);
      const form = e.currentTarget;
      const txt = (name: string) => String(f.get(name) ?? "").trim();
      const vald = (name: string) => {
        const el = form.elements.namedItem(name) as HTMLSelectElement | null;
        return el && el.value !== "vet-inte" ? el.options[el.selectedIndex]?.text ?? "" : "";
      };
      const rader = [
        vald("course") && `Kurs: ${vald("course")}`,
        vald("weeks") && `Längd: ${vald("weeks")}`,
        (txt("parentName") || txt("parentContact")) && `Förälder: ${[txt("parentName"), txt("parentContact")].filter(Boolean).join(", ")}`,
        params.get("utm_source") && `Kampanj: ${[params.get("utm_source"), params.get("utm_campaign")].filter(Boolean).join(" / ")}`,
        "Via sprakstudier.se",
      ].filter(Boolean);
      const body = {
        name: txt("name"),
        email: txt("email"),
        phone: txt("phone"),
        birth_year: txt("birthYear"),
        interest: interestFor[txt("course")] ?? "vet_ej",
        desired_start: vald("period"),
        message: [txt("message"), rader.join("\n")].filter(Boolean).join("\n\n"),
        source: "hemsida",
        consent: true,
        website: txt("website"),
      };
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-[22px] bg-gron p-8 text-kalk md:p-12">
        <h2 className="display-m">Tack, nu har vi din anmälan</h2>
        <p className="mt-4 max-w-[34rem] text-kalk/85">
          Vi hör av oss så snart vi kan med förslag på kurs, boende och pris. Har du bråttom kan du mejla oss direkt.
        </p>
      </div>
    );
  }

  const field = "mt-2 h-12 w-full rounded-[12px] border border-natt/25 bg-white px-4 text-[1rem] outline-none focus-visible:border-natt focus-visible:ring-2 focus-visible:ring-sol";
  const label = "block font-semibold";
  const Err = ({ k }: { k: string }) => (errors[k] ? <p id={`${uid}-${k}-err`} className="mt-1 text-[0.92rem] text-[#a3341a]">{errors[k]}</p> : null);
  const describe = (k: string) => (errors[k] ? `${uid}-${k}-err` : undefined);

  return (
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      {/* Robotfälla: ska lämnas tom */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>Webbplats<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-name`} className={label}>Namn</label>
        <input id={`${uid}-name`} name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={describe("name")} />
        <Err k="name" />
      </div>
      <div>
        <label htmlFor={`${uid}-email`} className={label}>E-post</label>
        <input id={`${uid}-email`} name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={describe("email")} />
        <Err k="email" />
      </div>
      <div>
        <label htmlFor={`${uid}-phone`} className={label}>Telefon <span className="font-normal text-grafit">(valfritt)</span></label>
        <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div>
        <label htmlFor={`${uid}-birthYear`} className={label}>Födelseår</label>
        <input id={`${uid}-birthYear`} name="birthYear" inputMode="numeric" maxLength={4} placeholder="t.ex. 2006" value={birthYear}
          onChange={(e) => setBirthYear(e.target.value.replace(/\D/g, "").slice(0, 4))}
          className={field} aria-invalid={!!errors.birthYear} aria-describedby={describe("birthYear") ?? `${uid}-by-hint`} />
        <p id={`${uid}-by-hint`} className="mt-1 text-[0.9rem] text-grafit">Så kan vi se om du kan få CSN.</p>
        <Err k="birthYear" />
      </div>
      <div>
        <label htmlFor={`${uid}-course`} className={label}>Kurs</label>
        <select id={`${uid}-course`} name="course" value={course} onChange={(e) => setCourse(e.target.value)} className={`${field} falt-select`}>
          {courses.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}-period`} className={label}>När vill du åka?</label>
        <select id={`${uid}-period`} name="period" defaultValue="vet-inte" className={`${field} falt-select`}>
          <option value="var-2027">Våren 2027</option>
          <option value="sommar-2027">Sommaren 2027</option>
          <option value="host-2027">Hösten 2027</option>
          <option value="lasar-2027-28">Läsåret 2027/28</option>
          <option value="vet-inte">Vet inte än</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}-weeks`} className={label}>Hur många veckor?</label>
        <select id={`${uid}-weeks`} name="weeks" value={weeks} onChange={(e) => setWeeks(e.target.value)} className={`${field} falt-select`}>
          <option value="1">1 vecka</option>
          <option value="2">2 veckor</option>
          <option value="3-4">3–4 veckor</option>
          <option value="5-12">5–12 veckor</option>
          <option value="13-24">En termin</option>
          <option value="36">Ett läsår</option>
          <option value="vet-inte">Vet inte än</option>
        </select>
      </div>

      {minor && (
        <fieldset className="rounded-[16px] bg-kalk-2 p-5 sm:col-span-2">
          <legend className="px-1 font-semibold">Förälder eller vårdnadshavare <span className="font-normal text-grafit">(valfritt)</span></legend>
          <p className="text-[0.95rem] text-grafit">Du är under 18, så vi pratar gärna med en förälder också.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-pn`} className={label}>Namn</label>
              <input id={`${uid}-pn`} name="parentName" className={field} />
            </div>
            <div>
              <label htmlFor={`${uid}-pc`} className={label}>E-post eller telefon</label>
              <input id={`${uid}-pc`} name="parentContact" className={field} />
            </div>
          </div>
        </fieldset>
      )}

      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-msg`} className={label}>Något mer vi bör veta? <span className="font-normal text-grafit">(valfritt)</span></label>
        <textarea id={`${uid}-msg`} name="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field} h-auto py-3`} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input id={`${uid}-consent`} name="consent" type="checkbox" className="mt-1 h-5 w-5 accent-[var(--color-gron)]" aria-invalid={!!errors.consent} aria-describedby={describe("consent")} />
          <span>Jag godkänner att Språkstudier sparar mina uppgifter för att kontakta mig om min intresseanmälan. Läs mer i vår <a href="/integritetspolicy" className="lank" target="_blank">integritetspolicy</a>.</span>
        </label>
        <Err k="consent" />
      </div>

      <div className="sm:col-span-2" aria-live="polite">
        {status === "offline" && (
          <p className="mb-4 rounded-[14px] bg-kalk-2 p-4 text-[0.95rem]">
            Det här är en förhandsversion: formuläret är inte kopplat till vårt system än, så ingenting har skickats.
          </p>
        )}
        {status === "error" && (
          <p className="mb-4 rounded-[14px] bg-[#f6ddd3] p-4 text-[0.95rem] text-[#7a2a14]">
            Något gick fel och anmälan skickades inte. Försök igen om en stund, eller mejla oss.
          </p>
        )}
        <button type="submit" disabled={status === "sending"} className="btn btn-sol w-full sm:w-auto disabled:opacity-60">
          {status === "sending" ? "Skickar…" : "Skicka intresseanmälan"}
        </button>
        <p className="mt-3 text-[0.9rem] text-grafit">Anmälan är inte bindande.</p>
      </div>
    </form>
  );
}
