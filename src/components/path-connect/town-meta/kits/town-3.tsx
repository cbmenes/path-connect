/** Bluebird Lake art, loaded only when the player opens town 3. */
import type { TownKit } from "../town-art";
import { BluebirdLakeMap } from "../../town/BluebirdLakeMap";
import { LakesideDancePavilion } from "../../town/LakesideDancePavilion";
import { BluebirdLakeBandstand } from "../../town/BluebirdLakeBandstand";
import { LakesideSwimmingPool } from "../../town/LakesideSwimmingPool";
import { BluebirdLakeLibrary } from "../../town/BluebirdLakeLibrary";
import { LakesideBoathouse } from "../../town/LakesideBoathouse";
import { BluebirdLakeWelcomeSign } from "../../town/BluebirdLakeWelcomeSign";
import { DottyCarmichaelPortrait } from "../../town/DottyCarmichaelPortrait";

const kit: TownKit = {
  Map: BluebirdLakeMap,
  buildings: [LakesideDancePavilion, BluebirdLakeBandstand, LakesideSwimmingPool, BluebirdLakeLibrary, LakesideBoathouse],
  WelcomeSign: BluebirdLakeWelcomeSign,
  Customer: DottyCarmichaelPortrait,
};

export default kit;
