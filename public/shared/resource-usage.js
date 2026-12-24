// DVSC resource usage. Only fixed action names and public page paths.
// Never serialize inputs, selections, DOM text, download blobs or user IDs.
(() => {
  const id = 'G-RND5G9K80B';
  const path = location.pathname.replace(/(?:index\.html)?\/?$/, '').replace(/\/$/, '');
  const standalone = ['/appliance-industry/checklist','/dryer-vent-professionals/checklist','/firefighters/checklist','/home-inspectors/checklist','/manufacturers/checklist'].includes(path);
  const page = location.origin + path + '/';
  if (standalone && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments)};
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{page_location:page,page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  function count(name) {
    window.gtag?.('event',name,{send_to:id,page_location:page,page_referrer:'',allow_ad_personalization_signals:false});
  }
  if (path.startsWith('/learning-center')) {
    // The Learning Center and study chapters share the same eleven destinations.
    const modules = new Map([
  [
    "https://docs.google.com/forms/d/e/1FAIpQLScERydQ8XY9bwUNPGDdQBgNxMcbKbn_JLc9NdfbZeLdaNHHcw/viewform",
    "01"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSdf7l-SydEF_X_xiudatGmRTNVqeAj1L8eAmOUfyV4lsocHkA/viewform",
    "02"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLScqbu00NZj_j-MZ1G3yUgaLs9mdDuw8Acv_K9GM2s5oA3Tvtg/viewform",
    "03"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSdAkfDgLEcSAunmmUglQdLPETc0KR5t_i7bb7Je7itVwWQeYA/viewform",
    "04"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSfl0Gb6RrQN_Ung7wEEBypm9ZNg521xr8QYN5HnumBMwAb7Qw/viewform",
    "05"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSeKBzJO_LPWX1bHIKityPBbfXhT1GrCwO5OWL-VSmFfOpREBA/viewform",
    "06"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSfZD4ZPvY5N1j4tQQ9ccLyxBrytwpvZjWMBbquMKDfRZZ0ylg/viewform",
    "07"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSeRE6XzkHI8nk2wbPyPFIB-deok1_d0AvMQuOJG-3ng0WbCsA/viewform",
    "08"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSe7F_Wha5xmW9Ji8oi83em__Skxr7f5cOYncA5iMe00eHNApQ/viewform",
    "09"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLScsK-744pjxtSknIJrHGwOoqn7ncNwGFPP1YxKEr5JPh1fkLA/viewform",
    "10"
  ],
  [
    "https://docs.google.com/forms/d/e/1FAIpQLSfMQc7SLlFP2fTLtuN_tGGh6Y0tZfclLs8FdHcMVVFjSSuuWg/viewform",
    "11"
  ]
]);
    const launch = e => {
      const link = e.target.closest('a[href]');
      const module = link && modules.get(link.href);
      if (module) count('practice_launch_' + module);
    };
    document.addEventListener('click', launch, true);
    document.addEventListener('auxclick', e=>{if(e.button===1) launch(e)},true);
    return;
  }
  const pdfs = new Set([
    '/directory-assets/Dryer_Service_Call_Checklist.pdf',
    '/directory-assets/Dryer_Vent_Service_Checklist.pdf',
    '/directory-assets/Fire_Prevention_Clothes_Dryer_Checklist.pdf',
    '/directory-assets/Home_Inspectors_Dryer_Vent_Checklist.pdf',
    '/directory-assets/Dryer_Vent_Product_Code_Compliance_Checklist.pdf',
    '/directory-assets/Dryer_Vent_Rough-In_Inspection.pdf',
    '/property-management/Property_Checklist.pdf'
  ]);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(a && a.origin===location.origin && pdfs.has(a.pathname))
      count(a.hasAttribute('download')?'checklist_blank_download':'checklist_blank_preview');
  },true);
  const property = path==='/property-management';
  const root = document.querySelector(standalone?'main form':property?'#pm-form':'#rough-form');
  if(!root) return;
  let visited=false, started=false, complete=false;
  function visit(){
    if(!visited){visited=true;count('checklist_visit')}
  }
  if(standalone) visit();
  else if(property){
    if(root.open) visit();
    root.addEventListener('toggle',()=>{if(root.open)visit()});
  } else if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(x=>x.isIntersecting)){visit();observer.disconnect()}
    });
    observer.observe(root.querySelector('.stages'));
  }
  const checks=[...root.querySelectorAll('input[type=checkbox],input[type=radio]:not([name=pressure])')];
  const groups=[...new Set(checks.map(x=>x.type==='checkbox'?x:x.name))];
  function refresh(){
    if(!started){visit();started=true;count('checklist_start')}
    if(!complete && groups.length && groups.every(g=>typeof g==='string'?
      checks.some(x=>x.name===g && x.checked):g.checked)){
      complete=true;count('checklist_complete');
    }
  }
  root.addEventListener('input',e=>{if(e.target.matches('input'))refresh()});
  root.addEventListener('change',e=>{if(checks.includes(e.target))refresh()});
  function clear(){started=false;complete=false}
  root.addEventListener('reset',e=>queueMicrotask(()=>{if(!e.defaultPrevented)clear()}));
  if(property) root.querySelector('#clear-checks')?.addEventListener('click',()=>{
    if(!root.querySelector(':checked'))clear();
  });
  // Distinguish PDF generation from a native print request. Neither confirms a physical print.
  const save=root.querySelector('#save a');
  if(save){
    root.querySelector('#print').addEventListener('click',()=>{
      if(save.href.startsWith('blob:'))count('checklist_pdf_preview');
    });
    save.addEventListener('click',()=>count('checklist_pdf_save'));
  } else {
    window.addEventListener('beforeprint',()=>{
      if(standalone || (property ? document.body.classList.contains('pm-printing') : visited))
        count('checklist_print');
    });
  }
})();
