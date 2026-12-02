# Brief for the next session: make The Good Life the coach for Dan's mini camp and beyond

Paste this to start: **"Read cut-block-71/NEXT_SESSION.md, then PROFILE.md, HANDOFF.md and IMMUNE_FOODS.md, and do what it says. Keep the live app working."**

Written 2 Dec 2026. Where anything here disagrees with `PROFILE.md`, the LATEST dated line in PROFILE.md wins.

---

## 1. Who this is for and what he wants

Dan, 26 (born 28 Nov 2000), 5'8", about 127 lb, coeliac (strictly gluten-free), a model and Open University student
(SK297/SK298). He wants, in his words: to look "unbelievably shredded" with real muscle (shoulders, upper chest, back,
arms), "Zac Efron in Baywatch", faster runs, and **longevity and cellular health above everything**, with the app
**as simple as possible**.

**Be honest about the Baywatch look:** Efron has said that look needed diuretics and extreme dehydration for the
shoot and was not sustainable or healthy. The target is the healthy version: lean (about 9-11% body fat, a
visual estimate), full, with bigger shoulders, upper chest and arms. Never suggest dehydration, diuretics, cutting salt
or eating under 1,799 kcal.

**Tone:** casual UK, calm, honest, emoji, advise never order, label suggestions big difference / helps / small
extra. **Never say "behind"** (on pace / room to grow). He has said it all stresses him out: keep screens calm.

## 2. Where things are and how to ship (read HANDOFF.md for detail)

- Live app: https://claude.ai/artifact/Juj2MvWam6n4kg1JQ8G9Xp (publish `cut-block-71/app.html` only, same URL,
  omit `capabilities` so db, Strava, downloads and sample carry over).
- Data: artifact database, collection `state`, doc `main`. Read with ArtifactData `get` (out_dir), edit in Python,
  `set` with `if_version`. Food items carry uids; removed food uids go in `S.glowGone` (stays removed on every sync).
  Field changes need matching `S.ts` stamps (`'d|date|field'`).
- Code: `cut-block-71/index.html` (tracker plus the dashboard block "THE DASHBOARD", functions `dz*`), `glow/` (food
  app, React/Vite; `GLOW.detail(date)` gives every nutrient eaten and absorbed with sources; `GLOW.nutri(date)`).
- Build: `cd glow && npx vitest run && npx vite build`, then `cd cut-block-71 && node build-app.mjs`.
- Tests: `node planlint.mjs`; `python3 mkapptest.py <scratch>/srv/app.html`; `APP_URL=file://<scratch>/srv/app.html node dash.mjs`
  (89 checks); serve `<scratch>/srv` on :8765 for `agree.mjs`, `prog.mjs`, `fieldsync.mjs`, `coach.mjs`, `glowmerge.mjs`;
  `life.mjs` with `TEST_FILE` (mktest.py output) and `APP_URL`. Every target must come from `PLANV` (planlint).
- Git branch: `claude/focused-shannon-lgbjdg` (or the branch your session is given). Commit with the session's
  attribution lines; never put a model name in pushed files.
- Scheduled check-ins (daily 20:56 UK, Sunday review 20:50 UK) fire into the session that created them; a new session
  must recreate them and pause the old ones (see HANDOFF.md section 2).

## 3. The plan from Monday 7 December (mini camp 7-24 Dec)

- **Calories:** never under 1,799. High-carb days about 200-215 g carbs on hard-run and leg days, lower days about
  150-160 g with more fat on rest days, same calories, protein steady. Not while ill.
- **Protein:** aim 105 g+ (0.8 g/lb), 100+ counts, 130+ a bonus; 25-40 g at each of 4 meals.
- **Meals (his 4):** breakfast about 400 kcal (incl. 60 ml semi-skimmed milk), lunch about 425 (incl. 120 ml milk),
  dinner about 400 (protein + potatoes or rice), evening yoghurt bowl 575. The full option lists he was given are in the
  chat history; build them into the app as one-tap meals (see section 4).
- **Running week:** 2 hard runs (longer intervals; 400s with the last 120 m uphill), 1 short sprint session (80 m uphill,
  200 m about every 2 weeks), 1 easy longer run. Hard runs 48 h apart; legs the day after a hard run, never the day before.
  **Coming back from flu:** first run easy 25-35 min; week-1 hard sessions at reduced volume (3 x 1 km, 4 x 400); full
  from week 2 if resting HR is near 50. Tests: 5 km 13 Dec (may move later), mile 20 Dec, 400 m 23 Dec.
- **Gym:** 4-6 sessions a week (4 base, 5 normal, 6 only when sleep, morning HR and energy are all good). 10-13 hard sets
  per muscle a week. Week 1 back: 4-5.
- **Steps:** average 11,000-12,500 (his 2025 average); regularly over 14-15k is too much. A bonus, never pushed.
- **Sleep 8-9 h**, in bed by 23:30, phone out. **Salt** steady, about 5-6 g a day in total. Water 2.5-3 L.
- **Sweetener drops:** his choice on fun days only (Saturdays, the Christmas period). Never nag.
- **Reflux test:** no cacao, chocolate earlier in the day, 70% not 85%, no fizzy drinks; record what helps.
- After 24 Dec: about 4 days full rest, Christmas at maintenance (about 2,199), then a January-February focused block
  ("walk into spring shredded"), planned with him after Christmas.

## 4. What to build (keep it simple: fewer screens, clearer cards)

1. **"Today's plan" card at the top of the dashboard** (from 7 Dec): one line each for training (which run or which
   split, with the exact session), carb day (high or lower, grams), the 4 meals with one-tap logging, steps aim, sleep
   target, and the one thing that matters most today. Green, amber or red from morning resting HR, sleep and illness.
2. **Gym split picker and session guide** (Training view):
   - Splits to offer (section 5), his current one included; he chooses, the app remembers (`S.settings.split`).
   - For the chosen split: the day's exercises, sets and rep ranges, the last weight x reps for each main lift, and a
     "beat this" target (one more rep or a little more weight). Optional top-set logging (`days[d].lifts`).
   - Weekly sets per muscle against 10-13, and which muscles still have room this week.
3. **Look tracker** (Body view): weekly same-light photo tick, waist, body-fat estimate trend, face puffiness, and a
   simple "lean and full" check: weight average, waist and body-fat trend on one chart. Photos stay on his phone.
4. **Food:**
   - One-tap meals for all his options (breakfast, lunch, dinner pairs, evening bowls), with correct raw values.
   - A weekly "every food" list (as the Sunday review does): days eaten, grams, verdict (great / good / weigh it /
     watch), and the best food to add next week. Use `IMMUNE_FOODS.md` and the ranked food list for verdicts.
   - Keep micronutrients lowest-first with the best foods to fix each gap.
5. **Running:** the camp week template (2 hard, sprints, easy longer), the return-from-illness ramp, test countdowns that
   can be moved, and each run compared with his 2025 numbers.
6. **Camp:** gym goal 10 (extra sessions a bonus), hard runs 5, study 26 h, sleep nights, protein days, oily fish,
   resting HR, weight line to 123.5 (landing near 125 is fine). Plan the January-February block as a camp object.
7. **Make it simpler, not bigger:** remove or fold anything duplicated; one place for each number; nothing that shouts.

## 5. Gym splits (his current one plus better options; explain the trade-offs)

The evidence: training each muscle about twice a week builds more muscle than once, at the same weekly sets
(Schoenfeld et al. 2016 meta-analysis). With 2 hard runs, legs once a week plus running is enough for his goals.

**A. Push / Pull / Legs / Upper (RECOMMENDED, 4 days, 5th optional)**: upper body twice a week, legs once.
- Push: incline dumbbell press, flat bench or machine press, seated dumbbell shoulder press, cable or dumbbell lateral
  raises, rope pushdowns, overhead triceps extension.
- Pull: pull-ups (weighted when 12+), chest-supported row, lat pulldown, rear-delt fly or face pulls, incline dumbbell
  curl, hammer curl.
- Legs: squat or hack squat, Romanian deadlift or hamstring curl, leg extension, calf raise, hanging leg raise.
- Upper ("the look" day): incline press, lateral raises, cable row or pulldown, curls, triceps; extra delts and arms.
- Optional 5th on good weeks: a second shoulders-and-arms session.
- Sets land about 10-13 per muscle a week.
**B. His current split (4 days: shoulders + forearms, chest + triceps, back + biceps, legs):** each muscle once a week.
  Works and he knows it; a little less muscle growth than A at the same sets.
**C. Upper / Lower x2 (4 days):** great for muscle, but two leg days clash with two hard runs. Only off-season.
**D. Full body x3 (+ an arms-and-shoulders day):** for busy or low-energy weeks; simplest.
Rules for all: 6-12 reps (lateral raises 12-20), 1-2 reps short of failure, beat last time on one main lift each
session; legs never the day before a hard run; 1-2 full rest days; stress-free Saturday.

## 6. Rules you must keep (full list in PROFILE.md)

Gluten-free. Never suggest broccoli, sprouts, cabbage, spring greens, pak choi, kale, rocket, watercress, spinach (he
chooses it himself in his lunch bowl), olive oil, green tea, Brazil nuts, onion, leek or garlic. No whole lentils,
beans or pulses (Kallo cakes are fine). Never liver, beta-carotene, biotin or vitamin D tablets, high-dose vitamin C or
retinol. No processed food. Never suggest cutting salt, eating under 1,799 kcal, or dehydration. No gram limits on any
food. Never push veg, steps or run counts. Supplements: astaxanthin 8 mg, Protein Works collagen whey.
