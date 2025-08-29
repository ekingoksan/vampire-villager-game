import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import UserMenuClient from './UserMenuClient'

export default async function UserBar() {
  const store = await cookies()
  const token = store.get('vv_session')?.value || ''
  let username = ''
  if (token) {
    const s = await db.session.findUnique({
      where: { token },
      include: { player: true }
    })
    username = s?.player?.username || ''
  }
  return <UserMenuClient username={username} />
}