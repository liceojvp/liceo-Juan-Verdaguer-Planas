"use client";

import { Particles } from "@/components/magicui/particles";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { BorderBeam } from "@/components/magicui/border-beam";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { Marquee } from "@/components/magicui/marquee";
import { BlurFade } from "@/components/magicui/blur-fade";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { WordRotate } from "@/components/magicui/word-rotate";
import { TextAnimate } from "@/components/magicui/text-animate";
import { motion } from "motion/react";
import {
  BookOpen,
  GraduationCap,
  Leaf,
  Palette,
  Globe2,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Users,
  Shield,
  Calendar,
  Heart,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";

/* ─────────────────────── NAVBAR ─────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setShowNav(false);
      } else {
        // Scrolling up
        setShowNav(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Nuestra Historia", href: "#historia" },
    { label: "Pilares", href: "#pilares" },
    { label: "Comunidad", href: "#comunidad" },
    { label: "Recursos", href: "#recursos" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: showNav ? 0 : -100, opacity: showNav ? 1 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl shadow-sm"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#inicio" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-shrink-0"
          >
            <img
              src="/images/logo-liceo.png"
              alt="Escudo Liceo JVP"
              className="h-10 w-auto"
            />
          </motion.div>
          <div className="hidden sm:block">
            <span className="text-sm font-bold tracking-tight text-gray-900">
              Liceo JVP
            </span>
            <span className="block text-[10px] text-gray-500 leading-tight">
              Recoleta
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100"
            >
              {l.label}
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="hidden lg:flex items-center gap-3"
        >
          <a href="/login" className="block">
            <ShimmerButton
              shimmerColor="#f59e0b"
              background="rgba(127, 29, 29, 0.92)"
              borderRadius="12px"
              shimmerSize="0.05em"
              className="text-sm font-medium px-5 py-2.5"
            >
              Iniciar Sesión
            </ShimmerButton>
          </a>
        </motion.div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-xl px-6 pb-4"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-50"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-3 border-t border-gray-100 pt-3">
            <a href="/login" className="block w-full">
              <ShimmerButton
                shimmerColor="#f59e0b"
                background="rgba(127, 29, 29, 0.92)"
                borderRadius="12px"
                className="w-full text-sm font-medium px-5 py-2.5"
              >
                Iniciar Sesión
              </ShimmerButton>
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

/* ─────────────────────── HERO ─────────────────────── */
function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-red-50 via-white to-yellow-50/30"
    >
      <Particles
        className="absolute inset-0"
        quantity={60}
        color="#991b1b"
        size={0.5}
        staticity={40}
        ease={60}
      />
      <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-red-100/50 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-[300px] w-[300px] rounded-full bg-amber-100/60 blur-[100px]" />
      <div className="pointer-events-none absolute top-40 left-10 h-[200px] w-[200px] rounded-full bg-yellow-100/50 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge — slides down */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={{
          hidden: { opacity: 0, y: -20, filter: "blur(8px)" },
          visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, delay: 0.1 } }
        }}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/70 px-4 py-1.5 backdrop-blur-sm shadow-sm">
            <div className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
            <AnimatedShinyText className="text-xs font-medium !text-gray-600">
              Inscripciones Abiertas 2026
            </AnimatedShinyText>
          </div>
        </motion.div>

        {/* Title — word by word blur-in */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
          <TextAnimate
            as="h1"
            by="word"
            animation="blurInUp"
            duration={0.8}
            delay={0.2}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-serif tracking-tight leading-[1.1] text-gray-900"
          >
            Liceo Dr. Juan
          </TextAnimate>
        </motion.div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-2">
          <motion.h1 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.8 }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.8, delay: 0.5 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-serif italic tracking-tight leading-[1.1] bg-gradient-to-r from-red-800 via-red-700 to-red-600 bg-clip-text text-transparent py-2"
          >
            Verdaguer Planas
          </motion.h1>
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -10 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: false }}
            transition={{ type: "spring", stiffness: 200, delay: 0.7 }}
            className="h-14 sm:h-20 w-auto drop-shadow-lg"
          >
            <img src="/images/logo-liceo.png" alt="Escudo Liceo" className="h-full w-auto object-contain" />
          </motion.div>
        </div>

        {/* Subtitle with rotating words */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.8 } }
        }}>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-gray-600 leading-relaxed">
            Formando estudiantes íntegros a través de{" "}
          </p>
          <div className="flex items-center justify-center gap-2 text-base sm:text-lg">
            <WordRotate
              words={["la Educación", "las Artes", "el Medio Ambiente", "la Multiculturalidad", "la Diversidad"]}
              duration={2500}
              className="text-red-700 font-bold text-xl sm:text-2xl"
            />
          </div>
        </motion.div>

        {/* CTA Buttons — staggered */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 1.0 } }
        }}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <ShimmerButton
                shimmerColor="#fbbf24"
                background="rgba(127, 29, 29, 0.92)"
                borderRadius="14px"
                className="text-base font-semibold px-8 py-3.5"
              >
                <span className="flex items-center gap-2">
                  Conocer Más
                  <ArrowRight className="h-4 w-4" />
                </span>
              </ShimmerButton>
            </motion.div>

            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}
              whileTap={{ scale: 0.97 }}
              className="rounded-xl border border-gray-200 bg-white px-8 py-3.5 text-base font-medium text-gray-800 shadow-sm transition-all hover:bg-gray-50 hover:border-gray-300"
            >
              Contacto
            </motion.a>
          </div>
        </motion.div>

        {/* Stats with NumberTicker */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 1.2 } }
        }}>
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-red-800">
                <NumberTicker value={2015} delay={0.5} />
              </p>
              <p className="mt-1 text-xs text-gray-500">Año de Reapertura</p>
            </div>
            <div className="text-center flex flex-col items-center justify-center">
              <p className="text-xl sm:text-2xl font-bold text-red-800 mt-1">1° a 4° Medio</p>
              <p className="mt-1 text-xs text-gray-500">Básica y Media</p>
            </div>
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-red-800">
                <NumberTicker value={30} delay={0.8} />+
              </p>
              <p className="mt-1 text-xs text-gray-500">Docentes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-red-800">
                <NumberTicker value={100} delay={1.0} />%
              </p>
              <p className="mt-1 text-xs text-gray-500">Educación Pública</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────── PILARES ─────────────────────── */
const pilares = [
  {
    icon: Palette,
    image: "/images/pilar-artistico.png",
    title: "Artístico",
    color: "from-red-700 to-red-500",
    borderColor: "#b91c1c",
    bgLight: "bg-red-50",
    description:
      "Promovemos la formación integral a través del Arte entendido como lenguaje universal, conectando creatividad con sensibilidad y pensamiento afectivo.",
  },
  {
    icon: Leaf,
    image: "/images/pilar-medio-ambiental.png",
    title: "Medio Ambiental",
    color: "from-amber-600 to-yellow-500",
    borderColor: "#d97706",
    bgLight: "bg-amber-50",
    description:
      "Comprender el estrecho vínculo entre la vida y el entorno. Desarrollamos la conciencia ecológica a través de ciencias, tecnología y talleres.",
  },
  {
    icon: Globe2,
    image: "/images/pilar-multicultural.png",
    title: "Multicultural",
    color: "from-red-800 to-rose-600",
    borderColor: "#9f1239",
    bgLight: "bg-rose-50",
    description:
      "Trabajamos la interculturalidad desde las Artes y la Filosofía, incorporando las visiones culturales de niños(as), adolescentes y sus familias.",
  },
  {
    icon: Heart,
    image: "/images/pilar-diversidad.png",
    title: "Diversidad",
    color: "from-yellow-500 to-amber-400",
    borderColor: "#eab308",
    bgLight: "bg-yellow-50",
    description:
      "Una formación con énfasis en la diversidad. Inglés desde primero, talleres de ocio-pedagogía y filosofía desde primero básico.",
  },
];

function PilaresSection() {
  return (
    <section id="pilares" className="relative py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 h-[350px] w-[350px] rounded-full bg-red-50 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-yellow-50 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header — animated */}
        <div className="text-center mb-16">
          <BlurFade delay={0.1} inView>
            <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-medium text-red-700 mb-4">
              Nuestros Pilares
            </span>
          </BlurFade>
          <TextAnimate
            as="h2"
            by="word"
            animation="blurInUp"
            duration={0.6}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-gray-900"
          >
            Una educación con propósito
          </TextAnimate>
          <BlurFade delay={0.3} inView>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Cuatro pilares que guían nuestra visión de formar ciudadanos
              comprometidos con el mundo.
            </p>
          </BlurFade>
        </div>

        {/* Cards Grid — asymmetrical bento box */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12 auto-rows-min">
          {pilares.map((pilar, i) => {
            // Bento Grid Asymmetrical Spanning
            let spanClass = "";
            let extraClass = "";
            if (i === 0) { spanClass = "lg:col-span-7"; extraClass = "lg:p-10"; }
            else if (i === 1) { spanClass = "lg:col-span-5 lg:row-span-2"; extraClass = "lg:h-full lg:p-10"; }
            else if (i === 2) { spanClass = "lg:col-span-7 lg:col-start-1"; extraClass = "lg:p-10"; }
            else if (i === 3) { spanClass = "lg:col-span-5 lg:col-start-8 lg:-mt-24"; extraClass = "lg:p-10 z-10"; }

            return (
              <BlurFade key={pilar.title} delay={0.1 + i * 0.15} inView className={`${spanClass} h-full`}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`group relative rounded-3xl border border-gray-100 ${pilar.bgLight} p-6 shadow-sm hover:shadow-lg hover:border-gray-200 overflow-hidden h-full flex flex-col justify-start ${extraClass}`}
                >
                <BorderBeam
                  size={120}
                  duration={8}
                  colorFrom={pilar.borderColor}
                  colorTo="transparent"
                  borderWidth={1}
                />
                {pilar.image ? (
                  <motion.div
                    className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl overflow-hidden shadow-lg border border-gray-100"
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <img src={pilar.image} alt={pilar.title} className="w-full h-full object-cover" />
                  </motion.div>
                ) : (
                  <motion.div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${pilar.color} shadow-lg`}
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <pilar.icon className="h-6 w-6 text-white" />
                  </motion.div>
                )}
                <h3 className="text-2xl font-bold font-serif italic text-gray-900 mb-2">
                  {pilar.title}
                </h3>
                <p className="text-base text-gray-600 leading-relaxed font-sans">
                  {pilar.description}
                </p>
              </motion.div>
            </BlurFade>
          );
        })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── HISTORIA ─────────────────────── */
function HistoriaSection() {
  const timeline = [
    {
      year: "Orígenes",
      title: "El Legado del Dr. Verdaguer",
      description:
        "El Dr. Juan Verdaguer Planas, reconocido oftalmólogo chileno, dispuso que el terreno fuera destinado exclusivamente para fines educacionales para los vecinos de la comuna de Recoleta.",
    },
    {
      year: "2015",
      title: "Reapertura como Escuela Básica",
      description:
        "Reabierto por el alcalde Daniel Jadue Jadue y la directora Jimena Sánchez Romero, comenzó como Escuela Básica con un grupo de profesores comprometidos.",
    },
    {
      year: "2018",
      title: "Extensión a Enseñanza Media",
      description:
        "Ante la insistencia de alumnos y apoderados, y con el compromiso del Departamento de Educación Municipal, se logró extender la educación hasta Enseñanza Media.",
    },
    {
      year: "Hoy",
      title: "Una Comunidad en Crecimiento",
      description:
        "El Liceo JVP es una historia de sacrificios y esfuerzos, demostrando que es posible entregar educación pública, gratuita y de calidad.",
    },
  ];

  return (
    <section
      id="historia"
      className="relative py-24 bg-gradient-to-b from-white to-amber-50/30 border-t border-gray-100"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-16">
          <BlurFade delay={0.1} inView>
            <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-4 py-1 text-xs font-medium text-amber-700 mb-4">
              Nuestra Historia
            </span>
          </BlurFade>
          <TextAnimate
            as="h2"
            by="word"
            animation="slideUp"
            duration={0.6}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-gray-900"
          >
            Más que sueños, compromiso
          </TextAnimate>
        </div>

        <div className="relative">
          <div className="absolute left-[22px] top-0 bottom-0 w-px bg-gradient-to-b from-red-300 via-amber-300 to-transparent hidden sm:block" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <BlurFade key={i} delay={0.15 * i} inView direction={i % 2 === 0 ? "left" : "right"}>
                <div className="relative flex gap-6 sm:gap-8">
                  <div className="relative hidden sm:flex flex-shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.2 + i * 0.15 }}
                      viewport={{ once: true }}
                      className="h-11 w-11 rounded-full border-2 border-red-300 bg-white flex items-center justify-center shadow-sm"
                    >
                      <div className="h-3 w-3 rounded-full bg-red-700" />
                    </motion.div>
                  </div>

                  <motion.div
                    whileHover={{ x: 6, boxShadow: "0 8px 30px rgba(0,0,0,0.06)" }}
                    className="group flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-gray-200"
                  >
                    <span className="inline-block rounded-full bg-red-100 px-3 py-0.5 text-xs font-semibold text-red-800 mb-3 font-sans uppercase tracking-widest">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold font-serif italic text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── COMUNIDAD ─────────────────────── */
function ComunidadSection() {
  const portales = [
    {
      title: "Centro de Alumnos",
      subtitle: "Proyecto Codeverso",
      description:
        "El espacio digital donde los estudiantes participan, proponen ideas, y construyen comunidad.",
      icon: Users,
      image: "/images/consejo-estudiantil.png",
      gradient: "from-red-700 to-red-500",
      borderColor: "#b91c1c",
      tag: "Alumnos",
      bgLight: "bg-red-50",
    },
    {
      title: "Centro de Padres",
      subtitle: "Proyecto Geometra",
      description:
        "Portal para apoderados: información actualizada, reuniones y participación activa en la educación de sus hijos.",
      icon: Shield,
      image: "/images/centro-padres.png",
      gradient: "from-amber-600 to-yellow-500",
      borderColor: "#d97706",
      tag: "Apoderados",
      bgLight: "bg-amber-50",
    },
    {
      title: "Escuela Abierta",
      subtitle: "Programa Municipal",
      description:
        "Nuestro colegio abre sus puertas a la comunidad de Recoleta: organizaciones, deportes y cultura.",
      icon: Calendar,
      image: "/images/escuela-abierta.png",
      gradient: "from-red-800 to-rose-600",
      borderColor: "#9f1239",
      tag: "Comunidad",
      bgLight: "bg-rose-50",
    },
  ];

  return (
    <section id="comunidad" className="relative py-24 bg-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <BlurFade delay={0.1} inView>
            <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-medium text-red-700 mb-4">
              Portales de Comunidad
            </span>
          </BlurFade>
          <TextAnimate
            as="h2"
            by="word"
            animation="blurInUp"
            duration={0.6}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-gray-900"
          >
            Tu espacio en el Liceo
          </TextAnimate>
          <BlurFade delay={0.3} inView>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Conectamos a estudiantes, apoderados y la comunidad de Recoleta en una
              sola plataforma.
            </p>
          </BlurFade>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {portales.map((portal, i) => (
            <BlurFade key={portal.title} delay={0.1 + i * 0.2} inView className={i === 0 ? "md:col-span-2 lg:col-span-2 lg:row-span-2" : "md:col-span-1 lg:col-span-1 lg:row-span-1"}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative rounded-2xl border border-gray-100 ${portal.bgLight} p-8 shadow-sm hover:shadow-lg hover:border-gray-200 cursor-pointer overflow-hidden h-full`}
              >
                <BorderBeam
                  size={140}
                  duration={10}
                  colorFrom={portal.borderColor}
                  colorTo="transparent"
                />
                <span className="inline-block rounded-full border border-gray-200 bg-white px-3 py-0.5 text-[10px] font-medium text-gray-500 mb-5 uppercase tracking-wider shadow-sm">
                  {portal.tag}
                </span>
                {portal.image ? (
                  <div className="mb-6 overflow-hidden rounded-xl border border-gray-100 shadow-sm relative aspect-video">
                    <img
                      src={portal.image}
                      alt={portal.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <motion.div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${portal.gradient} shadow-lg`}
                    whileHover={{ rotate: -10, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <portal.icon className="h-7 w-7 text-white" />
                  </motion.div>
                )}
                <h3 className="text-2xl font-bold font-serif italic text-gray-900 mb-1">
                  {portal.title}
                </h3>
                <p className="text-sm font-medium text-red-700 mb-3">
                  {portal.subtitle}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {portal.description}
                </p>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="mt-5 flex items-center gap-2 text-sm font-medium text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span>Visitar portal</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </motion.div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── DOCENTES ─────────────────────── */
const docentes = [
  {
    name: "Ana Morales",
    role: "Directora Ejecutiva",
    photo: "https://i.pravatar.cc/300?img=5",
    description: "Liderando nuestra visión educativa con más de 20 años de experiencia.",
  },
  {
    name: "Carlos Rivera",
    role: "Profesor Jefe 4° Medio",
    photo: "https://i.pravatar.cc/300?img=11",
    description: "Especialista en ciencias y encargado del pilar Medio Ambiental.",
  },
  {
    name: "María Fernanda Díaz",
    role: "Profesora de Artes VISUALES",
    photo: "https://i.pravatar.cc/300?img=47",
    description: "Impulsando el pilar Artístico a través de la creatividad y la expresión.",
  },
  {
    name: "Jorge Schmidt",
    role: "Coordinador Académico",
    photo: "https://i.pravatar.cc/300?img=33",
    description: "Asegurando la calidad educativa y el pilar de Diversidad en las aulas.",
  },
];

function DocentesSection() {
  return (
    <section id="docentes" className="relative py-24 bg-gradient-to-b from-red-50/30 to-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <BlurFade delay={0.1}>
            <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-medium text-red-700 mb-4">
              Nuestro Equipo
            </span>
          </BlurFade>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-gray-900">
              Conoce a <span className="italic text-red-700">Nuestros Docentes</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500 font-sans">
              Un grupo de profesionales apasionados y comprometidos con el legado y los valores del Liceo.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {docentes.map((docente, i) => (
            <BlurFade key={docente.name} delay={0.1 + i * 0.15}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative rounded-3xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-lg hover:border-gray-200 overflow-hidden flex flex-col items-center text-center h-full"
              >
                <div className="mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-red-50 shadow-md">
                  <img
                    src={docente.photo}
                    alt={docente.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold font-serif italic text-gray-900 mb-1">
                  {docente.name}
                </h3>
                <span className="inline-block rounded-full bg-red-100 px-3 py-0.5 text-[10px] font-bold text-red-800 mb-3 font-sans uppercase tracking-widest">
                  {docente.role}
                </span>
                <p className="text-sm text-gray-600 leading-relaxed font-sans">
                  {docente.description}
                </p>
              </motion.div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── RECURSOS ─────────────────────── */
function RecursosSection() {
  const recursos = [
    {
      title: "Biblioteca Digital Escolar",
      description:
        "Accede a miles de libros digitales gratuitamente con tu RUT. La plataforma BDEscolar del MINEDUC te da acceso a audiolibros y textos escolares.",
      href: "https://bdescolar.mineduc.cl",
      icon: BookOpen,
      image: "/images/biblioteca-digital-escolar.png",
    },
    {
      title: "Biblioteca Pública Digital",
      description:
        "Plataforma nacional de lectura digital gratuita. Crea tu cuenta con RUT y accede a miles de libros, audiolibros y recursos educativos.",
      href: "https://www.bpdigital.cl/",
      icon: BookOpen,
      image: "/images/biblioteca-publica-digital.png",
    },
    {
      title: "Catálogo de Textos Escolares",
      description:
        "Descarga las versiones digitales de todos los textos escolares oficiales del MINEDUC. Ingresa con tu RUT de estudiante matriculado.",
      href: "https://catalogotextos.mineduc.cl/catalogo-textos/login/login?tipo=alumno",
      icon: BookOpen,
      image: "/images/catalogo-textos-escolares.png",
    },
    {
      title: "Admisión Escolar (SAE)",
      description:
        "Postula a nuestro Liceo a través del Sistema de Admisión Escolar, el sistema oficial del Ministerio de Educación.",
      href: "https://www.sistemadeadmisionescolar.cl",
      icon: GraduationCap,
      image: "/images/admision-escolar.png",
    },
    {
      title: "Currículum Nacional MINEDUC",
      description:
        "Portal oficial con los planes y programas de estudio, bases curriculares y recursos pedagógicos del Ministerio de Educación.",
      href: "https://www.curriculumnacional.cl",
      icon: GraduationCap,
      image: "/images/curriculum-nacional-mineduc.png",
    },
  ];

  return (
    <section id="recursos" className="relative py-24 bg-gradient-to-b from-white to-red-50/30 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <BlurFade delay={0.1} inView>
            <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-4 py-1 text-xs font-medium text-amber-700 mb-4">
              Recursos Educativos
            </span>
          </BlurFade>
          <TextAnimate
            as="h2"
            by="word"
            animation="slideUp"
            duration={0.6}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-gray-900"
          >
            Herramientas para aprender
          </TextAnimate>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recursos.map((recurso, i) => (
            <BlurFade key={recurso.title} delay={0.1 + i * 0.12} inView>
              <motion.a
                href={recurso.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-lg hover:border-gray-200 h-full"
              >
                {recurso.image ? (
                  <div className="mb-4 rounded-xl overflow-hidden border border-gray-100 bg-gray-50 p-2">
                    <img
                      src={recurso.image}
                      alt={recurso.title}
                      className="w-full h-24 object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-700 transition-colors group-hover:bg-red-200"
                  >
                    <recurso.icon className="h-5 w-5" />
                  </motion.div>
                )}
                <h3 className="text-lg font-bold font-serif italic text-gray-900 mb-2">
                  {recurso.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  {recurso.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-red-700">
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Ir al sitio</span>
                </div>
              </motion.a>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── TESTIMONIOS ─────────────────────── */
const testimonios = [
  { text: "Un colegio donde los profesores realmente se preocupan por cada alumno.", author: "Apoderado 1° Medio" },
  { text: "Los talleres artísticos son una experiencia increíble para los niños.", author: "Apoderada 5° Básico" },
  { text: "La educación medioambiental hace la diferencia frente a otros colegios.", author: "Vecino de Recoleta" },
  { text: "Mis hijos encontraron un espacio seguro y creativo para aprender.", author: "Apoderada 3° Básico" },
  { text: "El compromiso del equipo directivo y los profesores es admirable.", author: "Ex Alumno 2022" },
];

function TestimoniosSection() {
  return (
    <section className="py-16 bg-red-50/50 border-t border-gray-100 overflow-hidden" suppressHydrationWarning>
      <BlurFade delay={0.1} inView>
        <div className="text-center mb-10">
          <span className="inline-block rounded-full border border-red-200 bg-white px-4 py-1 text-xs font-medium text-red-700 mb-4">
            Lo que dicen de nosotros
          </span>
        </div>
      </BlurFade>

      <Marquee pauseOnHover className="[--duration:30s]">
        {testimonios.map((t, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, y: -3 }}
            className="flex-shrink-0 w-80 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm mx-2 cursor-default"
            suppressHydrationWarning
          >
            <p className="text-sm text-gray-600 leading-relaxed italic mb-3">
              &ldquo;{t.text}&rdquo;
            </p>
            <p className="text-xs font-semibold text-red-700">{t.author}</p>
          </motion.div>
        ))}
      </Marquee>

      <Marquee reverse pauseOnHover className="[--duration:35s] mt-4">
        {[...testimonios].reverse().map((t, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03, y: -3 }}
            className="flex-shrink-0 w-80 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm mx-2 cursor-default"
            suppressHydrationWarning
          >
            <p className="text-sm text-gray-600 leading-relaxed italic mb-3">
              &ldquo;{t.text}&rdquo;
            </p>
            <p className="text-xs font-semibold text-red-700">{t.author}</p>
          </motion.div>
        ))}
      </Marquee>
    </section>
  );
}

/* ─────────────────────── CONTACTO ─────────────────────── */
function ContactoSection() {
  return (
    <section id="contacto" className="relative py-24 bg-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <BlurFade delay={0.1} inView>
              <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-medium text-red-700 mb-4">
                Contacto
              </span>
            </BlurFade>

            <TextAnimate
              as="h2"
              by="word"
              animation="blurInUp"
              duration={0.5}
              className="text-3xl sm:text-4xl font-bold font-serif tracking-tight text-gray-900 mb-6"
            >
              Visítanos en Recoleta
            </TextAnimate>

            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Dirección", value: "Purísima 260, Recoleta, Región Metropolitana" },
                { icon: Phone, label: "Teléfono", value: "+56 2 2945 7070" },
              ].map((item, i) => (
                <BlurFade key={item.label} delay={0.2 + i * 0.15} inView direction="left">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700"
                    >
                      <item.icon className="h-5 w-5" />
                    </motion.div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                      <p className="text-sm text-gray-600">{item.value}</p>
                    </div>
                  </div>
                </BlurFade>
              ))}

              <BlurFade delay={0.5} inView direction="left">
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700"
                  >
                    <Mail className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Correo Electrónico</p>
                    <a href="mailto:jverdaguer@recoleta.cl" className="text-sm text-red-700 hover:underline">
                      jverdaguer@recoleta.cl
                    </a>
                    <span className="text-gray-400 text-sm"> / </span>
                    <a href="mailto:secretaria@liceojvp.cl" className="text-sm text-red-700 hover:underline">
                      secretaria@liceojvp.cl
                    </a>
                  </div>
                </div>
              </BlurFade>
            </div>

            <BlurFade delay={0.6} inView>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { href: "https://www.mineduc.cl", icon: ExternalLink, label: "MINEDUC" },
                  { href: "https://bdescolar.mineduc.cl", icon: BookOpen, label: "BDEscolar" },
                  { href: "https://www.sistemadeadmisionescolar.cl", icon: GraduationCap, label: "SAE" },
                ].map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-medium text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-800 hover:shadow-sm"
                  >
                    <link.icon className="h-3 w-3" />
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.3} inView direction="right">
            <div className="relative rounded-2xl border border-gray-200 overflow-hidden bg-gray-50 min-h-[400px] shadow-sm">
              <BorderBeam size={180} duration={12} colorFrom="#b91c1c" colorTo="#d97706" />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.4!2d-70.645!3d-33.435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c59e4e9c3b4d%3A0x0!2sPur%C3%ADsima%20260%2C%20Recoleta%2C%20RM!5e0!3m2!1ses!2scl!4v1709800000000!5m2!1ses!2scl"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Liceo Dr. Juan Verdaguer Planas"
              />
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── FOOTER ─────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-red-900 py-10">
      <div className="mx-auto max-w-7xl px-6">
        <BlurFade delay={0.1} inView>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0"
              >
                <img
                  src="/images/logo-liceo.png"
                  alt="Escudo Liceo JVP"
                  className="h-8 w-auto brightness-110"
                />
              </motion.div>
              <p className="text-sm text-red-200">
                © 2026 Liceo Dr. Juan Verdaguer Planas — Recoleta, Chile
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-red-300">
              {["Convivencia Escolar", "Derechos del Estudiante", "Reglamento Interno"].map(
                (label, i) => (
                  <motion.a
                    key={label}
                    href="#"
                    whileHover={{ y: -2 }}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                    {i < 2 && <span className="text-red-700 ml-4">|</span>}
                  </motion.a>
                )
              )}
            </div>
          </div>
        </BlurFade>
      </div>
    </footer>
  );
}

/* ─────────────────────── PAGE ─────────────────────── */
export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <HeroSection />
      <PilaresSection />
      <HistoriaSection />
      <ComunidadSection />
      <DocentesSection />
      <RecursosSection />
      <TestimoniosSection />
      <ContactoSection />
      <Footer />
    </main>
  );
}
