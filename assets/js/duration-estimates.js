const fmt = n => n.toLocaleString('en-US', {maximumFractionDigits: 6});
const check = (ok, message) => { if (!ok) throw new Error(message); };
function span(seconds) {
  if (seconds > 0 && seconds < 1) return 'Under 1 second';
  const s = Math.round(seconds);
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
    .map((v,i) => v ? v + ['d','h','m','s'][i] : '').filter(Boolean).join(' ') || '0s';
}
const clock = value => Number(value.slice(0,2)) * 60 + Number(value.slice(3));
const dayMs = 86400000;
const midnight = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

export const calculators = {
  'download-time-calculator'({size,scale,speed,unit,eff}) {
    const mbps = speed * {Mbps:1,Gbps:1000,MBps:8}[unit] * eff / 100;
    const seconds = size * {GB:1000,MB:1,TB:1000000}[scale] * 8 / mbps;
    return {'Download time':span(seconds),'Total seconds':fmt(seconds),'Effective MB/s':fmt(mbps/8)};
  },
  'wifi-transfer-time-calculator'({size,link,eff,read,write}) {
    const rates = [link * eff / 800, read, write];
    const speed = Math.min(...rates);
    return {'Transfer time':span(size*1000/speed),'Effective MB/s':fmt(speed),'Limiting step':['Wi-Fi','Reading','Writing'].filter((_,i)=>rates[i]===speed).join(' + ')};
  },
  'video-file-size-calculator'({duration,video,audio,target}) {
    const size = duration*60*(video+audio/1000)/8;
    const rate = target*8/(duration*60)-audio/1000;
    return {'Estimated MB':fmt(size),'Estimated GB':fmt(size/1000),'Video bitrate for target':rate>0 ? fmt(rate)+' Mbps' : 'Audio alone fills the target'};
  },
  'audio-file-size-calculator'({duration,rate,sample,bits,channels}) {
    const pcm = sample*bits*channels/1000;
    return {'Compressed MB':fmt(rate*duration*60/8000),'PCM MB':fmt(pcm*duration*60/8000),'PCM kbps':fmt(pcm)};
  },
  'internet-data-usage-calculator'({speed,duration,days,cap}) {
    const daily = speed*duration*60/8000;
    const balance = cap-daily*days;
    return {'Daily GB':fmt(daily),'Total GB':fmt(daily*days),[balance<0?'GB over allowance':'GB left']:fmt(Math.abs(balance))};
  },
  'photo-storage-calculator'({size,average,count,reserve}) {
    const usable = size*10*(100-reserve);
    return {'Photos that fit':fmt(Math.floor(usable/average)),'Collection size (GB)':fmt(count*average/1000),'Usable GB':fmt(usable/1000)};
  },
  'hours-from-now'({hours,minutes,direction},now) {
    const delta = Math.round((hours*60+minutes)*60000);
    const date = new Date(now.getTime()+(direction==='Earlier'?-delta:delta));
    return {'Local date':date.toLocaleDateString('en-GB',{dateStyle:'full'}),'Local time':date.toLocaleTimeString('en-US',{timeZoneName:'short'}),'Elapsed time':span(delta/1000)};
  },
  'time-until-calculator'({target},now) {
    const mins = clock(target);
    const end = new Date(now);
    end.setHours(Math.floor(mins/60),mins%60,0,0);
    if (mins < now.getHours()*60+now.getMinutes()) end.setDate(end.getDate()+1);
    const seconds = Math.max(0,Math.ceil((end-now)/1000));
    return {'Time remaining':span(seconds),'Total minutes':fmt(seconds/60),'Local target':end.toLocaleString()};
  },
  'sleep-duration-calculator'({start,end,delay,awake}) {
    const bed = (clock(end)-clock(start)+1440)%1440;
    check(bed>0,'Choose different bed and wake times.');
    check(delay+awake<=bed,'Awake time exceeds time in bed.');
    return {'Time asleep':span((bed-delay-awake)*60),'Time in bed':span(bed*60),'Total awake':span((delay+awake)*60)};
  },
  'work-hours-remaining-calculator'({start,current,hours,pause,future}) {
    const elapsed = (clock(current)-clock(start)+1440)%1440;
    const shift = Math.round(hours*60)+pause+future;
    check(shift<1440 && hours*60>=1,'Enter a shift of at least one paid minute and under 24 hours including breaks.');
    check(pause<=elapsed,'Breaks taken exceed elapsed time.');
    const end = clock(start)+shift;
    const paid = elapsed-pause;
    check(!future || paid<Math.round(hours*60),'Paid time is complete. Set upcoming breaks to zero.');
    return {'Clock-out time':String(Math.floor(end/60)%24).padStart(2,'0')+':'+String(end%60).padStart(2,'0')+(end>=1440?' next day':''),'Paid time left':span(Math.max(0,shift-elapsed-future)*60),'Time until finish':span(Math.max(0,shift-elapsed)*60)};
  },
  'days-until-retirement'({end},now) {
    const days = (Date.parse(end)-midnight(now))/dayMs;
    check(days>=0,'Choose today or a future retirement date.');
    let weekdays = Math.floor(days/7)*5;
    for(let i=0;i<days%7;i++) if((now.getDay()+i+6)%7<5) weekdays++;
    return {'Calendar days':fmt(days),'Weekdays':fmt(weekdays),'Weekend days':fmt(days-weekdays)};
  },
  'target-cgpa-calculator'({scale,grade,done,goal,left}) {
    check(grade<=scale && goal<=scale,'Grades must fit the chosen scale.');
    const required = (goal*(done+left)-grade*done)/left;
    return {'Required average':required>Number(scale)+1e-10?'Out of reach':fmt(Math.max(0,required)),'Maximum CGPA':fmt((grade*done+scale*left)/(done+left)),'Total credits':fmt(done+left)};
  },
  'fuel-mileage-calculator'({start,end,fuel}) {
    check(end>start,'Current reading must exceed the previous reading.');
    const mileage = (end-start)/fuel;
    return {'Distance (km)':fmt(end-start),'km/L':fmt(mileage),'L/100 km':fmt(100/mileage),'US MPG':fmt(mileage*3.785411784/1.609344),'UK MPG':fmt(mileage*4.54609/1.609344)};
  },
  'battery-charging-time-calculator'({capacity,start,end,current}) {
    check(end>=start,'Choose a target at or above the starting charge.');
    const charge = capacity*(end-start)/100;
    return {'Estimated time':span(charge/current*3600),'Charge needed (mAh)':fmt(charge),'Total minutes':fmt(charge/current*60)};
  },
  'ppi-calculator'({width,height,diagonal}) {
    const ppi = Math.hypot(width,height)/diagonal;
    return {'Pixels per inch':fmt(ppi),'Pixel pitch (mm)':fmt(25.4/ppi),'Width (in)':fmt(width/ppi),'Height (in)':fmt(height/ppi)};
  }
};
