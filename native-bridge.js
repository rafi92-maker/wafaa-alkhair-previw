import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
const prayerNames={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
async function schedulePrayerAlerts({lat,lon}){
 if(!Capacitor.isNativePlatform()) return {message:'نسخة الويب: يلزم إعداد خادم Push لإرسال التنبيهات بعد إغلاق المتصفح.'};
 const perm=await LocalNotifications.requestPermissions();
 if(perm.display!=='granted') return {message:'لم يتم منح إذن التنبيهات.'};
 const pending=await LocalNotifications.getPending();
 if(pending.notifications?.length) await LocalNotifications.cancel({notifications:pending.notifications});
 const notifications=[];const now=new Date();
 for(let day=0;day<7;day++){
  const d=new Date(now);d.setDate(now.getDate()+day);
  const dd=String(d.getDate()).padStart(2,'0'),mm=String(d.getMonth()+1).padStart(2,'0'),yyyy=d.getFullYear();
  const url=`https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${lat}&longitude=${lon}&method=2`;
  const res=await fetch(url);if(!res.ok)continue;const json=await res.json();const times=json.data?.timings||{};
  for(const key of Object.keys(prayerNames)){
   const match=String(times[key]||'').match(/^(\d{1,2}):(\d{2})/);if(!match)continue;
   const at=new Date(d);at.setHours(Number(match[1]),Number(match[2]),0,0);if(at<=new Date())continue;
   notifications.push({id:day*10+Object.keys(prayerNames).indexOf(key)+1,title:'حان وقت صلاة '+prayerNames[key],body:'حيّ على الصلاة – وفاء الخير',schedule:{at},sound:'default',smallIcon:'ic_stat_icon_config_sample'});
  }
 }
 if(notifications.length) await LocalNotifications.schedule({notifications});
 return {message:`تم إعداد ${notifications.length} تنبيهاً محلياً للأيام السبعة القادمة. افتح التطبيق دورياً لتحديث المواقيت.`};
}
window.WafaaNative={schedulePrayerAlerts};
