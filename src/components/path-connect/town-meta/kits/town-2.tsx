/** Cedar Hollow art, loaded only when the player opens town 2. */
import type { TownKit } from "../town-art";
import { CedarHollowMap, CedarHollowWelcomeSign, WaltPruittPortrait } from "../../town/cedar-hollow-map";
import { CornerDrugstore } from "../../town/corner-drugstore";
import { AlsBarberShop } from "../../town/als-barber-shop";
import { MillbrookPostOffice } from "../../town/millbrook-post-office";
import { StarlightDiner } from "../../town/starlight-diner";
import { CedarHollowSchool } from "../../town/cedar-hollow-school";

const kit: TownKit = {
  Map: CedarHollowMap,
  buildings: [CornerDrugstore, AlsBarberShop, MillbrookPostOffice, StarlightDiner, CedarHollowSchool],
  WelcomeSign: CedarHollowWelcomeSign,
  Customer: WaltPruittPortrait,
};

export default kit;
