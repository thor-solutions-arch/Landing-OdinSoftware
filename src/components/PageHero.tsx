import React from 'react';
// @ts-ignore
import './PageHero.css';

export function PageHero() {
  return (
    <div className="page-hero">
      <p className="page-hero__eyebrow">Catálogo</p>
      <h1 className="page-hero__title">El descanso que<br />merecés, cada noche.</h1>
      <p className="page-hero__sub">
        Colchones artesanales con materiales seleccionados. Calidad que se siente desde la primera noche.
      </p>
    </div>
  );
}
