(function(){
 const b=document.querySelector('#mark2Demo'),o=document.querySelector('#mark2DemoResults'); if(!b||!o)return;
 b.onclick=()=>{o.innerHTML='<h3>Toyota Mark II JZX100 · 1998 · 1JZ-GE</h3><p class="catalog-note">Public demo fixture based on a provider response. It lets anyone test the interface without an API key.</p><div class="oem-list">'+[
 ['04465-22300','PAD KIT, DISC BRAKE, FRONT'],['04465-22310','PAD KIT, DISC BRAKE, FRONT'],['04465-22311','PAD KIT, DISC BRAKE, FRONT'],['04465-30080','PAD KIT, DISC BRAKE, FRONT'],['04466-22150','PAD KIT, DISC BRAKE, REAR'],['04466-22170','PAD KIT, DISC BRAKE, REAR']
 ].map(x=>'<article><strong>'+x[0]+'</strong><span>'+x[1]+'</span><small>Provider demo result · verify exact grade and axle before purchase</small></article>').join('')+'</div>'}
})();
