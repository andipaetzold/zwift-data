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
import stream20 from "./segments/castle-kom.js";
import stream21 from "./segments/castle-park-sprint.js";
import stream22 from "./segments/castle-park-sprint-rev.js";
import stream23 from "./segments/center-sprint.js";
import stream24 from "./segments/center-sprint-rev.js";
import stream25 from "./segments/central-park-loop-rev.js";
import stream26 from "./segments/champions-sprint.js";
import stream27 from "./segments/champs-elysees.js";
import stream28 from "./segments/champs-elysees-rev.js";
import stream29 from "./segments/country-sprint-rev.js";
import stream30 from "./segments/crit-city.js";
import stream31 from "./segments/crit-city-rev.js";
import stream32 from "./segments/eglise-sprint.js";
import stream33 from "./segments/epic-kom.js";
import stream34 from "./segments/epic-kom-rev.js";
import stream35 from "./segments/fox-hill.js";
import stream36 from "./segments/fuego-flats.js";
import stream37 from "./segments/fuego-flats-rev.js";
import stream38 from "./segments/hilly-loop.js";
import stream39 from "./segments/hilly-loop-rev.js";
import stream40 from "./segments/innsbruck-kom.js";
import stream41 from "./segments/innsbruck-kom-rev.js";
import stream42 from "./segments/innsbruck-sprint.js";
import stream43 from "./segments/innsbruck-sprint-rev.js";
import stream44 from "./segments/innsbruck-uci-lap.js";
import stream45 from "./segments/itza-kom.js";
import stream46 from "./segments/jarvis-kom.js";
import stream47 from "./segments/jarvis-kom-rev.js";
import stream48 from "./segments/jarvis-lap.js";
import stream49 from "./segments/jarvis-lap-rev.js";
import stream50 from "./segments/jarvis-sprint.js";
import stream51 from "./segments/jarvis-sprint-rev.js";
import stream52 from "./segments/jungle-loop.js";
import stream53 from "./segments/jungle-loop-rev.js";
import stream54 from "./segments/keith-hill.js";
import stream55 from "./segments/leith-hill.js";
import stream56 from "./segments/london-loop.js";
import stream57 from "./segments/london-sprint.js";
import stream58 from "./segments/london-sprint-rev.js";
import stream59 from "./segments/lutece-sprint.js";
import stream60 from "./segments/lutece-sprint-rev.js";
import stream61 from "./segments/manhattan-sprint.js";
import stream62 from "./segments/manhattan-sprint-rev.js";
import stream63 from "./segments/marina-sprint.js";
import stream64 from "./segments/marina-sprint-rev.js";
import stream65 from "./segments/mayan-mountainside-kom.js";
import stream66 from "./segments/monceau-sprint.js";
import stream67 from "./segments/montmartre-kom.js";
import stream68 from "./segments/new-york-kom.js";
import stream69 from "./segments/new-york-kom-rev.js";
import stream70 from "./segments/new-york-sprint.js";
import stream71 from "./segments/new-york-sprint-rev.js";
import stream72 from "./segments/pave-sprint.js";
import stream73 from "./segments/pave-sprint-rev.js";
import stream74 from "./segments/petit-kom.js";
import stream75 from "./segments/prime.js";
import stream76 from "./segments/prime-rev.js";
import stream77 from "./segments/radio-tower-kom.js";
import stream78 from "./segments/railway-sprint.js";
import stream79 from "./segments/richmond-kom.js";
import stream80 from "./segments/richmond-kom-rev.js";
import stream81 from "./segments/richmond-sprint.js";
import stream82 from "./segments/richmond-sprint-rev.js";
import stream83 from "./segments/richmond-uci-course.js";
import stream84 from "./segments/rooftop-kom.js";
import stream85 from "./segments/sasquatch-sprint.js";
import stream86 from "./segments/sasquatch-sprint-rev.js";
import stream87 from "./segments/sgurr-summit-north.js";
import stream88 from "./segments/sgurr-summit-south.js";
import stream89 from "./segments/shisa-sprint.js";
import stream90 from "./segments/shisa-sprint-rev.js";
import stream91 from "./segments/stoneway-sprint.js";
import stream92 from "./segments/stoneway-sprint-rev.js";
import stream93 from "./segments/tchou-tchou-sprint.js";
import stream94 from "./segments/temple-kom-from-castle-side.js";
import stream95 from "./segments/temple-kom-from-fishing-village-side.js";
import stream96 from "./segments/the-clyde-kicker.js";
import stream97 from "./segments/the-grade-kom.js";
import stream98 from "./segments/the-hill-kom.js";
import stream99 from "./segments/the-peristyle-sprint.js";
import stream100 from "./segments/the-peristyle-sprint-rev.js";
import stream101 from "./segments/tidepool-sprint.js";
import stream102 from "./segments/tidepool-sprint-rev.js";
import stream103 from "./segments/titans-grove-kom.js";
import stream104 from "./segments/titans-grove-kom-rev.js";
import stream105 from "./segments/tower-sprint.js";
import stream106 from "./segments/tower-sprint-rev.js";
import stream107 from "./segments/ventoux-kom.js";
import stream108 from "./segments/village-sprint.js";
import stream109 from "./segments/village-sprint-rev.js";
import stream110 from "./segments/volcano-circuit.js";
import stream111 from "./segments/volcano-circuit-rev.js";
import stream112 from "./segments/volcano-kom.js";
import stream113 from "./segments/watopia-sprint.js";
import stream114 from "./segments/woodland-sprint.js";
import stream115 from "./segments/woodland-sprint-rev.js";
import stream116 from "./segments/yorkshire-kom.js";
import stream117 from "./segments/yorkshire-kom-rev.js";
import stream118 from "./segments/yorkshire-sprint.js";
import stream119 from "./segments/yorkshire-sprint-rev.js";
import stream120 from "./segments/zwift-kom.js";
import stream121 from "./segments/zwift-kom-rev.js";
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
  "castle-kom": stream20,
  "castle-park-sprint": stream21,
  "castle-park-sprint-rev": stream22,
  "center-sprint": stream23,
  "center-sprint-rev": stream24,
  "central-park-loop-rev": stream25,
  "champions-sprint": stream26,
  "champs-elysees": stream27,
  "champs-elysees-rev": stream28,
  "country-sprint-rev": stream29,
  "crit-city": stream30,
  "crit-city-rev": stream31,
  "eglise-sprint": stream32,
  "epic-kom": stream33,
  "epic-kom-rev": stream34,
  "fox-hill": stream35,
  "fuego-flats": stream36,
  "fuego-flats-rev": stream37,
  "hilly-loop": stream38,
  "hilly-loop-rev": stream39,
  "innsbruck-kom": stream40,
  "innsbruck-kom-rev": stream41,
  "innsbruck-sprint": stream42,
  "innsbruck-sprint-rev": stream43,
  "innsbruck-uci-lap": stream44,
  "itza-kom": stream45,
  "jarvis-kom": stream46,
  "jarvis-kom-rev": stream47,
  "jarvis-lap": stream48,
  "jarvis-lap-rev": stream49,
  "jarvis-sprint": stream50,
  "jarvis-sprint-rev": stream51,
  "jungle-loop": stream52,
  "jungle-loop-rev": stream53,
  "keith-hill": stream54,
  "leith-hill": stream55,
  "london-loop": stream56,
  "london-sprint": stream57,
  "london-sprint-rev": stream58,
  "lutece-sprint": stream59,
  "lutece-sprint-rev": stream60,
  "manhattan-sprint": stream61,
  "manhattan-sprint-rev": stream62,
  "marina-sprint": stream63,
  "marina-sprint-rev": stream64,
  "mayan-mountainside-kom": stream65,
  "monceau-sprint": stream66,
  "montmartre-kom": stream67,
  "new-york-kom": stream68,
  "new-york-kom-rev": stream69,
  "new-york-sprint": stream70,
  "new-york-sprint-rev": stream71,
  "pave-sprint": stream72,
  "pave-sprint-rev": stream73,
  "petit-kom": stream74,
  prime: stream75,
  "prime-rev": stream76,
  "radio-tower-kom": stream77,
  "railway-sprint": stream78,
  "richmond-kom": stream79,
  "richmond-kom-rev": stream80,
  "richmond-sprint": stream81,
  "richmond-sprint-rev": stream82,
  "richmond-uci-course": stream83,
  "rooftop-kom": stream84,
  "sasquatch-sprint": stream85,
  "sasquatch-sprint-rev": stream86,
  "sgurr-summit-north": stream87,
  "sgurr-summit-south": stream88,
  "shisa-sprint": stream89,
  "shisa-sprint-rev": stream90,
  "stoneway-sprint": stream91,
  "stoneway-sprint-rev": stream92,
  "tchou-tchou-sprint": stream93,
  "temple-kom-from-castle-side": stream94,
  "temple-kom-from-fishing-village-side": stream95,
  "the-clyde-kicker": stream96,
  "the-grade-kom": stream97,
  "the-hill-kom": stream98,
  "the-peristyle-sprint": stream99,
  "the-peristyle-sprint-rev": stream100,
  "tidepool-sprint": stream101,
  "tidepool-sprint-rev": stream102,
  "titans-grove-kom": stream103,
  "titans-grove-kom-rev": stream104,
  "tower-sprint": stream105,
  "tower-sprint-rev": stream106,
  "ventoux-kom": stream107,
  "village-sprint": stream108,
  "village-sprint-rev": stream109,
  "volcano-circuit": stream110,
  "volcano-circuit-rev": stream111,
  "volcano-kom": stream112,
  "watopia-sprint": stream113,
  "woodland-sprint": stream114,
  "woodland-sprint-rev": stream115,
  "yorkshire-kom": stream116,
  "yorkshire-kom-rev": stream117,
  "yorkshire-sprint": stream118,
  "yorkshire-sprint-rev": stream119,
  "zwift-kom": stream120,
  "zwift-kom-rev": stream121,
};
