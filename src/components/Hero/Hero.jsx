import "./Hero.css";

// Topo da página inicial: fundo com foto, cabeçalho e formulário de busca
function Hero({ children }) {
  return <div className="hero">{children}</div>;
}

export default Hero;
