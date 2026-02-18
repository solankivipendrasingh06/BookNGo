import { ClerkProvoder } from '@clerk/clerk-react'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './client/src/context/AppContext'

const PUBLIISHABLE_KEY = impotr.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLIISHABLE_KEY) {
    throw new Error('Missing Publishable key')
}

createRoot(document.getElementById('root')).render(
    <ClerkProvoder PUBLIISHABLE_KEY={PUBLIISHABLE_KEY}>
        <BrowswerTouter>
            <AppProvider>
                <App />
            </AppProvider>
        </BrowswerTouter>
    </ClerkProvoder>
)