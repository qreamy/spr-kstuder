"use client";

import { useEffect, useRef, useState } from "react";
import { ChapterHead } from "@/components/ChapterHead";
import { LoopVideo } from "@/components/LoopVideo";
import { video, type Clip } from "@/data/media";
import { canAutoplay } from "@/lib/motion";

type Step = { time: string; title: string; text: string; es: string; sv: string; clip: Clip };

const steps: Step[] = [
  { time: "Förmiddag", title: "Lektioner", text: "Förmiddagen går till spanska, i små grupper med en lärare som bara pratar spanska.", es: "Buenos días a todos.", sv: "God morgon allihop.", clip: video.klassrum },
  { time: "Lunch", title: "Terrassen", text: "Lunch i skuggan med elever från hela världen. Spanskan blir det gemensamma språket.", es: "¿Comemos juntos?", sv: "Ska vi äta tillsammans?", clip: video.lasning },
  { time: "Eftermiddag", title: "Stranden", text: "Tio minuter nerför backen ligger Pedregalejo, med fiskebåtar och strandbarer.", es: "Vamos a la playa.", sv: "Vi går till stranden.", clip: video.havet },
  { time: "Tidig kväll", title: "Dans eller mat", text: "Flamenco, salsa eller matlagning i skolans kök, för dig som valt en kurs med dans eller mat.", es: "Otra vez, desde el principio.", sv: "En gång till, från början.", clip: video.aktivitet },
  { time: "Kväll", title: "Calle Larios", text: "I Spanien börjar kvällen sent. Tapas i gamla stan, och i december lyser hela gatan.", es: "La noche es joven.", sv: "Natten är ung.", clip: video.lariosLjus },
];

const STEP_MS = 7000;

/** En dag på skolan i fem scener: en stor filmruta och fem klickbara tider. Byter scen av sig själv tills man väljer. */
export function DayStory() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setAuto(canAutoplay());
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, auto, visible]);

  const step = steps[active];

  return (
    <section ref={ref} aria-labelledby="dag-rubrik" className="bg-natt py-20 text-kalk md:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-end">
        <ChapterHead className="lg:col-span-7" name="En dag på Malaca" id="dag-rubrik" tone="ljus" title="En vanlig dag på skolan" />
        <p className="max-w-[30rem] text-kalk/75 lg:col-span-5 lg:pb-2">
          Välj en del av dagen för att se vad som händer på skolan och i stan.
        </p>
      </div>

      <div className="wrap mt-10 md:mt-14">
        <div className="mx-auto md:max-w-[calc(62svh*2.22)]">
        <div className="korn-top relative aspect-[16/10] overflow-hidden rounded-[20px] bg-natt-2 md:aspect-[2.22/1]">
          {steps.map((s, i) => (
            <div key={s.time} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}>
              <LoopVideo src={s.clip.src} poster={s.clip.poster} active={i === active} className="h-full w-full object-cover" />
            </div>
          ))}
                  </div>

        <div
          role="tablist"
          aria-label="Delar av dagen"
          className="mt-5 grid grid-cols-5 gap-2 md:gap-4"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const next = (active + (e.key === "ArrowRight" ? 1 : steps.length - 1)) % steps.length;
            setActive(next);
            setAuto(false);
            (e.currentTarget.children[next] as HTMLElement | undefined)?.focus();
          }}
        >
          {steps.map((s, i) => (
            <button
              key={s.time}
              role="tab"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              aria-controls="dag-text"
              onClick={() => { setActive(i); setAuto(false); }}
              className="group min-h-11 text-left"
            >
              <span className="relative block h-[3px] overflow-hidden rounded-full bg-kalk/15">
                <span
                  key={`${active}-${auto}`}
                  className={`absolute inset-y-0 left-0 rounded-full bg-sol ${i < active ? "w-full" : i === active ? (auto && visible ? "day-progress" : "w-full") : "w-0"}`}
                  style={{ ["--dur" as string]: `${STEP_MS}ms` }}
                />
              </span>
              <span className={`mt-3 whitespace-nowrap text-[0.85rem] font-semibold transition-colors ${i === active ? "block text-kalk" : "sr-only text-kalk/55 group-hover:text-kalk/80 md:not-sr-only md:block"}`}>{s.time}</span>
              <span className={`hidden text-[1.05rem] transition-colors md:block ${i === active ? "text-kalk" : "text-kalk/55 group-hover:text-kalk/80"}`}>{s.title}</span>
            </button>
          ))}
        </div>

        <div id="dag-text" role="tabpanel" aria-live="polite" className="mt-8 grid gap-2 md:grid-cols-12">
          <h3 className="font-display text-[1.9rem] leading-tight md:col-span-4 md:text-[2.3rem]">{step.title}</h3>
          <p className="max-w-[36rem] text-[1.08rem] text-kalk/80 md:col-span-8 md:pt-2">{step.text}</p>
        </div>
        </div>
      </div>
    </section>
  );
}
