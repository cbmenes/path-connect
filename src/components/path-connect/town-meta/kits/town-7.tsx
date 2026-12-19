/** Starlight Beach art, loaded only when the player opens town 7. */
import type { TownKit } from "../town-art";
import { StarlightBeachMap } from "../../town/StarlightBeachMap";
import { StarlightBeachBallroom } from "../../town/StarlightBeachBallroom";
import { RollerRink } from "../../town/RollerRink";
import { StarlightBeachArcade } from "../../town/StarlightBeachArcade";
import { FerrisWheelCarousel } from "../../town/FerrisWheelCarousel";
import { BoardwalkGrandstand } from "../../town/BoardwalkGrandstand";
import { StarlightBeachWelcomeSign } from "../../town/StarlightBeachWelcomeSign";
import { SalMarchettiPortrait } from "../../town/SalMarchettiPortrait";

const kit: TownKit = {
  Map: StarlightBeachMap,
  buildings: [StarlightBeachBallroom, RollerRink, StarlightBeachArcade, FerrisWheelCarousel, BoardwalkGrandstand],
  WelcomeSign: StarlightBeachWelcomeSign,
  Customer: SalMarchettiPortrait,
};

export default kit;
