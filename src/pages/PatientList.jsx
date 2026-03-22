import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockApi } from '../services/api';
import Navbar from '../components/Navbar';

export default function PatientList() {
    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        mockApi.getPatients().then(({ data }) => {
            setPatients(data);
            setLoading(false);
        });
    }, []);

    const filtered = patients.filter((p) => {
        const q = search.toLowerCase();
        return (
            p.name.toLowerCase().includes(q) ||
            p.diagnosis.toLowerCase().includes(q) ||
            p.doctor.toLowerCase().includes(q) ||
            p.status.toLowerCase().includes(q) ||
            p.bloodGroup.toLowerCase().includes(q)
        );
    });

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

    const styles = {
        page: { minHeight: '100vh', background: 'var(--color-bg)' },
        container: { maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' },
        header: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px',
            flexWrap: 'wrap',
            gap: '16px',
        },
        heading: { fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text)' },
        addBtn: {
            padding: '10px 22px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
            color: '#fff',
            fontSize: '0.9rem',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(13, 148, 136, 0.3)',
            transition: 'all var(--transition)',
        },
        searchContainer: {
            marginBottom: '20px',
        },
        searchInput: {
            width: '100%',
            maxWidth: '400px',
            padding: '11px 14px 11px 40px',
            borderRadius: 'var(--radius-sm)',
            border: '1.5px solid var(--color-border)',
            fontSize: '0.925rem',
            color: 'var(--color-text)',
            background: `var(--color-surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'%3E%3C/circle%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'%3E%3C/line%3E%3C/svg%3E") no-repeat 14px center`,
            outline: 'none',
            transition: 'border-color var(--transition), box-shadow var(--transition)',
        },
        tableCard: {
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--color-border-light)',
            overflow: 'hidden',
            animation: 'fadeIn 0.4s ease',
        },
        th: {
            padding: '12px 20px',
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
            padding: '14px 20px',
            fontSize: '0.9rem',
            color: 'var(--color-text)',
            borderBottom: '1px solid var(--color-border-light)',
        },
        row: {
            transition: 'background var(--transition)',
        },
        actionBtn: (variant) => ({
            padding: '5px 12px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            fontWeight: 500,
            border: '1px solid',
            cursor: 'pointer',
            marginRight: '6px',
            transition: 'all var(--transition)',
            ...(variant === 'view'
                ? { background: 'var(--color-primary-light)', color: 'var(--color-primary)', borderColor: '#99f6e4' }
                : { background: 'var(--color-info-light)', color: 'var(--color-info)', borderColor: '#bfdbfe' }),
        }),
        empty: {
            padding: '48px 24px',
            textAlign: 'center',
            color: 'var(--color-text-secondary)',
            fontSize: '0.95rem',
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
                <div style={styles.loading}>Loading patients…</div>
            </div>
        );
    }

    return (
        <div style={styles.page}>
            <Navbar />
            <div style={styles.container}>
                <div style={styles.header}>
                    <h1 style={styles.heading}>Patients</h1>
                    <button
                        style={styles.addBtn}
                        onClick={() => navigate('/patients/new')}
                        onMouseEnter={(e) => { e.target.style.boxShadow = '0 4px 16px rgba(13, 148, 136, 0.4)'; }}
                        onMouseLeave={(e) => { e.target.style.boxShadow = '0 2px 8px rgba(13, 148, 136, 0.3)'; }}
                    >
                        + Add Patient
                    </button>
                </div>

                <div style={styles.searchContainer}>
                    <input
                        type="text"
                        placeholder="Search by name, diagnosis, doctor, status…"
                        style={styles.searchInput}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onFocus={(e) => {
                            e.target.style.borderColor = 'var(--color-primary)';
                            e.target.style.boxShadow = '0 0 0 3px var(--color-primary-glow)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'var(--color-border)';
                            e.target.style.boxShadow = 'none';
                        }}
                    />
                </div>

                <div style={styles.tableCard}>
                    {filtered.length === 0 ? (
                        <div style={styles.empty}>
                            {search ? 'No patients match your search.' : 'No patients found.'}
                        </div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th style={styles.th}>Patient</th>
                                    <th style={styles.th}>Age</th>
                                    <th style={styles.th}>Blood Group</th>
                                    <th style={styles.th}>Diagnosis</th>
                                    <th style={styles.th}>Doctor</th>
                                    <th style={styles.th}>Last Visit</th>
                                    <th style={styles.th}>Status</th>
                                    <th style={styles.th}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((patient) => (
                                    <tr
                                        key={patient.id}
                                        style={styles.row}
                                        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-alt)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                                    >
                                        <td style={{ ...styles.td, fontWeight: 500 }}>{patient.name}</td>
                                        <td style={styles.td}>{patient.age}</td>
                                        <td style={styles.td}>{patient.bloodGroup}</td>
                                        <td style={styles.td}>{patient.diagnosis}</td>
                                        <td style={styles.td}>{patient.doctor}</td>
                                        <td style={styles.td}>{patient.lastVisit}</td>
                                        <td style={styles.td}>
                                            <span style={statusBadge(patient.status)}>{patient.status}</span>
                                        </td>
                                        <td style={styles.td}>
                                            <button
                                                style={styles.actionBtn('view')}
                                                onClick={() => navigate(`/patients/${patient.id}`)}
                                            >
                                                View
                                            </button>
                                            <button
                                                style={styles.actionBtn('edit')}
                                                onClick={() => navigate(`/patients/${patient.id}/edit`)}
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
