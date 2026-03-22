import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { mockApi } from '../services/api';
import Navbar from '../components/Navbar';

export default function PatientForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(isEdit);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        if (isEdit) {
            mockApi.getPatient(id).then(({ data }) => {
                reset(data);
                setLoading(false);
            }).catch(() => {
                navigate('/patients');
            });
        }
    }, [id, isEdit, reset, navigate]);

    const onSubmit = async (formData) => {
        setSubmitting(true);
        setError('');
        try {
            if (isEdit) {
                await mockApi.updatePatient(id, formData);
            } else {
                await mockApi.createPatient(formData);
            }
            navigate('/patients');
        } catch (err) {
            setError(err?.response?.data?.message || 'Something went wrong. Please try again.');
            setSubmitting(false);
        }
    };

    const styles = {
        page: { minHeight: '100vh', background: 'var(--color-bg)' },
        container: { maxWidth: '720px', margin: '0 auto', padding: '32px 24px' },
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
            padding: '36px',
            animation: 'fadeIn 0.4s ease',
        },
        title: {
            fontSize: '1.35rem',
            fontWeight: 700,
            color: 'var(--color-text)',
            marginBottom: '4px',
        },
        subtitle: {
            fontSize: '0.9rem',
            color: 'var(--color-text-secondary)',
            marginBottom: '28px',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
        },
        formGroup: {
            display: 'flex',
            flexDirection: 'column',
        },
        label: {
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--color-text)',
            marginBottom: '6px',
        },
        input: {
            padding: '11px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1.5px solid var(--color-border)',
            fontSize: '0.925rem',
            color: 'var(--color-text)',
            background: 'var(--color-surface)',
            outline: 'none',
            transition: 'border-color var(--transition), box-shadow var(--transition)',
        },
        inputError: {
            borderColor: 'var(--color-danger)',
        },
        select: {
            padding: '11px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1.5px solid var(--color-border)',
            fontSize: '0.925rem',
            color: 'var(--color-text)',
            background: 'var(--color-surface)',
            outline: 'none',
            transition: 'border-color var(--transition), box-shadow var(--transition)',
            cursor: 'pointer',
        },
        errorText: {
            color: 'var(--color-danger)',
            fontSize: '0.8rem',
            marginTop: '4px',
        },
        alert: {
            padding: '12px 14px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-danger-light)',
            color: 'var(--color-danger)',
            fontSize: '0.85rem',
            marginBottom: '20px',
            border: '1px solid #fecaca',
        },
        actions: {
            display: 'flex',
            gap: '12px',
            marginTop: '28px',
            justifyContent: 'flex-end',
        },
        cancelBtn: {
            padding: '10px 24px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all var(--transition)',
        },
        submitBtn: {
            padding: '10px 28px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
            color: '#fff',
            fontSize: '0.9rem',
            fontWeight: 600,
            border: 'none',
            cursor: submitting ? 'not-allowed' : 'pointer',
            opacity: submitting ? 0.7 : 1,
            boxShadow: '0 2px 8px rgba(13, 148, 136, 0.3)',
            transition: 'all var(--transition)',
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

    const focusStyle = (e) => {
        e.target.style.borderColor = 'var(--color-primary)';
        e.target.style.boxShadow = '0 0 0 3px var(--color-primary-glow)';
    };
    const blurStyle = (e, hasError) => {
        e.target.style.borderColor = hasError ? 'var(--color-danger)' : 'var(--color-border)';
        e.target.style.boxShadow = 'none';
    };

    if (loading) {
        return (
            <div style={styles.page}>
                <Navbar />
                <div style={styles.loading}>Loading patient data…</div>
            </div>
        );
    }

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
                    <h1 style={styles.title}>{isEdit ? 'Edit Patient' : 'Add New Patient'}</h1>
                    <p style={styles.subtitle}>
                        {isEdit ? 'Update the patient record below.' : 'Fill in the details to create a new patient record.'}
                    </p>

                    {error && <div style={styles.alert}>{error}</div>}

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div style={styles.grid}>
                            {/* Name */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Full Name</label>
                                <input
                                    style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }}
                                    placeholder="e.g. John Doe"
                                    {...register('name', { required: 'Name is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.name)}
                                />
                                {errors.name && <span style={styles.errorText}>{errors.name.message}</span>}
                            </div>

                            {/* Age */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Age</label>
                                <input
                                    type="number"
                                    style={{ ...styles.input, ...(errors.age ? styles.inputError : {}) }}
                                    placeholder="e.g. 34"
                                    {...register('age', {
                                        required: 'Age is required',
                                        min: { value: 0, message: 'Age must be positive' },
                                        max: { value: 150, message: 'Invalid age' },
                                        valueAsNumber: true,
                                    })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.age)}
                                />
                                {errors.age && <span style={styles.errorText}>{errors.age.message}</span>}
                            </div>

                            {/* Gender */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Gender</label>
                                <select
                                    style={{ ...styles.select, ...(errors.gender ? styles.inputError : {}) }}
                                    {...register('gender', { required: 'Gender is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.gender)}
                                >
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.gender && <span style={styles.errorText}>{errors.gender.message}</span>}
                            </div>

                            {/* Blood Group */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Blood Group</label>
                                <select
                                    style={{ ...styles.select, ...(errors.bloodGroup ? styles.inputError : {}) }}
                                    {...register('bloodGroup', { required: 'Blood group is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.bloodGroup)}
                                >
                                    <option value="">Select blood group</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                                {errors.bloodGroup && <span style={styles.errorText}>{errors.bloodGroup.message}</span>}
                            </div>

                            {/* Diagnosis */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Diagnosis</label>
                                <input
                                    style={{ ...styles.input, ...(errors.diagnosis ? styles.inputError : {}) }}
                                    placeholder="e.g. Type 2 Diabetes"
                                    {...register('diagnosis', { required: 'Diagnosis is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.diagnosis)}
                                />
                                {errors.diagnosis && <span style={styles.errorText}>{errors.diagnosis.message}</span>}
                            </div>

                            {/* Doctor */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Assigned Doctor</label>
                                <input
                                    style={{ ...styles.input, ...(errors.doctor ? styles.inputError : {}) }}
                                    placeholder="e.g. Dr. Meera Patel"
                                    {...register('doctor', { required: 'Doctor is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.doctor)}
                                />
                                {errors.doctor && <span style={styles.errorText}>{errors.doctor.message}</span>}
                            </div>

                            {/* Last Visit */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Last Visit</label>
                                <input
                                    type="date"
                                    style={{ ...styles.input, ...(errors.lastVisit ? styles.inputError : {}) }}
                                    {...register('lastVisit', { required: 'Last visit date is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.lastVisit)}
                                />
                                {errors.lastVisit && <span style={styles.errorText}>{errors.lastVisit.message}</span>}
                            </div>

                            {/* Status */}
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Status</label>
                                <select
                                    style={{ ...styles.select, ...(errors.status ? styles.inputError : {}) }}
                                    {...register('status', { required: 'Status is required' })}
                                    onFocus={focusStyle}
                                    onBlur={(e) => blurStyle(e, errors.status)}
                                >
                                    <option value="">Select status</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Critical">Critical</option>
                                </select>
                                {errors.status && <span style={styles.errorText}>{errors.status.message}</span>}
                            </div>
                        </div>

                        <div style={styles.actions}>
                            <button
                                type="button"
                                style={styles.cancelBtn}
                                onClick={() => navigate('/patients')}
                                onMouseEnter={(e) => {
                                    e.target.style.borderColor = 'var(--color-text-secondary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.borderColor = 'var(--color-border)';
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                style={styles.submitBtn}
                                disabled={submitting}
                                onMouseEnter={(e) => { if (!submitting) e.target.style.boxShadow = '0 4px 16px rgba(13, 148, 136, 0.4)'; }}
                                onMouseLeave={(e) => { e.target.style.boxShadow = '0 2px 8px rgba(13, 148, 136, 0.3)'; }}
                            >
                                {submitting ? 'Saving…' : isEdit ? 'Update Patient' : 'Create Patient'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
