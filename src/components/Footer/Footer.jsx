import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__author">Developed by Eric Vega</p>
      <p className="footer__year">{new Date().getFullYear()}</p>
    </footer>
  );
}
