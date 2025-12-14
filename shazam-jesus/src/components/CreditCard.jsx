import './CreditCard.css';

function CreditCard({ credit }) {
  return (
    <div className="credit-card">
      <div className="credit-icon">{credit.icon}</div>
      <h3>{credit.name}</h3>
      <p className="credit-description">{credit.description}</p>
      <div className="credit-details">
        <div className="detail-item">
          <span className="detail-label">Monto:</span>
          <span className="detail-value">
            ${credit.minAmount.toLocaleString()} - ${credit.maxAmount.toLocaleString()}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Tasa:</span>
          <span className="detail-value">{credit.interestRate}% anual</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Plazo:</span>
          <span className="detail-value">
            {credit.minTerm} - {credit.maxTerm} meses
          </span>
        </div>
      </div>
    </div>
  );
}

export default CreditCard;
