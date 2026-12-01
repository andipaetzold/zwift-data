import type { StreamData } from "./types.js";
import stream0 from "./segments/23rd-st.js";
import stream1 from "./segments/23rd-st-rev.js";
import stream2 from "./segments/acropolis-sprint.js";
import stream3 from "./segments/acropolis-sprint-rev.js";
import stream4 from "./segments/alley-sprint.js";
import stream5 from "./segments/alley-sprint-rev.js";
import stream6 from "./segments/alpe-du-zwift.js";
import stream7 from "./segments/aqueduc-kom.js";
import stream8 from "./segments/aqueduc-kom-rev.js";
import stream9 from "./segments/ballon-sprint.js";
import stream10 from "./segments/ballon-sprint-rev.js";
import stream11 from "./segments/boardwalk-sprint.js";
import stream12 from "./segments/boardwalk-sprint-rev.js";
import stream13 from "./segments/bologna-tt.js";
import stream14 from "./segments/box-hill.js";
import stream15 from "./segments/breakaway-brae.js";
import stream16 from "./segments/breakaway-brae-rev.js";
import stream17 from "./segments/broad-st.js";
import stream18 from "./segments/broad-st-rev.js";
import stream19 from "./segments/brooklyn-bridge-kom.js";
import stream20 from "./segments/caldera-cruiser.js";
import stream21 from "./segments/caldera-cruiser-rev.js";
import stream22 from "./segments/castle-kom.js";
import stream23 from "./segments/castle-park-sprint.js";
import stream24 from "./segments/castle-park-sprint-rev.js";
import stream25 from "./segments/center-sprint.js";
import stream26 from "./segments/center-sprint-rev.js";
import stream27 from "./segments/central-park-loop-rev.js";
import stream28 from "./segments/champions-sprint.js";
import stream29 from "./segments/champs-elysees.js";
import stream30 from "./segments/champs-elysees-rev.js";
import stream31 from "./segments/country-sprint-rev.js";
import stream32 from "./segments/crit-city.js";
import stream33 from "./segments/crit-city-rev.js";
import stream34 from "./segments/eglise-sprint.js";
import stream35 from "./segments/epic-kom.js";
import stream36 from "./segments/epic-kom-rev.js";
import stream37 from "./segments/fox-hill.js";
import stream38 from "./segments/fuego-flats.js";
import stream39 from "./segments/fuego-flats-rev.js";
import stream40 from "./segments/hilly-loop.js";
import stream41 from "./segments/hilly-loop-rev.js";
import stream42 from "./segments/innsbruck-kom.js";
import stream43 from "./segments/innsbruck-kom-rev.js";
import stream44 from "./segments/innsbruck-sprint.js";
import stream45 from "./segments/innsbruck-sprint-rev.js";
import stream46 from "./segments/innsbruck-uci-lap.js";
import stream47 from "./segments/itza-kom.js";
import stream48 from "./segments/jarvis-kom.js";
import stream49 from "./segments/jarvis-kom-rev.js";
import stream50 from "./segments/jarvis-lap.js";
import stream51 from "./segments/jarvis-lap-rev.js";
import stream52 from "./segments/jarvis-sprint.js";
import stream53 from "./segments/jarvis-sprint-rev.js";
import stream54 from "./segments/jungle-loop.js";
import stream55 from "./segments/jungle-loop-rev.js";
import stream56 from "./segments/keith-hill.js";
import stream57 from "./segments/leith-hill.js";
import stream58 from "./segments/lightning-lap.js";
import stream59 from "./segments/lightning-lap-rev.js";
import stream60 from "./segments/london-loop.js";
import stream61 from "./segments/london-sprint.js";
import stream62 from "./segments/london-sprint-rev.js";
import stream63 from "./segments/lutece-sprint.js";
import stream64 from "./segments/lutece-sprint-rev.js";
import stream65 from "./segments/manhattan-sprint.js";
import stream66 from "./segments/manhattan-sprint-rev.js";
import stream67 from "./segments/marina-sprint.js";
import stream68 from "./segments/marina-sprint-rev.js";
import stream69 from "./segments/mayan-mountainside-kom.js";
import stream70 from "./segments/monceau-sprint.js";
import stream71 from "./segments/montmartre-kom.js";
import stream72 from "./segments/new-york-kom.js";
import stream73 from "./segments/new-york-kom-rev.js";
import stream74 from "./segments/new-york-sprint.js";
import stream75 from "./segments/new-york-sprint-rev.js";
import stream76 from "./segments/pave-sprint.js";
import stream77 from "./segments/pave-sprint-rev.js";
import stream78 from "./segments/petit-kom.js";
import stream79 from "./segments/prime.js";
import stream80 from "./segments/prime-rev.js";
import stream81 from "./segments/radio-tower-kom.js";
import stream82 from "./segments/railway-sprint.js";
import stream83 from "./segments/richmond-kom.js";
import stream84 from "./segments/richmond-kom-rev.js";
import stream85 from "./segments/richmond-sprint.js";
import stream86 from "./segments/richmond-sprint-rev.js";
import stream87 from "./segments/richmond-uci-course.js";
import stream88 from "./segments/rooftop-kom.js";
import stream89 from "./segments/sasquatch-sprint.js";
import stream90 from "./segments/sasquatch-sprint-rev.js";
import stream91 from "./segments/seafoam-circuit-rev.js";
import stream92 from "./segments/sgurr-summit-north.js";
import stream93 from "./segments/sgurr-summit-south.js";
import stream94 from "./segments/shisa-sprint.js";
import stream95 from "./segments/shisa-sprint-rev.js";
import stream96 from "./segments/stoneway-sprint.js";
import stream97 from "./segments/stoneway-sprint-rev.js";
import stream98 from "./segments/sunset-sprint.js";
import stream99 from "./segments/sunset-sprint-rev.js";
import stream100 from "./segments/tchou-tchou-sprint.js";
import stream101 from "./segments/temple-kom-from-castle-side.js";
import stream102 from "./segments/temple-kom-from-fishing-village-side.js";
import stream103 from "./segments/the-clyde-kicker.js";
import stream104 from "./segments/the-grade-kom.js";
import stream105 from "./segments/the-hill-kom.js";
import stream106 from "./segments/the-peristyle-sprint.js";
import stream107 from "./segments/the-peristyle-sprint-rev.js";
import stream108 from "./segments/tidepool-sprint.js";
import stream109 from "./segments/tidepool-sprint-rev.js";
import stream110 from "./segments/titans-grove-kom.js";
import stream111 from "./segments/titans-grove-kom-rev.js";
import stream112 from "./segments/tower-sprint.js";
import stream113 from "./segments/tower-sprint-rev.js";
import stream114 from "./segments/ventoux-kom.js";
import stream115 from "./segments/village-sprint.js";
import stream116 from "./segments/village-sprint-rev.js";
import stream117 from "./segments/volcano-circuit.js";
import stream118 from "./segments/volcano-circuit-rev.js";
import stream119 from "./segments/volcano-kom.js";
import stream120 from "./segments/watopia-sprint.js";
import stream121 from "./segments/watopia-sprint-rev.js";
import stream122 from "./segments/woodland-sprint.js";
import stream123 from "./segments/woodland-sprint-rev.js";
import stream124 from "./segments/yorkshire-kom.js";
import stream125 from "./segments/yorkshire-kom-rev.js";
import stream126 from "./segments/yorkshire-sprint.js";
import stream127 from "./segments/yorkshire-sprint-rev.js";
import stream128 from "./segments/zwift-kom.js";
import stream129 from "./segments/zwift-kom-rev.js";
export const segments: Readonly<Record<string, StreamData | undefined>> = {
  "23rd-st": stream0,
  "23rd-st-rev": stream1,
  "acropolis-sprint": stream2,
  "acropolis-sprint-rev": stream3,
  "alley-sprint": stream4,
  "alley-sprint-rev": stream5,
  "alpe-du-zwift": stream6,
  "aqueduc-kom": stream7,
  "aqueduc-kom-rev": stream8,
  "ballon-sprint": stream9,
  "ballon-sprint-rev": stream10,
  "boardwalk-sprint": stream11,
  "boardwalk-sprint-rev": stream12,
  "bologna-tt": stream13,
  "box-hill": stream14,
  "breakaway-brae": stream15,
  "breakaway-brae-rev": stream16,
  "broad-st": stream17,
  "broad-st-rev": stream18,
  "brooklyn-bridge-kom": stream19,
  "caldera-cruiser": stream20,
  "caldera-cruiser-rev": stream21,
  "castle-kom": stream22,
  "castle-park-sprint": stream23,
  "castle-park-sprint-rev": stream24,
  "center-sprint": stream25,
  "center-sprint-rev": stream26,
  "central-park-loop-rev": stream27,
  "champions-sprint": stream28,
  "champs-elysees": stream29,
  "champs-elysees-rev": stream30,
  "country-sprint-rev": stream31,
  "crit-city": stream32,
  "crit-city-rev": stream33,
  "eglise-sprint": stream34,
  "epic-kom": stream35,
  "epic-kom-rev": stream36,
  "fox-hill": stream37,
  "fuego-flats": stream38,
  "fuego-flats-rev": stream39,
  "hilly-loop": stream40,
  "hilly-loop-rev": stream41,
  "innsbruck-kom": stream42,
  "innsbruck-kom-rev": stream43,
  "innsbruck-sprint": stream44,
  "innsbruck-sprint-rev": stream45,
  "innsbruck-uci-lap": stream46,
  "itza-kom": stream47,
  "jarvis-kom": stream48,
  "jarvis-kom-rev": stream49,
  "jarvis-lap": stream50,
  "jarvis-lap-rev": stream51,
  "jarvis-sprint": stream52,
  "jarvis-sprint-rev": stream53,
  "jungle-loop": stream54,
  "jungle-loop-rev": stream55,
  "keith-hill": stream56,
  "leith-hill": stream57,
  "lightning-lap": stream58,
  "lightning-lap-rev": stream59,
  "london-loop": stream60,
  "london-sprint": stream61,
  "london-sprint-rev": stream62,
  "lutece-sprint": stream63,
  "lutece-sprint-rev": stream64,
  "manhattan-sprint": stream65,
  "manhattan-sprint-rev": stream66,
  "marina-sprint": stream67,
  "marina-sprint-rev": stream68,
  "mayan-mountainside-kom": stream69,
  "monceau-sprint": stream70,
  "montmartre-kom": stream71,
  "new-york-kom": stream72,
  "new-york-kom-rev": stream73,
  "new-york-sprint": stream74,
  "new-york-sprint-rev": stream75,
  "pave-sprint": stream76,
  "pave-sprint-rev": stream77,
  "petit-kom": stream78,
  prime: stream79,
  "prime-rev": stream80,
  "radio-tower-kom": stream81,
  "railway-sprint": stream82,
  "richmond-kom": stream83,
  "richmond-kom-rev": stream84,
  "richmond-sprint": stream85,
  "richmond-sprint-rev": stream86,
  "richmond-uci-course": stream87,
  "rooftop-kom": stream88,
  "sasquatch-sprint": stream89,
  "sasquatch-sprint-rev": stream90,
  "seafoam-circuit-rev": stream91,
  "sgurr-summit-north": stream92,
  "sgurr-summit-south": stream93,
  "shisa-sprint": stream94,
  "shisa-sprint-rev": stream95,
  "stoneway-sprint": stream96,
  "stoneway-sprint-rev": stream97,
  "sunset-sprint": stream98,
  "sunset-sprint-rev": stream99,
  "tchou-tchou-sprint": stream100,
  "temple-kom-from-castle-side": stream101,
  "temple-kom-from-fishing-village-side": stream102,
  "the-clyde-kicker": stream103,
  "the-grade-kom": stream104,
  "the-hill-kom": stream105,
  "the-peristyle-sprint": stream106,
  "the-peristyle-sprint-rev": stream107,
  "tidepool-sprint": stream108,
  "tidepool-sprint-rev": stream109,
  "titans-grove-kom": stream110,
  "titans-grove-kom-rev": stream111,
  "tower-sprint": stream112,
  "tower-sprint-rev": stream113,
  "ventoux-kom": stream114,
  "village-sprint": stream115,
  "village-sprint-rev": stream116,
  "volcano-circuit": stream117,
  "volcano-circuit-rev": stream118,
  "volcano-kom": stream119,
  "watopia-sprint": stream120,
  "watopia-sprint-rev": stream121,
  "woodland-sprint": stream122,
  "woodland-sprint-rev": stream123,
  "yorkshire-kom": stream124,
  "yorkshire-kom-rev": stream125,
  "yorkshire-sprint": stream126,
  "yorkshire-sprint-rev": stream127,
  "zwift-kom": stream128,
  "zwift-kom-rev": stream129,
};
