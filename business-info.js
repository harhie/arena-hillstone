(async () => {
  const {publicOperator: op} = await import('./publicOperator.js');
  const fields = [
    ['businessName','서비스 운영사','Service operator'], ['representative','운영사 대표자','Operator representative'],
    ['businessRegistrationNumber','사업자등록번호','Business registration'],
    ['mailOrderRegistrationNumber','통신판매업 신고번호','Online sales registration'],
    ['address','사업장 주소','Address'], ['supportPhone','고객센터','Support'],
  ];
  function render() {
    const en = document.documentElement.lang.startsWith('en');
    for (const block of document.querySelectorAll('[data-business-info]')) {
      const parts = fields.filter(([key]) => op[key]).map(([key,ko,label]) => (en ? label : ko) + ': ' + op[key]);
      if (!op.businessName || !op.representative || !op.businessRegistrationNumber || !op.address)
        parts.push(en ? 'Business details pending verification' : '사업자 정보 확인 중');
      const link = document.createElement('a');
      link.href = 'mailto:' + op.supportEmail;
      link.textContent = op.supportEmail;
      const seller = document.createElement('div');
      seller.textContent = en ? 'Beta sales, settlement and refunds: 황라열 (individual) · ' : '베타 상품 판매·정산·환불: 황라열 (개인) · ';
      seller.append(link);
      block.replaceChildren(seller, parts.join(' | '));
    }
  }
  render();
  new MutationObserver(render).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
})();
