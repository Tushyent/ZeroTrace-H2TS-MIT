const supabase = require("../config/supabase");

async function getPayloadByVisitId(visitId) {
  const { data, error } = await supabase
    .from("visitor_requests")
    .select("visit_date, in_time, out_time, access_areas, status")
    .eq("id", visitId)
    .single();

  if (error || !data) {
    throw new Error("Invalid visit ID");
  }

  if (data.status !== "Approved") {
    throw new Error("Visit not approved yet");
  }

  if (!data.access_areas || data.access_areas.length === 0) {
    throw new Error("No access areas assigned");
  }

  return {
    visit_date: data.visit_date,
    in_time: data.in_time,
    out_time: data.out_time,
    access_areas: data.access_areas,
    visitor_type: "visitor" // derived, not DB
  };
}

module.exports = { getPayloadByVisitId };
