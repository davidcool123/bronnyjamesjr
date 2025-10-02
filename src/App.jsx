import { ThemeProvider } from './context/ThemeContext'
import Dashboard from './components/Dashboard'

const App = () => {
    return (
        <ThemeProvider>
            <div className="app">
                <Dashboard />
            </div>
        </ThemeProvider>
    )
}

export default App