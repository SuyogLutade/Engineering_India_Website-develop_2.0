"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { EventCard } from "@/components/events/eventCard";
import { useEvents } from "@/context/eventContext";
import { TriangleAlert, Loader2 } from "lucide-react";
// import { FloatingCloud } from "@/components/landing/FloatingCloud";
// import BlueprintBackground from "@/components/animations/BlueprintBackground";
// import TechParticles from "@/components/animations/TechParticles";
function EventCardSkeleton() {
  return (
    <div className="h-[450px] animate-pulse rounded-[32px] border border-white/10 bg-white/5 p-3">
      <div className="mb-6 aspect-[16/10] w-full rounded-[24px] bg-white/10" />
      <div className="space-y-4 px-5">
        <div className="h-8 w-3/4 rounded-lg bg-white/10" />
        <div className="h-4 w-1/2 rounded-lg bg-white/10" />
        <div className="h-20 w-full rounded-xl bg-white/10" />
        <div className="h-12 w-full rounded-xl bg-white/10" />
      </div>
    </div>
  );
}

export default function EventsPage() {
  const { events, loading, error } = useEvents();

  return (
    <main className="relative w-full overflow-hidden bg-[#07111F]">
      {/* Engineering Lab Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-[#050B16]">
        {/* Blueprint Layer */}
        {/* <div
          className="absolute inset-0 opacity-40"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 85%, transparent 100%)",
          }}
        >
          <BlueprintBackground />
        </div> */}

        {/* Engineering Grid Overlay */}
        <div className="bg-[linear-gradient(#38bdf8_1px,transparent_1px), linear-gradient(90deg,#38bdf8_1px,transparent_1px)] absolute inset-0 bg-[size:70px_70px] opacity-[0.08]" />

        {/* Central Reactor Glow */}
        <div className="absolute left-1/2 top-32 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[250px]" />

        {/* Saffron Accent */}
        <div className="absolute -left-40 top-[20%] h-[450px] w-[450px] rounded-full bg-orange-500/10 blur-[180px]" />

        {/* Green Accent */}
        <div className="absolute -right-40 bottom-[15%] h-[500px] w-[500px] rounded-full bg-green-500/10 blur-[200px]" />

        {/* Floating Data Nodes */}
        <div className="absolute left-[15%] top-[35%] h-3 w-3 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_25px_#22d3ee]" />

        <div className="absolute right-[18%] top-[25%] h-2 w-2 animate-pulse rounded-full bg-orange-400 shadow-[0_0_20px_#fb923c]" />
      </div>

      {/*------------ Hero Section---------------- */}

      <section className="relative z-10 flex min-h-[65vh] flex-col items-center justify-center px-4 pb-24 pt-40 text-center text-white">
        <div className="absolute left-1/2 top-1/2 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[220px]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm tracking-[0.3em] text-cyan-300">
            ⚙ ENGINEERING COMMUNITY
          </div>
          <h1 className="mb-8 font-fraunces text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl">
            Our{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-white to-cyan-300 bg-clip-text text-transparent">
              Events
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-300">
            A celebration of innovation, technical excellence, and social
            responsibility within the engineering community.
          </p>
          <div className="mx-auto mt-10 h-[2px] w-32 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        </motion.div>

        {/* <FloatingCloud
          top="12%"
          left="6%"
          speed={0.35}
          cloudNum={1}
          opacity="opacity-15"
        />

        <FloatingCloud
          top="22%"
          left="84%"
          speed={0.5}
          cloudNum={2}
          opacity="opacity-15"
        />

        <FloatingCloud
          top="72%"
          left="8%"
          speed={0.4}
          cloudNum={3}
          opacity="opacity-10"
        />

        <FloatingCloud
          top="80%"
          left="86%"
          speed={0.45}
          cloudNum={4}
          opacity="opacity-10"
        /> */}
      </section>

      {/* Events Grid */}
      <section className="relative z-20 -mt-10 px-4 py-24 sm:px-6 md:px-8">
        <div className="container mx-auto max-w-7xl rounded-[40px] border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm md:p-10">
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-14 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
                  EXPLORE
                </p>

                <h2 className="font-fraunces text-4xl font-bold text-white md:text-5xl">
                  Upcoming Experiences
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-slate-400">
                  Participate in hackathons, workshops, technical competitions,
                  and community initiatives designed to inspire innovation.
                </p>
              </div>
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <EventCardSkeleton key={i} />
                ))}
              </div>
            </motion.div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-[32px] border border-red-400/20 bg-red-400/5 p-12 text-center text-red-200 backdrop-blur-md"
            >
              <TriangleAlert className="mb-6 h-16 w-16 text-red-400" />
              <h2 className="font-fraunces text-2xl font-semibold">
                Oops! Something went wrong.
              </h2>
              <p className="mt-2 max-w-sm text-red-200/60">
                We couldn't load the events. Please try again later.
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Hardcoded Hackathon 2025 Event */}
              <Link href="/events/hackathon">
                <EventCard
                  title="HACKATHON 2025"
                  date={new Date("2025-11-01")}
                  location="YCCE, Nagpur"
                  description="Unleash your creativity and technical prowess in our flagship 24-hour hackathon! Build innovative solutions, collaborate with talented developers."
                  imageUrl="https://ebqqc80v6n.ufs.sh/f/JM14HErelurpfeU5o0XrTM2A4iGtHSU9JzXjlhanE7L0yQkV"
                />
              </Link>

              {/* Dynamic events from database */}
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{
                    opacity: 0,
                    y: 120,
                    rotateX: 15,
                    scale: 0.9,
                    filter: "blur(8px)",
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  style={{
                    perspective: 1000,
                  }}
                >
                  <Link href={`/events/${event.id}`}>
                    <EventCard
                      title={event.name}
                      date={new Date(event.startDate || Date.now())}
                      location={event.location || "TBA"}
                      description={
                        event.description || "No description available."
                      }
                      imageUrl={event.bannerImage?.trim() || "/notfound.svg"}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && events.length === 0 && (
            <div className="mt-12 py-20 text-center">
              <h3 className="font-fraunces text-2xl text-white/40">
                No more events found
              </h3>
            </div>
          )}
        </div>

        {/* Clouds only in Hero Section */}
      </section>
    </main>
  );
}
