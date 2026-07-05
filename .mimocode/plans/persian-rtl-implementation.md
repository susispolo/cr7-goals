# Persian (RTL) Language Support — Implementation Plan

**Project**: D:\cr7-goals (Next.js 16, Tailwind v4, ~9,112 LoC)
**Date**: 2026-07-04

---

## Overview

Add client-side Persian (FA) language support with RTL layout, a language switcher, Vazirmatn font, and mobile responsive fixes. ~400+ translatable strings across 20+ component files and 6 data files.

---

## Phase 1: i18n Infrastructure (3 files)

### 1.1 `lib/i18n/types.ts` — Translation type definitions
```ts
export type Language = "en" | "fa";
export type Direction = "ltr" | "rtl";

export interface Translations {
  hero: { subtitle; careerGoals; goalsToGo; clickToViewStats; scroll; cristianoRonaldo };
  nav: { journey; stats; records; unmute; mute; openMenu };
  stats: { heading; description; totalGoals; assists; hatTricks; penalties; freeKicks; appearances; goalsByMinute; goalsByBodyPart; goalsByCompetition; goalsByClubEra; rightFoot; leftFoot; header; numbers };
  eras: { [key: string]: { name; description; moments: string[]; present; goals; explore } };
  records: { badge; heading; description; quote; attribution };
  trophies: { badge; heading; description; title; titles };
  bestGoals: { heading; description; goalNumber; goalsPlus };
  timeline: { heading; description; tabs: string[]; showingN; goalsXY; showAll; showKey; collapse; showingMilestones; dataSource };
  filters: { filter; allClubs; allCompetitions; allSeasons; allTypes };
  clubs: { [key: string]: string };
  competitions: { [key: string]: string };
  goalTypes: { [key: string]: string };
  footer: { home; journey; stats; records; shareTitle; shareDescription; dataSource; notAffiliated };
  loading: { goalsLoaded };
  notFound: { heading; message; backToHome };
  era: { eraNotFound; backToJourney; keyMoments; allGoals; goalListPlaceholder; goalsScored };
  goalCard: { vs; home; away };
  search: { placeholder; ariaLabel; clearAriaLabel };
  share: { copied; label };
}
```

### 1.2 `lib/i18n/index.ts` — LanguageContext + useLanguage hook
- `LanguageContext` with `lang`, `dir`, `t()` function, `setLanguage()` setter
- On language change: update `document.documentElement.dir`, `document.documentElement.lang`, `document.body.dataset.lang`, localStorage `"cr7-lang"` preference
- Default: `"en"`, read from localStorage on mount
- `t(key, fallback?)` function: nested key lookup (e.g. `t("hero.subtitle")`)
- Export `useLanguage()` hook

### 1.3 `data/translations/fa.ts` — Full Persian translations (~400 strings)
- Import type from `lib/i18n/types.ts`
- Export a `const fa: Translations` object with all Persian strings
- Organized by section matching the type structure

---

## Phase 2: CSS & Font (2 files)

### 2.1 `app/globals.css` — Add Vazirmatn font + RTL overrides

Add at the top (after existing imports):
```css
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;900&display=swap');
```

Add RTL font override rule:
```css
[data-lang="fa"] body {
  font-family: "Vazirmatn", system-ui, sans-serif;
}

[data-lang="fa"] h1, [data-lang="fa"] h2, [data-lang="fa"] h3 {
  font-family: "Vazirmatn", system-ui, sans-serif;
}
```

Add RTL scroll-to-top flip:
```css
[data-lang="fa"] .scroll-top-btn {
  right: auto;
  left: 2rem;
}
```

### 2.2 `app/globals.css` — Additional RTL utility classes (if needed)
- No Tailwind config changes needed (v4 supports `rtl:` prefix natively)
- Add any custom RTL overrides as needed during component updates

---

## Phase 3: Layout & Provider (2 files)

### 3.1 `components/LanguageProvider.tsx` — Client wrapper
- `"use client"` component
- Wraps children with `LanguageProvider` from `lib/i18n`
- Reads initial language from localStorage (synchronous via `useEffect`)

### 3.2 `app/layout.tsx` — Wrap with provider
- Import `LanguageProvider`
- Wrap `{children}` with `<LanguageProvider>`
- Add `suppressHydrationWarning` to `<html>` tag (for theme switching)
- Metadata stays English (SEO) — client-side lang switching doesn't affect SSR meta
- Add `<body data-lang="en">` (dynamic via provider would require `suppressHydrationWarning`)

---

## Phase 4: Component Updates (20 files)

All components follow this pattern:
```tsx
import { useLanguage } from "@/lib/i18n";
// Inside component:
const { t, lang, dir } = useLanguage();
// Replace hardcoded strings with t("section.key")
```

### 4.1 Layout Components

**`components/layout/Navbar.tsx`** (97 lines)
- Replace: "Journey", "Stats", "Records" nav labels → `t("nav.journey")`, etc.
- Aria labels: unmute/mute/openMenu → `t("nav.unmute")`, etc.
- Add: Language switcher button (EN/FA toggle) in the navbar

**`components/layout/MobileMenu.tsx`** (74 lines)
- Replace: "Journey", "Stats", "Records", "976 CAREER GOALS"
- Add: Language switcher in mobile menu

**`components/layout/Footer.tsx`** (49 lines)
- Replace: link labels, share button text, data source text, disclaimer

**`components/layout/ScrollProgress.tsx`** (11 lines)
- No text to translate (purely visual)

### 4.2 Hero Components

**`components/hero/HeroSection.tsx`** (144 lines)
- Replace: "Cristiano Ronaldo", "Career Goals", goalsToGo text, "Click to view stats", "Scroll"

### 4.3 Section Components

**`components/sections/StatsSection.tsx`** (244 lines)
- Replace: "Numbers" badge, "Career Statistics" heading, description
- Replace: 6 stat labels, chart titles (3), body part names (3)
- Replace: club era chart label

**`components/sections/TrophiesSection.tsx`** (124 lines)
- Replace: "Honours" badge, "Trophy Cabinet" heading, description
- Replace: "title"/"titles" singular/plural, club group names

**`components/sections/BestGoalsSection.tsx`** (88 lines)
- Replace: "Greatest Moments" heading, description, goal number badge text

**`components/sections/RecordsSection.tsx`** (112 lines)
- Replace: "Records" badge, heading, description, CR7 quote, attribution

**`components/sections/EraSection.tsx`** (164 lines)
- Replace: "Present", "goals" suffix, "Explore {name}" link text

**`components/sections/TimelineSection.tsx`** (232 lines)
- Replace: heading, description, tab labels, showing/filter text, show all/key goals buttons, data source text
- **Mobile fix**: horizontal scroll for pagination tabs

### 4.4 Goal Components

**`components/goals/GoalCard.tsx`** (87 lines)
- Replace: "vs" prefix, "H"/"A" home/away labels
- Change date locale: `toLocaleDateString("en-US", ...)` → locale-aware
- **Mobile fix**: responsive badge size, tag layout

**`components/goals/GoalFilters.tsx`** (146 lines)
- Replace: "Filter:" label, "All Clubs/Competitions/Seasons/Types" defaults
- Replace: club names (7), competition names (13), goal type names (5)
- **Mobile fix**: 2-column grid on mobile

### 4.5 UI Components

**`components/ui/LoadingScreen.tsx`** (103 lines)
- Replace: "GOALS LOADED" text
- **Mobile fix**: progress bar width w-48 → w-48 md:w-64

**`components/ui/ScrollToTop.tsx`** (35 lines)
- Replace: aria-label
- RTL handled via CSS in globals.css (Phase 2)

**`components/ui/SearchBar.tsx`** (44 lines)
- Replace: placeholder text, aria-labels

**`components/ui/ShareButton.tsx`** (29 lines)
- Replace: "Link copied..." alert, "Share" label, aria-label

**`components/ui/MotionText.tsx`** (41 lines)
- No translatable text (purely visual)

**`components/ui/GlassCard.tsx`** (34 lines)
- No translatable text (purely visual)

**`components/ui/MouseFollower.tsx`** (40 lines)
- No translatable text (purely visual)

### 4.6 App Pages

**`app/not-found.tsx`** (20 lines)
- Replace: "404", message, "Back to Home"

**`app/era/[slug]/page.tsx`** (151 lines)
- Replace: "Era Not Found", "Back to Home", "Back to Journey", "Present", "goals scored", "Key Moments", "All Goals", placeholder text

---

## Phase 5: Data Translations (3 files)

### 5.1 `data/translations/eras.ts` — Era translations
- Map era slugs → Persian name, description, keyMoments
- ~55 strings for 7 eras

### 5.2 `data/translations/records.ts` — Records + BestGoals translations
- Map record titles/descriptions → Persian
- Map bestGoal titles/descriptions/tags → Persian
- ~95 strings (72 records + 23 bestGoals)

### 5.3 `data/translations/trophies.ts` — Trophy name translations
- Map trophy names → Persian
- ~23 strings

---

## Phase 6: Goal Descriptions (1 file + component updates)

### 6.1 `data/translations/goal-descriptions.ts` — 976 goal translations
- Export a `Map<number, { description?: string; milestoneType?: string }>` 
- Keyed by goal ID
- Components fall back to English if no Persian entry exists
- ~100+ meaningful descriptions (most goals have short factual descriptions)

### 6.2 Component integration
- `GoalCard.tsx`: check translations map for Persian description
- `TimelineSection.tsx`: check translations map for milestone types
- Fallback: `translations.get(goal.id)?.description ?? goal.description`

---

## Phase 7: Mobile Responsive Fixes (4 files)

### 7.1 `components/goals/GoalCard.tsx`
- Badge: `text-xs` → `text-xs sm:text-sm`
- Tag container: add `flex-wrap` and responsive gap
- Card padding: `p-3` → `p-2 sm:p-3`

### 7.2 `components/goals/GoalFilters.tsx`
- Filter selects grid: add `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Select width: `w-full`

### 7.3 `components/sections/TimelineSection.tsx`
- Pagination tabs: add `overflow-x-auto scroll-hidden` wrapper
- Tabs: `flex-nowrap` on mobile, `flex-wrap` on desktop
- Tab min-width: `min-w-[80px]`

### 7.4 `components/ui/LoadingScreen.tsx`
- Progress bar: `w-48` → `w-48 md:w-64`

---

## Phase 8: Language Switcher Component (1 file)

### 8.1 `components/ui/LanguageSwitcher.tsx`
- Simple EN/FA toggle button
- Uses `useLanguage()` hook
- Styled as a pill/toggle in the navbar
- Shows current language with globe icon
- Compact: fits in navbar without breaking layout

---

## File Creation/Modification Summary

### Files to CREATE (6):
1. `lib/i18n/types.ts` — Translation type definitions
2. `lib/i18n/index.ts` — LanguageContext + useLanguage hook
3. `data/translations/fa.ts` — Persian translations (~400 strings)
4. `data/translations/eras.ts` — Era data translations
5. `data/translations/records.ts` — Records + BestGoals translations
6. `data/translations/trophies.ts` — Trophy name translations
7. `data/translations/goal-descriptions.ts` — 976 goal descriptions
8. `components/LanguageProvider.tsx` — Client wrapper
9. `components/ui/LanguageSwitcher.tsx` — EN/FA toggle

### Files to MODIFY (20):
1. `app/layout.tsx` — Wrap with provider, add suppressHydrationWarning
2. `app/globals.css` — Vazirmatn import, RTL overrides
3. `app/not-found.tsx` — Translatable strings
4. `app/era/[slug]/page.tsx` — Translatable strings
5. `components/layout/Navbar.tsx` — Translations + language switcher
6. `components/layout/MobileMenu.tsx` — Translations + language switcher
7. `components/layout/Footer.tsx` — Translations
8. `components/hero/HeroSection.tsx` — Translations
9. `components/sections/StatsSection.tsx` — Translations
10. `components/sections/TrophiesSection.tsx` — Translations
11. `components/sections/BestGoalsSection.tsx` — Translations
12. `components/sections/RecordsSection.tsx` — Translations
13. `components/sections/EraSection.tsx` — Translations
14. `components/sections/TimelineSection.tsx` — Translations + mobile fix
15. `components/goals/GoalCard.tsx` — Translations + mobile fix
16. `components/goals/GoalFilters.tsx` — Translations + mobile fix
17. `components/ui/LoadingScreen.tsx` — Translations + mobile fix
18. `components/ui/ScrollToTop.tsx` — Translations
19. `components/ui/SearchBar.tsx` — Translations
20. `components/ui/ShareButton.tsx` — Translations

---

## Implementation Order

1. **Phase 1** → Create i18n infrastructure (types, context, hook)
2. **Phase 2** → CSS changes (Vazirmatn font, RTL overrides)
3. **Phase 3** → Layout integration (provider wrapper)
4. **Phase 8** → Language switcher component
5. **Phase 4** → Update all 20 components (translations + RTL)
6. **Phase 5** → Data translations (eras, records, trophies)
7. **Phase 6** → Goal descriptions translation
8. **Phase 7** → Mobile responsive fixes

---

## How to Test Mobile

1. Open Chrome DevTools: `F12` → Toggle device toolbar (`Ctrl+Shift+M`)
2. Test at these widths: 320px, 375px, 414px, 768px
3. Check: GoalCard badges, GoalFilters grid, TimelineSection tabs, LoadingScreen progress bar
4. Verify RTL layout doesn't break mobile responsiveness
5. Test language switcher on both mobile and desktop

---

## Key Technical Notes

- **No `next-intl`** — client-side context is simpler for this SPA-like app (everything is `"use client"`)
- **Tailwind v4** — `rtl:` prefix works natively, no config changes needed
- **localStorage** — language preference persists across sessions
- **Fallback** — English always works as fallback if Persian translation is missing
- **SEO** — metadata stays English (client-side switching doesn't affect SSR/SSG)
- **Font loading** — Vazirmatn loaded from Google Fonts, only affects `[data-lang="fa"]`
