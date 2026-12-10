import type { LandingDoors as LandingDoorsContent } from "@/constants/landing";
import DoorTile from "./door-tile";

export default function LandingDoors({
  content,
  growOnHover = true,
}: {
  content: LandingDoorsContent;
  /** Hovered tile widens at the expense of the other (mockup "hoverExpand"). */
  growOnHover?: boolean;
}) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="m-0 font-serif text-[clamp(30px,3.4vw,40px)] font-semibold">
          {content.heading}
        </h2>
        <p className="m-0 text-base text-muted">{content.subheading}</p>
      </div>
      <div
        data-grow={growOnHover}
        className="group/doors flex flex-wrap gap-6"
      >
        {content.doors.map((door) => (
          <DoorTile key={door.href} door={door} />
        ))}
      </div>
    </section>
  );
}
