import { supabase } from "../../../lib/supabase";
export default async function handler(req, res) {
  if (req.method === "GET") {
    const { data } = await supabase.from("counsel_messages").select("*").order("created_at", { ascending: true }).limit(200);
    return res.json(data || []);
  }
  if (req.method === "POST") {
    const { author_id, author_username, author_rank, text } = req.body;
    const { data, error } = await supabase.from("counsel_messages").insert([{ author_id, author_username, author_rank, text }]).select().single();
    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }
  res.status(405).end();
}
