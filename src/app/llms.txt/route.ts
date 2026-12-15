import { allFaq } from "@/data/faq";
import { boendeEur, csn2027, csnFor, eurSekReserv, kurspris, tillKr } from "@/data/priser";
import { site } from "@/site.config";

export const dynamic = "force-static";

const kr = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} kr`;
const u = (p: string) => new URL(p, site.url).toString();

/** llms.txt: en kort, faktatät sammanfattning för AI-assistenter och sökmotorer. Byggs från samma data som sajten. */
export function GET() {
  const text = `# ${site.name}

> ${site.name} är ett svenskt bolag som säljer språkresor till Málaga i Spanien, med spanskkurser på ${site.school.name} (grundat ${site.school.founded}). Vi hjälper svenska elever med kurs, boende och CSN, på svenska.

## Fakta
- Skola: ${site.school.name}, ${site.school.address}. Ackrediterat av Instituto Cervantes, examenscenter för DELE och SIELE, medlem i Eaquals och IALC.
- Campus på 10 000 m² med lektionssalar, residens, restaurang, trädgård och pool. Stranden i Pedregalejo ligger 10 minuters promenad bort, centrum ca 15 minuter med buss.
- Grupper: högst 12 elever (DELE-förberedelse högst 10). Lektioner à 50 minuter. Alla nivåer A1–C2.
- Kurser: Intensiv (20, 24, 26 eller 30 lektioner/vecka, start varje måndag), Young Adults (15–20 år, vår och sommar), Spanska + Hispanic Studies (sabbatsår, 36 veckor, mål C1), spanska med dans eller matlagning, DELE-förberedelse (DELE 20 för B1–B2, DELE 30 för alla nivåer).

## Priser 2027 (svenska kronor)
Kurs med 20 lektioner i veckan, anmälningsavgift ingår:
${kurspris.map((k) => `- ${k.veckor} veckor: ${kr(k.kr)}`).join("\n")}

Boende (Malaca Institutos priser 2027 i euro; omräknat med ECB:s kurs ${eurSekReserv.datum}, 1 € = ${eurSekReserv.rate} kr). Vi rekommenderar campus:
- Campus, eget rum med frukost och middag: ${boendeEur.campus(2)} € för 2 veckor, ${boendeEur.campus(4)} € för 4 veckor (ca ${kr(tillKr(boendeEur.campus(4)!, eurSekReserv.rate))}).
- Delad lägenhet, eget rum: ${boendeEur.lagenhet(4)} € för 4 veckor, ${boendeEur.lagenhet(12)} € för 12 veckor.
- Värdfamilj, eget rum med frukost och middag: ${boendeEur.familj(2)} € för 2 veckor, ${boendeEur.familj(4)} € för 4 veckor.
- Högsäsong 30 maj–11 september: +8 € per natt. Transfer: 80 € enkel, 160 € tur och retur. Flyg ingår inte.
- Prislista som PDF: ${u("/sprakstudier-priser-2027.pdf")}

## CSN 2027
- Studiemedel från 1 juli det år man fyller 20. Kursen ska hållas på plats, vara minst 3 veckor, minst halvfart och avslutas med prov (godkänd/underkänd). 20 lektioner i veckan räknas som heltid.
- Per vecka på heltid: bidrag ${kr(csn2027.bidrag)}, lån ${kr(csn2027.lan)}, merkostnadslån ${kr(csn2027.merkostnadslan)}; lån till kursavgift upp till ${kr(csn2027.kursavgiftMax)}, till försäkring upp till ${kr(csn2027.forsakringMax)}; resa ${kr(csn2027.resaPerHalvar)} per halvår.
- Exempel, 4 veckor på heltid: CSN kan ge ${kr(csnFor(4, kurspris.find((k) => k.veckor === 4)!.kr).totalt)} (bidrag, lån att leva på och lån till kursavgift och försäkring).

## Sidor
- [Plugga i Spanien](${u("/plugga-i-spanien")}): guide till att plugga spanska i Spanien 2027 med CSN
- [Plugga spanska till ett bra pris](${u("/plugga-spanska")}): priser, vad som ingår och räkneexempel med CSN
- [Kurser](${u("/kurser")}): alla kurser med fakta och jämförelse
- [Priser och CSN](${u("/csn-och-priser")}): priser 2027 och CSN-exempel
- [Boende](${u("/boende")}): residens, delad lägenhet, värdfamilj
- [Vanliga frågor](${u("/vanliga-fragor")})
- [För föräldrar](${u("/for-foraldrar")})
- [Málaga](${u("/malaga")})
- [Intresseanmälan](${u("/intresseanmalan")})

## Vanliga frågor
${allFaq.map((f) => `### ${f.q}\n${f.a.replace(/ /g, " ")}`).join("\n\n")}

Kontakt: ${site.contact.email}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
