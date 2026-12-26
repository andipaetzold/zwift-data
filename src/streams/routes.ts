import type { StreamData } from "./types.js";
import stream0 from "./routes/1-x-3-min-lightning-lap.js";
import stream1 from "./routes/1-x-4-min-lightning-lap.js";
import stream2 from "./routes/2015-uci-worlds-course.js";
import stream3 from "./routes/2018-uci-worlds-course-short-lap.js";
import stream4 from "./routes/2022-bambino-fondo.js";
import stream5 from "./routes/2022-cycling-esports-world-championships-route.js";
import stream6 from "./routes/2022-gran-fondo.js";
import stream7 from "./routes/2022-medio-fondo.js";
import stream8 from "./routes/2023-continental-qualifiers.js";
import stream9 from "./routes/3-x-3-min-lightning-laps.js";
import stream10 from "./routes/4-x-4-min-lightning-laps.js";
import stream11 from "./routes/5k-loop.js";
import stream12 from "./routes/6-x-4-min-lightning-laps.js";
import stream13 from "./routes/accelerate-to-elevate.js";
import stream14 from "./routes/achterbahn.js";
import stream15 from "./routes/astoria-line-8.js";
import stream16 from "./routes/avon-flyer.js";
import stream17 from "./routes/avon-flyer-run.js";
import stream18 from "./routes/bambino-fondo.js";
import stream19 from "./routes/beach-island-loop.js";
import stream20 from "./routes/beach-island-loop-run.js";
import stream21 from "./routes/bell-lap.js";
import stream22 from "./routes/better-lap-than-never.js";
import stream23 from "./routes/big-flat-8.js";
import stream24 from "./routes/big-foot-hills.js";
import stream25 from "./routes/big-loop.js";
import stream26 from "./routes/big-loop-rev.js";
import stream27 from "./routes/bigger-loop.js";
import stream28 from "./routes/bon-voyage.js";
import stream29 from "./routes/braek-fast-crits-and-grits.js";
import stream30 from "./routes/bridges-and-boardwalks.js";
import stream31 from "./routes/caldera-coaster.js";
import stream32 from "./routes/california-dreamin.js";
import stream33 from "./routes/california-roll.js";
import stream34 from "./routes/canopies-and-coastlines.js";
import stream35 from "./routes/casse-pattes.js";
import stream36 from "./routes/castle-crit.js";
import stream37 from "./routes/castle-crit-run.js";
import stream38 from "./routes/castle-to-castle.js";
import stream39 from "./routes/chain-chomper.js";
import stream40 from "./routes/champs-elysees.js";
import stream41 from "./routes/champs-elysees-run.js";
import stream42 from "./routes/chasing-the-sun.js";
import stream43 from "./routes/chili-pepper.js";
import stream44 from "./routes/cirque-du-suffer.js";
import stream45 from "./routes/city-and-the-sgurr.js";
import stream46 from "./routes/classique-rev.js";
import stream47 from "./routes/climb-control.js";
import stream48 from "./routes/climbers-gambit.js";
import stream49 from "./routes/coast-crusher.js";
import stream50 from "./routes/coast-to-coast.js";
import stream51 from "./routes/coastal-crown-loop.js";
import stream52 from "./routes/cobbled-climbs.js";
import stream53 from "./routes/cobbled-climbs-rev.js";
import stream54 from "./routes/cobbled-climbs-run.js";
import stream55 from "./routes/cobbled-crown.js";
import stream56 from "./routes/couch-to-sky-k.js";
import stream57 from "./routes/country-to-coastal.js";
import stream58 from "./routes/countryside-tour.js";
import stream59 from "./routes/crepe-escape.js";
import stream60 from "./routes/crit-cross.js";
import stream61 from "./routes/croissant.js";
import stream62 from "./routes/danger-noodle.js";
import stream63 from "./routes/deca-dash.js";
import stream64 from "./routes/double-espresso.js";
import stream65 from "./routes/double-parked.js";
import stream66 from "./routes/double-span-spin.js";
import stream67 from "./routes/douce-france.js";
import stream68 from "./routes/downtown-dolphin.js";
import stream69 from "./routes/downtown-eruoption.js";
import stream70 from "./routes/downtown-titans.js";
import stream71 from "./routes/duchy-estate.js";
import stream72 from "./routes/dun-dash.js";
import stream73 from "./routes/dust-in-the-wind.js";
import stream74 from "./routes/eastern-eight.js";
import stream75 from "./routes/electric-break.js";
import stream76 from "./routes/electric-loop.js";
import stream77 from "./routes/elevation-evaluation.js";
import stream78 from "./routes/empire-elevation.js";
import stream79 from "./routes/epic-run.js";
import stream80 from "./routes/everything-bagel.js";
import stream81 from "./routes/farmland-loop.js";
import stream82 from "./routes/figure-8.js";
import stream83 from "./routes/figure-8-reverse.js";
import stream84 from "./routes/fine-and-sandy.js";
import stream85 from "./routes/flat-irons.js";
import stream86 from "./routes/flat-out-fast.js";
import stream87 from "./routes/flat-route.js";
import stream88 from "./routes/flat-route-rev.js";
import stream89 from "./routes/flat-route-run.js";
import stream90 from "./routes/flatland-loop.js";
import stream91 from "./routes/four-foalsmen.js";
import stream92 from "./routes/four-horsemen.js";
import stream93 from "./routes/france-classic-fondo.js";
import stream94 from "./routes/fuhgeddaboudit.js";
import stream95 from "./routes/gentil-8.js";
import stream96 from "./routes/glasgow-crit-circuit.js";
import stream97 from "./routes/glasgow-crit-circuit-run.js";
import stream98 from "./routes/glasgow-crit-six.js";
import stream99 from "./routes/glasgow-reverse.js";
import stream100 from "./routes/glyph-heights.js";
import stream101 from "./routes/going-coastal.js";
import stream102 from "./routes/going-coastal-run.js";
import stream103 from "./routes/gotham-grind.js";
import stream104 from "./routes/gotham-grind-rev.js";
import stream105 from "./routes/gran-fondo.js";
import stream106 from "./routes/grand-central-circuit.js";
import stream107 from "./routes/grand-central-circuit-rev.js";
import stream108 from "./routes/greater-london-8.js";
import stream109 from "./routes/greater-london-flat.js";
import stream110 from "./routes/greater-london-loop.js";
import stream111 from "./routes/greater-london-loop-rev.js";
import stream112 from "./routes/greatest-london-flat.js";
import stream113 from "./routes/greatest-london-loop.js";
import stream114 from "./routes/greatest-london-loop-rev.js";
import stream115 from "./routes/green-to-screen.js";
import stream116 from "./routes/handful-of-gravel.js";
import stream117 from "./routes/harrogate-circuit.js";
import stream118 from "./routes/harrogate-circuit-rev.js";
import stream119 from "./routes/heart-of-montmartre.js";
import stream120 from "./routes/hell-of-the-north.js";
import stream121 from "./routes/hilltop-hustle.js";
import stream122 from "./routes/hilltop-hustle-run.js";
import stream123 from "./routes/hilly-route.js";
import stream124 from "./routes/hilly-route-rev.js";
import stream125 from "./routes/hilly-route-rev-run.js";
import stream126 from "./routes/hot-laps.js";
import stream127 from "./routes/hudson-hustle.js";
import stream128 from "./routes/innsbruck-kom-after-party.js";
import stream129 from "./routes/innsbruckring.js";
import stream130 from "./routes/island-hopper.js";
import stream131 from "./routes/island-interlude.js";
import stream132 from "./routes/island-outskirts.js";
import stream133 from "./routes/issendorf-express.js";
import stream134 from "./routes/italian-villas-circuit.js";
import stream135 from "./routes/its-a-bit-sgurry.js";
import stream136 from "./routes/its-really-sgurry.js";
import stream137 from "./routes/itza-climb-finish.js";
import stream138 from "./routes/itza-party.js";
import stream139 from "./routes/jarvis-seaside-sprint.js";
import stream140 from "./routes/jons-route.js";
import stream141 from "./routes/jungle-circuit.js";
import stream142 from "./routes/jungle-circuit-rev.js";
import stream143 from "./routes/jungle-circuit-reverse-run.js";
import stream144 from "./routes/jungle-circuit-run.js";
import stream145 from "./routes/jurassic-coast.js";
import stream146 from "./routes/kappa-quest.js";
import stream147 from "./routes/kappa-quest-reverse.js";
import stream148 from "./routes/kaze-kicker.js";
import stream149 from "./routes/keith-hill-after-party.js";
import stream150 from "./routes/knickerbocker.js";
import stream151 from "./routes/knickerbocker-reverse.js";
import stream152 from "./routes/knights-of-the-roundabout.js";
import stream153 from "./routes/la-boucle.js";
import stream154 from "./routes/la-reine.js";
import stream155 from "./routes/lady-liberty.js";
import stream156 from "./routes/laguardia-after-party.js";
import stream157 from "./routes/laguardia-loop.js";
import stream158 from "./routes/laguardia-loop-reverse.js";
import stream159 from "./routes/laps-camera-traction.js";
import stream160 from "./routes/lava-legs.js";
import stream161 from "./routes/legends-and-lava.js";
import stream162 from "./routes/leith-hill-after-party.js";
import stream163 from "./routes/libby-hill-after-party.js";
import stream164 from "./routes/lightning-lap-run.js";
import stream165 from "./routes/loch-loop.js";
import stream166 from "./routes/loch-loop-run.js";
import stream167 from "./routes/london-8.js";
import stream168 from "./routes/london-8-rev.js";
import stream169 from "./routes/london-calling.js";
import stream170 from "./routes/london-classique.js";
import stream171 from "./routes/london-flat.js";
import stream172 from "./routes/london-loop.js";
import stream173 from "./routes/london-loop-rev.js";
import stream174 from "./routes/london-the-prl-full.js";
import stream175 from "./routes/london-triple-loops.js";
import stream176 from "./routes/london-uprising.js";
import stream177 from "./routes/loop-de-loop.js";
import stream178 from "./routes/loop-de-loop-de-loop.js";
import stream179 from "./routes/loop-de-loop-run.js";
import stream180 from "./routes/loopin-lava.js";
import stream181 from "./routes/loopipelago.js";
import stream182 from "./routes/lutece-express.js";
import stream183 from "./routes/lutece-express-run.js";
import stream184 from "./routes/lutscher.js";
import stream185 from "./routes/lutscher-ccw.js";
import stream186 from "./routes/macaron.js";
import stream187 from "./routes/makuri-40.js";
import stream188 from "./routes/makuri-madness.js";
import stream189 from "./routes/makuri-pretzel.js";
import stream190 from "./routes/may-field.js";
import stream191 from "./routes/mayan-8.js";
import stream192 from "./routes/mayan-bridge-loop.js";
import stream193 from "./routes/mayan-mash.js";
import stream194 from "./routes/mayan-san-remo.js";
import stream195 from "./routes/mech-isle-loop.js";
import stream196 from "./routes/mech-isle-loop-run.js";
import stream197 from "./routes/mech-isle-mayhem.js";
import stream198 from "./routes/medio-fondo.js";
import stream199 from "./routes/mighty-metropolitan.js";
import stream200 from "./routes/miles-of-isles.js";
import stream201 from "./routes/molten-momentum.js";
import stream202 from "./routes/montmartre-mixer.js";
import stream203 from "./routes/mountain-8.js";
import stream204 from "./routes/mountain-mash.js";
import stream205 from "./routes/mountain-mash-run.js";
import stream206 from "./routes/mountain-route.js";
import stream207 from "./routes/muir-and-the-mountain.js";
import stream208 from "./routes/navig8.js";
import stream209 from "./routes/neokyo-all-nighter.js";
import stream210 from "./routes/neokyo-crit-course.js";
import stream211 from "./routes/neon-after-party.js";
import stream212 from "./routes/neon-flats.js";
import stream213 from "./routes/neon-shore-loop.js";
import stream214 from "./routes/new-york-kom-after-party.js";
import stream215 from "./routes/no-sleep-till-brooklyn.js";
import stream216 from "./routes/ocean-blvd.js";
import stream217 from "./routes/ocean-lava-cliffside-loop.js";
import stream218 from "./routes/oh-hill-no.js";
import stream219 from "./routes/oh-hill-no-run.js";
import stream220 from "./routes/one-ride-to-rule-them-all.js";
import stream221 from "./routes/out-and-back-again.js";
import stream222 from "./routes/outer-scotland.js";
import stream223 from "./routes/pacific-pursuit.js";
import stream224 from "./routes/paris-pacer.js";
import stream225 from "./routes/paris-toujours.js";
import stream226 from "./routes/park-perimeter-loop.js";
import stream227 from "./routes/park-perimeter-rev.js";
import stream228 from "./routes/park-to-peak.js";
import stream229 from "./routes/peak-performance.js";
import stream230 from "./routes/peaky-pave.js";
import stream231 from "./routes/petit-boucle.js";
import stream232 from "./routes/petite-douleur.js";
import stream233 from "./routes/power-punches.js";
import stream234 from "./routes/power-to-the-tower.js";
import stream235 from "./routes/prospect-park-loop.js";
import stream236 from "./routes/prospect-park-loop-run.js";
import stream237 from "./routes/quatch-quest.js";
import stream238 from "./routes/queens-highway.js";
import stream239 from "./routes/queens-highway-after-party.js";
import stream240 from "./routes/queens-highway-run.js";
import stream241 from "./routes/radio-rendezvous.js";
import stream242 from "./routes/railways-and-rooftops.js";
import stream243 from "./routes/red-zone-repeats.js";
import stream244 from "./routes/repack-rush.js";
import stream245 from "./routes/rgv.js";
import stream246 from "./routes/richmond-loop-around.js";
import stream247 from "./routes/richmond-rollercoaster.js";
import stream248 from "./routes/richmond-uci-rev.js";
import stream249 from "./routes/rising-empire.js";
import stream250 from "./routes/road-to-ruins.js";
import stream251 from "./routes/road-to-ruins-rev.js";
import stream252 from "./routes/road-to-sky.js";
import stream253 from "./routes/road-to-sky-run.js";
import stream254 from "./routes/rolling-highlands.js";
import stream255 from "./routes/rooftop-rendezvous.js";
import stream256 from "./routes/roule-ma-poule.js";
import stream257 from "./routes/royal-pump-room-8.js";
import stream258 from "./routes/rues-in-rythme.js";
import stream259 from "./routes/sacre-bleu.js";
import stream260 from "./routes/sacre-trois.js";
import stream261 from "./routes/sand-and-sequoias.js";
import stream262 from "./routes/scotland-after-party.js";
import stream263 from "./routes/scotland-smash.js";
import stream264 from "./routes/sea-to-tree.js";
import stream265 from "./routes/seafoam-circuit.js";
import stream266 from "./routes/seafoam-scamper.js";
import stream267 from "./routes/seaside-sprint.js";
import stream268 from "./routes/seaside-sprint-run.js";
import stream269 from "./routes/serpentine-8.js";
import stream270 from "./routes/shisa-shakedown.js";
import stream271 from "./routes/shorelines-and-summits.js";
import stream272 from "./routes/sleepless-city.js";
import stream273 from "./routes/snowman.js";
import stream274 from "./routes/southern-coast-cruise.js";
import stream275 from "./routes/spinfinity.js";
import stream276 from "./routes/spinfinity-ultra.js";
import stream277 from "./routes/spiral-into-the-volcano.js";
import stream278 from "./routes/spiral-summit.js";
import stream279 from "./routes/spirit-forest.js";
import stream280 from "./routes/splash-and-dash.js";
import stream281 from "./routes/sprinters-playground.js";
import stream282 from "./routes/stay-puft-pursuit.js";
import stream283 from "./routes/sugar-cookie.js";
import stream284 from "./routes/sukis-playground.js";
import stream285 from "./routes/surrey-hills.js";
import stream286 from "./routes/tair-dringfa-fechan.js";
import stream287 from "./routes/temple-trek.js";
import stream288 from "./routes/temple-trek-run.js";
import stream289 from "./routes/temples-and-towers.js";
import stream290 from "./routes/tempus-fugit.js";
import stream291 from "./routes/thats-amore.js";
import stream292 from "./routes/the-6-train.js";
import stream293 from "./routes/the-6-train-rev.js";
import stream294 from "./routes/the-big-ring.js";
import stream295 from "./routes/the-classic.js";
import stream296 from "./routes/the-classic-run.js";
import stream297 from "./routes/the-double-borough.js";
import stream298 from "./routes/the-epiloch.js";
import stream299 from "./routes/the-fan-flats.js";
import stream300 from "./routes/the-greenway.js";
import stream301 from "./routes/the-highline.js";
import stream302 from "./routes/the-highline-rev.js";
import stream303 from "./routes/the-london-pretzel.js";
import stream304 from "./routes/the-magnificent-8.js";
import stream305 from "./routes/the-mega-pretzel.js";
import stream306 from "./routes/the-muckle-yin.js";
import stream307 from "./routes/the-pretzel.js";
import stream308 from "./routes/the-prl-half.js";
import stream309 from "./routes/the-uber-pretzel.js";
import stream310 from "./routes/the-watopia-150.js";
import stream311 from "./routes/three-little-sisters.js";
import stream312 from "./routes/three-musketeers.js";
import stream313 from "./routes/three-sisters.js";
import stream314 from "./routes/three-sisters-rev.js";
import stream315 from "./routes/three-step-sisters.js";
import stream316 from "./routes/three-village-loop.js";
import stream317 from "./routes/tick-tock.js";
import stream318 from "./routes/tides-and-temples.js";
import stream319 from "./routes/time-trial.js";
import stream320 from "./routes/times-square-circuit.js";
import stream321 from "./routes/times-square-circuit-run.js";
import stream322 from "./routes/tire-bouchon.js";
import stream323 from "./routes/titans-run.js";
import stream324 from "./routes/toefield-tornado.js";
import stream325 from "./routes/toefield-tornado-run.js";
import stream326 from "./routes/tour-of-fire-and-ice.js";
import stream327 from "./routes/tour-of-tewit-well.js";
import stream328 from "./routes/triple-flat-loops.js";
import stream329 from "./routes/triple-twist.js";
import stream330 from "./routes/tropic-rush.js";
import stream331 from "./routes/turf-n-surf.js";
import stream332 from "./routes/twilight-crit.js";
import stream333 from "./routes/twilight-harbor.js";
import stream334 from "./routes/two-bridges-loop.js";
import stream335 from "./routes/two-bridges-loop-run.js";
import stream336 from "./routes/two-village-loop.js";
import stream337 from "./routes/urumaze.js";
import stream338 from "./routes/valley-to-mountaintop.js";
import stream339 from "./routes/ven-10.js";
import stream340 from "./routes/ven-10-run.js";
import stream341 from "./routes/ven-top.js";
import stream342 from "./routes/volcano-circuit.js";
import stream343 from "./routes/volcano-circuit-ccw.js";
import stream344 from "./routes/volcano-circuit-ccw-run.js";
import stream345 from "./routes/volcano-circuit-run.js";
import stream346 from "./routes/volcano-climb.js";
import stream347 from "./routes/volcano-climb-after-party.js";
import stream348 from "./routes/volcano-flat.js";
import stream349 from "./routes/volcano-flat-rev.js";
import stream350 from "./routes/volcano-flat-run.js";
import stream351 from "./routes/waisted-8.js";
import stream352 from "./routes/wandering-flats.js";
import stream353 from "./routes/watopias-waistband.js";
import stream354 from "./routes/watt-goes-up-must-come-down.js";
import stream355 from "./routes/watts-of-the-wild.js";
import stream356 from "./routes/watts-the-limit.js";
import stream357 from "./routes/wbr-climbing-series.js";
import stream358 from "./routes/what-yumezi-were-lost.js";
import stream359 from "./routes/whole-lotta-lava.js";
import stream360 from "./routes/whole-lotta-lava-run.js";
import stream361 from "./routes/yorkshire-double-loop.js";
import stream362 from "./routes/yumezi-grit.js";
import stream363 from "./routes/zg25-climb-champs.js";
import stream364 from "./routes/zg25-queen.js";
import stream365 from "./routes/zwift-games-2024-epic.js";
export const routes: Readonly<Record<string, StreamData | undefined>> = {
  "1-x-3-min-lightning-lap": stream0,
  "1-x-4-min-lightning-lap": stream1,
  "2015-uci-worlds-course": stream2,
  "2018-uci-worlds-course-short-lap": stream3,
  "2022-bambino-fondo": stream4,
  "2022-cycling-esports-world-championships-route": stream5,
  "2022-gran-fondo": stream6,
  "2022-medio-fondo": stream7,
  "2023-continental-qualifiers": stream8,
  "3-x-3-min-lightning-laps": stream9,
  "4-x-4-min-lightning-laps": stream10,
  "5k-loop": stream11,
  "6-x-4-min-lightning-laps": stream12,
  "accelerate-to-elevate": stream13,
  achterbahn: stream14,
  "astoria-line-8": stream15,
  "avon-flyer": stream16,
  "avon-flyer-run": stream17,
  "bambino-fondo": stream18,
  "beach-island-loop": stream19,
  "beach-island-loop-run": stream20,
  "bell-lap": stream21,
  "better-lap-than-never": stream22,
  "big-flat-8": stream23,
  "big-foot-hills": stream24,
  "big-loop": stream25,
  "big-loop-rev": stream26,
  "bigger-loop": stream27,
  "bon-voyage": stream28,
  "braek-fast-crits-and-grits": stream29,
  "bridges-and-boardwalks": stream30,
  "caldera-coaster": stream31,
  "california-dreamin": stream32,
  "california-roll": stream33,
  "canopies-and-coastlines": stream34,
  "casse-pattes": stream35,
  "castle-crit": stream36,
  "castle-crit-run": stream37,
  "castle-to-castle": stream38,
  "chain-chomper": stream39,
  "champs-elysees": stream40,
  "champs-elysees-run": stream41,
  "chasing-the-sun": stream42,
  "chili-pepper": stream43,
  "cirque-du-suffer": stream44,
  "city-and-the-sgurr": stream45,
  "classique-rev": stream46,
  "climb-control": stream47,
  "climbers-gambit": stream48,
  "coast-crusher": stream49,
  "coast-to-coast": stream50,
  "coastal-crown-loop": stream51,
  "cobbled-climbs": stream52,
  "cobbled-climbs-rev": stream53,
  "cobbled-climbs-run": stream54,
  "cobbled-crown": stream55,
  "couch-to-sky-k": stream56,
  "country-to-coastal": stream57,
  "countryside-tour": stream58,
  "crepe-escape": stream59,
  "crit-cross": stream60,
  croissant: stream61,
  "danger-noodle": stream62,
  "deca-dash": stream63,
  "double-espresso": stream64,
  "double-parked": stream65,
  "double-span-spin": stream66,
  "douce-france": stream67,
  "downtown-dolphin": stream68,
  "downtown-eruoption": stream69,
  "downtown-titans": stream70,
  "duchy-estate": stream71,
  "dun-dash": stream72,
  "dust-in-the-wind": stream73,
  "eastern-eight": stream74,
  "electric-break": stream75,
  "electric-loop": stream76,
  "elevation-evaluation": stream77,
  "empire-elevation": stream78,
  "epic-run": stream79,
  "everything-bagel": stream80,
  "farmland-loop": stream81,
  "figure-8": stream82,
  "figure-8-reverse": stream83,
  "fine-and-sandy": stream84,
  "flat-irons": stream85,
  "flat-out-fast": stream86,
  "flat-route": stream87,
  "flat-route-rev": stream88,
  "flat-route-run": stream89,
  "flatland-loop": stream90,
  "four-foalsmen": stream91,
  "four-horsemen": stream92,
  "france-classic-fondo": stream93,
  fuhgeddaboudit: stream94,
  "gentil-8": stream95,
  "glasgow-crit-circuit": stream96,
  "glasgow-crit-circuit-run": stream97,
  "glasgow-crit-six": stream98,
  "glasgow-reverse": stream99,
  "glyph-heights": stream100,
  "going-coastal": stream101,
  "going-coastal-run": stream102,
  "gotham-grind": stream103,
  "gotham-grind-rev": stream104,
  "gran-fondo": stream105,
  "grand-central-circuit": stream106,
  "grand-central-circuit-rev": stream107,
  "greater-london-8": stream108,
  "greater-london-flat": stream109,
  "greater-london-loop": stream110,
  "greater-london-loop-rev": stream111,
  "greatest-london-flat": stream112,
  "greatest-london-loop": stream113,
  "greatest-london-loop-rev": stream114,
  "green-to-screen": stream115,
  "handful-of-gravel": stream116,
  "harrogate-circuit": stream117,
  "harrogate-circuit-rev": stream118,
  "heart-of-montmartre": stream119,
  "hell-of-the-north": stream120,
  "hilltop-hustle": stream121,
  "hilltop-hustle-run": stream122,
  "hilly-route": stream123,
  "hilly-route-rev": stream124,
  "hilly-route-rev-run": stream125,
  "hot-laps": stream126,
  "hudson-hustle": stream127,
  "innsbruck-kom-after-party": stream128,
  innsbruckring: stream129,
  "island-hopper": stream130,
  "island-interlude": stream131,
  "island-outskirts": stream132,
  "issendorf-express": stream133,
  "italian-villas-circuit": stream134,
  "its-a-bit-sgurry": stream135,
  "its-really-sgurry": stream136,
  "itza-climb-finish": stream137,
  "itza-party": stream138,
  "jarvis-seaside-sprint": stream139,
  "jons-route": stream140,
  "jungle-circuit": stream141,
  "jungle-circuit-rev": stream142,
  "jungle-circuit-reverse-run": stream143,
  "jungle-circuit-run": stream144,
  "jurassic-coast": stream145,
  "kappa-quest": stream146,
  "kappa-quest-reverse": stream147,
  "kaze-kicker": stream148,
  "keith-hill-after-party": stream149,
  knickerbocker: stream150,
  "knickerbocker-reverse": stream151,
  "knights-of-the-roundabout": stream152,
  "la-boucle": stream153,
  "la-reine": stream154,
  "lady-liberty": stream155,
  "laguardia-after-party": stream156,
  "laguardia-loop": stream157,
  "laguardia-loop-reverse": stream158,
  "laps-camera-traction": stream159,
  "lava-legs": stream160,
  "legends-and-lava": stream161,
  "leith-hill-after-party": stream162,
  "libby-hill-after-party": stream163,
  "lightning-lap-run": stream164,
  "loch-loop": stream165,
  "loch-loop-run": stream166,
  "london-8": stream167,
  "london-8-rev": stream168,
  "london-calling": stream169,
  "london-classique": stream170,
  "london-flat": stream171,
  "london-loop": stream172,
  "london-loop-rev": stream173,
  "london-the-prl-full": stream174,
  "london-triple-loops": stream175,
  "london-uprising": stream176,
  "loop-de-loop": stream177,
  "loop-de-loop-de-loop": stream178,
  "loop-de-loop-run": stream179,
  "loopin-lava": stream180,
  loopipelago: stream181,
  "lutece-express": stream182,
  "lutece-express-run": stream183,
  lutscher: stream184,
  "lutscher-ccw": stream185,
  macaron: stream186,
  "makuri-40": stream187,
  "makuri-madness": stream188,
  "makuri-pretzel": stream189,
  "may-field": stream190,
  "mayan-8": stream191,
  "mayan-bridge-loop": stream192,
  "mayan-mash": stream193,
  "mayan-san-remo": stream194,
  "mech-isle-loop": stream195,
  "mech-isle-loop-run": stream196,
  "mech-isle-mayhem": stream197,
  "medio-fondo": stream198,
  "mighty-metropolitan": stream199,
  "miles-of-isles": stream200,
  "molten-momentum": stream201,
  "montmartre-mixer": stream202,
  "mountain-8": stream203,
  "mountain-mash": stream204,
  "mountain-mash-run": stream205,
  "mountain-route": stream206,
  "muir-and-the-mountain": stream207,
  navig8: stream208,
  "neokyo-all-nighter": stream209,
  "neokyo-crit-course": stream210,
  "neon-after-party": stream211,
  "neon-flats": stream212,
  "neon-shore-loop": stream213,
  "new-york-kom-after-party": stream214,
  "no-sleep-till-brooklyn": stream215,
  "ocean-blvd": stream216,
  "ocean-lava-cliffside-loop": stream217,
  "oh-hill-no": stream218,
  "oh-hill-no-run": stream219,
  "one-ride-to-rule-them-all": stream220,
  "out-and-back-again": stream221,
  "outer-scotland": stream222,
  "pacific-pursuit": stream223,
  "paris-pacer": stream224,
  "paris-toujours": stream225,
  "park-perimeter-loop": stream226,
  "park-perimeter-rev": stream227,
  "park-to-peak": stream228,
  "peak-performance": stream229,
  "peaky-pave": stream230,
  "petit-boucle": stream231,
  "petite-douleur": stream232,
  "power-punches": stream233,
  "power-to-the-tower": stream234,
  "prospect-park-loop": stream235,
  "prospect-park-loop-run": stream236,
  "quatch-quest": stream237,
  "queens-highway": stream238,
  "queens-highway-after-party": stream239,
  "queens-highway-run": stream240,
  "radio-rendezvous": stream241,
  "railways-and-rooftops": stream242,
  "red-zone-repeats": stream243,
  "repack-rush": stream244,
  rgv: stream245,
  "richmond-loop-around": stream246,
  "richmond-rollercoaster": stream247,
  "richmond-uci-rev": stream248,
  "rising-empire": stream249,
  "road-to-ruins": stream250,
  "road-to-ruins-rev": stream251,
  "road-to-sky": stream252,
  "road-to-sky-run": stream253,
  "rolling-highlands": stream254,
  "rooftop-rendezvous": stream255,
  "roule-ma-poule": stream256,
  "royal-pump-room-8": stream257,
  "rues-in-rythme": stream258,
  "sacre-bleu": stream259,
  "sacre-trois": stream260,
  "sand-and-sequoias": stream261,
  "scotland-after-party": stream262,
  "scotland-smash": stream263,
  "sea-to-tree": stream264,
  "seafoam-circuit": stream265,
  "seafoam-scamper": stream266,
  "seaside-sprint": stream267,
  "seaside-sprint-run": stream268,
  "serpentine-8": stream269,
  "shisa-shakedown": stream270,
  "shorelines-and-summits": stream271,
  "sleepless-city": stream272,
  snowman: stream273,
  "southern-coast-cruise": stream274,
  spinfinity: stream275,
  "spinfinity-ultra": stream276,
  "spiral-into-the-volcano": stream277,
  "spiral-summit": stream278,
  "spirit-forest": stream279,
  "splash-and-dash": stream280,
  "sprinters-playground": stream281,
  "stay-puft-pursuit": stream282,
  "sugar-cookie": stream283,
  "sukis-playground": stream284,
  "surrey-hills": stream285,
  "tair-dringfa-fechan": stream286,
  "temple-trek": stream287,
  "temple-trek-run": stream288,
  "temples-and-towers": stream289,
  "tempus-fugit": stream290,
  "thats-amore": stream291,
  "the-6-train": stream292,
  "the-6-train-rev": stream293,
  "the-big-ring": stream294,
  "the-classic": stream295,
  "the-classic-run": stream296,
  "the-double-borough": stream297,
  "the-epiloch": stream298,
  "the-fan-flats": stream299,
  "the-greenway": stream300,
  "the-highline": stream301,
  "the-highline-rev": stream302,
  "the-london-pretzel": stream303,
  "the-magnificent-8": stream304,
  "the-mega-pretzel": stream305,
  "the-muckle-yin": stream306,
  "the-pretzel": stream307,
  "the-prl-half": stream308,
  "the-uber-pretzel": stream309,
  "the-watopia-150": stream310,
  "three-little-sisters": stream311,
  "three-musketeers": stream312,
  "three-sisters": stream313,
  "three-sisters-rev": stream314,
  "three-step-sisters": stream315,
  "three-village-loop": stream316,
  "tick-tock": stream317,
  "tides-and-temples": stream318,
  "time-trial": stream319,
  "times-square-circuit": stream320,
  "times-square-circuit-run": stream321,
  "tire-bouchon": stream322,
  "titans-run": stream323,
  "toefield-tornado": stream324,
  "toefield-tornado-run": stream325,
  "tour-of-fire-and-ice": stream326,
  "tour-of-tewit-well": stream327,
  "triple-flat-loops": stream328,
  "triple-twist": stream329,
  "tropic-rush": stream330,
  "turf-n-surf": stream331,
  "twilight-crit": stream332,
  "twilight-harbor": stream333,
  "two-bridges-loop": stream334,
  "two-bridges-loop-run": stream335,
  "two-village-loop": stream336,
  urumaze: stream337,
  "valley-to-mountaintop": stream338,
  "ven-10": stream339,
  "ven-10-run": stream340,
  "ven-top": stream341,
  "volcano-circuit": stream342,
  "volcano-circuit-ccw": stream343,
  "volcano-circuit-ccw-run": stream344,
  "volcano-circuit-run": stream345,
  "volcano-climb": stream346,
  "volcano-climb-after-party": stream347,
  "volcano-flat": stream348,
  "volcano-flat-rev": stream349,
  "volcano-flat-run": stream350,
  "waisted-8": stream351,
  "wandering-flats": stream352,
  "watopias-waistband": stream353,
  "watt-goes-up-must-come-down": stream354,
  "watts-of-the-wild": stream355,
  "watts-the-limit": stream356,
  "wbr-climbing-series": stream357,
  "what-yumezi-were-lost": stream358,
  "whole-lotta-lava": stream359,
  "whole-lotta-lava-run": stream360,
  "yorkshire-double-loop": stream361,
  "yumezi-grit": stream362,
  "zg25-climb-champs": stream363,
  "zg25-queen": stream364,
  "zwift-games-2024-epic": stream365,
};
