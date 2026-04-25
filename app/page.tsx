import React from 'react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 relative">
      
      {/* Figma Logo - Positioned Top Left */}
      <div className="absolute top-8 left-8">
        <svg width="32" height="48" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 10C10 4.47715 14.4772 0 20 0H30V20H20C14.4772 20 10 15.5228 10 10Z" fill="#F24E1E"/>
          <path d="M0 30C0 24.4772 4.47715 20 10 20H20V40H10C4.47715 40 0 35.5228 0 30Z" fill="#A259FF"/>
          <path d="M10 50C10 44.4772 14.4772 40 20 40V60C14.4772 60 10 55.5228 10 50Z" fill="#1ABCFE"/>
          <path d="M20 20H30V40H20V20Z" fill="#FF7262"/>
          <path d="M30 0H40V20H30V0Z" fill="#0ACF83"/>
        </svg>
      </div>

      {/* Main Login Content */}
      <div className="w-full max-w-[400px] flex flex-col items-center">
        <h1 className="text-[32px] font-semibold text-zinc-900 mb-8">Sign in to Figma</h1>

        <div className="w-full space-y-4">
          {/* Google Button */}
          <button className="w-full flex items-center justify-center gap-3 py-3 border border-zinc-300 rounded-lg font-medium hover:bg-zinc-50 transition-colors">
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184L12.048 13.56c-.806.54-1.836.859-3.048.859-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.708c-.18-.54-.282-1.117-.282-1.708s.102-1.168.282-1.708V4.96H.957C.347 6.175 0 7.55 0 9s.347 2.825.957 4.04l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.483 0 2.443 2.017.957 4.96l3.007 2.332C4.672 5.164 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="text-center text-zinc-500 text-sm py-2">or</div>

          {/* Form Inputs */}
          <div className="space-y-0 shadow-sm rounded-lg overflow-hidden border border-zinc-300">
            <div className="relative border-b border-zinc-300">
              <label className="absolute left-3 top-2 text-[10px] font-bold text-zinc-500 uppercase">Email</label>
              <input 
                type="email" 
                className="w-full pt-6 pb-2 px-3 focus:outline-none focus:bg-white bg-zinc-50" 
              />
            </div>
            <div className="relative">
              <label className="absolute left-3 top-2 text-[10px] font-bold text-zinc-500 uppercase">Password</label>
              <input 
                type="password" 
                className="w-full pt-6 pb-2 px-3 focus:outline-none focus:bg-white bg-zinc-50" 
              />
            </div>
          </div>

          <button className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-zinc-800 transition-colors mt-2">
            Log in
          </button>

          <div className="flex flex-col items-center gap-3 mt-6 text-[14px] text-blue-600 font-medium">
            <a href="#" className="hover:underline">Use single sign-on</a>
            <a href="#" className="hover:underline">Reset password</a>
            <p className="text-zinc-500 font-normal">
              No account? <a href="#" className="text-blue-600 font-medium hover:underline">Create one</a>
            </p>
          </div>
        </div>
      </div>

      <footer className="mt-20 text-[12px] text-zinc-400">
        Do not sell or share my personal info
      </footer>
    </div>
  );
}