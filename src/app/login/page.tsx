"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, ArrowRight, Lock, User as UserIcon } from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { Particles } from "@/components/magicui/particles";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [rut, setRut] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-stone-50 overflow-hidden">
      {/* Background Particles */}
      <Particles
        className="absolute inset-0"
        quantity={40}
        color="#9f1239" // rose-800
        size={0.6}
        staticity={30}
        ease={50}
      />
      
      {/* Decorative Blur Orbs */}
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-red-100/60 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-amber-100/50 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md mx-auto px-6"
      >
        <div className="rounded-3xl border border-white/50 bg-white/70 backdrop-blur-xl p-8 shadow-2xl shadow-red-900/5">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <motion.a 
              href="/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mb-4"
            >
              <img
                src="/images/logo-liceo.png"
                alt="Escudo Liceo JVP"
                className="h-16 w-auto"
              />
            </motion.a>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Bienvenido de vuelta
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Ingresa a tu portal del Liceo JVP
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5 px-1">
                RUT
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <UserIcon className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  required
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  placeholder="12.345.678-9"
                  className="block w-full rounded-xl border border-gray-200 bg-white/50 py-3 pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5 px-1">
                Contraseña
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <Lock className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-gray-200 bg-white/50 py-3 pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
                />
              </div>
              <div className="flex justify-end mt-2">
                <a href="#" className="text-xs font-medium text-red-700 hover:text-red-800 hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            <div className="pt-2">
              <ShimmerButton
                type="submit"
                shimmerColor="#fbbf24"
                background="linear-gradient(to right, #991b1b, #7f1d1d)"
                borderRadius="12px"
                className="w-full text-base font-medium px-4 py-3"
              >
                <div className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                    />
                  ) : (
                    <>
                      <span>Ingresar al Portal</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </div>
              </ShimmerButton>
            </div>
          </form>

          {/* Footer inside card */}
          <div className="mt-8 text-center text-xs text-gray-500">
            <p>
              ¿Tienes problemas para acceder?{" "}
              <a href="mailto:soporte@liceojvp.cl" className="text-red-700 font-medium hover:underline">
                Contacta a Soporte
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
