import { supabase } from "../../../lib/supabase";
export default async function handler(req, res) {
  if (req.method === "GET") {
    const { data: posts } = await supabase.from("news_posts").select("*").order("created_at", { ascending: false });
    const { data: comments } = await supabase.from("news_comments").select("*").order("created_at", { ascending: true });
    return res.json((posts || []).map(p => ({ ...p, comments: (comments || []).filter(c => c.post_id === p.id) })));
  }
  if (req.method === "POST") {
    const { action, ...body } = req.body;
    if (action === "post") {
      const { data, error } = await supabase.from("news_posts").insert([{ title: body.title, content: body.content }]).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(201).json({ ...data, comments: [] });
    }
    if (action === "comment") {
      const { data, error } = await supabase.from("news_comments").insert([{ post_id: body.post_id, name: body.name, university: body.university, status: body.status || null, text: body.text }]).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(201).json(data);
    }
  }
  if (req.method === "DELETE") {
    const { action, id } = req.body;
    if (action === "post") { await supabase.from("news_comments").delete().eq("post_id", id); await supabase.from("news_posts").delete().eq("id", id); }
    if (action === "comment") { await supabase.from("news_comments").delete().eq("id", id); }
    return res.json({ ok: true });
  }
  res.status(405).end();
}
