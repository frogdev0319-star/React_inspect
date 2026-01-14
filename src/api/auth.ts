import httpClient from './httpClient'

export interface LoginPayload {
  email: string
  password: string
  remember: boolean
}

export const login = async ({ email, password, remember }: LoginPayload) => {
  const response = await httpClient.post('/login', {
    email,
    password,
    remember,
  })
  return response.data
}
