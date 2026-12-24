const BEAR_TAGS = ['bear', 'loss', 'short', 'short-hole', 'short-low', 'ss'] as const;

const BULL_TAGS = ['ath', 'bid', 'bull', 'slow-grind', 'trend', 'uppies'] as const;

const DOUBLE_TOP_TAGS = ['double', 'double-top', 'dt'] as const;

const FTV_TAGS = ['friday', 'ftv'] as const;

const SHORT_HOLE_TAGS = ['short', 'short-hole', 'short-low', 'ss'] as const;

const VWAP_TAGS = ['vwap'] as const;

const WICK_TEST_TAGS = ['wick', 'wick-test'] as const;

const MARKET_TAGS = [
	'chop',
	'margin',
	'margin-call',
	'pa',
	'pullback',
	'range',
	'slow',
	'squeeze',
	'volatile'
] as const;

const MISC_TAGS = [
	'awchutally',
	'breakeven',
	'chad',
	'cobd',
	'debt',
	'fakeout',
	'farley',
	'feel',
	'fomo',
	'fool',
	'gg',
	'kermit',
	'namaste',
	'paper-hands',
	'slippage',
	'ss-curse',
	'stream',
	'stupid',
	'tea',
	'tilt',
	'yoda'
] as const;

const PLATFORM_TAGS = ['rithmic', 'sierra', 'tradester'] as const;

const PROP_TAGS = ['funded', 'prop'] as const;

const STRATEGY_TAGS = [
	'double-bottom',
	'fvg',
	'ict',
	'onh-fakeout',
	'pattern',
	'scalp',
	'stop',
	'stop-run',
	'vwap',
	'wick',
	'wick-test'
] as const;

const SYMBOL_TAGS = ['es', 'nq', 'spy', 'ym'] as const;

export const TAGS = [
	...BEAR_TAGS,
	...BULL_TAGS,
	...DOUBLE_TOP_TAGS,
	...FTV_TAGS,
	...MARKET_TAGS,
	...MISC_TAGS,
	...PLATFORM_TAGS,
	...PROP_TAGS,
	...STRATEGY_TAGS,
	...SYMBOL_TAGS
] as const;

type MemeTag = (typeof TAGS)[number];

export type Meme = {
	readonly filename: string;
	readonly tags: readonly MemeTag[];
	readonly title: string;
};

export const MEMES = {
	'ahh-shit-ftv-friday': {
		filename: 'ahh-shit-ftv-friday.png',
		tags: ['slow-grind', 'trend', ...FTV_TAGS],
		title: 'Ahh Shit. FTV.'
	},
	'ahh-shit-the-slow-grind': {
		filename: 'ahh-shit-the-slow-grind.png',
		tags: ['slow-grind', 'trend'],
		title: 'Ahh Shit. The slow grind.'
	},
	'anyone-got-any-shorts': {
		filename: 'anyone-got-any-shorts.gif',
		tags: ['short', 'ss'],
		title: 'Anyone got any shorts?'
	},
	'are-lows-in-or-am-i-a-dumbass': {
		filename: 'are-lows-in-or-am-i-a-dumbass.gif',
		tags: ['fool', 'short', 'short-low', 'ss'],
		title: 'Are lows in for the day? Or am I a dumbass?'
	},
	'awchutally-prop-deals': {
		filename: 'awchutally-prop-deals.png',
		tags: ['awchutally', 'prop'],
		title: 'Awchutally Prop Deals'
	},
	balance: {
		filename: 'balance.gif',
		tags: ['chop', 'range'],
		title: 'Balance'
	},
	'bear-fight': {
		filename: 'bear-fight.gif',
		tags: ['bear'],
		title: 'Bear Fight'
	},
	'close-the-market': {
		filename: 'close-the-market.gif',
		tags: ['loss', 'tilt'],
		title: 'Close the market!!!'
	},
	'cobd-gang': {
		filename: 'cobd-gang.png',
		tags: ['cobd'],
		title: 'C.O.B.D GANG'
	},
	'cobd-sierra': {
		filename: 'cobd-sierra.png',
		tags: ['cobd', 'sierra'],
		title: 'C.O.B.D Sierra'
	},
	'cobd-tradester': {
		filename: 'cobd-tradester.png',
		tags: ['cobd', 'tradester'],
		title: 'C.O.B.D Tradester'
	},
	'double-top': {
		filename: 'double-top.png',
		tags: [...DOUBLE_TOP_TAGS],
		title: 'Double Top'
	},
	'enter-on-the-stop-run': {
		filename: 'enter-on-the-stop-run.gif',
		tags: ['stop-run', 'yoda'],
		title: 'Enter on the stop run, do not be the stop run'
	},
	'es-and-nq': {
		filename: 'es-and-nq.gif',
		tags: ['es', 'nq'],
		title: 'ES & NQ'
	},
	'es-on-vacay': {
		filename: 'es-on-vacay.png',
		tags: ['chop', 'es', 'range', 'slow'],
		title: 'ES on Vacay'
	},
	'fader-ade': {
		filename: 'fader-ade.gif',
		tags: ['trend'],
		title: 'Fader-ade'
	},
	'fading-a-trend-day': {
		filename: 'fading-a-trend-day.gif',
		tags: ['farley', 'loss', 'trend'],
		title: 'Fading a trend day'
	},
	'fading-trend-days-clown': {
		filename: 'fading-trend-days-clown.gif',
		tags: ['fool', 'trend'],
		title: 'What people look like who fade trend days'
	},
	'feel-aths': {
		filename: 'feel-aths.png',
		tags: ['ath', 'feel'],
		title: 'Feel ATHs'
	},
	'fix-that-poor-high': {
		filename: 'fix-that-poor-high.gif',
		tags: ['bull', 'pa'],
		title: 'Time to fix that poor high'
	},
	'fix-that-poor-low': {
		filename: 'fix-that-poor-low.gif',
		tags: ['bear', 'pa'],
		title: 'Time to fix that poor low'
	},
	'friday-not-ftv': {
		filename: 'friday-not-ftv.png',
		tags: [...FTV_TAGS],
		title: 'Friday, Not FTV'
	},
	'ftv-friday-with-a-side-of-snow': {
		filename: 'ftv-friday-with-a-side-of-snow.png',
		tags: [...FTV_TAGS],
		title: 'FTV Friday with a side of snow'
	},
	'ftv-hype': {
		filename: 'ftv-hype.png',
		tags: [...FTV_TAGS],
		title: 'FTV Hype'
	},
	funded: {
		filename: 'funded.png',
		tags: ['debt', 'funded', 'prop'],
		title: '"Funded"'
	},
	'gg-easy-noobs': {
		filename: 'gg-easy-noobs.gif',
		tags: ['gg'],
		title: 'GG Easy Noobs'
	},
	'got-any-ftv': {
		filename: 'got-any-ftv.png',
		tags: [...FTV_TAGS],
		title: 'Got Any FTV?'
	},
	'got-any-vwap': {
		filename: 'got-any-vwap.png',
		tags: [...VWAP_TAGS],
		title: 'Got Any VWAP?'
	},
	'head-and-shoulders-traders-waiting': {
		filename: 'head-and-shoulders-traders-waiting.gif',
		tags: ['pattern'],
		title: 'Head and shoulders traders waiting for their strategy to be profitable'
	},
	'holy-shit-it-is-vwap': {
		filename: 'holy-shit-it-is-vwap.png',
		tags: [...VWAP_TAGS],
		title: 'Holy Shit It Is VWAP'
	},
	'i-need-a-beer': {
		filename: 'i-need-a-beer.png',
		tags: ['prop', 'tilt'],
		title: 'I need a beer.'
	},
	'i-suck': {
		filename: 'i-suck.gif',
		tags: ['farley', 'loss', 'tilt'],
		title: 'I Suck'
	},
	'i-want-to-squeeze-them': {
		filename: 'i-want-to-squeeze-them.gif',
		tags: ['squeeze'],
		title: 'I want to squeeze them'
	},
	'it-went-up-again': {
		filename: 'it-went-up-again.gif',
		tags: ['bull', 'uppies'],
		title: 'It went up again!'
	},
	'just-a-few-ticks-scalp': {
		filename: 'just-a-few-ticks-scalp.gif',
		tags: ['scalp'],
		title: 'Just a few ticks scalp'
	},
	'just-keep-trending-swimming': {
		filename: 'just-keep-trending-swimming.png',
		tags: ['bull', 'trend'],
		title: 'Just Keep Trending (Swimming)'
	},
	'love-you-chat': {
		filename: 'love-you-chat.gif',
		tags: ['stream'],
		title: 'Love You Chat (JK)'
	},
	'lured-in-again': {
		filename: 'lured-in-again.png',
		tags: [...SHORT_HOLE_TAGS],
		title: 'Lured In Again'
	},
	'margin-call': {
		filename: 'margin-call.png',
		tags: ['farley', 'margin', 'margin-call', 'tilt'],
		title: 'Margin Call'
	},
	'mms-hunting-stops': {
		filename: 'mms-hunting-stops.gif',
		tags: ['stop-run'],
		title: "MM's getting ready to hunt stops"
	},
	'nailing-ftv-friday': {
		filename: 'nailing-ftv-friday.gif',
		tags: ['farley', ...FTV_TAGS],
		title: 'You and your trading buddy nailing FTV Friday'
	},
	namaste: {
		filename: 'namaste.png',
		tags: ['chop', 'namaste', 'range'],
		title: 'Namaste'
	},
	'never-wrong-just-early': {
		filename: 'never-wrong-just-early.png',
		tags: ['yoda'],
		title: 'Never Wrong, Just Early'
	},
	'no-stop-losses': {
		filename: 'no-stop-losses.gif',
		tags: ['fool', 'stop'],
		title: 'No Stop Losses'
	},
	'not-so-fast-nq': {
		filename: 'not-so-fast-nq.png',
		tags: ['nq'],
		title: 'Not so fast NQ'
	},
	'nq-meets-ym': {
		filename: 'nq-meets-ym.png',
		tags: ['nq', 'ym', 'yoda'],
		title: 'NQ Meets YM'
	},
	'off-stream-recovery-arc': {
		filename: 'off-stream-recovery-arc.png',
		tags: ['loss', 'stream'],
		title: 'Off-Stream Recovery Arc'
	},
	'oh-no': {
		filename: 'oh-no.gif',
		tags: ['bull'],
		title: 'Oh no'
	},
	'ok-im-long': {
		filename: 'ok-im-long.gif',
		tags: ['bull', 'loss'],
		title: "OK I'm long"
	},
	'ol-reliable': {
		filename: 'ol-reliable.png',
		tags: [...FTV_TAGS],
		title: "Ol' Reliable"
	},
	'one-simply-waits-for-stop-run': {
		filename: 'one-simply-waits-for-stop-run.png',
		tags: ['stop-run'],
		title: 'One simply waits for stop-run'
	},
	'oops-wrong-way': {
		filename: 'oops-wrong-way.gif',
		tags: ['fakeout', 'loss'],
		title: 'Oops, Wrong Way'
	},
	'paper-hands': {
		filename: 'paper-hands.gif',
		tags: ['paper-hands'],
		title: 'Paper Hands'
	},
	'patterns-work-trust-me-bro': {
		filename: 'patterns-work-trust-me-bro.png',
		tags: ['fvg', 'ict', 'pattern', 'tilt'],
		title: 'Patterns Work...Trust me bro'
	},
	'please-turn-green': {
		filename: 'please-turn-green.gif',
		tags: ['bear'],
		title: 'Please turn green, for the love of God!'
	},
	'pooh-red': {
		filename: 'pooh-red.gif',
		tags: ['bear'],
		title: 'Pooh Red'
	},
	'pooh-stuck': {
		filename: 'pooh-stuck.gif',
		tags: ['bear', 'short'],
		title: 'Pooh Stuck'
	},
	'price-action-is-not-real': {
		filename: 'price-action-is-not-real.png',
		tags: ['pa', 'volatile'],
		title: 'Price Action is NOT Real'
	},
	'prop-firm-evangelist': {
		filename: 'prop-firm-evangelist.png',
		tags: ['prop'],
		title: 'Prop Firm Evangelist'
	},
	'pullback-for-the-love-of-god': {
		filename: 'pullback-for-the-love-of-god.png',
		tags: ['farley', 'pullback'],
		title: 'Pullback...FOR THE LOVE OF GOD'
	},
	'pumping-spy': {
		filename: 'pumping-spy.png',
		tags: ['bull', 'spy'],
		title: 'Pumping SPY / Pumping spy'
	},
	'screenshot-in-profit-closing-breakeven': {
		filename: 'screenshot-in-profit-closing-breakeven.gif',
		tags: ['breakeven', 'fool', 'ss-curse'],
		title: 'Posting your trade screenshot in profit and closing breakeven'
	},
	'self-sabotage': {
		filename: 'self-sabotage.png',
		tags: [...SHORT_HOLE_TAGS],
		title: 'Self Sabotage'
	},
	'sell-sell-sell': {
		filename: 'sell-sell-sell.gif',
		tags: ['bear', 'volatile'],
		title: 'Sell, sell, sell!'
	},
	'sierra-hero': {
		filename: 'sierra-hero.png',
		tags: ['sierra'],
		title: 'Sierra Hero'
	},
	'sippin-tea': {
		filename: 'sippin-tea.png',
		tags: ['bear', 'kermit', 'tea'],
		title: 'Sippin Tea'
	},
	'sledgehammer-explosion': {
		filename: 'sledgehammer-explosion.gif',
		tags: ['bear', ...SHORT_HOLE_TAGS],
		title: 'Sledgehammer Explosion'
	},
	'smart-vs-dumb-bear': {
		filename: 'smart-vs-dumb-bear.png',
		tags: ['bear', 'fakeout', 'onh-fakeout', ...SHORT_HOLE_TAGS],
		title: 'Smart vs Dumb Bear'
	},
	'so-you-are-telling-me-its-a-double-bottom': {
		filename: 'so-you-are-telling-me-its-a-double-bottom.gif',
		tags: ['double-bottom'],
		title: "So you're telling me it's a double bottom?"
	},
	'thanks-rithmic': {
		filename: 'thanks-rithmic.png',
		tags: ['rithmic', 'slippage'],
		title: 'Thanks, Rithmic'
	},
	'that-friday-feeling': {
		filename: 'that-friday-feeling.png',
		tags: ['feel', 'friday'],
		title: 'That Friday Feeling'
	},
	'that-vwap-feeling': {
		filename: 'that-vwap-feeling.png',
		tags: [...VWAP_TAGS, 'feel'],
		title: 'That VWAP Feeling'
	},
	'that-was-fucking-stupid': {
		filename: 'that-was-fucking-stupid.gif',
		tags: ['stupid'],
		title: 'That was fucking stupid'
	},
	'the-most-interesting-hole-shorter': {
		filename: 'the-most-interesting-hole-shorter.png',
		tags: [...SHORT_HOLE_TAGS],
		title: 'The most interesting hole-shorter'
	},
	'the-return-of-the-vwap': {
		filename: 'the-return-of-the-vwap.png',
		tags: [...VWAP_TAGS],
		title: 'The Return of The VWAP'
	},
	'the-uppies-are-coming': {
		filename: 'the-uppies-are-coming.png',
		tags: ['bull', 'trend', 'uppies'],
		title: 'The Uppies Are Coming'
	},
	'they-left-without-me': {
		filename: 'they-left-without-me.gif',
		tags: ['fomo'],
		title: 'They left without me.'
	},
	'to-settlement-and-beyond': {
		filename: 'to-settlement-and-beyond.gif',
		tags: ['bull', 'trend'],
		title: 'To settlement and beyond'
	},
	'trying-to-fade-late-day-strength': {
		filename: 'trying-to-fade-late-day-strength.gif',
		tags: ['bull', 'trend'],
		title: 'Trying to fade late day strength'
	},
	'turbo-bid-engaged': {
		filename: 'turbo-bid-engaged.png',
		tags: ['bid', 'bull'],
		title: 'Turbo Bid...Engaged'
	},
	'v-w-a-p': {
		filename: 'v-w-a-p.png',
		tags: [...VWAP_TAGS],
		title: 'V W A P !'
	},
	vwap: {
		filename: 'vwap.png',
		tags: [...VWAP_TAGS],
		title: 'VWAP.'
	},
	'vwap-as-it-was-written': {
		filename: 'vwap-as-it-was-written.png',
		tags: [...VWAP_TAGS],
		title: 'VWAP. As It Was Written.'
	},
	'vwap-chad': {
		filename: 'vwap-chad.png',
		tags: [...VWAP_TAGS, 'chad', 'ict'],
		title: 'VWAP Chad'
	},
	'vwap-maxxer': {
		filename: 'vwap-maxxer.png',
		tags: [...VWAP_TAGS, 'chad', 'fvg', 'ict'],
		title: 'VWAP Maxxer'
	},
	'vwap-mindset': {
		filename: 'vwap-mindset.gif',
		tags: [...VWAP_TAGS],
		title: 'VWAP Mindset'
	},
	'we-no-fool': {
		filename: 'we-no-fool.png',
		tags: ['fool'],
		title: 'We No Fool'
	},
	'whens-it-ever-gonna-stop': {
		filename: 'whens-it-ever-gonna-stop.gif',
		tags: ['farley', 'trend', 'volatile'],
		title: "When's it ever gonna stop?"
	},
	'wick-test': {
		filename: 'wick-test.png',
		tags: [...WICK_TEST_TAGS],
		title: 'Wick Test.'
	},
	'youre-gonna-take-it-vix': {
		filename: 'youre-gonna-take-it-vix.gif',
		tags: [...FTV_TAGS],
		title: "You're gonna take it (VIX)"
	}
} as const satisfies Record<string, Meme>;
