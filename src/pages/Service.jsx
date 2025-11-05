import { useDocumentTitle } from '../hooks/useDocumentTitle';

function APropos() {
  useDocumentTitle("Mon Site - À propos");
  
  return (
    <div>
      <h1>À propos de nous</h1>
      <p>Découvrez notre entreprise...</p>
    </div>
  );
}

export default APropos;