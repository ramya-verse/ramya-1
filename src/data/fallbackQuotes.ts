import type { CategoryId, MoodId } from '../types/quote';

export interface CuratedQuoteEntry {
  text: string;
  author: string;
  mood: MoodId;
  category: CategoryId;
}

export const CURATED_QUOTES: CuratedQuoteEntry[] = [
  // Happy
  {
    text: 'Joy rarely arrives with fireworks; it slips in quietly through warm light, honest laughter, and a heart willing to notice.',
    author: 'Clara Bennett',
    mood: 'happy',
    category: 'happiness',
  },
  {
    text: 'Keep a small collection of ordinary moments that made you smile—they are the real proof of a rich life.',
    author: 'Elena Morales',
    mood: 'happy',
    category: 'life',
  },
  {
    text: 'The right friends turn a quiet Tuesday evening into a story you will retell for twenty years.',
    author: 'Marcus Reid',
    mood: 'happy',
    category: 'friendship',
  },
  {
    text: 'Happiness expands the moment you stop waiting for a grand occasion and begin celebrating the small progress in front of you.',
    author: 'Hannah Sato',
    mood: 'happy',
    category: 'self-growth',
  },
  {
    text: 'To be loved deeply and to laugh freely on the same afternoon is the quietest kind of wealth.',
    author: 'Nora Lindholm',
    mood: 'happy',
    category: 'love',
  },
  {
    text: 'Let your enthusiasm be unmistakable; good energy quietly opens doors that perfection never could.',
    author: 'Devon Brooks',
    mood: 'happy',
    category: 'success',
  },
  {
    text: 'Celebrate how far you have traveled before you measure how much road remains.',
    author: 'Amina Patel',
    mood: 'happy',
    category: 'motivation',
  },

  // Sad
  {
    text: 'Even the longest winter is quietly preparing the soil for things you cannot yet see.',
    author: 'Julian Mercer',
    mood: 'sad',
    category: 'life',
  },
  {
    text: 'Softness after heartbreak is not weakness; it is the courage to stay open to warmth again.',
    author: 'Claire Laurent',
    mood: 'sad',
    category: 'love',
  },
  {
    text: 'You do not have to solve your entire future tonight. Resting inside a heavy hour is allowed.',
    author: 'Maya Lin',
    mood: 'sad',
    category: 'self-growth',
  },
  {
    text: 'True friendship is someone who sits beside you in the quiet rain without demanding you pretend it is sunny.',
    author: 'Owen Gallagher',
    mood: 'sad',
    category: 'friendship',
  },
  {
    text: 'Some days healing looks like a breakthrough; other days it simply looks like making tea and breathing again.',
    author: 'Sophia Grant',
    mood: 'sad',
    category: 'happiness',
  },
  {
    text: 'Not every slow chapter is a failure. Roots grow in the dark long before the leaves reach the sun.',
    author: 'David Okafor',
    mood: 'sad',
    category: 'motivation',
  },
  {
    text: 'Let sorrow sharpen your empathy rather than harden your hope.',
    author: 'Amara Reyes',
    mood: 'sad',
    category: 'success',
  },

  // Motivated
  {
    text: 'Small, unglamorous actions repeated with devotion outlast every burst of sudden inspiration.',
    author: 'Daniel Park',
    mood: 'motivated',
    category: 'success',
  },
  {
    text: 'Start before the conditions feel flawless. Clarity is a reward for movement, not a ticket to begin.',
    author: 'Priya Nair',
    mood: 'motivated',
    category: 'motivation',
  },
  {
    text: 'Every version of you that refused to quit built the staircase your future self is about to climb.',
    author: 'Lucas Hayes',
    mood: 'motivated',
    category: 'self-growth',
  },
  {
    text: 'Treat today like a blank studio canvas: keep what works, refine what misses, and sign it with effort.',
    author: 'Tessa Morgan',
    mood: 'motivated',
    category: 'life',
  },
  {
    text: 'Surround yourself with builders who remind you how big the sky is whenever you start thinking too small.',
    author: 'Kiran Rao',
    mood: 'motivated',
    category: 'friendship',
  },
  {
    text: 'When you love the craft enough to show up on ordinary mornings, excellence becomes a habit.',
    author: 'Mateo Silva',
    mood: 'motivated',
    category: 'love',
  },
  {
    text: 'Momentum is a gentle spark—protect it with focus and it will brighten the whole season.',
    author: 'Grace Kim',
    mood: 'motivated',
    category: 'happiness',
  },

  // Confident
  {
    text: 'Quiet self-trust needs no applause; it walks into the room already knowing its worth.',
    author: 'Simone Ellis',
    mood: 'confident',
    category: 'self-growth',
  },
  {
    text: 'You are not here to shrink until everyone is comfortable. You are here to take up the space your honesty deserves.',
    author: 'Rohan Mehta',
    mood: 'confident',
    category: 'motivation',
  },
  {
    text: 'Real success feels steady, not loud—it is keeping your promises to yourself when nobody is watching.',
    author: 'Caleb Foster',
    mood: 'confident',
    category: 'success',
  },
  {
    text: 'Love yourself deeply enough to ask for kindness, consistency, and mutual respect without apologizing.',
    author: 'Leila Haddad',
    mood: 'confident',
    category: 'love',
  },
  {
    text: 'Your unique rhythm is your advantage. Stop comparing your chapter three to someone else’s highlight reel.',
    author: 'Zoe Alvarez',
    mood: 'confident',
    category: 'life',
  },
  {
    text: 'Carry your joy unapologetically; people who genuinely care for you will always celebrate your light.',
    author: 'Ethan Cole',
    mood: 'confident',
    category: 'friendship',
  },
  {
    text: 'Confidence begins the day you realize your own approval is the only signature that truly counts.',
    author: 'Nadia Novak',
    mood: 'confident',
    category: 'happiness',
  },

  // Peaceful
  {
    text: 'Nothing important is lost when you slow your pace enough to actually taste the morning.',
    author: 'Kenji Takahashi',
    mood: 'peaceful',
    category: 'life',
  },
  {
    text: 'Peace is not the absence of noise; it is building a quiet room inside yourself that you can visit anytime.',
    author: 'Miriam Shaw',
    mood: 'peaceful',
    category: 'self-growth',
  },
  {
    text: 'The deepest love feels like exhaling after holding your breath for years.',
    author: 'Isabel Cruz',
    mood: 'peaceful',
    category: 'love',
  },
  {
    text: 'You have enough time to build what matters—hurry rarely improves anything worth keeping.',
    author: 'Arthur Chen',
    mood: 'peaceful',
    category: 'success',
  },
  {
    text: 'A calm mind notices blessings that a rushed schedule walks straight past.',
    author: 'Freya Lind',
    mood: 'peaceful',
    category: 'happiness',
  },
  {
    text: 'May you find friendships where silence feels just as warm and easy as conversation.',
    author: 'Samira Ali',
    mood: 'peaceful',
    category: 'friendship',
  },
  {
    text: 'Steady progress made with a peaceful heart will always take you further than frantic effort.',
    author: 'Gabriel Ortiz',
    mood: 'peaceful',
    category: 'motivation',
  },

  // Stressed
  {
    text: 'Not every urgent voice deserves a place on today’s list. Choose one meaningful step and let the rest wait.',
    author: 'Rachel Verma',
    mood: 'stressed',
    category: 'motivation',
  },
  {
    text: 'Rest is not the opposite of ambition; it is the bridge that keeps your ambition from burning out.',
    author: 'Liam Harper',
    mood: 'stressed',
    category: 'success',
  },
  {
    text: 'Your shoulders were not built to carry tomorrow’s worries alongside today’s coffee. Put them down for an hour.',
    author: 'Ananya Sen',
    mood: 'stressed',
    category: 'self-growth',
  },
  {
    text: 'Life asks you to be present, not invincible. Ask for help and breathe a little deeper.',
    author: 'Benji Navarro',
    mood: 'stressed',
    category: 'life',
  },
  {
    text: 'One honest conversation with someone who loves you can cut the weight of a bad week in half.',
    author: 'Sora Watanabe',
    mood: 'stressed',
    category: 'friendship',
  },
  {
    text: 'Give yourself the same gentle patience you would offer to someone you adore on their hardest day.',
    author: 'Clara Diaz',
    mood: 'stressed',
    category: 'love',
  },
  {
    text: 'Storm clouds are loud, yet they are always passing visitors across a much steadier sky.',
    author: 'Theo Martin',
    mood: 'stressed',
    category: 'happiness',
  },
];
