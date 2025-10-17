import React from 'react'
import axios from 'axios'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import Dashboard from './components/modules/Dashboard/DashboardOverview'
import ContentRenderer from './components/ContentRenderer';
import sidebarItems from './components/Layout/sidebarItems';
import LandingPage from './components/LandingPage';
import Login from './components/Login';


function App() {
    const [isDarkMode, setIsDarkMode] = React.useState(false);
    const handleToggleDarkMode = () => setIsDarkMode((prev) => !prev);

    const [showLandingPage, setShowLandingPage] = React.useState(false);
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [user, setUser] = React.useState(null);
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
    const [activeItem, setActiveItem] = React.useState('dashboard');
    const [isCheckingAuth, setIsCheckingAuth] = React.useState(true);
    
    // Helper to find breadcrumb path from sidebarItems
    function getBreadcrumb(itemId) {
        for (const item of sidebarItems) {
            if (item.id === itemId) return [item.label];
            if (item.subItems) {
                const sub = item.subItems.find(sub => sub.id === itemId);
                if (sub) return [item.label, sub.label];
            }
        }
        return ['Dashboard'];
    }

    // Check for existing session on mount
    React.useEffect(() => {
        const checkSession = async () => {
            try {
                // Check localStorage first
                const storedAuth = localStorage.getItem('isAuthenticated');
                const storedUser = localStorage.getItem('user');
                
                if (storedAuth === 'true' && storedUser) {
                    // Verify session with backend
                    const response = await axios.post(
                        '/backend3/login.php',
                        { action: 'verify_session' },
                        { 
                            headers: { 'Content-Type': 'application/json' },
                            withCredentials: true 
                        }
                    );
                    
                    if (response.data.success) {
                        setIsAuthenticated(true);
                        setUser(JSON.parse(storedUser));
                        setShowLandingPage(false); // Go directly to dashboard
                    } else {
                        // Session expired, clear localStorage
                        localStorage.removeItem('isAuthenticated');
                        localStorage.removeItem('user');
                    }
                }
            } catch (error) {
                console.error('Session check failed:', error);
                localStorage.removeItem('isAuthenticated');
                localStorage.removeItem('user');
            } finally {
                setIsCheckingAuth(false);
            }
        };
        
        checkSession();
    }, []);

    const handleLoginSuccess = (userData) => {
        setIsAuthenticated(true);
        setUser(userData);
        setShowLandingPage(true);
        // Store in localStorage for persistence
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const handleEnterSystem = () => {
        setShowLandingPage(false);
    };

    const handleLogout = async () => {
        try {
            // Call backend logout endpoint
            await axios.post(
                '/backend3/login.php',
                { action: 'logout' },
                { 
                    headers: { 'Content-Type': 'application/json' },
                    withCredentials: true 
                }
            );
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Clear frontend state regardless of backend response
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('user');
            setIsAuthenticated(false);
            setUser(null);
            setShowLandingPage(false);
        }
    };

    const handleGoHome = () => {
        setShowLandingPage(true);
    };

    // Show loading while checking authentication
    if (isCheckingAuth) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Show login page if NOT authenticated
    if (!isAuthenticated) {
        return <Login onLoginSuccess={handleLoginSuccess} />;
    }

    // Show landing page after login
    if (showLandingPage) {
        return <LandingPage onEnterSystem={handleEnterSystem} />;
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-800 transition-colors duration-200'> 
            <div className='flex h-screen overflow-hidden'>
                <Sidebar
                    collapsed={sidebarCollapsed}
                    onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
                    activeItem={activeItem}
                    onPageChange={setActiveItem}
                    onLogout={handleLogout}
                    user={user}
                />
                <div className='flex-1 flex flex-col overflow-hidden'>
                    <Header
                        sidebarCollapsed={sidebarCollapsed}
                        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
                        breadcrumb={getBreadcrumb(activeItem)}
                        isDarkMode={isDarkMode}
                        onToggleDarkMode={handleToggleDarkMode}
                        onGoHome={handleGoHome}
                    />
                    <div className="flex-1 p-8 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
                        <ContentRenderer activeItem={activeItem} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
