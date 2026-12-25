import type { StreamData } from "./types.js";
import { altitude as routes0 } from "./routes/1-x-3-min-lightning-lap.js";
import { altitude as routes1 } from "./routes/1-x-4-min-lightning-lap.js";
import { altitude as routes2 } from "./routes/2015-uci-worlds-course.js";
import { altitude as routes3 } from "./routes/2018-uci-worlds-course-short-lap.js";
import { altitude as routes4 } from "./routes/2022-bambino-fondo.js";
import { altitude as routes5 } from "./routes/2022-cycling-esports-world-championships-route.js";
import { altitude as routes6 } from "./routes/2022-gran-fondo.js";
import { altitude as routes7 } from "./routes/2022-medio-fondo.js";
import { altitude as routes8 } from "./routes/2023-continental-qualifiers.js";
import { altitude as routes9 } from "./routes/3-x-3-min-lightning-laps.js";
import { altitude as routes10 } from "./routes/4-x-4-min-lightning-laps.js";
import { altitude as routes11 } from "./routes/5k-loop.js";
import { altitude as routes12 } from "./routes/6-x-4-min-lightning-laps.js";
import { altitude as routes13 } from "./routes/accelerate-to-elevate.js";
import { altitude as routes14 } from "./routes/achterbahn.js";
import { altitude as routes15 } from "./routes/astoria-line-8.js";
import { altitude as routes16 } from "./routes/avon-flyer.js";
import { altitude as routes17 } from "./routes/avon-flyer-run.js";
import { altitude as routes18 } from "./routes/bambino-fondo.js";
import { altitude as routes19 } from "./routes/beach-island-loop.js";
import { altitude as routes20 } from "./routes/beach-island-loop-run.js";
import { altitude as routes21 } from "./routes/bell-lap.js";
import { altitude as routes22 } from "./routes/better-lap-than-never.js";
import { altitude as routes23 } from "./routes/big-flat-8.js";
import { altitude as routes24 } from "./routes/big-foot-hills.js";
import { altitude as routes25 } from "./routes/big-loop.js";
import { altitude as routes26 } from "./routes/big-loop-rev.js";
import { altitude as routes27 } from "./routes/bigger-loop.js";
import { altitude as routes28 } from "./routes/bon-voyage.js";
import { altitude as routes29 } from "./routes/braek-fast-crits-and-grits.js";
import { altitude as routes30 } from "./routes/bridges-and-boardwalks.js";
import { altitude as routes31 } from "./routes/caldera-coaster.js";
import { altitude as routes32 } from "./routes/california-dreamin.js";
import { altitude as routes33 } from "./routes/california-roll.js";
import { altitude as routes34 } from "./routes/canopies-and-coastlines.js";
import { altitude as routes35 } from "./routes/casse-pattes.js";
import { altitude as routes36 } from "./routes/castle-crit.js";
import { altitude as routes37 } from "./routes/castle-crit-run.js";
import { altitude as routes38 } from "./routes/castle-to-castle.js";
import { altitude as routes39 } from "./routes/chain-chomper.js";
import { altitude as routes40 } from "./routes/champs-elysees.js";
import { altitude as routes41 } from "./routes/champs-elysees-run.js";
import { altitude as routes42 } from "./routes/chasing-the-sun.js";
import { altitude as routes43 } from "./routes/chili-pepper.js";
import { altitude as routes44 } from "./routes/cirque-du-suffer.js";
import { altitude as routes45 } from "./routes/city-and-the-sgurr.js";
import { altitude as routes46 } from "./routes/classique-rev.js";
import { altitude as routes47 } from "./routes/climb-control.js";
import { altitude as routes48 } from "./routes/climbers-gambit.js";
import { altitude as routes49 } from "./routes/coast-crusher.js";
import { altitude as routes50 } from "./routes/coast-to-coast.js";
import { altitude as routes51 } from "./routes/coastal-crown-loop.js";
import { altitude as routes52 } from "./routes/cobbled-climbs.js";
import { altitude as routes53 } from "./routes/cobbled-climbs-rev.js";
import { altitude as routes54 } from "./routes/cobbled-climbs-run.js";
import { altitude as routes55 } from "./routes/cobbled-crown.js";
import { altitude as routes56 } from "./routes/couch-to-sky-k.js";
import { altitude as routes57 } from "./routes/country-to-coastal.js";
import { altitude as routes58 } from "./routes/countryside-tour.js";
import { altitude as routes59 } from "./routes/crepe-escape.js";
import { altitude as routes60 } from "./routes/crit-cross.js";
import { altitude as routes61 } from "./routes/croissant.js";
import { altitude as routes62 } from "./routes/danger-noodle.js";
import { altitude as routes63 } from "./routes/deca-dash.js";
import { altitude as routes64 } from "./routes/double-espresso.js";
import { altitude as routes65 } from "./routes/double-parked.js";
import { altitude as routes66 } from "./routes/double-span-spin.js";
import { altitude as routes67 } from "./routes/douce-france.js";
import { altitude as routes68 } from "./routes/downtown-dolphin.js";
import { altitude as routes69 } from "./routes/downtown-eruoption.js";
import { altitude as routes70 } from "./routes/downtown-titans.js";
import { altitude as routes71 } from "./routes/duchy-estate.js";
import { altitude as routes72 } from "./routes/dun-dash.js";
import { altitude as routes73 } from "./routes/dust-in-the-wind.js";
import { altitude as routes74 } from "./routes/eastern-eight.js";
import { altitude as routes75 } from "./routes/electric-break.js";
import { altitude as routes76 } from "./routes/electric-loop.js";
import { altitude as routes77 } from "./routes/elevation-evaluation.js";
import { altitude as routes78 } from "./routes/empire-elevation.js";
import { altitude as routes79 } from "./routes/epic-run.js";
import { altitude as routes80 } from "./routes/everything-bagel.js";
import { altitude as routes81 } from "./routes/farmland-loop.js";
import { altitude as routes82 } from "./routes/figure-8.js";
import { altitude as routes83 } from "./routes/figure-8-reverse.js";
import { altitude as routes84 } from "./routes/fine-and-sandy.js";
import { altitude as routes85 } from "./routes/flat-irons.js";
import { altitude as routes86 } from "./routes/flat-out-fast.js";
import { altitude as routes87 } from "./routes/flat-route.js";
import { altitude as routes88 } from "./routes/flat-route-rev.js";
import { altitude as routes89 } from "./routes/flat-route-run.js";
import { altitude as routes90 } from "./routes/flatland-loop.js";
import { altitude as routes91 } from "./routes/four-foalsmen.js";
import { altitude as routes92 } from "./routes/four-horsemen.js";
import { altitude as routes93 } from "./routes/france-classic-fondo.js";
import { altitude as routes94 } from "./routes/fuhgeddaboudit.js";
import { altitude as routes95 } from "./routes/gentil-8.js";
import { altitude as routes96 } from "./routes/glasgow-crit-circuit.js";
import { altitude as routes97 } from "./routes/glasgow-crit-circuit-run.js";
import { altitude as routes98 } from "./routes/glasgow-crit-six.js";
import { altitude as routes99 } from "./routes/glasgow-reverse.js";
import { altitude as routes100 } from "./routes/glyph-heights.js";
import { altitude as routes101 } from "./routes/going-coastal.js";
import { altitude as routes102 } from "./routes/going-coastal-run.js";
import { altitude as routes103 } from "./routes/gotham-grind.js";
import { altitude as routes104 } from "./routes/gotham-grind-rev.js";
import { altitude as routes105 } from "./routes/gran-fondo.js";
import { altitude as routes106 } from "./routes/grand-central-circuit.js";
import { altitude as routes107 } from "./routes/grand-central-circuit-rev.js";
import { altitude as routes108 } from "./routes/greater-london-8.js";
import { altitude as routes109 } from "./routes/greater-london-flat.js";
import { altitude as routes110 } from "./routes/greater-london-loop.js";
import { altitude as routes111 } from "./routes/greater-london-loop-rev.js";
import { altitude as routes112 } from "./routes/greatest-london-flat.js";
import { altitude as routes113 } from "./routes/greatest-london-loop.js";
import { altitude as routes114 } from "./routes/greatest-london-loop-rev.js";
import { altitude as routes115 } from "./routes/green-to-screen.js";
import { altitude as routes116 } from "./routes/handful-of-gravel.js";
import { altitude as routes117 } from "./routes/harrogate-circuit.js";
import { altitude as routes118 } from "./routes/harrogate-circuit-rev.js";
import { altitude as routes119 } from "./routes/heart-of-montmartre.js";
import { altitude as routes120 } from "./routes/hell-of-the-north.js";
import { altitude as routes121 } from "./routes/hilltop-hustle.js";
import { altitude as routes122 } from "./routes/hilltop-hustle-run.js";
import { altitude as routes123 } from "./routes/hilly-route.js";
import { altitude as routes124 } from "./routes/hilly-route-rev.js";
import { altitude as routes125 } from "./routes/hilly-route-rev-run.js";
import { altitude as routes126 } from "./routes/hot-laps.js";
import { altitude as routes127 } from "./routes/hudson-hustle.js";
import { altitude as routes128 } from "./routes/innsbruck-kom-after-party.js";
import { altitude as routes129 } from "./routes/innsbruckring.js";
import { altitude as routes130 } from "./routes/island-hopper.js";
import { altitude as routes131 } from "./routes/island-interlude.js";
import { altitude as routes132 } from "./routes/island-outskirts.js";
import { altitude as routes133 } from "./routes/issendorf-express.js";
import { altitude as routes134 } from "./routes/italian-villas-circuit.js";
import { altitude as routes135 } from "./routes/its-a-bit-sgurry.js";
import { altitude as routes136 } from "./routes/its-really-sgurry.js";
import { altitude as routes137 } from "./routes/itza-climb-finish.js";
import { altitude as routes138 } from "./routes/itza-party.js";
import { altitude as routes139 } from "./routes/jarvis-seaside-sprint.js";
import { altitude as routes140 } from "./routes/jons-route.js";
import { altitude as routes141 } from "./routes/jungle-circuit.js";
import { altitude as routes142 } from "./routes/jungle-circuit-rev.js";
import { altitude as routes143 } from "./routes/jungle-circuit-reverse-run.js";
import { altitude as routes144 } from "./routes/jungle-circuit-run.js";
import { altitude as routes145 } from "./routes/jurassic-coast.js";
import { altitude as routes146 } from "./routes/kappa-quest.js";
import { altitude as routes147 } from "./routes/kappa-quest-reverse.js";
import { altitude as routes148 } from "./routes/kaze-kicker.js";
import { altitude as routes149 } from "./routes/keith-hill-after-party.js";
import { altitude as routes150 } from "./routes/knickerbocker.js";
import { altitude as routes151 } from "./routes/knickerbocker-reverse.js";
import { altitude as routes152 } from "./routes/knights-of-the-roundabout.js";
import { altitude as routes153 } from "./routes/la-boucle.js";
import { altitude as routes154 } from "./routes/la-reine.js";
import { altitude as routes155 } from "./routes/lady-liberty.js";
import { altitude as routes156 } from "./routes/laguardia-after-party.js";
import { altitude as routes157 } from "./routes/laguardia-loop.js";
import { altitude as routes158 } from "./routes/laguardia-loop-reverse.js";
import { altitude as routes159 } from "./routes/laps-camera-traction.js";
import { altitude as routes160 } from "./routes/lava-legs.js";
import { altitude as routes161 } from "./routes/legends-and-lava.js";
import { altitude as routes162 } from "./routes/leith-hill-after-party.js";
import { altitude as routes163 } from "./routes/libby-hill-after-party.js";
import { altitude as routes164 } from "./routes/lightning-lap-run.js";
import { altitude as routes165 } from "./routes/loch-loop.js";
import { altitude as routes166 } from "./routes/loch-loop-run.js";
import { altitude as routes167 } from "./routes/london-8.js";
import { altitude as routes168 } from "./routes/london-8-rev.js";
import { altitude as routes169 } from "./routes/london-calling.js";
import { altitude as routes170 } from "./routes/london-classique.js";
import { altitude as routes171 } from "./routes/london-flat.js";
import { altitude as routes172 } from "./routes/london-loop.js";
import { altitude as routes173 } from "./routes/london-loop-rev.js";
import { altitude as routes174 } from "./routes/london-the-prl-full.js";
import { altitude as routes175 } from "./routes/london-triple-loops.js";
import { altitude as routes176 } from "./routes/london-uprising.js";
import { altitude as routes177 } from "./routes/loop-de-loop.js";
import { altitude as routes178 } from "./routes/loop-de-loop-de-loop.js";
import { altitude as routes179 } from "./routes/loop-de-loop-run.js";
import { altitude as routes180 } from "./routes/loopin-lava.js";
import { altitude as routes181 } from "./routes/loopipelago.js";
import { altitude as routes182 } from "./routes/lutece-express.js";
import { altitude as routes183 } from "./routes/lutece-express-run.js";
import { altitude as routes184 } from "./routes/lutscher.js";
import { altitude as routes185 } from "./routes/lutscher-ccw.js";
import { altitude as routes186 } from "./routes/macaron.js";
import { altitude as routes187 } from "./routes/makuri-40.js";
import { altitude as routes188 } from "./routes/makuri-madness.js";
import { altitude as routes189 } from "./routes/makuri-pretzel.js";
import { altitude as routes190 } from "./routes/may-field.js";
import { altitude as routes191 } from "./routes/mayan-8.js";
import { altitude as routes192 } from "./routes/mayan-bridge-loop.js";
import { altitude as routes193 } from "./routes/mayan-mash.js";
import { altitude as routes194 } from "./routes/mayan-san-remo.js";
import { altitude as routes195 } from "./routes/mech-isle-loop.js";
import { altitude as routes196 } from "./routes/mech-isle-loop-run.js";
import { altitude as routes197 } from "./routes/mech-isle-mayhem.js";
import { altitude as routes198 } from "./routes/medio-fondo.js";
import { altitude as routes199 } from "./routes/mighty-metropolitan.js";
import { altitude as routes200 } from "./routes/miles-of-isles.js";
import { altitude as routes201 } from "./routes/molten-momentum.js";
import { altitude as routes202 } from "./routes/montmartre-mixer.js";
import { altitude as routes203 } from "./routes/mountain-8.js";
import { altitude as routes204 } from "./routes/mountain-mash.js";
import { altitude as routes205 } from "./routes/mountain-mash-run.js";
import { altitude as routes206 } from "./routes/mountain-route.js";
import { altitude as routes207 } from "./routes/muir-and-the-mountain.js";
import { altitude as routes208 } from "./routes/navig8.js";
import { altitude as routes209 } from "./routes/neokyo-all-nighter.js";
import { altitude as routes210 } from "./routes/neokyo-crit-course.js";
import { altitude as routes211 } from "./routes/neon-after-party.js";
import { altitude as routes212 } from "./routes/neon-flats.js";
import { altitude as routes213 } from "./routes/neon-shore-loop.js";
import { altitude as routes214 } from "./routes/new-york-kom-after-party.js";
import { altitude as routes215 } from "./routes/no-sleep-till-brooklyn.js";
import { altitude as routes216 } from "./routes/ocean-blvd.js";
import { altitude as routes217 } from "./routes/ocean-lava-cliffside-loop.js";
import { altitude as routes218 } from "./routes/oh-hill-no.js";
import { altitude as routes219 } from "./routes/oh-hill-no-run.js";
import { altitude as routes220 } from "./routes/one-ride-to-rule-them-all.js";
import { altitude as routes221 } from "./routes/out-and-back-again.js";
import { altitude as routes222 } from "./routes/outer-scotland.js";
import { altitude as routes223 } from "./routes/pacific-pursuit.js";
import { altitude as routes224 } from "./routes/paris-pacer.js";
import { altitude as routes225 } from "./routes/paris-toujours.js";
import { altitude as routes226 } from "./routes/park-perimeter-loop.js";
import { altitude as routes227 } from "./routes/park-perimeter-rev.js";
import { altitude as routes228 } from "./routes/park-to-peak.js";
import { altitude as routes229 } from "./routes/peak-performance.js";
import { altitude as routes230 } from "./routes/peaky-pave.js";
import { altitude as routes231 } from "./routes/petit-boucle.js";
import { altitude as routes232 } from "./routes/petite-douleur.js";
import { altitude as routes233 } from "./routes/power-punches.js";
import { altitude as routes234 } from "./routes/power-to-the-tower.js";
import { altitude as routes235 } from "./routes/prospect-park-loop.js";
import { altitude as routes236 } from "./routes/prospect-park-loop-run.js";
import { altitude as routes237 } from "./routes/quatch-quest.js";
import { altitude as routes238 } from "./routes/queens-highway.js";
import { altitude as routes239 } from "./routes/queens-highway-after-party.js";
import { altitude as routes240 } from "./routes/queens-highway-run.js";
import { altitude as routes241 } from "./routes/radio-rendezvous.js";
import { altitude as routes242 } from "./routes/railways-and-rooftops.js";
import { altitude as routes243 } from "./routes/red-zone-repeats.js";
import { altitude as routes244 } from "./routes/repack-rush.js";
import { altitude as routes245 } from "./routes/rgv.js";
import { altitude as routes246 } from "./routes/richmond-loop-around.js";
import { altitude as routes247 } from "./routes/richmond-rollercoaster.js";
import { altitude as routes248 } from "./routes/richmond-uci-rev.js";
import { altitude as routes249 } from "./routes/rising-empire.js";
import { altitude as routes250 } from "./routes/road-to-ruins.js";
import { altitude as routes251 } from "./routes/road-to-ruins-rev.js";
import { altitude as routes252 } from "./routes/road-to-sky.js";
import { altitude as routes253 } from "./routes/road-to-sky-run.js";
import { altitude as routes254 } from "./routes/rolling-highlands.js";
import { altitude as routes255 } from "./routes/rooftop-rendezvous.js";
import { altitude as routes256 } from "./routes/roule-ma-poule.js";
import { altitude as routes257 } from "./routes/royal-pump-room-8.js";
import { altitude as routes258 } from "./routes/rues-in-rythme.js";
import { altitude as routes259 } from "./routes/sacre-bleu.js";
import { altitude as routes260 } from "./routes/sacre-trois.js";
import { altitude as routes261 } from "./routes/sand-and-sequoias.js";
import { altitude as routes262 } from "./routes/scotland-after-party.js";
import { altitude as routes263 } from "./routes/scotland-smash.js";
import { altitude as routes264 } from "./routes/sea-to-tree.js";
import { altitude as routes265 } from "./routes/seafoam-circuit.js";
import { altitude as routes266 } from "./routes/seafoam-scamper.js";
import { altitude as routes267 } from "./routes/seaside-sprint.js";
import { altitude as routes268 } from "./routes/seaside-sprint-run.js";
import { altitude as routes269 } from "./routes/serpentine-8.js";
import { altitude as routes270 } from "./routes/shisa-shakedown.js";
import { altitude as routes271 } from "./routes/shorelines-and-summits.js";
import { altitude as routes272 } from "./routes/sleepless-city.js";
import { altitude as routes273 } from "./routes/snowman.js";
import { altitude as routes274 } from "./routes/southern-coast-cruise.js";
import { altitude as routes275 } from "./routes/spinfinity.js";
import { altitude as routes276 } from "./routes/spinfinity-ultra.js";
import { altitude as routes277 } from "./routes/spiral-into-the-volcano.js";
import { altitude as routes278 } from "./routes/spiral-summit.js";
import { altitude as routes279 } from "./routes/spirit-forest.js";
import { altitude as routes280 } from "./routes/splash-and-dash.js";
import { altitude as routes281 } from "./routes/sprinters-playground.js";
import { altitude as routes282 } from "./routes/stay-puft-pursuit.js";
import { altitude as routes283 } from "./routes/sugar-cookie.js";
import { altitude as routes284 } from "./routes/sukis-playground.js";
import { altitude as routes285 } from "./routes/surrey-hills.js";
import { altitude as routes286 } from "./routes/tair-dringfa-fechan.js";
import { altitude as routes287 } from "./routes/temple-trek.js";
import { altitude as routes288 } from "./routes/temple-trek-run.js";
import { altitude as routes289 } from "./routes/temples-and-towers.js";
import { altitude as routes290 } from "./routes/tempus-fugit.js";
import { altitude as routes291 } from "./routes/thats-amore.js";
import { altitude as routes292 } from "./routes/the-6-train.js";
import { altitude as routes293 } from "./routes/the-6-train-rev.js";
import { altitude as routes294 } from "./routes/the-big-ring.js";
import { altitude as routes295 } from "./routes/the-classic.js";
import { altitude as routes296 } from "./routes/the-classic-run.js";
import { altitude as routes297 } from "./routes/the-double-borough.js";
import { altitude as routes298 } from "./routes/the-epiloch.js";
import { altitude as routes299 } from "./routes/the-fan-flats.js";
import { altitude as routes300 } from "./routes/the-greenway.js";
import { altitude as routes301 } from "./routes/the-highline.js";
import { altitude as routes302 } from "./routes/the-highline-rev.js";
import { altitude as routes303 } from "./routes/the-london-pretzel.js";
import { altitude as routes304 } from "./routes/the-magnificent-8.js";
import { altitude as routes305 } from "./routes/the-mega-pretzel.js";
import { altitude as routes306 } from "./routes/the-muckle-yin.js";
import { altitude as routes307 } from "./routes/the-pretzel.js";
import { altitude as routes308 } from "./routes/the-prl-half.js";
import { altitude as routes309 } from "./routes/the-uber-pretzel.js";
import { altitude as routes310 } from "./routes/the-watopia-150.js";
import { altitude as routes311 } from "./routes/three-little-sisters.js";
import { altitude as routes312 } from "./routes/three-musketeers.js";
import { altitude as routes313 } from "./routes/three-sisters.js";
import { altitude as routes314 } from "./routes/three-sisters-rev.js";
import { altitude as routes315 } from "./routes/three-step-sisters.js";
import { altitude as routes316 } from "./routes/three-village-loop.js";
import { altitude as routes317 } from "./routes/tick-tock.js";
import { altitude as routes318 } from "./routes/tides-and-temples.js";
import { altitude as routes319 } from "./routes/time-trial.js";
import { altitude as routes320 } from "./routes/times-square-circuit.js";
import { altitude as routes321 } from "./routes/times-square-circuit-run.js";
import { altitude as routes322 } from "./routes/tire-bouchon.js";
import { altitude as routes323 } from "./routes/titans-run.js";
import { altitude as routes324 } from "./routes/toefield-tornado.js";
import { altitude as routes325 } from "./routes/toefield-tornado-run.js";
import { altitude as routes326 } from "./routes/tour-of-fire-and-ice.js";
import { altitude as routes327 } from "./routes/tour-of-tewit-well.js";
import { altitude as routes328 } from "./routes/triple-flat-loops.js";
import { altitude as routes329 } from "./routes/triple-twist.js";
import { altitude as routes330 } from "./routes/tropic-rush.js";
import { altitude as routes331 } from "./routes/turf-n-surf.js";
import { altitude as routes332 } from "./routes/twilight-crit.js";
import { altitude as routes333 } from "./routes/twilight-harbor.js";
import { altitude as routes334 } from "./routes/two-bridges-loop.js";
import { altitude as routes335 } from "./routes/two-bridges-loop-run.js";
import { altitude as routes336 } from "./routes/two-village-loop.js";
import { altitude as routes337 } from "./routes/urumaze.js";
import { altitude as routes338 } from "./routes/valley-to-mountaintop.js";
import { altitude as routes339 } from "./routes/ven-10.js";
import { altitude as routes340 } from "./routes/ven-10-run.js";
import { altitude as routes341 } from "./routes/ven-top.js";
import { altitude as routes342 } from "./routes/volcano-circuit.js";
import { altitude as routes343 } from "./routes/volcano-circuit-ccw.js";
import { altitude as routes344 } from "./routes/volcano-circuit-ccw-run.js";
import { altitude as routes345 } from "./routes/volcano-circuit-run.js";
import { altitude as routes346 } from "./routes/volcano-climb.js";
import { altitude as routes347 } from "./routes/volcano-climb-after-party.js";
import { altitude as routes348 } from "./routes/volcano-flat.js";
import { altitude as routes349 } from "./routes/volcano-flat-rev.js";
import { altitude as routes350 } from "./routes/volcano-flat-run.js";
import { altitude as routes351 } from "./routes/waisted-8.js";
import { altitude as routes352 } from "./routes/wandering-flats.js";
import { altitude as routes353 } from "./routes/watopias-waistband.js";
import { altitude as routes354 } from "./routes/watt-goes-up-must-come-down.js";
import { altitude as routes355 } from "./routes/watts-of-the-wild.js";
import { altitude as routes356 } from "./routes/watts-the-limit.js";
import { altitude as routes357 } from "./routes/wbr-climbing-series.js";
import { altitude as routes358 } from "./routes/what-yumezi-were-lost.js";
import { altitude as routes359 } from "./routes/whole-lotta-lava.js";
import { altitude as routes360 } from "./routes/whole-lotta-lava-run.js";
import { altitude as routes361 } from "./routes/yorkshire-double-loop.js";
import { altitude as routes362 } from "./routes/yumezi-grit.js";
import { altitude as routes363 } from "./routes/zg25-climb-champs.js";
import { altitude as routes364 } from "./routes/zg25-queen.js";
import { altitude as routes365 } from "./routes/zwift-games-2024-epic.js";
export const routes: Readonly<
  Record<string, StreamData["altitude"] | undefined>
> = {
  "1-x-3-min-lightning-lap": routes0,
  "1-x-4-min-lightning-lap": routes1,
  "2015-uci-worlds-course": routes2,
  "2018-uci-worlds-course-short-lap": routes3,
  "2022-bambino-fondo": routes4,
  "2022-cycling-esports-world-championships-route": routes5,
  "2022-gran-fondo": routes6,
  "2022-medio-fondo": routes7,
  "2023-continental-qualifiers": routes8,
  "3-x-3-min-lightning-laps": routes9,
  "4-x-4-min-lightning-laps": routes10,
  "5k-loop": routes11,
  "6-x-4-min-lightning-laps": routes12,
  "accelerate-to-elevate": routes13,
  achterbahn: routes14,
  "astoria-line-8": routes15,
  "avon-flyer": routes16,
  "avon-flyer-run": routes17,
  "bambino-fondo": routes18,
  "beach-island-loop": routes19,
  "beach-island-loop-run": routes20,
  "bell-lap": routes21,
  "better-lap-than-never": routes22,
  "big-flat-8": routes23,
  "big-foot-hills": routes24,
  "big-loop": routes25,
  "big-loop-rev": routes26,
  "bigger-loop": routes27,
  "bon-voyage": routes28,
  "braek-fast-crits-and-grits": routes29,
  "bridges-and-boardwalks": routes30,
  "caldera-coaster": routes31,
  "california-dreamin": routes32,
  "california-roll": routes33,
  "canopies-and-coastlines": routes34,
  "casse-pattes": routes35,
  "castle-crit": routes36,
  "castle-crit-run": routes37,
  "castle-to-castle": routes38,
  "chain-chomper": routes39,
  "champs-elysees": routes40,
  "champs-elysees-run": routes41,
  "chasing-the-sun": routes42,
  "chili-pepper": routes43,
  "cirque-du-suffer": routes44,
  "city-and-the-sgurr": routes45,
  "classique-rev": routes46,
  "climb-control": routes47,
  "climbers-gambit": routes48,
  "coast-crusher": routes49,
  "coast-to-coast": routes50,
  "coastal-crown-loop": routes51,
  "cobbled-climbs": routes52,
  "cobbled-climbs-rev": routes53,
  "cobbled-climbs-run": routes54,
  "cobbled-crown": routes55,
  "couch-to-sky-k": routes56,
  "country-to-coastal": routes57,
  "countryside-tour": routes58,
  "crepe-escape": routes59,
  "crit-cross": routes60,
  croissant: routes61,
  "danger-noodle": routes62,
  "deca-dash": routes63,
  "double-espresso": routes64,
  "double-parked": routes65,
  "double-span-spin": routes66,
  "douce-france": routes67,
  "downtown-dolphin": routes68,
  "downtown-eruoption": routes69,
  "downtown-titans": routes70,
  "duchy-estate": routes71,
  "dun-dash": routes72,
  "dust-in-the-wind": routes73,
  "eastern-eight": routes74,
  "electric-break": routes75,
  "electric-loop": routes76,
  "elevation-evaluation": routes77,
  "empire-elevation": routes78,
  "epic-run": routes79,
  "everything-bagel": routes80,
  "farmland-loop": routes81,
  "figure-8": routes82,
  "figure-8-reverse": routes83,
  "fine-and-sandy": routes84,
  "flat-irons": routes85,
  "flat-out-fast": routes86,
  "flat-route": routes87,
  "flat-route-rev": routes88,
  "flat-route-run": routes89,
  "flatland-loop": routes90,
  "four-foalsmen": routes91,
  "four-horsemen": routes92,
  "france-classic-fondo": routes93,
  fuhgeddaboudit: routes94,
  "gentil-8": routes95,
  "glasgow-crit-circuit": routes96,
  "glasgow-crit-circuit-run": routes97,
  "glasgow-crit-six": routes98,
  "glasgow-reverse": routes99,
  "glyph-heights": routes100,
  "going-coastal": routes101,
  "going-coastal-run": routes102,
  "gotham-grind": routes103,
  "gotham-grind-rev": routes104,
  "gran-fondo": routes105,
  "grand-central-circuit": routes106,
  "grand-central-circuit-rev": routes107,
  "greater-london-8": routes108,
  "greater-london-flat": routes109,
  "greater-london-loop": routes110,
  "greater-london-loop-rev": routes111,
  "greatest-london-flat": routes112,
  "greatest-london-loop": routes113,
  "greatest-london-loop-rev": routes114,
  "green-to-screen": routes115,
  "handful-of-gravel": routes116,
  "harrogate-circuit": routes117,
  "harrogate-circuit-rev": routes118,
  "heart-of-montmartre": routes119,
  "hell-of-the-north": routes120,
  "hilltop-hustle": routes121,
  "hilltop-hustle-run": routes122,
  "hilly-route": routes123,
  "hilly-route-rev": routes124,
  "hilly-route-rev-run": routes125,
  "hot-laps": routes126,
  "hudson-hustle": routes127,
  "innsbruck-kom-after-party": routes128,
  innsbruckring: routes129,
  "island-hopper": routes130,
  "island-interlude": routes131,
  "island-outskirts": routes132,
  "issendorf-express": routes133,
  "italian-villas-circuit": routes134,
  "its-a-bit-sgurry": routes135,
  "its-really-sgurry": routes136,
  "itza-climb-finish": routes137,
  "itza-party": routes138,
  "jarvis-seaside-sprint": routes139,
  "jons-route": routes140,
  "jungle-circuit": routes141,
  "jungle-circuit-rev": routes142,
  "jungle-circuit-reverse-run": routes143,
  "jungle-circuit-run": routes144,
  "jurassic-coast": routes145,
  "kappa-quest": routes146,
  "kappa-quest-reverse": routes147,
  "kaze-kicker": routes148,
  "keith-hill-after-party": routes149,
  knickerbocker: routes150,
  "knickerbocker-reverse": routes151,
  "knights-of-the-roundabout": routes152,
  "la-boucle": routes153,
  "la-reine": routes154,
  "lady-liberty": routes155,
  "laguardia-after-party": routes156,
  "laguardia-loop": routes157,
  "laguardia-loop-reverse": routes158,
  "laps-camera-traction": routes159,
  "lava-legs": routes160,
  "legends-and-lava": routes161,
  "leith-hill-after-party": routes162,
  "libby-hill-after-party": routes163,
  "lightning-lap-run": routes164,
  "loch-loop": routes165,
  "loch-loop-run": routes166,
  "london-8": routes167,
  "london-8-rev": routes168,
  "london-calling": routes169,
  "london-classique": routes170,
  "london-flat": routes171,
  "london-loop": routes172,
  "london-loop-rev": routes173,
  "london-the-prl-full": routes174,
  "london-triple-loops": routes175,
  "london-uprising": routes176,
  "loop-de-loop": routes177,
  "loop-de-loop-de-loop": routes178,
  "loop-de-loop-run": routes179,
  "loopin-lava": routes180,
  loopipelago: routes181,
  "lutece-express": routes182,
  "lutece-express-run": routes183,
  lutscher: routes184,
  "lutscher-ccw": routes185,
  macaron: routes186,
  "makuri-40": routes187,
  "makuri-madness": routes188,
  "makuri-pretzel": routes189,
  "may-field": routes190,
  "mayan-8": routes191,
  "mayan-bridge-loop": routes192,
  "mayan-mash": routes193,
  "mayan-san-remo": routes194,
  "mech-isle-loop": routes195,
  "mech-isle-loop-run": routes196,
  "mech-isle-mayhem": routes197,
  "medio-fondo": routes198,
  "mighty-metropolitan": routes199,
  "miles-of-isles": routes200,
  "molten-momentum": routes201,
  "montmartre-mixer": routes202,
  "mountain-8": routes203,
  "mountain-mash": routes204,
  "mountain-mash-run": routes205,
  "mountain-route": routes206,
  "muir-and-the-mountain": routes207,
  navig8: routes208,
  "neokyo-all-nighter": routes209,
  "neokyo-crit-course": routes210,
  "neon-after-party": routes211,
  "neon-flats": routes212,
  "neon-shore-loop": routes213,
  "new-york-kom-after-party": routes214,
  "no-sleep-till-brooklyn": routes215,
  "ocean-blvd": routes216,
  "ocean-lava-cliffside-loop": routes217,
  "oh-hill-no": routes218,
  "oh-hill-no-run": routes219,
  "one-ride-to-rule-them-all": routes220,
  "out-and-back-again": routes221,
  "outer-scotland": routes222,
  "pacific-pursuit": routes223,
  "paris-pacer": routes224,
  "paris-toujours": routes225,
  "park-perimeter-loop": routes226,
  "park-perimeter-rev": routes227,
  "park-to-peak": routes228,
  "peak-performance": routes229,
  "peaky-pave": routes230,
  "petit-boucle": routes231,
  "petite-douleur": routes232,
  "power-punches": routes233,
  "power-to-the-tower": routes234,
  "prospect-park-loop": routes235,
  "prospect-park-loop-run": routes236,
  "quatch-quest": routes237,
  "queens-highway": routes238,
  "queens-highway-after-party": routes239,
  "queens-highway-run": routes240,
  "radio-rendezvous": routes241,
  "railways-and-rooftops": routes242,
  "red-zone-repeats": routes243,
  "repack-rush": routes244,
  rgv: routes245,
  "richmond-loop-around": routes246,
  "richmond-rollercoaster": routes247,
  "richmond-uci-rev": routes248,
  "rising-empire": routes249,
  "road-to-ruins": routes250,
  "road-to-ruins-rev": routes251,
  "road-to-sky": routes252,
  "road-to-sky-run": routes253,
  "rolling-highlands": routes254,
  "rooftop-rendezvous": routes255,
  "roule-ma-poule": routes256,
  "royal-pump-room-8": routes257,
  "rues-in-rythme": routes258,
  "sacre-bleu": routes259,
  "sacre-trois": routes260,
  "sand-and-sequoias": routes261,
  "scotland-after-party": routes262,
  "scotland-smash": routes263,
  "sea-to-tree": routes264,
  "seafoam-circuit": routes265,
  "seafoam-scamper": routes266,
  "seaside-sprint": routes267,
  "seaside-sprint-run": routes268,
  "serpentine-8": routes269,
  "shisa-shakedown": routes270,
  "shorelines-and-summits": routes271,
  "sleepless-city": routes272,
  snowman: routes273,
  "southern-coast-cruise": routes274,
  spinfinity: routes275,
  "spinfinity-ultra": routes276,
  "spiral-into-the-volcano": routes277,
  "spiral-summit": routes278,
  "spirit-forest": routes279,
  "splash-and-dash": routes280,
  "sprinters-playground": routes281,
  "stay-puft-pursuit": routes282,
  "sugar-cookie": routes283,
  "sukis-playground": routes284,
  "surrey-hills": routes285,
  "tair-dringfa-fechan": routes286,
  "temple-trek": routes287,
  "temple-trek-run": routes288,
  "temples-and-towers": routes289,
  "tempus-fugit": routes290,
  "thats-amore": routes291,
  "the-6-train": routes292,
  "the-6-train-rev": routes293,
  "the-big-ring": routes294,
  "the-classic": routes295,
  "the-classic-run": routes296,
  "the-double-borough": routes297,
  "the-epiloch": routes298,
  "the-fan-flats": routes299,
  "the-greenway": routes300,
  "the-highline": routes301,
  "the-highline-rev": routes302,
  "the-london-pretzel": routes303,
  "the-magnificent-8": routes304,
  "the-mega-pretzel": routes305,
  "the-muckle-yin": routes306,
  "the-pretzel": routes307,
  "the-prl-half": routes308,
  "the-uber-pretzel": routes309,
  "the-watopia-150": routes310,
  "three-little-sisters": routes311,
  "three-musketeers": routes312,
  "three-sisters": routes313,
  "three-sisters-rev": routes314,
  "three-step-sisters": routes315,
  "three-village-loop": routes316,
  "tick-tock": routes317,
  "tides-and-temples": routes318,
  "time-trial": routes319,
  "times-square-circuit": routes320,
  "times-square-circuit-run": routes321,
  "tire-bouchon": routes322,
  "titans-run": routes323,
  "toefield-tornado": routes324,
  "toefield-tornado-run": routes325,
  "tour-of-fire-and-ice": routes326,
  "tour-of-tewit-well": routes327,
  "triple-flat-loops": routes328,
  "triple-twist": routes329,
  "tropic-rush": routes330,
  "turf-n-surf": routes331,
  "twilight-crit": routes332,
  "twilight-harbor": routes333,
  "two-bridges-loop": routes334,
  "two-bridges-loop-run": routes335,
  "two-village-loop": routes336,
  urumaze: routes337,
  "valley-to-mountaintop": routes338,
  "ven-10": routes339,
  "ven-10-run": routes340,
  "ven-top": routes341,
  "volcano-circuit": routes342,
  "volcano-circuit-ccw": routes343,
  "volcano-circuit-ccw-run": routes344,
  "volcano-circuit-run": routes345,
  "volcano-climb": routes346,
  "volcano-climb-after-party": routes347,
  "volcano-flat": routes348,
  "volcano-flat-rev": routes349,
  "volcano-flat-run": routes350,
  "waisted-8": routes351,
  "wandering-flats": routes352,
  "watopias-waistband": routes353,
  "watt-goes-up-must-come-down": routes354,
  "watts-of-the-wild": routes355,
  "watts-the-limit": routes356,
  "wbr-climbing-series": routes357,
  "what-yumezi-were-lost": routes358,
  "whole-lotta-lava": routes359,
  "whole-lotta-lava-run": routes360,
  "yorkshire-double-loop": routes361,
  "yumezi-grit": routes362,
  "zg25-climb-champs": routes363,
  "zg25-queen": routes364,
  "zwift-games-2024-epic": routes365,
};
import { altitude as segments0 } from "./segments/23rd-st.js";
import { altitude as segments1 } from "./segments/23rd-st-rev.js";
import { altitude as segments2 } from "./segments/acropolis-sprint.js";
import { altitude as segments3 } from "./segments/acropolis-sprint-rev.js";
import { altitude as segments4 } from "./segments/alley-sprint.js";
import { altitude as segments5 } from "./segments/alley-sprint-rev.js";
import { altitude as segments6 } from "./segments/alpe-du-zwift.js";
import { altitude as segments7 } from "./segments/aqueduc-kom.js";
import { altitude as segments8 } from "./segments/aqueduc-kom-rev.js";
import { altitude as segments9 } from "./segments/ballon-sprint.js";
import { altitude as segments10 } from "./segments/ballon-sprint-rev.js";
import { altitude as segments11 } from "./segments/boardwalk-sprint.js";
import { altitude as segments12 } from "./segments/boardwalk-sprint-rev.js";
import { altitude as segments13 } from "./segments/bologna-tt.js";
import { altitude as segments14 } from "./segments/box-hill.js";
import { altitude as segments15 } from "./segments/breakaway-brae.js";
import { altitude as segments16 } from "./segments/breakaway-brae-rev.js";
import { altitude as segments17 } from "./segments/broad-st.js";
import { altitude as segments18 } from "./segments/broad-st-rev.js";
import { altitude as segments19 } from "./segments/brooklyn-bridge-kom.js";
import { altitude as segments20 } from "./segments/caldera-cruiser.js";
import { altitude as segments21 } from "./segments/caldera-cruiser-rev.js";
import { altitude as segments22 } from "./segments/castle-kom.js";
import { altitude as segments23 } from "./segments/castle-park-sprint.js";
import { altitude as segments24 } from "./segments/castle-park-sprint-rev.js";
import { altitude as segments25 } from "./segments/center-sprint.js";
import { altitude as segments26 } from "./segments/center-sprint-rev.js";
import { altitude as segments27 } from "./segments/central-park-loop-rev.js";
import { altitude as segments28 } from "./segments/champions-sprint.js";
import { altitude as segments29 } from "./segments/champs-elysees.js";
import { altitude as segments30 } from "./segments/champs-elysees-rev.js";
import { altitude as segments31 } from "./segments/country-sprint-rev.js";
import { altitude as segments32 } from "./segments/crit-city.js";
import { altitude as segments33 } from "./segments/crit-city-rev.js";
import { altitude as segments34 } from "./segments/eglise-sprint.js";
import { altitude as segments35 } from "./segments/epic-kom.js";
import { altitude as segments36 } from "./segments/epic-kom-rev.js";
import { altitude as segments37 } from "./segments/fox-hill.js";
import { altitude as segments38 } from "./segments/fuego-flats.js";
import { altitude as segments39 } from "./segments/fuego-flats-rev.js";
import { altitude as segments40 } from "./segments/hilly-loop.js";
import { altitude as segments41 } from "./segments/hilly-loop-rev.js";
import { altitude as segments42 } from "./segments/innsbruck-kom.js";
import { altitude as segments43 } from "./segments/innsbruck-kom-rev.js";
import { altitude as segments44 } from "./segments/innsbruck-sprint.js";
import { altitude as segments45 } from "./segments/innsbruck-sprint-rev.js";
import { altitude as segments46 } from "./segments/innsbruck-uci-lap.js";
import { altitude as segments47 } from "./segments/itza-kom.js";
import { altitude as segments48 } from "./segments/jarvis-kom.js";
import { altitude as segments49 } from "./segments/jarvis-kom-rev.js";
import { altitude as segments50 } from "./segments/jarvis-lap.js";
import { altitude as segments51 } from "./segments/jarvis-lap-rev.js";
import { altitude as segments52 } from "./segments/jarvis-sprint.js";
import { altitude as segments53 } from "./segments/jarvis-sprint-rev.js";
import { altitude as segments54 } from "./segments/jungle-loop.js";
import { altitude as segments55 } from "./segments/jungle-loop-rev.js";
import { altitude as segments56 } from "./segments/keith-hill.js";
import { altitude as segments57 } from "./segments/leith-hill.js";
import { altitude as segments58 } from "./segments/lightning-lap.js";
import { altitude as segments59 } from "./segments/lightning-lap-rev.js";
import { altitude as segments60 } from "./segments/london-loop.js";
import { altitude as segments61 } from "./segments/london-sprint.js";
import { altitude as segments62 } from "./segments/london-sprint-rev.js";
import { altitude as segments63 } from "./segments/lutece-sprint.js";
import { altitude as segments64 } from "./segments/lutece-sprint-rev.js";
import { altitude as segments65 } from "./segments/manhattan-sprint.js";
import { altitude as segments66 } from "./segments/manhattan-sprint-rev.js";
import { altitude as segments67 } from "./segments/marina-sprint.js";
import { altitude as segments68 } from "./segments/marina-sprint-rev.js";
import { altitude as segments69 } from "./segments/mayan-mountainside-kom.js";
import { altitude as segments70 } from "./segments/monceau-sprint.js";
import { altitude as segments71 } from "./segments/montmartre-kom.js";
import { altitude as segments72 } from "./segments/new-york-kom.js";
import { altitude as segments73 } from "./segments/new-york-kom-rev.js";
import { altitude as segments74 } from "./segments/new-york-sprint.js";
import { altitude as segments75 } from "./segments/new-york-sprint-rev.js";
import { altitude as segments76 } from "./segments/pave-sprint.js";
import { altitude as segments77 } from "./segments/pave-sprint-rev.js";
import { altitude as segments78 } from "./segments/petit-kom.js";
import { altitude as segments79 } from "./segments/prime.js";
import { altitude as segments80 } from "./segments/prime-rev.js";
import { altitude as segments81 } from "./segments/radio-tower-kom.js";
import { altitude as segments82 } from "./segments/railway-sprint.js";
import { altitude as segments83 } from "./segments/richmond-kom.js";
import { altitude as segments84 } from "./segments/richmond-kom-rev.js";
import { altitude as segments85 } from "./segments/richmond-sprint.js";
import { altitude as segments86 } from "./segments/richmond-sprint-rev.js";
import { altitude as segments87 } from "./segments/richmond-uci-course.js";
import { altitude as segments88 } from "./segments/rooftop-kom.js";
import { altitude as segments89 } from "./segments/sasquatch-sprint.js";
import { altitude as segments90 } from "./segments/sasquatch-sprint-rev.js";
import { altitude as segments91 } from "./segments/seafoam-circuit-rev.js";
import { altitude as segments92 } from "./segments/sgurr-summit-north.js";
import { altitude as segments93 } from "./segments/sgurr-summit-south.js";
import { altitude as segments94 } from "./segments/shisa-sprint.js";
import { altitude as segments95 } from "./segments/shisa-sprint-rev.js";
import { altitude as segments96 } from "./segments/stoneway-sprint.js";
import { altitude as segments97 } from "./segments/stoneway-sprint-rev.js";
import { altitude as segments98 } from "./segments/sunset-sprint.js";
import { altitude as segments99 } from "./segments/sunset-sprint-rev.js";
import { altitude as segments100 } from "./segments/tchou-tchou-sprint.js";
import { altitude as segments101 } from "./segments/temple-kom-from-castle-side.js";
import { altitude as segments102 } from "./segments/temple-kom-from-fishing-village-side.js";
import { altitude as segments103 } from "./segments/the-clyde-kicker.js";
import { altitude as segments104 } from "./segments/the-grade-kom.js";
import { altitude as segments105 } from "./segments/the-hill-kom.js";
import { altitude as segments106 } from "./segments/the-peristyle-sprint.js";
import { altitude as segments107 } from "./segments/the-peristyle-sprint-rev.js";
import { altitude as segments108 } from "./segments/tidepool-sprint.js";
import { altitude as segments109 } from "./segments/tidepool-sprint-rev.js";
import { altitude as segments110 } from "./segments/titans-grove-kom.js";
import { altitude as segments111 } from "./segments/titans-grove-kom-rev.js";
import { altitude as segments112 } from "./segments/tower-sprint.js";
import { altitude as segments113 } from "./segments/tower-sprint-rev.js";
import { altitude as segments114 } from "./segments/ventoux-kom.js";
import { altitude as segments115 } from "./segments/village-sprint.js";
import { altitude as segments116 } from "./segments/village-sprint-rev.js";
import { altitude as segments117 } from "./segments/volcano-circuit.js";
import { altitude as segments118 } from "./segments/volcano-circuit-rev.js";
import { altitude as segments119 } from "./segments/volcano-kom.js";
import { altitude as segments120 } from "./segments/watopia-sprint.js";
import { altitude as segments121 } from "./segments/watopia-sprint-rev.js";
import { altitude as segments122 } from "./segments/woodland-sprint.js";
import { altitude as segments123 } from "./segments/woodland-sprint-rev.js";
import { altitude as segments124 } from "./segments/yorkshire-kom.js";
import { altitude as segments125 } from "./segments/yorkshire-kom-rev.js";
import { altitude as segments126 } from "./segments/yorkshire-sprint.js";
import { altitude as segments127 } from "./segments/yorkshire-sprint-rev.js";
import { altitude as segments128 } from "./segments/zwift-kom.js";
import { altitude as segments129 } from "./segments/zwift-kom-rev.js";
export const segments: Readonly<
  Record<string, StreamData["altitude"] | undefined>
> = {
  "23rd-st": segments0,
  "23rd-st-rev": segments1,
  "acropolis-sprint": segments2,
  "acropolis-sprint-rev": segments3,
  "alley-sprint": segments4,
  "alley-sprint-rev": segments5,
  "alpe-du-zwift": segments6,
  "aqueduc-kom": segments7,
  "aqueduc-kom-rev": segments8,
  "ballon-sprint": segments9,
  "ballon-sprint-rev": segments10,
  "boardwalk-sprint": segments11,
  "boardwalk-sprint-rev": segments12,
  "bologna-tt": segments13,
  "box-hill": segments14,
  "breakaway-brae": segments15,
  "breakaway-brae-rev": segments16,
  "broad-st": segments17,
  "broad-st-rev": segments18,
  "brooklyn-bridge-kom": segments19,
  "caldera-cruiser": segments20,
  "caldera-cruiser-rev": segments21,
  "castle-kom": segments22,
  "castle-park-sprint": segments23,
  "castle-park-sprint-rev": segments24,
  "center-sprint": segments25,
  "center-sprint-rev": segments26,
  "central-park-loop-rev": segments27,
  "champions-sprint": segments28,
  "champs-elysees": segments29,
  "champs-elysees-rev": segments30,
  "country-sprint-rev": segments31,
  "crit-city": segments32,
  "crit-city-rev": segments33,
  "eglise-sprint": segments34,
  "epic-kom": segments35,
  "epic-kom-rev": segments36,
  "fox-hill": segments37,
  "fuego-flats": segments38,
  "fuego-flats-rev": segments39,
  "hilly-loop": segments40,
  "hilly-loop-rev": segments41,
  "innsbruck-kom": segments42,
  "innsbruck-kom-rev": segments43,
  "innsbruck-sprint": segments44,
  "innsbruck-sprint-rev": segments45,
  "innsbruck-uci-lap": segments46,
  "itza-kom": segments47,
  "jarvis-kom": segments48,
  "jarvis-kom-rev": segments49,
  "jarvis-lap": segments50,
  "jarvis-lap-rev": segments51,
  "jarvis-sprint": segments52,
  "jarvis-sprint-rev": segments53,
  "jungle-loop": segments54,
  "jungle-loop-rev": segments55,
  "keith-hill": segments56,
  "leith-hill": segments57,
  "lightning-lap": segments58,
  "lightning-lap-rev": segments59,
  "london-loop": segments60,
  "london-sprint": segments61,
  "london-sprint-rev": segments62,
  "lutece-sprint": segments63,
  "lutece-sprint-rev": segments64,
  "manhattan-sprint": segments65,
  "manhattan-sprint-rev": segments66,
  "marina-sprint": segments67,
  "marina-sprint-rev": segments68,
  "mayan-mountainside-kom": segments69,
  "monceau-sprint": segments70,
  "montmartre-kom": segments71,
  "new-york-kom": segments72,
  "new-york-kom-rev": segments73,
  "new-york-sprint": segments74,
  "new-york-sprint-rev": segments75,
  "pave-sprint": segments76,
  "pave-sprint-rev": segments77,
  "petit-kom": segments78,
  prime: segments79,
  "prime-rev": segments80,
  "radio-tower-kom": segments81,
  "railway-sprint": segments82,
  "richmond-kom": segments83,
  "richmond-kom-rev": segments84,
  "richmond-sprint": segments85,
  "richmond-sprint-rev": segments86,
  "richmond-uci-course": segments87,
  "rooftop-kom": segments88,
  "sasquatch-sprint": segments89,
  "sasquatch-sprint-rev": segments90,
  "seafoam-circuit-rev": segments91,
  "sgurr-summit-north": segments92,
  "sgurr-summit-south": segments93,
  "shisa-sprint": segments94,
  "shisa-sprint-rev": segments95,
  "stoneway-sprint": segments96,
  "stoneway-sprint-rev": segments97,
  "sunset-sprint": segments98,
  "sunset-sprint-rev": segments99,
  "tchou-tchou-sprint": segments100,
  "temple-kom-from-castle-side": segments101,
  "temple-kom-from-fishing-village-side": segments102,
  "the-clyde-kicker": segments103,
  "the-grade-kom": segments104,
  "the-hill-kom": segments105,
  "the-peristyle-sprint": segments106,
  "the-peristyle-sprint-rev": segments107,
  "tidepool-sprint": segments108,
  "tidepool-sprint-rev": segments109,
  "titans-grove-kom": segments110,
  "titans-grove-kom-rev": segments111,
  "tower-sprint": segments112,
  "tower-sprint-rev": segments113,
  "ventoux-kom": segments114,
  "village-sprint": segments115,
  "village-sprint-rev": segments116,
  "volcano-circuit": segments117,
  "volcano-circuit-rev": segments118,
  "volcano-kom": segments119,
  "watopia-sprint": segments120,
  "watopia-sprint-rev": segments121,
  "woodland-sprint": segments122,
  "woodland-sprint-rev": segments123,
  "yorkshire-kom": segments124,
  "yorkshire-kom-rev": segments125,
  "yorkshire-sprint": segments126,
  "yorkshire-sprint-rev": segments127,
  "zwift-kom": segments128,
  "zwift-kom-rev": segments129,
};
