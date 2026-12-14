/**
 * Alla bilder och filmklipp på ett ställe. Byt en bild här så byts den överallt.
 *
 * Källor:
 *  - "malaca-foto": Malaca Instituto, uppskalade 2x (ESRGAN) dec 2026.
 *  - "malaca-film": stillbilder och klipp ur Malacas egen film (bildytan 1920x864, utan undertexter).
 *  Användningen ska godkännas skriftligt av Malaca innan sajten går live.
 */
import type { StaticImageData } from "next/image";

import alcazaba from "@/assets/img/alcazaba.webp";
import atarazanas from "@/assets/img/atarazanas.webp";
import balkonger from "@/assets/img/balkonger.webp";
import concepcion from "@/assets/img/concepcion.webp";
import elev from "@/assets/img/elev.webp";
import larare from "@/assets/img/larare.webp";
import lariosJul from "@/assets/img/larios-jul.webp";
import larios from "@/assets/img/larios.webp";
import malagueta from "@/assets/img/malagueta.webp";
import natt from "@/assets/img/natt.webp";
import patio from "@/assets/img/patio.webp";
import pompidou from "@/assets/img/pompidou.webp";
import pool from "@/assets/img/pool.webp";
import rum from "@/assets/img/rum.webp";
import terrass from "@/assets/img/terrass-still.webp";
import tradgard from "@/assets/img/tradgard.webp";

export type Photo = { src: StaticImageData; alt: string; credit: string };

const foto = "Foto: Malaca Instituto";
const film = "Ur Malaca Institutos film";

export const photos = {
  campusBalkonger: { src: balkonger, alt: "Residensets vita fasad med runda balkonger, gröna undersidor och palmer framför", credit: foto },
  campusPool: { src: pool, alt: "Poolen på skolans terrass med solstolar och utsikt mot bergen i kvällsljus", credit: foto },
  campusTradgard: { src: tradgard, alt: "Trädgård med cypress, kaktus och vit balustrad som leder ner mot poolen", credit: foto },
  elevKlassrum: { src: elev, alt: "Leende elev i en ljus lektionssal", credit: foto },
  larare: { src: larare, alt: "Lärare framför whiteboard med ordet Familia", credit: film },
  rum: { src: rum, alt: "Elever i ett rum i residenset", credit: film },
  terrass: { src: terrass, alt: "Elever som läser och pratar på skolans terrass", credit: film },
  larios: { src: larios, alt: "Calle Larios, Málagas huvudgata, med människor som promenerar", credit: film },
  lariosJul: { src: lariosJul, alt: "Julbelysningen över Calle Larios", credit: film },
  alcazaba: { src: alcazaba, alt: "Promenad under Alcazaba, den moriska borgen mitt i stan", credit: film },
  pompidou: { src: pompidou, alt: "Centre Pompidous färgade glaskub vid hamnen", credit: film },
  atarazanas: { src: atarazanas, alt: "Det stora glasfönstret i saluhallen Atarazanas", credit: film },
  malagueta: { src: malagueta, alt: "En person vid vattnet med bergen i bakgrunden", credit: film },
  natt: { src: natt, alt: "Málaga från ovan en kväll", credit: film },
  patio: { src: patio, alt: "Morisk innergård med fontän", credit: film },
  concepcion: { src: concepcion, alt: "Botaniska trädgården La Concepción med paviljong och cypresser", credit: film },
} satisfies Record<string, Photo>;

/** Videoklipp ligger i public/media/video. Alla är ljudlösa. */
export const video = {
  hero: {
    desktop: "/media/video/hero-1920.mp4",
    desktopAv1: "/media/video/hero-1920-av1.mp4",
    mobile: "/media/video/hero-mobil.mp4",
    mobileAv1: "/media/video/hero-mobil-av1.mp4",
    poster: "/media/video/hero-poster.webp",
    posterMobile: "/media/video/hero-mobil-poster.webp",
  },
  klassrum: { src: "/media/video/klassrum.mp4", poster: "/media/video/klassrum.jpg" },
  terrass: { src: "/media/video/terrass.mp4", poster: "/media/video/terrass.jpg" },
  havet: { src: "/media/video/havet.mp4", poster: "/media/video/havet.jpg" },
  aktivitet: { src: "/media/video/aktivitet.mp4", poster: "/media/video/aktivitet.jpg" },
  matlagning: { src: "/media/video/matlagning.mp4", poster: "/media/video/matlagning.jpg" },
  lariosLjus: { src: "/media/video/larios-ljus.mp4", poster: "/media/video/larios-ljus.jpg" },
  lasning: { src: "/media/video/lasning.mp4", poster: "/media/video/lasning.jpg" },
  gata: { src: "/media/video/gata.mp4", poster: "/media/video/gata.jpg" },
  korridor: { src: "/media/video/korridor.mp4", poster: "/media/video/korridor.jpg" },
} as const;

export type Clip = { src: string; poster: string };
