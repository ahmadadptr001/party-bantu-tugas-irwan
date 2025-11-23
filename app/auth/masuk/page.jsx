// app/auth/login/page.jsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import AuthCard from '@/components/AuthCard';
import AuthFormInput from '@/components/AuthFormInput';
import AuthButton from '@/components/AuthButton';

import image from '@/app/assets/login.gif';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const page = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    page.push('/utama')
  };

  return (
    <AuthCard
      title="Masuk"
      subtitle="Selamat datang kembali di Party"
      image={image}
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <AuthFormInput
          id="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={onChange}
        />
        <AuthFormInput
          id="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          value={form.password}
          onChange={onChange}
        >
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-gray-500"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </AuthFormInput>

        <div className="flex justify-end">
          <Link
            href="/auth/forgot"
            className="text-sm text-gray-600 hover:text-black"
          >
            Lupa password?
          </Link>
        </div>

        <AuthButton type="submit">Masuk</AuthButton>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Belum punya akun?{' '}
        <Link
          href="/auth/daftar"
          className="text-gray-900 font-semibold hover:underline"
        >
          Daftar sekarang
        </Link>
      </p>
    </AuthCard>
  );
}
