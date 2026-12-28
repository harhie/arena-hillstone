(async () => {
  const {publicOperator: op} = await import('./publicOperator.js');
  const fields = [
    ['businessName','상호명','Company'], ['representative','대표자','Representative'],
    ['businessRegistrationNumber','사업자등록번호','Business registration'],
    ['mailOrderRegistrationNumber','통신판매업 신고번호','Online sales registration'],
    ['address','사업장 주소','Address'], ['supportPhone','고객센터','Support'],
  ];
  function render() {
    const en = document.documentElement.lang.startsWith('en');
    for (const block of document.querySelectorAll('[data-business-info]')) {
      const parts = fields.filter(([key]) => op[key]).map(([key,ko,label]) => (en ? label : ko) + ': ' + op[key]);
      if (parts.length < fields.length) parts.push(en ? 'Business details pending verification' : '사업자 정보 확인 중');
      const link = document.createElement('a');
      link.href = 'mailto:' + op.supportEmail;
      link.textContent = op.supportEmail;
      block.replaceChildren(parts.join(' | ') + ' · ', link);
    }
  }
  render();
  new MutationObserver(render).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
})();
