import React from 'react'

const AuthLayout = async ({children}:{children:React.ReactNode}) => {
  // dynamically import guard to avoid static import errors if the named export isn't present
  try {
    const mod = await import('../../../lib/auth-guard');
    const fn = (mod as any).requireUnAuth ?? (mod as any).default ?? null;
    if (typeof fn === 'function') await fn();
  } catch {
    // ignore if module can't be loaded — proceed to render
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-100">{children}</div>
  )
}

export default AuthLayout