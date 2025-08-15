
'use client';
import {useEffect, useState} from 'react'; import {api} from '@/lib/api';
export default function Feed(){
  const [items,setItems]=useState<any[]>([]);
  useEffect(()=>{ (async()=>{ setItems(await api('/promotions')); })(); },[]);
  return <div className="space-y-3">
    <div className="text-xl font-bold">Promoted Feed</div>
    <div className="grid gap-3 md:grid-cols-2">
      {items.map(it=>(<a key={it.id} className="card block hover:shadow-lg transition" href={it.url} target="_blank">
        <div className="font-semibold">{it.title}</div>
        <div className="text-xs opacity-70 mt-1">by {it.userId.slice(0,6)} • {it.slots} slots</div>
      </a>))}
    </div>
    {items.length===0 && <div className="card">No promotions yet.</div>}
  </div>;
}
