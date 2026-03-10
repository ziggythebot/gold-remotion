# GOLD Services - Variant Design Brief

## Project Overview

**Brand**: GOLD Services (gold.services)
**Tagline**: Trade reality. Settle in crypto.
**Positioning**: Ironic institutional aesthetic - looks like an old-school precious metals dealer, actually crypto trading infrastructure

**Design Direction**: Classic gold dealer website from the 1990s-2000s meets modern web standards. Think Swiss bullion dealer crossed with white-glove wealth management.

---

## Visual Identity

### Typography
- **Primary Font**: Times New Roman (body copy, headers, everything)
- **Letter Spacing**: Slightly expanded (0.05-0.1em) for premium feel
- **Hierarchy**: Size differentiation only, no font changes

### Color Palette
- **Background**: Deep black (#0a0a0a) or dark charcoal gradient
- **Primary Gold**: #D4AF37 (darker antique gold)
- **Accent Gold**: #FFD700 (brighter highlights)
- **Secondary**: Dark bronze (#B8860B)
- **Text**: Off-white (#e0e0e0), light gray (#c0c0c0)
- **Borders/Rules**: Subtle gold borders (#D4AF37 at 20-40% opacity)

### Layout Elements
- **Gold borders/rules**: Thin gold lines separating sections (1-2px)
- **Certificates/seals aesthetic**: Ornamental corners, border flourishes (subtle, not tacky)
- **White space**: Generous padding, don't crowd the page
- **Centered layouts**: Classic institutional symmetry
- **Single column primary content**: Max-width 900-1200px

### Design References
- 1990s precious metals dealer websites
- Old-school Swiss bank marketing materials
- Vintage stock certificate layouts
- Classic luxury goods catalogs (Tiffany, Cartier old catalogs)

**NOT**: Modern fintech gradients, crypto neon aesthetics, Web3 cartoon art

---

## Site Structure

### Homepage
**Purpose**: Filter for sophisticated users with "Do you believe?" mystique

**Layout**:
1. **Hero Section**:
   - Rotating gold bar (3D animation, provided as video files)
   - "GOLD" wordmark (large, gradient gold text)
   - Tagline: "Trade reality. Settle in crypto."
   - Primary CTA: "Do you believe?" with "Yes" button
   - Subtle copy: "Coming soon on Hyperliquid"

2. **What We Do** (brief, 2-3 lines):
   - Portfolio of trading products built on crypto infrastructure
   - Geopolitical scenarios. Physical commodities. Infrastructure plays.
   - Some experimental. Some research. Some coherent.

3. **Products Grid** (3 cards):
   - **War Markets** [Live badge]
     - Trade narratives. Not tickers.
     - Taiwan invasion. Oil shock. AI collapse.
   - **GOLD Commodities** [Coming Soon badge]
     - Physical assets. Crypto settlement.
     - Gold. Oil. Wheat. Copper.
   - **AI Agent Trading** [Research badge]
     - Autonomous execution. Human oversight.

4. **Footer**:
   - "GOLD SERVICES"
   - "Trade reality. Settle crypto."
   - Links: Strategy | War Markets | Twitter

**Notes**:
- Keep it tight. No marketing fluff.
- "Do you believe?" is the filter - deliberate mystique
- Gold bar video auto-plays, "Yes" button triggers background music

---

### Strategy Page
**Purpose**: Comprehensive positioning for investors/partners/grants

**Layout**: Single column, document-style

**Sections** (in order):
1. **Mission Statement** (gold box, centered):
   - "Trade reality. Settle crypto."
   - "GOLD is a portfolio of trading products built on crypto infrastructure. Some experimental. Some research. Some coherent. We build, test, see what lands."

2. **Products** (3 boxes):
   - War Markets (Live, revenue-generating, won Hyperliquid hackathon)
   - GOLD Commodities (Coming Soon, cross-chain infrastructure, grant target: Monad/Hyperliquid)
   - AI Agent Trading (Research, experimental, grant target: AI safety funds)

3. **Brand Architecture**:
   - GOLD as head brand, modular sub-projects underneath
   - Portfolio approach: build fast, test market fit, keep what works
   - Modularity = fundable (blockchain grants, protocol partnerships)

4. **Voice & Positioning**:
   - Institutional aesthetics, degen execution
   - White-glove wealth management language for permissionless trading
   - "GOLD Services" deliberately ironic - premium domain for open access

5. **Content Strategy**:
   - Real-world events → tradable theses
   - Twitter: 2-3 posts daily, macro commentary, no engagement bait
   - Signal > Noise. Quality > quantity.

6. **Launch Sequence**:
   - Week 1-2: Brand announcement
   - Week 3: War Markets anchor
   - Month 1-2: Commodities + grant applications

7. **Automation** (brief):
   - /narrative-monitor (news alerts)
   - /macro-content (Twitter automation)
   - /basket-backtest (historical validation)

8. **Principles** (single paragraph):
   - Build modular. Test fast. Kill slow. Revenue where possible. Research where interesting. Grants where aligned.
   - Signal > Noise. Filter, don't broaden. Institutional aesthetics, degen execution.

**Notes**:
- Current version available at gold-remotion.vercel.app/strategy.html
- Keep Orwellian/tight language - no bullet point bloat
- Use subtle gold borders to separate sections
- Text-heavy by design (not infographic style)

---

## Voice & Tone Guidelines

### Writing Style
- **Short sentences.** Direct language.
- Times New Roman makes wordiness obvious - don't waste words
- No crypto Twitter clichés (gm, wagmi, ser)
- No engagement bait or hype
- Macro literacy assumed (don't explain what Taiwan Strait tensions are)

### Brand Voice
- **Institutional confidence**: "We turn real-world events into executable positions. That's it."
- **Deliberate irony**: "GOLD Services" sounds like private wealth management, delivers permissionless crypto trading
- **Filter, don't broaden**: "Do you believe?" deliberately excludes people who don't get it
- **No hand-holding**: Documentation precise, not pedagogical

### Competitive Positioning
- **vs. Polymarket**: They do prediction markets. We do narrative trading.
- **vs. TradFi brokers**: They have account minimums. We have "connect wallet and go."
- **vs. Generic perps**: They trade DOGE. We trade Taiwan invasion risk.

---

## Technical Requirements

### Assets Provided
- **Gold bar video**: `/gold-bar.webm` (WebM, VP9, transparent), `/gold-bar.mp4` (H.264 fallback)
- **GOLD text video**: `/gold-text.webm`, `/gold-text.mp4`
- **Background music**: `/background.mp3` (Spandau Ballet "Gold" - triggers on "Yes" click)
- **Current site**: gold-remotion.vercel.app (reference implementation)

### Browser Support
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive (Times New Roman works well on mobile)
- Video autoplay with muted/playsinline attributes

### Performance
- Keep page weight reasonable (videos are ~700KB each)
- Lazy load below-fold content
- No heavy frameworks unless necessary (current site is static HTML/CSS)

### Hosting
- Static site preferred (can deploy to Vercel, Netlify, etc.)
- No backend required for MVP
- Future: War Markets links to war.market (separate app)

---

## Page-Specific Notes

### Homepage CTA Flow
1. User lands → sees gold bar rotating, "GOLD" text
2. Reads tagline: "Trade reality. Settle in crypto."
3. Question: "Do you believe?"
4. Clicks "Yes" → background music starts playing (Spandau Ballet "Gold")
5. Subtle state change (maybe button changes to "Welcome" or page scrolls)
6. No hard redirect - it's a vibe check, not a funnel

**Important**: The "Do you believe?" question is the brand filter. It's deliberately vague. Users who get it, get it. Users who don't, bounce. That's the point.

### Product Cards Design
- Simple bordered boxes with gold accents
- Status badges: [Live] green, [Coming Soon] orange, [Research] blue
- Hover state: subtle gold glow or border brightening
- Each card links to either:
  - War Markets → war.market (external)
  - Commodities → waitlist form (future)
  - AI Agents → strategy page section

### Strategy Page Layout
- Long-form document style (think: venture memo or grant application)
- Gold horizontal rules between major sections
- Subtle gold border around mission statement box
- No fancy graphics - text is the hero
- Footer with same minimal links as homepage

---

## Design Don'ts

**Avoid**:
- Modern crypto aesthetics (neon, gradients, glassmorphism)
- Meme culture references
- Engagement bait language ("Join the revolution!")
- Feature bloat (no "Why us?" sections, testimonials, trust badges)
- Stock photos of gold bars/coins (we have the 3D animation)
- Over-designed navigation (simple text links in header/footer)

**Never**:
- Comic Sans (obviously)
- Emojis (unless user explicitly requests)
- Chatbots or popups
- "Subscribe to our newsletter" without context
- Generic crypto marketing copy

---

## Success Criteria

**The site should feel like**:
- You just discovered a secretive precious metals dealer's website from 1998
- But it's actually a sophisticated crypto trading infrastructure play
- The irony is obvious to the right audience, invisible to everyone else
- "If you know, you know"

**The user should think**:
- "This is either very sophisticated or very dumb"
- "Do I believe?" (legitimate question, not rhetorical)
- "Why is this so minimal? What are they hiding?"
- "I want to click Yes just to see what happens"

**The user should NOT think**:
- "Is this a scam?" (too sketchy)
- "What do they actually do?" (too vague)
- "Why are they trying so hard?" (too hyped)
- "This looks like every other crypto site" (not differentiated)

---

## Reference URLs

- **Current site**: https://gold-remotion.vercel.app/
- **Strategy page**: https://gold-remotion.vercel.app/strategy.html
- **War Markets**: https://war.market/ (separate product, different design)
- **Brand inspiration**: Old Swiss gold dealer sites (Google: "swiss gold dealer 1990s")

---

## Optional Enhancements (Nice-to-Have)

1. **Cursor effect**: Gold particle trail on mouse movement (subtle, not distracting)
2. **Page transitions**: Smooth fade between pages (not flashy)
3. **Scroll animations**: Subtle parallax on gold bar video
4. **Music controls**: Toggle button for background music (respect user preference)
5. **Dark mode toggle**: Even darker version? (Maybe unnecessary given already dark)
6. **Easter eggs**: Hidden links/content for sophisticated users (e.g., Konami code → secret strategy doc)

---

## Deliverables Requested

1. **Homepage** (primary focus)
   - Responsive HTML/CSS/JS
   - Video integration
   - "Do you believe?" interaction
   - Product cards
   - Footer

2. **Strategy Page** (secondary)
   - Long-form document layout
   - Section navigation (sticky sidebar or anchor links)
   - Readable on mobile (lots of text)

3. **Style Guide** (if time permits)
   - Color palette with hex codes
   - Typography scale (sizes, weights, spacing)
   - Component library (buttons, cards, borders)
   - Gold border/rule patterns

4. **Deployment**
   - Static files ready for Vercel/Netlify
   - Or deployed to temp URL for review

---

## Timeline & Budget

- **Target**: Single homepage + strategy page
- **Timeframe**: [Your timeframe - suggest 1-2 weeks for quality execution]
- **Revisions**: 1-2 rounds of feedback expected
- **Reference**: Current site is functional MVP, Variant improves visual execution

---

## Contact

- **Client**: [Your name/handle]
- **Project**: GOLD Services
- **Current site**: gold-remotion.vercel.app
- **Assets**: Available at [provide link to assets folder or GitHub repo]

---

## Final Note

This is not a typical crypto site. The brand positioning is deliberately ironic - "GOLD Services" sounds like a white-glove private wealth manager, but it's actually permissionless trading infrastructure. The design should lean into this tension, not resolve it. If the user is confused at first, that's a feature, not a bug. The right users will get it immediately.

**Target audience**: Sophisticated traders blocked by TradFi, crypto-native macro thinkers, grant committees at Monad/Hyperliquid, AI safety researchers. Not retail tourists looking for the next memecoin.

**Positioning summary**: We're not prediction markets. We're not TradFi with crypto rails. We turn real-world events into executable positions. Trade reality. Settle crypto.
