import type { Pole } from "@/lib/types";

import { IMAGES, type Illustration } from "./images";

export interface DescriptionPole {
  pole: Exclude<Pole, "transversal">;
  ancre: string;
  titre: string;
  accroche: string;
  pourQui: string;
  travaille: string[];
  image: Illustration;
}

export const POLES: DescriptionPole[] = [
  {
    pole: "stage_alternance",
    ancre: "stage-alternance",
    titre: "Stage, alternance, apprentissage",
    accroche: "Trouver l'entreprise qui vous accueillera pendant vos études.",
    pourQui: "Étudiantes et étudiants en BTS, BUT, licence, master ou école spécialisée.",
    travaille: [
      "Définir le type de stage ou d'alternance recherché",
      "Un CV et une lettre de motivation adaptés",
      "Identifier des entreprises cibles",
      "Préparer les entretiens",
      "Organiser et suivre sa recherche",
    ],
    image: IMAGES.poleStageAlternance,
  },
  {
    pole: "premier_emploi",
    ancre: "premier-emploi",
    titre: "Premier emploi",
    accroche: "Passer du diplôme à la vie professionnelle avec un projet clair.",
    pourQui: "Jeunes diplômées et diplômés qui préparent leur entrée sur le marché du travail.",
    travaille: [
      "Bilan du parcours et des compétences",
      "Définition du projet professionnel",
      "CV et profil LinkedIn",
      "Stratégie de recherche d'emploi",
      "Préparation aux entretiens",
    ],
    image: IMAGES.polePremierEmploi,
  },
  {
    pole: "reprise_etudes",
    ancre: "reprise-etudes",
    titre: "Reprise d'études et formation",
    accroche: "Reprendre un parcours, se former ou se réorienter.",
    pourQui: "Jeunes ayant interrompu leurs études, sans diplôme ou en réorientation.",
    travaille: [
      "Analyse du parcours scolaire",
      "Identification des formations adaptées",
      "Choix de l'établissement",
      "Modalités d'inscription",
      "Suivi des démarches",
    ],
    image: IMAGES.poleRepriseEtudes,
  },
];
