import React, { useState } from 'react';
import './App.css';
import Portfolio from './components/Portfolio';
import AdminDashboard from './components/AdminDashboard';

function App() {
    const [showAdmin, setShowAdmin] = useState(false);

    return (
        <div className="App">
            {!showAdmin ? (
                <>
                    <Portfolio />
                    <button 
                        className="admin-toggle"
                        onClick={() => setShowAdmin(true)}
                        title="View Admin Dashboard"
                    >
                        Admin
                    </button>
                </>
            ) : (
                <>
                    <AdminDashboard />
                    <button 
                        className="back-toggle"
                        onClick={() => setShowAdmin(false)}
                    >
                        ← Back to Portfolio
                    </button>
                </>
            )}
        </div>
    );
}

export default App;
