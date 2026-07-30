import { useState } from 'react'
import type { AppView, ManagerPage, OwnerPage, Portal } from './types'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'

// Manager pages
import ManagerOverview from './pages/manager/Overview'
import Reservations from './pages/manager/Reservations'
import FloorPlan from './pages/manager/FloorPlan'
import Service from './pages/manager/Service'
import ManagerStaff from './pages/manager/Staff'
import MenuStatus from './pages/manager/MenuStatus'

// Owner pages
import OwnerOverview from './pages/owner/Overview'
import Satisfaction from './pages/owner/Satisfaction'
import Analytics from './pages/owner/Analytics'
import OwnerStaff from './pages/owner/Staff'
import Settings from './pages/owner/Settings'

type Screen = 'landing' | 'login' | AppView['screen']

type FullView =
  | { screen: 'landing' }
  | { screen: 'login' }
  | AppView

function ManagerContent({ page }: { page: ManagerPage }) {
  switch (page) {
    case 'overview': return <ManagerOverview />
    case 'reservations': return <Reservations />
    case 'floor-plan': return <FloorPlan />
    case 'service': return <Service />
    case 'staff': return <ManagerStaff />
    case 'menu': return <MenuStatus />
  }
}

function OwnerContent({ page }: { page: OwnerPage }) {
  switch (page) {
    case 'overview': return <OwnerOverview />
    case 'satisfaction': return <Satisfaction />
    case 'analytics': return <Analytics />
    case 'staff': return <OwnerStaff />
    case 'settings': return <Settings />
  }
}

export default function App() {
  const [view, setView] = useState<FullView>({ screen: 'landing' })

  const handleLogin = (portal: Portal) => {
    if (portal === 'manager') setView({ screen: 'manager', page: 'overview' })
    else setView({ screen: 'owner', page: 'overview' })
  }

  const handleLogout = () => setView({ screen: 'landing' })

  if (view.screen === 'landing') {
    return <Landing onSignIn={() => setView({ screen: 'login' })} />
  }

  if (view.screen === 'login') {
    return <Login onLogin={handleLogin} onBack={() => setView({ screen: 'landing' })} />
  }

  if (view.screen === 'manager') {
    const userName = 'Velora Manager'
    return (
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
        <Sidebar
          portal="manager"
          activePage={view.page}
          onNavigate={page => setView({ screen: 'manager', page: page as ManagerPage })}
          onLogout={handleLogout}
          userName={userName}
        />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Topbar portal="manager" userName={userName} />
          <main style={{ flex: 1, overflowY: 'auto', background: '#0a0a0a' }}>
            <ManagerContent page={view.page} />
          </main>
        </div>
      </div>
    )
  }

  // owner
  const userName = 'Velora Owner'
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        portal="owner"
        activePage={view.page}
        onNavigate={page => setView({ screen: 'owner', page: page as OwnerPage })}
        onLogout={handleLogout}
        userName={userName}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar portal="owner" userName={userName} />
        <main style={{ flex: 1, overflowY: 'auto', background: '#0a0a0a' }}>
          <OwnerContent page={view.page} />
        </main>
      </div>
    </div>
  )
}
