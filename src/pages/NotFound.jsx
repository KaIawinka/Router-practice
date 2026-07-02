import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found container">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">Страница не найдена</h1>
      <p className="not-found__text">
        Проверьте адрес или вернитесь на главную страницу.
      </p>
      <Link to="/" className="btn btn--primary">
        На главную
      </Link>
    </section>
  );
}

export default NotFound;
