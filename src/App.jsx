import React, { useState } from 'react';

const COUNTRIES = ['Russia', 'USA', 'Germany', 'France', 'Spain', 'Thailand', 'Japan'];

export default function App() {
  const [citizenship, setCitizenship] = useState('');
  const [destination, setDestination] = useState('');
  const [visaInfo, setVisaInfo] = useState(null);

  const handleCheckVisa = () => {
    // Мок-результат проверки визы
    const mockResult = {
      visaRequired: true,
      requirements: ['Паспорт 6 месяцев', 'Виза F-1']
    };
    setVisaInfo(mockResult);
  };

  const isButtonDisabled = !citizenship || !destination;

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Проверка визы</h1>

        <div className="field">
          <label className="label" htmlFor="citizenship">
            Гражданство
          </label>
          <select
            id="citizenship"
            className="select"
            value={citizenship}
            onChange={(e) => setCitizenship(e.target.value)}
          >
            <option value="">Ваше Гражданство</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="label" htmlFor="destination">
            Страна назначения
          </label>
          <select
            id="destination"
            className="select"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option value="">Выберите страну</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <button
          className="button"
          onClick={handleCheckVisa}
          disabled={isButtonDisabled}
        >
          Запустить проверку
        </button>

        {visaInfo && (
          <div className="result-card">
            <div className="result-header">Результат</div>
            <div className="result-row">
              <span className="result-label">Виза требуется:</span>
              <span className="result-value">
                {visaInfo.visaRequired ? 'Да' : 'Нет'}
              </span>
            </div>
            <div className="result-row column">
              <span className="result-label">Требования:</span>
              <ul className="requirements-list">
                {visaInfo.requirements.map((req) => (
                  <li key={req} className="requirement-item">
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

