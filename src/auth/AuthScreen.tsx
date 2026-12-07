import { useState } from 'react';
import { AlertCircle, Lock, Mail, Zap } from 'lucide-react';
import { useI18n } from '@/i18n/useI18n';
import { useAuth } from './AuthContext';

export default function AuthScreen() {
  const { t, language, setLanguage } = useI18n();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const submit = async () => {
    setError('');
    setInfo('');
    if (!email.trim() || !password || (mode === 'signup' && !fullName.trim())) {
      setError(t('authMissingFields'));
      return;
    }
    setSubmitting(true);
    try {
      if (mode === 'signin') await signIn(email.trim(), password);
      else await signUp(email.trim(), password, fullName.trim());
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : '';
      if (message.includes('Invalid login')) setError(t('authInvalidCredentials'));
      else if (message.includes('already registered')) setError(t('authEmailRegistered'));
      else if (message.includes('Password')) setError(t('authWeakPassword'));
      else setError(t('operationFailed'));
    } finally {
      setSubmitting(false);
    }
  };

  return <div className="auth-screen">
    <div className="auth-card">
      <div className="auth-brand"><span className="auth-logo"><Zap size={22} /></span><strong>{t('brand')}</strong></div>
      <h1>{mode === 'signin' ? t('authSignInTitle') : t('authSignUpTitle')}</h1>
      <p>{mode === 'signin' ? t('authSignInDescription') : t('authSignUpDescription')}</p>
      <div className="auth-fields">
        {mode === 'signup' && <label className="auth-field"><span>{t('authFullName')}</span><div className="auth-input"><input value={fullName} onChange={(event) => setFullName(event.target.value)} autoComplete="name" /></div></label>}
        <label className="auth-field"><span>{t('authEmail')}</span><div className="auth-input"><Mail size={16} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></div></label>
        <label className="auth-field"><span>{t('authPassword')}</span><div className="auth-input"><Lock size={16} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} /></div></label>
      </div>
      {error && <div className="auth-error"><AlertCircle size={15} /> {error}</div>}
      {info && <div className="inline-status">{info}</div>}
      <button className="primary-action auth-submit" onClick={() => void submit()} disabled={submitting}>{submitting ? t('authWorking') : mode === 'signin' ? t('authSignInButton') : t('authSignUpButton')}</button>
      <button className="auth-switch" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setInfo(''); }}>
        {mode === 'signin' ? t('authNeedAccount') : t('authHaveAccount')}
      </button>
      <button className="auth-language" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>{t('language')}: {language === 'en' ? 'English' : 'العربية'}</button>
    </div>
  </div>;
}
