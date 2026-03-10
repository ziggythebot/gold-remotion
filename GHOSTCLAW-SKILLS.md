# GhostClaw Skills for GOLD / War Markets

## High-Value Automation Opportunities

### 1. `/narrative-monitor` - Geopolitical Event → Tradable Alert

**What it does**: Monitor news sources for geopolitical events, assess tradability, send alerts with basket recommendations

**Workflow**:
1. Scheduled task runs every 4 hours (or real-time via news API webhooks)
2. Scans: Reuters, Bloomberg, FT, Defense One, The War Zone, etc.
3. Filters for high-signal events:
   - Taiwan Strait military activity
   - Middle East oil infrastructure threats
   - Defense contractor earnings/contracts
   - Commodity supply chain disruptions
4. For each event:
   - Assess tradability (1-10 scale)
   - Map to existing War Markets basket (or flag as new scenario)
   - Generate thesis (150 words max)
5. If tradability > 7: Send Telegram alert

**Alert Format**:
```
🚨 NARRATIVE ALERT: Taiwan F-16 Intercepts

Event: Taiwan scrambled 12 F-16s after PLA Y-20 entered ADIZ
Source: Reuters, 14 mins ago

Tradability: 8/10
Basket: Taiwan Invasion Risk (existing)

Thesis:
Escalation pattern continues. Defense stocks likely gap up tomorrow.
TSM may weaken on supply chain fear. Dollar safe-haven bid.

Recommended Action:
- Long Taiwan basket (bet up)
- Size: 10-15% portfolio
- Stop: De-escalation statement from Beijing

[Trade on War Markets →]
```

**Implementation**:
- Use WebSearch + WebFetch for news monitoring
- Store event history in `groups/main/narrative-alerts/events.jsonl`
- Track which alerts led to profitable trades (feedback loop)
- Optionally: Auto-post subset to Twitter (public narrative commentary)

**Skill trigger**: `/narrative-monitor` or `/add-narrative-monitor` (sets up scheduled task)

---

### 2. `/macro-content` - Daily Macro Commentary → Twitter Thread

**What it does**: Generate daily macro commentary tied to GOLD narratives, post to Twitter

**Workflow**:
1. Scheduled task runs at 8am daily
2. Scan macro events from past 24 hours:
   - CPI/PPI prints, Fed speeches, geopolitical developments
   - Commodity price moves (oil, gold, wheat)
   - Defense sector news
3. Pick 1-2 most relevant events
4. Generate Twitter thread (3-5 tweets):
   - Event summary (tweet 1)
   - Tradable thesis (tweet 2-3)
   - GOLD positioning (tweet 4)
   - CTA / product mention (tweet 5, subtle)
5. Review draft via Telegram (approve/edit/skip)
6. Post to @goldservices Twitter

**Example Output**:
```
Tweet 1:
Iran announces 60% uranium enrichment capacity.

Oil markets shrug it off. Defense stocks flat.

But this isn't priced in yet. Thread 🧵

Tweet 2:
Historical pattern: Iran escalation → oil spike lag (2-4 weeks).

2020 Soleimani strike: WTI +0% day 1, +8% week 3
2019 tanker attacks: Similar lag structure

Tweet 3:
Current oil shock basket positioning:
- WTI perps long (30%)
- Defense (LMT, RTX) 35%
- Dollar safe-haven 20%
- European energy shorts 15%

Tweet 4:
Market is complacent. Geopolitical risk premium collapsed.

This is the setup we built War Markets for.

Trade narratives. Not noise.

Tweet 5:
Iran escalation basket live on @HyperliquidX via War Markets.

One click. Curated exposure. On-chain settlement.

[Link: war.market/scenarios/oil-shock]
```

**Content Rules**:
- No "gm" / "wagmi" / engagement bait
- Macro literacy assumed (don't explain what ADIZ means)
- Always tie to GOLD product (but subtle, not shilly)
- Voice: Institutional aesthetics, degen execution
- Frequency: 1 thread per day max (quality > quantity)

**Implementation**:
- Morning scheduled task (8am)
- WebSearch for macro news
- Generate thread with GOLD brand voice
- Send draft to Telegram for approval
- Use X integration skill to post
- Track engagement (impressions, replies) → refine voice

**Skill trigger**: `/macro-content` or `/add-macro-content` (sets up daily task)

---

### 3. `/war-markets-monitor` - GitHub Issues → Context → Suggested Fix

**What it does**: Monitor War Markets repo for new issues, provide context, suggest fixes

**Workflow**:
1. Watch GitHub repo: `github.com/b1rdmania/WarGames`
2. On new issue opened:
   - Read issue title + body
   - Pull related code context (Grep, Read)
   - Search codebase for similar patterns
   - Generate suggested fix or investigation steps
3. Send Telegram summary with:
   - Issue summary
   - Likely cause (if obvious)
   - Suggested fix (if straightforward)
   - Files to investigate (if complex)
4. Optionally: Auto-comment on GitHub with suggested fix (require approval)

**Alert Format**:
```
🐛 New Issue: #47 - Basket rebalance fails on Pear timeout

Reported by: @user123
Severity: Medium (affects ~5% of rebalances)

Context:
PearProtocol.rebalance() times out after 30s
Likely cause: Gas estimation failure on multi-leg swaps

Files to check:
- src/execution/pear-client.ts (line 234)
- src/baskets/rebalance.ts (line 89)

Suggested Fix:
Increase timeout to 60s AND add retry logic with exponential backoff

Similar issue: #32 (fixed with timeout increase)

[View Issue →] [Open in Cursor →]
```

**Implementation**:
- GitHub webhook or polling (every 5 mins)
- Use `gh api` to fetch issues
- Context gathering via Grep/Read
- Store issue history for pattern detection
- Track: "Did suggested fix work?" (learn over time)

**Skill trigger**: `/war-markets-monitor` or `/add-war-markets-monitor`

---

### 4. `/basket-backtest` - Historical Event → Basket Performance Simulation

**What it does**: Backtest War Markets baskets against historical geopolitical events

**Workflow**:
1. User provides event: "Backtest Taiwan basket against Pelosi visit (Aug 2022)"
2. Agent:
   - Identifies date range (Aug 1-15, 2022)
   - Fetches historical price data for basket components:
     - LMT, RTX (defense stocks)
     - TSM, ASML (semiconductor shorts)
     - DXY (dollar index)
     - GC (gold)
   - Simulates basket entry on event day
   - Calculates P&L over next 1 day, 3 days, 1 week, 2 weeks
   - Adjusts for leverage (3x default)
3. Generates report with:
   - Total P&L (%)
   - Component breakdown (which legs worked, which didn't)
   - Peak gain / max drawdown
   - Lessons learned (correlation analysis)

**Report Format**:
```
BACKTEST: Taiwan Invasion Basket → Pelosi Visit (Aug 2-15, 2022)

Entry: Aug 2, 2022 (day Pelosi landed)
Exit scenarios:
- 1 day: +2.1%
- 3 days: +5.8%
- 1 week: +8.3%
- 2 weeks: +6.1% (mean reversion)

Component Performance (1 week):
✅ Defense (LMT +4.2%, RTX +3.9%) → +8.1% basket contribution
✅ Dollar (DXY +1.8%) → +1.8% contribution
✅ TSM short (-6.2%) → +6.2% contribution
❌ Gold (GC -0.3%) → -0.3% contribution

Peak gain: +9.1% (day 5)
Max drawdown: -1.2% (day 1)

Lessons:
- Gold didn't perform as safe-haven (unexpected)
- TSM short was highest contributor (thesis validated)
- Exit timing matters (mean reversion after 7 days)

Recommendation:
Add to documentation as "Taiwan Basket Case Study"
Consider removing gold (weak correlation)
```

**Use Cases**:
- Validate basket construction before launch
- Marketing content (proof that baskets work)
- Documentation (historical case studies)
- Refine baskets (remove weak components)

**Implementation**:
- Use free historical price APIs (Yahoo Finance, Alpha Vantage)
- Calculate basket weighted returns
- Store backtests in `groups/main/backtests/{scenario}-{date}.md`
- Build library of proven scenarios over time

**Skill trigger**: `/basket-backtest "Taiwan basket, Pelosi visit Aug 2022"`

---

### 5. `/competitor-monitor` - Track Polymarket, Kalshi, Perps Platforms

**What it does**: Monitor competitor platforms for new markets, positioning insights, feature launches

**Workflow**:
1. Scheduled task runs daily (or on-demand)
2. Scrape/API check:
   - **Polymarket**: New geopolitical markets (Taiwan, Iran, etc.)
   - **Kalshi**: CFTC-approved event contracts
   - **Hyperliquid**: New perp listings, volume trends
   - **Pear Protocol**: New integrations, basket templates
3. Flag relevant updates:
   - New markets overlapping with GOLD narratives
   - Feature ideas to steal (in a good way)
   - Positioning opportunities (they're wrong, we're right)
4. Send daily digest to Telegram

**Digest Format**:
```
📊 COMPETITOR DIGEST - Mar 9, 2026

Polymarket:
- New market: "Will China invade Taiwan by 2027?" (42% yes)
  → Opportunity: Our Taiwan basket is execution-focused, not binary prediction
- Volume: $2.3M (up 12% vs. last week)

Kalshi:
- No new geopolitical markets (still focused on elections/sports)

Hyperliquid:
- New listing: WTI perpetuals (finally!)
  → Impact: Can improve oil shock basket execution
- Volume: $180M daily (steady)

Pear Protocol:
- New feature: Multi-leg limit orders
  → Impact: Better basket entry pricing (reduce slippage)

Recommendations:
1. Tweet about Polymarket Taiwan market (position GOLD as better execution)
2. Integrate WTI perps into oil shock basket (upgrade)
3. Test Pear multi-leg feature for basket improvements
```

**Implementation**:
- WebFetch for public pages (Polymarket, Kalshi)
- Hyperliquid API for perp data
- Store historical snapshots (track trends over time)
- Alert on major changes (new competitor, big feature launch)

**Skill trigger**: `/competitor-monitor` or `/add-competitor-monitor`

---

### 6. `/gold-content-calendar` - Weekly Content Planning for GOLD

**What it does**: Generate weekly content calendar (Twitter, blog, docs) aligned with macro events

**Workflow**:
1. Run Sunday night (plan the week ahead)
2. Scan upcoming events:
   - Macro calendar (CPI, Fed speeches, earnings)
   - Geopolitical schedule (summits, elections, military exercises)
   - Crypto events (protocol launches, Hyperliquid updates)
3. Generate content themes for the week:
   - Monday: Event preview + thesis
   - Tuesday-Thursday: Daily macro commentary
   - Friday: Week in review + basket performance
4. Assign content types:
   - Twitter threads (daily)
   - Long-form blog post (1x per week)
   - Documentation update (as needed)
5. Send Telegram checklist for approval

**Content Calendar Format**:
```
📅 GOLD Content Calendar - Week of Mar 10-16

Monday Mar 10:
- CPI print (8:30am ET) → Thread on inflation narrative
- Angle: "CPI misses expectations → Fed pivot basket thesis"
- Post time: 9am (after data release)

Tuesday Mar 11:
- Taiwan presidential debate → Thread on semiconductor risk
- Angle: "Election rhetoric heating up → Taiwan basket positioning"
- Post time: 2pm

Wednesday Mar 12:
- Fed Chair Powell speech → Thread on macro implications
- Angle: "Powell signals patience → commodity basket update"
- Post time: 3pm (after speech)

Thursday Mar 13:
- Defense earnings (LMT, RTX) → Thread on War Markets baskets
- Angle: "Defense spending up 12% → geopolitical basket validation"
- Post time: 5pm

Friday Mar 14:
- Week in review thread (3-5 tweets)
- Basket performance recap (Taiwan +2.3%, Oil -0.8%)
- Post time: 4pm

Long-form piece (publish Wed):
- "Why Prediction Markets Aren't Tradable (And What Is)"
- Polymarket vs. GOLD positioning comparison
- 1200 words, publish on gold.services/blog

Documentation update:
- Add CPI basket case study (historical backtest)
- Update Taiwan basket composition (remove gold, add DXY)
```

**Implementation**:
- Macro calendar API (e.g., Trading Economics)
- Geopolitical news monitoring (same sources as narrative-monitor)
- Generate themes based on GOLD brand voice
- Send checklist to Telegram (approve/edit each day)
- Optionally: Auto-draft content (user approves before posting)

**Skill trigger**: `/gold-content-calendar` or `/add-content-calendar`

---

## Priority Ranking (What to Build First)

### Tier 1 - Build Now (Immediate Value)

1. **`/narrative-monitor`** - Core value prop of GOLD is tradable narratives. Automate the monitoring.
2. **`/macro-content`** - You need daily content for GOLD Twitter. Automate the grunt work.

### Tier 2 - Build Soon (High ROI, Medium Effort)

3. **`/basket-backtest`** - Marketing + validation. Proves baskets work historically.
4. **`/gold-content-calendar`** - Weekly planning reduces decision fatigue.

### Tier 3 - Build Later (Nice to Have)

5. **`/competitor-monitor`** - Useful but not urgent. Manual check works for now.
6. **`/war-markets-monitor`** - GitHub issues are low-volume. Manual triage fine for now.

---

## Implementation Plan

### Phase 1: `/narrative-monitor` + `/macro-content`

**Week 1**: `/narrative-monitor`
- Set up news source scraping (Reuters, Bloomberg APIs or WebFetch)
- Build tradability scoring logic (keywords, event types)
- Test alert format in Telegram
- Schedule: Every 4 hours

**Week 2**: `/macro-content`
- Set up macro calendar integration
- Build Twitter thread generator (GOLD brand voice)
- Add approval workflow (Telegram → review → post)
- Schedule: Daily at 8am

**Week 3**: Refinement
- Tune tradability thresholds (reduce false positives)
- Refine content voice based on engagement
- Track: Which alerts led to trades? Which threads got engagement?

### Phase 2: `/basket-backtest` + `/gold-content-calendar`

**Week 4**: `/basket-backtest`
- Integrate historical price APIs (Yahoo Finance, Alpha Vantage)
- Build basket simulation logic (weighted returns, leverage)
- Generate first 5 backtests (Pelosi visit, Iran tanker attacks, etc.)
- Use for documentation + Twitter content

**Week 5**: `/gold-content-calendar`
- Macro calendar integration (same as macro-content)
- Weekly theme generation (event → content angle)
- Telegram checklist format
- Schedule: Sunday 8pm (plan week ahead)

### Phase 3: Polish & Scale

**Week 6+**:
- Add `/competitor-monitor` (low priority but easy)
- Add `/war-markets-monitor` if GitHub issues volume increases
- Build feedback loops (which content drives signups? which alerts drive trades?)
- Iterate on all skills based on real usage

---

## Success Metrics

### `/narrative-monitor`
- Alerts sent per week (target: 3-5 high-quality)
- False positive rate (target: <20%)
- Tradability score accuracy (did 8/10 events actually move baskets?)
- User action rate (% of alerts that led to trades)

### `/macro-content`
- Threads posted per week (target: 5-7)
- Engagement rate (impressions, replies, quote tweets)
- Follower growth (quality over quantity)
- Content → signup conversion (track UTMs if possible)

### `/basket-backtest`
- Backtests completed (target: 1-2 per week)
- Use in marketing content (blog posts, tweets, documentation)
- Basket refinements (did backtests lead to composition changes?)

### `/gold-content-calendar`
- Weekly calendar completion rate (did we execute the plan?)
- Content consistency (hitting daily/weekly targets?)
- Planning time saved (manual planning vs. automated draft)

---

## Technical Architecture (Shared)

All skills use the same GhostClaw infrastructure:

**Scheduled Tasks**:
- Use `mcp__ghostclaw__schedule_task` (cron, interval, or once)
- Context mode: "isolated" (no chat history needed, include context in prompt)
- Output via `mcp__ghostclaw__send_message` (Telegram alerts)

**Data Storage**:
- `groups/main/narrative-alerts/` - Event history, tradability scores
- `groups/main/macro-content/` - Generated threads, engagement tracking
- `groups/main/backtests/` - Historical simulation results
- `groups/main/content-calendar/` - Weekly plans, execution tracking

**External Integrations**:
- News APIs: Reuters, Bloomberg (or WebFetch fallback)
- Price data: Yahoo Finance, Alpha Vantage, Hyperliquid API
- Social: X integration skill (post threads)
- GitHub: `gh` CLI (issues, webhooks)

**Skill Files** (example for `/narrative-monitor`):
```
skills/narrative-monitor/
├── skill.md              # Skill definition + instructions
├── monitor.ts            # News scraping + tradability scoring
├── alert-formatter.ts    # Generate Telegram alerts
├── sources.json          # News source config (URLs, RSS feeds)
└── templates/
    └── alert-template.md # Alert format template
```

---

## Next Steps

Want me to build **`/narrative-monitor`** first? It's the highest-value automation and directly supports the GOLD value prop (tradable geopolitical narratives).

I can:
1. Create the skill structure
2. Set up news monitoring (WebFetch + scoring logic)
3. Build Telegram alert format
4. Schedule it to run every 4 hours
5. Test with recent events (Iran uranium news, Taiwan F-16 intercepts, etc.)

Should take ~1 hour to build, then we iterate on tradability scoring based on real alerts.

**Sound good?**
