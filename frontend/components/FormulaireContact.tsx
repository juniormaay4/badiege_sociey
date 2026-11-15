"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { envoyerContact, ErreurApi } from "@/lib/api";
import type { ErreursChamps } from "@/lib/types";

type Etat = "saisie" | "envoi" | "succes";

export function FormulaireContact({ sujetInitial = "" }: { sujetInitial?: string }) {
  const id = useId();
  const [etat, setEtat] = useState<Etat>("saisie");
  const [erreur, setErreur] = useState<string | null>(null);
  const [erreursChamps, setErreursChamps] = useState<ErreursChamps>({});

  async function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEtat("envoi");
    setErreur(null);
    setErreursChamps({});
    try {
      await envoyerContact({
        nom: String(f.get("nom") ?? ""),
        email: String(f.get("email") ?? ""),
        sujet: String(f.get("sujet") ?? ""),
        message: String(f.get("message") ?? ""),
        consentement: f.get("consentement") === "on",
        site_web: String(f.get("site_web") ?? ""),
      });
      setEtat("succes");
    } catch (err) {
      setEtat("saisie");
      if (err instanceof ErreurApi) {
        setErreursChamps(err.champs);
        setErreur(Object.keys(err.champs).length ? "Merci de corriger les champs signalés." : err.message);
      } else {
        setErreur("Une erreur inattendue est survenue. Merci de réessayer.");
      }
    }
  }

  if (etat === "succes") {
    return (
      <div role="status" className="carte border-green-200 bg-green-50">
        <h2 className="text-2xl font-bold">Merci, votre message est bien envoyé.</h2>
        <p className="mt-3">Gracia Ballossath vous répondra par e-mail dès que possible.</p>
        <Link href="/" className="btn-secondaire mt-6">
          Retour à l&apos;accueil
        </Link>
      </div>
    );
  }

  const erreurDe = (champ: string) => erreursChamps[champ]?.[0];
  const champ = (nom: string, libelle: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`${id}-${nom}`} className="font-medium">
        {libelle}
      </label>
      <input
        id={`${id}-${nom}`}
        name={nom}
        className="champ"
        aria-invalid={!!erreurDe(nom)}
        aria-describedby={erreurDe(nom) ? `${id}-${nom}-err` : undefined}
        {...props}
      />
      {erreurDe(nom) && (
        <p id={`${id}-${nom}-err`} className="mt-1 text-sm text-red-700">
          {erreurDe(nom)}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={soumettre} className="carte space-y-5" aria-describedby={`${id}-oblig`}>
      <p id={`${id}-oblig`} className="text-sm text-texte-doux">
        Tous les champs sont obligatoires.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {champ("nom", "Nom et prénom", { required: true, maxLength: 120, autoComplete: "name" })}
        {champ("email", "Adresse e-mail", { type: "email", required: true, autoComplete: "email" })}
      </div>
      {champ("sujet", "Sujet", { required: true, maxLength: 150, defaultValue: sujetInitial })}
      <div>
        <label htmlFor={`${id}-message`} className="font-medium">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className="champ"
          aria-invalid={!!erreurDe("message")}
          aria-describedby={erreurDe("message") ? `${id}-message-err` : undefined}
        />
        {erreurDe("message") && (
          <p id={`${id}-message-err`} className="mt-1 text-sm text-red-700">
            {erreurDe("message")}
          </p>
        )}
      </div>

      {/* Champ piège anti-spam : invisible pour les humains. */}
      <div className="champ-piege" aria-hidden="true">
        <label htmlFor={`${id}-site_web`}>Ne pas remplir ce champ</label>
        <input id={`${id}-site_web`} name="site_web" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex gap-3">
        <input
          id={`${id}-consentement`}
          name="consentement"
          type="checkbox"
          required
          className="mt-1 h-5 w-5 flex-none accent-nuit"
        />
        <label htmlFor={`${id}-consentement`} className="text-sm">
          J&apos;accepte que mes données soient utilisées pour répondre à ma demande, conformément à la{" "}
          <Link href="/confidentialite" className="font-medium underline">
            politique de confidentialité
          </Link>
          .
        </label>
      </div>
      {erreurDe("consentement") && <p className="text-sm text-red-700">{erreurDe("consentement")}</p>}

      <div aria-live="polite">
        {erreur && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{erreur}</p>}
      </div>

      <button type="submit" className="btn-principal" disabled={etat === "envoi"} aria-busy={etat === "envoi"}>
        {etat === "envoi" ? "Envoi en cours…" : "Envoyer mon message"}
      </button>
    </form>
  );
}
