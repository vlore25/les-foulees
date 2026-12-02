import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="w-full flex justify-center min-h-screen items-center bg-background p-2 pb-10">
      {children}
    </main>
  );
}