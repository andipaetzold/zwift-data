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
import stream121 from "./routes/hilltop-hustle-run.js";
import stream122 from "./routes/hilly-route.js";
import stream123 from "./routes/hilly-route-rev.js";
import stream124 from "./routes/hilly-route-rev-run.js";
import stream125 from "./routes/hot-laps.js";
import stream126 from "./routes/hudson-hustle.js";
import stream127 from "./routes/innsbruck-kom-after-party.js";
import stream128 from "./routes/innsbruckring.js";
import stream129 from "./routes/island-hopper.js";
import stream130 from "./routes/island-interlude.js";
import stream131 from "./routes/island-outskirts.js";
import stream132 from "./routes/issendorf-express.js";
import stream133 from "./routes/italian-villas-circuit.js";
import stream134 from "./routes/its-a-bit-sgurry.js";
import stream135 from "./routes/its-really-sgurry.js";
import stream136 from "./routes/itza-climb-finish.js";
import stream137 from "./routes/itza-party.js";
import stream138 from "./routes/jarvis-seaside-sprint.js";
import stream139 from "./routes/jons-route.js";
import stream140 from "./routes/jungle-circuit.js";
import stream141 from "./routes/jungle-circuit-rev.js";
import stream142 from "./routes/jungle-circuit-reverse-run.js";
import stream143 from "./routes/jungle-circuit-run.js";
import stream144 from "./routes/jurassic-coast.js";
import stream145 from "./routes/kappa-quest.js";
import stream146 from "./routes/kappa-quest-reverse.js";
import stream147 from "./routes/kaze-kicker.js";
import stream148 from "./routes/keith-hill-after-party.js";
import stream149 from "./routes/knickerbocker.js";
import stream150 from "./routes/knickerbocker-reverse.js";
import stream151 from "./routes/knights-of-the-roundabout.js";
import stream152 from "./routes/la-boucle.js";
import stream153 from "./routes/la-reine.js";
import stream154 from "./routes/lady-liberty.js";
import stream155 from "./routes/laguardia-after-party.js";
import stream156 from "./routes/laguardia-loop.js";
import stream157 from "./routes/laguardia-loop-reverse.js";
import stream158 from "./routes/laps-camera-traction.js";
import stream159 from "./routes/lava-legs.js";
import stream160 from "./routes/legends-and-lava.js";
import stream161 from "./routes/leith-hill-after-party.js";
import stream162 from "./routes/libby-hill-after-party.js";
import stream163 from "./routes/lightning-lap-run.js";
import stream164 from "./routes/loch-loop.js";
import stream165 from "./routes/loch-loop-run.js";
import stream166 from "./routes/london-8.js";
import stream167 from "./routes/london-8-rev.js";
import stream168 from "./routes/london-calling.js";
import stream169 from "./routes/london-classique.js";
import stream170 from "./routes/london-flat.js";
import stream171 from "./routes/london-loop.js";
import stream172 from "./routes/london-loop-rev.js";
import stream173 from "./routes/london-the-prl-full.js";
import stream174 from "./routes/london-triple-loops.js";
import stream175 from "./routes/london-uprising.js";
import stream176 from "./routes/loop-de-loop.js";
import stream177 from "./routes/loop-de-loop-de-loop.js";
import stream178 from "./routes/loop-de-loop-run.js";
import stream179 from "./routes/loopin-lava.js";
import stream180 from "./routes/loopipelago.js";
import stream181 from "./routes/lutece-express.js";
import stream182 from "./routes/lutece-express-run.js";
import stream183 from "./routes/lutscher.js";
import stream184 from "./routes/lutscher-ccw.js";
import stream185 from "./routes/macaron.js";
import stream186 from "./routes/makuri-40.js";
import stream187 from "./routes/makuri-madness.js";
import stream188 from "./routes/makuri-pretzel.js";
import stream189 from "./routes/may-field.js";
import stream190 from "./routes/mayan-8.js";
import stream191 from "./routes/mayan-bridge-loop.js";
import stream192 from "./routes/mayan-mash.js";
import stream193 from "./routes/mayan-san-remo.js";
import stream194 from "./routes/mech-isle-loop.js";
import stream195 from "./routes/mech-isle-loop-run.js";
import stream196 from "./routes/mech-isle-mayhem.js";
import stream197 from "./routes/medio-fondo.js";
import stream198 from "./routes/mighty-metropolitan.js";
import stream199 from "./routes/miles-of-isles.js";
import stream200 from "./routes/molten-momentum.js";
import stream201 from "./routes/montmartre-mixer.js";
import stream202 from "./routes/mountain-8.js";
import stream203 from "./routes/mountain-mash.js";
import stream204 from "./routes/mountain-mash-run.js";
import stream205 from "./routes/mountain-route.js";
import stream206 from "./routes/muir-and-the-mountain.js";
import stream207 from "./routes/navig8.js";
import stream208 from "./routes/neokyo-all-nighter.js";
import stream209 from "./routes/neokyo-crit-course.js";
import stream210 from "./routes/neon-after-party.js";
import stream211 from "./routes/neon-flats.js";
import stream212 from "./routes/neon-shore-loop.js";
import stream213 from "./routes/new-york-kom-after-party.js";
import stream214 from "./routes/no-sleep-till-brooklyn.js";
import stream215 from "./routes/ocean-blvd.js";
import stream216 from "./routes/ocean-lava-cliffside-loop.js";
import stream217 from "./routes/oh-hill-no.js";
import stream218 from "./routes/oh-hill-no-run.js";
import stream219 from "./routes/one-ride-to-rule-them-all.js";
import stream220 from "./routes/out-and-back-again.js";
import stream221 from "./routes/outer-scotland.js";
import stream222 from "./routes/pacific-pursuit.js";
import stream223 from "./routes/paris-pacer.js";
import stream224 from "./routes/paris-toujours.js";
import stream225 from "./routes/park-perimeter-loop.js";
import stream226 from "./routes/park-perimeter-rev.js";
import stream227 from "./routes/park-to-peak.js";
import stream228 from "./routes/peak-performance.js";
import stream229 from "./routes/peaky-pave.js";
import stream230 from "./routes/petit-boucle.js";
import stream231 from "./routes/petite-douleur.js";
import stream232 from "./routes/power-punches.js";
import stream233 from "./routes/power-to-the-tower.js";
import stream234 from "./routes/prospect-park-loop.js";
import stream235 from "./routes/prospect-park-loop-run.js";
import stream236 from "./routes/quatch-quest.js";
import stream237 from "./routes/queens-highway.js";
import stream238 from "./routes/queens-highway-after-party.js";
import stream239 from "./routes/queens-highway-run.js";
import stream240 from "./routes/radio-rendezvous.js";
import stream241 from "./routes/railways-and-rooftops.js";
import stream242 from "./routes/red-zone-repeats.js";
import stream243 from "./routes/repack-rush.js";
import stream244 from "./routes/rgv.js";
import stream245 from "./routes/richmond-loop-around.js";
import stream246 from "./routes/richmond-rollercoaster.js";
import stream247 from "./routes/richmond-uci-rev.js";
import stream248 from "./routes/rising-empire.js";
import stream249 from "./routes/road-to-ruins.js";
import stream250 from "./routes/road-to-ruins-rev.js";
import stream251 from "./routes/road-to-sky.js";
import stream252 from "./routes/road-to-sky-run.js";
import stream253 from "./routes/rolling-highlands.js";
import stream254 from "./routes/rooftop-rendezvous.js";
import stream255 from "./routes/roule-ma-poule.js";
import stream256 from "./routes/royal-pump-room-8.js";
import stream257 from "./routes/rues-in-rythme.js";
import stream258 from "./routes/sacre-bleu.js";
import stream259 from "./routes/sacre-trois.js";
import stream260 from "./routes/sand-and-sequoias.js";
import stream261 from "./routes/scotland-after-party.js";
import stream262 from "./routes/scotland-smash.js";
import stream263 from "./routes/sea-to-tree.js";
import stream264 from "./routes/seafoam-circuit.js";
import stream265 from "./routes/seafoam-scamper.js";
import stream266 from "./routes/seaside-sprint.js";
import stream267 from "./routes/seaside-sprint-run.js";
import stream268 from "./routes/serpentine-8.js";
import stream269 from "./routes/shisa-shakedown.js";
import stream270 from "./routes/shorelines-and-summits.js";
import stream271 from "./routes/sleepless-city.js";
import stream272 from "./routes/snowman.js";
import stream273 from "./routes/southern-coast-cruise.js";
import stream274 from "./routes/spinfinity.js";
import stream275 from "./routes/spinfinity-ultra.js";
import stream276 from "./routes/spiral-into-the-volcano.js";
import stream277 from "./routes/spiral-summit.js";
import stream278 from "./routes/spirit-forest.js";
import stream279 from "./routes/splash-and-dash.js";
import stream280 from "./routes/sprinters-playground.js";
import stream281 from "./routes/stay-puft-pursuit.js";
import stream282 from "./routes/sugar-cookie.js";
import stream283 from "./routes/sukis-playground.js";
import stream284 from "./routes/surrey-hills.js";
import stream285 from "./routes/tair-dringfa-fechan.js";
import stream286 from "./routes/temple-trek.js";
import stream287 from "./routes/temple-trek-run.js";
import stream288 from "./routes/temples-and-towers.js";
import stream289 from "./routes/tempus-fugit.js";
import stream290 from "./routes/thats-amore.js";
import stream291 from "./routes/the-6-train.js";
import stream292 from "./routes/the-6-train-rev.js";
import stream293 from "./routes/the-big-ring.js";
import stream294 from "./routes/the-classic.js";
import stream295 from "./routes/the-classic-run.js";
import stream296 from "./routes/the-double-borough.js";
import stream297 from "./routes/the-epiloch.js";
import stream298 from "./routes/the-fan-flats.js";
import stream299 from "./routes/the-greenway.js";
import stream300 from "./routes/the-highline.js";
import stream301 from "./routes/the-highline-rev.js";
import stream302 from "./routes/the-london-pretzel.js";
import stream303 from "./routes/the-magnificent-8.js";
import stream304 from "./routes/the-mega-pretzel.js";
import stream305 from "./routes/the-muckle-yin.js";
import stream306 from "./routes/the-pretzel.js";
import stream307 from "./routes/the-prl-half.js";
import stream308 from "./routes/the-uber-pretzel.js";
import stream309 from "./routes/the-watopia-150.js";
import stream310 from "./routes/three-little-sisters.js";
import stream311 from "./routes/three-musketeers.js";
import stream312 from "./routes/three-sisters.js";
import stream313 from "./routes/three-sisters-rev.js";
import stream314 from "./routes/three-step-sisters.js";
import stream315 from "./routes/three-village-loop.js";
import stream316 from "./routes/tick-tock.js";
import stream317 from "./routes/tides-and-temples.js";
import stream318 from "./routes/time-trial.js";
import stream319 from "./routes/times-square-circuit.js";
import stream320 from "./routes/times-square-circuit-run.js";
import stream321 from "./routes/tire-bouchon.js";
import stream322 from "./routes/titans-run.js";
import stream323 from "./routes/toefield-tornado.js";
import stream324 from "./routes/toefield-tornado-run.js";
import stream325 from "./routes/tour-of-fire-and-ice.js";
import stream326 from "./routes/tour-of-tewit-well.js";
import stream327 from "./routes/triple-flat-loops.js";
import stream328 from "./routes/triple-twist.js";
import stream329 from "./routes/tropic-rush.js";
import stream330 from "./routes/turf-n-surf.js";
import stream331 from "./routes/twilight-crit.js";
import stream332 from "./routes/twilight-harbor.js";
import stream333 from "./routes/two-bridges-loop.js";
import stream334 from "./routes/two-bridges-loop-run.js";
import stream335 from "./routes/two-village-loop.js";
import stream336 from "./routes/urumaze.js";
import stream337 from "./routes/valley-to-mountaintop.js";
import stream338 from "./routes/ven-10.js";
import stream339 from "./routes/ven-10-run.js";
import stream340 from "./routes/ven-top.js";
import stream341 from "./routes/volcano-circuit.js";
import stream342 from "./routes/volcano-circuit-ccw.js";
import stream343 from "./routes/volcano-circuit-ccw-run.js";
import stream344 from "./routes/volcano-circuit-run.js";
import stream345 from "./routes/volcano-climb.js";
import stream346 from "./routes/volcano-climb-after-party.js";
import stream347 from "./routes/volcano-flat.js";
import stream348 from "./routes/volcano-flat-rev.js";
import stream349 from "./routes/volcano-flat-run.js";
import stream350 from "./routes/waisted-8.js";
import stream351 from "./routes/wandering-flats.js";
import stream352 from "./routes/watopias-waistband.js";
import stream353 from "./routes/watt-goes-up-must-come-down.js";
import stream354 from "./routes/watts-of-the-wild.js";
import stream355 from "./routes/watts-the-limit.js";
import stream356 from "./routes/wbr-climbing-series.js";
import stream357 from "./routes/what-yumezi-were-lost.js";
import stream358 from "./routes/whole-lotta-lava.js";
import stream359 from "./routes/whole-lotta-lava-run.js";
import stream360 from "./routes/yorkshire-double-loop.js";
import stream361 from "./routes/yumezi-grit.js";
import stream362 from "./routes/zg25-climb-champs.js";
import stream363 from "./routes/zg25-queen.js";
import stream364 from "./routes/zwift-games-2024-epic.js";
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
  "hilltop-hustle-run": stream121,
  "hilly-route": stream122,
  "hilly-route-rev": stream123,
  "hilly-route-rev-run": stream124,
  "hot-laps": stream125,
  "hudson-hustle": stream126,
  "innsbruck-kom-after-party": stream127,
  innsbruckring: stream128,
  "island-hopper": stream129,
  "island-interlude": stream130,
  "island-outskirts": stream131,
  "issendorf-express": stream132,
  "italian-villas-circuit": stream133,
  "its-a-bit-sgurry": stream134,
  "its-really-sgurry": stream135,
  "itza-climb-finish": stream136,
  "itza-party": stream137,
  "jarvis-seaside-sprint": stream138,
  "jons-route": stream139,
  "jungle-circuit": stream140,
  "jungle-circuit-rev": stream141,
  "jungle-circuit-reverse-run": stream142,
  "jungle-circuit-run": stream143,
  "jurassic-coast": stream144,
  "kappa-quest": stream145,
  "kappa-quest-reverse": stream146,
  "kaze-kicker": stream147,
  "keith-hill-after-party": stream148,
  knickerbocker: stream149,
  "knickerbocker-reverse": stream150,
  "knights-of-the-roundabout": stream151,
  "la-boucle": stream152,
  "la-reine": stream153,
  "lady-liberty": stream154,
  "laguardia-after-party": stream155,
  "laguardia-loop": stream156,
  "laguardia-loop-reverse": stream157,
  "laps-camera-traction": stream158,
  "lava-legs": stream159,
  "legends-and-lava": stream160,
  "leith-hill-after-party": stream161,
  "libby-hill-after-party": stream162,
  "lightning-lap-run": stream163,
  "loch-loop": stream164,
  "loch-loop-run": stream165,
  "london-8": stream166,
  "london-8-rev": stream167,
  "london-calling": stream168,
  "london-classique": stream169,
  "london-flat": stream170,
  "london-loop": stream171,
  "london-loop-rev": stream172,
  "london-the-prl-full": stream173,
  "london-triple-loops": stream174,
  "london-uprising": stream175,
  "loop-de-loop": stream176,
  "loop-de-loop-de-loop": stream177,
  "loop-de-loop-run": stream178,
  "loopin-lava": stream179,
  loopipelago: stream180,
  "lutece-express": stream181,
  "lutece-express-run": stream182,
  lutscher: stream183,
  "lutscher-ccw": stream184,
  macaron: stream185,
  "makuri-40": stream186,
  "makuri-madness": stream187,
  "makuri-pretzel": stream188,
  "may-field": stream189,
  "mayan-8": stream190,
  "mayan-bridge-loop": stream191,
  "mayan-mash": stream192,
  "mayan-san-remo": stream193,
  "mech-isle-loop": stream194,
  "mech-isle-loop-run": stream195,
  "mech-isle-mayhem": stream196,
  "medio-fondo": stream197,
  "mighty-metropolitan": stream198,
  "miles-of-isles": stream199,
  "molten-momentum": stream200,
  "montmartre-mixer": stream201,
  "mountain-8": stream202,
  "mountain-mash": stream203,
  "mountain-mash-run": stream204,
  "mountain-route": stream205,
  "muir-and-the-mountain": stream206,
  navig8: stream207,
  "neokyo-all-nighter": stream208,
  "neokyo-crit-course": stream209,
  "neon-after-party": stream210,
  "neon-flats": stream211,
  "neon-shore-loop": stream212,
  "new-york-kom-after-party": stream213,
  "no-sleep-till-brooklyn": stream214,
  "ocean-blvd": stream215,
  "ocean-lava-cliffside-loop": stream216,
  "oh-hill-no": stream217,
  "oh-hill-no-run": stream218,
  "one-ride-to-rule-them-all": stream219,
  "out-and-back-again": stream220,
  "outer-scotland": stream221,
  "pacific-pursuit": stream222,
  "paris-pacer": stream223,
  "paris-toujours": stream224,
  "park-perimeter-loop": stream225,
  "park-perimeter-rev": stream226,
  "park-to-peak": stream227,
  "peak-performance": stream228,
  "peaky-pave": stream229,
  "petit-boucle": stream230,
  "petite-douleur": stream231,
  "power-punches": stream232,
  "power-to-the-tower": stream233,
  "prospect-park-loop": stream234,
  "prospect-park-loop-run": stream235,
  "quatch-quest": stream236,
  "queens-highway": stream237,
  "queens-highway-after-party": stream238,
  "queens-highway-run": stream239,
  "radio-rendezvous": stream240,
  "railways-and-rooftops": stream241,
  "red-zone-repeats": stream242,
  "repack-rush": stream243,
  rgv: stream244,
  "richmond-loop-around": stream245,
  "richmond-rollercoaster": stream246,
  "richmond-uci-rev": stream247,
  "rising-empire": stream248,
  "road-to-ruins": stream249,
  "road-to-ruins-rev": stream250,
  "road-to-sky": stream251,
  "road-to-sky-run": stream252,
  "rolling-highlands": stream253,
  "rooftop-rendezvous": stream254,
  "roule-ma-poule": stream255,
  "royal-pump-room-8": stream256,
  "rues-in-rythme": stream257,
  "sacre-bleu": stream258,
  "sacre-trois": stream259,
  "sand-and-sequoias": stream260,
  "scotland-after-party": stream261,
  "scotland-smash": stream262,
  "sea-to-tree": stream263,
  "seafoam-circuit": stream264,
  "seafoam-scamper": stream265,
  "seaside-sprint": stream266,
  "seaside-sprint-run": stream267,
  "serpentine-8": stream268,
  "shisa-shakedown": stream269,
  "shorelines-and-summits": stream270,
  "sleepless-city": stream271,
  snowman: stream272,
  "southern-coast-cruise": stream273,
  spinfinity: stream274,
  "spinfinity-ultra": stream275,
  "spiral-into-the-volcano": stream276,
  "spiral-summit": stream277,
  "spirit-forest": stream278,
  "splash-and-dash": stream279,
  "sprinters-playground": stream280,
  "stay-puft-pursuit": stream281,
  "sugar-cookie": stream282,
  "sukis-playground": stream283,
  "surrey-hills": stream284,
  "tair-dringfa-fechan": stream285,
  "temple-trek": stream286,
  "temple-trek-run": stream287,
  "temples-and-towers": stream288,
  "tempus-fugit": stream289,
  "thats-amore": stream290,
  "the-6-train": stream291,
  "the-6-train-rev": stream292,
  "the-big-ring": stream293,
  "the-classic": stream294,
  "the-classic-run": stream295,
  "the-double-borough": stream296,
  "the-epiloch": stream297,
  "the-fan-flats": stream298,
  "the-greenway": stream299,
  "the-highline": stream300,
  "the-highline-rev": stream301,
  "the-london-pretzel": stream302,
  "the-magnificent-8": stream303,
  "the-mega-pretzel": stream304,
  "the-muckle-yin": stream305,
  "the-pretzel": stream306,
  "the-prl-half": stream307,
  "the-uber-pretzel": stream308,
  "the-watopia-150": stream309,
  "three-little-sisters": stream310,
  "three-musketeers": stream311,
  "three-sisters": stream312,
  "three-sisters-rev": stream313,
  "three-step-sisters": stream314,
  "three-village-loop": stream315,
  "tick-tock": stream316,
  "tides-and-temples": stream317,
  "time-trial": stream318,
  "times-square-circuit": stream319,
  "times-square-circuit-run": stream320,
  "tire-bouchon": stream321,
  "titans-run": stream322,
  "toefield-tornado": stream323,
  "toefield-tornado-run": stream324,
  "tour-of-fire-and-ice": stream325,
  "tour-of-tewit-well": stream326,
  "triple-flat-loops": stream327,
  "triple-twist": stream328,
  "tropic-rush": stream329,
  "turf-n-surf": stream330,
  "twilight-crit": stream331,
  "twilight-harbor": stream332,
  "two-bridges-loop": stream333,
  "two-bridges-loop-run": stream334,
  "two-village-loop": stream335,
  urumaze: stream336,
  "valley-to-mountaintop": stream337,
  "ven-10": stream338,
  "ven-10-run": stream339,
  "ven-top": stream340,
  "volcano-circuit": stream341,
  "volcano-circuit-ccw": stream342,
  "volcano-circuit-ccw-run": stream343,
  "volcano-circuit-run": stream344,
  "volcano-climb": stream345,
  "volcano-climb-after-party": stream346,
  "volcano-flat": stream347,
  "volcano-flat-rev": stream348,
  "volcano-flat-run": stream349,
  "waisted-8": stream350,
  "wandering-flats": stream351,
  "watopias-waistband": stream352,
  "watt-goes-up-must-come-down": stream353,
  "watts-of-the-wild": stream354,
  "watts-the-limit": stream355,
  "wbr-climbing-series": stream356,
  "what-yumezi-were-lost": stream357,
  "whole-lotta-lava": stream358,
  "whole-lotta-lava-run": stream359,
  "yorkshire-double-loop": stream360,
  "yumezi-grit": stream361,
  "zg25-climb-champs": stream362,
  "zg25-queen": stream363,
  "zwift-games-2024-epic": stream364,
};
