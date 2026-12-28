import { homeMoving } from "@/lib/home-moving-data";
import { MovingBoards } from "./MovingBoards";

/**
 * The home page's one section of moving prices (owner, 2026-12-28: "have all of that inside the see what's moving before you buy … and get rid
 * of the need to have multiple of the same thing"). It took the place of the boxes shelf, the Premium block and "Today's top deals". One cached
 * page for everyone, so it carries every market's boards and the browser picks the visitor's.
 */
export function HomeMoving() {
  return (
    <div className="mt-10 sm:mt-16">
      <MovingBoards byMarket={homeMoving()} />
    </div>
  );
}
