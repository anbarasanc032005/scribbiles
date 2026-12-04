import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import ScribbilesLogo from '../components/ScribbilesLogo';
import Jewel3DViewer from '../components/Jewel3DViewer';

export default function AuthGatePage() {
  const { loginCustomer, loginAdmin } = useStore();
  const [mode, setMode] = useState('customer'); // 'customer' | 'admin'

  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPassword, setCustPassword] = useState('');

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginCustomer({
      name: custName,
      email: custEmail,
      password: custPassword,
    });
    if (!res.ok) setError(res.error);
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginAdmin({
      email: adminEmail,
      password: adminPassword,
    });
    if (!res.ok) setError(res.error);
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-xl overflow-hidden bg-surface-container-low shadow-[0_24px_64px_rgba(13,36,30,0.14)] md:grid md:grid-cols-12 border border-outline-variant/40">
        {/* Left Nocturnal 3D Brand Showcase */}
        <div className="md:col-span-6 bg-inverse-surface text-inverse-on-surface relative flex flex-col justify-between">
          <div className="p-space-lg flex items-center gap-3 z-10">
            <ScribbilesLogo className="h-10 w-10" />
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps tracking-[0.22em] text-inverse-on-surface uppercase">
                SCRIBBILES
              </span>
              <span className="font-label-micro text-label-micro text-primary-fixed-dim uppercase tracking-[0.2em]">
                From the Hands of Nature
              </span>
            </div>
          </div>

          <div className="px-4 sm:px-6">
            <Jewel3DViewer
              modelType="pendant"
              finish="18K Gold Plated"
              botanicalTheme="wild-fern"
              lighting="nocturnal"
              heightClass="h-[240px] sm:h-[300px]"
              showControls={false}
            />
          </div>

          <div className="p-space-lg flex flex-col gap-1.5 z-10">
            <span className="font-label-micro text-label-micro uppercase tracking-[0.22em] text-secondary-fixed">
              Nocturnal Emerald Atelier
            </span>
            <h1 className="font-display-hero-mobile text-display-hero-mobile text-white leading-tight">
              Botanicals Suspended in Liquid Crystal.
            </h1>
            <p className="font-body-sm text-body-sm text-primary-fixed-dim/90">
              Sign in as a Patron to explore our curated jewellery &amp; 3D Studio, or authenticate as Atelier Admin.
            </p>
          </div>
        </div>

        {/* Right Unified Customer & Admin Gate */}
        <div className="md:col-span-6 p-space-lg sm:p-space-xl flex flex-col justify-center gap-space-md bg-surface">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-surface-container">
            <button
              type="button"
              onClick={() => {
                setMode('customer');
                setError('');
              }}
              className={`py-2.5 px-4 rounded-full font-label-caps text-label-caps uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                mode === 'customer'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">person</span>
              <span>Customer Login</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('admin');
                setError('');
              }}
              className={`py-2.5 px-4 rounded-full font-label-caps text-label-caps uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                mode === 'admin'
                  ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
              <span>Admin</span>
            </button>
          </div>

          {mode === 'customer' ? (
            <form onSubmit={handleCustomerSubmit} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Welcome, Patron
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Sign in to enter the SCRIBBILES Home Atelier, 3D Studio, and curated collections.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Full Name
                </label>
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="e.g. Ananya Sen"
                  className="px-4 py-3 rounded-DEFAULT bg-surface-container-low border border-outline-variant/50 text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={custEmail}
                  onChange={(e) => setCustEmail(e.target.value)}
                  placeholder="patron@example.com"
                  className="px-4 py-3 rounded-DEFAULT bg-surface-container-low border border-outline-variant/50 text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={custPassword}
                    onChange={(e) => setCustPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-4 py-3 pr-11 rounded-DEFAULT bg-surface-container-low border border-outline-variant/50 text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 text-outline hover:text-primary"
                    aria-label="Toggle password visibility"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPass ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {error && (
                <p className="p-2.5 rounded-DEFAULT bg-error-container text-on-error-container font-body-sm text-body-sm">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-1 py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest shadow-md hover:bg-on-primary-container transition-all flex items-center justify-center gap-2"
              >
                <span>Enter Home Atelier</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCustName('Ananya Sen');
                  setCustEmail('ananya@patron.in');
                  setCustPassword('Nature@2026');
                }}
                className="text-center font-label-micro text-label-micro uppercase tracking-wider text-secondary hover:underline pt-1"
              >
                Fill Demo Customer Details
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Atelier Admin Sign In
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Admin pages unlock strictly after entering valid administrator email and password.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="px-4 py-3 rounded-DEFAULT bg-surface-container-low border border-outline-variant/50 text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Admin Password
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 pr-11 rounded-DEFAULT bg-surface-container-low border border-outline-variant/50 text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 text-outline hover:text-primary"
                    aria-label="Toggle password visibility"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPass ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {error && (
                <p className="p-2.5 rounded-DEFAULT bg-error-container text-on-error-container font-body-sm text-body-sm">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-1 py-3.5 px-6 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md hover:bg-primary transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">lock_open</span>
                <span>Unlock Admin Portal</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
