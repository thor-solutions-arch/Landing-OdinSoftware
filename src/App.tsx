import { Suspense, lazy, ReactNode } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { Auth0Provider } from '@auth0/auth0-react'
import { AppProvider } from './context/AppContext'

const Landing = lazy(() => import('./pages/Landing'))
const Aboutus = lazy(() => import('./pages/Aboutus'))
const Commerce = lazy(() => import('./pages/Commerce'))

function getRequiredEnv(name: 'VITE_AUTH0_DOMAIN' | 'VITE_AUTH0_CLIENT_ID'): string {
  const value = import.meta.env[name]

  if (!value) {
    throw new Error(`Missing Auth0 config. Set ${name}.`)
  }

  return value
}

const auth0Domain = getRequiredEnv('VITE_AUTH0_DOMAIN')
const auth0ClientId = getRequiredEnv('VITE_AUTH0_CLIENT_ID')

const LoadingFallback = () => (
  <div style={{ padding: '100px', textAlign: 'center' }}>Cargando...</div>
)

function Auth0ProviderWithNavigate({ children }: { children: ReactNode }) {
  const navigate = useNavigate()

  return (
    <Auth0Provider
      domain={auth0Domain}
      clientId={auth0ClientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
        scope: 'openid profile email',
      }}
      onRedirectCallback={(appState) => {
        navigate(appState?.returnTo ?? window.location.pathname, { replace: true })
      }}
    >
      {children}
    </Auth0Provider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Auth0ProviderWithNavigate>
        <AppProvider>
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <Landing />
                </Suspense>
              }
            />
            <Route
              path="/aboutus"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <Aboutus />
                </Suspense>
              }
            />
            <Route
              path="/commerce"
              element={
                <Suspense fallback={<LoadingFallback />}>
                  <Commerce />
                </Suspense>
              }
            />
          </Routes>
        </AppProvider>
      </Auth0ProviderWithNavigate>
    </BrowserRouter>
  )
}