/** Riverton art, loaded only when the player opens town 4. */
import type { TownKit } from "../town-art";
import { RivertonMap } from "../../town/RivertonMap";
import { RiversideCafe } from "../../town/RiversideCafe";
import { RivertonSteamboatLanding } from "../../town/RivertonSteamboatLanding";
import { RivertonFishMarket } from "../../town/RivertonFishMarket";
import { RivertonInn } from "../../town/RivertonInn";
import { RivertonDepot } from "../../town/RivertonDepot";
import { RivertonWelcomeSign } from "../../town/RivertonWelcomeSign";
import { CaptainEarlDobbsPortrait } from "../../town/CaptainEarlDobbsPortrait";

const kit: TownKit = {
  Map: RivertonMap,
  buildings: [RiversideCafe, RivertonSteamboatLanding, RivertonFishMarket, RivertonInn, RivertonDepot],
  WelcomeSign: RivertonWelcomeSign,
  Customer: CaptainEarlDobbsPortrait,
};

export default kit;
