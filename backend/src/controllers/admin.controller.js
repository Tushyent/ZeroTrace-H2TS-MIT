const supabase = require("../config/supabase");
const transporter = require("../config/mail");
const QRCode = require("qrcode");

/* GET ALL REQUESTS */
exports.getAllRequests = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("visitor_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch requests" });
  }
};

/* APPROVE */
exports.approveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: visitor, error } = await supabase
      .from("visitor_requests")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !visitor) {
      return res.status(404).json({ error: "Visitor not found" });
    }

    const { error: updateErr } = await supabase
      .from("visitor_requests")
      .update({ status: "Approved" })
      .eq("id", id);

    if (updateErr) throw updateErr;

    // 🔹 Email is OPTIONAL – do not fail approval
    try {
      const qr = await QRCode.toDataURL(id);

      await transporter.sendMail({
        to: visitor.email,
        from: process.env.MAIL_USER,
        subject: "Visit Approved",
        html: `
          <h3>Visit Approved</h3>
          <p>Name: ${visitor.name}</p>
          <p>Date: ${visitor.visit_date}</p>
          <p>Time: ${visitor.in_time} - ${visitor.out_time}</p>
          <p>Access Areas: ${visitor.access_areas?.join(", ")}</p>
          <img src="${qr}" />
        `,
      });
    } catch (mailErr) {
      console.warn("Mail failed:", mailErr.message);
    }

    res.json({ message: "Approved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Approve failed" });
  }
};

/* REJECT */
exports.rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: visitor, error } = await supabase
      .from("visitor_requests")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !visitor) {
      return res.status(404).json({ error: "Visitor not found" });
    }

    const { error: updateErr } = await supabase
      .from("visitor_requests")
      .update({ status: "Rejected" })
      .eq("id", id);

    if (updateErr) throw updateErr;

    try {
      await transporter.sendMail({
        to: visitor.email,
        from: process.env.MAIL_USER,
        subject: "Visit Rejected",
        html: `<p>Your visit request has been rejected.</p>`,
      });
    } catch (mailErr) {
      console.warn("Mail failed:", mailErr.message);
    }

    res.json({ message: "Rejected" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Reject failed" });
  }
};

/* UPDATE ACCESS AREAS */
exports.updateAccessAreas = async (req, res) => {
  try {
    const { id } = req.params;
    const { access_areas } = req.body;

    const { error } = await supabase
      .from("visitor_requests")
      .update({ access_areas })
      .eq("id", id);

    if (error) throw error;

    res.json({ message: "Areas updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};
