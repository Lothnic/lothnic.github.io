import { Fragment } from "react";
import type { SkyColours } from "@/data/projects";

/** The light above the page, taken from the top of each picture. Made in scripts/compile-projects.mjs. */
export function Sky({ skies, at = 0 }: { skies: SkyColours[]; at?: number }) {
  return (
    <div className="sky" aria-hidden="true">
      {skies.map(({ night, day }, index) => {
        const on = index === at ? "" : undefined;
        return (
          <Fragment key={index}>
            <span className="for-dark" data-on={on} style={{ backgroundImage: `url(${night})` }} />
            <span className="for-light" data-on={on} style={{ backgroundImage: `url(${day})` }} />
          </Fragment>
        );
      })}
    </div>
  );
}
