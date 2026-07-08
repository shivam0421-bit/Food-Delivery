import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiShield, FiCheckCircle, FiLoader, FiRefreshCw } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail, validatePhone } from '../utils/validators';

const DEMO_OTP = '123456';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { loginWithGoogle, loginWithPhone, loading } = useAuth();
  const { showToast } = useToast();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone');
  const [errors, setErrors] = useState({});
  const [phoneSent, setPhoneSent] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const phoneError = useMemo(() => validatePhone(phone), [phone]);
  const emailError = useMemo(() => validateEmail('user@example.com'), []);

  useEffect(() => {
    if (step !== 'otp' || countdown <= 0) return undefined;
    const timer = window.setTimeout(() => setCountdown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown, step]);

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      showToast('Signed in with Google', 'success');
    } catch (error) {
      showToast(error.message || 'Unable to sign in with Google', 'error');
    }
  };

  const handlePhoneLogin = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    const phoneValidation = validatePhone(phone);
    if (phoneValidation) nextErrors.phone = phoneValidation;
    setErrors(nextErrors);
    setErrorMessage('');
    setStatusMessage('');
    if (Object.keys(nextErrors).length > 0) return;

    try {
      setIsSendingOtp(true);
      setErrorMessage('');
      setStatusMessage('');
      window.sessionStorage.setItem('quickbite_phone', phone);

      // DEVELOPMENT MODE: this simulates OTP delivery without any external SMS provider.
      await new Promise((resolve) => window.setTimeout(resolve, 2000));

      await loginWithPhone(phone);
      setPhoneSent(true);
      setStep('otp');
      setOtp('');
      setCountdown(60);
      setStatusMessage('OTP Sent Successfully.');
      showToast('OTP Sent Successfully.', 'success');
    } catch (error) {
      const message = error.message || 'Unable to send OTP';
      setErrorMessage(message);
      showToast(message, 'error');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleOtpVerify = async (event) => {
    event.preventDefault();
    if (otp.length < 6) {
      setErrors({ otp: 'Enter the 6-digit OTP' });
      setErrorMessage('Invalid OTP. Please try again.');
      return;
    }

    try {
      setIsVerifyingOtp(true);
      setErrorMessage('');
      if (otp !== DEMO_OTP) {
        throw new Error('Invalid OTP. Please try again.');
      }
      window.sessionStorage.setItem('quickbite_phone', phone);
      setStatusMessage('Verification successful. Redirecting...');
      showToast('Phone authentication successful', 'success');
      navigate('/address', { replace: true });
    } catch (error) {
      const message = error.message || 'Unable to verify OTP. Please try again.';
      setErrorMessage(message);
      showToast(message, 'error');
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0) return;
    await handlePhoneLogin({ preventDefault: () => {} });
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.16),_transparent_30%),linear-gradient(135deg,_rgba(255,255,255,0.95),_rgba(248,250,252,1))] px-4 py-6 dark:bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),_transparent_30%),linear-gradient(135deg,_rgba(15,23,42,0.95),_rgba(2,6,23,1))] md:px-8 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-slate-200/70 bg-white/80 p-6 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Secure access</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Sign in to QuickBite</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Use Google or phone OTP for a seamless shopping experience. Every session stays protected and personalized.</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/70">
              <div className="flex items-center gap-3"><FiShield className="text-orange-500" /><p className="font-semibold text-slate-900 dark:text-white">Protected routes</p></div>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Your profile and order history are secured and only accessible after authentication.</p>
            </div>
            <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/70">
              <div className="flex items-center gap-3"><FiCheckCircle className="text-emerald-500" /><p className="font-semibold text-slate-900 dark:text-white">Instant checkout</p></div>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Saved addresses, coupons, and order tracking sync automatically for return customers.</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-[36px] border border-slate-200/70 bg-white/80 p-6 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
          <div className="flex items-center gap-3 text-orange-500"><FiMail /><h2 className="text-xl font-semibold text-slate-900 dark:text-white">Continue with Google</h2></div>
          <button onClick={handleGoogleLogin} disabled={loading} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed dark:bg-orange-500 dark:hover:bg-orange-400">{loading ? 'Connecting...' : 'Continue with Google'}</button>

          <div className="my-6 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400"><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />or continue with phone<span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /></div>

          <form onSubmit={step === 'phone' ? handlePhoneLogin : handleOtpVerify} className="space-y-4">
            {statusMessage && <div className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-500/10 dark:text-emerald-300">{statusMessage}</div>}
            {errorMessage && <div className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700 dark:border-rose-800/60 dark:bg-rose-500/10 dark:text-rose-300">{errorMessage}</div>}
            {step === 'phone' ? (
              <>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Mobile number</label>
                  <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
                    <FiPhone className="mr-2 text-slate-400" />
                    <span className="text-sm text-slate-500">+91</span>
                    <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="9876543210" className="ml-2 w-full bg-transparent text-sm outline-none" maxLength={10} />
                  </div>
                  {errors.phone && <p className="mt-2 text-sm text-rose-500">{errors.phone}</p>}
                </div>
                <button type="submit" disabled={isSendingOtp} className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-80">
                  {isSendingOtp ? <><FiLoader className="animate-spin" /> Sending OTP...</> : 'Send OTP'}
                </button>
              </>
            ) : (
              <>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">One-time password</label>
                  <input value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="Enter 6-digit OTP" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" maxLength={6} />
                  {errors.otp && <p className="mt-2 text-sm text-rose-500">{errors.otp}</p>}
                </div>
                {phoneSent && <p className="text-sm text-slate-500 dark:text-slate-400">An OTP was sent to +91 {phone}. Enter the 6-digit code below.</p>}
                <div className="flex items-center justify-between rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  <span>Resend available in {countdown > 0 ? `${countdown}s` : 'now'}</span>
                  <button type="button" onClick={handleResendOtp} disabled={countdown > 0 || isSendingOtp} className="flex items-center gap-2 font-semibold text-orange-500 transition hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-60">
                    <FiRefreshCw className={isSendingOtp ? 'animate-spin' : ''} /> Resend OTP
                  </button>
                </div>
                <button type="submit" disabled={isVerifyingOtp} className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-80">
                  {isVerifyingOtp ? <><FiLoader className="animate-spin" /> Verifying...</> : 'Verify OTP'}
                </button>
              </>
            )}
          </form>

          <div id="recaptcha-container" className="mt-4" />
        </motion.div>
      </div>
    </main>
  );
};
