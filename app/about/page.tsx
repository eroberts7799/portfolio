import type { Metadata } from "next";
import Avatar from "../components/Avatar";
import SocialLinks from "../components/SocialLinks";
import { site } from "../site";

export const metadata: Metadata = {
  title: "About",
};

const work = [
  {
    name: "CET Sandbox",
    role: "U.S. defense-industrial base partnerships",
    when: "Current",
    href: "https://cetsandbox.com",
  },
  {
    name: "Wisetack",
    role: "Embedded-financing partnerships",
    when: "Previously",
    href: "https://www.wisetack.com",
  },
];

export default function About() {
  return (
    <>
      <div className="flex flex-col gap-4 px-4">
        <h1 className="sr-only">About</h1>
        <Avatar />
        <p className="text-pretty text-2xl font-medium text-secondary">
          I’ve launched 20+ API partnerships, owning everything from contract signing to
          integration to scaling usage. My partnerships made my company $1.5M in 2025.
        </p>
        <p className="text-pretty text-2xl font-medium text-secondary">
          In my free time I build agents and products that save me time or make my
          friends laugh. My favorite is an AI DJ that runs on my Garmin and switches to a
          song that pumps me up right when a hard interval starts.
        </p>
        <p className="text-pretty text-2xl font-medium text-secondary">
          I want to run a software company that helps people get fitter, healthier, and
          connect with others in person.
        </p>
      </div>

      <SocialLinks />

      <div className="flex flex-col gap-4 px-4">
        <h2 className="select-none leading-[1.6] text-quaternary dark:text-tertiary">Work</h2>
        <ul className="flex flex-col gap-8 sm:gap-1.5">
          {work.map((w) => (
            <li key={w.name} className="flex">
              <a
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/list-item inline-flex flex-1 flex-col items-start gap-0.5 text-xl sm:flex-row sm:items-center sm:gap-3"
              >
                <div className="flex items-center gap-2 sm:contents">
                  <span className="line-clamp-1 font-medium leading-[1.6] text-primary underline-offset-1 group-hover/list-item:underline">
                    {w.name}
                  </span>
                  <span className="leading-[1.6] text-quaternary">{w.role}</span>
                </div>
                <span className="font-mono text-[19px] text-quaternary opacity-80 sm:ml-auto">
                  {w.when}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4 px-4">
        <h2 className="select-none leading-[1.6] text-quaternary dark:text-tertiary">Contact</h2>
        <ul className="flex flex-col gap-4 sm:gap-1.5">
          <li className="flex">
            <a
              href={`mailto:${site.email}`}
              className="group/list-item inline-flex flex-1 items-center gap-2 text-xl"
            >
              <span className="font-medium leading-[1.6] text-primary underline-offset-1 group-hover/list-item:underline">
                {site.email}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
