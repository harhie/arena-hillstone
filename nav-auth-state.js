(() => {
  const origin = 'https://app.hillstone.cc';
  const guest = document.querySelector('[data-auth-view="guest"]');
  const member = document.querySelector('[data-auth-view="authenticated"]');
  const logout = document.getElementById('landing-logout-btn');
  if (!guest || !member || !logout || location.origin !== 'https://greenlight.hillstone.cc') return;
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = '로그인 상태 확인';
  frame.referrerPolicy = 'no-referrer';
  frame.src = origin + '/landing-session';
  let timeout;
  function failed() {
    clearTimeout(timeout);
    logout.disabled = false;
    window.alert(document.documentElement.lang === 'en' ? 'Sign out failed. Please try again in the app.' : '로그아웃을 확인하지 못했습니다. 앱에서 다시 시도해 주세요.');
  }
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'gl:logout-failed' && logout.disabled) return failed();
    if (event.data?.type !== 'gl:session' || typeof event.data.authenticated !== 'boolean') return;
    if (logout.disabled && event.data.authenticated) return;
    clearTimeout(timeout);
    logout.disabled = false;
    guest.hidden = event.data.authenticated;
    member.hidden = !guest.hidden;
  });
  logout.addEventListener('click', () => {
    logout.disabled = true;
    timeout = setTimeout(failed, 10000);
    frame.contentWindow.postMessage('gl:logout', origin);
  });
  const refresh = () => {
    if (!document.hidden && !logout.disabled) frame.contentWindow.postMessage('gl:check', origin);
  };
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', refresh);
  document.body.append(frame);
})();
