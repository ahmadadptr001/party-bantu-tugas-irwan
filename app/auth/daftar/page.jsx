'use client';
import { useState } from 'react';
import Link from 'next/link';
import AuthCard from '@/components/AuthCard';
import AuthFormInput from '@/components/AuthFormInput';
import AuthButton from '@/components/AuthButton';

import image from '@/app/assets/signup.gif'
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const page = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: panggil API register
    page.push('/utama')
  };

  return (
    <AuthCard
      title="Daftar"
      subtitle="Buat akun Party untuk pengalaman terbaik"
      image={image}
    >
      <form onSubmit={onSubmit} className="space-y-5">
        <AuthFormInput
          id="name"
          label="Nama"
          placeholder="Nama lengkap"
          value={form.name}
          onChange={onChange}
        />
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
          type="password"
          placeholder="Minimal 8 karakter"
          value={form.password}
          onChange={onChange}
        />

        <AuthButton type="submit">Daftar</AuthButton>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Sudah punya akun?{' '}
        <Link
          href="/auth/masuk"
          className="text-gray-900 font-semibold hover:underline"
        >
          Masuk
        </Link>
      </p>
    </AuthCard>
  );
}
