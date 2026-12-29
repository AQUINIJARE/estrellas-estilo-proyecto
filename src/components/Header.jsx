import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="main-header">
      <div className="logo">
        <Link to="/">
          <img src="/icon/logo-estrellas.jpeg" alt="estrellas-estilo-logo" />
        </Link>
      </div>
      <nav>
        <ul>
          <li><Link to="/">Sobre mí</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/resultados">Resultados</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;