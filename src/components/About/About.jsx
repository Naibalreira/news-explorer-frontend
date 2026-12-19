import "./About.css";
import authorImage from "../../images/author.svg";

function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <img
        className="about__image"
        src={authorImage}
        alt="Ilustração representando a autora, Naiara Sousa Soares"
      />
      <div className="about__content">
        <h2 className="about__title" id="about-title">
          Sobre a autora
        </h2>
        <p className="about__text">
          Sou Naiara Sousa Soares, formada em Arquitetura e Urbanismo e com seis
          anos de experiência em gestão de frotas. Hoje estou em transição para
          a área de tecnologia: estudo desenvolvimento web na TripleTen e
          Inteligência Artificial na FIAP.
        </p>
        <p className="about__text">
          Neste curso aprendi HTML, CSS, JavaScript, React, Node.js, Express e
          MongoDB, além de publicar aplicações na nuvem. O NewsExplorer é o meu
          projeto final: um site para buscar notícias e guardar as favoritas.
        </p>
      </div>
    </section>
  );
}

export default About;
