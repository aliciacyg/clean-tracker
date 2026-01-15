import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function AppShell() {
    return (
        <div className="app-shell">
            <header className="top-bar">
                <h1>Cleaning Tracker</h1>
            </header>
            
            <main className='content'>
                <Outlet />
            </main>
            
            <BottomNav />
        </div>
    )
}