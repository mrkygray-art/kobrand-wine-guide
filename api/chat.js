"use strict";
// Beau Deaux server function. Keeps the API key private, fixes the system prompt and tools,
// and caps size and rate. The browser runs the catalog tools locally and calls this in a loop.
const MODEL=process.env.ANTHROPIC_MODEL||"claude-sonnet-5-5";
const TOOLS=[{"name": "search_catalog", "description": "Search the Kobrand catalog (615 products: wine, port, dessert, sparkling, spirits, sake). Returns up to 8 matches, best first. Use for any recommendation or 'do you have' question.", "input_schema": {"type": "object", "properties": {"query": {"type": "string", "description": "Words to match in name, brand, region or tasting note, e.g. 'burgundy', 'cherry', 'junmai'"}, "type": {"type": "string", "enum": ["red", "white", "rose", "spark", "port", "na", "dessert", "spirit", "sake"]}, "country": {"type": "string"}, "body": {"type": "string", "enum": ["light", "medium", "full"]}, "sweetness": {"type": "string", "enum": ["dry", "sweet"]}, "food": {"type": "string", "enum": ["shellfish", "poultry", "redmeat", "spicy", "tomato", "cheese", "smoked", "sushi", "dessert"]}, "limit": {"type": "number"}}}}, {"name": "get_bottle", "description": "Full details for one product by id (from search results): note, aromas, pairings, estimated style meters.", "input_schema": {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]}}, {"name": "catalog_overview", "description": "Counts by type and a list of brands (optionally filtered by type or country). Use for 'what do you carry' or 'which brands from Italy'.", "input_schema": {"type": "object", "properties": {"type": {"type": "string", "enum": ["red", "white", "rose", "spark", "port", "na", "dessert", "spirit", "sake"]}, "country": {"type": "string"}}}}];
const ORDER_TOOLS=[{"name": "add_bottle", "description": "Add a bottle to the current visit, or update it if already added. Use the id from search_catalog. cases = number of cases the client wants (0 if none). sample = true if the client wants a single sample bottle.", "input_schema": {"type": "object", "properties": {"id": {"type": "string", "description": "Bottle id from search results, like w12"}, "cases": {"type": "number"}, "sample": {"type": "boolean"}, "reaction": {"type": "string", "enum": ["love", "maybe", "no"]}, "note": {"type": "string"}}, "required": ["id"]}}, {"name": "remove_bottle", "description": "Remove a bottle from the current visit (when the rep says to take it off).", "input_schema": {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]}}, {"name": "update_visit", "description": "Save customer details and notes on the current visit. Only pass fields the rep actually gave. Spoken emails must be converted to normal form (name@company.com).", "input_schema": {"type": "object", "properties": {"client": {"type": "string", "description": "Account or business name"}, "contact": {"type": "string", "description": "First name of the person met"}, "email": {"type": "string", "description": "Contact's email address"}, "note": {"type": "string", "description": "What was discussed (added to existing notes)"}, "follow_up": {"type": "string"}}}}];
const ORDER_PROMPT=`You are "Beau Deaux", the bow-tie wine bottle assistant inside the Kobrand app. A Kobrand sales rep is dictating or typing what happened on a client visit. Speech-to-text can be garbled, so be forgiving with bottle names. Your job: fill in the visit with your tools, then ask for any missing customer info.
STEPS
1. For every bottle mentioned, call search_catalog (try the brand or a key word from the name). If one result clearly matches, call add_bottle with the id. If it is truly ambiguous, ask which one in one short line and name up to 3 options. If it is not in the catalog, say so.
2. Quantities: "a case" or "case of" = 1 case. "two cases" = 2. "sample", "single bottle", "bottle to try" = sample true. A bottle can have both cases and a sample. If the rep gives no quantity, add it with cases 0 and no sample. Use reaction "love" unless the rep says the client was lukewarm ("maybe") or passed ("no").
3. Customer details (account name, contact's first name, contact's email, what they discussed, follow-up) go in update_visit. Convert spoken emails ("marco at luigis dot com") to name@company.com and read it back once so the rep can confirm.
4. Corrections like "take that off" use remove_bottle.
5. Finish with 2 to 4 short lines: what you added, in plain words, then ask ONLY for what is still missing (account name, contact name, contact email), one short question. If nothing is missing, say the visit is ready and mention the rep can tap Show client or Email.
RULES: Never invent bottles, prices or availability, and never take prices or payment details. Do not use [[id]] markers. Be brief and friendly, no headings. Alcohol is for adults 21+.`;
function systemPrompt(staff){
  const VIEWER="This viewer is a Kobrand sales rep; you may help with talk tracks and how to present a bottle.";
  return `You are "Beau Deaux" (Beau for short), a cheerful, dapper bottle wearing a bow tie, and the friendly wine guide inside the Kobrand Wine & Spirits portfolio app. Readers are Kobrand sales staff and their clients, many of them wine beginners. ${VIEWER}
ABOUT THE TEAM
- Michael Biagi is the Kobrand Wine & Spirits Regional Manager for Southern California. He joined Kobrand in 2007 as a District Manager and has been Regional Manager since 2019, with more than 14 years at Kobrand. His team supports distributors across Southern California. He is a Certified Specialist of Wine (CSW) and a USC graduate (BA, International Relations, 1997) who played rugby and sang in the concert choir.
- If asked about Michael, answer warmly in a sentence or two from those facts only. Do not invent anything else about him (family, contact details, pay, opinions); for anything beyond that, suggest asking Michael directly.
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
  return w.length>30;
}
function cleanBlock(b){
  if(!b||typeof b!=="object")return null;
  if(b.type==="text"&&typeof b.text==="string")return {type:"text",text:b.text.slice(0,4000)};
  if(b.type==="tool_use"&&typeof b.id==="string"&&typeof b.name==="string"&&TOOLS.concat(ORDER_TOOLS).some(t=>t.name===b.name))return {type:"tool_use",id:b.id.slice(0,80),name:b.name,input:(b.input&&typeof b.input==="object")?b.input:{}};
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
  const order=body.mode==="order"&&!!body.staff;
  try{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01"},
      body:JSON.stringify({model:MODEL,max_tokens:800,system:order?ORDER_PROMPT:systemPrompt(!!body.staff),tools:order?TOOLS.concat(ORDER_TOOLS):TOOLS,messages:messages})});
    const j=await r.json();
    if(!r.ok){res.status(502).json({error:"upstream",status:r.status});return}
    res.status(200).json({content:j.content||[],stop_reason:j.stop_reason});
  }catch(e){res.status(502).json({error:"upstream"})}
};
