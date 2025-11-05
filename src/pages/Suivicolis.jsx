// SuiviColis.jsx
import React, { useRef, useState, useOptimistic } from "react";
import NavBar from "../components/NavBar";
import { fetchTracking } from "../actions/trackingActions";
import "../styles/suivi.css";

function SuiviThread({ suivis, envoyerDemande }) {
  const formRef = useRef();

  // optimistic : on ajoute “Recherche en cours…” pendant l’appel
  const [optimisticSuivis, addOptimisticSuivi] = useOptimistic(
    suivis,
    (state, trackingNumber) => [
      ...state,
      {
        numero: trackingNumber,
        statut: "Recherche en cours…",
        sending: true,
      },
    ]
  );

  async function handleAction(formData) {
    const trackingNumber = formData.get("tracking");
    if (!trackingNumber) return;

    // 1. on affiche tout de suite
    addOptimisticSuivi(trackingNumber);

    // 2. on vide le champ
    formRef.current.reset();

    // 3. on fait le “vrai” appel
    await envoyerDemande(trackingNumber);
  }

  return (
    <>
      <h1 className="suivi-title">Suivre son colis</h1>

      <form className="suivi-form" action={handleAction} ref={formRef}>
        <input
          type="text"
          name="tracking"
          placeholder="N° de colis"
          className="suivi-input"
        />
        <button type="submit" className="suivi-btn">
          Valider
        </button>
      </form>

      <div className="suivi-liste">
        {optimisticSuivis.map((item, index) => (
          <div key={index} className="suivi-card">
            <p className="suivi-numero">Colis : {item.numero}</p>
            <p className="suivi-statut">
              Statut : {item.statut}
              {item.sending ? " ⏳" : ""}
            </p>
            {item.localisation && (
              <p className="suivi-loc">Dernière position : {item.localisation}</p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default function SuiviColis() {
  // état “vrai” : ce qu’on a vraiment reçu après l’appel
  const [suivis, setSuivis] = useState([]);

  async function envoyerDemande(trackingNumber) {
    const resultat = await fetchTracking(trackingNumber);
    setSuivis((prev) => [...prev, resultat]);
  }

  return (
    <>
      <NavBar />
      <main className="suivi-page">
        <SuiviThread suivis={suivis} envoyerDemande={envoyerDemande} />
      </main>
    </>
  );
}
