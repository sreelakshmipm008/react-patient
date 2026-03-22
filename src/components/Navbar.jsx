import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname.startsWith(path);

    const styles = {
        nav: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            height: '64px',
            background: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-sm)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
        },
        brand: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 700,
            fontSize: '1.1rem',
            color: 'var(--color-primary)',
            letterSpacing: '-0.02em',
        },
        brandIcon: {
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 700,
        },
        links: {
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
        },
        link: (active) => ({
            padding: '8px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.9rem',
            fontWeight: active ? 600 : 500,
            color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            background: active ? 'var(--color-primary-light)' : 'transparent',
            transition: 'all var(--transition)',
            textDecoration: 'none',
        }),
        right: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
        },
        userInfo: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
        },
        avatar: {
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 600,
        },
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.brand}>
                <div style={styles.brandIcon}>⚕</div>
                <span>SecurePatient</span>
            </div>

            <div style={styles.links}>
                <Link to="/dashboard" style={styles.link(isActive('/dashboard'))}>
                    Dashboard
                </Link>
                <Link to="/patients" style={styles.link(isActive('/patients'))}>
                    Patients
                </Link>
            </div>

            <div style={styles.right}>
                <div style={styles.userInfo}>
                    <div style={styles.avatar}>
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <span>{user?.name || 'Admin'}</span>
                </div>
            </div>
        </nav>
    );
}

