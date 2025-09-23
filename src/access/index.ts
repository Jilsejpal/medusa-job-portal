import { Access, FieldAccess, User } from 'payload'

export const anyone: Access = ({ req }): boolean => {
  return true
}
export const noOne: Access = ({ req }): boolean => {
  return false
}

export const isAdminAccess: Access = ({ req }): boolean => {
  const user = req.user as User
  return user?.role === 'admin'
}
export const isAdminAccessField: FieldAccess<any, any> = ({ req }): boolean => {
  const user = req.user as User
  return user?.role === 'admin'
}

export const isAdminOrSelf: Access = ({ req }) => {
  const user = req.user as User | undefined
  if (!user) return false

  if (user.role === 'admin') return true
  return {
    'email.email': {
      equals: user.email,
    },
  }
}

export function hideForEmployees({ user }: { user: User }): boolean {
  return user?.role === 'employee'
}
export function hideForEditors({ user }: { user: User }): boolean {
  return user?.role === 'editor'
}
