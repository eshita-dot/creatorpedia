-- #2: Reclassify deal types on existing collaboration rows
-- Runs idempotently.

-- 1. Upgrade unknown → paid where disclosure_tags or notes contain strong paid signals
UPDATE collaborations
SET deal_type = 'paid'
WHERE deal_type = 'unknown'
  AND (
    'paid partnership' = ANY(disclosure_tags)
    OR 'sponsored by'  = ANY(disclosure_tags)
    OR '#ad'           = ANY(disclosure_tags)
    OR '#sponsored'    = ANY(disclosure_tags)
    OR notes ILIKE '%paid partnership%'
    OR notes ILIKE '%sponsored by%'
    OR notes ILIKE '% #ad %'
    OR notes ILIKE '% #sponsored%'
  );

-- 2. Upgrade unknown → gifted where gifted/pr signals exist
UPDATE collaborations
SET deal_type = 'gifted'
WHERE deal_type = 'unknown'
  AND (
    '#gifted' = ANY(disclosure_tags)
    OR notes ILIKE '%gifted%'
    OR notes ILIKE '%pr package%'
  );

-- 3. Downgrade paid → unknown for rows with NO disclosure evidence
--    (these were incorrectly tagged paid by the old inferDealType-on-full-text logic)
--    Only do this where the notes don't contain any paid keyword and disclosure_tags is empty.
UPDATE collaborations
SET deal_type = 'unknown'
WHERE deal_type = 'paid'
  AND array_length(disclosure_tags, 1) IS NULL   -- no disclosure tags
  AND notes NOT ILIKE '%paid partnership%'
  AND notes NOT ILIKE '%sponsored by%'
  AND notes NOT ILIKE '%#ad%'
  AND notes NOT ILIKE '%#sponsored%'
  AND notes NOT ILIKE '%#collab%'
  AND notes NOT ILIKE '%in collaboration%'
  AND notes NOT ILIKE '%brought to you by%';
