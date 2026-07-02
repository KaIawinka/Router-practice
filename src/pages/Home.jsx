import { Link } from "react-router-dom";
import "./Home.css";

const cards = [
  {
    title: "Компонентный подход",
    text: "Header, Footer и Layout вынесены в отдельные переиспользуемые компоненты.",
  },
  {
    title: "React Router",
    text: "Маршруты настроены в router.jsx через createBrowserRouter и вложенные Route.",
  },
  {
    title: "Адаптивная верстка",
    text: "Интерфейс перестраивается под мобильные, планшетные и десктопные экраны.",
  },
];

function Home() {
  return (
    <div className="home">
      <section className="hero container">
        <span className="hero__badge">Практика на React</span>
        <h1 className="hero__title">
          Простой современный сайт для отработки React Router
        </h1>
        <p className="hero__subtitle">
          Готовая структура с Header, Footer, Layout и страницами —
          удобная основа, чтобы тренировать маршрутизацию и верстку.
        </p>
        <div className="hero__actions">
          <Link to="/about" className="btn btn--primary">
            О проекте
          </Link>
          <Link to="/not-found-example" className="btn btn--ghost">
            Проверить 404
          </Link>
        </div>
      </section>

      <section className="container cards">
        {cards.map((card) => (
          <article key={card.title} className="card">
            <h3 className="card__title">{card.title}</h3>
            <p className="card__text">{card.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Home;
