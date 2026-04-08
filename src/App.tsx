import { useState } from 'react'
import type { NavTab } from './types'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')

  return (
    <div style={styles.root}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main style={styles.main}>
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'analytics' && <PlaceholderPage title="Analytics" />}
        {activeTab === 'reports' && <PlaceholderPage title="Reports" />}
        {activeTab === 'settings' && <PlaceholderPage title="Settings" />}
      </main>
    </div>
  )
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={styles.placeholder}>
      <h2 style={{ color: '#64748b', fontWeight: 600 }}>{title}</h2>
      <p style={{ color: '#94a3b8' }}>This section is under construction.</p>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    backgroundColor: '#f0f4f8',
    overflow: 'hidden',
  },
  main: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
    minHeight: 0,
  },
  placeholder: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
}
