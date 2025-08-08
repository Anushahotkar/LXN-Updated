import React, { useState } from 'react';
import Logo from '../components/Logo';
import Card from '../components/Card';

const LoginPage = ({ setPage, setUserRole }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('Campaign Manager');
  const [error, setError] = useState('');

  const roles = [
    'Campaign Manager',
    'Candidate',
    'Data Analyst',
    'Field Organizer',
    'Communications Director',
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (email.includes('@') && password.length > 5) {
      setUserRole(selectedRole);
      setPage('dashboard');
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-lightBg dark:bg-darkBg flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        
        {/* Login Card */}
        <Card className="p-6 sm:p-8 rounded-2xl shadow-2xl transition-all">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Logo className="w-28 sm:w-32" /> {/* Bigger LXN logo */}
          </div>

          {/* Error message */}
          {error && (
            <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm animate-shake">
              {error}
            </p>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-textMuted mb-1"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., manager@campaign.com"
                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-borderLight dark:border-borderDark rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryAccent transition-all"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-textMuted mb-1"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-borderLight dark:border-borderDark rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryAccent transition-all"
                required
              />
            </div>

            {/* Role Select */}
            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-textMuted mb-1"
              >
                Select Your Role
              </label>
              <select
                id="role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-borderLight dark:border-borderDark rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryAccent transition-all"
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-primaryAccent text-black font-semibold py-3 rounded-lg shadow-lg hover:opacity-90 hover:scale-[1.02] transition-transform text-lg"
            >
              Login
            </button>
          </form>

          {/* Forgot Password */}
          <p className="text-xs sm:text-sm text-textMuted text-center mt-4">
            Forgot password?{' '}
            <a
              href="#"
              className="text-primaryAccent hover:underline hover:opacity-80"
            >
              Reset it here
            </a>
            .
          </p>
        </Card>

        {/* Contact Sales */}
        <p className="text-center text-xs sm:text-sm text-textMuted mt-6">
          Don&apos;t have an account?{' '}
          <a
            href="#"
            onClick={() => setPage('landing')}
            className="text-primaryAccent hover:underline hover:opacity-80"
          >
            Contact Sales
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
