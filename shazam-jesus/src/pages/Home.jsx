import { creditsData } from '../data/creditsData';
import CreditCard from '../components/CreditCard';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Bienvenido a CreditSmart</h1>
        <p>Tu solución financiera al alcance de un clic</p>
      </div>

      <div className="credits-container">
        <h2>Nuestros Productos Crediticios</h2>
        <div className="credits-grid">
          {creditsData.map((credit) => (
            <CreditCard key={credit.id} credit={credit} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
