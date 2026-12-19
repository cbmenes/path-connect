/** Maple Falls art, loaded only when the player opens town 1. */
import type { TownKit } from "../town-art";
import { MapleFallsMap, MapleFallsWelcomeSign, EleanorHendersonPortrait } from "../../town/maple-falls-map";
import { HendersonCottage } from "../../town/henderson-cottage";
import { MillerHouse } from "../../town/miller-house";
import { CornerGrocery } from "../../town/corner-grocery";
import { OakStreetHouse } from "../../town/oak-street-house";
import { MainStreetBakery } from "../../town/main-street-bakery";

const kit: TownKit = {
  Map: MapleFallsMap,
  buildings: [HendersonCottage, MillerHouse, CornerGrocery, OakStreetHouse, MainStreetBakery],
  WelcomeSign: MapleFallsWelcomeSign,
  Customer: EleanorHendersonPortrait,
};

export default kit;
