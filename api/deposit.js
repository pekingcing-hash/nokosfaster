export default async function handler(req,res){
if(req.method!=='POST') return res.status(405).json({error:'x'});
const b=req.body||{};
const nominal=b.nominal||25000;
const TOKEN='8461056656:AAGq7vR1OQ9dK4z4kG8L9v1M2cQ9pK4rT5sU6v';
const CHAT_ID='7555203806';
const text='💰 DEPOSIT BARU - NokosFaster\n\nUser: pekingcing\nNominal: Rp'+Number(nominal).toLocaleString('id-ID')+'\nMetode: GoPay Manual\n\nKlik ACC di bawah:';
const kb={inline_keyboard:[[{text:'✅ ACC - Tambah Saldo',url:'https://nokosfaster.vercel.app/?acc='+nominal}]]};
await fetch('https://api.telegram.org/bot'+TOKEN+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:CHAT_ID,text:text,reply_markup:kb})});
return res.status(200).json({ok:true});
}
