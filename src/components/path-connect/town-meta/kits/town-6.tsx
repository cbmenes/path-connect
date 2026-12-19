/** Harmony art, loaded only when the player opens town 6. */
import type { TownKit } from "../town-art";
import { HarmonyMap } from "../../town/HarmonyMap";
import { HarmonyPoliceStation } from "../../town/HarmonyPoliceStation";
import { HarmonyHospital } from "../../town/HarmonyHospital";
import { KhmyRadioStation } from "../../town/KhmyRadioStation";
import { HarmonyTownHall } from "../../town/HarmonyTownHall";
import { CountyFairgrounds } from "../../town/CountyFairgrounds";
import { HarmonyWelcomeSign } from "../../town/HarmonyWelcomeSign";
import { HaroldFinchPortrait } from "../../town/HaroldFinchPortrait";

const kit: TownKit = {
  Map: HarmonyMap,
  buildings: [HarmonyPoliceStation, HarmonyHospital, KhmyRadioStation, HarmonyTownHall, CountyFairgrounds],
  WelcomeSign: HarmonyWelcomeSign,
  Customer: HaroldFinchPortrait,
};

export default kit;
