import { supabase } from "../../../lib/supabase";
export default async function handler(req, res) {
  if (req.method === "GET") {
    const { data } = await supabase.from("staff").select("id,username,rank,bio").order("created_at", { ascending: true });
    return res.json(data || []);
  }
  if (req.method === "POST") {
    const { action, ...body } = req.body;
    if (action === "login") {
      const { data, error } = await supabase.from("staff").select("id,username,rank,bio").eq("username", body.username).eq("password", body.password).single();
      if (error || !data) return res.status(401).json({ error: "INVALID CREDENTIALS — ACCESS DENIED" });
      return res.json(data);
    }
    if (action === "add") {
      const { data, error } = await supabase.from("staff").insert([{ username: body.username, rank: body.rank, password: body.password, bio: body.bio || "" }]).select("id,username,rank,bio").single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(201).json(data);
    }
  }
  if (req.method === "DELETE") {
    const { id } = req.body;
    const { data: t } = await supabase.from("staff").select("username").eq("id", id).single();
    if (t?.username === "Field_Marshal_01") return res.status(403).json({ error: "Cannot delete Field Marshal" });
    await supabase.from("staff").delete().eq("id", id);
    return res.json({ ok: true });
  }
  res.status(405).end();
}
