import { useAuth0 } from '@auth0/auth0-react'

export function usePermissions() {
  const auth = useAuth0()

  return {
    ...auth,
    canEdit: auth.isAuthenticated,
  }
}