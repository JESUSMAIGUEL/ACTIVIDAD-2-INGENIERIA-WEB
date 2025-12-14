import { useState } from 'react';
import { creditsData } from '../data/creditsData';
import './CreditForm.css';

function CreditForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    creditType: '',
    amount: '',
    term: ''
  });

  const [errors, setErrors] = useState({});
  const [monthlyPayment, setMonthlyPayment] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [applications, setApplications] = useState([]);

  // Validaciones en tiempo real
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'El nombre es requerido';
        } else if (value.length < 3) {
          newErrors.name = 'El nombre debe tener al menos 3 caracteres';
        } else {
          delete newErrors.name;
        }
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          newErrors.email = 'El email es requerido';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Email inválido';
        } else {
          delete newErrors.email;
        }
        break;
      case 'phone':
        const phoneRegex = /^\d{10}$/;
        if (!value.trim()) {
          newErrors.phone = 'El teléfono es requerido';
        } else if (!phoneRegex.test(value)) {
          newErrors.phone = 'El teléfono debe tener 10 dígitos';
        } else {
          delete newErrors.phone;
        }
        break;
      case 'creditType':
        if (!value) {
          newErrors.creditType = 'Selecciona un tipo de crédito';
        } else {
          delete newErrors.creditType;
        }
        break;
      case 'amount':
        if (!value) {
          newErrors.amount = 'El monto es requerido';
        } else if (parseFloat(value) <= 0) {
          newErrors.amount = 'El monto debe ser mayor a 0';
        } else {
          const selectedCredit = creditsData.find(c => c.id === parseInt(formData.creditType));
          if (selectedCredit) {
            if (parseFloat(value) < selectedCredit.minAmount || parseFloat(value) > selectedCredit.maxAmount) {
              newErrors.amount = `El monto debe estar entre $${selectedCredit.minAmount.toLocaleString()} y $${selectedCredit.maxAmount.toLocaleString()}`;
            } else {
              delete newErrors.amount;
            }
          }
        }
        break;
      case 'term':
        if (!value) {
          newErrors.term = 'El plazo es requerido';
        } else if (parseInt(value) <= 0) {
          newErrors.term = 'El plazo debe ser mayor a 0';
        } else {
          const selectedCredit = creditsData.find(c => c.id === parseInt(formData.creditType));
          if (selectedCredit) {
            if (parseInt(value) < selectedCredit.minTerm || parseInt(value) > selectedCredit.maxTerm) {
              newErrors.term = `El plazo debe estar entre ${selectedCredit.minTerm} y ${selectedCredit.maxTerm} meses`;
            } else {
              delete newErrors.term;
            }
          }
        }
        break;
    }

    setErrors(newErrors);
  };

  // Calcular cuota mensual
  const calculateMonthlyPayment = (amount, term, rate) => {
    if (!amount || !term || !rate) return null;

    const principal = parseFloat(amount);
    const monthlyRate = parseFloat(rate) / 100 / 12;
    const numPayments = parseInt(term);

    // Fórmula de amortización
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                    (Math.pow(1 + monthlyRate, numPayments) - 1);

    return payment.toFixed(2);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    validateField(name, value);

    // Calcular cuota mensual automáticamente
    if (name === 'amount' || name === 'term' || name === 'creditType') {
      const selectedCredit = creditsData.find(c => c.id === parseInt(newFormData.creditType));
      if (selectedCredit && newFormData.amount && newFormData.term) {
        const payment = calculateMonthlyPayment(
          newFormData.amount,
          newFormData.term,
          selectedCredit.interestRate
        );
        setMonthlyPayment(payment);
      } else {
        setMonthlyPayment(null);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar todos los campos
    Object.keys(formData).forEach(key => {
      validateField(key, formData[key]);
    });

    // Verificar si hay errores
    if (Object.keys(errors).length === 0) {
      setShowSummary(true);
    }
  };

  const confirmSubmit = () => {
    const selectedCredit = creditsData.find(c => c.id === parseInt(formData.creditType));
    
    const newApplication = {
      id: applications.length + 1,
      ...formData,
      creditName: selectedCredit.name,
      interestRate: selectedCredit.interestRate,
      monthlyPayment: monthlyPayment,
      date: new Date().toLocaleDateString()
    };

    setApplications([...applications, newApplication]);
    setShowSuccess(true);
    setShowSummary(false);

    // Limpiar formulario después de 2 segundos
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        creditType: '',
        amount: '',
        term: ''
      });
      setMonthlyPayment(null);
      setShowSuccess(false);
    }, 3000);
  };

  const selectedCredit = creditsData.find(c => c.id === parseInt(formData.creditType));

  return (
    <div className="credit-form-page">
      <div className="form-header">
        <h1>Solicitar Crédito</h1>
        <p>Completa el formulario y obtén una respuesta inmediata</p>
      </div>

      <div className="form-container">
        {showSuccess && (
          <div className="success-message">
            <span className="success-icon">✅</span>
            <h3>¡Solicitud Enviada con Éxito!</h3>
            <p>Nos pondremos en contacto contigo pronto</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="credit-form">
          <div className="form-section">
            <h3>Información Personal</h3>
            
            <div className="form-group">
              <label htmlFor="name">Nombre Completo *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono (10 dígitos) *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="1234567890"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-section">
            <h3>Información del Crédito</h3>
            
            <div className="form-group">
              <label htmlFor="creditType">Tipo de Crédito *</label>
              <select
                id="creditType"
                name="creditType"
                value={formData.creditType}
                onChange={handleChange}
                className={errors.creditType ? 'error' : ''}
              >
                <option value="">Selecciona un crédito</option>
                {creditsData.map(credit => (
                  <option key={credit.id} value={credit.id}>
                    {credit.icon} {credit.name} - Tasa: {credit.interestRate}%
                  </option>
                ))}
              </select>
              {errors.creditType && <span className="error-message">{errors.creditType}</span>}
            </div>

            {selectedCredit && (
              <div className="credit-info">
                <p>📊 Monto permitido: ${selectedCredit.minAmount.toLocaleString()} - ${selectedCredit.maxAmount.toLocaleString()}</p>
                <p>📅 Plazo permitido: {selectedCredit.minTerm} - {selectedCredit.maxTerm} meses</p>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="amount">Monto Solicitado *</label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0"
                className={errors.amount ? 'error' : ''}
              />
              {errors.amount && <span className="error-message">{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="term">Plazo (meses) *</label>
              <input
                type="number"
                id="term"
                name="term"
                value={formData.term}
                onChange={handleChange}
                placeholder="0"
                className={errors.term ? 'error' : ''}
              />
              {errors.term && <span className="error-message">{errors.term}</span>}
            </div>
          </div>

          {monthlyPayment && (
            <div className="monthly-payment">
              <h3>💵 Cuota Mensual Estimada</h3>
              <p className="payment-amount">${parseFloat(monthlyPayment).toLocaleString()}</p>
              <p className="payment-detail">
                Pagarás ${(parseFloat(monthlyPayment) * parseInt(formData.term)).toLocaleString()} en total
              </p>
            </div>
          )}

          <button type="submit" className="submit-button">
            Ver Resumen
          </button>
        </form>
      </div>

      {showSummary && (
        <div className="modal-overlay" onClick={() => setShowSummary(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Resumen de tu Solicitud</h2>
            <div className="summary-details">
              <p><strong>Nombre:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Teléfono:</strong> {formData.phone}</p>
              <p><strong>Tipo de Crédito:</strong> {selectedCredit?.name}</p>
              <p><strong>Monto:</strong> ${parseFloat(formData.amount).toLocaleString()}</p>
              <p><strong>Plazo:</strong> {formData.term} meses</p>
              <p><strong>Tasa de Interés:</strong> {selectedCredit?.interestRate}% anual</p>
              <p className="highlight"><strong>Cuota Mensual:</strong> ${parseFloat(monthlyPayment).toLocaleString()}</p>
            </div>
            <div className="modal-buttons">
              <button onClick={() => setShowSummary(false)} className="cancel-button">
                Cancelar
              </button>
              <button onClick={confirmSubmit} className="confirm-button">
                Confirmar Solicitud
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreditForm;
