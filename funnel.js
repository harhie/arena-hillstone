// Same anonymous click ID on both sides makes a cancelled beacon safe to replay.
(() => {
  const key='gl-funnel-session';
  let sessionId;
  try {
    sessionId=sessionStorage.getItem(key)||crypto.randomUUID();
    sessionStorage.setItem(key,sessionId);
  } catch { return; }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[data-funnel-cta]');
    if(!link||event.defaultPrevented||event.button!==0)return;
    const url=new URL(link.href,location.href);
    const ctaLocation=link.dataset.funnelCta;
    if(url.origin!=='https://app.hillstone.cc'||!['hero','nav','pricing','security'].includes(ctaLocation))return;
    const eventId=crypto.randomUUID();
    url.searchParams.set('gl_entry',[sessionId,eventId,ctaLocation].join('.'));
    link.href=url.href;
    navigator.sendBeacon?.(url.origin+'/api/funnel',JSON.stringify({
      sessionId,eventId,eventName:'landing_cta_clicked',metadata:{ctaLocation}
    }));
  },true);
})();
