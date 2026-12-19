/** Pacific City art, loaded only when the player opens town 8. */
import type { TownKit } from "../town-art";
import { PacificCityMap } from "../../town/PacificCityMap";
import { GrandHotel } from "../../town/GrandHotel";
import { BijouPicturePalace } from "../../town/BijouPicturePalace";
import { CountyMuseum } from "../../town/CountyMuseum";
import { CivicAuditorium } from "../../town/CivicAuditorium";
import { PacificCityTownSquare } from "../../town/PacificCityTownSquare";
import { PacificCityWelcomeSign } from "../../town/PacificCityWelcomeSign";
import { VivianStClairePortrait } from "../../town/VivianStClairePortrait";

const kit: TownKit = {
  Map: PacificCityMap,
  buildings: [GrandHotel, BijouPicturePalace, CountyMuseum, CivicAuditorium, PacificCityTownSquare],
  WelcomeSign: PacificCityWelcomeSign,
  Customer: VivianStClairePortrait,
};

export default kit;
