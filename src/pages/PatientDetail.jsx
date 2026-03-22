import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockApi } from '../services/api';
import Navbar from '../components/Navbar';

export default function PatientDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        mockApi.getPatient(id).then(({ data }) => {
            setPatient(data);
            setLoading(false);
        }).catch(() => {
            navigate('/patients');
        });
    }, [id, navigate]);

    const handleDelete = async () => {
        if (!window.confirm(`Are you sure you want to delete ${patient.name}'s record? This action cannot be undone.`)) return;
        setDeleting(true);
        try {
            await mockApi.deletePatient(id);
            navigate('/patients');
        } catch {
            setDeleting(false);
            alert('Failed to delete patient.');
        }
    };

    const statusStyle = (status) => {
        const colors = {
            Active: { bg: 'var(--color-active-bg)', color: 'var(--color-active)', border: '#86efac' },
            Inactive: { bg: 'var(--color-inactive-bg)', color: 'var(--color-inactive)', border: '#cbd5e1' },
            Critical: { bg: 'var(--color-critical-bg)', color: 'var(--color-critical)', border: '#fca5a5' },
        };
        const c = colors[status] || colors.Active;
        return {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 14px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 600,
            background: c.bg,
            color: c.color,
            border: `1px solid ${c.border}`,
        };
    };

    const styles = {
        page: { minHeight: '100vh', background: 'var(--color-bg)' },
        container: { maxWidth: '900px', margin: '0 auto', padding: '32px 24px' },
        backBtn: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.85rem',
            fontWeight: 500,
            cursor: 'pointer',
            marginBottom: '24px',
            transition: 'all var(--transition)',
        },
        card: {
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--color-border-light)',
            overflow: 'hidden',
            animation: 'fadeIn 0.4s ease',
        },
        cardHeader: {
            padding: '28px 32px',
            borderBottom: '1px solid var(--color-border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
        },
        patientName: {
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--color-text)',
        },
        actions: {
            display: 'flex',
            gap: '10px',
        },
        editBtn: {
            padding: '9px 20px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-primary-light)',
            color: 'var(--color-primary)',
            border: '1px solid #99f6e4',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all var(--transition)',
        },
        deleteBtn: {
            padding: '9px 20px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-danger-light)',
            color: 'var(--color-danger)',
            border: '1px solid #fecaca',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: deleting ? 'not-allowed' : 'pointer',
            opacity: deleting ? 0.6 : 1,
            transition: 'all var(--transition)',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '0',
        },
        field: {
            padding: '20px 32px',
            borderBottom: '1px solid var(--color-border-light)',
            borderRight: '1px solid var(--color-border-light)',
        },
        fieldLabel: {
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--color-text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '4px',
        },
        fieldValue: {
            fontSize: '1rem',
            fontWeight: 500,
            color: 'var(--color-text)',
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
                <div style={styles.loading}>Loading patient details…</div>
            </div>
        );
    }

    const fields = [
        { label: 'Full Name', value: patient.name },
        { label: 'Age', value: `${patient.age} years` },
        { label: 'Gender', value: patient.gender },
        { label: 'Blood Group', value: patient.bloodGroup },
        { label: 'Diagnosis', value: patient.diagnosis },
        { label: 'Assigned Doctor', value: patient.doctor },
        { label: 'Last Visit', value: patient.lastVisit },
        { label: 'Status', value: patient.status, isStatus: true },
    ];

    return (
        <div style={styles.page}>
            <Navbar />
            <div style={styles.container}>
                <button
                    style={styles.backBtn}
                    onClick={() => navigate('/patients')}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-primary)';
                        e.currentTarget.style.color = 'var(--color-primary)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.color = 'var(--color-text-secondary)';
                    }}
                >
                    ← Back to Patients
                </button>

                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <div>
                            <h1 style={styles.patientName}>{patient.name}</h1>
                            <span style={statusStyle(patient.status)}>
                                {patient.status === 'Critical' ? '●' : patient.status === 'Active' ? '●' : '○'} {patient.status}
                            </span>
                        </div>
                        <div style={styles.actions}>
                            <button
                                style={styles.editBtn}
                                onClick={() => navigate(`/patients/${id}/edit`)}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'var(--color-primary)';
                                    e.target.style.color = '#fff';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'var(--color-primary-light)';
                                    e.target.style.color = 'var(--color-primary)';
                                }}
                            >
                                Edit Record
                            </button>
                            <button
                                style={styles.deleteBtn}
                                onClick={handleDelete}
                                disabled={deleting}
                                onMouseEnter={(e) => {
                                    if (!deleting) {
                                        e.target.style.background = 'var(--color-danger)';
                                        e.target.style.color = '#fff';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'var(--color-danger-light)';
                                    e.target.style.color = 'var(--color-danger)';
                                }}
                            >
                                {deleting ? 'Deleting…' : 'Delete'}
                            </button>
                        </div>
                    </div>

                    <div style={styles.grid}>
                        {fields.map((field, i) => (
                            <div key={i} style={styles.field}>
                                <div style={styles.fieldLabel}>{field.label}</div>
                                {field.isStatus ? (
                                    <span style={statusStyle(field.value)}>
                                        {field.value === 'Critical' ? '●' : field.value === 'Active' ? '●' : '○'} {field.value}
                                    </span>
                                ) : (
                                    <div style={styles.fieldValue}>{field.value}</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
