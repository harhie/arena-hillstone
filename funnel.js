// Same anonymous click ID on both sides makes a cancelled beacon safe to replay.
(() => {
  const key='gl-funnel-session';
  let sessionId;
  try {
    sessionId=sessionStorage.getItem(key)||crypto.randomUUID();
    sessionStorage.setItem(key,sessionId);
  } catch { return; }
  const utm={};
  const params=new URLSearchParams(location.search);
  for(const [name,field,allowed] of [
    ['utm_source','utmSource',['prestartup','selfemployed','b2b_voucher','google','naver','kakao','instagram','direct']],
    ['utm_medium','utmMedium',['organic','social','email','cpc','paid','referral','qr','banner']],
    ['utm_campaign','utmCampaign',['pilot','launch','beta','prestartup','selfemployed','b2b_voucher','v62']]
  ]){
    const v=params.get(name);
    if(v)utm[field]=allowed.includes(v)?v:field==='utmSource'?'other':'none';
  }
  try{
    if(Object.keys(utm).length)sessionStorage.setItem('gl-launch-utm',JSON.stringify(utm));
    else Object.assign(utm,JSON.parse(sessionStorage.getItem('gl-launch-utm')||'{}'));
  }catch{}
  function send(eventName,meta,eventId){
    try{
      const body=JSON.stringify({...utm,eventName,sessionId,eventId,meta});
      const endpoint='https://app.hillstone.cc/api/telemetry/event';
      if(!navigator.sendBeacon?.(endpoint,body))void fetch(endpoint,{method:'POST',mode:'no-cors',credentials:'omit',keepalive:true,body}).catch(()=>{});
    }catch{}
  }
  send('landing_view',{landing_variant:location.pathname.startsWith('/beta')?'legacy':'monochrome'},sessionId);
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[data-funnel-cta]');
    if(!link||event.defaultPrevented||event.button!==0)return;
    const url=new URL(link.href,location.href);
    const ctaLocation=link.dataset.funnelCta;
    if(url.origin!=='https://app.hillstone.cc'||!['hero','nav','pricing','security'].includes(ctaLocation))return;
    const eventId=crypto.randomUUID();
    url.searchParams.set('gl_entry',[sessionId,eventId,ctaLocation].join('.'));
    const slot=link.closest('.is-best')?'drawer_best':link.closest('footer')?'footer':ctaLocation;
    for(const field of ['Source','Medium','Campaign'])if(utm['utm'+field])url.searchParams.set('utm_'+field.toLowerCase(),utm['utm'+field]);
    url.searchParams.set('gl_slot',slot);
    link.href=url.href;
    send('cta_click',{cta_slot:slot},eventId);
    navigator.sendBeacon?.(url.origin+'/api/funnel',JSON.stringify({
      sessionId,eventId,eventName:'landing_cta_clicked',metadata:{ctaLocation}
    }));
  },true);
})();
