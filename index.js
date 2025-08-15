
import { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';
import Constants from 'expo-constants';
const API = Constants.expoConfig?.extra?.API_BASE || "http://localhost:8080";
export default function App(){
  const [contact,setContact]=useState(''); const [code,setCode]=useState(''); const [token,setToken]=useState(''); const [out,setOut]=useState('');
  const req = async()=>{ await fetch(API+'/auth/otp/request',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({contact})}); setOut('OTP requested (انظر لوج السيرفر)'); };
  const ver = async()=>{ const r=await fetch(API+'/auth/otp/verify',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({contact, code})}); const j=await r.json(); setToken(j.token); setOut('Logged in ✅'); };
  const checkin = async()=>{ const r= await fetch(API+'/games/checkin',{method:'POST', headers:{'Authorization':'Bearer '+token}}); setOut(await r.text()); };
  return <ScrollView contentContainerStyle={{padding:16,gap:12}}>
    <Text style={{fontSize:20,fontWeight:'bold'}}>Points PRO</Text>
    <TextInput placeholder="email/phone" value={contact} onChangeText={setContact} style={{borderWidth:1,padding:8}} />
    <Button title="OTP" onPress={req} />
    <TextInput placeholder="code" value={code} onChangeText={setCode} style={{borderWidth:1,padding:8}} />
    <Button title="Verify" onPress={ver} />
    <Button title="Daily Check-in" onPress={checkin} />
    <Text selectable>{out}</Text>
  </ScrollView>;
}
