import './Navbar.css';

function Navbar({ currentPage, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon">💳</span>
          <h1>CreditSmart</h1>
        </div>
        <ul className="navbar-menu">
          <li>
            <button 
              className={currentPage === 'home' ? 'active' : ''}
              onClick={() => onNavigate('home')}
            >
              Inicio
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'simulator' ? 'active' : ''}
              onClick={() => onNavigate('simulator')}
            >
              Simulador
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'form' ? 'active' : ''}
              onClick={() => onNavigate('form')}
            >
              Solicitar Crédito
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
