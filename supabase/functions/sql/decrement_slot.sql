
-- Function to safely decrement a slot count
-- This is meant to be used from the client-side API
CREATE OR REPLACE FUNCTION decrement_slot(slot_day DATE, slot_field TEXT)
RETURNS VOID AS $$
BEGIN
  -- Validate slot_field to prevent SQL injection
  IF slot_field NOT IN ('slots_18_00', 'slots_19_00') THEN
    RAISE EXCEPTION 'Invalid slot field: %', slot_field;
  END IF;

  -- Dynamic SQL to update the appropriate slot field
  EXECUTE format('
    UPDATE public.available_slots 
    SET %I = GREATEST(%I - 1, 0)
    WHERE day = $1
  ', slot_field, slot_field) USING slot_day;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
