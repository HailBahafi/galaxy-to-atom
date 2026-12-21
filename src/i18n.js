// ---------- العربية والإنجليزية: النص العربي هو المفتاح، ولوحات المحلات تبقى عربية لأنها من المشهد ----------
const EN={
 'من المجرة إلى الذرة':'From Galaxy to Atom',
 'لقطة واحدة بلا قطع. نبدأ من مجرة كاملة، وننزل إلى نواة ذرة كربون واحدة في طرف إصبع شخص يلوّح لك في الرياض.':'One shot, no cuts. We start with a whole galaxy and end at the nucleus of a single carbon atom, in the fingertip of someone waving at you in Riyadh.',
 'ابدأ الرحلة':'Start the journey','أستكشف بنفسي':'Explore on my own','رحلة تلقائية':'Auto journey','إيقاف':'Stop','سرعة الزمن':'Time speed','عرض المشهد':'Scene width',
 'كتم الصوت':'Mute sound','تشغيل الصوت':'Turn sound on','ملء الشاشة':'Full screen','مراحل الرحلة':'Journey stages',
 'مشهد ثلاثي الأبعاد: رحلة من المجرة إلى الذرة. استخدم السهمين للتكبير والتصغير.':'3D scene: a journey from the galaxy to the atom. Use the up and down arrow keys to zoom.',
 'هذه التجربة تحتاج متصفحًا يدعم WebGL2. جرّب آخر إصدار من Chrome أو Edge أو Safari.':'This experience needs a browser with WebGL2. Try the latest Chrome, Edge or Safari.',
 'تعذر تشغيل التجربة على هذا الجهاز. ':'This experience could not run on this device. ','جرّب تحديث المتصفح أو جهازًا آخر.':'Try updating your browser, or use another device.',
 'اسحب بإصبعك للأعلى للدخول، أو قرّب بإصبعين':'Swipe up to go in, or pinch to zoom','حرّك عجلة الفأرة للدخول، واسحب لتدور حول المشهد':'Scroll to go in, drag to look around',
 // التحميل
 'نبني المجرة':'Building the galaxy','نجهّز الضوء':'Preparing the light','نوزّع النجوم':'Scattering the stars','نرسم الأرض':'Painting the Earth','نبني الرياض':'Building Riyadh','نزرع النخيل':'Planting the palm trees','ننحت الناس':'Sculpting the people','نفصّل الثوب':'Tailoring the thobe','نرسم خطوط البصمة':'Drawing the fingerprint','ننسج الشعيرات الدموية':'Weaving the capillaries','نلف خيوط DNA':'Coiling the DNA','نصل إلى النواة':'Reaching the nucleus','لمسات أخيرة':'Final touches',
 // المسطرة
 'المجرة':'Galaxy','النظام الشمسي':'Solar System','الأرض':'Earth','الرياض':'Riyadh','الشارع':'Street','اليد':'Hand','الدم':'Blood','الذرة':'Atom','النواة':'Nucleus',
 // المراحل
 'درب التبانة':'The Milky Way','قرص من النجوم عرضه نحو 100 ألف سنة ضوئية، وفيه أكثر من 100 مليار نجم. الشمس واحدة منها.':'A disc of stars about 100,000 light-years across, holding more than 100 billion stars. The Sun is one of them.',
 'بين النجوم':'Between the stars','أقرب نجم إلى الشمس يبعد 4.24 سنة ضوئية. ما بينهما فراغ شبه تام.':'The nearest star to the Sun is 4.24 light-years away. The space between them is almost completely empty.',
 'يحتاج ضوء الشمس إلى 8 دقائق و19 ثانية ليصل إلى الأرض، وإلى أكثر من 4 ساعات ليصل إلى نبتون.':'Sunlight takes 8 minutes and 19 seconds to reach Earth, and more than 4 hours to reach Neptune.',
 'كل من عرفتهم عاشوا هنا. وهي تدور بك الآن حول الشمس بسرعة 30 كيلومترًا في الثانية.':'Everyone you have ever known lived here. Right now it is carrying you around the Sun at 30 kilometers per second.',
 'الرياض ليلًا':'Riyadh at night','نحو 7 ملايين إنسان في مدينة على ارتفاع 600 متر فوق سطح البحر.':'About 7 million people, in a city 600 meters above sea level.',
 'السلام عليكم':'Assalamu alaikum','في جسم هذا الشخص نحو 30 تريليون خلية بشرية. سنزور واحدة منها.':'This person’s body has about 30 trillion human cells. We are going to visit one of them.',
 'طرف إصبع':'A fingertip','خطوط البصمة تكتمل قبل الولادة، وتختلف حتى بين التوأمين المتطابقين.':'Fingerprints are complete before birth, and they differ even between identical twins.',
 'خلايا الدم':'Blood cells','خلايا الدم الحمراء بلا نواة، فلا نجد DNA فيها. لذلك ندخل خلية بيضاء.':'Red blood cells have no nucleus, so we find no DNA in them. That is why we enter a white one.',
 'جزيء DNA':'The DNA molecule','عرضه 2 نانومتر فقط. ولو فُردت خيوط خلية واحدة لبلغ طولها نحو مترين.':'Only 2 nanometers wide. Stretched out, the strands in a single cell would reach about 2 meters.',
 'ذرة كربون':'A carbon atom','6 إلكترونات لا تدور كالكواكب، بل تنتشر كسحابة من الاحتمالات.':'Its 6 electrons do not orbit like planets. They spread out as a cloud of probability.',
 'داخل الذرة':'Inside the atom','النواة تشغل أقل من جزء من تريليون من حجم الذرة. كل هذا فراغ تقريبًا.':'The nucleus fills less than a trillionth of the atom’s volume. Nearly all of this is empty space.',
 'أنت من غبار النجوم':'You are made of stardust','6 بروتونات و6 نيوترونات، صُنعت في قلب نجم قبل أن تولد الشمس.':'6 protons and 6 neutrons, forged in the heart of a star before the Sun was born.',
 // تسميات داخل المشهد
 'برج المملكة':'Kingdom Centre','برج الفيصلية':'Al Faisaliah Tower','المركز المالي':'Financial District','خلية دم بيضاء':'White blood cell','DNA ملفوف حول بروتين الهستون':'DNA wrapped around histone proteins','ذرة الكربون':'Carbon atom',
 // الوحدات
 'سنة ضوئية':'light-years','مليار كيلومتر':'billion km','مليون كيلومتر':'million km','كيلومتر':'kilometers','متر':'meters','سنتيمتر':'centimeters','مليمتر':'millimeters','ميكرومتر':'micrometers','نانومتر':'nanometers','بيكومتر':'picometers','فيمتومتر':'femtometers'};
let LANG='ar',onLang=null;
const tr=s=>LANG==='en'?(EN[s]??s):s;
const say=(el,key)=>{el.dataset.t=key;el.textContent=tr(key)};
const aria=(el,key)=>{el.dataset.a=key;el.setAttribute('aria-label',tr(key));if(el.tagName==='BUTTON')el.title=tr(key)};
function setLang(l,save){LANG=l==='en'?'en':'ar';const R=document.documentElement;R.lang=LANG;R.dir=LANG==='en'?'ltr':'rtl';document.title=tr('من المجرة إلى الذرة');
 for(const e of document.querySelectorAll('[data-t]'))say(e,e.dataset.t||e.textContent.trim());for(const e of document.querySelectorAll('[data-a]'))aria(e,e.dataset.a||e.getAttribute('aria-label'));
 for(const b of document.querySelectorAll('.lang')){const en=LANG==='en';b.lang=en?'ar':'en';b.textContent=b.dataset.long!=null?(en?'العربية':'English'):en?'عربي':'EN';b.setAttribute('aria-label',en?'التبديل إلى العربية':'Switch to English')}
 if(save)try{localStorage.setItem('galaxy-lang',LANG)}catch{}onLang?.()}
document.addEventListener('click',e=>{if(e.target.closest?.('.lang'))setLang(LANG==='en'?'ar':'en',true)});
{let l=null;try{l=localStorage.getItem('galaxy-lang')}catch{}setLang(l||((navigator.languages?.[0]||navigator.language||'ar').toLowerCase().startsWith('ar')?'ar':'en'))}
