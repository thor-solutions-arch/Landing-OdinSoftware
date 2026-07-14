import React from 'react'
import { usePermissions } from '../auth/usePermissions'
// @ts-ignore
import './SiteHeader.css'

export function SiteHeader() {
  const { user, isAuthenticated, isLoading, loginWithRedirect, logout, canEdit } = usePermissions()
  const cartCount = 0
  const userName = user?.name ?? user?.email ?? 'Editor'

  return (
    <header className="site-header">
      <div className="header__left">
        <a href="/" className="logo">
          Dormir<span>Co</span>
        </a>
      </div>

      <div className="search-bar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Buscar colchones..."
          className="search-input"
        />
      </div>

      <div className="header__right">
        <button className="btn-icon" aria-label="Favoritos">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="divider" />

        {!isLoading && (
          <>
            {isAuthenticated ? (
              <div className="auth-status">
                <span className="auth-status__badge">{canEdit ? 'Modo editor' : 'Acceso'}</span>
                <span className="auth-status__name">{userName}</span>
                <button
                  className="auth-action"
                  onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                >
                  Salir
                </button>
              </div>
            ) : (
              <button
                className="auth-action auth-action--primary"
                onClick={() => loginWithRedirect()}
              >
                Entrar
              </button>
            )}
          </>
        )}

        <div className="divider" />

        <button className="btn-icon btn-cart" aria-label="Carrito de compras">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </button>
      </div>
    </header>
  )
}