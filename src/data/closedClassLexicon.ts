export interface LocalLexiconSense {
  definition: string;
  examples: string[];
}

export interface LocalClosedClassEntry {
  word: string;
  partOfSpeech: 'Preposition' | 'Conjunction' | 'Determiner' | 'Article';
  definitions: LocalLexiconSense[];
}

/**
 * Self-contained, commercial-friendly English closed-class reference lexicon
 * (Prepositions, Conjunctions, Determiners & Articles) with built-in definitions
 * and natural example sentences. Requires zero external API calls.
 */

export const LOCAL_PREPOSITIONS: LocalClosedClassEntry[] = [
  {
    word: 'aboard',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'On or into a ship, aircraft, train, or other vehicle.',
        examples: ['All passengers stepped aboard the ferry before dusk.'],
      },
    ],
  },
  {
    word: 'about',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'On the subject of; dealing with a particular topic or person.',
        examples: ['She wrote an essay about classical rhetoric.'],
      },
      {
        definition: 'Located around, near, or scattered through an area.',
        examples: ['Books lay stacked about the study.'],
      },
    ],
  },
  {
    word: 'above',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'At a higher position, level, or rank than.',
        examples: ['The lantern hung above the wooden doorway.'],
      },
      {
        definition: 'Greater in quantity, value, or degree than.',
        examples: ['Temperatures climbed above the seasonal average.'],
      },
    ],
  },
  {
    word: 'across',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'From one side of a surface, boundary, or space to the other.',
        examples: ['Footsteps echoed across the stone courtyard.'],
      },
      {
        definition: 'Positioned on the opposite side of.',
        examples: ['The bookshop stands directly across the street.'],
      },
    ],
  },
  {
    word: 'after',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Following in time, sequence, or order.',
        examples: ['They met in the garden after noon.'],
      },
      {
        definition: 'In pursuit of or in imitation of.',
        examples: ['The hound bounded after the retreating carriage.'],
      },
    ],
  },
  {
    word: 'against',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In opposition to, resistance to, or disagreement with.',
        examples: ['The council argued strongly against the proposal.'],
      },
      {
        definition: 'In physical contact with or leaning upon for support.',
        examples: ['He rested his ladder against the brick wall.'],
      },
    ],
  },
  {
    word: 'ahead of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Further forward in space or earlier in time than.',
        examples: ['The messenger arrived a full hour ahead of the caravan.'],
      },
    ],
  },
  {
    word: 'along',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Moving in a continuous direction beside or over the length of.',
        examples: ['Willows leaned gracefully along the riverbank.'],
      },
    ],
  },
  {
    word: 'alongside',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Close to the side of; working together with.',
        examples: ['The skiff moored alongside the timber pier.'],
      },
    ],
  },
  {
    word: 'amid',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Surrounded by or in the middle of an atmosphere, group, or event.',
        examples: ['She remained composed amid the sudden commotion.'],
      },
    ],
  },
  {
    word: 'among',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In the midst of or surrounded by three or more people or things.',
        examples: ['A weathered diary lay hidden among the ledgers.'],
      },
      {
        definition: 'Shared by or distributed across members of a group.',
        examples: ['The estate was divided evenly among the heirs.'],
      },
    ],
  },
  {
    word: 'apart from',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Except for; in addition to or separate from.',
        examples: ['Apart from a brief shower, the afternoon stayed bright.'],
      },
    ],
  },
  {
    word: 'around',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Encircling, surrounding, or moving in a curve past.',
        examples: ['Ivy wound tightly around the stone pillars.'],
      },
      {
        definition: 'Approximately close to a given time or amount.',
        examples: ['The bells rang around midnight.'],
      },
    ],
  },
  {
    word: 'as',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In the role, capacity, or function of.',
        examples: ['She served as chief archivist for twenty years.'],
      },
    ],
  },
  {
    word: 'aside from',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Besides; with the exception of.',
        examples: ['Aside from a few penciled notes, the manuscript was spotless.'],
      },
    ],
  },
  {
    word: 'astride',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'With a leg on each side of, or extending across both sides of.',
        examples: ['The stone bridge stood astride the narrow gorge.'],
      },
    ],
  },
  {
    word: 'at',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Expressing a specific point in space, time, or a scale.',
        examples: ['They gathered at the harbor gate at dawn.'],
      },
      {
        definition: 'Directed toward a target, activity, or state.',
        examples: ['She glanced briefly at the clock on the mantle.'],
      },
    ],
  },
  {
    word: 'atop',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Positioned directly on the summit or upper surface of.',
        examples: ['A brass weathervane turned slowly atop the steeple.'],
      },
    ],
  },
  {
    word: 'barring',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Except for; unless prevented by a specified event.',
        examples: ['Barring heavy fog, the vessel will dock before sunrise.'],
      },
    ],
  },
  {
    word: 'because of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'By reason of; as a direct consequence of.',
        examples: ['The outdoor recital was moved indoors because of the gale.'],
      },
    ],
  },
  {
    word: 'before',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Earlier than a given point in time or order.',
        examples: ['Finish the draft before Friday evening.'],
      },
      {
        definition: 'In front of or in the presence of.',
        examples: ['The envoy bowed politely before the assembly.'],
      },
    ],
  },
  {
    word: 'behind',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'At or toward the back or far side of.',
        examples: ['An orchard stretched behind the farmhouse.'],
      },
      {
        definition: 'Responsible for initiating or supporting.',
        examples: ['Curious scholars stood behind the restoration project.'],
      },
    ],
  },
  {
    word: 'below',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'At a lower level, elevation, or standard than.',
        examples: ['Mist pooled in the valley far below the ridge.'],
      },
    ],
  },
  {
    word: 'beneath',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Directly under or covered by.',
        examples: ['Roots twisted deep beneath the mossy stones.'],
      },
      {
        definition: 'Unworthy of someone’s dignity or principles.',
        examples: ['She considered petty gossip beneath her notice.'],
      },
    ],
  },
  {
    word: 'beside',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'At the side of; next to.',
        examples: ['He set the porcelain teacup beside the open ledger.'],
      },
    ],
  },
  {
    word: 'besides',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In addition to; apart from.',
        examples: ['Besides Latin, the tutor taught geometry and astronomy.'],
      },
    ],
  },
  {
    word: 'between',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In the space, interval, or relationship separating two points or entities.',
        examples: ['A narrow path wound between the cypress hedges.'],
      },
    ],
  },
  {
    word: 'beyond',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'On or to the farther side of a boundary or limit.',
        examples: ['Snowy peaks rose beyond the northern foothills.'],
      },
      {
        definition: 'Exceeding the reach, scope, or capacity of.',
        examples: ['The cipher proved beyond the clerk’s ability to decode.'],
      },
    ],
  },
  {
    word: 'but',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'With the exception of; excluding.',
        examples: ['Every lamp in the corridor was lit but one.'],
      },
    ],
  },
  {
    word: 'by',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Identifying the agent, means, or method producing an action.',
        examples: ['The bridge was designed by a master stonemason.'],
      },
      {
        definition: 'Near to, past, or no later than a stated time.',
        examples: ['Please return the folio by sunset.'],
      },
    ],
  },
  {
    word: 'by means of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Through the agency, instrument, or method of.',
        examples: ['Messages crossed the strait by means of signal lanterns.'],
      },
    ],
  },
  {
    word: 'circa',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Approximately, used especially before an estimated historical date.',
        examples: ['The abbey cloister was rebuilt circa 1420.'],
      },
    ],
  },
  {
    word: 'concerning',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'On the subject of; with reference to.',
        examples: ['The letter raised several questions concerning the boundary treaty.'],
      },
    ],
  },
  {
    word: 'considering',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Taking into account; in view of.',
        examples: ['Considering the fierce headwind, the crew made remarkable time.'],
      },
    ],
  },
  {
    word: 'contrary to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In direct opposition to or conflict with.',
        examples: ['Contrary to popular rumor, the archive remained open all winter.'],
      },
    ],
  },
  {
    word: 'despite',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Without being prevented or deterred by; in spite of.',
        examples: ['The expedition pressed forward despite the freezing rain.'],
      },
    ],
  },
  {
    word: 'down',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'From a higher to a lower point along or through.',
        examples: ['Rainwater streamed down the slate roof.'],
      },
    ],
  },
  {
    word: 'due to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Caused by or attributable to.',
        examples: ['The train delay was due to a fallen oak on the track.'],
      },
    ],
  },
  {
    word: 'during',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Throughout the entire course of, or at some point within, a period of time.',
        examples: ['Cicadas sang steadily during the warm August twilight.'],
      },
    ],
  },
  {
    word: 'except',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Not including; other than.',
        examples: ['The museum opens daily except Mondays.'],
      },
    ],
  },
  {
    word: 'except for',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'With the sole exclusion of; were it not for.',
        examples: ['The hall stood silent except for the ticking pendulum.'],
      },
    ],
  },
  {
    word: 'excluding',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Leaving out from a count, group, or consideration.',
        examples: ['The estimate covers materials, excluding shipping fees.'],
      },
    ],
  },
  {
    word: 'following',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Coming directly after in time or as a result of.',
        examples: ['Following the lecture, guests stayed for lively discussion.'],
      },
    ],
  },
  {
    word: 'for',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Intended to reach, benefit, or serve a purpose or recipient.',
        examples: ['She carved a cedar box for her sister.'],
      },
      {
        definition: 'Extending across a specified duration, distance, or exchange value.',
        examples: ['The lighthouse keeper stayed at his post for a decade.'],
      },
    ],
  },
  {
    word: 'from',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Indicating the point of origin, departure, source, or separation.',
        examples: ['A cool breeze drifted inland from the bay.'],
      },
    ],
  },
  {
    word: 'in',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Enclosed within, surrounded by, or located inside a space or period.',
        examples: ['The parchment was kept safely in a locked drawer.'],
      },
      {
        definition: 'Expressing a state, condition, medium, or manner.',
        examples: ['The letter was composed in crisp italic hand.'],
      },
    ],
  },
  {
    word: 'in addition to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'As an extra item or factor alongside.',
        examples: ['In addition to maps, the trunk held brass dividers and compasses.'],
      },
    ],
  },
  {
    word: 'in front of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Positioned directly ahead of or facing.',
        examples: ['A stone fountain murmured in front of the conservatory.'],
      },
    ],
  },
  {
    word: 'in lieu of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Instead of; serving as a formal substitute for.',
        examples: ['The guild accepted timber in lieu of silver coin.'],
      },
    ],
  },
  {
    word: 'in place of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Acting as a replacement or alternative for.',
        examples: ['Use honey in place of refined sugar in this recipe.'],
      },
    ],
  },
  {
    word: 'in spite of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Without being hindered by; notwithstanding.',
        examples: ['They finished the harvest in spite of the early frost.'],
      },
    ],
  },
  {
    word: 'including',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Containing as part of a stated whole or list.',
        examples: ['The anthology spans six centuries, including contemporary verse.'],
      },
    ],
  },
  {
    word: 'inside',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Within the interior or boundaries of.',
        examples: ['Warm lamplight glowed inside the cottage windows.'],
      },
    ],
  },
  {
    word: 'instead of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'As an alternative or substitute for.',
        examples: ['They walked along the ridge path instead of taking the highway.'],
      },
    ],
  },
  {
    word: 'into',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Expressing movement toward the interior of a space or transformation into a new state.',
        examples: ['The fox slipped quietly into the thicket.'],
      },
    ],
  },
  {
    word: 'like',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Having the same qualities, appearance, or manner as; resembling.',
        examples: ['The frozen lake shone like polished slate.'],
      },
    ],
  },
  {
    word: 'near',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'At or to a short distance in space or time from.',
        examples: ['An old mill stood near the bend in the creek.'],
      },
    ],
  },
  {
    word: 'next to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Immediately adjacent to; directly beside.',
        examples: ['She placed the brass inkwell next to the blotter.'],
      },
    ],
  },
  {
    word: 'notwithstanding',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In spite of; without being prevented by.',
        examples: ['Notwithstanding the brief delay, the treaty was signed before dusk.'],
      },
    ],
  },
  {
    word: 'of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Expressing association, origin, composition, measure, or possession between two terms.',
        examples: ['A chorus of bells echoed across the rooftops of Prague.'],
      },
    ],
  },
  {
    word: 'off',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Away from, down from, or separated from a surface or course.',
        examples: ['A gust lifted the hat straight off the bench.'],
      },
    ],
  },
  {
    word: 'on',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Supported by or physically touching the upper surface of.',
        examples: ['The violin rested on a folded velvet cloth.'],
      },
      {
        definition: 'Occurring upon a particular day or focused upon a subject.',
        examples: ['The lecture on syntax begins on Tuesday.'],
      },
    ],
  },
  {
    word: 'on account of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Because of; owing to.',
        examples: ['The ferry stayed anchored on account of rough swells.'],
      },
    ],
  },
  {
    word: 'on behalf of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'As the representative of, or in the interest of.',
        examples: ['She accepted the laurel wreath on behalf of the entire choir.'],
      },
    ],
  },
  {
    word: 'on top of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Resting upon the uppermost surface of; in addition to.',
        examples: ['Fresh snow settled on top of the cedar eaves.'],
      },
    ],
  },
  {
    word: 'onto',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Moving to a position upon the surface of.',
        examples: ['The sparrow hopped onto the weathered garden sill.'],
      },
    ],
  },
  {
    word: 'opposite',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Positioned directly across from and facing.',
        examples: ['The conservatory faces opposite the botanical lawn.'],
      },
    ],
  },
  {
    word: 'out',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Moving from inside to outside through an opening.',
        examples: ['Warm woodsmoke drifted out the chimney into the clear air.'],
      },
    ],
  },
  {
    word: 'out of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'From the interior of; lacking or motivated by.',
        examples: ['She stepped out of the library and paused in the sunlight.'],
      },
    ],
  },
  {
    word: 'outside',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Beyond the outer boundaries or exterior walls of.',
        examples: ['Carriages waited quietly outside the iron gates.'],
      },
    ],
  },
  {
    word: 'over',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Extending directly above, across, or covering.',
        examples: ['A timber footbridge arched over the clear stream.'],
      },
      {
        definition: 'More than a stated figure or throughout a span of time.',
        examples: ['The manuscript evolved over several quiet winters.'],
      },
    ],
  },
  {
    word: 'owing to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'As a result of; because of.',
        examples: ['Owing to thick mist, visibility dropped to a few yards.'],
      },
    ],
  },
  {
    word: 'past',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Moving beyond or farther than a point in space or time.',
        examples: ['The mail coach rattled past the stone milestone.'],
      },
    ],
  },
  {
    word: 'pending',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Until the completion or outcome of; while awaiting.',
        examples: ['The harbor berth remains closed pending final inspection.'],
      },
    ],
  },
  {
    word: 'per',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'For each unit of quantity, time, or measure; according to.',
        examples: ['The press prints forty folios per hour.'],
      },
    ],
  },
  {
    word: 'plus',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'With the addition of; together with.',
        examples: ['The satchel held two notebooks plus a folding map.'],
      },
    ],
  },
  {
    word: 'prior to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Before a specified time or event.',
        examples: ['Review the ledger carefully prior to the audit.'],
      },
    ],
  },
  {
    word: 'regarding',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'With respect to; about.',
        examples: ['She sent a clear memorandum regarding the archival catalog.'],
      },
    ],
  },
  {
    word: 'regardless of',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Without being influenced or constrained by.',
        examples: ['The courier rode out regardless of the driving sleet.'],
      },
    ],
  },
  {
    word: 'round',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Encircling or curving on every side of.',
        examples: ['Travelers gathered round the hearth after nightfall.'],
      },
    ],
  },
  {
    word: 'save',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Except; other than.',
        examples: ['Every cabin on the hillside stood empty save the shepherd’s hut.'],
      },
    ],
  },
  {
    word: 'since',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In the intervening period between a past point in time and now.',
        examples: ['The oak has shaded this courtyard since the seventeenth century.'],
      },
    ],
  },
  {
    word: 'through',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Moving in one side and out the opposite side of an opening or space.',
        examples: ['Morning light poured through the tall leaded windows.'],
      },
      {
        definition: 'By means of, or continuing from beginning to end of a period.',
        examples: ['The conservatory remained active through the winter term.'],
      },
    ],
  },
  {
    word: 'throughout',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In every part of a place, or during the entire duration of a period.',
        examples: ['Soft chimes resonated throughout the cloister.'],
      },
    ],
  },
  {
    word: 'till',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Up to the specified point in time; until.',
        examples: ['The observatory stayed open till dawn.'],
      },
    ],
  },
  {
    word: 'to',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Expressing motion in the direction of a destination, recipient, or limit.',
        examples: ['They sailed eastward to the outer archipelago.'],
      },
    ],
  },
  {
    word: 'toward',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In the direction of; approaching a place, goal, or time.',
        examples: ['The swallows wheeled gracefully toward the cliffs.'],
      },
    ],
  },
  {
    word: 'under',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Positioned directly beneath or lower than.',
        examples: ['Wild violets bloomed under the stone wall.'],
      },
      {
        definition: 'Subject to the authority, conditions, or classification of.',
        examples: ['The bridge was rebuilt under strict municipal standards.'],
      },
    ],
  },
  {
    word: 'underneath',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Directly beneath or concealed below.',
        examples: ['A folded letter lay underneath the brass candlestick.'],
      },
    ],
  },
  {
    word: 'unlike',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Different from; in contrast to.',
        examples: ['Unlike his brother, he preferred quiet coastal towns.'],
      },
    ],
  },
  {
    word: 'until',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Up to the time or event mentioned.',
        examples: ['No ships departed the cove until the gale subsided.'],
      },
    ],
  },
  {
    word: 'up',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'From a lower to a higher point along a slope, stairs, or course.',
        examples: ['Hikers climbed steadily up the granite ridge.'],
      },
    ],
  },
  {
    word: 'upon',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Resting on, or occurring immediately after.',
        examples: ['Frost sparkled upon the iron railings at sunrise.'],
      },
    ],
  },
  {
    word: 'versus',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In direct contrast, competition, or opposition to.',
        examples: ['The essay weighed concise brevity versus ornate elaboration.'],
      },
    ],
  },
  {
    word: 'via',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Traveling through a place on the way, or transmitted by means of.',
        examples: ['The courier traveled to Lyon via Geneva.'],
      },
    ],
  },
  {
    word: 'with',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Accompanied by, equipped with, or using an instrument or quality.',
        examples: ['He sketched the facade with a fine charcoal pencil.'],
      },
    ],
  },
  {
    word: 'within',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'Inside the bounds, distance, or time limit of.',
        examples: ['The envoy promised a reply within a week.'],
      },
    ],
  },
  {
    word: 'without',
    partOfSpeech: 'Preposition',
    definitions: [
      {
        definition: 'In the absence of; lacking or not accompanied by.',
        examples: ['She recited the entire sonnet without a single pause.'],
      },
    ],
  },
];

export const LOCAL_CONJUNCTIONS: LocalClosedClassEntry[] = [
  {
    word: 'after',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Subsequently to the time when an action or event occurs.',
        examples: ['The streetlamps flickered on after the sun slipped behind the hills.'],
      },
    ],
  },
  {
    word: 'albeit',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Even though; acknowledging a qualifying concession.',
        examples: ['He delivered a stirring address, albeit brief.'],
      },
    ],
  },
  {
    word: 'although',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In spite of the fact that; introducing a contrasting clause.',
        examples: ['Although the trail was steep, the climbers reached the pass by noon.'],
      },
    ],
  },
  {
    word: 'and',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Joining words, phrases, or clauses of equal grammatical rank in addition or sequence.',
        examples: ['The orchestra tuned its strings and waited for the conductor’s nod.'],
      },
    ],
  },
  {
    word: 'as',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'At the same time that; in the manner that; because.',
        examples: ['Lanterns swayed gently as the harbor breeze rose.'],
      },
    ],
  },
  {
    word: 'as far as',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'To the full extent or degree that.',
        examples: ['As far as the chronicle records, the bridge never failed.'],
      },
    ],
  },
  {
    word: 'as if',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In a manner suggesting or resembling a hypothetical condition.',
        examples: ['The pines leaned inland as if bracing against a gale.'],
      },
    ],
  },
  {
    word: 'as long as',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Provided that; during the entire time that.',
        examples: ['You may borrow the folio as long as it returns before winter.'],
      },
    ],
  },
  {
    word: 'as soon as',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Immediately at the moment when.',
        examples: ['The watchman rang the bell as soon as the sails appeared.'],
      },
    ],
  },
  {
    word: 'as though',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In a way that suggests a comparison or imagined reality.',
        examples: ['He spoke quietly, as though addressing a sleeping house.'],
      },
    ],
  },
  {
    word: 'as well as',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In addition to; combining an extra element alongside another.',
        examples: ['The volume examines syntax as well as rhythm.'],
      },
    ],
  },
  {
    word: 'because',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'For the reason that; introducing the cause of a statement.',
        examples: ['We lingered by the jetty because the tide was still rising.'],
      },
    ],
  },
  {
    word: 'before',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Earlier than the time when an event takes place.',
        examples: ['Lock the conservatory shutters before the squall arrives.'],
      },
    ],
  },
  {
    word: 'both',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Used correlatively with "and" to link two paired items with equal emphasis.',
        examples: ['The hall welcomed both scholars and artisans.'],
      },
    ],
  },
  {
    word: 'but',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing a statement that contrasts with or qualifies what precedes it.',
        examples: ['The climb was arduous, but the summit view repaid every step.'],
      },
    ],
  },
  {
    word: 'either',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Used correlatively with "or" to present a choice between alternatives.',
        examples: ['We can cross either by the stone bridge or by ferry.'],
      },
    ],
  },
  {
    word: 'even if',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Despite the possibility that; introducing an extreme hypothetical concession.',
        examples: ['Even if the road floods, the courier knows a highland route.'],
      },
    ],
  },
  {
    word: 'even though',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Despite the clear fact that; emphasizing a strong contrast.',
        examples: ['Even though dusk had fallen, the gardeners finished pruning the hedge.'],
      },
    ],
  },
  {
    word: 'for',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing a formal explanation or reason for the preceding clause.',
        examples: ['They rested early, for the mountain pass lay ahead at dawn.'],
      },
    ],
  },
  {
    word: 'how',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing a subordinate clause describing the way or manner in which something occurs.',
        examples: ['She explained clearly how the clockwork escapement operates.'],
      },
    ],
  },
  {
    word: 'however',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In whatever manner or to whatever degree.',
        examples: ['However carefully he measured, one timber remained short.'],
      },
    ],
  },
  {
    word: 'if',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing a condition or supposition upon which another clause depends.',
        examples: ['If the frost clears, blossoms will open by Sunday.'],
      },
      {
        definition: 'Introducing an indirect question of whether something is true.',
        examples: ['Ask the librarian if the atlas has been returned.'],
      },
    ],
  },
  {
    word: 'in case',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'As a precaution against the eventuality that.',
        examples: ['Carry a wool cloak in case the coastal wind turns sharp.'],
      },
    ],
  },
  {
    word: 'in order that',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'With the deliberate purpose or intention that.',
        examples: ['She spoke slowly in order that every listener could follow.'],
      },
    ],
  },
  {
    word: 'insofar as',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'To the exact extent or degree that.',
        examples: ['The rule holds insofar as local customs remain unchanged.'],
      },
    ],
  },
  {
    word: 'lest',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'With the intention of preventing; for fear that.',
        examples: ['He lowered his voice lest he disturb the readers nearby.'],
      },
    ],
  },
  {
    word: 'neither',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Used correlatively with "nor" to negate two paired alternatives.',
        examples: ['Neither rain nor wind delayed the morning post.'],
      },
    ],
  },
  {
    word: 'nor',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing a further negative alternative following "neither" or a negative clause.',
        examples: ['He neither hesitated nor looked back along the quay.'],
      },
    ],
  },
  {
    word: 'now that',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Because a new situation or change has taken effect.',
        examples: ['Now that the scaffolding is gone, the stonework gleams.'],
      },
    ],
  },
  {
    word: 'once',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'As soon as; from the moment when.',
        examples: ['Once the fog lifts, the outer lighthouse becomes clearly visible.'],
      },
    ],
  },
  {
    word: 'only',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing an exception or mild qualification; except that.',
        examples: ['I would join the voyage, only my duties keep me ashore.'],
      },
    ],
  },
  {
    word: 'or',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Linking alternatives, choices, or equivalent explanations.',
        examples: ['Choose a fountain pen or a graphite pencil for the sketch.'],
      },
    ],
  },
  {
    word: 'provided',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'On the explicit condition that.',
        examples: ['The archive grants access provided readers wear cotton gloves.'],
      },
    ],
  },
  {
    word: 'provided that',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Only if a stated requirement is fulfilled.',
        examples: ['The guild will fund the edition provided that all proofs are verified.'],
      },
    ],
  },
  {
    word: 'rather than',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Instead of; marking a preferred alternative over another.',
        examples: ['She chose plain prose rather than ornate ornament.'],
      },
    ],
  },
  {
    word: 'since',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'For the reason that; given that.',
        examples: ['Since the ferry had already sailed, they stayed at the harbor inn.'],
      },
      {
        definition: 'From the past time when an event happened until now.',
        examples: ['Much has changed since the observatory first opened.'],
      },
    ],
  },
  {
    word: 'so',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'And for that reason; therefore.',
        examples: ['The hearth embers were low, so he added another split log.'],
      },
    ],
  },
  {
    word: 'so that',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'With the intended purpose or resulting effect that.',
        examples: ['She trimmed the wick so that the flame burned evenly.'],
      },
    ],
  },
  {
    word: 'supposing',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Assuming for the sake of argument; what if.',
        examples: ['Supposing the bridge is closed, how shall we cross the gorge?'],
      },
    ],
  },
  {
    word: 'than',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing the second element in a comparison of degree or preference.',
        examples: ['The autumn air felt crisper than it had the week before.'],
      },
    ],
  },
  {
    word: 'that',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing a subordinate clause stating a fact, belief, report, or consequence.',
        examples: ['They noticed that the courtyard clock had finally resumed chiming.'],
      },
    ],
  },
  {
    word: 'though',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Despite the fact that; although.',
        examples: ['Though the wind bit sharply, the skaters stayed until twilight.'],
      },
    ],
  },
  {
    word: 'till',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Up to the moment when; until.',
        examples: ['Wait beside the colonnade till the shower passes.'],
      },
    ],
  },
  {
    word: 'unless',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Except on the condition that; if not.',
        examples: ['The cedar seedlings will thrive unless an untimely frost strikes.'],
      },
    ],
  },
  {
    word: 'until',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Up to the point in time when a specified condition is reached.',
        examples: ['He revised the paragraph until every cadence rang cleanly.'],
      },
    ],
  },
  {
    word: 'when',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'At or during the time that; whenever.',
        examples: ['Sparrows gathered along the eaves when crumbs were scattered.'],
      },
    ],
  },
  {
    word: 'whenever',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'At whatever time; on every occasion that.',
        examples: ['Whenever the tide recedes, tidepools shimmer among the rocks.'],
      },
    ],
  },
  {
    word: 'where',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'At, in, or to the place or situation in which.',
        examples: ['Ferns grew thickest where the brook curved beneath the oaks.'],
      },
    ],
  },
  {
    word: 'whereas',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In direct contrast or comparison with the fact that.',
        examples: ['The southern coast stays mild, whereas the highlands freeze early.'],
      },
    ],
  },
  {
    word: 'wherever',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'In or to whatever place.',
        examples: ['Wherever the botanist traveled, she carried a pressed-flower ledger.'],
      },
    ],
  },
  {
    word: 'whether',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Introducing an indirect choice or doubt between alternatives.',
        examples: ['We could not tell whether the distant glow came from a ship or a beacon.'],
      },
    ],
  },
  {
    word: 'while',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'During the time that an action is underway.',
        examples: ['Rain tapped softly on the skylight while she wrote.'],
      },
      {
        definition: 'Whereas; introducing a balanced contrast.',
        examples: ['While the draft was brisk, the final revision felt unhurried.'],
      },
    ],
  },
  {
    word: 'yet',
    partOfSpeech: 'Conjunction',
    definitions: [
      {
        definition: 'Nevertheless; introducing an unexpected contrast.',
        examples: ['The melody was simple, yet it lingered in memory for days.'],
      },
    ],
  },
];

export const LOCAL_DETERMINERS_ARTICLES: LocalClosedClassEntry[] = [
  {
    word: 'a',
    partOfSpeech: 'Article',
    definitions: [
      {
        definition: 'The indefinite article used before a singular countable noun starting with a consonant sound to refer to an unspecified member of a class.',
        examples: ['A silver compass lay on the oak desk.'],
      },
    ],
  },
  {
    word: 'all',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Used to refer to the whole quantity, extent, or every member of a group.',
        examples: ['All visitors signed the parchment register.'],
      },
    ],
  },
  {
    word: 'an',
    partOfSpeech: 'Article',
    definitions: [
      {
        definition: 'The indefinite article used before a singular countable noun starting with a vowel sound.',
        examples: ['An owl glided silently over the orchard wall.'],
      },
    ],
  },
  {
    word: 'another',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'One additional item of the same kind, or a different one.',
        examples: ['She poured another cup of jasmine tea.'],
      },
    ],
  },
  {
    word: 'any',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'One, some, or every member of a group regardless of which specific one.',
        examples: ['Choose any volume from the reference shelf.'],
      },
    ],
  },
  {
    word: 'both',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Referring together to two items or people considered as a pair.',
        examples: ['Both doors opened onto the sunlit terrace.'],
      },
    ],
  },
  {
    word: 'certain',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Specific yet unnamed or only partly identified.',
        examples: ['Certain passages in the chronicle remain debated by historians.'],
      },
    ],
  },
  {
    word: 'each',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Every individual member of a group considered separately.',
        examples: ['Each apprentice received a fresh sketchbook.'],
      },
    ],
  },
  {
    word: 'either',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'One or the other of two choices, or each of two sides.',
        examples: ['Tall cypresses lined either bank of the canal.'],
      },
    ],
  },
  {
    word: 'enough',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'As much or as many as needed to satisfy a requirement.',
        examples: ['There was enough daylight left to finish the sketch.'],
      },
    ],
  },
  {
    word: 'every',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'All individual members of a set without exception.',
        examples: ['Every lantern along the quay was trimmed before dusk.'],
      },
    ],
  },
  {
    word: 'few',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A small number of countable items; not many.',
        examples: ['Few travelers crossed the mountain ridge in February.'],
      },
    ],
  },
  {
    word: 'her',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with a female person previously mentioned.',
        examples: ['She placed her notebook beside the window.'],
      },
    ],
  },
  {
    word: 'his',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with a male person previously mentioned.',
        examples: ['He adjusted his spectacles before reading aloud.'],
      },
    ],
  },
  {
    word: 'its',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with a thing, animal, or organization.',
        examples: ['The river overflowed its stone embankment after the thaw.'],
      },
    ],
  },
  {
    word: 'less',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A smaller amount or degree of an uncountable substance or quality.',
        examples: ['The northern slope receives less winter sun.'],
      },
    ],
  },
  {
    word: 'little',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A small amount of an uncountable quantity; scarcely any.',
        examples: ['There was little doubt about the manuscript’s authenticity.'],
      },
    ],
  },
  {
    word: 'many',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A large, indefinite number of countable people or things.',
        examples: ['Many scholars consulted the royal observatory’s star charts.'],
      },
    ],
  },
  {
    word: 'more',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A greater or additional quantity or number of.',
        examples: ['The mason requested more lime mortar for the archway.'],
      },
    ],
  },
  {
    word: 'most',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'The greatest proportion, amount, or majority of.',
        examples: ['Most coastal villages rely on the morning ferry.'],
      },
    ],
  },
  {
    word: 'much',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A large amount or degree of an uncountable noun.',
        examples: ['Much patience is required when restoring aged parchment.'],
      },
    ],
  },
  {
    word: 'my',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with the speaker.',
        examples: ['My fountain pen needs a fresh bottle of ink.'],
      },
    ],
  },
  {
    word: 'neither',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Not the one and not the other of two choices.',
        examples: ['Neither harbor offered shelter from a southern gale.'],
      },
    ],
  },
  {
    word: 'no',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Not any; indicating complete absence of a noun.',
        examples: ['No clouds crossed the valley sky all afternoon.'],
      },
    ],
  },
  {
    word: 'other',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Additional, remaining, or distinct from the one already mentioned.',
        examples: ['Other letters from the same correspondence surfaced later.'],
      },
    ],
  },
  {
    word: 'our',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with the speaker and others.',
        examples: ['Our workshop overlooks the terraced garden.'],
      },
    ],
  },
  {
    word: 'own',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Used after a possessive determiner to emphasize exclusive personal belonging.',
        examples: ['She bound the volume with her own hands.'],
      },
    ],
  },
  {
    word: 'plenty of',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'A generously sufficient or abundant amount of.',
        examples: ['We packed plenty of dry cedar kindling for the cabin.'],
      },
    ],
  },
  {
    word: 'several',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'More than two but not very many.',
        examples: ['Several swallows nested beneath the stone cornice.'],
      },
    ],
  },
  {
    word: 'some',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'An unspecified amount or number of.',
        examples: ['Some pages carried delicate botanical drawings in the margins.'],
      },
    ],
  },
  {
    word: 'such',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Of the particular kind, character, or intense degree indicated.',
        examples: ['Such quiet craftsmanship takes decades to master.'],
      },
    ],
  },
  {
    word: 'that',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Demonstrative determiner identifying a specific singular item farther away in space, time, or discourse.',
        examples: ['That stone bell tower dates from the fourteenth century.'],
      },
    ],
  },
  {
    word: 'the',
    partOfSpeech: 'Article',
    definitions: [
      {
        definition: 'The definite article specifying a particular, known, or previously identified noun.',
        examples: ['The watchmaker examined the brass gear beneath a loupe.'],
      },
    ],
  },
  {
    word: 'their',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with people or things previously mentioned.',
        examples: ['The musicians packed their cases after the encore.'],
      },
    ],
  },
  {
    word: 'these',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Demonstrative determiner pointing to specific plural items close at hand.',
        examples: ['These sketches capture the light on the breakwater.'],
      },
    ],
  },
  {
    word: 'this',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Demonstrative determiner pointing to a specific singular item close at hand or just mentioned.',
        examples: ['This edition includes annotated notes on syntax.'],
      },
    ],
  },
  {
    word: 'those',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Demonstrative determiner pointing to specific plural items at a distance in space or time.',
        examples: ['Those distant pines mark the ridge trail.'],
      },
    ],
  },
  {
    word: 'various',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Several different kinds or individual examples of.',
        examples: ['Various craftsmen contributed carvings to the timber ceiling.'],
      },
    ],
  },
  {
    word: 'what',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Asking for specific identification of a noun, or exclaiming about its remarkable degree.',
        examples: ['What route did the surveyors mark on the coastal map?'],
      },
    ],
  },
  {
    word: 'whatever',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Any or every thing of a kind, without restriction.',
        examples: ['Take whatever tools you need from the bench.'],
      },
    ],
  },
  {
    word: 'which',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Asking for or specifying a selection from a known set of alternatives.',
        examples: ['Which edition of the dictionary sits on the reading desk?'],
      },
    ],
  },
  {
    word: 'whichever',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Any one chosen from a limited set of options.',
        examples: ['Select whichever chair catches the morning light.'],
      },
    ],
  },
  {
    word: 'whose',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Interrogative or relative possessive determiner asking or specifying ownership.',
        examples: ['Whose satchel was left beside the garden bench?'],
      },
    ],
  },
  {
    word: 'your',
    partOfSpeech: 'Determiner',
    definitions: [
      {
        definition: 'Possessive determiner indicating ownership or association with the person or people addressed.',
        examples: ['Your handwriting is remarkably clear and steady.'],
      },
    ],
  },
];

export const CLOSED_CLASS_BY_CATEGORY: Record<
  'prepositions' | 'conjunctions' | 'determiners_articles',
  LocalClosedClassEntry[]
> = {
  prepositions: LOCAL_PREPOSITIONS,
  conjunctions: LOCAL_CONJUNCTIONS,
  determiners_articles: LOCAL_DETERMINERS_ARTICLES,
};
