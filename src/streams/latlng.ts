import type { StreamData } from "./types.js";
import { latlng as routes0 } from "./routes/1-x-3-min-lightning-lap.js";
import { latlng as routes1 } from "./routes/1-x-4-min-lightning-lap.js";
import { latlng as routes2 } from "./routes/2015-uci-worlds-course.js";
import { latlng as routes3 } from "./routes/2018-uci-worlds-course-short-lap.js";
import { latlng as routes4 } from "./routes/2022-bambino-fondo.js";
import { latlng as routes5 } from "./routes/2022-cycling-esports-world-championships-route.js";
import { latlng as routes6 } from "./routes/2022-gran-fondo.js";
import { latlng as routes7 } from "./routes/2022-medio-fondo.js";
import { latlng as routes8 } from "./routes/2023-continental-qualifiers.js";
import { latlng as routes9 } from "./routes/3-x-3-min-lightning-laps.js";
import { latlng as routes10 } from "./routes/4-x-4-min-lightning-laps.js";
import { latlng as routes11 } from "./routes/5k-loop.js";
import { latlng as routes12 } from "./routes/6-x-4-min-lightning-laps.js";
import { latlng as routes13 } from "./routes/accelerate-to-elevate.js";
import { latlng as routes14 } from "./routes/achterbahn.js";
import { latlng as routes15 } from "./routes/astoria-line-8.js";
import { latlng as routes16 } from "./routes/avon-flyer.js";
import { latlng as routes17 } from "./routes/avon-flyer-run.js";
import { latlng as routes18 } from "./routes/bambino-fondo.js";
import { latlng as routes19 } from "./routes/beach-island-loop.js";
import { latlng as routes20 } from "./routes/beach-island-loop-run.js";
import { latlng as routes21 } from "./routes/bell-lap.js";
import { latlng as routes22 } from "./routes/better-lap-than-never.js";
import { latlng as routes23 } from "./routes/big-flat-8.js";
import { latlng as routes24 } from "./routes/big-foot-hills.js";
import { latlng as routes25 } from "./routes/big-loop.js";
import { latlng as routes26 } from "./routes/big-loop-rev.js";
import { latlng as routes27 } from "./routes/bigger-loop.js";
import { latlng as routes28 } from "./routes/bon-voyage.js";
import { latlng as routes29 } from "./routes/braek-fast-crits-and-grits.js";
import { latlng as routes30 } from "./routes/bridges-and-boardwalks.js";
import { latlng as routes31 } from "./routes/caldera-coaster.js";
import { latlng as routes32 } from "./routes/california-dreamin.js";
import { latlng as routes33 } from "./routes/california-roll.js";
import { latlng as routes34 } from "./routes/canopies-and-coastlines.js";
import { latlng as routes35 } from "./routes/casse-pattes.js";
import { latlng as routes36 } from "./routes/castle-crit.js";
import { latlng as routes37 } from "./routes/castle-crit-run.js";
import { latlng as routes38 } from "./routes/castle-to-castle.js";
import { latlng as routes39 } from "./routes/chain-chomper.js";
import { latlng as routes40 } from "./routes/champs-elysees.js";
import { latlng as routes41 } from "./routes/champs-elysees-run.js";
import { latlng as routes42 } from "./routes/chasing-the-sun.js";
import { latlng as routes43 } from "./routes/chili-pepper.js";
import { latlng as routes44 } from "./routes/cirque-du-suffer.js";
import { latlng as routes45 } from "./routes/city-and-the-sgurr.js";
import { latlng as routes46 } from "./routes/classique-rev.js";
import { latlng as routes47 } from "./routes/climb-control.js";
import { latlng as routes48 } from "./routes/climbers-gambit.js";
import { latlng as routes49 } from "./routes/coast-crusher.js";
import { latlng as routes50 } from "./routes/coast-to-coast.js";
import { latlng as routes51 } from "./routes/coastal-crown-loop.js";
import { latlng as routes52 } from "./routes/cobbled-climbs.js";
import { latlng as routes53 } from "./routes/cobbled-climbs-rev.js";
import { latlng as routes54 } from "./routes/cobbled-climbs-run.js";
import { latlng as routes55 } from "./routes/cobbled-crown.js";
import { latlng as routes56 } from "./routes/couch-to-sky-k.js";
import { latlng as routes57 } from "./routes/country-to-coastal.js";
import { latlng as routes58 } from "./routes/countryside-tour.js";
import { latlng as routes59 } from "./routes/crepe-escape.js";
import { latlng as routes60 } from "./routes/crit-cross.js";
import { latlng as routes61 } from "./routes/croissant.js";
import { latlng as routes62 } from "./routes/danger-noodle.js";
import { latlng as routes63 } from "./routes/deca-dash.js";
import { latlng as routes64 } from "./routes/double-espresso.js";
import { latlng as routes65 } from "./routes/double-parked.js";
import { latlng as routes66 } from "./routes/double-span-spin.js";
import { latlng as routes67 } from "./routes/douce-france.js";
import { latlng as routes68 } from "./routes/downtown-dolphin.js";
import { latlng as routes69 } from "./routes/downtown-eruoption.js";
import { latlng as routes70 } from "./routes/downtown-titans.js";
import { latlng as routes71 } from "./routes/duchy-estate.js";
import { latlng as routes72 } from "./routes/dun-dash.js";
import { latlng as routes73 } from "./routes/dust-in-the-wind.js";
import { latlng as routes74 } from "./routes/eastern-eight.js";
import { latlng as routes75 } from "./routes/electric-break.js";
import { latlng as routes76 } from "./routes/electric-loop.js";
import { latlng as routes77 } from "./routes/elevation-evaluation.js";
import { latlng as routes78 } from "./routes/empire-elevation.js";
import { latlng as routes79 } from "./routes/epic-run.js";
import { latlng as routes80 } from "./routes/everything-bagel.js";
import { latlng as routes81 } from "./routes/farmland-loop.js";
import { latlng as routes82 } from "./routes/figure-8.js";
import { latlng as routes83 } from "./routes/figure-8-reverse.js";
import { latlng as routes84 } from "./routes/fine-and-sandy.js";
import { latlng as routes85 } from "./routes/flat-irons.js";
import { latlng as routes86 } from "./routes/flat-out-fast.js";
import { latlng as routes87 } from "./routes/flat-route.js";
import { latlng as routes88 } from "./routes/flat-route-rev.js";
import { latlng as routes89 } from "./routes/flat-route-run.js";
import { latlng as routes90 } from "./routes/flatland-loop.js";
import { latlng as routes91 } from "./routes/four-foalsmen.js";
import { latlng as routes92 } from "./routes/four-horsemen.js";
import { latlng as routes93 } from "./routes/france-classic-fondo.js";
import { latlng as routes94 } from "./routes/fuhgeddaboudit.js";
import { latlng as routes95 } from "./routes/gentil-8.js";
import { latlng as routes96 } from "./routes/glasgow-crit-circuit.js";
import { latlng as routes97 } from "./routes/glasgow-crit-circuit-run.js";
import { latlng as routes98 } from "./routes/glasgow-crit-six.js";
import { latlng as routes99 } from "./routes/glasgow-reverse.js";
import { latlng as routes100 } from "./routes/glyph-heights.js";
import { latlng as routes101 } from "./routes/going-coastal.js";
import { latlng as routes102 } from "./routes/going-coastal-run.js";
import { latlng as routes103 } from "./routes/gotham-grind.js";
import { latlng as routes104 } from "./routes/gotham-grind-rev.js";
import { latlng as routes105 } from "./routes/gran-fondo.js";
import { latlng as routes106 } from "./routes/grand-central-circuit.js";
import { latlng as routes107 } from "./routes/grand-central-circuit-rev.js";
import { latlng as routes108 } from "./routes/greater-london-8.js";
import { latlng as routes109 } from "./routes/greater-london-flat.js";
import { latlng as routes110 } from "./routes/greater-london-loop.js";
import { latlng as routes111 } from "./routes/greater-london-loop-rev.js";
import { latlng as routes112 } from "./routes/greatest-london-flat.js";
import { latlng as routes113 } from "./routes/greatest-london-loop.js";
import { latlng as routes114 } from "./routes/greatest-london-loop-rev.js";
import { latlng as routes115 } from "./routes/green-to-screen.js";
import { latlng as routes116 } from "./routes/handful-of-gravel.js";
import { latlng as routes117 } from "./routes/harrogate-circuit.js";
import { latlng as routes118 } from "./routes/harrogate-circuit-rev.js";
import { latlng as routes119 } from "./routes/heart-of-montmartre.js";
import { latlng as routes120 } from "./routes/hell-of-the-north.js";
import { latlng as routes121 } from "./routes/hilltop-hustle-run.js";
import { latlng as routes122 } from "./routes/hilly-route.js";
import { latlng as routes123 } from "./routes/hilly-route-rev.js";
import { latlng as routes124 } from "./routes/hilly-route-rev-run.js";
import { latlng as routes125 } from "./routes/hot-laps.js";
import { latlng as routes126 } from "./routes/hudson-hustle.js";
import { latlng as routes127 } from "./routes/innsbruck-kom-after-party.js";
import { latlng as routes128 } from "./routes/innsbruckring.js";
import { latlng as routes129 } from "./routes/island-hopper.js";
import { latlng as routes130 } from "./routes/island-interlude.js";
import { latlng as routes131 } from "./routes/island-outskirts.js";
import { latlng as routes132 } from "./routes/issendorf-express.js";
import { latlng as routes133 } from "./routes/italian-villas-circuit.js";
import { latlng as routes134 } from "./routes/its-a-bit-sgurry.js";
import { latlng as routes135 } from "./routes/its-really-sgurry.js";
import { latlng as routes136 } from "./routes/itza-climb-finish.js";
import { latlng as routes137 } from "./routes/itza-party.js";
import { latlng as routes138 } from "./routes/jarvis-seaside-sprint.js";
import { latlng as routes139 } from "./routes/jons-route.js";
import { latlng as routes140 } from "./routes/jungle-circuit.js";
import { latlng as routes141 } from "./routes/jungle-circuit-rev.js";
import { latlng as routes142 } from "./routes/jungle-circuit-reverse-run.js";
import { latlng as routes143 } from "./routes/jungle-circuit-run.js";
import { latlng as routes144 } from "./routes/jurassic-coast.js";
import { latlng as routes145 } from "./routes/kappa-quest.js";
import { latlng as routes146 } from "./routes/kappa-quest-reverse.js";
import { latlng as routes147 } from "./routes/kaze-kicker.js";
import { latlng as routes148 } from "./routes/keith-hill-after-party.js";
import { latlng as routes149 } from "./routes/knickerbocker.js";
import { latlng as routes150 } from "./routes/knickerbocker-reverse.js";
import { latlng as routes151 } from "./routes/knights-of-the-roundabout.js";
import { latlng as routes152 } from "./routes/la-boucle.js";
import { latlng as routes153 } from "./routes/la-reine.js";
import { latlng as routes154 } from "./routes/lady-liberty.js";
import { latlng as routes155 } from "./routes/laguardia-after-party.js";
import { latlng as routes156 } from "./routes/laguardia-loop.js";
import { latlng as routes157 } from "./routes/laguardia-loop-reverse.js";
import { latlng as routes158 } from "./routes/laps-camera-traction.js";
import { latlng as routes159 } from "./routes/lava-legs.js";
import { latlng as routes160 } from "./routes/legends-and-lava.js";
import { latlng as routes161 } from "./routes/leith-hill-after-party.js";
import { latlng as routes162 } from "./routes/libby-hill-after-party.js";
import { latlng as routes163 } from "./routes/lightning-lap-run.js";
import { latlng as routes164 } from "./routes/loch-loop.js";
import { latlng as routes165 } from "./routes/loch-loop-run.js";
import { latlng as routes166 } from "./routes/london-8.js";
import { latlng as routes167 } from "./routes/london-8-rev.js";
import { latlng as routes168 } from "./routes/london-calling.js";
import { latlng as routes169 } from "./routes/london-classique.js";
import { latlng as routes170 } from "./routes/london-flat.js";
import { latlng as routes171 } from "./routes/london-loop.js";
import { latlng as routes172 } from "./routes/london-loop-rev.js";
import { latlng as routes173 } from "./routes/london-the-prl-full.js";
import { latlng as routes174 } from "./routes/london-triple-loops.js";
import { latlng as routes175 } from "./routes/london-uprising.js";
import { latlng as routes176 } from "./routes/loop-de-loop.js";
import { latlng as routes177 } from "./routes/loop-de-loop-de-loop.js";
import { latlng as routes178 } from "./routes/loop-de-loop-run.js";
import { latlng as routes179 } from "./routes/loopin-lava.js";
import { latlng as routes180 } from "./routes/loopipelago.js";
import { latlng as routes181 } from "./routes/lutece-express.js";
import { latlng as routes182 } from "./routes/lutece-express-run.js";
import { latlng as routes183 } from "./routes/lutscher.js";
import { latlng as routes184 } from "./routes/lutscher-ccw.js";
import { latlng as routes185 } from "./routes/macaron.js";
import { latlng as routes186 } from "./routes/makuri-40.js";
import { latlng as routes187 } from "./routes/makuri-madness.js";
import { latlng as routes188 } from "./routes/makuri-pretzel.js";
import { latlng as routes189 } from "./routes/may-field.js";
import { latlng as routes190 } from "./routes/mayan-8.js";
import { latlng as routes191 } from "./routes/mayan-bridge-loop.js";
import { latlng as routes192 } from "./routes/mayan-mash.js";
import { latlng as routes193 } from "./routes/mayan-san-remo.js";
import { latlng as routes194 } from "./routes/mech-isle-loop.js";
import { latlng as routes195 } from "./routes/mech-isle-loop-run.js";
import { latlng as routes196 } from "./routes/mech-isle-mayhem.js";
import { latlng as routes197 } from "./routes/medio-fondo.js";
import { latlng as routes198 } from "./routes/mighty-metropolitan.js";
import { latlng as routes199 } from "./routes/miles-of-isles.js";
import { latlng as routes200 } from "./routes/molten-momentum.js";
import { latlng as routes201 } from "./routes/montmartre-mixer.js";
import { latlng as routes202 } from "./routes/mountain-8.js";
import { latlng as routes203 } from "./routes/mountain-mash.js";
import { latlng as routes204 } from "./routes/mountain-mash-run.js";
import { latlng as routes205 } from "./routes/mountain-route.js";
import { latlng as routes206 } from "./routes/muir-and-the-mountain.js";
import { latlng as routes207 } from "./routes/navig8.js";
import { latlng as routes208 } from "./routes/neokyo-all-nighter.js";
import { latlng as routes209 } from "./routes/neokyo-crit-course.js";
import { latlng as routes210 } from "./routes/neon-after-party.js";
import { latlng as routes211 } from "./routes/neon-flats.js";
import { latlng as routes212 } from "./routes/neon-shore-loop.js";
import { latlng as routes213 } from "./routes/new-york-kom-after-party.js";
import { latlng as routes214 } from "./routes/no-sleep-till-brooklyn.js";
import { latlng as routes215 } from "./routes/ocean-blvd.js";
import { latlng as routes216 } from "./routes/ocean-lava-cliffside-loop.js";
import { latlng as routes217 } from "./routes/oh-hill-no.js";
import { latlng as routes218 } from "./routes/oh-hill-no-run.js";
import { latlng as routes219 } from "./routes/one-ride-to-rule-them-all.js";
import { latlng as routes220 } from "./routes/out-and-back-again.js";
import { latlng as routes221 } from "./routes/outer-scotland.js";
import { latlng as routes222 } from "./routes/pacific-pursuit.js";
import { latlng as routes223 } from "./routes/paris-pacer.js";
import { latlng as routes224 } from "./routes/paris-toujours.js";
import { latlng as routes225 } from "./routes/park-perimeter-loop.js";
import { latlng as routes226 } from "./routes/park-perimeter-rev.js";
import { latlng as routes227 } from "./routes/park-to-peak.js";
import { latlng as routes228 } from "./routes/peak-performance.js";
import { latlng as routes229 } from "./routes/peaky-pave.js";
import { latlng as routes230 } from "./routes/petit-boucle.js";
import { latlng as routes231 } from "./routes/petite-douleur.js";
import { latlng as routes232 } from "./routes/power-punches.js";
import { latlng as routes233 } from "./routes/power-to-the-tower.js";
import { latlng as routes234 } from "./routes/prospect-park-loop.js";
import { latlng as routes235 } from "./routes/prospect-park-loop-run.js";
import { latlng as routes236 } from "./routes/quatch-quest.js";
import { latlng as routes237 } from "./routes/queens-highway.js";
import { latlng as routes238 } from "./routes/queens-highway-after-party.js";
import { latlng as routes239 } from "./routes/queens-highway-run.js";
import { latlng as routes240 } from "./routes/radio-rendezvous.js";
import { latlng as routes241 } from "./routes/railways-and-rooftops.js";
import { latlng as routes242 } from "./routes/red-zone-repeats.js";
import { latlng as routes243 } from "./routes/repack-rush.js";
import { latlng as routes244 } from "./routes/rgv.js";
import { latlng as routes245 } from "./routes/richmond-loop-around.js";
import { latlng as routes246 } from "./routes/richmond-rollercoaster.js";
import { latlng as routes247 } from "./routes/richmond-uci-rev.js";
import { latlng as routes248 } from "./routes/rising-empire.js";
import { latlng as routes249 } from "./routes/road-to-ruins.js";
import { latlng as routes250 } from "./routes/road-to-ruins-rev.js";
import { latlng as routes251 } from "./routes/road-to-sky.js";
import { latlng as routes252 } from "./routes/road-to-sky-run.js";
import { latlng as routes253 } from "./routes/rolling-highlands.js";
import { latlng as routes254 } from "./routes/rooftop-rendezvous.js";
import { latlng as routes255 } from "./routes/roule-ma-poule.js";
import { latlng as routes256 } from "./routes/royal-pump-room-8.js";
import { latlng as routes257 } from "./routes/rues-in-rythme.js";
import { latlng as routes258 } from "./routes/sacre-bleu.js";
import { latlng as routes259 } from "./routes/sacre-trois.js";
import { latlng as routes260 } from "./routes/sand-and-sequoias.js";
import { latlng as routes261 } from "./routes/scotland-after-party.js";
import { latlng as routes262 } from "./routes/scotland-smash.js";
import { latlng as routes263 } from "./routes/sea-to-tree.js";
import { latlng as routes264 } from "./routes/seafoam-circuit.js";
import { latlng as routes265 } from "./routes/seafoam-scamper.js";
import { latlng as routes266 } from "./routes/seaside-sprint.js";
import { latlng as routes267 } from "./routes/seaside-sprint-run.js";
import { latlng as routes268 } from "./routes/serpentine-8.js";
import { latlng as routes269 } from "./routes/shisa-shakedown.js";
import { latlng as routes270 } from "./routes/shorelines-and-summits.js";
import { latlng as routes271 } from "./routes/sleepless-city.js";
import { latlng as routes272 } from "./routes/snowman.js";
import { latlng as routes273 } from "./routes/southern-coast-cruise.js";
import { latlng as routes274 } from "./routes/spinfinity.js";
import { latlng as routes275 } from "./routes/spinfinity-ultra.js";
import { latlng as routes276 } from "./routes/spiral-into-the-volcano.js";
import { latlng as routes277 } from "./routes/spiral-summit.js";
import { latlng as routes278 } from "./routes/spirit-forest.js";
import { latlng as routes279 } from "./routes/splash-and-dash.js";
import { latlng as routes280 } from "./routes/sprinters-playground.js";
import { latlng as routes281 } from "./routes/stay-puft-pursuit.js";
import { latlng as routes282 } from "./routes/sugar-cookie.js";
import { latlng as routes283 } from "./routes/sukis-playground.js";
import { latlng as routes284 } from "./routes/surrey-hills.js";
import { latlng as routes285 } from "./routes/tair-dringfa-fechan.js";
import { latlng as routes286 } from "./routes/temple-trek.js";
import { latlng as routes287 } from "./routes/temple-trek-run.js";
import { latlng as routes288 } from "./routes/temples-and-towers.js";
import { latlng as routes289 } from "./routes/tempus-fugit.js";
import { latlng as routes290 } from "./routes/thats-amore.js";
import { latlng as routes291 } from "./routes/the-6-train.js";
import { latlng as routes292 } from "./routes/the-6-train-rev.js";
import { latlng as routes293 } from "./routes/the-big-ring.js";
import { latlng as routes294 } from "./routes/the-classic.js";
import { latlng as routes295 } from "./routes/the-classic-run.js";
import { latlng as routes296 } from "./routes/the-double-borough.js";
import { latlng as routes297 } from "./routes/the-epiloch.js";
import { latlng as routes298 } from "./routes/the-fan-flats.js";
import { latlng as routes299 } from "./routes/the-greenway.js";
import { latlng as routes300 } from "./routes/the-highline.js";
import { latlng as routes301 } from "./routes/the-highline-rev.js";
import { latlng as routes302 } from "./routes/the-london-pretzel.js";
import { latlng as routes303 } from "./routes/the-magnificent-8.js";
import { latlng as routes304 } from "./routes/the-mega-pretzel.js";
import { latlng as routes305 } from "./routes/the-muckle-yin.js";
import { latlng as routes306 } from "./routes/the-pretzel.js";
import { latlng as routes307 } from "./routes/the-prl-half.js";
import { latlng as routes308 } from "./routes/the-uber-pretzel.js";
import { latlng as routes309 } from "./routes/the-watopia-150.js";
import { latlng as routes310 } from "./routes/three-little-sisters.js";
import { latlng as routes311 } from "./routes/three-musketeers.js";
import { latlng as routes312 } from "./routes/three-sisters.js";
import { latlng as routes313 } from "./routes/three-sisters-rev.js";
import { latlng as routes314 } from "./routes/three-step-sisters.js";
import { latlng as routes315 } from "./routes/three-village-loop.js";
import { latlng as routes316 } from "./routes/tick-tock.js";
import { latlng as routes317 } from "./routes/tides-and-temples.js";
import { latlng as routes318 } from "./routes/time-trial.js";
import { latlng as routes319 } from "./routes/times-square-circuit.js";
import { latlng as routes320 } from "./routes/times-square-circuit-run.js";
import { latlng as routes321 } from "./routes/tire-bouchon.js";
import { latlng as routes322 } from "./routes/titans-run.js";
import { latlng as routes323 } from "./routes/toefield-tornado.js";
import { latlng as routes324 } from "./routes/toefield-tornado-run.js";
import { latlng as routes325 } from "./routes/tour-of-fire-and-ice.js";
import { latlng as routes326 } from "./routes/tour-of-tewit-well.js";
import { latlng as routes327 } from "./routes/triple-flat-loops.js";
import { latlng as routes328 } from "./routes/triple-twist.js";
import { latlng as routes329 } from "./routes/tropic-rush.js";
import { latlng as routes330 } from "./routes/turf-n-surf.js";
import { latlng as routes331 } from "./routes/twilight-crit.js";
import { latlng as routes332 } from "./routes/twilight-harbor.js";
import { latlng as routes333 } from "./routes/two-bridges-loop.js";
import { latlng as routes334 } from "./routes/two-bridges-loop-run.js";
import { latlng as routes335 } from "./routes/two-village-loop.js";
import { latlng as routes336 } from "./routes/urumaze.js";
import { latlng as routes337 } from "./routes/valley-to-mountaintop.js";
import { latlng as routes338 } from "./routes/ven-10.js";
import { latlng as routes339 } from "./routes/ven-10-run.js";
import { latlng as routes340 } from "./routes/ven-top.js";
import { latlng as routes341 } from "./routes/volcano-circuit.js";
import { latlng as routes342 } from "./routes/volcano-circuit-ccw.js";
import { latlng as routes343 } from "./routes/volcano-circuit-ccw-run.js";
import { latlng as routes344 } from "./routes/volcano-circuit-run.js";
import { latlng as routes345 } from "./routes/volcano-climb.js";
import { latlng as routes346 } from "./routes/volcano-climb-after-party.js";
import { latlng as routes347 } from "./routes/volcano-flat.js";
import { latlng as routes348 } from "./routes/volcano-flat-rev.js";
import { latlng as routes349 } from "./routes/volcano-flat-run.js";
import { latlng as routes350 } from "./routes/waisted-8.js";
import { latlng as routes351 } from "./routes/wandering-flats.js";
import { latlng as routes352 } from "./routes/watopias-waistband.js";
import { latlng as routes353 } from "./routes/watt-goes-up-must-come-down.js";
import { latlng as routes354 } from "./routes/watts-of-the-wild.js";
import { latlng as routes355 } from "./routes/watts-the-limit.js";
import { latlng as routes356 } from "./routes/wbr-climbing-series.js";
import { latlng as routes357 } from "./routes/what-yumezi-were-lost.js";
import { latlng as routes358 } from "./routes/whole-lotta-lava.js";
import { latlng as routes359 } from "./routes/whole-lotta-lava-run.js";
import { latlng as routes360 } from "./routes/yorkshire-double-loop.js";
import { latlng as routes361 } from "./routes/yumezi-grit.js";
import { latlng as routes362 } from "./routes/zg25-climb-champs.js";
import { latlng as routes363 } from "./routes/zg25-queen.js";
import { latlng as routes364 } from "./routes/zwift-games-2024-epic.js";
export const routes: Readonly<
  Record<string, StreamData["latlng"] | undefined>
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
  "hilltop-hustle-run": routes121,
  "hilly-route": routes122,
  "hilly-route-rev": routes123,
  "hilly-route-rev-run": routes124,
  "hot-laps": routes125,
  "hudson-hustle": routes126,
  "innsbruck-kom-after-party": routes127,
  innsbruckring: routes128,
  "island-hopper": routes129,
  "island-interlude": routes130,
  "island-outskirts": routes131,
  "issendorf-express": routes132,
  "italian-villas-circuit": routes133,
  "its-a-bit-sgurry": routes134,
  "its-really-sgurry": routes135,
  "itza-climb-finish": routes136,
  "itza-party": routes137,
  "jarvis-seaside-sprint": routes138,
  "jons-route": routes139,
  "jungle-circuit": routes140,
  "jungle-circuit-rev": routes141,
  "jungle-circuit-reverse-run": routes142,
  "jungle-circuit-run": routes143,
  "jurassic-coast": routes144,
  "kappa-quest": routes145,
  "kappa-quest-reverse": routes146,
  "kaze-kicker": routes147,
  "keith-hill-after-party": routes148,
  knickerbocker: routes149,
  "knickerbocker-reverse": routes150,
  "knights-of-the-roundabout": routes151,
  "la-boucle": routes152,
  "la-reine": routes153,
  "lady-liberty": routes154,
  "laguardia-after-party": routes155,
  "laguardia-loop": routes156,
  "laguardia-loop-reverse": routes157,
  "laps-camera-traction": routes158,
  "lava-legs": routes159,
  "legends-and-lava": routes160,
  "leith-hill-after-party": routes161,
  "libby-hill-after-party": routes162,
  "lightning-lap-run": routes163,
  "loch-loop": routes164,
  "loch-loop-run": routes165,
  "london-8": routes166,
  "london-8-rev": routes167,
  "london-calling": routes168,
  "london-classique": routes169,
  "london-flat": routes170,
  "london-loop": routes171,
  "london-loop-rev": routes172,
  "london-the-prl-full": routes173,
  "london-triple-loops": routes174,
  "london-uprising": routes175,
  "loop-de-loop": routes176,
  "loop-de-loop-de-loop": routes177,
  "loop-de-loop-run": routes178,
  "loopin-lava": routes179,
  loopipelago: routes180,
  "lutece-express": routes181,
  "lutece-express-run": routes182,
  lutscher: routes183,
  "lutscher-ccw": routes184,
  macaron: routes185,
  "makuri-40": routes186,
  "makuri-madness": routes187,
  "makuri-pretzel": routes188,
  "may-field": routes189,
  "mayan-8": routes190,
  "mayan-bridge-loop": routes191,
  "mayan-mash": routes192,
  "mayan-san-remo": routes193,
  "mech-isle-loop": routes194,
  "mech-isle-loop-run": routes195,
  "mech-isle-mayhem": routes196,
  "medio-fondo": routes197,
  "mighty-metropolitan": routes198,
  "miles-of-isles": routes199,
  "molten-momentum": routes200,
  "montmartre-mixer": routes201,
  "mountain-8": routes202,
  "mountain-mash": routes203,
  "mountain-mash-run": routes204,
  "mountain-route": routes205,
  "muir-and-the-mountain": routes206,
  navig8: routes207,
  "neokyo-all-nighter": routes208,
  "neokyo-crit-course": routes209,
  "neon-after-party": routes210,
  "neon-flats": routes211,
  "neon-shore-loop": routes212,
  "new-york-kom-after-party": routes213,
  "no-sleep-till-brooklyn": routes214,
  "ocean-blvd": routes215,
  "ocean-lava-cliffside-loop": routes216,
  "oh-hill-no": routes217,
  "oh-hill-no-run": routes218,
  "one-ride-to-rule-them-all": routes219,
  "out-and-back-again": routes220,
  "outer-scotland": routes221,
  "pacific-pursuit": routes222,
  "paris-pacer": routes223,
  "paris-toujours": routes224,
  "park-perimeter-loop": routes225,
  "park-perimeter-rev": routes226,
  "park-to-peak": routes227,
  "peak-performance": routes228,
  "peaky-pave": routes229,
  "petit-boucle": routes230,
  "petite-douleur": routes231,
  "power-punches": routes232,
  "power-to-the-tower": routes233,
  "prospect-park-loop": routes234,
  "prospect-park-loop-run": routes235,
  "quatch-quest": routes236,
  "queens-highway": routes237,
  "queens-highway-after-party": routes238,
  "queens-highway-run": routes239,
  "radio-rendezvous": routes240,
  "railways-and-rooftops": routes241,
  "red-zone-repeats": routes242,
  "repack-rush": routes243,
  rgv: routes244,
  "richmond-loop-around": routes245,
  "richmond-rollercoaster": routes246,
  "richmond-uci-rev": routes247,
  "rising-empire": routes248,
  "road-to-ruins": routes249,
  "road-to-ruins-rev": routes250,
  "road-to-sky": routes251,
  "road-to-sky-run": routes252,
  "rolling-highlands": routes253,
  "rooftop-rendezvous": routes254,
  "roule-ma-poule": routes255,
  "royal-pump-room-8": routes256,
  "rues-in-rythme": routes257,
  "sacre-bleu": routes258,
  "sacre-trois": routes259,
  "sand-and-sequoias": routes260,
  "scotland-after-party": routes261,
  "scotland-smash": routes262,
  "sea-to-tree": routes263,
  "seafoam-circuit": routes264,
  "seafoam-scamper": routes265,
  "seaside-sprint": routes266,
  "seaside-sprint-run": routes267,
  "serpentine-8": routes268,
  "shisa-shakedown": routes269,
  "shorelines-and-summits": routes270,
  "sleepless-city": routes271,
  snowman: routes272,
  "southern-coast-cruise": routes273,
  spinfinity: routes274,
  "spinfinity-ultra": routes275,
  "spiral-into-the-volcano": routes276,
  "spiral-summit": routes277,
  "spirit-forest": routes278,
  "splash-and-dash": routes279,
  "sprinters-playground": routes280,
  "stay-puft-pursuit": routes281,
  "sugar-cookie": routes282,
  "sukis-playground": routes283,
  "surrey-hills": routes284,
  "tair-dringfa-fechan": routes285,
  "temple-trek": routes286,
  "temple-trek-run": routes287,
  "temples-and-towers": routes288,
  "tempus-fugit": routes289,
  "thats-amore": routes290,
  "the-6-train": routes291,
  "the-6-train-rev": routes292,
  "the-big-ring": routes293,
  "the-classic": routes294,
  "the-classic-run": routes295,
  "the-double-borough": routes296,
  "the-epiloch": routes297,
  "the-fan-flats": routes298,
  "the-greenway": routes299,
  "the-highline": routes300,
  "the-highline-rev": routes301,
  "the-london-pretzel": routes302,
  "the-magnificent-8": routes303,
  "the-mega-pretzel": routes304,
  "the-muckle-yin": routes305,
  "the-pretzel": routes306,
  "the-prl-half": routes307,
  "the-uber-pretzel": routes308,
  "the-watopia-150": routes309,
  "three-little-sisters": routes310,
  "three-musketeers": routes311,
  "three-sisters": routes312,
  "three-sisters-rev": routes313,
  "three-step-sisters": routes314,
  "three-village-loop": routes315,
  "tick-tock": routes316,
  "tides-and-temples": routes317,
  "time-trial": routes318,
  "times-square-circuit": routes319,
  "times-square-circuit-run": routes320,
  "tire-bouchon": routes321,
  "titans-run": routes322,
  "toefield-tornado": routes323,
  "toefield-tornado-run": routes324,
  "tour-of-fire-and-ice": routes325,
  "tour-of-tewit-well": routes326,
  "triple-flat-loops": routes327,
  "triple-twist": routes328,
  "tropic-rush": routes329,
  "turf-n-surf": routes330,
  "twilight-crit": routes331,
  "twilight-harbor": routes332,
  "two-bridges-loop": routes333,
  "two-bridges-loop-run": routes334,
  "two-village-loop": routes335,
  urumaze: routes336,
  "valley-to-mountaintop": routes337,
  "ven-10": routes338,
  "ven-10-run": routes339,
  "ven-top": routes340,
  "volcano-circuit": routes341,
  "volcano-circuit-ccw": routes342,
  "volcano-circuit-ccw-run": routes343,
  "volcano-circuit-run": routes344,
  "volcano-climb": routes345,
  "volcano-climb-after-party": routes346,
  "volcano-flat": routes347,
  "volcano-flat-rev": routes348,
  "volcano-flat-run": routes349,
  "waisted-8": routes350,
  "wandering-flats": routes351,
  "watopias-waistband": routes352,
  "watt-goes-up-must-come-down": routes353,
  "watts-of-the-wild": routes354,
  "watts-the-limit": routes355,
  "wbr-climbing-series": routes356,
  "what-yumezi-were-lost": routes357,
  "whole-lotta-lava": routes358,
  "whole-lotta-lava-run": routes359,
  "yorkshire-double-loop": routes360,
  "yumezi-grit": routes361,
  "zg25-climb-champs": routes362,
  "zg25-queen": routes363,
  "zwift-games-2024-epic": routes364,
};
import { latlng as segments0 } from "./segments/23rd-st.js";
import { latlng as segments1 } from "./segments/23rd-st-rev.js";
import { latlng as segments2 } from "./segments/acropolis-sprint.js";
import { latlng as segments3 } from "./segments/acropolis-sprint-rev.js";
import { latlng as segments4 } from "./segments/alley-sprint.js";
import { latlng as segments5 } from "./segments/alley-sprint-rev.js";
import { latlng as segments6 } from "./segments/alpe-du-zwift.js";
import { latlng as segments7 } from "./segments/aqueduc-kom.js";
import { latlng as segments8 } from "./segments/aqueduc-kom-rev.js";
import { latlng as segments9 } from "./segments/ballon-sprint.js";
import { latlng as segments10 } from "./segments/ballon-sprint-rev.js";
import { latlng as segments11 } from "./segments/boardwalk-sprint.js";
import { latlng as segments12 } from "./segments/boardwalk-sprint-rev.js";
import { latlng as segments13 } from "./segments/bologna-tt.js";
import { latlng as segments14 } from "./segments/box-hill.js";
import { latlng as segments15 } from "./segments/breakaway-brae.js";
import { latlng as segments16 } from "./segments/breakaway-brae-rev.js";
import { latlng as segments17 } from "./segments/broad-st.js";
import { latlng as segments18 } from "./segments/broad-st-rev.js";
import { latlng as segments19 } from "./segments/brooklyn-bridge-kom.js";
import { latlng as segments20 } from "./segments/caldera-cruiser.js";
import { latlng as segments21 } from "./segments/caldera-cruiser-rev.js";
import { latlng as segments22 } from "./segments/castle-kom.js";
import { latlng as segments23 } from "./segments/castle-park-sprint.js";
import { latlng as segments24 } from "./segments/castle-park-sprint-rev.js";
import { latlng as segments25 } from "./segments/center-sprint.js";
import { latlng as segments26 } from "./segments/center-sprint-rev.js";
import { latlng as segments27 } from "./segments/central-park-loop-rev.js";
import { latlng as segments28 } from "./segments/champions-sprint.js";
import { latlng as segments29 } from "./segments/champs-elysees.js";
import { latlng as segments30 } from "./segments/champs-elysees-rev.js";
import { latlng as segments31 } from "./segments/country-sprint-rev.js";
import { latlng as segments32 } from "./segments/crit-city.js";
import { latlng as segments33 } from "./segments/crit-city-rev.js";
import { latlng as segments34 } from "./segments/eglise-sprint.js";
import { latlng as segments35 } from "./segments/epic-kom.js";
import { latlng as segments36 } from "./segments/epic-kom-rev.js";
import { latlng as segments37 } from "./segments/fox-hill.js";
import { latlng as segments38 } from "./segments/fuego-flats.js";
import { latlng as segments39 } from "./segments/fuego-flats-rev.js";
import { latlng as segments40 } from "./segments/hilly-loop.js";
import { latlng as segments41 } from "./segments/hilly-loop-rev.js";
import { latlng as segments42 } from "./segments/innsbruck-kom.js";
import { latlng as segments43 } from "./segments/innsbruck-kom-rev.js";
import { latlng as segments44 } from "./segments/innsbruck-sprint.js";
import { latlng as segments45 } from "./segments/innsbruck-sprint-rev.js";
import { latlng as segments46 } from "./segments/innsbruck-uci-lap.js";
import { latlng as segments47 } from "./segments/itza-kom.js";
import { latlng as segments48 } from "./segments/jarvis-kom.js";
import { latlng as segments49 } from "./segments/jarvis-kom-rev.js";
import { latlng as segments50 } from "./segments/jarvis-lap.js";
import { latlng as segments51 } from "./segments/jarvis-lap-rev.js";
import { latlng as segments52 } from "./segments/jarvis-sprint.js";
import { latlng as segments53 } from "./segments/jarvis-sprint-rev.js";
import { latlng as segments54 } from "./segments/jungle-loop.js";
import { latlng as segments55 } from "./segments/jungle-loop-rev.js";
import { latlng as segments56 } from "./segments/keith-hill.js";
import { latlng as segments57 } from "./segments/leith-hill.js";
import { latlng as segments58 } from "./segments/lightning-lap.js";
import { latlng as segments59 } from "./segments/lightning-lap-rev.js";
import { latlng as segments60 } from "./segments/london-loop.js";
import { latlng as segments61 } from "./segments/london-sprint.js";
import { latlng as segments62 } from "./segments/london-sprint-rev.js";
import { latlng as segments63 } from "./segments/lutece-sprint.js";
import { latlng as segments64 } from "./segments/lutece-sprint-rev.js";
import { latlng as segments65 } from "./segments/manhattan-sprint.js";
import { latlng as segments66 } from "./segments/manhattan-sprint-rev.js";
import { latlng as segments67 } from "./segments/marina-sprint.js";
import { latlng as segments68 } from "./segments/marina-sprint-rev.js";
import { latlng as segments69 } from "./segments/mayan-mountainside-kom.js";
import { latlng as segments70 } from "./segments/monceau-sprint.js";
import { latlng as segments71 } from "./segments/montmartre-kom.js";
import { latlng as segments72 } from "./segments/new-york-kom.js";
import { latlng as segments73 } from "./segments/new-york-kom-rev.js";
import { latlng as segments74 } from "./segments/new-york-sprint.js";
import { latlng as segments75 } from "./segments/new-york-sprint-rev.js";
import { latlng as segments76 } from "./segments/pave-sprint.js";
import { latlng as segments77 } from "./segments/pave-sprint-rev.js";
import { latlng as segments78 } from "./segments/petit-kom.js";
import { latlng as segments79 } from "./segments/prime.js";
import { latlng as segments80 } from "./segments/prime-rev.js";
import { latlng as segments81 } from "./segments/radio-tower-kom.js";
import { latlng as segments82 } from "./segments/railway-sprint.js";
import { latlng as segments83 } from "./segments/richmond-kom.js";
import { latlng as segments84 } from "./segments/richmond-kom-rev.js";
import { latlng as segments85 } from "./segments/richmond-sprint.js";
import { latlng as segments86 } from "./segments/richmond-sprint-rev.js";
import { latlng as segments87 } from "./segments/richmond-uci-course.js";
import { latlng as segments88 } from "./segments/rooftop-kom.js";
import { latlng as segments89 } from "./segments/sasquatch-sprint.js";
import { latlng as segments90 } from "./segments/sasquatch-sprint-rev.js";
import { latlng as segments91 } from "./segments/seafoam-circuit-rev.js";
import { latlng as segments92 } from "./segments/sgurr-summit-north.js";
import { latlng as segments93 } from "./segments/sgurr-summit-south.js";
import { latlng as segments94 } from "./segments/shisa-sprint.js";
import { latlng as segments95 } from "./segments/shisa-sprint-rev.js";
import { latlng as segments96 } from "./segments/stoneway-sprint.js";
import { latlng as segments97 } from "./segments/stoneway-sprint-rev.js";
import { latlng as segments98 } from "./segments/sunset-sprint.js";
import { latlng as segments99 } from "./segments/sunset-sprint-rev.js";
import { latlng as segments100 } from "./segments/tchou-tchou-sprint.js";
import { latlng as segments101 } from "./segments/temple-kom-from-castle-side.js";
import { latlng as segments102 } from "./segments/temple-kom-from-fishing-village-side.js";
import { latlng as segments103 } from "./segments/the-clyde-kicker.js";
import { latlng as segments104 } from "./segments/the-grade-kom.js";
import { latlng as segments105 } from "./segments/the-hill-kom.js";
import { latlng as segments106 } from "./segments/the-peristyle-sprint.js";
import { latlng as segments107 } from "./segments/the-peristyle-sprint-rev.js";
import { latlng as segments108 } from "./segments/tidepool-sprint.js";
import { latlng as segments109 } from "./segments/tidepool-sprint-rev.js";
import { latlng as segments110 } from "./segments/titans-grove-kom.js";
import { latlng as segments111 } from "./segments/titans-grove-kom-rev.js";
import { latlng as segments112 } from "./segments/tower-sprint.js";
import { latlng as segments113 } from "./segments/tower-sprint-rev.js";
import { latlng as segments114 } from "./segments/ventoux-kom.js";
import { latlng as segments115 } from "./segments/village-sprint.js";
import { latlng as segments116 } from "./segments/village-sprint-rev.js";
import { latlng as segments117 } from "./segments/volcano-circuit.js";
import { latlng as segments118 } from "./segments/volcano-circuit-rev.js";
import { latlng as segments119 } from "./segments/volcano-kom.js";
import { latlng as segments120 } from "./segments/watopia-sprint.js";
import { latlng as segments121 } from "./segments/watopia-sprint-rev.js";
import { latlng as segments122 } from "./segments/woodland-sprint.js";
import { latlng as segments123 } from "./segments/woodland-sprint-rev.js";
import { latlng as segments124 } from "./segments/yorkshire-kom.js";
import { latlng as segments125 } from "./segments/yorkshire-kom-rev.js";
import { latlng as segments126 } from "./segments/yorkshire-sprint.js";
import { latlng as segments127 } from "./segments/yorkshire-sprint-rev.js";
import { latlng as segments128 } from "./segments/zwift-kom.js";
import { latlng as segments129 } from "./segments/zwift-kom-rev.js";
export const segments: Readonly<
  Record<string, StreamData["latlng"] | undefined>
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
