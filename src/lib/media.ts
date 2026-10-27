import type { EditorialImage } from '@/lib/content';

// Each image has one public placement. Illustrations describe care and family
// life, not verified beneficiaries, volunteers, distributions, or finished packs.
// Documentary rights and placements: public/licenses/photography-sources.md.
function illustration(name: string, alt: string, width: number, height: number): EditorialImage {
  return { src: `/media/nigeria-${name}-illustration.jpg`, alt, width, height, kind: 'illustration' };
}

// Recovered and user-supplied Nigerian-themed illustrations, not documentary photos.
// Local source records and hashes: public/licenses/illustrations.json.
const illustrations = {
  mother: illustration('mother-newborn', 'A mother in a green top cradles her newborn beside a sunny window.', 1376, 768),
  smilingBaby: illustration('smiling-baby-after-bath', 'A smiling baby wrapped in a cream towel reaches up while a caregiver holds a small outfit beside them.', 1600, 1073),
  joyfulBaby: illustration('joyful-baby', 'A laughing baby in a beige top is held close by a caregiver in a sunlit room.', 1600, 1073),
  laughingBaby: illustration('laughing-baby', 'A laughing baby wrapped in a patterned cloth is held close by a caregiver in warm indoor light.', 1600, 1073),
  planning: illustration('care-planning', 'A notebook and soft baby socks on a sunlit table.', 1200, 896),
  packing: illustration('packing-together', 'Two women arrange folded baby essentials together at a table.', 1264, 848),
  folding: illustration('folding-baby-clothes', 'Hands gently fold a small baby outfit beside a green tote bag.', 1264, 848),
  pack: illustration('care-pack', 'Baby clothes, a blanket, nappies, and everyday care essentials arranged beside a green tote.', 1200, 896),
  nappies: illustration('nappies', 'Fresh white nappies and wipes arranged neatly on a warm ivory surface.', 1200, 896),
  family: illustration('family-care', 'A mother and an older woman share a quiet moment with a baby at home.', 1200, 896),
  layers: illustration('soft-layers', 'A folded blanket, a tiny white outfit, and a green tote in warm window light.', 1264, 848),
  expectantMother: illustration('expectant-mother', 'An expectant mother in a forest-green dress rests her hands on her bump beside a sunlit window.', 1600, 1073),
  antenatalCheckup: illustration('antenatal-checkup', 'A health worker checks a pregnant woman’s blood pressure at a clinic desk while other women wait in the antenatal room.', 1600, 1073),
  cradlingNewborn: illustration('mother-cradling-newborn', 'A mother in a warm brown dress cradles her newborn beside a sunlit window.', 1600, 1073),
  babyOnBlanket: illustration('baby-on-blanket', 'A baby in a cream bodysuit rests on a soft patterned blanket in warm window light.', 1600, 1073),
  antenatalCare: illustration('antenatal-waiting-room', 'Pregnant women sit and stand in a sunlit antenatal waiting room while health workers assist at a desk.', 1600, 1073),
  newbornWard: illustration('newborn-ward', 'Parents sit and stand beside newborns in incubators and bassinets while health workers provide care in a sunlit ward.', 1600, 1073),
  birthCareEssentials: illustration('birth-care-essentials', 'Maternity pads, nappies, wipes, folded cloths, and other care essentials arranged on patterned fabric beside a bed.', 1600, 1073),
  everydaySuppliesDetail: illustration('everyday-supplies-detail', 'Folded patterned fabric, wipes, and care containers on a small table beside a fan.', 550, 510),
  newbornAtHome: illustration('newborn-at-home', 'A swaddled newborn rests beneath a pop-up mosquito net on a bed in a lived-in bedroom.', 1600, 1195),
  motherBesideCot: illustration('mother-beside-cot', 'A mother smiles over the wooden rail of a cot where her baby rests, with a mosquito net draped around the cot.', 1600, 1195),
  newbornInCot: illustration('newborn-in-cot', 'A baby in a light sleepsuit rests on their back inside a wooden cot with visible front rails, beside an adult bed.', 1600, 1195),
  feedingMother: illustration('mother-feeding-baby', 'A mother in a patterned navy outfit breastfeeds her baby on a bed, with a soft blanket and everyday baby essentials nearby.', 1600, 1073),
  newbornEssentialsAtHome: illustration('newborn-essentials-at-home', 'A mother in a navy dress cradles her newborn on a patterned bed, with nappies, wipes, baby clothes, and a care bag nearby.', 1600, 1073),
  careAtHome: illustration('care-at-home', 'A mother smiles as her baby crawls on a woven rug, with nappies, wipes, and a care bag nearby in a sunlit home.', 1600, 1073),
  firstMovements: illustration('baby-first-movements', 'A baby in a soft golden outfit crawls on a woven rug while their mother smiles beside them.', 1600, 1073),
  marketBabywearing: illustration('market-babywearing', 'A woman carries a sleeping baby on her back in a patterned wrap along a sunlit market street.', 1600, 1073),
  maternityClinic: illustration('maternity-clinic', 'Expectant parents wait in a bright maternity clinic while a health worker speaks with a pregnant woman.', 1600, 1073),
  clinicSupplyHandover: illustration('expectant-mother-clinic', 'A health worker hands a bag of baby essentials to a smiling mother in a colourful patterned dress and headwrap, with other families waiting in the clinic.', 1195, 1600),
  pregnancyVeranda: illustration('pregnancy-veranda', 'An expectant mother in a patterned dress rests her hands on her bump while sitting on a shaded veranda.', 1600, 1073),
  carePackHandover: illustration('care-pack-handover', 'A mother carrying her baby on her back hands a soft care bag to a smiling health worker at a clinic desk.', 1600, 1073),
};

export const whyPhotos = {
  hero: illustrations.joyfulBaby,
  closingInvitation: illustrations.firstMovements,
  mission: illustrations.newbornAtHome,
  vision: illustrations.marketBabywearing,
  warmth: illustrations.newbornWard,
  pregnancy: illustrations.antenatalCheckup,
  roots: illustrations.mother,
};

export const media = {
  hero: illustrations.careAtHome,
  homeCloseup: illustrations.smilingBaby,
  carePacks: illustrations.motherBesideCot,
  community: illustrations.carePackHandover,
  familyBeginning: illustrations.newbornEssentialsAtHome,
  workHero: illustrations.pack,
  workApproach: illustrations.babyOnBlanket,
  workFreeCare: illustrations.birthCareEssentials,
  workThoughtfulCare: illustrations.nappies,
  workCommunity: illustrations.family,
  workInvitation: illustrations.expectantMother,
  volunteering: illustrations.feedingMother,
  everydayCare: illustrations.folding,
  partnerClinic: illustrations.antenatalCare,
  supplies: illustrations.layers,
  careStation: illustrations.clinicSupplyHandover,
  storiesHero: illustrations.laughingBaby,
  storiesInvitation: illustrations.planning,
  storyBeginning: illustrations.cradlingNewborn,
  storyPreparation: illustrations.pregnancyVeranda,
  storySleep: illustrations.newbornInCot,
  storyPacking: illustrations.packing,
  storySuppliesDetail: illustrations.everydaySuppliesDetail,
  storyCommunity: illustrations.maternityClinic,
};
