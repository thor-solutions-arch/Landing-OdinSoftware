import React, { useEffect } from 'react'
import { SiteHeader } from '../components/SiteHeader'
import { FilterSidebar } from '../components/FilterSidebar'
import { PageHero } from '../components/PageHero'
import { ProductCatalog } from '../components/ProductCatalog'
import { usePermissions } from '../auth/usePermissions'
import './Commerce.css' // @ts-ignore

export default function Commerce() {
  const { isLoading, isAuthenticated, loginWithRedirect } = usePermissions()

  useEffect(() => {
    if (isLoading || isAuthenticated) {
      return
    }

    void loginWithRedirect({
      appState: {
        returnTo: '/commerce',
      },
    })
  }, [isAuthenticated, isLoading, loginWithRedirect])

  if (isLoading || !isAuthenticated) {
    return (
      <div className="commerce-auth-gate">
        <p>Redirigiendo al login...</p>
      </div>
    )
  }

  return (
    <>
      <SiteHeader />
      <FilterSidebar />
      <main>
        <PageHero />
        <ProductCatalog />
      </main>
    </>
  )
}