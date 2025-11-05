import React from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Livraison_rapide from "../assets/Livraison_rapide.jpg";
import "../styles/accueil.css";

export default function Accueil() {
  return (
    <>
      <NavBar />
      <main className="home-page">
        {/* HERO */}
        <section
          className="hero"
          style={{ backgroundImage: `url(${Livraison_rapide})` }}
        >
          <div className="hero-overlay" />
          <div className="hero-inner container">
            <div className="hero-left">
              <p className="hero-badge">Livraison responsable • Crowdshipping</p>
              <h1 className="hero-title">
                Votre colis en toute sécurité,
                <span> zéro impact inutile.</span>
              </h1>
              <p className="hero-text">
                EcoDeli met en relation clients, coursiers, commerçants et
                prestataires pour une livraison plus souple, plus rapide et plus
                écologique.
              </p>
           {/* HERO   <div className="hero-actions">
                <Link to="/register?role=client" className="btn primary">
                  Créer mon compte client
                </Link>
                <Link to="/register?role=coursier" className="btn ghost">
                  Devenir coursier
                </Link>
              </div> */} 

              <div className="hero-meta">
                <div>
                  <strong>+250</strong>
                  <span>livraisons traitées / jour</span>
                </div>
                <div>
                  <strong>6</strong>
                  <span>entrepôts en France</span>
                </div>
                <div>
                  <strong>2018</strong>
                  <span>création d’EcoDeli</span>
                </div>
              </div>
            </div>

          {/*  <div className="hero-right">
              <div className="hero-card">
                <h3>Suivi de colis</h3>
                <p>Suivi en temps réel et notifications.</p>
              </div>
              <div className="hero-card">
                <h3>Stockage temporaire</h3>
                <p>Entrepôts Paris, Lyon, Marseille…</p>
              </div>
              <div className="hero-card">
                <h3>Services à la personne</h3>
                <p>Courses, transferts, accompagnement.</p>
              </div>
            </div> */}
          </div>
        </section>

        {/* 4 PROFILS */}
        <section className="roles container" id="roles">
          <h2 className="section-title">Rejoignez votre espace dédié</h2>
          <p className="section-subtitle">
            Choisissez le profil qui vous correspond sur la plateforme EcoDeli.
          </p>
          <div className="roles-grid">
            <Link className="role-card" to="">
              <h3>Service à la personne</h3>
              <p>Courses, transferts, accompagnement</p>
              <span className="more">Plus d'infos... &rarr;</span>
            </Link>
            <Link className="role-card" to="">
              <h3>Stockage temporaire</h3>
              <p>Entrepôts Paris, Lyon, Marseille…</p>
              <span className="more">Plus d'infos... &rarr;</span>
            </Link>
            <Link className="role-card" to="/suivicolis">
              <h3>Suivi de colis</h3>
              <p>Suivez votre colis en temps et en heure</p>
              <span className="more">Plus d'infos... &rarr;</span>
            </Link>
          </div>
        </section>

        {/* SECTION PRESENTATION */}
        <section className="about">
          <div className="container about-grid">
            <div>
              <p className="section-tag">À propos d’EcoDeli</p>
              <h2 className="section-title">
                La livraison qui prend soin de vous et de la planète
              </h2>
              <p>
                EcoDeli est un service de proximité qui simplifie vos courses,
                vos envois et vos prestations tout en réduisant l’impact
                écologique. Nous mettons en commun les trajets des particuliers
                et des professionnels pour éviter les tournées inutiles.
              </p>
              <ul className="about-list">
                <li>Livraison à domicile ou sur créneau.</li>
                <li>Partenariats avec les commerçants locaux.</li>
                <li>Tournées optimisées pour réduire l’empreinte carbone.</li>
              </ul>
            </div>
            <div className="about-box">
              <h3>Pourquoi choisir EcoDeli ?</h3>
              <ul>
                <li>✅ Gain de temps</li>
                <li>✅ Flexibilité des livraisons</li>
                <li>✅ Mise en relation sécurisée</li>
                <li>✅ Suivi et facturation centralisés</li>
              </ul>
              <Link to="/services" className="btn light">
                Voir nos services
              </Link>
            </div>
          </div>
        </section>

        {/* BANDEAU CHIFFRES */}
        <section className="stats">
          <div className="container stats-grid">
            <div>
              <span className="stats-number">+1 200</span>
              <span className="stats-label">utilisateurs enregistrés</span>
            </div>
            <div>
              <span className="stats-number">24/7</span>
              <span className="stats-label">plateforme disponible</span>
            </div>
            <div>
              <span className="stats-number">6</span>
              <span className="stats-label">sites & entrepôts</span>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="container cta-box">
            <div>
              <h2>Prêt à rejoindre la communauté EcoDeli ?</h2>
              <p>
                Créez votre compte selon votre profil et commencez à envoyer,
                livrer ou vendre.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/register" className="btn primary">
                Je m’inscris
              </Link>
              <Link to="/contacts" className="btn ghost">
                Nous contacter
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
