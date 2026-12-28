// src/features/catalog/components/CreditsList.jsx
import { CREDIT_ROLE_LABELS } from '@/constants/catalog';
import { CreditPhoto } from './CreditPhoto';
import './CreditsList.css';

export const CreditsList = ({ credits = [] }) =>
  credits.length > 0 && (
    <section>
      <h2 className="credits-title">Reparto y equipo</h2>
      <ul className="credits-list">
        {credits.map(({ id, personFullName, personPhotoUrl, role, characterName }) => (
          <li key={id} className="credits-item">
            <CreditPhoto name={personFullName} url={personPhotoUrl} />
            <span className="credits-text">
              <span className="credits-name">{personFullName}</span>
              <span className="credits-role">{characterName || CREDIT_ROLE_LABELS[role]}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
