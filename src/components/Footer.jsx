import React from "react";
import "../styles/footer.css"; 


export default function Footer() {
  return (
    <footer className="signup-footer">
      <div className="footer-inner container">
        {/* === Colonne 1 : Réseaux sociaux === */}
        <div className="footer-col">
          <div className="socials">
            <a href="#" aria-label="facebook">𝔣</a>
            <a href="#" aria-label="instagram">◎</a>
            <a href="#" aria-label="youtube">▶</a>
            <a href="#" aria-label="linkedin">in</a>
          </div>
        </div>

        {/* === Colonne 2 : Use cases === */}
        <div className="footer-col">
          <h4>Use cases</h4>
          <ul>
            <li>UI design</li>
            <li>UX design</li>
            <li>Wireframing</li>
            <li>Diagramming</li>
            <li>Brainstorming</li>
            <li>Team collaboration</li>
          </ul>
        </div>

        {/* === Colonne 3 : Explore === */}
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>Design</li>
            <li>Prototyping</li>
            <li>Design systems</li>
            <li>Collaboration features</li>
            <li>Design process</li>
          </ul>
        </div>

        {/* === Colonne 4 : Resources === */}
        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li>Best practices</li>
            <li>Color wheel</li>
            <li>Support</li>
            <li>Developers</li>
            <li>Resource library</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
