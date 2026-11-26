import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { IconSpark, IconCheck, IconExternal, IconArrow } from "../Icons";

const services = [
  "Short-form editing for Reels, TikTok and YouTube Shorts",
  "Long-form YouTube video editing",
  "Captions / subtitles and on-screen text",
  "AI-assisted editing, dubbing support and repurposing one video into multiple clips",
  "Platform-ready exports in the right size and format for each platform",
];

const tools = ["Premiere Pro", "CapCut"];

const samplesUrl =
  "https://drive.google.com/drive/folders/1N4IiHP7BFhQUbXZSrOBDQOcMTXZzD0jX";

export default function VideoEditing() {
  return (
    <section
      id="video-editing"
      className="relative overflow-hidden border-t border-white/5 py-14"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Video Editing"
          kickerIcon={<IconSpark />}
          title="Video Editing & AI Video Editing"
          highlight="Video Editing"
          text="I help creators and businesses turn raw footage into clean, ready-to-post videos."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Services
              </h3>
              <ul className="mt-4 space-y-3">
                {services.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-zinc-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Tools
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Showreel available on request.
                </p>
                <a
                  href={samplesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 hover:text-emerald-200"
                >
                  Video samples
                  <IconExternal className="h-4 w-4" />
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Want a video edited?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Use the contact section below and send me your raw footage
                  and one reference video you like.
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-300"
                >
                  Get in touch
                  <IconArrow className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
