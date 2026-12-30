-- Migration 010: Remove false-positive brand data
-- Addresses the 71% bad-collab rate found in Dec 30 QA audit.

-- 1. Delete all collaborations for brands that are common English words.
--    'AND' (fashion brand by Anita Dongre) matched the word "and" in every video.
--    'Only' similarly matched the word "only".
DELETE FROM collaborations
WHERE brand_id IN (
  SELECT id FROM brands WHERE name IN ('AND', 'Only', 'ONLY', 'and', 'only')
);

DELETE FROM brands
WHERE name IN ('AND', 'Only', 'ONLY', 'and', 'only');

-- 2. Remove Sugar Cosmetics false positives from the SUGAR brand merge (migration 007).
--    When SUGAR was merged into Sugar Cosmetics, food-creator videos that said "SUGAR"
--    (as emphasis for a food ingredient) were incorrectly attributed to the brand.
--    Safe fix: delete Sugar Cosmetics collabs on food creators that have no disclosure tags.
DELETE FROM collaborations c
USING creators cr
WHERE c.brand_id = (SELECT id FROM brands WHERE name = 'Sugar Cosmetics')
  AND c.creator_id = cr.id
  AND cr.category = 'food'
  AND (array_length(c.disclosure_tags, 1) IS NULL OR array_length(c.disclosure_tags, 1) = 0);
