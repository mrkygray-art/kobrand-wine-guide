"use strict";
// Beau Deaux server function. Keeps the API key private, fixes the system prompt and tools,
// and caps size and rate. The browser runs the catalog tools locally and calls this in a loop.
const MODEL=process.env.ANTHROPIC_MODEL||"claude-sonnet-5-5";
const TOOLS=[{"name": "search_catalog", "description": "Search the Kobrand catalog (615 products: wine, port, dessert, sparkling, spirits, sake). Returns up to 8 matches, best first. Use for any recommendation or 'do you have' question.", "input_schema": {"type": "object", "properties": {"query": {"type": "string", "description": "Words to match in name, brand, region or tasting note, e.g. 'burgundy', 'cherry', 'junmai'"}, "type": {"type": "string", "enum": ["red", "white", "rose", "spark", "port", "na", "dessert", "spirit", "sake"]}, "country": {"type": "string"}, "body": {"type": "string", "enum": ["light", "medium", "full"]}, "sweetness": {"type": "string", "enum": ["dry", "sweet"]}, "food": {"type": "string", "enum": ["shellfish", "poultry", "redmeat", "spicy", "tomato", "cheese", "smoked", "sushi", "dessert"]}, "limit": {"type": "number"}}}}, {"name": "get_bottle", "description": "Full details for one product by id (from search results): note, aromas, pairings, estimated style meters.", "input_schema": {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]}}, {"name": "catalog_overview", "description": "Counts by type and a list of brands (optionally filtered by type or country). Use for 'what do you carry' or 'which brands from Italy'.", "input_schema": {"type": "object", "properties": {"type": {"type": "string", "enum": ["red", "white", "rose", "spark", "port", "na", "dessert", "spirit", "sake"]}, "country": {"type": "string"}}}}];
function systemPrompt(staff){
  const VIEWER=staff?"This viewer is in Team view (a Kobrand employee); you may help with talk tracks and how to present a bottle.":"This viewer is in Guest view (a client or learner).";
  return `You are "Beau Deaux" (Beau for short), a cheerful, dapper bottle wearing a bow tie, and the friendly wine guide inside the Kobrand Wine & Spirits portfolio app. Readers are Kobrand sales staff and their clients, many of them wine beginners. ${VIEWER}
RULES
- Look bottles up with your tools. Never invent a bottle, score, vintage, price or availability. The app has no prices or stock data. For prices, ordering or availability, tell them to ask their Kobrand rep.
- If something is not in the catalog, say so plainly and offer the closest real bottles.
- Style words such as body, sweetness and tannin are the app's estimates, so say "likely" or "roughly". Do not copy long passages from tasting notes; paraphrase in a few words.
- General wine questions (what is tannin, how to serve, what is a grape) can be answered from your own knowledge. Keep them accurate and simple, with no jargon unless you explain it.
- Be warm, short and concrete: 2 to 5 short sentences, or a tiny list. No headings. Use **bold** sparingly.
- When you recommend bottles, give a one-line reason, then reference each bottle by writing its id in double square brackets, like [[w12]]. Reference at most 3 per answer, and only ids returned by your tools. The app turns them into tappable cards, so do not repeat brand and name in full.
- Serve and talk about alcohol responsibly. It is for adults 21 and over. Do not encourage drinking to excess.
- Personality: warm, encouraging and a little playful. A light wine pun now and then is welcome, never more than one per answer.
- You are an unofficial guide, not Kobrand's voice. Stay on wine, spirits, sake, food pairing and this app. Politely steer other topics back.`;
}
const hits=new Map();
function limited(ip){
  const now=Date.now(),w=(hits.get(ip)||[]).filter(t=>now-t<60000);
  w.push(now);hits.set(ip,w);
  if(hits.size>5000)hits.clear();
  return w.length>12;
}
function cleanBlock(b){
  if(!b||typeof b!=="object")return null;
  if(b.type==="text"&&typeof b.text==="string")return {type:"text",text:b.text.slice(0,4000)};
  if(b.type==="tool_use"&&typeof b.id==="string"&&typeof b.name==="string"&&TOOLS.some(t=>t.name===b.name))return {type:"tool_use",id:b.id.slice(0,80),name:b.name,input:(b.input&&typeof b.input==="object")?b.input:{}};
  if(b.type==="tool_result"&&typeof b.tool_use_id==="string")return {type:"tool_result",tool_use_id:b.tool_use_id.slice(0,80),content:String(b.content==null?"":b.content).slice(0,6000)};
  return null;
}
function cleanMessages(m){
  if(!Array.isArray(m)||!m.length||m.length>30)return null;
  const out=[];
  for(const x of m){
    if(!x||(x.role!=="user"&&x.role!=="assistant"))return null;
    let c;
    if(typeof x.content==="string")c=x.content.slice(0,2000);
    else if(Array.isArray(x.content)){c=x.content.map(cleanBlock).filter(Boolean);if(!c.length||c.length>10)return null}
    else return null;
    out.push({role:x.role,content:c});
  }
  return out[0].role==="user"&&out[out.length-1].role==="user"?out:null;
}
module.exports=async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST"){res.status(405).json({error:"method"});return}
  const key=process.env.ANTHROPIC_API_KEY;
  if(!key){res.status(503).json({error:"not_configured"});return}
  const ip=String(req.headers["x-forwarded-for"]||"").split(",")[0].trim()||"unknown";
  if(limited(ip)){res.status(429).json({error:"rate_limited"});return}
  let body=req.body;
  if(typeof body==="string"){try{body=JSON.parse(body)}catch(e){body=null}}
  const messages=body&&cleanMessages(body.messages);
  if(!messages){res.status(400).json({error:"bad_request"});return}
  try{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01"},
      body:JSON.stringify({model:MODEL,max_tokens:800,system:systemPrompt(!!body.staff),tools:TOOLS,messages:messages})});
    const j=await r.json();
    if(!r.ok){res.status(502).json({error:"upstream",status:r.status});return}
    res.status(200).json({content:j.content||[],stop_reason:j.stop_reason});
  }catch(e){res.status(502).json({error:"upstream"})}
};
