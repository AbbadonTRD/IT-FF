
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      {
        global: {
          headers: { Authorization: req.headers.get("Authorization")! },
        },
      }
    );

    const { slot_day, slot_field } = await req.json();
    
    // Validate slot_field to prevent SQL injection
    if (slot_field !== 'slots_18_00' && slot_field !== 'slots_19_00') {
      return new Response(
        JSON.stringify({ error: "Invalid slot field" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get the current slot value
    const { data: slotData, error: getError } = await supabaseClient
      .from('available_slots')
      .select(slot_field)
      .eq('day', slot_day)
      .single();
    
    if (getError) {
      throw getError;
    }
    
    if (!slotData || slotData[slot_field] <= 0) {
      return new Response(
        JSON.stringify({ error: "No available slots" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    // Decrement the slot
    const updateQuery = {};
    updateQuery[slot_field] = slotData[slot_field] - 1;
    
    const { data, error } = await supabaseClient
      .from('available_slots')
      .update(updateQuery)
      .eq('day', slot_day)
      .select();
    
    if (error) {
      throw error;
    }
    
    return new Response(
      JSON.stringify({ success: true, data }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
