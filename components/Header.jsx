'use client';

import Image from 'next/image';
import Link from 'next/link';
import logo from '@/app/assets/logo.png';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import { HelpCircle, Menu } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

export default function Header() {
  return (
    <header className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* LEFT */}
        <Link href="/utama" className="flex items-center gap-3">
          <Image
            src={logo}
            alt="logo"
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
          <p className="font-bold text-2xl tracking-tight">Party Destination</p>
        </Link>

        {/* DESKTOP */}
        <nav className="hidden md:flex items-center gap-5">
          <Link
            href="/utama/bantuan"
            className="text-sm text-gray-700 hover:text-orange-500 transition"
          >
            Bantuan
          </Link>

          <Button variant="ghost" className="px-4 text-gray-700" asChild>
            <Link href="/auth/masuk">Masuk</Link>
          </Button>

          <Button
            className="bg-orange-500 hover:bg-orange-400 text-white px-4"
            asChild
          >
            <Link href="/auth/daftar">Daftar</Link>
          </Button>
        </nav>

        {/* MOBILE */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="flex items-center justify-center">
              <Menu size={26} className="text-gray-700" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-72 p-6 flex flex-col gap-6 bg-white"
            >
              <VisuallyHidden>
                <SheetTitle>Menu</SheetTitle>
              </VisuallyHidden>

              <div className="mt-6 flex flex-col gap-6">
                <Link
                  href="/utama/bantuan"
                  className="flex items-center gap-1 text-lg font-medium text-gray-700 hover:text-orange-500"
                >
                  Bantuan
                  <HelpCircle size={18} className='text-blue-400'/>
                </Link>

                <Button
                  variant="ghost"
                  className="w-full py-6 text-base text-gray-700 hover:text-orange-500"
                  asChild
                >
                  <Link href="/auth/masuk">Masuk</Link>
                </Button>

                <Button
                  className="w-full py-6 bg-orange-500 hover:bg-orange-400 text-base text-white"
                  asChild
                >
                  <Link href="/auth/daftar">Daftar</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
