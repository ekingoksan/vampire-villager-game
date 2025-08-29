import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function Home() {
  const store = await cookies()
  const vvSession = store.get('vv_session')
  redirect(vvSession ? '/play' : '/login')
}