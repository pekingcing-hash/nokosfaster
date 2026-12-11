export default async function handler(req,res){
if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
const {nominal,user}=req.body||{};
const TOKEN='8461056656:AAGq7vR1OQ9dK4z4kG8L9v1M2cQ9pK4rT5sU6v';
const CHAT_ID='7555203806';
const msg=`💰 DEPOSIT BARU - NokosFaster\n\nUser: ${user||'pekingcing'}\nNominal: Rp${Number(nominal||0).toLocaleString('id-ID')}\nMetode: GoPay Manual\n\nKlik ACC untuk tambah saldo:`;
await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:CHAT_ID,text:msg,reply_markup:{inline_keyboard:[[{text:'✅ ACC - Tambah Saldo',url:`https://nokosfaster.vercel.app/?acc=${nominal||25000}`},{text:'❌ TOLAK',url:'https://nokosfaster.vercel.app/'}]]}})});
return res.status(200).json({ok:true});
}
