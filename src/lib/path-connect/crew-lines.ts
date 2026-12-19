/**
 * Everything the crew and the town customers say. Lines are picked deterministically from the
 * level or building number, stepping through each pool in a fixed shuffled order, so the same
 * line never shows twice in a row and a pool is used up before any line comes back.
 *
 * `{job}`, `{building}`, `{prev}` and `{town}` are filled in by `fill`. Keep every line short
 * enough to sit in a phone speech bubble on two lines (see `MAX_LINE` in the tests).
 */
import type { Trade } from "../../components/path-connect/town/maple-falls.ts";

export const CREW_ORDER: readonly Trade[] = ["lighting", "plumbing", "pa", "fire"];

export const CREW_NAME: Record<Trade, string> = {
  lighting: "Betty",
  plumbing: "Gus",
  pa: "Wally",
  fire: "Chief Hank",
};

/** After a job is done: the crew member who did it, in their own voice. */
export const JOB_CHEERS: Record<Trade, readonly string[]> = {
  lighting: [
    "Look at that glow, hon!",
    "Bright as a jukebox at midnight!",
    "Now that's what I call a warm welcome.",
    "Every bulb's burning bright, hon.",
    "Lit up like a Saturday drive-in!",
    "Flip the switch, hon. Ta-da!",
    "Brighter than a chrome bumper in July.",
    "There's that golden glow we missed.",
    "Sparks flew, and all the right ones!",
    "Wired neat as a pin, hon.",
    "Folks'll see this glow from the highway.",
    "That's the coziest light on the block.",
    "Shine on, sugar. Shine on.",
    "Who needs neon? Okay, I do. Next job!",
    "Lights on, spirits up, hon!",
    "Glowing like a fresh-polished Bel Air.",
    "Mm-hm. That's a Sparky special.",
    "Bright, warm and right on budget!",
    "Somebody fetch the sunglasses, hon!",
    "{job}: on and glowing!",
    "{job}, lit and humming, hon.",
    "Easy as pie. {job} is glowing.",
    "Every wire snug, every bulb happy.",
    "The moths are gonna love us, hon.",
    "Lighting this town one bulb at a time!",
    "Now that's a sight for sore eyes.",
    "Bright idea, hon? This was it.",
    "The glow's back, and so's the smile.",
    "A little copper, a lotta sparkle!",
    "Warmest light I've wired all week.",
    "Bright enough to read the menu by!",
    "The night looks a whole lot friendlier.",
  ],
  plumbing: [
    "Water's running sweet as can be.",
    "Pipes are tight and the water's sweet.",
    "Not a single drip. Music to my ears.",
    "Hot, cold and no leaks. Swell!",
    "Smooth as a milkshake through a straw.",
    "That's one happy little faucet.",
    "Snug joints make for a happy house.",
    "Water's flowing, and so's my whistle.",
    "Easy does it. Good as gold.",
    "Clear as a mountain spring, pal.",
    "{job}: flowing fine!",
    "{job} is fixed. Bring on the bubbles!",
    "Wrench never lets you down. {job}, done!",
    "Turn the tap, pal. Go on, try it!",
    "Somebody's gonna love that shower.",
    "Sealed up tighter than a pickle jar.",
    "Pressure's perfect. Mm, just right.",
    "No more bucket under that sink!",
    "Copper pipe, steady hands, happy folks.",
    "Hear that gurgle? That's a thank-you.",
    "Smooth sailing in the pipes today.",
    "Wash up, everybody! It works!",
    "Water's warm. My heart's warmer.",
    "One more tune for my whistling list.",
    "Fixed it right, so it stays fixed.",
    "Drip, drip... nope! Not on my watch.",
    "Now that's a sink worth singing about.",
    "Plumbing's like friendship. Keep it tight.",
    "Splish-splash, pal. All set!",
    "Fresh water for a fresh start.",
    "Clean lines, clean water, clean job.",
  ],
  pa: [
    "Testing, testing... loud and clear!",
    "Loud and clear, folks. Loud and clear.",
    "Ladies and gents, we are on the air!",
    "Crisp as a brand-new 45 record.",
    "Smooth sound from a cool crew.",
    "Hear that? That's the sound of success.",
    "Dial it up, daddy-o!",
    "{job}: coming through crystal clear!",
    "{job} is live. Take a bow, crew.",
    "Mic check: one, two... perfect.",
    "Sweeter than a doo-wop harmony.",
    "Every word rings true now.",
    "Ring-a-ding-ding! Back in business.",
    "Static's gone. Smooth jazz only.",
    "That speaker sings like Sinatra.",
    "Now this town can hear itself smile.",
    "Clear signal, warm hearts.",
    "Tune in, turn up, roll on.",
    "That's a hit, baby. Top of the charts.",
    "Hey, the whole block can hear us now!",
    "Smooth as velvet on a Friday night.",
    "Keep it cool. Keep it clear.",
    "Buzz, hum, gone. Pure tone, folks.",
    "And the crowd goes wild! Well, it will.",
    "Wired for sound and feeling groovy.",
    "Hear ye, hear ye: Wally fixed it.",
    "That's music to all of Main Street.",
    "Loud enough to reach the next county.",
    "Pitch-perfect, if I do say so myself.",
    "Catch that ring? Pure chrome.",
    "This one's going on my highlight reel.",
  ],
  fire: [
    "Alarm's live. Safe and sound.",
    "Tested twice, trusted always.",
    "Safety first, then we celebrate.",
    "That bell could wake a whole county.",
    "Calm, steady and up to code.",
    "{job}: tested and ready.",
    "Nobody sleeps through that alarm. Good.",
    "A safe house is a happy house.",
    "Checked, double-checked, signed off.",
    "I'd stake my helmet on it.",
    "Peace of mind, installed.",
    "Rules are rules. And these rules rock.",
    "That's the sound of a safe night's sleep.",
    "Up to code and then some.",
    "Ring once for safety, twice for luck.",
    "Easy now. That's how it's done.",
    "Smoke? Not on my watch.",
    "Steady work makes for safe streets.",
  ],
};

/** Job 1 of a building: Betty switches on the first light of a fresh building. */
export const FIRST_JOB_CHEERS: readonly string[] = [
  "{building}'s first light is on, hon!",
  "New job, new glow. Hello, {building}!",
  "First bulb's burning at {building}!",
  "{building} just woke up, hon. Look!",
  "Lights first, then the rest. We're rolling!",
  "Hon, {building} is lit. Gus, you're up soon!",
  "Rise and shine, {building}!",
  "Spark one at {building}. Seven to go!",
  "{building}, meet your new best friend: light.",
  "First switch flipped at {building}, hon!",
  "Here we go, {building}. Let there be light!",
  "One down at {building}, and it's glowing!",
];

/** Job 7 of a building: Chief Hank, with one job left before the building is restored. */
export const ALMOST_DONE_CHEERS: readonly string[] = [
  "One more job and {building} is done.",
  "Alarm's live. One job to go, crew!",
  "Safe and sound. Now for the last one.",
  "Almost there. Let's finish strong.",
  "Seven down. Stay sharp for the last one.",
  "Nearly home, folks. Steady hands.",
  "{building} is almost ready for a party.",
  "Last job's next. I can smell the pie.",
  "One more safety check, then we celebrate.",
  "Hold your hats. The finale's next.",
  "{job} checks out. One to go!",
  "Ready for the big one? I sure am.",
  "Final job next. No shortcuts, crew.",
  "That's seven. The eighth is the sweetest.",
];

/** The building-restored cheer. The lead rotates through the crew building by building. */
export const BUILDING_CHEERS: Record<Trade, readonly string[]> = {
  lighting: [
    "{building} is glowing top to bottom, hon!",
    "Brightest place on Route 66, hon!",
    "Hon, I could cry. Look at it shine!",
    "Every window's warm. We did it!",
    "{building} is lit up like Christmas!",
    "Turn off the stars. We don't need 'em!",
    "Now that's a picture postcard, hon.",
    "All eight done! Somebody hug me!",
    "That glow? That's pure crew love.",
    "{building}, you look like a million bucks!",
    "Sparks, pipes, sound and safety. Perfect!",
    "Oh hon, this one's my favorite yet.",
  ],
  plumbing: [
    "{building} is good as new, pal!",
    "Whistle-worthy work, crew. Bravo!",
    "Tight pipes, big hearts. We did it!",
    "Now that's a place with a heartbeat.",
    "Put the coffee on. We earned it!",
    "{building} runs smooth as a river.",
    "Eight for eight! I'm whistling all day.",
    "Not a drip, not a flicker. Perfect.",
    "Folks are gonna love {building}.",
    "That's teamwork, plain and simple.",
    "Best day on the job. Again!",
    "Another one fixed with love, pal.",
  ],
  pa: [
    "Ladies and gents, {building} is back!",
    "And that's a wrap! Take a bow, crew!",
    "{building}: straight to the top of the charts!",
    "Standing ovation for the whole crew!",
    "Encore! Encore! What a restoration!",
    "Smooth, sweet and sold out. Bravo!",
    "Cue the band. {building} is restored!",
    "That's the hit of the season, baby.",
    "Turn it up! We're celebrating!",
    "Broadcast it coast to coast. We did it!",
    "Cool crew, hot work. {building} shines!",
    "This one goes in the hall of fame.",
  ],
  fire: [
    "{building} is safe, sound and shining.",
    "All eight jobs, all up to code. Hooray!",
    "Proudest day on the job. Again.",
    "Safe and sound, every last corner.",
    "Now we celebrate. Safely, of course.",
    "Helmets off, crew. {building} is done!",
    "{building} could pass any inspection.",
    "Ring the bell, crew. We did it!",
    "That's a place I'd trust my family to.",
    "Steady work, crew. This one's a beauty.",
    "Signed, sealed and safety-checked!",
    "Folks can sleep easy at {building} tonight.",
  ],
};

/** A building card's work order for the job in progress. */
export const WORK_ASKS: Record<Trade, readonly string[]> = {
  lighting: [
    "{job} next, hon. Let's get that glowing!",
    "Hon, {job} needs a little sparkle.",
    "Grab the bulbs, hon. {job} is up.",
    "{job} is dark as a cellar. Let's fix it!",
    "Next up: {job}. Lights, camera, action!",
    "Let's wire up {job}, hon.",
    "{job} is waiting on a little glow.",
    "Sparky's on {job}. Watch it shine!",
    "Hand me that wire, hon. {job}'s next.",
    "{job} next. Every home needs its glow.",
  ],
  plumbing: [
    "{job} is on my list, pal. Let's go!",
    "{job} needs a wrench and a whistle.",
    "Next stop: {job}. Bring a towel!",
    "{job} is dry as a bone. Let's fix that.",
    "Let's get {job} flowing, pal.",
    "{job} has a leak with my name on it.",
    "Roll up your sleeves. {job} is next.",
    "Easy job, pal. {job}, here we come.",
    "{job} has been thirsty too long.",
    "Hand me the copper, pal. {job}'s up.",
  ],
  pa: [
    "{job} up next. Sound check!",
    "{job} is quiet as a library. Not for long!",
    "Mic's hot. Let's tune up {job}.",
    "{job} needs a little rhythm, daddy-o.",
    "Next on the bill: {job}!",
    "Let's give {job} its voice back.",
    "{job} is all static. Let's smooth it out.",
    "Cue the crew. {job} is up.",
    "Turn the dial to {job}, folks.",
    "{job} needs some swing. Let's go!",
  ],
  fire: [
    "{job} next. Safety first, always.",
    "{job} next. Let's do it by the book.",
    "Steady now. {job} is on the docket.",
    "{job} needs a sharp eye. Ready?",
    "{job} is next. No shortcuts, crew.",
    "Let's make {job} rock-solid.",
    "{job}: test it, trust it, done.",
    "Helmet on. {job} is next.",
    "{job} keeps folks safe. Let's go.",
  ],
};

/** Work order for job 1 of a building, Betty arriving at a new front door. */
export const FIRST_ASKS: readonly string[] = [
  "Fresh start! {job} first, hon.",
  "Hello, {building}! {job} first, hon.",
  "{job} first, hon. Let's wake this place up.",
  "New building, new glow. {job} first!",
  "Let's start {building} with {job}, hon.",
  "{job} first. Then this place sings.",
];

/** Work order for job 8 of a building, Chief Hank with the last job. */
export const FINAL_ASKS: readonly string[] = [
  "Last job: {job}. Let's make it count!",
  "{job}, then {building} is restored!",
  "One to go. {job}, and we celebrate.",
  "{job} is the final check. Steady, crew.",
  "Finish line ahead: {job}.",
  "{job} last. Then the party starts.",
];

/** A building card for a building the crew hasn't reached yet. */
export const LOCKED_LINES: Record<Trade, readonly string[]> = {
  lighting: ["We'll get here right after {prev}, hon.", "{prev} first, hon. This one's next in line."],
  plumbing: ["{prev} first, pal. Then this one.", "Soon as {prev} shines, we roll in here."],
  pa: ["Coming soon, right after {prev}!", "Stay tuned. {prev} is on the bill first."],
  fire: ["One building at a time. {prev} comes first.", "Finish {prev} and this door opens."],
};

/** What each town's customer says at its ceremony, town 1 first. */
export const CUSTOMER_THANKS: readonly (readonly string[])[] = [
  ["Bless you, crew! Maple Falls glows like the old days.", "My porch light was just the start. Thank you, dears!"],
  ["The mill town's humming again. Much obliged, crew!", "Cedar Hollow hasn't looked this good in years."],
  ["The lake's sparkling, and so am I. Thank you!", "Bluebird Lake is ready for summer again!"],
  ["Full steam ahead, Riverton's back! Thank you, crew.", "The whole river can see our lights again."],
  ["The desert's never looked so bright. Gracias, crew!", "Sagebrush Flats is open for business!"],
  ["On behalf of Harmony: thank you, one and all!", "A key to the city for every one of you!"],
  ["The boardwalk's lit and the music's back. Grazie!", "Starlight Beach is shining like the old days."],
  ["Darlings, Pacific City has never looked lovelier.", "The whole coast is glowing. Bravo, crew!"],
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** A step that visits every index of a pool of `n` before repeating, and never a neighbor. */
function stride(n: number): number {
  for (let s = Math.max(2, Math.floor(n * 0.38)); s < n; s++) if (gcd(s, n) === 1) return s;
  return 1;
}

/** The `seq`th line of `pool` in its shuffled order; `salt` starts each pool somewhere else. */
export function pick(pool: readonly string[], seq: number, salt = 0): string {
  const n = pool.length;
  if (n === 0) return "";
  const i = (((Math.floor(seq) * stride(n) + salt) % n) + n) % n;
  return pool[i]!;
}

export function fill(line: string, values: { job?: string; building?: string; prev?: string; town?: string }): string {
  return line
    .replaceAll("{job}", values.job ?? "")
    .replaceAll("{building}", values.building ?? "")
    .replaceAll("{prev}", values.prev ?? "")
    .replaceAll("{town}", values.town ?? "");
}

/** The crew member who leads the cheer for building `number` (1–40). */
export function buildingLead(number: number): Trade {
  return CREW_ORDER[(Math.max(1, Math.floor(number)) - 1) % CREW_ORDER.length]!;
}
