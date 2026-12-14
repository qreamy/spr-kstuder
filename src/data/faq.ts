import { boendeEur, csn2027, csnFor, eurSekReserv, kr, kurspris, tillKr } from "@/data/priser";

const k = (v: number) => kurspris.find((r) => r.veckor === v)!.kr;
const campus4 = tillKr(boendeEur.campus(4)!, eurSekReserv.rate);
const csn4 = csnFor(4, kurspris.find((r) => r.veckor === 4)!.kr);

export type Faq = { q: string; a: string };

/** Vanliga frågor, grupperade. Svaret står först i varje svar, så att det går att citera rakt av. */
export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "Priser och betalning",
    items: [
      {
        q: "Vad kostar en språkresa till Málaga?",
        a: `Kursen kostar från ${kr(k(2))} för två veckor och ${kr(k(4))} för fyra veckor, med 20 lektioner i veckan och anmälningsavgiften inräknad. Eget rum på skolans campus med frukost och middag kostar ungefär ${kr(campus4)} för fyra veckor, och är du 20 år eller äldre kan CSN ge ${kr(csn4.totalt)} för samma fyra veckor. Boendet är Malaca Institutos pris i euro, omräknat med aktuell kurs. Flyg, transfer och försäkring tillkommer.`,
      },
      {
        q: "Vad ingår i priset?",
        a: "I kurspriset ingår 20 lektioner i veckan à 50 minuter, anmälningsavgiften, kursböcker, två kulturaktiviteter i veckan, wifi och kursintyg. Boendet betalar du för sig: på campus och hos värdfamilj kan frukost och middag ingå, i delad lägenhet lagar du själv. Flyg, transfer, försäkring och avgifter för DELE- och SIELE-prov ingår inte.",
      },
      {
        q: "Kostar det något att ändra bokningen?",
        a: "Nej. Du kan ändra bokningen eller dela upp betalningen utan extra avgift.",
      },
      {
        q: "När betalar jag om jag har CSN?",
        a: "Om du har CSN betalar du resten när kursen börjar, så att du hinner få dina studiemedel först.",
      },
    ],
  },
  {
    title: "CSN",
    items: [
      {
        q: "Kan jag få CSN för en språkkurs i Spanien?",
        a: "Ja, från den 1 juli det år du fyller 20. Kursen ska hållas på plats, vara minst tre veckor lång, läsas på minst halvfart och avslutas med ett prov där du blir godkänd eller underkänd. 20 lektioner i veckan räknas som heltid.",
      },
      {
        q: "Hur mycket CSN kan jag få för en språkkurs utomlands?",
        a: `På heltid 2027 kan du få ${kr(csn2027.bidrag)} i bidrag, ${kr(csn2027.lan)} i lån och ${kr(csn2027.merkostnadslan)} i merkostnadslån per vecka. Du kan också låna upp till ${kr(csn2027.kursavgiftMax)} i veckan till kursavgiften och upp till ${kr(csn2027.forsakringMax)} i veckan till försäkring. För fyra veckor blir det ${kr(csn4.totalt)}, varav ${kr(csn4.bidrag)} är bidrag. Det är CSN som beslutar vad du får.`,
      },
      {
        q: "Kan jag få CSN om jag är 19 år?",
        a: "Du kan få studiemedel från den 1 juli det år du fyller 20. Är du född 2007 kan du alltså få CSN för kurser från den 1 juli 2027.",
      },
      {
        q: "Måste jag betala tillbaka CSN?",
        a: "Bidraget behöver du inte betala tillbaka. Lånen, även lånen till kursavgift, försäkring och resa, ska betalas tillbaka till CSN.",
      },
      {
        q: "Vilka papper behöver jag för CSN?",
        a: "CSN vill ha blanketten Intyg om språkkurs (5509W) ifylld av skolan. Den ordnar vi åt dig. Själva ansökan om studiemedel gör du på Mina sidor hos CSN.",
      },
    ],
  },
  {
    title: "Kurser och skolan",
    items: [
      {
        q: "Måste jag kunna spanska innan?",
        a: "Nej. Nybörjare börjar på fasta datum. Alla andra gör ett nivåtest när kursen börjar och hamnar i en grupp på rätt nivå, från A1 till C2.",
      },
      {
        q: "Hur stora är grupperna?",
        a: "Högst tolv elever i varje grupp. I DELE-förberedelsen är grupperna högst tio elever.",
      },
      {
        q: "Är Malaca Instituto en bra skola?",
        a: "Malaca Instituto grundades 1971 och är ackrediterat av Instituto Cervantes. Skolan är officiellt examenscenter för DELE och SIELE och medlem i Eaquals och IALC. Skolan skriver sina egna läromedel, och många av lärarna har arbetat där i över femton år.",
      },
      {
        q: "Kan jag ta DELE-examen i Málaga?",
        a: "Ja. Malaca Instituto är officiellt examenscenter för DELE och SIELE, så du kan skriva provet på skolan. Det finns också förberedande kurser inför DELE, för nivå B1 och B2 eller med privatlektioner för alla nivåer.",
      },
      {
        q: "Vilken kurs passar om jag är under 20?",
        a: "Young Adults är för dig som är 15 till 20 år. Kursen har 15 lektioner i veckan och ett fast program med aktiviteter och utflykter, på fasta datum på våren och sommaren.",
      },
    ],
  },
  {
    title: "Boende och trygghet",
    items: [
      {
        q: "Var bor man under kursen?",
        a: "Vi rekommenderar residenset på skolans campus. Där har alla rum eget badrum, frukost och middag ingår, och lektioner, restaurang och pool finns på samma område. Du kan också bo i en lägenhet som du delar med andra elever, eller hos en spansk värdfamilj nära skolan.",
      },
      {
        q: "Hur långt är det till stranden och centrum?",
        a: "Stranden i Pedregalejo ligger tio minuters promenad från skolan. Centrum nås på ungefär en kvart med buss.",
      },
      {
        q: "Är det tryggt för ungdomar?",
        a: "Receptionen på campus är bemannad dygnet runt, och lektioner, boende och mat finns på samma område. Young Adults har schema för både lektioner och aktiviteter. Du och ditt barn har kontakt med oss på svenska före, under och efter resan.",
      },
      {
        q: "Är en intresseanmälan bindande?",
        a: "Nej. Vi hör av oss, svarar på dina frågor och skickar ett prisförslag. Du bokar först när du har bestämt dig.",
      },
    ],
  },
];

export const allFaq = faqGroups.flatMap((g) => g.items);
