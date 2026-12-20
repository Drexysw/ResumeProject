import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type Props = {
  id: string;
  stage: string;
  title: ReactNode;
  aside?: ReactNode;
};

/** Section header: a mono pipeline-stage label over an oversized title. */
export function SectionHeading({ id, stage, title, aside }: Props) {
  return (
    <div className="mb-14 grid gap-6 sm:mb-20 grid-cols-1 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="label text-accent">{stage.split(" / ")[0]}</span>
          <span className="h-px w-10 bg-line" aria-hidden />
          <span className="label">{stage.split(" / ")[1]}</span>
        </div>
        <h2 id={`${id}-title`} className="display text-[clamp(2.8rem,8vw,7rem)]">
          {title}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={0.1} className="text-muted lg:col-span-4 lg:pb-3">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
