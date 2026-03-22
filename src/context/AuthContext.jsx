import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    // Default Admin user
    const [user] = useState({
        id: 'admin-1',
        name: 'Admin',
        email: 'admin@securepatient.com',
        role: 'Administrator'
    });

    const [token] = useState('always-authenticated-token');

    // No-op functions since login/logout are no longer needed
    const login = () => {};
    const logout = () => {};

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: true }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;

