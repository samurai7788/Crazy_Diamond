// Optional long-polling Telegram bot (Node.js 18+). No dependencies.
// Keep TELEGRAM_BOT_TOKEN in your host's secret environment, never in the browser app.
const token=process.env.TELEGRAM_BOT_TOKEN;
const appUrl=process.env.MINI_APP_URL;
if(!token||!appUrl){console.error('Set TELEGRAM_BOT_TOKEN and MINI_APP_URL in the environment.');process.exit(1)}
if(new URL(appUrl).protocol!=='https:'){console.error('MINI_APP_URL must be an HTTPS URL.');process.exit(1)}
let stopping=false;process.on('SIGINT',()=>{stopping=true});process.on('SIGTERM',()=>{stopping=true});
async function api(method,body){
 let res;
 try{res=await fetch('https://api.telegram.org/bot'+token+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(45000)})}catch{throw new Error('Telegram connection failed: '+method)}
 const json=await res.json();if(!res.ok||!json.ok)throw new Error('Telegram API rejected '+method+' (HTTP '+res.status+'). '+(json.description||'').replaceAll(token,'[redacted]'));return json.result;
}
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function main(){
 await api('setChatMenuButton',{menu_button:{type:'web_app',text:'Играть в Gemtrail',web_app:{url:appUrl}}});
 await api('setMyCommands',{commands:[{command:'start',description:'Играть в Gemtrail'},{command:'help',description:'Как играть'}]});
 let offset=0;
 console.log('Bot is listening. Open your Telegram bot to play.');
 while(!stopping){
  try{
   const updates=await api('getUpdates',{offset,timeout:25,allowed_updates:['message']});
   for(const update of updates){
    offset=update.update_id+1;
    const chat=update.message?.chat,text=update.message?.text;
    if(chat?.type!=='private'||!text)continue;
    if(/^\/(start|help)(@\w+)?(?:\s|$)/.test(text)){
     await api('sendMessage',{chat_id:chat.id,text:'Добро пожаловать в Gemtrail! Собирай кристаллы, находи ключи и пройди все 10 уровней.',reply_markup:{inline_keyboard:[[{text:'Играть в Gemtrail',web_app:{url:appUrl}}]]}});
    }
   }
  }catch(e){console.error(e.message);await pause(3000)}
 }
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
