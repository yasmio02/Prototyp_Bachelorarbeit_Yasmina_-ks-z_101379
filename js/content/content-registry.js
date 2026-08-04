import { fractionsContent } from "./grade6/math6/fractions.js";
import { decimalContent } from "./grade6/math6/decimal.js";
import { integersContent } from "./grade6/math6/integers.js";
import { photosynthesisContent } from "./grade7/bio7/photosynthesis.js";
import { seedPlantContent } from "./grade7/bio7/seedplant.js";
import { indirectSpeechContent } from "./grade8/eng8/indirect-speech.js";
import { ifClausesContent } from "./grade8/eng8/if-clauses.js";

export const learningContent = {
  math: {
    6: {
      bruchrechnung: fractionsContent,
      dezimalbrueche: decimalContent,
      ganzezahlen: integersContent,
    },
  },
  biology: {
    7: {
      photosynthese: photosynthesisContent,
      samenpflanze: seedPlantContent,
    },
  },
  english: {
    8: {
      indirectSpeech: indirectSpeechContent,
      ifClauses: ifClausesContent,
    },
  },
};
