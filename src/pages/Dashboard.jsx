import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../services/api';
import Navbar from '../components/Navbar';

export default function Dashboard() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        mockApi.getPatients().then(({ data }) => {
            setPatients(data);
            setLoading(false);
        });
    }, []);

    const stats = {
        total: patients.length,
        active: patients.filter((p) => p.status === 'Active').length,
        critical: patients.filter((p) => p.status === 'Critical').length,
        inactive: patients.filter((p) => p.status === 'Inactive').length,
    };

    const recentPatients = [...patients]
        .sort((a, b) => new Date(b.lastVisit) - new Date(a.lastVisit))
        .slice(0, 5);

    const statusBadge = (status) => {
        const colors = {
            Active: { bg: 'var(--color-active-bg)', color: 'var(--color-active)' },
            Inactive: { bg: 'var(--color-inactive-bg)', color: 'var(--color-inactive)' },
            Critical: { bg: 'var(--color-critical-bg)', color: 'var(--color-critical)' },
        };
        const c = colors[status] || colors.Active;
        return {
            display: 'inline-block',
            padding: '3px 10px',
            borderRadius: '20px',
            fontSize: '0.78rem',
            fontWeight: 600,
            background: c.bg,
            color: c.color,
        };
    };

    const statCards = [
        { label: 'Total Patients', value: stats.total, icon: '👥', color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
        { label: 'Active', value: stats.active, icon: '💚', color: 'var(--color-active)', bg: 'var(--color-active-bg)' },
        { label: 'Critical', value: stats.critical, icon: '🔴', color: 'var(--color-critical)', bg: 'var(--color-critical-bg)' },
        { label: 'Inactive', value: stats.inactive, icon: '⏸️', color: 'var(--color-inactive)', bg: 'var(--color-inactive-bg)' },
    ];

    const styles = {
        page: {
            minHeight: '100vh',
            background: 'var(--color-bg)',
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '32px 24px',
        },
        heading: {
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--color-text)',
            marginBottom: '4px',
        },
        subheading: {
            fontSize: '0.9rem',
            color: 'var(--color-text-secondary)',
            marginBottom: '28px',
        },
        statsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginBottom: '36px',
        },
        statCard: (bg, color) => ({
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--color-border-light)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            animation: 'fadeIn 0.4s ease',
            transition: 'transform var(--transition), box-shadow var(--transition)',
            cursor: 'default',
        }),
        statIcon: (bg) => ({
            width: '48px',
            height: '48px',
            borderRadius: 'var(--radius-sm)',
            background: bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.3rem',
        }),
        statValue: (color) => ({
            fontSize: '1.75rem',
            fontWeight: 700,
            color: color,
            lineHeight: 1,
        }),
        statLabel: {
            fontSize: '0.85rem',
            color: 'var(--color-text-secondary)',
            marginTop: '2px',
        },
        tableCard: {
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--color-border-light)',
            overflow: 'hidden',
            animation: 'fadeIn 0.5s ease',
        },
        tableHeader: {
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        tableTitle: {
            fontSize: '1.05rem',
            fontWeight: 600,
            color: 'var(--color-text)',
        },
        viewAll: {
            fontSize: '0.85rem',
            fontWeight: 500,
            color: 'var(--color-primary)',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            padding: '6px 12px',
            borderRadius: 'var(--radius-sm)',
            transition: 'background var(--transition)',
        },
        th: {
            padding: '12px 24px',
            textAlign: 'left',
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--color-text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            background: 'var(--color-surface-alt)',
            borderBottom: '1px solid var(--color-border-light)',
        },
        td: {
            padding: '14px 24px',
            fontSize: '0.9rem',
            color: 'var(--color-text)',
            borderBottom: '1px solid var(--color-border-light)',
        },
        row: {
            transition: 'background var(--transition)',
            cursor: 'pointer',
        },
        loading: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '300px',
            fontSize: '1rem',
            color: 'var(--color-text-secondary)',
        },
    };

    if (loading) {
        return (
            <div style={styles.page}>
                <Navbar />
                <div style={styles.loading}>Loading dashboard…</div>
            </div>
        );
    }

    return (
        <div style={styles.page}>
            <Navbar />
            <div style={styles.container}>
                <h1 style={styles.heading}>Dashboard</h1>
                <p style={styles.subheading}>Overview of patient records and statistics</p>

                {/* Stats Cards */}
                <div style={styles.statsGrid}>
                    {statCards.map((card, i) => (
                        <div
                            key={i}
                            style={styles.statCard(card.bg, card.color)}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                            }}
                        >
                            <div style={styles.statIcon(card.bg)}>{card.icon}</div>
                            <div>
                                <div style={styles.statValue(card.color)}>{card.value}</div>
                                <div style={styles.statLabel}>{card.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Patients Table */}
                <div style={styles.tableCard}>
                    <div style={styles.tableHeader}>
                        <span style={styles.tableTitle}>Recent Patients</span>
                        <button
                            style={styles.viewAll}
                            onClick={() => navigate('/patients')}
                            onMouseEnter={(e) => { e.target.style.background = 'var(--color-primary-light)'; }}
                            onMouseLeave={(e) => { e.target.style.background = 'none'; }}
                        >
                            View All →
                        </button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th style={styles.th}>Patient</th>
                                <th style={styles.th}>Diagnosis</th>
                                <th style={styles.th}>Doctor</th>
                                <th style={styles.th}>Last Visit</th>
                                <th style={styles.th}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentPatients.map((patient) => (
                                <tr
                                    key={patient.id}
                                    style={styles.row}
                                    onClick={() => navigate(`/patients/${patient.id}`)}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-alt)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                                >
                                    <td style={styles.td}>
                                        <div style={{ fontWeight: 500 }}>{patient.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                            {patient.age}y · {patient.gender} · {patient.bloodGroup}
                                        </div>
                                    </td>
                                    <td style={styles.td}>{patient.diagnosis}</td>
                                    <td style={styles.td}>{patient.doctor}</td>
                                    <td style={styles.td}>{patient.lastVisit}</td>
                                    <td style={styles.td}>
                                        <span style={statusBadge(patient.status)}>{patient.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
