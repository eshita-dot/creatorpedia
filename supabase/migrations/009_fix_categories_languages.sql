-- #14: Fix wrong categories and languages on existing creator rows
-- Uses keyword matching on bio + name to re-infer category.
-- Only updates creators whose category is 'lifestyle' (the ingest fallback)
-- or where the bio strongly contradicts the current category.

-- Re-categorise creators currently tagged as 'lifestyle' (the default fallback)
-- by checking their bio for more specific keywords.
UPDATE creators
SET category = CASE
  WHEN bio ILIKE '%beauty%' OR bio ILIKE '%skincare%' OR bio ILIKE '%makeup%' OR bio ILIKE '%cosmetic%' THEN 'beauty'
  WHEN bio ILIKE '%finance%' OR bio ILIKE '%invest%' OR bio ILIKE '%stock%' OR bio ILIKE '%trading%' OR bio ILIKE '%mutual fund%' THEN 'finance'
  WHEN bio ILIKE '%food%' OR bio ILIKE '%recipe%' OR bio ILIKE '%cook%' OR bio ILIKE '%chef%' OR bio ILIKE '%kitchen%' THEN 'food'
  WHEN bio ILIKE '%fitness%' OR bio ILIKE '%gym%' OR bio ILIKE '%workout%' OR bio ILIKE '%yoga%' OR bio ILIKE '%bodybuilding%' THEN 'fitness'
  WHEN bio ILIKE '%fashion%' OR bio ILIKE '%style%' OR bio ILIKE '%ootd%' OR bio ILIKE '%outfit%' OR bio ILIKE '%clothes%' THEN 'fashion'
  WHEN bio ILIKE '%tech%' OR bio ILIKE '%gadget%' OR bio ILIKE '%smartphone%' OR bio ILIKE '%unboxing%' THEN 'tech'
  WHEN bio ILIKE '%travel%' OR bio ILIKE '%vlog%' OR bio ILIKE '%wander%' OR bio ILIKE '%backpack%' THEN 'travel'
  WHEN bio ILIKE '%gaming%' OR bio ILIKE '%game%' OR bio ILIKE '%stream%' OR bio ILIKE '%esport%' OR bio ILIKE '%bgmi%' THEN 'gaming'
  WHEN bio ILIKE '%comedy%' OR bio ILIKE '%funny%' OR bio ILIKE '%entertainment%' OR bio ILIKE '%meme%' THEN 'entertainment'
  WHEN bio ILIKE '%parent%' OR bio ILIKE '%mom%' OR bio ILIKE '%dad%' OR bio ILIKE '%baby%' OR bio ILIKE '%pregnancy%' THEN 'parenting'
  WHEN bio ILIKE '%car%' OR bio ILIKE '%automobile%' OR bio ILIKE '%bike%' OR bio ILIKE '%motor%' OR bio ILIKE '%vehicle%' THEN 'automobile'
  ELSE category -- keep existing
END
WHERE category = 'lifestyle'
  AND bio IS NOT NULL
  AND length(bio) > 30;

-- Add missing language tags based on bio content
-- Only adds languages, never removes existing ones, to avoid data loss.
UPDATE creators
SET languages = array(
  SELECT DISTINCT unnest(
    languages ||
    CASE WHEN bio ILIKE '%hindi%' OR bio ~ '[ऀ-ॿ]' THEN ARRAY['Hindi'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%tamil%' OR bio ~ '[஀-௿]' THEN ARRAY['Tamil'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%telugu%' OR bio ~ '[ఀ-౿]' THEN ARRAY['Telugu'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%kannada%' OR bio ~ '[ಀ-೿]' THEN ARRAY['Kannada'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%bengali%' OR bio ~ '[ঀ-৿]' THEN ARRAY['Bengali'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%marathi%' THEN ARRAY['Marathi'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%gujarati%' OR bio ~ '[઀-૿]' THEN ARRAY['Gujarati'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%punjabi%' OR bio ~ '[਀-੿]' THEN ARRAY['Punjabi'] ELSE ARRAY[]::text[] END ||
    CASE WHEN bio ILIKE '%malayalam%' OR bio ~ '[ഀ-ൿ]' THEN ARRAY['Malayalam'] ELSE ARRAY[]::text[] END
  )
)
WHERE bio IS NOT NULL
  AND length(bio) > 20;

-- Set English as a language for all creators who don't have any language set
-- (most Indian creators on YouTube use at least some English)
UPDATE creators
SET languages = ARRAY['English']
WHERE (languages IS NULL OR array_length(languages, 1) = 0)
  AND bio IS NOT NULL;
