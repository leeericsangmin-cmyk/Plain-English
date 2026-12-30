export interface SimpleStyleInfo {
  simpleExplanation: string;
  simpleRecipe: string;
}

export const SIMPLE_STYLE_EXPLANATIONS: Record<string, SimpleStyleInfo> = {
  'absolute-clauses': {
    simpleExplanation: 'A quick "freeze-frame" snapshot at the start or end of a sentence that sets the scene without needing words like "because" or "when".',
    simpleRecipe: 'Name something + add what it did with "-ed" or "-ing" + put a comma + tell what happened next. (Example: "Hands shaking, the boy opened the box.")'
  },
  'non-finite-clauses': {
    simpleExplanation: 'A sentence shortcut that uses verbs ending in "-ing", "-ed", or starting with "to" instead of full verbs with past/present tense, keeping the action moving fast.',
    simpleRecipe: 'Start with an action word ending in "-ing" + comma + main sentence. (Example: "Looking through the telescope, she saw a shooting star.")'
  },
  'comparative-clauses': {
    simpleExplanation: 'A clause that measures two things against each other using words like "than" or "as... as".',
    simpleRecipe: 'Say something is more/less + use "than" + say what you are comparing it to. (Example: "The wind was colder than anyone expected.")'
  },
  'comment-clauses': {
    simpleExplanation: 'A little conversational aside popped into the middle of a sentence—like a wink to the reader (like "you see", "to be honest", or "I think").',
    simpleRecipe: 'Put your main sentence + drop in a little remark between commas. (Example: "The puzzle was, you see, much harder than it looked.")'
  },
  'complement-clauses': {
    simpleExplanation: 'A complete idea plugged right into words like "believed", "hoped", or "knew" to explain what someone is thinking or saying.',
    simpleRecipe: 'Say who thought or felt something + add "that" + write the full thought. (Example: "She knew that the sun would rise soon.")'
  },
  'anticipatory-it-clauses': {
    simpleExplanation: 'Starting a sentence with a placeholder "It" (like "It was obvious...") so you can save the biggest, most exciting part of your idea for the very end.',
    simpleRecipe: 'Start with "It is / It was" + add an adjective like "clear" or "true" + add "that" + finish your big point. (Example: "It was obvious that he loved animals.")'
  },
  'small-clauses': {
    simpleExplanation: 'A super-short mini clause that skips helper words like "to be" to make the description punchy and direct.',
    simpleRecipe: 'Subject + verb + target noun + description word with no "to be". (Example: "They considered the puppy very clever.")'
  },
  'cleft-pseudo-cleft-clauses': {
    simpleExplanation: 'Splitting your sentence in two to shine a bright spotlight on one special detail (like shining a flashlight in the dark).',
    simpleRecipe: 'Start with "It was [the thing you want to spotlight] that [did the action]". (Example: "It was the loud thunder that woke the dog.")'
  },
  'reduced-relative-clauses': {
    simpleExplanation: 'Trimming away extra words like "who is" or "which was" so your description stays crisp and fast-paced.',
    simpleRecipe: 'Put your noun + skip "who was" + go straight into an "-ed" or "-ing" word. (Example: "The letter hidden inside the book was forgotten.")'
  },
  'contact-clauses': {
    simpleExplanation: 'Connecting a description directly to a noun without using words like "that" or "which", making the sentence sound natural and spoken.',
    simpleRecipe: 'Noun + who did something without saying "that". (Example: "The toy he found in the attic was brand new.")'
  },
  'result-clauses': {
    simpleExplanation: 'Showing cause-and-effect so strongly that one thing happens because another was dialed up to maximum volume ("so... that").',
    simpleRecipe: 'Use "so [adjective] that [what happened as a result]". (Example: "The puppy was so tired that he fell asleep standing up.")'
  },
  'concessive-clauses': {
    simpleExplanation: 'Showing a surprising contrast using words like "although" or "even though"—admitting one thing, but showing that something unexpected still happened.',
    simpleRecipe: 'Start with "Although / Even though" + surprising fact + comma + what happened anyway. (Example: "Although it was raining hard, they played outside.")'
  },
  'tag-clauses': {
    simpleExplanation: 'A playful little question tacked onto the very end of a statement to check if the listener agrees with you.',
    simpleRecipe: 'Say your statement + add a quick question tag. (Example: "You enjoyed the story, didn\'t you?")'
  },
  'comparative-clauses-of-degree': {
    simpleExplanation: 'A see-saw sentence where two things grow or change together in perfect balance ("The more... the more...").',
    simpleRecipe: 'Start with "The [more/faster] you do X, the [more/better] Y gets." (Example: "The higher you climb, the colder the wind blows.")'
  },
  'subjunctive-clauses': {
    simpleExplanation: 'Expressing a wish, a rule, or an imaginary situation using special verb forms (like saying "if I were" instead of "if I was").',
    simpleRecipe: 'State a rule, wish, or demand + use the plain base verb or "were". (Example: "The teacher suggested that every student read quietly.")'
  },
  'purpose-clauses': {
    simpleExplanation: 'Clearly explaining why someone took an action so the reader knows their exact goal or plan.',
    simpleRecipe: 'Do an action + add "so that" + tell what you wanted to achieve. (Example: "She whispered so that she wouldn\'t wake the sleeping baby.")'
  },
  'free-relative-clauses': {
    simpleExplanation: 'Using words like "what", "where", or "whoever" to wrap an entire action into a single noun package.',
    simpleRecipe: 'Start with "What" + an action + treat it as the subject. (Example: "What surprised everyone was his gentle smile.")'
  },
  'sentential-relative-clauses': {
    simpleExplanation: 'Using ", which..." to comment on the whole story that just happened, rather than just talking about a single noun.',
    simpleRecipe: 'Write a full sentence + add ", which" + your comment on it. (Example: "He finished his chores before noon, which made his mother very happy.")'
  },
  'inverted-conditional-clauses': {
    simpleExplanation: 'A fancy, dramatic way of saying "If" by putting words like "Had", "Were", or "Should" first and dropping the word "if" completely.',
    simpleRecipe: 'Start with "Had I known" instead of "If I had known". (Example: "Had the storm paused, they would have reached home in daylight.")'
  },
  'content-clauses': {
    simpleExplanation: 'Unpacking an abstract idea (like a "rumor", "hope", or "fact") by adding a full explanation starting with "that".',
    simpleRecipe: 'Use words like "The fact that" or "The hope that" + full sentence. (Example: "The hope that spring would come soon kept their spirits high.")'
  },
  'verbless-clauses': {
    simpleExplanation: 'Leaving out the verb "is" or "was" entirely to create a punchy, poetic image with just descriptions.',
    simpleRecipe: 'Start with a description word + comma + main sentence. (Example: "Eager for the journey, the young traveler packed his bag.")'
  },
  'bare-infinitive-clauses': {
    simpleExplanation: 'Using basic action verbs without the word "to" right after sensing verbs like "see", "hear", or "watch".',
    simpleRecipe: 'Subject + "saw/watched/heard" + person/thing + action without "to". (Example: "She watched the red bird fly over the trees.")'
  },
  'optative-clauses': {
    simpleExplanation: 'A solemn wish, blessing, or prayer starting with words like "May" or "Long live".',
    simpleRecipe: 'Start with "May" + person/thing + wish. (Example: "May the sunshine brighten your journey today.")'
  },
  'negative-purpose-clauses': {
    simpleExplanation: 'A dramatic warning clause using the old word "lest" (meaning "so that... does NOT happen") to avoid danger.',
    simpleRecipe: 'Take an action + add "lest" + the bad thing you want to avoid. (Example: "He stepped carefully lest he trip on the dark stairs.")'
  },
  'exceptive-clauses': {
    simpleExplanation: 'Making a big statement and then gently carving out one single exception using "except that" or "save that".',
    simpleRecipe: 'State a general truth + add "except that" + mention the lone exception. (Example: "The house was quiet, except that an old clock ticked in the hall.")'
  },
  'pied-piped-relative-clauses': {
    simpleExplanation: 'A formal way of writing where prepositions (like "in", "on", "upon") stay glued to "which" or "whom" instead of dangling at the end.',
    simpleRecipe: 'Use "upon which" or "in which" instead of ending with "on" or "in". (Example: "The wooden chair on which the grandfather sat was well worn.")'
  },
  'exclamative-clauses': {
    simpleExplanation: 'An excited burst of wonder or surprise starting with "How" or "What a" to express strong feelings!',
    simpleRecipe: 'Start with "How [adjective]..." or "What a [noun]..." and end with an exclamation mark. (Example: "How brightly the morning stars glowed!")'
  },
  'proverbial-proportional-clauses': {
    simpleExplanation: 'A wise, storytelling comparison using "As... so..." to show that a lesson from nature or life applies directly to humans.',
    simpleRecipe: '"As [thing in nature happens], so [thing in human life happens]." (Example: "As the strong tree weathers the wind, so a kind heart endures troubles.")'
  },
  'hortative-clauses': {
    simpleExplanation: 'An encouraging cheer or call to teamwork starting with "Let us" (inviting everyone to join in).',
    simpleRecipe: 'Start with "Let us" + do an action together. (Example: "Let us work together and help those in need.")'
  },
  'infinitival-relative-clauses': {
    simpleExplanation: 'Using a "to-do" verb to explain what needs to be done with an object.',
    simpleRecipe: 'Name an object + add "to [verb]". (Example: "She had many wonderful books to read before bedtime.")'
  },
  'negative-inversion-clauses': {
    simpleExplanation: 'Starting with a negative word like "Never", "Rarely", or "Scarcely" and flipping the verb and subject for dramatic suspense!',
    simpleRecipe: 'Start with "Never had I..." instead of "I had never...". (Example: "Never had the children seen so magnificent a rainbow.")'
  },
  'parasitic-gap-clauses': {
    simpleExplanation: 'A clever sentence trick where one mentioned item neatly does double duty across two different actions without repeating itself.',
    simpleRecipe: 'Ask about or mention an item once, then describe two actions done to it. (Example: "Which drawing did she admire before coloring?")'
  },
  'simulative-adverbial-clauses': {
    simpleExplanation: 'Using "as if" or "as though" to make a scene feel dreamy, magical, or imaginative.',
    simpleRecipe: 'Describe an action + add "as if" + an imaginative comparison. (Example: "The puppy smiled as if he understood every word we said.")'
  },
  'locative-inversion-clauses': {
    simpleExplanation: 'Telling where something is located first, and putting the subject at the very end like a camera panning across a landscape!',
    simpleRecipe: 'Place description + verb + subject. (Example: "At the top of the hill stood a friendly old windmill.")'
  },
  'nominal-relative-clauses-with-ever': {
    simpleExplanation: 'Using words like "whatever" or "whoever" to cover every possible choice without limits.',
    simpleRecipe: 'Start with "Whatever" + action + makes up your subject. (Example: "Whatever you choose to build will turn out great.")'
  },
  'absolute-exception-clauses': {
    simpleExplanation: 'Starting with "Excepting" or "Barring" to set aside one special case before stating your rule.',
    simpleRecipe: '"Excepting [one special thing], the rest of the team was ready." (Example: "Excepting a brief shower at noon, the sunny day was perfect.")'
  },
  'bare-relative-clauses': {
    simpleExplanation: 'A speedy storytelling trick where words like "who" or "that" are left out so the description clicks instantly into place.',
    simpleRecipe: 'Name someone + immediately give their description without "who". (Example: "There was a kind doctor lived down the lane.")'
  },
  'prepositional-clefts': {
    simpleExplanation: 'Putting "It was by..." or "It was through..." at the start to spotlight the exact tool, place, or time that made something happen.',
    simpleRecipe: '"It was through [method] that [goal was reached]." (Example: "It was through daily practice that she learned the song.")'
  },
  'retrospective-to-infinitive-clauses': {
    simpleExplanation: 'Telling a story that ends with an unexpected surprise or realization using "only to find" or "only to learn".',
    simpleRecipe: 'Do an action + add "only to discover / find" + surprise ending. (Example: "He ran all the way to the station only to find the train had already left.")'
  },
  'correlative-adverbial-clauses-of-contrast': {
    simpleExplanation: 'A balanced "Whether... or..." sentence proving that something remains true no matter which option happens.',
    simpleRecipe: '"Whether it rains or the sun shines, we are going to the park." (Example: "Whether we win or lose, we will play our best.")'
  },
  'pro-verbal-do-clauses': {
    simpleExplanation: 'Using the helper word "did so" or "did likewise" so you don’t have to repeat a long action phrase twice.',
    simpleRecipe: 'Person A did an action + and Person B "did so too". (Example: "Anna washed her hands, and Leo did so as well.")'
  },
  'tough-movement-clauses': {
    simpleExplanation: 'Moving the thing being worked on to the front to show how easy or hard it is to do.',
    simpleRecipe: 'Item + "is hard/easy to" + verb. (Example: "This old riddle is difficult to solve without a clue.")'
  },
  'subject-to-subject-raising-clauses': {
    simpleExplanation: 'Using words like "seems" or "appears" to describe what something looks like when you are not 100% sure yet.',
    simpleRecipe: 'Noun + "seems to be / appears to be" + description. (Example: "The distant boat seemed to float on clouds of mist.")'
  },
  'wh-ever-universal-concessive-clauses': {
    simpleExplanation: 'A brave sentence showing that your decision will not change, no matter what happens ("Whatever happens, I will help you").',
    simpleRecipe: '"Whatever / Wherever [happens], [I will still do this]." (Example: "Whatever challenges arise, the team will stand together.")'
  },
  'directional-path-preposing-clauses': {
    simpleExplanation: 'Starting with a direction (like "Into the room..." or "Down the lane...") to launch the reader right into the motion!',
    simpleRecipe: 'Direction words + motion verb + subject. (Example: "Into the sunny yard bounded the excited puppy.")'
  },
  'comparative-inversion-clauses': {
    simpleExplanation: 'A neat, formal way to compare things by flipping the verb and subject after "as" or "than" (like "...as did his father").',
    simpleRecipe: 'Main sentence + "as did / as was" + subject. (Example: "The daughter loved exploring the woods, as did her older brother.")'
  },
  'bare-present-participle-adjunct-clauses': {
    simpleExplanation: 'Adding an "-ing" action to the end of your sentence to show two things happening at the exact same moment (like walking while whistling).',
    simpleRecipe: 'Main sentence + comma + "-ing" action. (Example: "The girl sat on the porch, watching the fireflies in the grass.")'
  },
  'across-the-board-movement-clauses': {
    simpleExplanation: 'Talking about a single favorite thing that gets two separate actions in a row with perfect balance.',
    simpleRecipe: 'Name the thing + tell two things people do to it. (Example: "This was the tree house the kids built in June and painted in July.")'
  },
  'right-node-raising-clauses': {
    simpleExplanation: 'Building suspense by giving two different feelings about the same thing and naming that thing only once at the very end.',
    simpleRecipe: 'Person loved, but also feared, [the mysterious tower]. (Example: "She quietly admired, yet gently corrected, her little brother\'s drawing.")'
  },
  'pseudogapping-clauses': {
    simpleExplanation: 'Skipping the repeated verb in the second half of a comparison while keeping the two different objects clear.',
    simpleRecipe: 'Person A likes apples, and Person B would [skip verb] oranges. (Example: "Emma chose the blue kite, and Sam would the red one.")'
  },
  'stripping-clauses': {
    simpleExplanation: 'Trimming everything in the second half down to a single punchy word or phrase for extra emphasis.',
    simpleRecipe: 'Main sentence + comma + "and especially [one thing]". (Example: "He loved all summer sports, especially swimming.")'
  },
  'comparative-subdeletion-clauses': {
    simpleExplanation: 'Comparing two different ingredients or counts to show an interesting balance.',
    simpleRecipe: 'Sentence comparing quantity of X to quantity of Y. (Example: "The garden produced more tomatoes than the family had jars to can them.")'
  },
  'sluicing-clauses': {
    simpleExplanation: 'Leaving a cliffhanger question with just words like "who" or "why" because the rest of the sentence is already understood!',
    simpleRecipe: 'Say something happened + but nobody knows "who / why". (Example: "A mystery gift arrived on the porch, but no one knew who sent it.")'
  },
  'gapping-clauses': {
    simpleExplanation: 'Deleting the repeated action verb in the second half of a paired sentence for neat, tidy balance.',
    simpleRecipe: 'Person A ate an apple, and Person B [no verb needed] an orange. (Example: "Mia painted a landscape, and Noah a sailboat.")'
  },
  'topic-fronting-clauses': {
    simpleExplanation: 'Taking the object you are talking about and placing it right at the very beginning of the sentence to announce your topic.',
    simpleRecipe: 'Put the object first + then subject + verb. (Example: "This shiny seashell I found along the shore yesterday.")'
  },
  'focus-fronting-clauses': {
    simpleExplanation: 'Starting your sentence with the most exciting or surprising description word to shock the reader awake!',
    simpleRecipe: 'Exciting adjective + verb + subject. (Example: "Loud was the cheer that echoed across the stadium.")'
  },
  'subject-to-object-raising-clauses': {
    simpleExplanation: 'Stating your evaluation or judgment of something by treating it as a proven fact.',
    simpleRecipe: 'Subject + "believed/proved" + object + "to be" + description. (Example: "The science teacher proved the experiment to be a great success.")'
  },
  'reciprocal-anaphor-clauses': {
    simpleExplanation: 'Using words like "each other" or "one another" to show two or more friends doing the same thing together in harmony.',
    simpleRecipe: 'Two people + do an action to "each other". (Example: "The two best friends helped each other with their homework.")'
  },
  'null-prep-relative-clauses': {
    simpleExplanation: 'Dropping little prepositions like "on which" or "in which" when talking about a time or place, so it sounds light and natural.',
    simpleRecipe: 'Time word + who did what without "on which". (Example: "She remembered the sunny afternoon they built the treehouse.")'
  },
  'resumptive-pronoun-relative-clauses': {
    simpleExplanation: 'Adding a helpful reminder pronoun like "he", "her", or "it" deep inside a long describing clause so the reader never forgets who or what you meant.',
    simpleRecipe: 'Person/thing + "that / who" + nested clause + reminder pronoun ("he/him/it"). (Example: "That is the neighbor who we worried that if she moved away, the block would feel quiet.")'
  },
  'parenthetical-as-clauses': {
    simpleExplanation: 'Tucking a short "as [someone] says/knows" side note right inside or at the end of a sentence so the main fact takes center stage.',
    simpleRecipe: 'Main fact + comma + "as [person] noted/remembered" + comma + rest of sentence. (Example: "The old bakery, as everyone in town knows, makes the freshest sourdough.")'
  },
  'left-dislocation-clauses': {
    simpleExplanation: 'Naming a person or thing right at the very front of the sentence, pausing with a comma, and then pointing back to it with a pronoun like "he", "she", or "it".',
    simpleRecipe: 'Spotlight topic + comma + full sentence using "he/she/it/them". (Example: "That red bicycle in the garage, my uncle fixed it for me last weekend.")'
  },
  'inverted-exclamative-clauses': {
    simpleExplanation: 'Flipping the verb and subject like a yes-or-no question—not to ask anything, but to burst out with excitement or surprise!',
    simpleRecipe: 'Start with "Was / Did / Isn\'t" + subject + exciting description + "!". (Example: "Isn\'t this homemade lemonade refreshing on a hot afternoon!")'
  },
  'free-choice-indiscriminative-clauses': {
    simpleExplanation: 'Using "no matter" or "regardless of" with a wh-word to show that your main point stays true under every single possibility.',
    simpleRecipe: '"No matter / Regardless of" + wh-word clause + comma + main promise. (Example: "No matter how late the train arrives, we will wait for you at the station.")'
  },
  'transparent-free-relatives': {
    simpleExplanation: 'Wrapping a tentative description in "what looks like" or "what used to be" so you can describe something cautiously right inside a normal sentence.',
    simpleRecipe: 'Main action + "what seemed to be / what passed for" + description. (Example: "We rested inside what looked like an old stone boathouse by the lake.")'
  },
  'incredulity-response-clauses': {
    simpleExplanation: 'Reacting in shock or disbelief by pairing an object pronoun like "Me" or "Him" with a plain, untensed verb—just like saying "What, me worry?!"',
    simpleRecipe: '"Me / Him / Her / Them" + comma (optional) + bare action verb + "?!". (Example: "Him, wake up before six in the morning?!")'
  },
  'pseudo-coordination-clauses': {
    simpleExplanation: 'Linking a posture or starter verb like "go", "sit", or "try" with "and" plus a main action so both verbs describe one single connected activity.',
    simpleRecipe: '"Go / Come / Sit / Try" + "and" + main verb phrase. (Example: "Please go and check if the library door is unlocked.")'
  },
  'antecedent-contained-deletion-clauses': {
    simpleExplanation: 'Cutting off a repeated verb at the end of a "that..." clause with a helping verb like "did" or "had", even though that short clause sits right inside the action it copies.',
    simpleRecipe: 'Subject + verb + "every / all [object] that" + second subject + helping verb ("did / had / could"). (Example: "Maya read every mystery novel that her brother did.")'
  },
  'right-dislocation-clauses': {
    simpleExplanation: 'Using a quick pronoun like "it", "he", or "she" in your main sentence, then naming the exact person or thing at the very end as a clear afterthought.',
    simpleRecipe: 'Full sentence with "he/she/it/they" + comma + full name or description at the end. (Example: "She always remembers everyone\'s birthday, my grandmother.")'
  },
  'correlative-comparative-clauses': {
    simpleExplanation: 'Matching two "The more... the more..." halves together to show that as one thing changes, a second thing changes right along with it.',
    simpleRecipe: '"The" + comparative ("more / faster / taller") + first clause + comma + "the" + comparative + result clause. (Example: "The earlier we leave for the beach, the better parking spot we find.")'
  },
  'split-antecedent-relative-clauses': {
    simpleExplanation: 'Using one plural "who" or "that" clause at the end of a sentence to describe two separate people or things mentioned in different spots earlier in the sentence.',
    simpleRecipe: 'First person/thing + verb + second person/thing + "who / that" + shared plural action. (Example: "A baker met a painter who had both grown up on the same quiet street.")'
  },
  'swiping-clauses': {
    simpleExplanation: 'Shortening a follow-up question down to just a wh-word flipped in front of its preposition—like saying "who with?", "what about?", or "where to?"',
    simpleRecipe: 'Main statement + "but/though [subject] didn\'t know" + wh-word + preposition ("who with / what for / where to"). (Example: "Noah went to the movies, but he never told us who with.")'
  },
  'sprouting-clauses': {
    simpleExplanation: 'Leaving just one short question word at the end ("why", "what", "how") to ask about an unmentioned detail that was only hinted at in the first half of the sentence.',
    simpleRecipe: 'Complete first statement (with an unspoken detail) + "but/yet [subject] didn\'t say" + single wh-word. (Example: "Lily already ate dinner, though I have no idea what.")'
  },
  'fragment-answers': {
    simpleExplanation: 'Answering a question directly with just the key word or phrase—leaving out all the repeated words from the question while still counting as a complete grammatical reply.',
    simpleRecipe: 'Question + dash + just the exact answering phrase (person, place, or thing). (Example: "Who baked these lemon scones? — Our neighbor down the hall.")'
  },
  'inverted-so-neither-clauses': {
    simpleExplanation: 'Starting a matching clause with "so" (for yes) or "neither" (for no) and flipping the helping verb before the subject to say someone else shares the exact same experience.',
    simpleRecipe: 'First statement + "and so / and neither" + helping verb ("did / does / can / will") + second subject. (Example: "Ben loves rainy afternoons, and so does his little sister.")'
  },
  'double-modal-epistemic-clauses': {
    simpleExplanation: 'Stacking two helper verbs like "might could" or "might should" in regional English to make a suggestion or plan sound extra polite, gentle, or tentative.',
    simpleRecipe: 'Subject + "might / may" + "could / should / ought to" + base action verb. (Example: "We might could stop by the farmers market on our way home.")'
  },
  'echo-question-clauses': {
    simpleExplanation: 'Repeating someone\'s sentence in normal statement order, but dropping a stressed question word like "what?" or "where?" right into the surprising spot you didn\'t catch or can\'t believe.',
    simpleRecipe: 'Repeat the statement order + put stressed "what / who / where / how much" right in the missing slot + "?". (Example: "You found a baby turtle inside your what?")'
  }
};

export function getSimpleExplanationForStyle(styleId: string): SimpleStyleInfo {
  return SIMPLE_STYLE_EXPLANATIONS[styleId] || {
    simpleExplanation: 'A special sentence pattern that arranges words to create rhythm, clarity, and style.',
    simpleRecipe: 'Combine your ideas using this pattern to make your writing stand out!'
  };
}
