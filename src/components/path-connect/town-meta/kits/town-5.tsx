/** Sagebrush Flats art, loaded only when the player opens town 5. */
import type { TownKit } from "../town-art";
import { SagebrushFlatsMap } from "../../town/SagebrushFlatsMap";
import { FreightHouse } from "../../town/FreightHouse";
import { TrailwaysBusStation } from "../../town/TrailwaysBusStation";
import { StarlightMotorCourt } from "../../town/StarlightMotorCourt";
import { StarlightDriveIn } from "../../town/StarlightDriveIn";
import { FireStationNo1 } from "../../town/FireStationNo1";
import { SagebrushFlatsWelcomeSign } from "../../town/SagebrushFlatsWelcomeSign";
import { LuluDelgadoPortrait } from "../../town/LuluDelgadoPortrait";

const kit: TownKit = {
  Map: SagebrushFlatsMap,
  buildings: [FreightHouse, TrailwaysBusStation, StarlightMotorCourt, StarlightDriveIn, FireStationNo1],
  WelcomeSign: SagebrushFlatsWelcomeSign,
  Customer: LuluDelgadoPortrait,
};

export default kit;
