import { supabase } from "../../../lib/supabase";
export default async function handler(req, res) {
  if (req.method === "POST") {
    const { professor_id, difficulty, teaching, grading, tip } = req.body;
    const { data, error } = await supabase.from("ratings").insert([{ professor_id, difficulty, teaching, grading, tip: tip || null }]).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }
  if (req.method === "DELETE") {
    const { id } = req.body;
    await supabase.from("ratings").delete().eq("id", id);
    return res.json({ ok: true });
  }
  res.status(405).end();
}
