import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          © {year} PracRouter. Учебный проект для практики React.
        </p>
        <div className="footer__links">
          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className="footer__link"
          >
            React
          </a>
          <a
            href="https://reactrouter.com"
            target="_blank"
            rel="noreferrer"
            className="footer__link"
          >
            React Router
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
