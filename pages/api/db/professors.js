import { supabase } from "../../../lib/supabase";
export default async function handler(req, res) {
  if (req.method === "GET") {
    const { data: profs } = await supabase.from("professors").select("*").order("pinned", { ascending: false }).order("created_at", { ascending: false });
    const { data: ratings } = await supabase.from("ratings").select("*").order("created_at", { ascending: true });
    return res.json((profs || []).map(p => ({ ...p, ratings: (ratings || []).filter(r => r.professor_id === p.id) })));
  }
  if (req.method === "POST") {
    const { name, university, dept, course } = req.body;
    const { data, error } = await supabase.from("professors").insert([{ name, university, dept: dept || "Unknown", course, pinned: false, flagged: false }]).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json({ ...data, ratings: [] });
  }
  if (req.method === "PATCH") {
    const { id, ...updates } = req.body;
    const { data, error } = await supabase.from("professors").update(updates).eq("id", id).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.json(data);
  }
  if (req.method === "DELETE") {
    const { id } = req.body;
    await supabase.from("ratings").delete().eq("professor_id", id);
    await supabase.from("professors").delete().eq("id", id);
    return res.json({ ok: true });
  }
  res.status(405).end();
}
