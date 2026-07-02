import "./About.css";

function About() {
  return (
    <section className="about container">
      <h1 className="about__title">О проекте</h1>
      <p className="about__text">
        Это учебный шаблон на React и React Router. Он показывает, как
        собрать общий Layout с Header и Footer, вынести страницы в отдельные
        компоненты и настроить маршрутизацию через createBrowserRouter.
      </p>
      <ul className="about__list">
        <li>Единый Layout для всех страниц</li>
        <li>Вложенные маршруты через Outlet</li>
        <li>Обработка несуществующих маршрутов (404)</li>
        <li>Адаптивная верстка без сторонних UI-библиотек</li>
      </ul>
    </section>
  );
}

export default About;
