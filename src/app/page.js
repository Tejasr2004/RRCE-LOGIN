'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, GraduationCap, AlertCircle, CheckCircle } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    first_name: '',
    last_name: '',
    usn: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      if (isLogin) {
        setSuccess('Login successful!');
        router.push('/dashboard');
      } else {
        setSuccess('Account created!');
        setTimeout(() => {
          setIsLogin(true);
          setFormData({ ...formData, password: '', confirmPassword: '' });
          setSuccess('');
        }, 1500);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white sm:bg-[#f0f2f5] p-4 font-sans text-slate-900">

      {/* Main Card */}
      <div className="w-full max-w-[450px] bg-white sm:rounded-[28px] sm:shadow-none sm:border border-slate-200 p-8 sm:p-10 transition-all">

        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            {/* Google uses a logo here. We use Graduation Cap. */}
            <div className="text-blue-600">
              <GraduationCap size={48} strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="text-2xl font-normal text-slate-900 mb-2">
            {isLogin ? 'Sign in' : 'Create your account'}
          </h1>
          <p className="text-base text-slate-600">
            {isLogin ? 'to continue to RRCE Portal' : 'to continue to RRCE Portal'}
          </p>
        </div>

        {/* Feedback Messages */}
        {error && (
          <div className="mb-6 p-3 rounded bg-red-50 text-red-600 text-sm flex items-start gap-2">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-6 p-3 rounded bg-green-50 text-green-700 text-sm flex items-start gap-2">
            <CheckCircle size={18} className="mt-0.5 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {!isLogin && (
            <div className="flex gap-4">
              <div className="relative w-full">
                <input
                  type="text"
                  name="first_name"
                  required
                  className="peer w-full h-14 px-3 rounded border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors placeholder-transparent text-slate-900"
                  placeholder="First name"
                  id="firstName"
                  value={formData.first_name}
                  onChange={handleChange}
                />
                <label
                  htmlFor="firstName"
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600 cursor-text"
                >
                  First name
                </label>
              </div>
              <div className="relative w-full">
                <input
                  type="text"
                  name="last_name"
                  required
                  className="peer w-full h-14 px-3 rounded border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors placeholder-transparent text-slate-900"
                  placeholder="Last name"
                  id="lastName"
                  value={formData.last_name}
                  onChange={handleChange}
                />
                <label
                  htmlFor="lastName"
                  className="absolute left-3 -top-2.5 bg-white px-1 text-xs text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600 cursor-text"
                >
                  Last name
                </label>
              </div>
            </div>
          )}

          {!isLogin && (
            <div className="relative">
              <input
                type="text"
                name="usn"
                required
                className="peer w-full h-14 px-3 rounded border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors placeholder-transparent text-slate-900"
                placeholder="USN"
                id="usn"
                value={formData.usn}
                onChange={handleChange}
              />
              <label
                htmlFor="usn"
                className="absolute left-3 -top-2.5 bg-white px-1 text-xs text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600 cursor-text"
              >
                USN / Student ID
              </label>
            </div>
          )}

          <div className="relative">
            <input
              type="email"
              name="email"
              required
              className="peer w-full h-14 px-3 rounded border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors placeholder-transparent text-slate-900"
              placeholder="Email"
              id="email"
              value={formData.email}
              onChange={handleChange}
            />
            <label
              htmlFor="email"
              className="absolute left-3 -top-2.5 bg-white px-1 text-xs text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600 cursor-text"
            >
              Email (University ID)
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              name="password"
              required
              className="peer w-full h-14 px-3 rounded border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors placeholder-transparent text-slate-900"
              placeholder="Password"
              id="password"
              value={formData.password}
              onChange={handleChange}
            />
            <label
              htmlFor="password"
              className="absolute left-3 -top-2.5 bg-white px-1 text-xs text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600 cursor-text"
            >
              Password
            </label>
          </div>

          {!isLogin && (
            <div className="relative">
              <input
                type="password"
                name="confirmPassword"
                required
                className="peer w-full h-14 px-3 rounded border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-colors placeholder-transparent text-slate-900"
                placeholder="Confirm"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <label
                htmlFor="confirmPassword"
                className="absolute left-3 -top-2.5 bg-white px-1 text-xs text-blue-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600 cursor-text"
              >
                Confirm
              </label>
            </div>
          )}

          {isLogin && (
            <div className="flex justify-start">
              <button type="button" className="text-sm text-blue-600 font-medium hover:bg-blue-50 px-2 py-1 -ml-2 rounded transition-colors">
                Forgot email?
              </button>
            </div>
          )}

          {/* Warning text for easy registration visual balance */}
          <div className="h-4"></div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={() => {
                setError('');
                setSuccess('');
                setIsLogin(!isLogin);
              }}
              className="text-sm text-blue-600 font-medium hover:bg-blue-50 px-4 py-2 rounded transition-colors"
            >
              {isLogin ? 'Create account' : 'Sign in instead'}
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors flex items-center gap-2 shadow-sm"
            >
              {loading && <Loader2 className="animate-spin" size={16} />}
              {isLogin ? 'Next' : 'Register'}
            </button>
          </div>

        </form>
      </div>

      {/* Footer Links (YouTube/Google style) */}
      <div className="mt-6 flex gap-6 text-xs text-slate-500">
        <a href="#" className="hover:text-slate-700">Help</a>
        <a href="#" className="hover:text-slate-700">Privacy</a>
        <a href="#" className="hover:text-slate-700">Terms</a>
      </div>

    </div>
  );
}
