const supabase = require("../config/supabase");

exports.applyVisitor = async (req, res) => {
  const {
    name,
    phone,
    email,
    purpose,
    visit_date,
    in_time,
    out_time,
    access_areas,
    id_type,
    id_hash, // direct value from frontend
  } = req.body;

  const { data, error } = await supabase
    .from("visitor_requests")
    .insert([
      {
        name,
        phone,
        email,
        purpose,
        visit_date,
        in_time,
        out_time,
        status: "Pending",
        access_areas,
        id_type,
        id_hash, // ✅ stored directly
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Supabase insert error:", error);
    return res.status(400).json({ error: error.message });
  }

  res.json({ message: "Application submitted", data });
};
