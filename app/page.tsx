import Link from "next/link";
import ThemeToggle from "../components/theme-toggle";
import { demoAnnouncements, demoEvents } from "../lib/demo-data";

import { Megaphone, CalendarDays, GraduationCap, Users } from "lucide-react";

const features = [
  {
    icon: Megaphone,
    title: "Announcements",
    description: "Stay informed about important campus notices and updates.",
  },
  {
    icon: CalendarDays,
    title: "Campus Events",
    description: "Discover activities, programs, and university events.",
  },
  {
    icon: GraduationCap,
    title: "Student Portal",
    description: "Access your student dashboard and campus information.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Stay connected with the university community.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
              S
            </div>

            <div>
              <h1 className="text-sm font-bold tracking-wide">
                COMMUNITY PORTAL
              </h1>
              <p className="text-xs text-secondary">SorSU - Bulan Campus</p>
            </div>
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-secondary">
            <Link href="#home" className="hover:text-primary">
              Home
            </Link>
            <Link href="#about" className="hover:text-primary">
              About
            </Link>
            <Link href="#announcements" className="hover:text-primary">
              Announcements
            </Link>
            <Link href="#events" className="hover:text-primary">
              Events
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <Link
              href="/login"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex rounded-full border border-primary/20 bg-primary-soft px-4 py-2 text-xs font-bold tracking-wide text-primary">
              SORSOGON STATE UNIVERSITY • BULAN CAMPUS
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              One Campus.
              <span className="block text-primary">One Community.</span>
              One Connected Space.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-secondary sm:text-lg">
              Your centralized digital campus space for announcements, student
              activities, university updates, and community information.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="rounded-xl bg-primary px-7 py-3.5 font-semibold text-white shadow-md hover:bg-primary-hover"
              >
                Access Portal →
              </Link>

              <Link
                href="#about"
                className="rounded-xl border border-border bg-surface px-7 py-3.5 font-semibold hover:border-primary hover:text-primary"
              >
                Explore More
              </Link>
            </div>

            <div className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-7">
              <div>
                <p className="text-2xl font-bold text-primary">01</p>
                <p className="mt-1 text-xs text-secondary">Campus</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-primary">24/7</p>
                <p className="mt-1 text-xs text-secondary">Accessibility</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-primary">All-in-1</p>
                <p className="mt-1 text-xs text-secondary">Platform</p>
              </div>
            </div>
          </div>

          {/* CAMPUS PREVIEW */}
          <div className="relative">
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-lg sm:p-9">
              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    Campus Overview
                  </p>
                  <h3 className="mt-2 text-xl font-bold">Welcome to SorSU</h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-xl font-bold text-primary">
                  S
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="rounded-2xl bg-background p-5"
                    >
                      <Icon className="h-7 w-7 text-primary" />

                      <h4 className="mt-4 font-bold">{feature.title}</h4>

                      <p className="mt-2 text-xs leading-6 text-secondary">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl bg-primary p-5 text-white">
                <p className="text-xs font-medium text-white/75">
                  YOUR CAMPUS. YOUR COMMUNITY.
                </p>

                <p className="mt-1 text-lg font-bold">
                  Everything in one place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            About the Platform
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Bringing the Campus Community Closer
          </h2>

          <p className="mt-6 text-base leading-8 text-secondary">
            The Community Portal is designed to provide a centralized digital
            space where students and authorized university personnel can access
            relevant campus information, announcements, and community
            activities.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              What You Can Find
            </p>

            <h2 className="mt-4 text-3xl font-bold">Explore the Portal</h2>

            <p className="mt-3 text-secondary">
              Everything your campus community needs in one place.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-border bg-surface p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <feature.icon size={26} strokeWidth={1.7} />
                </div>

                <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-secondary">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section
        id="announcements"
        className="border-y border-border bg-surface py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Stay Informed
              </p>

              <h2 className="mt-3 text-3xl font-bold">Campus Announcements</h2>

              <p className="mt-3 text-secondary">
                The latest campus information and updates.
              </p>
            </div>

            <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              DEMO CONTENT
            </span>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {demoAnnouncements
              .filter((item) => item.status === "Published")
              .map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-background p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                      {item.category}
                    </span>

                    <span className="text-xs text-muted">{item.date}</span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-secondary">
                    {item.description}
                  </p>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Campus Activities
          </p>

          <h2 className="mt-3 text-3xl font-bold">Upcoming Events</h2>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {demoEvents.map((event) => (
              <article
                key={event.id}
                className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
              >
                <p className="text-xs font-semibold text-primary">
                  {event.category}
                </p>

                <h3 className="mt-4 text-lg font-bold">{event.title}</h3>

                <p className="mt-4 text-sm text-secondary">🗓️ {event.date}</p>

                <p className="mt-2 text-sm text-secondary">
                  📌 {event.location}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs text-muted">
            Event schedules shown are illustrative demonstration data.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-primary px-7 py-14 text-center text-white sm:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
            Be Part of the Community
          </p>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Your Campus Connection Starts Here.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">
            Access the Community Portal and stay connected with campus
            information and activities.
          </p>

          <Link
            href="/login"
            className="mt-8 inline-block rounded-xl bg-black px-8 py-3.5 font-bold text-primary hover:bg-gray-100"
          >
            Enter the Portal →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-surface py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6">
          <div>
            <p className="font-bold">COMMUNITY PORTAL</p>
            <p className="mt-1 text-xs text-secondary">
              Sorsogon State University - Bulan Campus
            </p>
          </div>

          <p className="text-xs text-secondary">
            © 2026 Community Portal. Demonstration project. By Ali.
          </p>
        </div>
      </footer>
    </main>
  );
}
