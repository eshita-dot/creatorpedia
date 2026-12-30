-- #10: Merge duplicate brand rows
-- Strategy: keep the row with the most collaborations, re-point all collabs to it, delete the rest.
-- Runs idempotently — safe to re-execute.

-- Helper: merge brand B into brand A (keep A, delete B)
-- Usage: SELECT merge_brand('Nykaa', 'Nykaa Fashion');
CREATE OR REPLACE FUNCTION merge_brand(keep_name TEXT, drop_name TEXT)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE
  keep_id uuid;
  drop_id uuid;
BEGIN
  SELECT id INTO keep_id FROM brands WHERE lower(name) = lower(keep_name) LIMIT 1;
  SELECT id INTO drop_id FROM brands WHERE lower(name) = lower(drop_name) LIMIT 1;

  IF keep_id IS NULL OR drop_id IS NULL OR keep_id = drop_id THEN
    RETURN; -- nothing to do
  END IF;

  -- Re-point collaborations from drop → keep (skip if that collab already exists on keep)
  UPDATE collaborations
  SET brand_id = keep_id
  WHERE brand_id = drop_id
    AND NOT EXISTS (
      SELECT 1 FROM collaborations c2
      WHERE c2.brand_id   = keep_id
        AND c2.creator_id = collaborations.creator_id
        AND c2.collab_date = collaborations.collab_date
    );

  -- Delete orphaned collabs (duplicates that couldn't be re-pointed)
  DELETE FROM collaborations WHERE brand_id = drop_id;

  -- Delete the duplicate brand row
  DELETE FROM brands WHERE id = drop_id;
END;
$$;

-- Known duplicates — add more pairs as discovered
SELECT merge_brand('Nykaa', 'Nykaa Fashion');
SELECT merge_brand('Nykaa', 'Nykaa Beauty');
SELECT merge_brand('Amazon', 'Amazon India');
SELECT merge_brand('Amazon Prime Video', 'Prime Video');
SELECT merge_brand('Wow Skin Science', 'WOW Skin Science');
SELECT merge_brand('Pilgrim', 'Pilgrim India');
SELECT merge_brand('L''Oreal Paris', 'LOreal Paris');
SELECT merge_brand('L''Oreal Paris', 'Loreal Paris');
SELECT merge_brand('Myntra', 'Myntra Fashion');
SELECT merge_brand('Flipkart', 'Flipkart India');
SELECT merge_brand('Paytm', 'Paytm India');
SELECT merge_brand('Swiggy', 'Swiggy India');
SELECT merge_brand('Zomato', 'Zomato India');
SELECT merge_brand('HDFC Bank', 'HDFC');
SELECT merge_brand('ICICI Bank', 'ICICI');
SELECT merge_brand('Kotak Mahindra', 'Kotak');
SELECT merge_brand('Kotak Mahindra', 'Kotak Bank');
SELECT merge_brand('PharmEasy', 'Pharmeasy');
SELECT merge_brand('Healthkart', 'HealthKart');
SELECT merge_brand('MuscleBlaze', 'Muscle Blaze');
SELECT merge_brand('boAt', 'Boat');
SELECT merge_brand('boAt', 'boAt Lifestyle');
SELECT merge_brand('BYJU''S', 'Byjus');
SELECT merge_brand('BYJU''S', 'BYJU''s');
SELECT merge_brand('Physics Wallah', 'PhysicsWallah');
SELECT merge_brand('Sugar Cosmetics', 'SUGAR');
SELECT merge_brand('Sugar Cosmetics', 'SUGAR Cosmetics');
