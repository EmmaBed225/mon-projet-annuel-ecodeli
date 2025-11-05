import React from "react";
import { useLoginForm } from "../hooks/useLoginForm";
import { Link } from "react-router-dom"; 
import "../styles/login.css";
import LogoMark from "../assets/LogoDeli_1.png";
import LogoWordmark from "../assets/LogoDeli-2.png";

export default function LoginPage() {
  const {
    register,
    submit,
    formState: { errors, isValid, isSubmitting },
  } = useLoginForm((data) => {
    console.log("Login payload:", data);
  });

  return (
    <main className="login-page">
      <section className="login-card">
        {/* Colonne gauche (promo/branding) */}
<aside className="promo">
  <header className="brand">
    {/* Les deux logos, tu peux en garder un seul si tu veux */}
    <img src={LogoMark} className="brand-mark" alt="Logo" />
    <img src={LogoWordmark} className="brand-word" alt="VALA" />
  </header>

  {/* Texte d’introduction */}
  <h2 className="promo-title">Pas encore de compte ?</h2>
  <p className="promo-sub">Créez votre identifiant gratuitement.</p>

  {/* 🔗 Lien interne vers la page d’inscription */}
  <Link to="/register?role=client" className="btn ghost">
    Créez un compte
  </Link>

  {/* Phrase en bas */}
  <p className="promo-foot">
    Inscrivez-vous dès maintenant et profitez de nos offres.
  </p>
</aside>


        {/* Colonne droite (formulaire) */}
        <section className="panel">
          <h3 className="panel-title">Connexion</h3>

          <form className="form" onSubmit={submit} noValidate>
            {/* Email */}
            <label htmlFor="email" className="label">
              Adresse courriel
            </label>
            <input
              id="email"
              type="email"
              className={`input ${errors.email ? "input-error" : ""}`}
              placeholder="nom@exemple.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="error">{errors.email.message}</p>
            )}

            {/* Password */}
            <label htmlFor="password" className="label">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              className={`input ${errors.password ? "input-error" : ""}`}
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}

            {/* Remember */}
            <label className="remember">
              <input type="checkbox" {...register("remember")} />
              <span>Rester connecté</span>
            </label>

            {/* Actions principaux */}
            <div className="actions">
              <button
                type="submit"
                className="btn primary"
                disabled={!isValid || isSubmitting}
              >
                {isSubmitting ? "Connexion..." : "Connexion"}
              </button>

              <button
                type="button"
                className="btn secondary"
                onClick={() => alert("Lien de réinitialisation…")}
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Boutons sociaux */}
            <div className="socials">
              <button
                type="button"
                className="btn social fb"
                onClick={() => alert("OAuth Facebook")}
              >
                <SvgFacebook className="icon" />
                <span>Signer avec Facebook</span>
              </button>

              <button
                type="button"
                className="btn social google"
                onClick={() => alert("OAuth Google")}
              >
                <SvgGoogle className="icon" />
                <span>Signer avec Google</span>
              </button>
            </div>
          </form>
        </section>
      </section>
    </main>
  );
}

/** Icône Facebook (SVG inline pour éviter des dépendances) */
function SvgFacebook(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M22 12.06C22 6.49 17.52 2 11.95 2S2 6.49 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9V12.1h2.54V9.94c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.22.2 2.22.2v2.44h-1.25c-1.23 0-1.61.77-1.61 1.56v1.83h2.74l-.44 2.87h-2.3V22c4.78-.76 8.43-4.92 8.43-9.94Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Icône Google (SVG inline) */
function SvgGoogle(props) {
  return (
    <svg viewBox="0 0 533.5 544.3" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M533.5 278.4c0-18.6-1.7-37.2-5.4-55.2H272.1v104.6h146.9c-6.2 33.5-25.6 62-54.5 80.9v67.2h88.2c51.6-47.5 80.8-117.5 80.8-197.5z"
      />
      <path
        fill="currentColor"
        d="M272.1 544.3c73.5 0 135.4-24.3 180.5-65.9l-88.2-67.2c-24.5 16.5-55.8 26-92.3 26-70.9 0-131-47.9-152.5-112.3H29.6v70.4C75 488 167.7 544.3 272.1 544.3z"
        opacity=".6"
      />
      <path
        fill="currentColor"
        d="M119.6 325c-6.4-19-10.1-39.3-10.1-60.1s3.7-41.2 10.1-60.1V134.4H29.6C10.8 171.3 0 214 0 264.9s10.8 93.6 29.6 130.5l90-70.4z"
        opacity=".4"
      />
      <path
        fill="currentColor"
        d="M272.1 106.7c39.9 0 75.6 13.7 103.8 40.6l77.9-77.9C407.5 25.7 345.6 0 272.1 0 167.7 0 75 56.9 29.6 178.9l90 70.4c21.5-64.4 81.6-112.6 152.5-112.6z"
        opacity=".2"
      />
    </svg>
  );
}
