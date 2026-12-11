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
import stream9 from "./segments/ballon-sprint-rev.js";
import stream10 from "./segments/boardwalk-sprint-rev.js";
import stream11 from "./segments/bologna-tt.js";
import stream12 from "./segments/box-hill.js";
import stream13 from "./segments/breakaway-brae.js";
import stream14 from "./segments/breakaway-brae-rev.js";
import stream15 from "./segments/broad-st.js";
import stream16 from "./segments/brooklyn-bridge-kom.js";
import stream17 from "./segments/caldera-cruiser.js";
import stream18 from "./segments/caldera-cruiser-rev.js";
import stream19 from "./segments/castle-kom.js";
import stream20 from "./segments/center-sprint.js";
import stream21 from "./segments/center-sprint-rev.js";
import stream22 from "./segments/central-park-loop-rev.js";
import stream23 from "./segments/champs-elysees.js";
import stream24 from "./segments/champs-elysees-rev.js";
import stream25 from "./segments/crit-city.js";
import stream26 from "./segments/crit-city-rev.js";
import stream27 from "./segments/eglise-sprint.js";
import stream28 from "./segments/epic-kom.js";
import stream29 from "./segments/epic-kom-rev.js";
import stream30 from "./segments/fox-hill.js";
import stream31 from "./segments/fuego-flats.js";
import stream32 from "./segments/fuego-flats-rev.js";
import stream33 from "./segments/hilly-loop.js";
import stream34 from "./segments/hilly-loop-rev.js";
import stream35 from "./segments/innsbruck-kom.js";
import stream36 from "./segments/innsbruck-kom-rev.js";
import stream37 from "./segments/innsbruck-uci-lap.js";
import stream38 from "./segments/itza-kom.js";
import stream39 from "./segments/jarvis-kom.js";
import stream40 from "./segments/jarvis-kom-rev.js";
import stream41 from "./segments/jarvis-lap.js";
import stream42 from "./segments/jarvis-lap-rev.js";
import stream43 from "./segments/jarvis-sprint.js";
import stream44 from "./segments/jarvis-sprint-rev.js";
import stream45 from "./segments/jungle-loop.js";
import stream46 from "./segments/jungle-loop-rev.js";
import stream47 from "./segments/keith-hill.js";
import stream48 from "./segments/leith-hill.js";
import stream49 from "./segments/lightning-lap.js";
import stream50 from "./segments/lightning-lap-rev.js";
import stream51 from "./segments/london-loop.js";
import stream52 from "./segments/london-sprint.js";
import stream53 from "./segments/london-sprint-rev.js";
import stream54 from "./segments/lutece-sprint.js";
import stream55 from "./segments/lutece-sprint-rev.js";
import stream56 from "./segments/manhattan-sprint.js";
import stream57 from "./segments/manhattan-sprint-rev.js";
import stream58 from "./segments/marina-sprint.js";
import stream59 from "./segments/mayan-mountainside-kom.js";
import stream60 from "./segments/monceau-sprint.js";
import stream61 from "./segments/montmartre-kom.js";
import stream62 from "./segments/new-york-kom.js";
import stream63 from "./segments/new-york-kom-rev.js";
import stream64 from "./segments/new-york-sprint.js";
import stream65 from "./segments/new-york-sprint-rev.js";
import stream66 from "./segments/petit-kom.js";
import stream67 from "./segments/radio-tower-kom.js";
import stream68 from "./segments/railway-sprint.js";
import stream69 from "./segments/richmond-kom.js";
import stream70 from "./segments/richmond-kom-rev.js";
import stream71 from "./segments/richmond-sprint.js";
import stream72 from "./segments/richmond-uci-course.js";
import stream73 from "./segments/rooftop-kom.js";
import stream74 from "./segments/seafoam-circuit-rev.js";
import stream75 from "./segments/sgurr-summit-north.js";
import stream76 from "./segments/sgurr-summit-south.js";
import stream77 from "./segments/stoneway-sprint.js";
import stream78 from "./segments/stoneway-sprint-rev.js";
import stream79 from "./segments/sunset-sprint.js";
import stream80 from "./segments/sunset-sprint-rev.js";
import stream81 from "./segments/tchou-tchou-sprint.js";
import stream82 from "./segments/temple-kom-from-castle-side.js";
import stream83 from "./segments/temple-kom-from-fishing-village-side.js";
import stream84 from "./segments/the-grade-kom.js";
import stream85 from "./segments/the-hill-kom.js";
import stream86 from "./segments/the-peristyle-sprint.js";
import stream87 from "./segments/the-peristyle-sprint-rev.js";
import stream88 from "./segments/tidepool-sprint-rev.js";
import stream89 from "./segments/titans-grove-kom.js";
import stream90 from "./segments/titans-grove-kom-rev.js";
import stream91 from "./segments/tower-sprint.js";
import stream92 from "./segments/ventoux-kom.js";
import stream93 from "./segments/volcano-circuit.js";
import stream94 from "./segments/volcano-circuit-rev.js";
import stream95 from "./segments/volcano-kom.js";
import stream96 from "./segments/watopia-sprint.js";
import stream97 from "./segments/watopia-sprint-rev.js";
import stream98 from "./segments/woodland-sprint.js";
import stream99 from "./segments/yorkshire-kom.js";
import stream100 from "./segments/yorkshire-kom-rev.js";
import stream101 from "./segments/yorkshire-sprint-rev.js";
import stream102 from "./segments/zwift-kom.js";
import stream103 from "./segments/zwift-kom-rev.js";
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
  "ballon-sprint-rev": stream9,
  "boardwalk-sprint-rev": stream10,
  "bologna-tt": stream11,
  "box-hill": stream12,
  "breakaway-brae": stream13,
  "breakaway-brae-rev": stream14,
  "broad-st": stream15,
  "brooklyn-bridge-kom": stream16,
  "caldera-cruiser": stream17,
  "caldera-cruiser-rev": stream18,
  "castle-kom": stream19,
  "center-sprint": stream20,
  "center-sprint-rev": stream21,
  "central-park-loop-rev": stream22,
  "champs-elysees": stream23,
  "champs-elysees-rev": stream24,
  "crit-city": stream25,
  "crit-city-rev": stream26,
  "eglise-sprint": stream27,
  "epic-kom": stream28,
  "epic-kom-rev": stream29,
  "fox-hill": stream30,
  "fuego-flats": stream31,
  "fuego-flats-rev": stream32,
  "hilly-loop": stream33,
  "hilly-loop-rev": stream34,
  "innsbruck-kom": stream35,
  "innsbruck-kom-rev": stream36,
  "innsbruck-uci-lap": stream37,
  "itza-kom": stream38,
  "jarvis-kom": stream39,
  "jarvis-kom-rev": stream40,
  "jarvis-lap": stream41,
  "jarvis-lap-rev": stream42,
  "jarvis-sprint": stream43,
  "jarvis-sprint-rev": stream44,
  "jungle-loop": stream45,
  "jungle-loop-rev": stream46,
  "keith-hill": stream47,
  "leith-hill": stream48,
  "lightning-lap": stream49,
  "lightning-lap-rev": stream50,
  "london-loop": stream51,
  "london-sprint": stream52,
  "london-sprint-rev": stream53,
  "lutece-sprint": stream54,
  "lutece-sprint-rev": stream55,
  "manhattan-sprint": stream56,
  "manhattan-sprint-rev": stream57,
  "marina-sprint": stream58,
  "mayan-mountainside-kom": stream59,
  "monceau-sprint": stream60,
  "montmartre-kom": stream61,
  "new-york-kom": stream62,
  "new-york-kom-rev": stream63,
  "new-york-sprint": stream64,
  "new-york-sprint-rev": stream65,
  "petit-kom": stream66,
  "radio-tower-kom": stream67,
  "railway-sprint": stream68,
  "richmond-kom": stream69,
  "richmond-kom-rev": stream70,
  "richmond-sprint": stream71,
  "richmond-uci-course": stream72,
  "rooftop-kom": stream73,
  "seafoam-circuit-rev": stream74,
  "sgurr-summit-north": stream75,
  "sgurr-summit-south": stream76,
  "stoneway-sprint": stream77,
  "stoneway-sprint-rev": stream78,
  "sunset-sprint": stream79,
  "sunset-sprint-rev": stream80,
  "tchou-tchou-sprint": stream81,
  "temple-kom-from-castle-side": stream82,
  "temple-kom-from-fishing-village-side": stream83,
  "the-grade-kom": stream84,
  "the-hill-kom": stream85,
  "the-peristyle-sprint": stream86,
  "the-peristyle-sprint-rev": stream87,
  "tidepool-sprint-rev": stream88,
  "titans-grove-kom": stream89,
  "titans-grove-kom-rev": stream90,
  "tower-sprint": stream91,
  "ventoux-kom": stream92,
  "volcano-circuit": stream93,
  "volcano-circuit-rev": stream94,
  "volcano-kom": stream95,
  "watopia-sprint": stream96,
  "watopia-sprint-rev": stream97,
  "woodland-sprint": stream98,
  "yorkshire-kom": stream99,
  "yorkshire-kom-rev": stream100,
  "yorkshire-sprint-rev": stream101,
  "zwift-kom": stream102,
  "zwift-kom-rev": stream103,
};
