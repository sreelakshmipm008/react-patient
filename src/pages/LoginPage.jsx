import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { mockApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmit = async (formData) => {
        setLoading(true);
        setError('');
        try {
            const { data } = await mockApi.login(formData.email, formData.password);
            login(data.user, data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err?.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const styles = {
        wrapper: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 50%, #e0f2fe 100%)',
            padding: '20px',
        },
        card: {
            width: '100%',
            maxWidth: '420px',
            background: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-lg)',
            padding: '40px',
            animation: 'fadeIn 0.5s ease',
        },
        logoContainer: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '8px',
        },
        logoIcon: {
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: '1.3rem',
            fontWeight: 700,
        },
        logoText: {
            fontSize: '1.35rem',
            fontWeight: 700,
            color: 'var(--color-text)',
            letterSpacing: '-0.02em',
        },
        subtitle: {
            textAlign: 'center',
            color: 'var(--color-text-secondary)',
            fontSize: '0.9rem',
            marginBottom: '32px',
            marginTop: '6px',
        },
        formGroup: {
            marginBottom: '20px',
        },
        label: {
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--color-text)',
            marginBottom: '6px',
        },
        input: {
            width: '100%',
            padding: '11px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1.5px solid var(--color-border)',
            fontSize: '0.925rem',
            color: 'var(--color-text)',
            background: 'var(--color-surface)',
            transition: 'border-color var(--transition), box-shadow var(--transition)',
            outline: 'none',
        },
        inputError: {
            borderColor: 'var(--color-danger)',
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
        button: {
            width: '100%',
            padding: '12px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
            color: '#fff',
            fontSize: '0.95rem',
            fontWeight: 600,
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1,
            transition: 'all var(--transition)',
            boxShadow: '0 2px 8px rgba(13, 148, 136, 0.3)',
        },
        demo: {
            marginTop: '24px',
            padding: '14px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-primary-light)',
            border: '1px solid #99f6e4',
        },
        demoTitle: {
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--color-primary-dark)',
            marginBottom: '6px',
        },
        demoText: {
            fontSize: '0.82rem',
            color: 'var(--color-primary-dark)',
            lineHeight: 1.7,
        },
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <div style={styles.logoContainer}>
                    <div style={styles.logoIcon}>⚕</div>
                    <span style={styles.logoText}>SecurePatient</span>
                </div>
                <p style={styles.subtitle}>Sign in to manage patient records</p>

                {error && <div style={styles.alert}>{error}</div>}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            placeholder="admin@hospital.com"
                            style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }}
                            {...register('email', {
                                required: 'Email is required',
                                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
                            })}
                            onFocus={(e) => {
                                e.target.style.borderColor = 'var(--color-primary)';
                                e.target.style.boxShadow = '0 0 0 3px var(--color-primary-glow)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = errors.email ? 'var(--color-danger)' : 'var(--color-border)';
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                        {errors.email && <p style={styles.errorText}>{errors.email.message}</p>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            style={{ ...styles.input, ...(errors.password ? styles.inputError : {}) }}
                            {...register('password', {
                                required: 'Password is required',
                                minLength: { value: 4, message: 'Password must be at least 4 characters' },
                            })}
                            onFocus={(e) => {
                                e.target.style.borderColor = 'var(--color-primary)';
                                e.target.style.boxShadow = '0 0 0 3px var(--color-primary-glow)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = errors.password ? 'var(--color-danger)' : 'var(--color-border)';
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                        {errors.password && <p style={styles.errorText}>{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        style={styles.button}
                        disabled={loading}
                        onMouseEnter={(e) => { if (!loading) e.target.style.boxShadow = '0 4px 16px rgba(13, 148, 136, 0.4)'; }}
                        onMouseLeave={(e) => { e.target.style.boxShadow = '0 2px 8px rgba(13, 148, 136, 0.3)'; }}
                    >
                        {loading ? 'Signing in…' : 'Sign In'}
                    </button>
                </form>

                <div style={styles.demo}>
                    <div style={styles.demoTitle}>Demo Credentials</div>
                    <div style={styles.demoText}>
                        <strong>Email:</strong> admin@hospital.com<br />
                        <strong>Password:</strong> admin123
                    </div>
                </div>
            </div>
        </div>
    );
}
