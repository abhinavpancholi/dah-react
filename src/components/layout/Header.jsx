import React from 'react';

/**
 * Header — Light Theme
 * Exact same structure as labor-react Header
 */
export default function Header() {
  return (
    <header className="tdd-header labor-header dah-header">
      {/* Left — Map icon & GRIT Badge */}
      <div className="tdd-header__left labor-header__left dah-header__left">
        <img
          src="/indiamap.png"
          alt="Gujarat Map"
          style={{ height: 50, width: 'auto', borderRadius: 4, objectFit: 'contain' }}
        />
      </div>

      {/* Center — Titles */}
      <div className="tdd-header__title-block labor-header__title-block dah-header__title-block">
        <div className="tdd-header__title labor-header__title dah-header__title">
          Viksit  Rajya  Institution  For  Transformation
        </div>
        <div className="tdd-header__subtitle labor-header__subtitle dah-header__subtitle">
          Animal Husbandry, Fisheries and Co-Operatives Department
        </div>
      </div>

      {/* Right — Profile badge */}
      <div className="tdd-header__profile labor-header__profile dah-header__profile">
        <img
          src="/vikistrajyalogo.png"
          alt="Profile"
          style={{ height: 50, width: 'auto', borderRadius: 4, objectFit: 'contain' }}
        />
      </div>
    </header>
  );
}
