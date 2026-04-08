import { useState } from 'react'
import type { NavTab } from '../../types'

interface HeaderProps {
  activeTab: NavTab
  onTabChange: (tab: NavTab) => void
}

const NAV_TABS: { id: NavTab; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
]

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const [searchValue, setSearchValue] = useState('')

  return (
    <header style={styles.header}>
      {/* Logo */}
      <div style={styles.logo}>Cebu Insight LGU</div>

      {/* Navigation */}
      <nav style={styles.nav}>
        {NAV_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              ...styles.navTab,
              ...(activeTab === tab.id ? styles.navTabActive : {}),
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Search */}
      <div style={styles.searchWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search municipalities or data layers..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      {/* Right actions */}
      <div style={styles.actions}>
        <div style={styles.liveStatus}>
          <span style={styles.liveDot} />
          <span style={styles.liveText}>LIVE FROM GOOGLE SHEETS</span>
        </div>

        <button style={styles.iconBtn} title="Notifications">
          🔔
        </button>
        <button style={styles.iconBtn} title="Help">
          ❓
        </button>
        <button style={styles.avatarBtn} title="User profile">
          <span style={styles.avatarInitial}>Y</span>
        </button>
      </div>
    </header>
  )
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 24,
    height: 56,
    padding: '0 20px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexShrink: 0,
  },
  logo: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1d4ed8',
    whiteSpace: 'nowrap',
    letterSpacing: '-0.3px',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    height: '100%',
  },
  navTab: {
    padding: '0 12px',
    height: '100%',
    background: 'none',
    border: 'none',
    borderBottom: '2px solid transparent',
    cursor: 'pointer',
    fontSize: 14,
    color: '#64748b',
    fontWeight: 500,
    transition: 'color 0.15s',
  },
  navTabActive: {
    color: '#1d4ed8',
    borderBottom: '2px solid #1d4ed8',
    fontWeight: 600,
  },
  searchWrapper: {
    flex: 1,
    maxWidth: 340,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    padding: '6px 14px',
  },
  searchIcon: {
    fontSize: 13,
    opacity: 0.5,
  },
  searchInput: {
    flex: 1,
    border: 'none',
    background: 'none',
    outline: 'none',
    fontSize: 13,
    color: '#334155',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginLeft: 'auto',
  },
  liveStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '5px 12px',
    border: '1px solid #e2e8f0',
    borderRadius: 20,
    cursor: 'default',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: '#22c55e',
    display: 'inline-block',
  },
  liveText: {
    fontSize: 11,
    fontWeight: 600,
    color: '#334155',
    letterSpacing: '0.3px',
  },
  iconBtn: {
    width: 32,
    height: 32,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: 'none',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: 16,
  },
  avatarBtn: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  avatarInitial: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: '50%',
    backgroundColor: '#1d4ed8',
    color: '#fff',
    fontSize: 13,
    fontWeight: 700,
  },
}
