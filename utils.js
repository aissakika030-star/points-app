export const ok = (res, data)=>res.json(data);
export const bad = (res, msg, code=400)=>res.status(code).json({error: msg});
export const pick = (obj, keys)=>Object.fromEntries(keys.filter(k=>k in obj).map(k=>[k, obj[k]]));