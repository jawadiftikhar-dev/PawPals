(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=document.querySelector(`[data-nav-toggle]`),t=document.getElementById(`site-menu`);if(!e||!t)return;let n=window.matchMedia(`(min-width: 921px)`),r=!1;function i(n,{restoreFocus:i=!1}={}){r=n,e.setAttribute(`aria-expanded`,String(n)),e.setAttribute(`aria-label`,n?`Close menu`:`Open menu`),t.classList.toggle(`is-open`,n),document.body.classList.toggle(`menu-open`,n),n?t.querySelector(`a`)?.focus():i&&e.focus()}e.addEventListener(`click`,()=>i(!r)),t.addEventListener(`click`,e=>{e.target.closest(`a`)&&i(!1)}),document.addEventListener(`keydown`,n=>{if(!r)return;if(n.key===`Escape`){i(!1,{restoreFocus:!0});return}if(n.key!==`Tab`)return;let a=[e,...t.querySelectorAll(`a[href], button`)],o=a[0],s=a[a.length-1];n.shiftKey&&document.activeElement===o?(n.preventDefault(),s.focus()):!n.shiftKey&&document.activeElement===s&&(n.preventDefault(),o.focus())}),n.addEventListener(`change`,e=>{e.matches&&r&&i(!1)})}var t=null;function n(){return t?.isConnected?t:(t=document.createElement(`div`),t.className=`toast-region`,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),document.body.append(t),t)}function r(e){let t=n(),r=document.createElement(`div`);r.className=`toast`,r.textContent=e,t.append(r),window.setTimeout(()=>r.remove(),2800)}var i=null;function a(){let e=document.getElementById(`install-btn`);e&&(window.addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),i=t,e.hidden=!1}),e.addEventListener(`click`,async()=>{if(!i)return;i.prompt();let t=await i.userChoice;i=null,e.hidden=!0,r(t.outcome===`accepted`?`PawPals installed. See you on the home screen.`:`No problem, the site works fine in your browser too.`)}),window.addEventListener(`appinstalled`,()=>{e.hidden=!0,i=null}))}var o=`fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"`,s={paw:`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <ellipse cx="6.7" cy="10.3" rx="2" ry="2.6" transform="rotate(-20 6.7 10.3)"/>
    <ellipse cx="10.2" cy="6.3" rx="2" ry="2.8"/>
    <ellipse cx="13.8" cy="6.3" rx="2" ry="2.8"/>
    <ellipse cx="17.3" cy="10.3" rx="2" ry="2.6" transform="rotate(20 17.3 10.3)"/>
    <path d="M12 13.2c-2.9 0-5.3 2.1-5.3 4.5 0 2 1.6 3.3 3.5 3.3 1 0 1.4-.5 1.8-.5s.8.5 1.8.5c1.9 0 3.5-1.3 3.5-3.3 0-2.4-2.4-4.5-5.3-4.5Z"/>
  </svg>`,clock:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`,phone:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M6.6 3.8 9 3.2l1.6 4.1-1.9 1.5a12.5 12.5 0 0 0 6.5 6.5l1.5-1.9 4.1 1.6-.6 2.4a2.4 2.4 0 0 1-2.6 1.8C10.4 18.2 5.8 13.6 4.8 6.4a2.4 2.4 0 0 1 1.8-2.6Z"/></svg>`,pin:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.3" r="2.4"/></svg>`,basket:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M4 9h16l-1.4 9.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 9Z"/><path d="M8.5 9 12 3.5 15.5 9"/></svg>`,search:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.8-3.8"/></svg>`,plus:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>`,minus:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg>`,check:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="m4.5 12.5 5 5 10-11"/></svg>`,shield:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4.5"/></svg>`,heart:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>`,sun:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>`,moon:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>`,close:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>`,arrow:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,arrowLeft:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>`,arrowRight:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,arrowUpRight:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>`,chevronDown:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`,truck:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,returns:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1 .8 7"/></svg>`,envelope:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>`,calendar:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3.5V7M16 3.5V7M3.5 10h17"/></svg>`,bed:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M3 18v2M21 18v2M6 9V6.5A1.5 1.5 0 0 1 7.5 5h9A1.5 1.5 0 0 1 18 6.5V9"/></svg>`,sparkle:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M12 3c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7Z"/></svg>`,scissors:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><circle cx="6.5" cy="7" r="2.6"/><circle cx="6.5" cy="17" r="2.6"/><path d="M8.7 8.6 20 19M8.7 15.4 20 5"/></svg>`,gift:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M3.5 9.5h17V13h-17zM5 13h14v7.5H5zM12 9.5V21M12 9.5S9.8 3 7.2 4.2 8.6 9.5 12 9.5ZM12 9.5s2.2-6.5 4.8-5.3S15.4 9.5 12 9.5Z"/></svg>`,bowl:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M3.5 10h17c0 5-3.8 8-8.5 8s-8.5-3-8.5-8ZM8 6.5c0-1 1-1.5 1.5-2.5M12 6c0-1 1-1.5 1.5-2.5M16 6.5c0-1 1-1.5 1.5-2.5"/></svg>`,bone:`<svg viewBox="0 0 24 24" ${o} aria-hidden="true" focusable="false"><path d="M7 8.5a2.4 2.4 0 1 1 2-3.6 2.4 2.4 0 1 1-1.4 4.2L15.4 17a2.4 2.4 0 1 1 1.4 4.2 2.4 2.4 0 1 1-2-3.6L7 8.5Z"/><path d="M7.6 9.1 15 16.4"/></svg>`},c=[{id:`all`,label:`Everything`},{id:`food`,label:`Food & treats`},{id:`toys`,label:`Toys`},{id:`home`,label:`Home & comfort`},{id:`grooming`,label:`Grooming`},{id:`walk`,label:`Walk & travel`},{id:`care`,label:`Health & care`}],l=[{slug:`fleece-bed`,name:`Cloud Nest Washable Fleece Donut Bed`,category:`home`,categoryLabel:`Home & comfort`,price:8400,image:`/products/bed.webp`,imageAlt:`Grey bouclé donut pet bed with a plush cream cushion`,badge:`New`,badgeTone:`sage`,featured:!0,blurb:`A deep, washable nest for the serious sleeper.`,description:`A deep fleece nest with a raised bouclé rim and a non-slip base. The rim gives nervous sleepers something to lean against, while the whole cover unzips and goes in the machine. Sized for cats and small-to-medium dogs who like to curl.`,why:`The washable cover and low rim make this the first bed we recommend for nervous sleepers.`,details:[`60 x 50 cm`,`Washable cover`,`Non-slip base`]},{slug:`ceramic-bowl`,name:`Heavy Stoneware Ceramic Water Bowl`,category:`home`,categoryLabel:`Home & comfort`,price:3200,image:`/products/bowl.webp`,imageAlt:`Cream stoneware pet bowl with an embossed paw print`,badge:`Staff pick`,badgeTone:`sand`,featured:!0,blurb:`A heavy stoneware bowl that stays put.`,description:`A weighted stoneware bowl with a glazed interior and a rough foot, so it does not skate across the kitchen floor. The small paw emboss is the only decoration it needs. Wide enough for flat-faced dogs and deep enough for a proper drink.`,why:`Heavy enough that an enthusiastic drinker cannot push it across the floor.`,details:[`600 ml`,`Stoneware`,`Dishwasher safe`]},{slug:`slow-feeder`,name:`Indus Terracotta Slow Feeder Bowl`,category:`home`,categoryLabel:`Home & comfort`,price:3400,image:`/products/slow-feeder.webp`,imageAlt:`Terracotta ceramic slow-feeder pet bowl with a spiral maze interior`,badge:`New`,badgeTone:`sand`,featured:!0,blurb:`A terracotta maze for the fast eater.`,description:`A hand-finished terracotta bowl with a spiral maze that turns dinner into a few calm minutes. Good for the dogs who inhale their food, and handsome enough to leave on the floor. Food-safe glaze inside, natural terracotta outside.`,why:`The spiral slows down a fast eater without making dinner frustrating.`,details:[`24 cm`,`Food-safe terracotta`,`Hand wash`]},{slug:`felt-cat-cave`,name:`Quiet Corner Wool Felt Cat Cave`,category:`home`,categoryLabel:`Home & comfort`,price:7600,image:`/products/cat-cave.webp`,imageAlt:`Soft grey felt cat cave with a cream cushion`,badge:`New`,badgeTone:`sage`,blurb:`A quiet corner that cats actually use.`,description:`A soft wool-felt cave with a plush cream cushion and a low opening that makes a nervous cat feel hidden without being trapped. The cushion lifts out for washing, and the felt holds its shape after months of use.`,why:`The low opening gives a cat somewhere to hide while still hearing the room.`,details:[`45 cm wide`,`Wool felt`,`Washable cushion`]},{slug:`rope-tug`,name:`Double-Knot Braided Cotton Rope Tug`,category:`toys`,categoryLabel:`Toys`,price:2400,image:`/products/rope.webp`,imageAlt:`Cream and sage braided cotton rope dog toy`,badge:`Best seller`,badgeTone:`blush`,featured:!0,blurb:`Braided cotton rope for the serious tugger.`,description:`Braided cotton rope with a double knot at each end. Good for tug, better for tossing, and honest about the fact that it will not survive a determined chewer forever. Machine washable and free of plastic squeakers.`,why:`A straightforward tug toy with no plastic squeaker to swallow.`,details:[`32 cm`,`Cotton`,`Machine washable`]},{slug:`feather-wand`,name:`Natural Feather Cat Chase Wand`,category:`toys`,categoryLabel:`Toys`,price:1400,image:`/products/wand.webp`,imageAlt:`Wooden cat wand with soft cream and sage feathers`,blurb:`Natural feathers on a flexible wand.`,description:`A flexible wand with natural feathers and a little brass bell. The clinic cat, Miso, reviews it five stars, twice a day. Put it away between sessions so the magic lasts, and keep it out of reach of string-eaters.`,why:`The strongest feather wand we could find that still feels light in the hand.`,details:[`50 cm wand`,`Natural feathers`,`Cats`]},{slug:`rubber-chew`,name:`Treat Pocket Natural Rubber Dog Chew`,category:`toys`,categoryLabel:`Toys`,price:2800,image:`/products/rubber-chew.webp`,imageAlt:`Sage-green natural rubber bone-shaped dog chew toy`,badge:`New`,badgeTone:`blush`,featured:!0,blurb:`A treat pocket for the busy-minded dog.`,description:`A soft natural-rubber chew with a hollow centre for a smear of paste or a few kibbles. Gentle on teeth, satisfying for the dogs who need a job, and easy to rinse. Not indestructible, but far kinder on the jaw than a hard nylon bone.`,why:`Soft enough for teeth, firm enough for the dogs who need a job.`,details:[`Medium`,`Natural rubber`,`Treat pocket`]},{slug:`jute-ball`,name:`Karakoram Hand-Wound Jute Ball`,category:`toys`,categoryLabel:`Toys`,price:1600,image:`/products/jute-ball.webp`,imageAlt:`Natural jute rope ball dog toy with an olive cotton tag`,badge:`Staff pick`,badgeTone:`blush`,blurb:`A sturdy natural jute ball for tug and toss.`,description:`A tightly wound jute ball with a hidden cotton core and an olive tag. Light enough for indoor fetch, tough enough for a respectable tug, and completely free of plastic squeakers. A good first toy for a rescue who is not sure how to play.`,why:`A natural fibre ball that survives indoor fetch and composts at the end of its life.`,details:[`12 cm`,`Natural jute`,`Dogs & cats`]},{slug:`woven-collar`,name:`Soft Cotton Weave Brass Buckle Collar`,category:`walk`,categoryLabel:`Walk & travel`,price:3600,image:`/products/collar.webp`,imageAlt:`Sage-green woven cotton dog collar with a brass buckle`,featured:!0,blurb:`Soft cotton weave with a brass buckle.`,description:`A soft cotton-weave collar with a brass buckle and a small paw rivet. Sized S to L, with a matching lead available. The weave softens with wear and does not rub a short coat the way nylon can.`,why:`The cotton weave softens with wear and the brass buckle stays put.`,details:[`S, M, L`,`Cotton & brass`,`Machine washable`]},{slug:`woven-lead`,name:`Matching Cotton Weave Brass Clip Lead`,category:`walk`,categoryLabel:`Walk & travel`,price:4400,image:`/products/lead.webp`,imageAlt:`Sage-green woven cotton dog lead with a brass clip`,blurb:`The matching lead, made for long walks.`,description:`A soft cotton-weave lead with a brass clip and a leather keeper. Long enough for a sniff-heavy walk, light enough to loop over a wrist when you stop for coffee. The matching collar is sold separately.`,why:`Long enough for a sniff-heavy walk, light enough to loop over a wrist.`,details:[`1.8 m`,`Cotton & brass`,`Machine washable`]},{slug:`canvas-carrier`,name:`Structured Canvas Pet Carrier with Mesh`,category:`walk`,categoryLabel:`Walk & travel`,price:13600,image:`/products/carrier.webp`,imageAlt:`Cream canvas pet carrier with leather handles and mesh panels`,badge:`New`,badgeTone:`sage`,featured:!0,blurb:`A soft landing for the journey.`,description:`A structured canvas carrier with breathable mesh on three sides, a washable base and handles that do not dig into your arm. For cats, small dogs and the vet visit itself. The top opening lets a nervous pet stay in the carrier while the vet looks in.`,why:`Mesh on three sides, a washable base and handles that do not cut into your arm.`,details:[`45 x 30 x 30 cm`,`Cotton canvas`,`Washable mat`]},{slug:`travel-bottle`,name:`Trail Stainless Steel Travel Water Bottle`,category:`walk`,categoryLabel:`Walk & travel`,price:5200,image:`/products/travel-bottle.webp`,imageAlt:`Stainless steel pet travel bottle with a flip-out bowl`,blurb:`Water on the go, without the plastic.`,description:`A stainless steel bottle with a flip-out silicone bowl and a leak-proof lid. One hand opens it, which matters when the other hand is holding the lead. The bowl folds back into the body and the whole thing fits a cup holder.`,why:`One hand opens it, which matters when the other hand is on the lead.`,details:[`500 ml`,`Stainless steel`,`Leak-proof`]},{slug:`meadow-kibble`,name:`Meadow Salmon and Sweet Potato Kibble`,category:`food`,categoryLabel:`Food & treats`,price:4800,image:`/products/food-bag.webp`,imageAlt:`Kraft paper bag of grain-free pet food with a cream label`,badge:`Vet approved`,badgeTone:`sand`,blurb:`Small-batch adult dog kibble with salmon and sweet potato.`,description:`A balanced everyday kibble for adult dogs, made in small batches with salmon meal, sweet potato and a touch of parsley. Easy on sensitive stomachs and sized for medium and large mouths. The 2 kg bag is enough for roughly three weeks for a 15 kg dog.`,why:`A small-batch salmon kibble for sensitive stomachs, sized for medium and large mouths.`,details:[`2 kg bag`,`Salmon & sweet potato`,`Adult dogs`]},{slug:`salmon-crunch`,name:`Single-Protein Salmon Crunch Training Treats`,category:`food`,categoryLabel:`Food & treats`,price:1800,image:`/products/treat-pouch.webp`,imageAlt:`Kraft paper pouch of pet treats with a clear window`,blurb:`Crunchy, single-protein training treats.`,description:`One ingredient, one job: crunchy little salmon bites that make recall practice worth the effort. Break them in half for small pets. The resealable pouch fits in a treat pocket, and the smell is strong enough to get a distracted dog back.`,why:`Single-protein bites that break in half for small pets.`,details:[`150 g pouch`,`Single protein`,`Dogs & cats`]},{slug:`calming-chews`,name:`Chamomile Calming Soft Chew Jar`,category:`care`,categoryLabel:`Health & care`,price:3e3,image:`/products/chews.webp`,imageAlt:`Glass jar of amber calming chews with a cream lid`,badge:`Vet approved`,badgeTone:`sand`,featured:!0,blurb:`Chamomile and L-theanine soft chews.`,description:`Soft chews with chamomile and L-theanine for stormy evenings, car rides and the vet visit itself. Ask us during your appointment if you are unsure about dosing. The amber jar keeps them fresh and looks good on the shelf.`,why:`Chamomile and L-theanine for stormy evenings and car rides.`,details:[`30 chews`,`Chamomile & L-theanine`,`Dogs over 12 weeks`]},{slug:`dental-kit`,name:`Bamboo Dental Care Kit for Pets`,category:`care`,categoryLabel:`Health & care`,price:3800,image:`/products/dental-kit.webp`,imageAlt:`Bamboo pet toothbrush and toothpaste on a cream tray`,badge:`Vet approved`,badgeTone:`sage`,featured:!0,blurb:`A simple start for a healthier mouth.`,description:`A bamboo toothbrush, a finger brush and a tube of pet-safe enzymatic toothpaste. Everything you need to start a two-minute routine, plus a card with the technique we use at the clinic. The toothpaste is poultry-flavoured, which does most of the persuading.`,why:`Everything for a two-minute routine, including the technique card we use.`,details:[`3-piece kit`,`Enzymatic toothpaste`,`Dogs & cats`]},{slug:`oatmeal-shampoo`,name:`Soothing Oatmeal and Aloe Pet Shampoo`,category:`grooming`,categoryLabel:`Grooming`,price:2800,image:`/products/shampoo.webp`,imageAlt:`Amber glass pet shampoo bottle with a sage pump`,blurb:`Soothing oatmeal wash for itchy coats.`,description:`A gentle oatmeal shampoo for sensitive skin, with no perfume and no tears. Rinse well, dry fully, and save the bath for when the dog is already tired. The 500 ml bottle is concentrated, so a little goes a long way.`,why:`No perfume, no tears, and gentle enough for a weekly bath.`,details:[`500 ml`,`Oatmeal & aloe`,`Dogs & cats`]},{slug:`bristle-brush`,name:`Walnut Handle Soft Bristle Brush`,category:`grooming`,categoryLabel:`Grooming`,price:2200,image:`/products/brush.webp`,imageAlt:`Wooden-handled pet grooming brush with cream bristles`,badge:`Staff pick`,badgeTone:`blush`,blurb:`Gentle daily brush for every coat length.`,description:`Soft boar-style bristles on a walnut handle. Gets the loose hair before it gets your sofa, and feels nice enough that most pets stand still. The bristles are firm enough for a double coat but soft enough for a thin-skinned cat.`,why:`Soft bristles that get the loose hair without scratching the skin.`,details:[`Walnut handle`,`Soft bristles`,`All coat types`]}],u=new Intl.NumberFormat(`en-US`);function d(e){return`Rs ${u.format(Math.round(e))}`}function f(e){return l.find(t=>t.slug===e)}var p={name:`PawPals`,legalName:`PawPals Pet Clinic`,tagline:`Pet clinic & shop`,description:`A free, open-source multipage pet clinic and shop website template built with Vite, vanilla JavaScript and PWA. Live demo, source download and custom development.`,url:`https://jawadiftikhar-dev.github.io/PawPals`,repo:`https://github.com/jawadiftikhar-dev/PawPals`,repoZip:`https://github.com/jawadiftikhar-dev/PawPals/archive/refs/heads/main.zip`,license:`MIT`,author:{name:`Jawad Iftikhar`,url:`https://www.jawadiftikhar.com`,contact:`https://www.jawadiftikhar.com#contact`,email:`hello@jawadiftikhar.com`,emailHref:`mailto:hello@jawadiftikhar.com`,whatsapp:`https://wa.me/923076987496`,projects:`https://www.jawadiftikhar.com/projects`},phone:`+92 51 844 2200`,phoneHref:`tel:+92518442200`,emergency:`+92 300 844 9111`,emergencyHref:`tel:+923008449111`,email:`hello@pawpals.pk`,emailHref:`mailto:hello@pawpals.pk`,address:{line1:`House 14, Street 32, F-7/1`,line2:`Islamabad 44000, Pakistan`},locations:[{id:`islamabad`,name:`PawPals Islamabad`,label:`Clinic & shop`,line1:`House 14, Street 32, F-7/1`,line2:`Islamabad 44000, Pakistan`,phone:`+92 51 844 2200`,phoneHref:`tel:+92518442200`,note:`Step-free entrance · Two parking spaces · Space for large dogs`,mapQuery:`F-7/1, Islamabad, Pakistan`,mapHref:`https://www.google.com/maps/search/?api=1&query=F-7%2F1%2C+Islamabad%2C+Pakistan`,mapEmbed:`https://www.google.com/maps?q=F-7%2F1%2C%20Islamabad%2C%20Pakistan&z=15&output=embed`},{id:`karachi`,name:`PawPals Karachi`,label:`Grooming studio`,line1:`24-C, Lane 5, Bukhari Commercial`,line2:`DHA Phase VI, Karachi, Pakistan`,phone:`+92 21 3584 6600`,phoneHref:`tel:+922135846600`,note:`Grooming by appointment · Evening slots available`,mapQuery:`Bukhari Commercial Area, DHA Phase 6, Karachi, Pakistan`,mapHref:`https://www.google.com/maps/search/?api=1&query=Bukhari+Commercial+Area%2C+DHA+Phase+6%2C+Karachi%2C+Pakistan`,mapEmbed:`https://www.google.com/maps?q=Bukhari%20Commercial%20Area%2C%20DHA%20Phase%206%2C%20Karachi%2C%20Pakistan&z=15&output=embed`}],hours:[{days:`Monday – Saturday`,time:`9:00 – 20:00`},{days:`Sunday`,time:`Closed`}],hoursSummary:`Mon–Sat 9:00–20:00 · Sun closed`,emergencyNote:`Emergency line answered 24/7`,walkIns:`Walk-ins welcome before noon`,currency:`PKR`,deliveryFee:250},m=`/PawPals/`;function h(e=``){return e?e.startsWith(`#`)||e.startsWith(`mailto:`)||e.startsWith(`tel:`)||/^(?:[a-z]+:)?\/\//i.test(e)||e.startsWith(`/PawPals/`)?e:`${m}${e.replace(/^\//,``)}`:m}var g=`pawpals-cart`,_=new Set;function ee(){if(typeof localStorage>`u`)return[];try{let e=JSON.parse(localStorage.getItem(g)??`[]`);return Array.isArray(e)?e.filter(e=>e&&typeof e.slug==`string`).map(e=>({slug:e.slug,qty:Math.max(1,Math.min(99,Number(e.qty)||1))})).filter(e=>f(e.slug)):[]}catch{return[]}}var v=ee();function y(){try{localStorage.setItem(g,JSON.stringify(v))}catch{}_.forEach(e=>e(v))}function te(e){return _.add(e),()=>_.delete(e)}function b(){return v.map(e=>({...e,product:f(e.slug)}))}function ne(){return v.reduce((e,t)=>e+t.qty,0)}function x(){return v.reduce((e,t)=>e+(f(t.slug)?.price??0)*t.qty,0)}function re(){return d(x())}function S(e,t=1){if(!f(e))return;let n=v.find(t=>t.slug===e);n?n.qty=Math.min(99,n.qty+t):v.push({slug:e,qty:Math.min(99,Math.max(1,t))}),y()}function C(e,t){let n=v.find(t=>t.slug===e);n&&(t<=0?v=v.filter(t=>t.slug!==e):n.qty=Math.min(99,t),y())}function w(e){v=v.filter(t=>t.slug!==e),y()}function ie(){v=[],y()}typeof window<`u`&&window.addEventListener(`storage`,e=>{e.key===g&&(v=ee(),_.forEach(e=>e(v)))});var T=null,E=null,ae=null;function oe(e){return`<li class="cart-line">
    <span class="cart-line__media" aria-hidden="true">
      <img src="${h(e.product.image)}" alt="" width="64" height="64" loading="lazy" />
    </span>
    <span>
      <span class="cart-line__name">${e.product.name}</span>
      <span class="cart-line__price">${d(e.product.price)} each</span>
    </span>
    <span class="cart-line__actions">
      <button class="qty-btn" type="button" data-cart-qty="${e.slug}" data-delta="-1" aria-label="One fewer ${e.product.name}">-</button>
      <span class="qty-value" aria-label="Quantity">${e.qty}</span>
      <button class="qty-btn" type="button" data-cart-qty="${e.slug}" data-delta="1" aria-label="One more ${e.product.name}">+</button>
      <button class="cart-line__remove" type="button" data-cart-remove="${e.slug}">Remove</button>
    </span>
  </li>`}function se(){if(!T)return;let e=b(),t=T.querySelector(`[data-cart-body]`),n=T.querySelector(`[data-cart-foot]`);if(document.querySelectorAll(`[data-cart-count]`).forEach(e=>{e.textContent=ne(),e.hidden=ne()===0}),!e.length){t.innerHTML=`<div class="cart-empty">
      ${s.paw}
      <p>Your basket is empty.</p>
      <p>Everything on the shelf is one paw away.</p>
    </div>`,n.innerHTML=`<a class="btn btn--ghost btn--block" href="${h(`/shop`)}" data-link>Browse the shop</a>`;return}t.innerHTML=`<ul>${e.map(oe).join(``)}</ul>`,n.innerHTML=`
    <div class="cart-total"><span>Total</span><span>${re()}</span></div>
    <a class="btn btn--primary btn--block" href="${h(`/checkout`)}" data-link>Checkout</a>
    <a class="btn btn--ghost btn--block" href="${h(`/cart`)}" data-link>View basket</a>
    <p class="field__hint">Pickup at the clinic is free. Local delivery is ${d(p.deliveryFee)}.</p>`}function ce(){T&&(window.dispatchEvent(new CustomEvent(`wishlist:close`)),ae=document.activeElement,T.classList.add(`is-open`),E.classList.add(`is-open`),T.removeAttribute(`inert`),T.setAttribute(`aria-hidden`,`false`),document.body.style.overflow=`hidden`,T.querySelector(`[data-cart-close]`).focus())}function D(){T&&(T.classList.remove(`is-open`),E.classList.remove(`is-open`),T.setAttribute(`inert`,``),T.setAttribute(`aria-hidden`,`true`),document.body.style.overflow=``,ae?.focus?.())}function le(e){if(e.key===`Escape`){D();return}if(e.key!==`Tab`)return;let t=[...T.querySelectorAll(`a[href], button:not([disabled]), input, select, textarea`)];if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}function ue(){T=document.createElement(`aside`),T.className=`cart-drawer`,T.id=`cart-drawer`,T.setAttribute(`role`,`dialog`),T.setAttribute(`aria-modal`,`true`),T.setAttribute(`aria-labelledby`,`cart-title`),T.setAttribute(`aria-hidden`,`true`),T.setAttribute(`inert`,``),T.innerHTML=`
    <div class="cart-drawer__head">
      <h2 id="cart-title">Your basket</h2>
      <button class="icon-btn" type="button" data-cart-close aria-label="Close basket">${s.close}</button>
    </div>
    <div class="cart-drawer__body" data-cart-body></div>
    <div class="cart-drawer__foot" data-cart-foot></div>`,E=document.createElement(`div`),E.className=`cart-backdrop`,document.body.append(E,T),document.addEventListener(`click`,e=>{if(e.target.closest(`[data-cart-open]`)){ce();return}if(e.target.closest(`[data-cart-close]`)||e.target===E){D();return}let t=e.target.closest(`[data-cart-qty]`);if(t){let e=b().find(e=>e.slug===t.dataset.cartQty);e&&C(e.slug,e.qty+Number(t.dataset.delta));return}let n=e.target.closest(`[data-cart-remove]`);n&&w(n.dataset.cartRemove)}),document.addEventListener(`click`,e=>{e.target.closest(`.cart-drawer:not(.wishlist-drawer) a[data-link]`)&&D()}),T.addEventListener(`keydown`,le),te(se),se()}var O=`pawpals-wishlist`,k=new Set;function de(){if(typeof localStorage>`u`)return[];try{let e=JSON.parse(localStorage.getItem(O)??`[]`);return Array.isArray(e)?e.filter(e=>typeof e==`string`):[]}catch{return[]}}var A=new Set(de());function fe(){try{localStorage.setItem(O,JSON.stringify([...A]))}catch{}k.forEach(e=>e(A))}function pe(e){return A.has(e)}function me(e){return e?(A.has(e)?A.delete(e):A.add(e),fe(),A.has(e)):!1}function j(){return[...A]}function he(){return A.size}function ge(){A=new Set,fe()}function M(e){return k.add(e),()=>k.delete(e)}typeof window<`u`&&window.addEventListener(`storage`,e=>{e.key===O&&(A=new Set(de()),k.forEach(e=>e(A)))});function _e(e){let t=e.dataset.wishlist;if(!t)return;let n=e.dataset.name||`this item`,r=pe(t);e.setAttribute(`aria-pressed`,String(r)),e.setAttribute(`aria-label`,r?`Remove ${n} from your list`:`Save ${n} to your list`)}function N(e=document){e.querySelectorAll(`[data-wishlist]`).forEach(_e)}function ve(e=document){N(e)}function ye(){document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-wishlist]`);if(!t)return;e.preventDefault(),e.stopPropagation();let n=t.dataset.name||`Item`;r(me(t.dataset.wishlist)?`${n} saved to your list`:`${n} removed from your list`),N()}),M(()=>N()),document.addEventListener(`route:rendered`,()=>N()),N()}var P=null,F=null,be=null;function xe(e){return`<li class="cart-line wishlist-line">
    <span class="cart-line__media" aria-hidden="true">
      <img src="${h(e.image)}" alt="" width="64" height="64" loading="lazy" />
    </span>
    <span>
      <span class="cart-line__name">${e.name}</span>
      <span class="cart-line__price">${d(e.price)}</span>
    </span>
    <span class="wishlist-line__actions">
      <button class="wishlist-line__add" type="button" data-wishlist-add="${e.slug}">Add</button>
      <button class="cart-line__remove" type="button" data-wishlist-remove="${e.slug}">Remove</button>
    </span>
  </li>`}function Se(){if(!P)return;let e=j().map(f).filter(Boolean),t=P.querySelector(`[data-wishlist-body]`),n=P.querySelector(`[data-wishlist-foot]`),r=e.length;if(document.querySelectorAll(`[data-wishlist-count]`).forEach(e=>{e.textContent=String(r),e.hidden=r===0}),document.querySelectorAll(`[data-wishlist-open]`).forEach(e=>{e.setAttribute(`aria-label`,r?`Open saved items (${r})`:`Open saved items`)}),!e.length){t.innerHTML=`<div class="cart-empty wishlist-empty">
      ${s.heart}
      <p>Nothing saved yet.</p>
      <p>Tap the heart on anything you like.</p>
    </div>`,n.innerHTML=`<a class="btn btn--ghost btn--block" href="${h(`/shop`)}" data-link>Browse the shop</a>`;return}t.innerHTML=`<ul>${e.map(xe).join(``)}</ul>`,n.innerHTML=`
    <a class="btn btn--primary btn--block" href="${h(`/wishlist`)}" data-link>View all saved</a>
    <a class="btn btn--ghost btn--block" href="${h(`/shop`)}" data-link>Continue shopping</a>
    <p class="field__hint">Saved on this device. No account needed.</p>`}function Ce(){P&&(D(),be=document.activeElement,P.classList.add(`is-open`),F.classList.add(`is-open`),P.removeAttribute(`inert`),P.setAttribute(`aria-hidden`,`false`),document.body.style.overflow=`hidden`,P.querySelector(`[data-wishlist-close]`).focus())}function I(){P&&(P.classList.remove(`is-open`),F.classList.remove(`is-open`),P.setAttribute(`inert`,``),P.setAttribute(`aria-hidden`,`true`),document.body.style.overflow=``,be?.focus?.())}function we(e){if(e.key===`Escape`){I();return}if(e.key!==`Tab`)return;let t=[...P.querySelectorAll(`a[href], button:not([disabled])`)];if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}function Te(){P=document.createElement(`aside`),P.className=`cart-drawer wishlist-drawer`,P.id=`wishlist-drawer`,P.setAttribute(`role`,`dialog`),P.setAttribute(`aria-modal`,`true`),P.setAttribute(`aria-labelledby`,`wishlist-title`),P.setAttribute(`aria-hidden`,`true`),P.setAttribute(`inert`,``),P.innerHTML=`
    <div class="cart-drawer__head">
      <h2 id="wishlist-title">Saved items</h2>
      <button class="icon-btn" type="button" data-wishlist-close aria-label="Close saved items">${s.close}</button>
    </div>
    <div class="cart-drawer__body" data-wishlist-body></div>
    <div class="cart-drawer__foot" data-wishlist-foot></div>`,F=document.createElement(`div`),F.className=`cart-backdrop wishlist-backdrop`,document.body.append(F,P),document.addEventListener(`click`,e=>{if(e.target.closest(`[data-wishlist-open]`)){Ce();return}if(e.target.closest(`[data-wishlist-close]`)||e.target===F){I();return}let t=e.target.closest(`[data-wishlist-add]`);if(t){let e=f(t.dataset.wishlistAdd);e&&(S(e.slug,1),r(`${e.name} added to your basket`));return}let n=e.target.closest(`[data-wishlist-remove]`);n&&(me(n.dataset.wishlistRemove),r(`Removed from your saved items`))}),document.addEventListener(`click`,e=>{e.target.closest(`.wishlist-drawer a[data-link]`)&&I()}),window.addEventListener(`wishlist:close`,I),P.addEventListener(`keydown`,we),M(Se),Se()}function Ee(){document.addEventListener(`click`,e=>{let t=e.target.closest(`.product-card [data-add-to-cart]`);if(!t)return;e.preventDefault();let n=f(t.dataset.addToCart);n&&(S(n.slug,1),r(`${n.name} added to your basket`),t.classList.add(`is-added`),t.innerHTML=s.check,window.setTimeout(()=>{t.classList.remove(`is-added`),t.innerHTML=s.basket},1100))})}function De(){let e=document.querySelector(`[data-back-to-top]`);if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=()=>{e.hidden=window.scrollY<600};e.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:t.matches?`auto`:`smooth`})}),window.addEventListener(`scroll`,n,{passive:!0}),n()}function L(e,t,n){let r=document.head.querySelector(e);r&&r.setAttribute(t,n)}function Oe({title:e,description:t,path:n=`/`,noindex:r=!1}){let i=e?`${e} · ${p.name}`:`${p.name} Pet Clinic`,a=`${p.url}${n===`/`?`/`:n}`;document.title=i,L(`meta[name="description"]`,`content`,t),L(`meta[name="robots"]`,`content`,r?`noindex,follow`:`index,follow`),L(`link[rel="canonical"]`,`href`,a),L(`meta[property="og:title"]`,`content`,i),L(`meta[property="og:description"]`,`content`,t),L(`meta[property="og:url"]`,`content`,a),L(`meta[name="twitter:title"]`,`content`,i),L(`meta[name="twitter:description"]`,`content`,t)}function ke(e,t=document){return[...t.querySelectorAll(e)]}function Ae(e=document){let t=ke(`.js-reveal`,e);if(!t.length)return;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window)){t.forEach(e=>e.classList.add(`is-visible`));return}let n=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-visible`),n.unobserve(e.target))})},{rootMargin:`0px 0px -8% 0px`,threshold:.05});t.forEach(e=>n.observe(e))}function R({title:e,lede:t=``,crumbs:n=[],aside:r=``,variant:i=``}){let a=n.length?`<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${h(`/`)}" data-link>Home</a>
        ${n.map(e=>`<span aria-hidden="true">/</span>${e.href?`<a href="${h(e.href)}" data-link>${e.label}</a>`:`<span aria-current="page">${e.label}</span>`}`).join(``)}
      </nav>`:``;return`<div class="container">
    <header class="page-intro${i?` page-intro--${i}`:``}">
      ${a}
      <div class="page-intro__row">
        <h1>${e}</h1>
        <div class="page-intro__aside">
          ${t?`<p>${t}</p>`:``}
          ${r}
        </div>
      </div>
      <span class="page-intro__paw" aria-hidden="true">${s.paw}</span>
    </header>
  </div>`}function z({title:e,subtitle:t=``,href:n=``,label:r=`View all`,actions:i=``,id:a=``}){return`<div class="section-head">
    <div class="section-head__copy">
      <h2${a?` id="${a}"`:``}>${e}</h2>
      ${t?`<p class="section-head__sub">${t}</p>`:``}
    </div>
    <div class="section-head__actions">
      ${n?`<a class="section-head__link" href="${h(n)}" data-link>${r}${s.arrow}</a>`:``}
      ${i}
    </div>
  </div>`}function B(e){let t=e.badge?`<span class="tag tag--${e.badgeTone??`sage`} product-card__badge">${e.badge}</span>`:``;return`<article class="product-card">
    <a class="product-card__media" href="${h(`/shop/${e.slug}`)}" data-link aria-label="View ${e.name}">
      <img src="${h(e.image)}" alt="${e.imageAlt}" width="900" height="900" loading="lazy" decoding="async" />
    </a>
    ${t}
    <button class="product-card__wish" type="button" data-wishlist="${e.slug}" data-name="${e.name}" aria-pressed="false" aria-label="Save ${e.name} to your list">${s.heart}</button>
    <div class="product-card__body">
      <a class="product-card__name" href="${h(`/shop/${e.slug}`)}" data-link>${e.name}</a>
      <p class="product-card__blurb">${e.blurb}</p>
      <div class="product-card__foot">
        <span class="product-card__price">${d(e.price)}</span>
        <button class="product-card__add" type="button" data-add-to-cart="${e.slug}" aria-label="Add ${e.name} to basket">${s.plus}<span>Add</span></button>
      </div>
    </div>
  </article>`}function je(e){return`<article class="team-card">
    <span class="team-card__avatar" aria-hidden="true">${e.initials}</span>
    <h3>${e.name}</h3>
    <p class="team-card__role">${e.role}</p>
    <p>${e.bio}</p>
  </article>`}function V(e){return`<a class="journal-card" href="${h(`/journal/${e.slug}`)}" data-link>
    <div class="journal-card__media">
      <img src="${h(e.cover)}" alt="${e.coverAlt}" width="1200" height="800" loading="lazy" decoding="async" />
    </div>
    <div class="journal-card__body">
      <span class="journal-card__meta">${e.category} · ${e.readTime}</span>
      <h3>${e.title}</h3>
      <p>${e.excerpt}</p>
      <span class="journal-card__link">Read the note ${s.arrowRight}</span>
    </div>
  </a>`}function H(e,t=0){return`<a class="collection-card" href="${h(e.href)}" data-link>
    <div class="collection-card__media">
      <img src="${h(e.image)}" alt="${e.alt}" width="900" height="900" loading="lazy" decoding="async" />
      <span class="collection-card__index" aria-hidden="true">0${t+1}</span>
    </div>
    <div class="collection-card__body">
      <span class="collection-card__kicker">Collection ${String(t+1).padStart(2,`0`)}</span>
      <h3>${e.title}</h3>
      <p>${e.desc}</p>
      <span class="collection-card__link">Explore the edit ${s.arrowRight}</span>
    </div>
  </a>`}function Me(){return`<div class="plan-visual" aria-hidden="true">
    <div class="plan-card">
      <div class="plan-card__top">
        <span class="plan-card__brand">PawPals</span>
        <span class="plan-card__label">Care Plan</span>
      </div>
      <div class="plan-card__middle">
        <span class="plan-card__chip"></span>
        <span class="plan-card__script">Care, comfort<br />&amp; joy.</span>
      </div>
      <span class="plan-card__watermark">${s.paw}</span>
      <div class="plan-card__meta"><span>No. 026</span><span>2026</span></div>
      <div class="plan-card__foot"><span>FOR EVERY PAW</span><span>ISLAMABAD, PK</span></div>
    </div>
    <span class="plan-chip plan-chip--a">2 wellness exams</span>
    <span class="plan-chip plan-chip--b">10% off the shelf</span>
  </div>`}function Ne(e,{compact:t=!1}={}){return`<a class="pass-card pass-card--${e.tone}${t?` pass-card--compact`:``}" href="${h(`/passes/${e.slug}`)}" data-link>
    <span class="pass-card__code">${e.code}</span>
    <div class="pass-card__art">
      <img src="${h(e.image)}" alt="${e.alt}" width="1000" height="1000" loading="lazy" decoding="async" />
    </div>
    <div class="pass-card__body">
      <span class="pass-card__type">${e.type}</span>
      <h3>${e.title}</h3>
      ${t?``:`<p>${e.note}</p>`}
      ${t?``:`<span class="pass-card__link">${e.linkLabel} ${s.arrowRight}</span>`}
    </div>
  </a>`}function U(e,{compact:t=!0}={}){return`<div class="pass-wall${t?` pass-wall--compact`:``}">
    ${e.map(e=>`<div class="pass-wall__item">${Ne(e,{compact:t})}</div>`).join(``)}
  </div>`}function Pe(){return`<div class="visit-route">
    <div class="visit-route__head">
      <span>First-visit itinerary</span>
      <span>About 45 minutes</span>
    </div>
    <ol class="visit-steps">
      ${[{phase:`Before`,title:`Before you arrive`,text:`Bring records, a favourite blanket and a note of anything that has changed. Tell us if your pet is nervous.`},{phase:`Arrive`,title:`In the room`,text:`We start with the story and let your pet settle. Treats, towels and time do most of the work.`},{phase:`Check`,title:`The examination`,text:`A nose-to-tail check, with any tests explained before they happen. No rushed decisions.`},{phase:`Leave`,title:`The plan`,text:`You leave with a clear plan, a written estimate if needed, and the next step that actually matters.`}].map((e,t)=>`<li>
            <span class="visit-steps__num" aria-hidden="true">0${t+1}</span>
            <span class="visit-steps__phase">${e.phase}</span>
            <h3>${e.title}</h3>
            <p>${e.text}</p>
          </li>`).join(``)}
    </ol>
    <div class="visit-route__foot">
      <span>Start: the front desk</span>
      <span>End: a plan you can keep</span>
    </div>
  </div>`}function Fe(){return`<dl class="hours-list">
    ${p.hours.map(e=>`<div><dt>${e.days}</dt><dd>${e.time}</dd></div>`).join(``)}
  </dl>`}function W({title:e=`Ready when your pet is.`,text:t=`Book online in under a minute, or call and we will find you a slot.`,primaryHref:n=`/contact#book`,primaryLabel:r=`Book a visit`,secondaryHref:i=p.phoneHref,secondaryLabel:a=`Call ${p.phone}`}={}){return`<section class="section">
    <div class="container">
      <div class="cta-band">
        <div>
          <h2>${e}</h2>
          <p>${t}</p>
        </div>
        <div class="cta-band__actions">
          <a href="${h(n)}" class="btn btn--primary btn--large" data-link>${r}</a>
          <a href="${h(i)}" class="btn btn--ghost">${a}</a>
        </div>
      </div>
    </div>
  </section>`}var G=[{slug:`dogs-cats`,title:`Dogs & cats`,desc:`Everyday essentials for every companion.`,href:`/collections/dogs-cats`,image:`/collections/dogs-cats.webp`,alt:`A golden retriever and a tabby cat resting together on a cream rug in warm afternoon light`,icon:`paw`,intro:`The everyday shelf: beds, bowls, walk gear and the small things that make a day easier for a dog or a cat.`,story:`This is the collection we reach for most. Nothing here is a novelty; every piece has a job and has survived a real pet in a real home. Start with the bed, the bowl and the lead, then add the rest slowly.`,note:`6 essentials · Dogs and cats · Chosen by the clinic team`,productSlugs:[`fleece-bed`,`ceramic-bowl`,`rope-tug`,`woven-collar`,`meadow-kibble`,`canvas-carrier`]},{slug:`toys-play`,title:`Toys & play`,desc:`Tug, chase and a little gentle chaos.`,href:`/collections/toys-play`,image:`/collections/toys-play.webp`,alt:`A beagle pouncing on a braided rope toy with feathers in the air`,icon:`sparkle`,intro:`Play is not a luxury. It is how a pet settles, learns and burns off the energy that otherwise lands on your sofa.`,story:`A small rotation beats a basket of forgotten toys. We keep four things on the shelf: something to tug, something to chase, something to chew and something to solve. Put one away for a week and it feels new again.`,note:`4 toys · Dogs and cats · Rotate, do not hoard`,productSlugs:[`rope-tug`,`feather-wand`,`rubber-chew`,`jute-ball`]},{slug:`home-comfort`,title:`Home & comfort`,desc:`Soft places to land at the end of the day.`,href:`/collections/home-comfort`,image:`/collections/home-comfort.webp`,alt:`A grey tabby curled in a fleece cave on a cream sofa`,icon:`bed`,intro:`Beds, bowls and quiet corners. The unglamorous things that decide whether a pet settles or paces.`,story:`A nervous pet needs somewhere to hide; a heavy sleeper needs somewhere to sprawl. We look for washable covers, non-slip bases and materials that do not hold a smell. Comfort is practical.`,note:`4 home pieces · Washable where it matters`,productSlugs:[`fleece-bed`,`ceramic-bowl`,`slow-feeder`,`felt-cat-cave`]},{slug:`grooming-care`,title:`Grooming & care`,desc:`Gentle washes, brushes and daily care.`,href:`/collections/grooming-care`,image:`/collections/grooming-care.webp`,alt:`A cream terrier being brushed on a wooden grooming table`,icon:`scissors`,intro:`The products we use on the grooming table, plus the small routines that keep a coat and a mouth healthier between visits.`,story:`A proper groom is a health check in disguise. These are the soaps, brushes and dental pieces the team reaches for, chosen for sensitive skin and pets who do not enjoy being handled. The grooming studio in Karachi uses the same shelf.`,note:`3 care pieces · Grooming studio in Karachi`,productSlugs:[`oatmeal-shampoo`,`bristle-brush`,`dental-kit`],serviceHref:`/grooming`,serviceLabel:`Grooming & care services`}];function Ie(e){return G.find(t=>t.slug===e)}var K=[{slug:`puppy-first-visit`,code:`P-01`,title:`Puppy first visit`,type:`Clinic pass`,service:`Puppy first visit`,image:`/artwork/puppy-starter.svg`,alt:`PawPals puppy first visit pass in cream and black with a 45 minute clinic note`,note:`A gentle 45-minute starter appointment: the first exam, the vaccine plan and a room full of treats.`,description:`The first visit sets the tone for every visit after it. We go slowly, let the puppy explore the room and build the first health plan around what we find rather than a checklist.`,includes:[`Full nose-to-tail first examination`,`Vaccine and worming plan`,`Feeding, settling and sleep notes`,`A calm, treat-first room`],price:5e3,duration:`45 min`,href:`/passes/puppy-first-visit`,cta:{href:`/contact#book`,label:`Book the first visit`},tone:`sage`},{slug:`dental-care-plan`,code:`P-02`,title:`Dental care plan`,type:`Clinic pass`,service:`Dental care`,image:`/artwork/dental-plan.svg`,alt:`PawPals dental care plan pass in cream and black`,note:`A check, a clean and a home routine you can keep. Includes a toothbrush technique card.`,description:`Most dental pain shows up late. This pass covers the check, the clean and the small daily habit that makes the next check easier. We explain every option before treatment.`,includes:[`Dental chart and gum assessment`,`Scale and polish plan`,`Brushing technique and home card`,`Follow-up reminder`],price:8e3,duration:`45 min`,href:`/passes/dental-care-plan`,cta:{href:`/contact#book`,label:`Book a dental visit`},tone:`sand`},{slug:`senior-wellness`,code:`P-03`,title:`Senior wellness`,type:`Clinic pass`,service:`Senior wellness`,image:`/artwork/senior-panel.svg`,alt:`PawPals senior wellness pass in cream and black`,note:`More time and more checks for the older companion, with a quality-of-life review.`,description:`The senior years ask different questions: comfort, mobility, appetite and the small changes that are easy to miss. This is a longer appointment with room to talk.`,includes:[`Full senior examination`,`Bloodwork review`,`Mobility and comfort plan`,`Quality-of-life notes for home`],price:7500,duration:`45 min`,href:`/passes/senior-wellness`,cta:{href:`/contact#book`,label:`Book a senior check`},tone:`blush`},{slug:`walk-and-train`,code:`P-04`,title:`Walk & train`,type:`Outdoors pass`,service:`Walk & train`,image:`/artwork/walk-train.svg`,alt:`PawPals walk and train pass in cream and black`,note:`Lead skills for the everyday walk: loose lead, recall and the confidence to ignore the neighbourhood cat.`,description:`A walk should not feel like a tug-of-war. This outdoor session works on loose-lead basics, recall and confidence around the ordinary distractions of an Islamabad street.`,includes:[`Loose-lead practice`,`Recall games`,`Neighbourhood confidence`,`A short plan for the week`],price:5500,duration:`45 min`,href:`/passes/walk-and-train`,cta:{href:`/contact#book`,label:`Book a walk session`},tone:`sage`},{slug:`annual-wellness`,code:`P-05`,title:`Annual wellness`,type:`Clinic pass`,service:`Annual wellness`,image:`/artwork/annual-wellness.svg`,alt:`PawPals annual wellness pass in cream and black`,note:`The yearly nose-to-tail check, vaccine review and a written plan for the year ahead.`,description:`One calm appointment for the whole year: the full examination, the vaccine review and the questions that do not fit anywhere else. You leave with a written plan.`,includes:[`Nose-to-tail examination`,`Vaccine and parasite review`,`Weight and nutrition check`,`A written plan for the year`],price:6500,duration:`30 min`,href:`/passes/annual-wellness`,cta:{href:`/contact#book`,label:`Book the annual check`},tone:`sand`},{slug:`gift-card`,code:`G-01`,title:`The gift card`,type:`Gift pass`,service:`Gift a visit`,image:`/artwork/gift-card.svg`,alt:`PawPals cream and black gift card artwork reading care, comfort and joy`,note:`Care, comfort and joy, ready to give. Valid for clinic visits, grooming and the shelf.`,description:`A flexible gift for a new pet, a helpful neighbour or someone whose pet deserves a small upgrade. Choose any amount from Rs 5,000 and we will prepare a printed or digital card.`,includes:[`Any amount from Rs 5,000`,`Clinic, grooming or shop`,`Printed or digital delivery`,`Valid for 12 months`],price:`Rs 5,000+`,duration:`12 months`,href:`/passes/gift-card`,cta:{href:`/gift-cards`,label:`Choose a gift card`},tone:`sand`},{slug:`gift-card-10000`,code:`G-02`,title:`Rs 10,000 gift card`,type:`Gift pass`,service:`Gift a year`,image:`/artwork/gift-card-50.svg`,alt:`PawPals Rs 10,000 gift card artwork in cream and black`,note:`A useful upgrade for a new pet, a house move or a neighbour who always has a spare treat.`,description:`Enough for a proper dental clean, a grooming session and a small shelf haul. A practical gift that lets the pet choose what they actually need.`,includes:[`Rs 10,000 balance`,`Clinic, grooming or shop`,`Printed or digital delivery`,`Valid for 12 months`],price:`Rs 10,000`,duration:`12 months`,href:`/passes/gift-card-10000`,cta:{href:`/gift-cards`,label:`Choose this gift card`},tone:`sage`},{slug:`gift-card-20000`,code:`G-03`,title:`Rs 20,000 gift card`,type:`Gift pass`,service:`Gift the big stuff`,image:`/artwork/gift-card-100.svg`,alt:`PawPals Rs 20,000 gift card artwork in cream and black`,note:`A very good year of care. Valid for 12 months across the clinic, grooming and shop.`,description:`For the big year: a dental plan, a senior check, grooming and the everyday shelf. The kind of gift that takes a real weight off someone.`,includes:[`Rs 20,000 balance`,`Clinic, grooming or shop`,`Printed or digital delivery`,`Valid for 12 months`],price:`Rs 20,000`,duration:`12 months`,href:`/passes/gift-card-20000`,cta:{href:`/gift-cards`,label:`Choose this gift card`},tone:`blush`}];function Le(e){return K.find(t=>t.slug===e)}var q=[{slug:`first-visit`,title:`What actually happens at a first visit`,category:`Clinic notes`,date:`12 November 2026`,dateISO:`2026-11-12`,readTime:`4 min read`,author:`Dr. Ayesha Siddiqui`,cover:`/journal/first-visit.webp`,coverAlt:`A veterinarian gently examining a golden puppy in a bright clinic room`,excerpt:`A first appointment is mostly conversation and a careful nose-to-tail check. Here is the shape of it, so the unknown feels a little smaller.`,quote:`The goal is not to get through a checklist. It is to understand the animal in front of us.`,sections:[{heading:`Before we touch anything`,paragraphs:[`We start with the story: what your pet eats, how they sleep, what changed, what they are like at home. Previous records and medication go on the table too. This is the part where the useful clues usually appear.`,`If your pet is nervous, tell us. We can book a longer, quieter slot, use treat-first handling and keep the carrier covered until the room is ready.`]},{heading:`The nose-to-tail check`,paragraphs:[`Weight, teeth, gums, ears, eyes, coat, heart and lungs, abdomen and joints. We go slowly and explain what we are doing before we do it. Treats, towels and a little time do most of the work.`,`Most first visits do not need every test. If something needs bloodwork or imaging, we explain why, what it costs and what we expect to learn before we book it.`]},{heading:`The plan you take home`,paragraphs:[`You leave with a clear plan: vaccines and parasite prevention if they are due, a food and weight note, and the next appointment that actually matters. If the best answer is to wait and watch, we will say that too.`,`Bring any previous records, a list of what your pet eats, a carrier or lead, and the treat they would sell you out for.`]}],disclaimer:`This is general information, not veterinary advice. Every pet is different; book a visit if you are worried.`},{slug:`dental-care`,title:`Dental care starts before the bad breath`,category:`Prevention`,date:`28 October 2026`,dateISO:`2026-10-28`,readTime:`5 min read`,author:`Dr. Bilal Khan`,cover:`/journal/dental-care.webp`,coverAlt:`A happy dog beside a bamboo toothbrush and pet toothpaste on a cream towel`,excerpt:`Bad breath is a symptom, not a personality. Small dental problems are easier to manage when they are still small — and pets are very good at hiding them.`,quote:`By the time a pet stops eating, the problem is rarely new. The earlier check is the kinder one.`,sections:[{heading:`What to look for at home`,paragraphs:[`Tartar along the gum line, red or swollen gums, chewing on one side, dropping food, pawing at the mouth, or a sudden preference for soft food. Bad breath that persists is worth a look.`,`You do not need to open your pet’s mouth wide to check. Lift the lip gently on each side and look at the colour of the gums and the teeth at the back.`]},{heading:`Why small problems matter`,paragraphs:[`Gum inflammation is painful, even when a pet keeps eating. It can also affect the heart, kidneys and other organs over time. Dental disease is one of the most common things we find in a routine exam.`,`A dental check is not a commitment to extractions. It is a chance to chart what is there, decide what can wait and plan the right next step.`]},{heading:`The clinic check`,paragraphs:[`We chart every tooth, assess the gums and take X-rays when they will change the plan. Cleaning happens under sedation with monitoring throughout; if treatment is needed, we quote it before you decide.`,`At home, brushing is still the gold standard. Dental chews and water additives can help, but they work best alongside a check, not instead of one.`]}],disclaimer:`This is general information, not veterinary advice. Dental pain can be subtle; book a check if something looks different.`},{slug:`calm-visits`,title:`A calmer vet visit, in five small steps`,category:`Low-stress care`,date:`9 October 2026`,dateISO:`2026-10-09`,readTime:`4 min read`,author:`Sana Raza`,cover:`/journal/calm-visits.webp`,coverAlt:`A grey tabby cat resting inside a cream canvas carrier with a knitted blanket in a sunlit clinic waiting room`,excerpt:`A vet visit is a big day for a small animal. These five habits make the appointment easier before anyone reaches the clinic door.`,quote:`Calm is not something a pet owes us. It is something we can make room for.`,sections:[{heading:`1. Bring the carrier out early`,paragraphs:[`Leave the carrier in the room for a few days with a familiar blanket inside. A carrier that only appears before the vet becomes a warning sign.`]},{heading:`2. Cover the carrier, or bring the towel`,paragraphs:[`A light towel over the carrier lowers the visual noise in the waiting room. For dogs, a favourite mat or blanket does the same job on the floor.`]},{heading:`3. Practise the small stuff`,paragraphs:[`Touch paws, ears and the mouth gently at home, pair it with a treat and keep it short. A pet who has practised being handled is easier to examine — and often less worried.`]},{heading:`4. Tell us what helps`,paragraphs:[`“He hates the scale.” “She is better if the door is closed.” “He will trade anything for a piece of chicken.” These notes change how we plan the room.`]},{heading:`5. Plan the recovery`,paragraphs:[`A quiet space, water and a small meal after the visit. If your pet is very anxious, ask about calming support before the appointment rather than after.`]}],disclaimer:`This is general information, not veterinary advice. For severe anxiety, ask the clinic for a plan tailored to your pet.`},{slug:`nutrition`,title:`What a good bowl actually looks like`,category:`Nutrition`,date:`21 September 2026`,dateISO:`2026-09-21`,readTime:`4 min read`,author:`Dr. Ayesha Siddiqui`,cover:`/journal/nutrition.webp`,coverAlt:`A cream bowl of kibble on a wooden floor with a golden retriever waiting behind`,excerpt:`Feeding is not a contest of expensive bags. It is a daily decision about portions, body condition and what actually suits your pet.`,quote:`The best food is the one your pet does well on, in an amount that keeps them at a healthy weight.`,sections:[{heading:`Start with the body, not the bag`,paragraphs:[`You should be able to feel the ribs under a light cover of fat, see a waist from above and find a tuck from the side. If you cannot, the portion is the first thing we adjust — not necessarily the brand.`,`Weigh the food for a week instead of guessing with a mug. It is the simplest change most households can make.`]},{heading:`Change slowly`,paragraphs:[`A new food introduced over three or four days is kinder on the gut than a sudden switch. If your pet has a sensitive stomach, give it a week and keep a note of what changed.`,`Treats count. Keep them small, break them up, and remember that “just a few” can be a meal for a small dog or cat.`]},{heading:`When to ask`,paragraphs:[`Puppies, seniors, pregnant pets and anyone with a medical condition need a plan rather than a general recommendation. Bring the bag or a photo of the label to your visit and we will look at it together.`]}],disclaimer:`This is general information, not veterinary advice. Ask the clinic before changing a prescription diet.`},{slug:`senior-care`,title:`The senior check-up: what changes after eight`,category:`Senior care`,date:`2 September 2026`,dateISO:`2026-09-02`,readTime:`5 min read`,author:`Dr. Bilal Khan`,cover:`/journal/senior-care.webp`,coverAlt:`A senior dog with a grey muzzle walking in warm afternoon light`,excerpt:`Ageing is not an illness, but it does change what we look for. The senior visit is slower, broader and more interested in the small changes.`,quote:`The earlier we notice the small things, the longer we can keep the big things comfortable.`,sections:[{heading:`What we look at differently`,paragraphs:[`Mobility, muscle tone, dental health, eyes, hearing, heart and kidneys. Bloodwork gives us a baseline, and repeating it later tells us more than a single snapshot ever can.`,`We also ask about sleep, appetite, toileting and how far your pet is happy to walk. Those everyday details are often the first sign of something.`]},{heading:`Pain is quieter than you think`,paragraphs:[`A dog who still jumps on the sofa is not necessarily pain-free. Reluctance on stairs, a shorter walk, a stiff first few steps or a change in sleeping position can all be clues.`,`We would rather find a manageable problem early than manage a crisis later.`]},{heading:`A plan that fits the pet`,paragraphs:[`The right plan for a twelve-year-old cat is not the same as the right plan for a twelve-year-old retriever. We talk about quality of life, realistic exercise, food, dental care and what you want the year to look like.`]}],disclaimer:`This is general information, not veterinary advice. Senior pets benefit from a check every six to twelve months.`},{slug:`grooming`,title:`Grooming is a health check in disguise`,category:`Grooming`,date:`18 August 2026`,dateISO:`2026-08-18`,readTime:`4 min read`,author:`Sana Raza`,cover:`/journal/grooming.webp`,coverAlt:`A small fluffy dog being gently brushed on a cream towel`,excerpt:`A brush-out is not just vanity. It is how you find lumps, sore ears, matting and skin changes before they become a bigger appointment.`,quote:`The best grooming routine is short, regular and calm enough to repeat tomorrow.`,sections:[{heading:`The five-minute check`,paragraphs:[`Run your hands over the whole body: ears, armpits, belly, tail base and between the toes. You are feeling for new lumps, scabs, heat, tenderness or a change in coat condition.`,`A quick look at the ears and a gentle lift of the lip takes another thirty seconds. If something is new or sore, book a check rather than waiting for the next groom.`]},{heading:`Coat type changes the routine`,paragraphs:[`Short coats need a rubber brush and a quick weekly going-over. Double coats need regular undercoat removal, especially in shedding season. Curly coats need a proper comb-out to the skin, not just a surface brush.`,`Never cut out a mat with scissors. The skin is closer than it looks; book a groom or ask us for help.`]},{heading:`Make it easier`,paragraphs:[`Short sessions, a non-slip towel, treats and a stop before either of you gets frustrated. If your pet hates the brush, start with a hand and a treat, then a soft cloth, then the brush.`]}],disclaimer:`This is general information, not veterinary advice. Persistent itching or skin changes should be examined.`},{slug:`play-enrichment`,title:`Five minutes of play that changes the day`,category:`Everyday care`,date:`4 August 2026`,dateISO:`2026-08-04`,readTime:`3 min read`,author:`Sana Raza`,cover:`/journal/play-enrichment.webp`,coverAlt:`A tabby cat reaching for a feather wand toy in a sunlit room`,excerpt:`Enrichment is not a toy cupboard full of plastic. It is a few minutes of something that lets your pet use their brain and their body.`,quote:`A tired pet is not always a fulfilled pet. A curious one usually is.`,sections:[{heading:`Play like a cat`,paragraphs:[`Feather wands, paper bags and a cardboard box do more than a room full of untouched toys. Move the toy like prey, let the cat win sometimes, and put it away at the end so the game stays interesting.`]},{heading:`Give the dog a job`,paragraphs:[`A scatter feed on the lawn, a treat tucked into a rubber chew, a short training session or a new route on the walk. Ten minutes of sniffing can do more for a dog than another lap of the same pavement.`]},{heading:`Keep it short and easy`,paragraphs:[`Two or three short sessions beat one long one, especially for young or anxious pets. Stop while it is still fun and leave them wanting the next one.`]}],disclaimer:`This is general information, not veterinary advice. Ask the clinic if play seems to cause pain or breathlessness.`}];function Re(e){return q.find(t=>t.slug===e)}var ze=[{name:`Dr. Ayesha Siddiqui`,role:`Veterinarian & clinic owner`,initials:`AS`,bio:`Fifteen years in general practice in Islamabad, and still the person who sits on the floor with the nervous ones.`},{name:`Dr. Bilal Khan`,role:`Veterinary surgeon`,initials:`BK`,bio:`Soft-tissue surgery and dental work, with the calmest hands in the clinic.`},{name:`Sana Raza`,role:`Veterinary nurse`,initials:`SR`,bio:`Dentals, lab work and the clinic treat economy. Ask her anything about nail trims.`}],Be={name:`Miso`,role:`Front desk supervisor`,bio:`Found near a storm drain in F-7 in 2021 and now runs the waiting room with a firm paw. Do not let him near your sandwich.`},Ve=[{id:`visiting`,title:`Visiting PawPals`,faqs:[{q:`Do I need an appointment, or can I walk in?`,a:`Appointments get the shortest wait, but walk-ins are welcome before noon. For anything urgent, call first so we can prepare a room before you arrive.`},{q:`What should I bring to a first visit?`,a:`Any previous records or medication, a list of what your pet eats, and a carrier or leash. If your pet is anxious, bring their favourite blanket and tell us in advance.`},{q:`Is there parking at the clinic?`,a:`Yes: two spaces directly outside on Street 32 and free street parking nearby. The entrance is step-free and the waiting room has space for large dogs.`},{q:`What happens if it is an emergency?`,a:`Call our emergency line, answered 24/7 at +92 300 844 9111. If the clinic is closed, the on-call vet will advise you and meet you at the clinic when the case cannot wait.`},{q:`When are you open?`,a:`Monday to Saturday 9:00–20:00, closed Sunday. The emergency line runs around the clock every day of the year.`}]},{id:`care`,title:`Care & treatment`,faqs:[{q:`Do you treat exotic pets?`,a:`We see rabbits, guinea pigs, hamsters and birds. We do not treat reptiles or fish, but we will happily point you to a specialist we trust.`},{q:`My pet hates the vet. What can you do?`,a:`Tell us when you book. We schedule longer quiet slots, use treat-first handling and can prescribe calming support for the visit itself. No drama, no wrestling.`},{q:`How much does a visit cost?`,a:`An exam starts at Rs 6,500 and every treatment plan is quoted before we begin. If something can safely wait, we will tell you that too.`},{q:`Can you board or groom my pet while I travel?`,a:`We offer grooming, but not boarding. For holidays we recommend two boarding partners nearby and are glad to share their details at the front desk.`}]},{id:`shop`,title:`Shop & payments`,faqs:[{q:`Can I order shop items online?`,a:`Yes. Add items to your basket, check out, and pick them up at the clinic or have them delivered locally. Orders placed before noon are usually ready the same day.`},{q:`What is your returns policy?`,a:`Unopened products can be returned within 30 days with your receipt. Food and chews are final sale, and anything faulty is replaced regardless.`},{q:`Do you accept pet insurance?`,a:`We bill you directly and give you an itemised invoice to claim from your insurer on the same day. Ask us and we will help you fill in the form.`}]}],He=`pawpals-bookings`,J=`bookings`,Ue=``;function We(){return new Promise((e,t)=>{let n=indexedDB.open(He,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(J)||e.createObjectStore(J,{keyPath:`id`,autoIncrement:!0})},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}function Ge(e,t=Ue){return We().then(n=>new Promise((r,i)=>{let a=n.transaction(J,`readwrite`);a.objectStore(J).add({url:t,data:e,createdAt:new Date().toISOString()}),a.oncomplete=()=>r(),a.onerror=()=>i(a.error)}))}async function Ke(e){let t={...e,submittedAt:new Date().toISOString()};try{return await Ge(t),`saved`}catch{return`failed`}}function qe(e){window.dispatchEvent(new CustomEvent(`app:navigate`,{detail:e}))}function Je(){window.dispatchEvent(new Event(`app:refresh`))}var Ye=l.filter(e=>e.featured),Xe=[`gift-card`,`gift-card-10000`,`gift-card-20000`,`walk-and-train`].map(e=>K.find(t=>t.slug===e)).filter(Boolean),Ze=[`woven-lead`,`travel-bottle`,`woven-collar`].map(e=>l.find(t=>t.slug===e)).filter(Boolean),Qe=`<button class="round-btn" type="button" data-carousel-prev aria-label="Previous products">${s.arrowLeft}</button>
  <button class="round-btn" type="button" data-carousel-next aria-label="Next products">${s.arrowRight}</button>`,$e=[{name:`Wellness exams`,desc:`A full check-up and a plan for the year ahead.`,note:`30 min`},{name:`Vaccinations`,desc:`Core and lifestyle vaccines, with gentle reminders.`,note:`15 min`},{name:`Dental care`,desc:`Checks, cleaning and treatment under monitoring.`,note:`Half day`},{name:`Urgent care`,desc:`Same-day visits and a 24/7 emergency line.`,note:`Same day`}];function et(){return`
  <section class="hero" aria-labelledby="hero-title">
    <div class="container">
      <div class="hero-panel">
        <div class="hero-meta">
          <span><strong>PawPals</strong> Pet clinic &amp; shop · Islamabad</span>
          <span class="hero-meta__hours">Mon–Sat 9:00–20:00 · Walk-ins before noon</span>
          <span class="hero-meta__team">
            <span class="avatars" aria-hidden="true">
              ${ze.map(e=>`<span>${e.initials}</span>`).join(``)}
            </span>
            <a class="hero-meta__team-link" href="${h(`/about`)}" data-link>Your team in Islamabad ${s.arrowUpRight}</a>
          </span>
        </div>

        <div class="hero-grid">
          <div class="hero-visual">
            <figure class="hero-photo">
              <img src="${h(`/hero/hero-v3.webp`)}" alt="A golden retriever and a tabby cat resting together on a cream rug in a warm studio" width="900" height="1158" fetchpriority="high" decoding="async" />
              <figcaption class="hero-stamp">Est.<br />2016</figcaption>
            </figure>

            <ul class="hero-trust">
              <li>
                <span>${s.shield}</span>
                <div><strong>Vet-approved</strong><small>Chosen by our team</small></div>
              </li>
              <li>
                <span>${s.truck}</span>
                <div><strong>Local delivery</strong><small>Same-day in Islamabad</small></div>
              </li>
              <li>
                <span>${s.returns}</span>
                <div><strong>30-day returns</strong><small>On unopened items</small></div>
              </li>
            </ul>
          </div>

          <div class="hero-copy">
            <h1 id="hero-title">Care, comfort <em>&amp; joy</em> for every paw.</h1>
            <p class="hero-lede">Vet-approved essentials and a neighbourhood clinic in Islamabad that knows your pet by name. Everything you need, under one roof.</p>

            <div class="hero-actions">
              <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Book a visit</a>
              <a class="btn btn--ghost" href="${h(`/services`)}" data-link>Explore services</a>
            </div>

            <form class="hero-search" id="hero-search" role="search">
              <label class="visually-hidden" for="hero-search-input">Search the shop</label>
              <input id="hero-search-input" name="q" type="search" placeholder="Search products, categories…" autocomplete="off" />
              <button type="submit" aria-label="Search the shop">${s.arrowUpRight}</button>
            </form>

            <div class="hero-cats">
              <p>Popular categories</p>
              <div class="hero-cats__list">
                <a class="pill" href="${h(`/shop?category=food`)}" data-link>Food</a>
                <a class="pill" href="${h(`/shop?category=toys`)}" data-link>Toys</a>
                <a class="pill" href="${h(`/shop?category=home`)}" data-link>Home</a>
                <a class="pill" href="${h(`/shop?category=grooming`)}" data-link>Grooming</a>
                <a class="pill" href="${h(`/shop?category=walk`)}" data-link>Walk</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="popular-heading">
    <div class="container">
      ${z({title:`Popular products`,subtitle:`The team's picks for everyday health and happiness.`,actions:Qe,id:`popular-heading`})}
      <div class="product-carousel">
        <div class="product-carousel__track" data-carousel-track tabindex="0" role="region" aria-label="Popular products">
          ${Ye.map(B).join(``)}
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flush-top" aria-labelledby="collections-heading">
    <div class="container">
      ${z({title:`Collections`,subtitle:`Shop by the way your pet lives.`,href:`/collections`,label:`All collections`,id:`collections-heading`})}
      <div class="collection-grid">
        ${G.map(H).join(``)}
      </div>
    </div>
  </section>

  <section class="section section--tight pass-wall-section" aria-labelledby="pass-wall-heading">
    <div class="container">
      ${z({title:`Gifts & good walks`,subtitle:`Three gift cards and the outdoor pass — the four the front desk hands over most.`,href:`/passes`,label:`See all eight passes`,id:`pass-wall-heading`})}
      ${U(Xe,{compact:!0})}
    </div>
  </section>

  <section class="section" aria-labelledby="edit-heading">
    <div class="container">
      <div class="clinic-edit">
        <div class="clinic-edit__media">
          <div class="clinic-edit__frame">
            <img src="${h(`/collections/clinic-edit.webp`)}" alt="A veterinarian in olive scrubs gently examining a small brown dog in a warm consultation room" width="900" height="900" loading="lazy" decoding="async" />
          </div>
          <div class="clinic-edit__note">
            <span class="clinic-edit__note-icon">${s.shield}</span>
            <div>
              <strong>Chosen by the clinic team</strong>
              <p>Nothing we would not use at home.</p>
            </div>
          </div>
        </div>
        <div class="clinic-edit__copy">
          <span class="care-band__kicker">The clinic edit</span>
          <h2 id="edit-heading">A small shelf, chosen slowly.</h2>
          <p>We would rather stock a small shelf we believe in than a warehouse we do not. Every item is checked by the team, used in the clinic and chosen for a real job — not for a trend.</p>
          <ol class="clinic-edit__list">
            <li><span aria-hidden="true">01</span><div><h3>Vet-approved first</h3><p>If it is on the shelf, someone here has used it on their own pet.</p></div></li>
            <li><span aria-hidden="true">02</span><div><h3>Useful, not just cute</h3><p>Beds that wash, toys that last, food that suits a sensitive stomach.</p></div></li>
            <li><span aria-hidden="true">03</span><div><h3>Honest advice, always</h3><p>We will tell you when the cheaper option is the better one.</p></div></li>
          </ol>
          <div class="clinic-edit__actions">
            <a class="btn btn--primary" href="${h(`/shop`)}" data-link>Shop the shelf</a>
            <a class="btn btn--ghost" href="${h(`/about`)}" data-link>Meet the team</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="clinic-heading">
    <div class="container">
      <div class="care-band">
        <div class="care-band__intro">
          <span class="care-band__kicker">The clinic</span>
          <h2 id="clinic-heading">Care when they need it, calm when they don't.</h2>
          <p>Same-day appointments, in-house lab work and a team that sits on the floor with the nervous ones. If you are not sure what to book, start with a wellness exam.</p>
          <div class="care-band__actions">
            <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Book a visit</a>
            <a class="btn btn--ghost" href="${h(`/services`)}" data-link>Explore services</a>
          </div>
        </div>
        <ul class="care-list">
          ${$e.map((e,t)=>`<li>
                <span class="care-list__num" aria-hidden="true">0${t+1}</span>
                <div>
                  <h3>${e.name}</h3>
                  <p>${e.desc}</p>
                </div>
                <span class="care-list__note">${e.note}</span>
              </li>`).join(``)}
        </ul>
      </div>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="visit-home-heading">
    <div class="container">
      <div class="visit-section">
        <div class="visit-section__head">
          <div>
            <span class="care-band__kicker">The first visit</span>
            <h2 id="visit-home-heading">A calmer kind of visit.</h2>
          </div>
          <p>No rushed appointments, no surprises at the desk. Here is the shape of a first visit, so the unknown feels a little smaller.</p>
        </div>
        ${Pe()}
        <div class="visit-banner">
          <img src="${h(`/journal/calm-visits.webp`)}" alt="A grey tabby cat resting inside a cream canvas carrier with a knitted blanket in a sunlit clinic waiting room" width="1400" height="800" loading="lazy" decoding="async" />
          <div class="visit-banner__quote">
            <span class="tag tag--sage">Low-stress care</span>
            <p>“Calm is not something a pet owes us. It is something we can make room for.”</p>
            <a class="section-head__link" href="${h(`/visit`)}" data-link>Plan your visit ${s.arrow}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="plan-heading">
    <div class="container">
      <div class="plan-band">
        <div class="plan-band__copy">
          <span class="care-band__kicker">The care plan</span>
          <h2 id="plan-heading">Care, on a calmer schedule.</h2>
          <p>One monthly plan for the routine care: the yearly exams, the next vaccine and the small questions in between. No spreadsheets, and no surprises at the desk.</p>
          <ul class="plan-benefits">
            <li>${s.check} Two wellness exams a year</li>
            <li>${s.check} Vaccine and dental reminders</li>
            <li>${s.check} 10% off the shelf and grooming</li>
          </ul>
          <a class="btn btn--primary" href="${h(`/membership`)}" data-link>Explore the care plan</a>
        </div>
        ${Me()}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="walk-edit-heading">
    <div class="container">
      <div class="walk-edit">
        <div class="walk-edit__media">
          <img src="${h(`/collections/walk-edit.webp`)}" alt="A woman walking a golden retriever on a woven lead along a tree-lined street in Islamabad" width="900" height="1385" loading="lazy" decoding="async" />
          <span class="walk-edit__tag">Walk &amp; travel</span>
        </div>
        <div class="walk-edit__copy">
          <span class="care-band__kicker">The walk edit</span>
          <h2 id="walk-edit-heading">Better walks, start here.</h2>
          <p>A better walk is mostly good gear and a little patience. These are the pieces the clinic team reaches for before the lead comes out.</p>
          <ul class="walk-edit__list">
            ${Ze.map(e=>`<li><a href="${h(`/shop/${e.slug}`)}" data-link>
                  <span class="walk-edit__thumb"><img src="${h(e.image)}" alt="" width="900" height="900" loading="lazy" /></span>
                  <span class="walk-edit__meta"><strong>${e.name}</strong><small>${e.blurb}</small></span>
                  <span class="walk-edit__price">${d(e.price)}</span>
                  <span class="walk-edit__arrow" aria-hidden="true">${s.arrowRight}</span>
                </a></li>`).join(``)}
          </ul>
          <a class="btn btn--primary" href="${h(`/shop?category=walk`)}" data-link>Shop walk &amp; travel</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="journal-heading">
    <div class="container">
      ${z({title:`From the care journal`,subtitle:`Practical notes from the clinic team, written for real life.`,href:`/journal`,label:`Read the journal`,id:`journal-heading`})}
      <div class="journal-grid">
        ${q.slice(0,3).map(V).join(``)}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="find-us-heading">
    <div class="container">
      <div class="find-us">
        <div class="find-us__copy">
          <span class="care-band__kicker">Find us</span>
          <h2 id="find-us-heading">F-7/1, Islamabad.</h2>
          <p>House 14 on Street 32, with two parking spaces and a step-free entrance. Walk-ins are welcome before noon; the kettle is usually on.</p>
          ${Fe()}
          <div class="find-us__contact">
            <a href="${p.phoneHref}">${s.phone} ${p.phone}</a>
            <a href="${p.emailHref}">${s.envelope} ${p.email}</a>
          </div>
          <div class="find-us__actions">
            <a class="btn btn--primary" href="${h(`/visit`)}" data-link>Plan your visit</a>
            <a class="btn btn--ghost" href="${p.locations[0].mapHref}" target="_blank" rel="noopener">Get directions</a>
          </div>
        </div>
        <div class="map-frame find-us__map">
          <iframe
            src="${p.locations[0].mapEmbed}"
            title="Google map showing PawPals in F-7/1, Islamabad"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="newsletter">
        <div class="newsletter__intro">
          <span class="newsletter__icon" aria-hidden="true">${s.envelope}</span>
          <div>
            <h2>Good things, once a month.</h2>
            <p>Seasonal care notes, new arrivals and clinic news. No noise, no daily emails.</p>
          </div>
        </div>
        <form class="newsletter__form" id="newsletter-form" novalidate>
          <label class="visually-hidden" for="newsletter-email">Your email address</label>
          <input id="newsletter-email" name="email" type="email" placeholder="Your email address" autocomplete="email" required />
          <button class="btn btn--primary" type="submit">Subscribe</button>
        </form>
        <p class="newsletter__status" role="status" aria-live="polite"></p>
      </div>
    </div>
  </section>
  `}function tt(){let e=document.getElementById(`hero-search`);e&&e.addEventListener(`submit`,t=>{t.preventDefault();let n=new FormData(e).get(`q`)?.toString().trim();qe(n?`/shop?q=${encodeURIComponent(n)}`:`/shop`)});let t=document.querySelector(`[data-carousel-track]`),n=document.querySelector(`[data-carousel-prev]`),r=document.querySelector(`[data-carousel-next]`);if(t&&n&&r){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=()=>{let e=t.querySelector(`.product-card`);return e?e.getBoundingClientRect().width+18:320},a=()=>{n.disabled=t.scrollLeft<=4,r.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4};n.addEventListener(`click`,()=>{t.scrollBy({left:-i()*2,behavior:e?`auto`:`smooth`})}),r.addEventListener(`click`,()=>{t.scrollBy({left:i()*2,behavior:e?`auto`:`smooth`})}),t.addEventListener(`scroll`,a,{passive:!0}),window.addEventListener(`resize`,a),a()}let i=document.getElementById(`newsletter-form`);if(i){let e=document.querySelector(`.newsletter__status`),t=document.getElementById(`newsletter-email`),n=i.querySelector(`[type="submit"]`);i.addEventListener(`submit`,async r=>{r.preventDefault();let a=t.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)){e.textContent=`Please enter a valid email address.`,t.focus();return}if(n.disabled=!0,n.textContent=`Joining…`,await Ke({type:`newsletter`,email:a})===`failed`){e.textContent=`Something went wrong saving your email. Please try again or call the clinic.`,n.disabled=!1,n.textContent=`Subscribe`;return}i.reset(),e.textContent=`You're on the list. Welcome to PawPals.`,n.textContent=`Subscribed`,window.setTimeout(()=>{n.disabled=!1,n.textContent=`Subscribe`},3200)})}}var nt=[{id:`wellness`,title:`Wellness & prevention`,summary:`The routine visits that keep small problems small.`,services:[{name:`Puppy first visit`,desc:`A gentle first exam, the vaccine and worming plan, and a room full of treats for the newest member of the family.`,note:`45 min`,price:5e3,passSlug:`puppy-first-visit`},{name:`Annual wellness`,desc:`The yearly nose-to-tail check, vaccine review, weight check and a written plan for the year ahead.`,note:`30 min`,price:6500,passSlug:`annual-wellness`}]},{id:`dental-senior`,title:`Dental & senior care`,summary:`The checks that matter more as the years go on.`,services:[{name:`Dental care plan`,desc:`A dental chart, gum assessment, scale and polish plan, plus the two-minute home routine that actually works.`,note:`45 min`,price:8e3,passSlug:`dental-care-plan`},{name:`Senior wellness`,desc:`More time for the older companion: mobility, bloodwork, comfort and the small changes worth noticing.`,note:`45 min`,price:7500,passSlug:`senior-wellness`}]},{id:`outdoors`,title:`Outdoors & training`,summary:`Lead skills for the everyday walk.`,services:[{name:`Walk & train`,desc:`Loose-lead basics, recall games and confidence around the ordinary distractions of an Islamabad street.`,note:`45 min`,price:5500,passSlug:`walk-and-train`}]},{id:`gifting`,title:`Gifting`,summary:`For the pet person who already has everything.`,services:[{name:`Gift a visit`,desc:`A flexible gift card from Rs 5,000, ready to use on a visit, a groom or the shelf.`,note:`12 months`,price:`Rs 5,000+`,passSlug:`gift-card`},{name:`Gift a year`,desc:`A Rs 10,000 gift card for a proper dental clean, a groom and a small shelf haul.`,note:`12 months`,price:`Rs 10,000`,passSlug:`gift-card-10000`},{name:`Gift the big stuff`,desc:`A Rs 20,000 gift card for the big year: dental, senior care, grooming and the everyday shelf.`,note:`12 months`,price:`Rs 20,000`,passSlug:`gift-card-20000`}]}];function rt(){return`
  ${R({title:`Care for the whole animal`,lede:`From a first puppy check to a quiet dental clean, everything we do lives under one roof. Every core service has a numbered pass you can read, keep and share.`,crumbs:[{label:`Services`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">8 core services · 8 illustrated passes · Demo prices</p>`})}

  <div class="container">
    <nav class="service-jump" aria-label="Service groups">
      ${nt.map(e=>`<a class="pill pill--outline" href="#${e.id}">${e.title}</a>`).join(``)}
    </nav>

    <div class="services-grid">
      ${nt.map(e=>`<section class="service-group" id="${e.id}" aria-labelledby="${e.id}-title">
            <div class="service-group__head">
              <h2 id="${e.id}-title">${e.title}</h2>
              <p>${e.summary}</p>
            </div>
            <div class="service-group__body">
              ${e.services.map(e=>`<div class="service-row">
                    <div class="service-row__copy">
                      <h3>${e.name}</h3>
                      <p>${e.desc}</p>
                    </div>
                    <div class="service-row__meta">
                      <span class="service-row__note">${e.note}</span>
                      <strong>${typeof e.price==`number`?d(e.price):e.price}</strong>
                    </div>
                    <a class="service-row__pass" href="${h(`/passes/${e.passSlug}`)}" data-link>
                      View pass ${s.arrow}
                    </a>
                  </div>`).join(``)}
            </div>
          </section>`).join(``)}
    </div>

    <div class="emergency-card">
      ${s.phone}
      <div>
        <h2>Something urgent?</h2>
        <p>Call <a href="${p.emergencyHref}">${p.emergency}</a> before you drive over. The emergency line is answered around the clock, every day of the year, and the vet on call will tell you exactly what to do next.</p>
      </div>
    </div>
  </div>

  ${W({title:`Not sure which one fits?`,text:`Start with a wellness exam or tell us what your pet needs this year. We will point you to the simplest pass.`,primaryHref:`/contact#book`,primaryLabel:`Ask the clinic`})}
  `}function it(){let e=c.map(e=>`<button class="filter-pill" type="button" data-filter="${e.id}" aria-pressed="${e.id===`all`}">${e.label}</button>`).join(``);return`
  ${R({title:`The shop shelf`,lede:`A small, considered shelf. Every item is chosen by the clinic team — nothing we would not use on our own pets. Pickup at the front desk is free.`,crumbs:[{label:`Shop`}],aside:`<p style="margin-top: 10px; font-size: 0.78125rem;">Free local pickup · ${d(p.deliveryFee)} delivery · 30-day returns</p>`})}

  <div class="shop-toolbar">
    <div class="container shop-toolbar__inner">
      <div class="filter-pills" role="group" aria-label="Filter by category">${e}</div>
      <button class="saved-filter" type="button" data-saved-filter aria-pressed="false">
        ${s.heart}
        Saved
        <span class="saved-filter__count" data-saved-count>${he()}</span>
      </button>
      <div class="shop-toolbar__search">
        ${s.search}
        <label class="visually-hidden" for="shop-search">Search products</label>
        <input type="search" id="shop-search" placeholder="Search the shelf" autocomplete="off" />
      </div>
      <label class="shop-toolbar__sort">Sort
        <select id="shop-sort">
          <option value="featured">Featured</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
          <option value="name">Name</option>
        </select>
      </label>
    </div>
  </div>

  <div class="container">
    <p class="shop-count" id="shop-count" role="status" aria-live="polite"></p>
    <div class="product-grid" id="product-grid">${l.map(B).join(``)}</div>
  </div>
  `}function at(){let e=document.getElementById(`product-grid`),t=document.getElementById(`shop-count`),n=document.getElementById(`shop-search`),r=document.getElementById(`shop-sort`),i=[...document.querySelectorAll(`[data-filter]`)],a=document.querySelector(`[data-saved-filter]`),o=document.querySelector(`[data-saved-count]`);if(!e)return;let s=new URLSearchParams(window.location.search),u={category:s.get(`category`)??`all`,query:s.get(`q`)??``,sort:s.get(`sort`)??`featured`,saved:s.get(`saved`)===`1`};c.some(e=>e.id===u.category)||(u.category=`all`),n.value=u.query,r.value=u.sort;function d(){let e=new URLSearchParams;u.category!==`all`&&e.set(`category`,u.category),u.query&&e.set(`q`,u.query),u.sort!==`featured`&&e.set(`sort`,u.sort),u.saved&&e.set(`saved`,`1`);let t=e.toString();window.history.replaceState({},``,`${window.location.pathname}${t?`?${t}`:``}`)}function f(){let n=u.query.trim().toLowerCase(),r=new Set(j()),s=l.filter(e=>{let t=u.category===`all`||e.category===u.category,i=!u.saved||r.has(e.slug),a=!n||`${e.name} ${e.blurb} ${e.categoryLabel}`.toLowerCase().includes(n);return t&&i&&a});u.sort===`price-asc`&&s.sort((e,t)=>e.price-t.price),u.sort===`price-desc`&&s.sort((e,t)=>t.price-e.price),u.sort===`name`&&s.sort((e,t)=>e.name.localeCompare(t.name)),i.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.filter===u.category))),a.setAttribute(`aria-pressed`,String(u.saved)),o.textContent=String(r.size),t.textContent=u.saved?`${s.length} saved ${s.length===1?`item`:`items`}`:`${s.length} ${s.length===1?`item`:`items`} on the shelf`,s.length?e.innerHTML=s.map(B).join(``):u.saved?e.innerHTML=`<div class="empty-state" style="grid-column: 1 / -1">
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on anything you like and it will wait for you here.</p>
          <button class="btn btn--ghost" type="button" data-clear-filters style="margin-top: 1rem">Browse everything</button>
        </div>`:e.innerHTML=`<div class="empty-state" style="grid-column: 1 / -1">
          <h2>Nothing on this shelf</h2>
          <p>Try another word, or clear the filters and browse everything.</p>
          <button class="btn btn--ghost" type="button" data-clear-filters style="margin-top: 1rem">Clear filters</button>
        </div>`,ve(e),Ae(e),d()}i.forEach(e=>e.addEventListener(`click`,()=>{u.category=e.dataset.filter,f()})),a.addEventListener(`click`,()=>{u.saved=!u.saved,f()});let p;n.addEventListener(`input`,()=>{window.clearTimeout(p),p=window.setTimeout(()=>{u.query=n.value,f()},120)}),r.addEventListener(`change`,()=>{u.sort=r.value,f()}),e.addEventListener(`click`,e=>{e.target.closest(`[data-clear-filters]`)&&(u.category=`all`,u.query=``,u.saved=!1,n.value=``,f())});let m=M(()=>{if(!e.isConnected){m();return}o.textContent=String(he()),u.saved&&f()});f()}function Y(){return`
  <div class="container">
    <div class="not-found">
      <p class="not-found__code" aria-hidden="true">404</p>
      <h1>This page wandered off</h1>
      <p class="not-found__body">Like a cat through an open door. The link may be old, or the page may have moved.</p>
      <div class="not-found__actions">
        <a class="btn btn--primary" href="${h(`/`)}" data-link>Back to home</a>
        <a class="btn btn--ghost" href="${h(`/shop`)}" data-link>Visit the shop</a>
        <a class="btn btn--ghost" href="${h(`/services`)}" data-link>Browse services</a>
      </div>
      <span class="not-found__paw" aria-hidden="true">${s.paw}</span>
    </div>
  </div>
  `}function ot(e){let t={"@context":`https://schema.org`,"@type":`Product`,name:e.name,description:e.description,image:`${p.url}${e.image}`,category:e.categoryLabel,offers:{"@type":`Offer`,price:e.price.toFixed(2),priceCurrency:`PKR`,availability:`https://schema.org/InStock`,url:`${p.url}/shop/${e.slug}`}};return`<script type="application/ld+json">${JSON.stringify(t)}<\/script>`}function st(e){let t=f(e.slug);if(!t)return Y();let n=l.filter(e=>e.category===t.category&&e.slug!==t.slug),r=(n.length?n:l.filter(e=>e.slug!==t.slug)).slice(0,3),i=String(l.indexOf(t)+1).padStart(2,`0`);return`
  <div class="container">
    <div class="product-shell">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${h(`/`)}" data-link>Home</a>
        <span aria-hidden="true">/</span>
        <a href="${h(`/shop`)}" data-link>Shop</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${t.name}</span>
      </nav>

      <div class="product-detail">
        <figure class="product-detail__media">
          <img src="${h(t.image)}" alt="${t.imageAlt}" width="900" height="900" fetchpriority="high" decoding="async" />
          <figcaption class="product-detail__caption">PawPals shelf · Islamabad · No. ${i}</figcaption>
        </figure>

        <div class="product-detail__info">
          <div class="product-detail__kickers">
            <span class="tag tag--${t.badgeTone??`sage`}">${t.categoryLabel}</span>
            <span class="product-shelf-no">Shelf no. ${i}</span>
          </div>
          <h1>${t.name}</h1>
          <div class="product-detail__price-row">
            <p class="product-detail__price">${d(t.price)}</p>
            <button class="round-btn" type="button" data-wishlist="${t.slug}" data-name="${t.name}" aria-pressed="false" aria-label="Save ${t.name} to your list">${s.heart}</button>
          </div>
          <p class="product-detail__desc">${t.description}</p>

          <div class="product-why">
            <span class="product-why__label">Why the clinic keeps it</span>
            <p>${t.why}</p>
          </div>

          <ul class="product-meta">
            ${t.service?`<li>${s.calendar} Booked with the clinic team</li>
                   <li>${s.clock} 45-minute appointment</li>
                   <li>${s.returns} Free reschedule with 24 hours’ notice</li>`:`<li>${s.check} In stock at the clinic</li>
                   <li>${s.truck} Free local pickup · ${d(p.deliveryFee)} delivery</li>
                   <li>${s.returns} 30-day returns on unopened items</li>`}
          </ul>

          <div class="product-specs">
            <h2>Details</h2>
            <ul>
              ${t.details.map(e=>`<li>${s.check}<span>${e}</span></li>`).join(``)}
            </ul>
          </div>

          <div class="add-to-cart">
            <div class="qty-stepper">
              <button type="button" data-qty-down aria-label="Decrease quantity">-</button>
              <output id="qty-value" aria-live="polite">1</output>
              <button type="button" data-qty-up aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn--primary btn--large" type="button" data-add-to-cart-detail="${t.slug}">Add to basket</button>
          </div>

          ${t.service?`<p class="product-service-note">We will email you after checkout to arrange a time that suits you.</p>`:``}

          <p class="product-notes">
            <span>${s.shield} Vet-approved picks</span>
            <span>${s.paw} Help choosing?Call the clinic</span>
          </p>

          <div class="accordion product-accordions">
            <details>
              <summary>Care &amp; returns<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
              <p class="accordion__body">${t.service?`Appointments can be moved with 24 hours’ notice. If your pet cannot make the visit, call the clinic and we will find another time.`:`Unopened products can be returned within 30 days with a receipt. Chews and gift cards are final sale; anything faulty is replaced.`}</p>
            </details>
            <details>
              <summary>Pickup &amp; delivery<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
              <p class="accordion__body">${t.service?`The clinic team confirms every appointment by email or phone. If you need a different time, just reply to the confirmation.`:`Pickup at the front desk is free. Local delivery is ${d(p.deliveryFee)} and usually arrives the same day around Islamabad. <a href="${h(`/delivery`)}" data-link>Read delivery &amp; returns</a>.`}</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  </div>

  ${r.length?`<section class="section">
          <div class="container">
            ${z({title:`More from the shelf`,subtitle:`A few other things the clinic team keeps close.`,href:`/shop`,label:`All products`})}
            <div class="shelf-grid">${r.map(B).join(``)}</div>
          </div>
        </section>`:``}
  ${ot(t)}
  `}function ct(e){let t=f(e.slug);if(!t)return;let n=1,r=document.getElementById(`qty-value`);document.querySelector(`[data-qty-down]`)?.addEventListener(`click`,()=>{n=Math.max(1,n-1),r.textContent=n}),document.querySelector(`[data-qty-up]`)?.addEventListener(`click`,()=>{n=Math.min(99,n+1),r.textContent=n}),document.querySelector(`[data-add-to-cart-detail]`)?.addEventListener(`click`,()=>{S(t.slug,n),ce()})}function lt(){return`
  ${R({title:`The clinic in Islamabad`,lede:`PawPals started in 2016 as one vet, one nurse and a very opinionated waiting-room cat. We still keep the same promise: honest advice, gentle hands and no rushed appointments.`,crumbs:[{label:`About`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Three clinicians · One in-house lab · A clinic cat named Miso</p>`})}

  <div class="container">
    <div class="about-split">
      <div class="prose">
        <h2>Why we do it this way</h2>
        <p>A clinic visit is a big day for a small animal. We keep appointments long enough to go slowly, we explain what we are doing before we do it, and we tell you when the best option is to wait and watch instead of treat.</p>
        <p>Our lab is in-house, so most answers come back the same day. Our records are shared between everyone who works here, so nobody has to repeat their story at the front desk.</p>
        <p>The shop grew out of the same idea: a small shelf of things we actually recommend, rather than an aisle of things to upsell. If we would not use it on our own pets, it does not make the shelf.</p>
        <div class="about-note">
          <h2>Miso, front desk supervisor</h2>
          <p>${Be.bio}</p>
          <p>He has been with us since 2021, weighs exactly one dental chew too many, and has never once apologised for the paperwork on his tail.</p>
        </div>
      </div>

      <div class="about-media">
        <figure class="about-photo">
          <img src="${h(`/collections/clinic-edit.webp`)}" alt="A veterinarian in olive scrubs gently examining a small brown dog in a warm consultation room" width="900" height="900" loading="lazy" decoding="async" />
          <figcaption class="about-photo__caption">Dr. Ayesha Siddiqui with a patient at the F-7 clinic.</figcaption>
        </figure>
      </div>
    </div>

    <div class="values-grid">
      <div class="value-card">
        <span class="value-card__num" aria-hidden="true">01</span>
        <h3>Consent before anything</h3>
        <p>Every plan and every price is explained before we begin.</p>
      </div>
      <div class="value-card">
        <span class="value-card__num" aria-hidden="true">02</span>
        <h3>Low-stress handling</h3>
        <p>Treats, towels and time. No wrestling matches.</p>
      </div>
      <div class="value-card">
        <span class="value-card__num" aria-hidden="true">03</span>
        <h3>Straight answers</h3>
        <p>If something can wait, we will be the first to say so.</p>
      </div>
    </div>
  </div>

  <section class="section section--tight">
    <div class="container">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>The people holding the leash</h2>
          <p class="section-head__sub">The same faces at every visit, from the first puppy check to the senior years.</p>
        </div>
      </div>
      <div class="team-grid">
        ${ze.map(je).join(``)}
      </div>
    </div>
  </section>

  ${W({title:`Come and meet us.`,text:`Bring your pet, your questions, and the treat they actually like.`})}
  `}function ut(e,t){let n=Object.entries(t).map(([t,n])=>{let r=e.elements[t];return{name:t,input:r,error:document.getElementById(`${r?.id}-error`),validate:n}});function r(e){if(!e.input)return!0;let t=e.validate(e.input);return t?(e.input.setAttribute(`aria-invalid`,`true`),e.error&&(e.error.textContent=t),!1):(e.input.setAttribute(`aria-invalid`,`false`),e.error&&(e.error.textContent=``),!0)}return n.forEach(e=>{e.input&&(e.input.addEventListener(`blur`,()=>r(e)),e.input.addEventListener(`input`,()=>{e.input.getAttribute(`aria-invalid`)===`true`&&r(e)}),(e.input.type===`checkbox`||e.input.tagName===`SELECT`)&&e.input.addEventListener(`change`,()=>r(e)))}),{validateAll(){let e=n.map(r),t=n.find(e=>e.input?.getAttribute(`aria-invalid`)===`true`);return t&&t.input.focus(),e.every(Boolean)},reset(){n.forEach(e=>{e.input&&(e.input.setAttribute(`aria-invalid`,`false`),e.error&&(e.error.textContent=``))})}}}var dt=e=>t=>t.value.trim()?``:e,X=(e,t)=>n=>n.value.trim().length>=e?``:t,ft=e=>t=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.value.trim())?``:e,pt=e=>t=>t.value?``:e,mt=e=>t=>{if(!t.value)return`Please choose a date.`;let n=new Date;return n.setHours(0,0,0,0),new Date(`${t.value}T00:00:00`)>=n?``:e},ht=e=>t=>t.checked?``:e,gt=nt.flatMap(e=>e.services.map(e=>e.name));function _t(){return`<div id="appointment-form-wrap" class="form-card">
    <div id="appointment-status" role="status" aria-live="polite" class="form-status"></div>
    <form class="form" id="appointment-form" novalidate>
      <fieldset class="fieldset">
        <legend>Your details</legend>
        <div class="field-grid">
          <div class="field">
            <label for="name">Your name</label>
            <input type="text" id="name" name="name" autocomplete="name" placeholder="Your full name" required aria-describedby="name-error" />
            <span id="name-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" autocomplete="email" placeholder="you@example.com" required aria-describedby="email-error" />
            <span id="email-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="phone">Phone</label>
            <input type="tel" id="phone" name="phone" autocomplete="tel" inputmode="tel" placeholder="Best number to reach you" required aria-describedby="phone-error" />
            <span id="phone-error" class="field__error" aria-live="polite"></span>
          </div>
        </div>
      </fieldset>

      <fieldset class="fieldset">
        <legend>About your pet</legend>
        <div class="field-grid">
          <div class="field">
            <label for="petName">Pet's name</label>
            <input type="text" id="petName" name="petName" placeholder="e.g. Miso" required aria-describedby="petName-error" />
            <span id="petName-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="petType">Kind of pet</label>
            <select id="petType" name="petType" required aria-describedby="petType-error">
              <option value="">Select…</option>
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="rabbit">Rabbit</option>
              <option value="bird">Bird</option>
              <option value="other">Other small companion</option>
            </select>
            <span id="petType-error" class="field__error" aria-live="polite"></span>
          </div>
        </div>
      </fieldset>

      <fieldset class="fieldset">
        <legend>The visit</legend>
        <div class="field-grid">
          <div class="field field--full">
            <label for="service">What do you need?</label>
            <select id="service" name="service" required aria-describedby="service-error">
              <option value="">Select a service…</option>
              ${gt.map(e=>`<option value="${e}">${e}</option>`).join(``)}
              <option value="Not sure yet">Not sure yet</option>
            </select>
            <span id="service-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="date">Preferred date</label>
            <input type="date" id="date" name="date" required aria-describedby="date-error" />
            <span id="date-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field">
            <label for="slot">Preferred time</label>
            <select id="slot" name="slot" required aria-describedby="slot-error">
              <option value="">Select a time…</option>
              <option value="morning">Morning · 9:00–12:00</option>
              <option value="afternoon">Afternoon · 12:00–16:00</option>
              <option value="evening">Evening · 16:00–20:00</option>
            </select>
            <span id="slot-error" class="field__error" aria-live="polite"></span>
          </div>
          <div class="field field--full">
            <label for="notes">Anything we should know?<span class="field__hint">(optional)</span></label>
            <textarea id="notes" name="notes" placeholder="Symptoms, nerves, allergies, or a treat they love."></textarea>
          </div>
        </div>
      </fieldset>

      <div class="field">
        <label class="check" for="consent">
          <input type="checkbox" id="consent" name="consent" required aria-describedby="consent-error" />
          <span>I understand this is an appointment request, not a confirmed booking, and that PawPals will contact me to confirm.</span>
        </label>
        <span id="consent-error" class="field__error" aria-live="polite"></span>
      </div>

      <button class="btn btn--primary btn--large" type="submit">Request appointment</button>
    </form>
  </div>`}function vt(){let e=document.getElementById(`appointment-form`);if(!e)return;let t=document.getElementById(`date`);t.min=new Date().toISOString().split(`T`)[0];let n=ut(e,{name:X(2,`Please enter your name.`),email:ft(`Please enter a valid email address.`),phone:X(7,`Please enter a phone number we can reach you on.`),petName:dt(`Please enter your pet's name.`),petType:pt(`Please choose what kind of pet we will be seeing.`),service:pt(`Please choose a service, or pick “Not sure yet”.`),date:mt(`Please choose today or a future date.`),slot:pt(`Please choose a time of day.`),consent:ht(`Please confirm that you understand this is a request.`)});e.addEventListener(`submit`,async t=>{if(t.preventDefault(),!n.validateAll())return;let r=e.querySelector(`[type="submit"]`);r.disabled=!0,r.textContent=`Sending…`;let i=Object.fromEntries(new FormData(e).entries()),a=await Ke({type:`appointment`,...i});if(a===`failed`){let e=document.getElementById(`appointment-status`);e.className=`form-status form-status--error`,e.textContent=`Something went wrong saving your request. Please call the clinic and we will book you in.`,r.disabled=!1,r.textContent=`Request appointment`;return}let o=document.getElementById(`appointment-form-wrap`),c=a===`queued`?`<p class="form-status form-status--pending">You are offline, so the request is saved on this device and will send automatically when you reconnect.</p>`:``;o.innerHTML=`<div class="success-panel" tabindex="-1">
      <div style="width:64px;height:64px;margin:0 auto 1rem;border-radius:50%;background:var(--success-soft);display:grid;place-items:center;color:var(--success)">${s.check}</div>
      <h2>Request received</h2>
      <p>Thanks, ${i.name.split(` `)[0]}. We have your request for ${i.petName} and will confirm by email within one working day.</p>
      ${c}
      <p>If ${i.petName} cannot wait, call <a href="${p.emergencyHref}">${p.emergency}</a>.</p>
      <a class="btn btn--primary" href="${h(`/`)}" data-link>Back to home</a>
    </div>`,o.querySelector(`.success-panel`)?.focus()})}function yt(){return`
  ${R({title:`Book a visit or say hello`,lede:`One page for appointments, questions and directions. Request a visit here, or head to the visit page for maps, parking and both locations.`,crumbs:[{label:`Contact`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Islamabad clinic &amp; shop · Karachi grooming studio</p>`})}

  <div class="container">
    <div class="contact-grid" id="book">
      <div class="contact-cards">
        ${p.locations.map(e=>`<div class="contact-card">
              <h2>${e.name}</h2>
              <p>${e.label}<br />${e.line1}<br />${e.line2}</p>
              <p style="margin-top: 8px"><a href="${e.phoneHref}">${e.phone}</a> · <a href="${e.mapHref}" target="_blank" rel="noopener">Directions</a></p>
            </div>`).join(``)}
        <div class="contact-card">
          <h2>Call or write</h2>
          <p><a href="${p.phoneHref}">${p.phone}</a> · clinic</p>
          <p><a href="${p.emergencyHref}">${p.emergency}</a> · emergencies, 24/7</p>
          <p><a href="${p.emailHref}">${p.email}</a></p>
        </div>
        <div class="contact-card">
          <h2>Opening hours</h2>
          ${Fe()}
        </div>
        <div class="contact-card contact-card--visit">
          <h2>Plan your visit</h2>
          <p>Parking, accessibility, what to bring and real Google maps for Islamabad and Karachi.</p>
          <p style="margin-top: 10px"><a class="section-head__link" href="${h(`/visit`)}" data-link>${s.pin} Visit page ${s.arrow}</a></p>
        </div>
      </div>

      <div class="contact-booking">
        <span class="care-band__kicker">Book a visit</span>
        <h2>Request an appointment.</h2>
        <p>Tell us about your pet and when suits you. We confirm by email within one working day, and call straight away if anything sounds urgent. For a general question, add it to the notes and the team will reply.</p>
        ${_t()}
      </div>
    </div>

    <section class="section section--tight">
      <div class="contact-visit-band">
        <div>
          <span class="care-band__kicker">Maps &amp; directions</span>
          <h2>Two doors, both yours.</h2>
          <p>The clinic and shop are in F-7/1, Islamabad. The grooming studio is in DHA Phase VI, Karachi. Both maps, parking notes and the step-by-step first visit live on the visit page.</p>
        </div>
        <a class="btn btn--primary" href="${h(`/visit`)}" data-link>Plan your visit ${s.arrow}</a>
      </div>
    </section>
  </div>
  `}function bt(){vt()}function xt(){let e={"@context":`https://schema.org`,"@type":`FAQPage`,mainEntity:Ve.flatMap(e=>e.faqs.map(e=>({"@type":`Question`,name:e.q,acceptedAnswer:{"@type":`Answer`,text:e.a}})))};return`<script type="application/ld+json">${JSON.stringify(e)}<\/script>`}function St(){return`
  ${R({title:`Good questions`,lede:`Everything pet owners ask us most, answered honestly. If yours is not here, the contact page is the fastest way to a real person.`,crumbs:[{label:`FAQ`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Appointments · Care · Shop &amp; payments</p>`})}

  <div class="container">
    <div class="faq-layout">
      <nav class="faq-nav" aria-label="FAQ sections">
        <h2>Jump to</h2>
        ${Ve.map(e=>`<a href="#${e.id}">${e.title}</a>`).join(``)}
      </nav>

      <div>
        ${Ve.map(e=>`<section class="faq-group" id="${e.id}" aria-labelledby="${e.id}-title">
              <h2 id="${e.id}-title">${e.title}</h2>
              <div class="accordion">
                ${e.faqs.map(e=>`<details>
                      <summary>${e.q}<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
                      <p class="accordion__body">${e.a}</p>
                    </details>`).join(``)}
              </div>
            </section>`).join(``)}
      </div>
    </div>
  </div>

  ${W({title:`Still wondering?`,text:`Ask us directly. A real person reads every message.`})}
  ${xt()}
  `}var Z=p.deliveryFee;function Ct(){return`<div class="empty-state">
    <h2>Your basket is empty</h2>
    <p>Add something from the shelf and it will show up here. Pickup at the front desk is free.</p>
    <a class="btn btn--primary" href="${h(`/shop`)}" data-link style="margin-top: 1rem">Browse the shop</a>
  </div>`}function wt(){return b().map(e=>`<div class="order-line">
        <span>${e.product.name} × ${e.qty}</span>
        <span>${d(e.product.price*e.qty)}</span>
      </div>`).join(``)}function Tt(){let e=b();return e.length?`
  ${R({title:`Checkout`,lede:`Pick up at the front desk for free, or have it delivered locally for ${d(Z)}. We will email you when your order is ready.`,crumbs:[{label:`Checkout`}]})}

  <div class="container">
    <div id="checkout-wrap">
      <div class="checkout-layout">
        <div>
          <div class="cart-table-wrap">
            <table class="cart-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Price</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Total</th>
                  <th scope="col"><span class="visually-hidden">Remove</span></th>
                </tr>
              </thead>
              <tbody>
                ${e.map(e=>`<tr data-line="${e.slug}">
                      <td>${e.product.name}</td>
                      <td>${d(e.product.price)}</td>
                      <td>
                        <div class="qty-stepper">
                          <button type="button" data-checkout-qty data-delta="-1" aria-label="One fewer ${e.product.name}">-</button>
                          <output aria-label="Quantity">${e.qty}</output>
                          <button type="button" data-checkout-qty data-delta="1" aria-label="One more ${e.product.name}">+</button>
                        </div>
                      </td>
                      <td data-line-total>${d(e.product.price*e.qty)}</td>
                      <td><button class="cart-line__remove" type="button" data-checkout-remove>Remove</button></td>
                    </tr>`).join(``)}
              </tbody>
            </table>
          </div>

          <form class="form form-card" id="checkout-form" novalidate style="margin-top: 18px">
            <fieldset class="fieldset">
              <legend>Contact details</legend>
              <div class="field-grid">
                <div class="field">
                  <label for="checkout-name">Your name</label>
                  <input type="text" id="checkout-name" name="name" autocomplete="name" placeholder="Your full name" required aria-describedby="checkout-name-error" />
                  <span id="checkout-name-error" class="field__error" aria-live="polite"></span>
                </div>
                <div class="field">
                  <label for="checkout-email">Email</label>
                  <input type="email" id="checkout-email" name="email" autocomplete="email" placeholder="you@example.com" required aria-describedby="checkout-email-error" />
                  <span id="checkout-email-error" class="field__error" aria-live="polite"></span>
                </div>
                <div class="field">
                  <label for="checkout-phone">Phone</label>
                  <input type="tel" id="checkout-phone" name="phone" autocomplete="tel" inputmode="tel" placeholder="Best number to reach you" required aria-describedby="checkout-phone-error" />
                  <span id="checkout-phone-error" class="field__error" aria-live="polite"></span>
                </div>
              </div>
            </fieldset>

            <fieldset class="fieldset">
              <legend>How would you like it?</legend>
              <label class="check"><input type="radio" name="fulfilment" value="pickup" checked /> <span>Pick up at the clinic · free</span></label>
              <label class="check"><input type="radio" name="fulfilment" value="delivery" /> <span>Local delivery · ${d(Z)}</span></label>
              <div class="field" data-address-field hidden>
                <label for="checkout-address">Delivery address</label>
                <textarea id="checkout-address" name="address" rows="3" placeholder="Street, city, postcode" aria-describedby="checkout-address-error"></textarea>
                <span id="checkout-address-error" class="field__error" aria-live="polite"></span>
              </div>
            </fieldset>

            <div class="field">
              <label for="checkout-notes">Order notes <span class="field__hint">(optional)</span></label>
              <textarea id="checkout-notes" name="notes" rows="3" placeholder="Anything we should know about the order?"></textarea>
            </div>

            <div class="field">
              <label class="check"><input type="checkbox" id="checkout-terms" name="terms" required aria-describedby="checkout-terms-error" /> <span>I agree to the <a href="${h(`/terms`)}" data-link>terms</a> and <a href="${h(`/privacy`)}" data-link>privacy policy</a>.</span></label>
              <span id="checkout-terms-error" class="field__error" aria-live="polite"></span>
            </div>

            <button class="btn btn--primary btn--large" type="submit">Place order</button>
          </form>
        </div>

        <aside class="order-summary">
          <h2>Order summary</h2>
          <div data-summary-lines>${wt()}</div>
          <div class="order-line"><span>Subtotal</span><span data-subtotal>${d(x())}</span></div>
          <div class="order-line"><span>Delivery</span><span data-delivery>Free</span></div>
          <div class="order-total"><span>Total</span><span data-total>${d(x())}</span></div>
        </aside>
      </div>
    </div>
  </div>
  `:`${R({title:`Checkout`,lede:`Pick up at the front desk for free, or have it delivered locally for ${d(Z)}.`,crumbs:[{label:`Checkout`}]})}
    <div class="container" style="padding-top: 24px">${Ct()}</div>`}function Et(){let e=document.getElementById(`checkout-form`);if(!e)return;let t=document.getElementById(`checkout-wrap`),n=document.querySelector(`[data-address-field]`),r=document.getElementById(`checkout-address`);function i(){return e.querySelector(`input[name="fulfilment"]:checked`)?.value===`delivery`}function a(){let e=b();if(!e.length){Je();return}let t=x(),n=i()?Z:0;document.querySelector(`[data-summary-lines]`).innerHTML=wt(),document.querySelector(`[data-subtotal]`).textContent=d(t),document.querySelector(`[data-delivery]`).textContent=n?d(n):`Free`,document.querySelector(`[data-total]`).textContent=d(t+n),e.forEach(e=>{let t=document.querySelector(`tr[data-line="${e.slug}"]`);t&&(t.querySelector(`output`).textContent=e.qty,t.querySelector(`[data-line-total]`).textContent=d(e.product.price*e.qty))})}t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-checkout-qty]`);if(t){let e=t.closest(`tr[data-line]`),n=b().find(t=>t.slug===e.dataset.line);n&&C(n.slug,n.qty+Number(t.dataset.delta)),a();return}let n=e.target.closest(`[data-checkout-remove]`);if(n){let e=n.closest(`tr[data-line]`);w(e.dataset.line),e.remove(),a()}}),e.querySelectorAll(`input[name="fulfilment"]`).forEach(e=>e.addEventListener(`change`,()=>{let e=i();n.hidden=!e,r.required=e,a()}));let o=ut(e,{name:X(2,`Please enter your name.`),email:ft(`Please enter a valid email address.`),phone:X(7,`Please enter a phone number.`),terms:ht(`Please agree to the terms to place your order.`)});e.addEventListener(`submit`,async n=>{if(n.preventDefault(),i()&&r.value.trim().length<8){r.setAttribute(`aria-invalid`,`true`),document.getElementById(`checkout-address-error`).textContent=`Please enter a delivery address.`,r.focus();return}if(!o.validateAll())return;let a=e.querySelector(`[type="submit"]`);a.disabled=!0,a.textContent=`Placing order…`;let c=Object.fromEntries(new FormData(e).entries()),l=b().map(e=>({name:e.product.name,qty:e.qty,price:e.product.price})),u=i()?Z:0,d=`PP-${Math.random().toString(36).slice(2,7).toUpperCase()}`;if(await Ke({type:`order`,orderNumber:d,items:l,total:x()+u,...c})===`failed`){a.disabled=!1,a.textContent=`Place order`;let e=document.createElement(`p`);e.className=`form-status form-status--error`,e.textContent=`Something went wrong placing your order. Please call the clinic and we will take it from there.`,a.before(e);return}ie(),t.innerHTML=`<div class="success-panel" tabindex="-1">
      <div style="width:64px;height:64px;margin:0 auto 1rem;border-radius:50%;background:var(--success-soft);display:grid;place-items:center;color:var(--success)">${s.check}</div>
      <h2>Order placed</h2>
      <p>Order <strong>${d}</strong> is in. We will email ${c.email} when it is ready for ${c.fulfilment===`delivery`?`delivery`:`pickup`}.</p>
      <p>Questions?Call the clinic and quote your order number.</p>
      <a class="btn btn--primary" href="${h(`/shop`)}" data-link>Back to the shop</a>
    </div>`,document.querySelector(`.success-panel`)?.focus()})}function Dt(){return`
  ${R({title:`Privacy policy`,lede:`This website is deliberately simple. Here is what it stores on your device, what we receive when you contact us, and what we do with it.`,crumbs:[{label:`Privacy`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Last updated: December 2026</p>`})}

  <div class="container">
    <div class="legal-shell">
      <div class="prose">
        <p>PawPals Pet Clinic keeps this website simple: it works in your browser, and it only stores what it needs to do its job. Here is the honest version.</p>

        <h2>What this site stores</h2>
        <ul>
          <li><strong>Your basket and saved items</strong> in local storage, so they survive a refresh and a return visit.</li>
          <li><strong>Form requests</strong> you submit are queued on your device in IndexedDB until they are delivered, so nothing is lost if the network drops.</li>
        </ul>

        <h2>What we collect when you contact us</h2>
        <p>When you book an appointment, place an order, send a message or subscribe to the newsletter, we receive the details you typed: your name, contact details, information about your pet and your message. We use them only to reply to you and to provide the care or order you asked for.</p>

        <h2>Sharing</h2>
        <p>We do not sell your data. Records are shared only between the clinic team members who need them to care for your pet, or with another vet at your request or in an emergency.</p>

        <h2>Your choices</h2>
        <p>You can clear the basket and saved items by clearing site data in your browser. To ask about, correct or delete your clinic records, email <a href="${p.emailHref}">${p.email}</a> or ask at the front desk.</p>

        <h2>Contact</h2>
        <address>
          ${p.legalName}<br />
          ${p.address.line1}<br />
          ${p.address.line2}<br />
          <a href="${p.phoneHref}">${p.phone}</a>
        </address>
      </div>
    </div>
  </div>
  `}function Ot(){return`
  ${R({title:`Terms of use`,lede:`Appointments, shop orders, payments and the fine print — written in the same plain language we use at the front desk.`,crumbs:[{label:`Terms`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Last updated: December 2026</p>`})}

  <div class="container">
    <div class="legal-shell">
      <div class="prose">
        <h2>Appointments</h2>
        <p>An online request is not a confirmed booking. The clinic confirms every appointment by email or phone, and may need to reschedule urgent cases. Please give us at least 24 hours notice if you cannot make it.</p>

        <h2>Emergencies</h2>
        <p>This website is not an emergency service. If your pet is in danger, call <a href="${p.emergencyHref}">${p.emergency}</a> immediately or go to the nearest 24-hour hospital.</p>

        <h2>Medical information</h2>
        <p>Content on this site is general information, not veterinary advice. Every pet is different: bring yours in and we will look at the actual animal, not the website.</p>

        <h2>Shop orders</h2>
        <ul>
          <li>Prices are shown in Pakistani rupees and may change without notice.</li>
          <li>Pickup is free; local delivery costs Rs 250.</li>
          <li>Unopened products can be returned within 30 days with a receipt. Chews are final sale.</li>
          <li>Gift cards are valid for 12 months from purchase and can be used for clinic visits or shop items.</li>
          <li>Orders are confirmed by email. If an item is out of stock we will offer an alternative or refund it.</li>
        </ul>

        <h2>Payments and insurance</h2>
        <p>Clinic services are paid at the time of the visit. We provide itemised invoices for insurance claims, but we are not your insurer and cannot guarantee coverage.</p>

        <h2>Using this site</h2>
        <p>Please do not scrape, disrupt or misuse the site. Content, photography and copy belong to ${p.legalName} unless noted otherwise.</p>

        <h2>Questions</h2>
        <p>Write to <a href="${p.emailHref}">${p.email}</a> or call <a href="${p.phoneHref}">${p.phone}</a>.</p>
      </div>
    </div>
  </div>
  `}var kt=[{num:`01`,title:`Complete multi-page site`,text:`Home, shop, product detail, services, collections, passes, plan your visit, grooming, delivery, gift cards, appointment, membership, journal, journal articles, basket, checkout, saved items, about, contact, FAQ, legal and a real 404 — all designed and connected.`},{num:`02`,title:`Commerce that works`,text:`URL-addressable filters, search and sort, a wishlist drawer and page, a basket drawer and page, quantity controls, 18 products and a validated checkout flow.`},{num:`03`,title:`Built to be found`,text:`Prerendered HTML, per-page metadata, canonical URLs, Open Graph cards, structured data, sitemap and robots.txt.`},{num:`04`,title:`Fast, accessible, offline`,text:`Semantic HTML, WCAG-minded contrast and focus states, reduced-motion support and a service worker that keeps visited pages available.`}];function At(){let e={"@context":`https://schema.org`,"@type":`SoftwareSourceCode`,name:`PawPals Pet Clinic — free website template`,description:`A free, open-source multipage pet clinic and shop website template built with Vite, vanilla JavaScript and PWA.`,codeRepository:p.repo,url:`${p.url}/template`,programmingLanguage:[`JavaScript`,`CSS`,`HTML`],license:`https://opensource.org/license/mit`,author:{"@type":`Person`,name:p.author.name,url:p.author.url},offers:{"@type":`Offer`,price:`0`,priceCurrency:`USD`,availability:`https://schema.org/InStock`}};return`<script type="application/ld+json">${JSON.stringify(e)}<\/script>`}function jt(){return`
  ${R({title:`Free website template`,lede:`PawPals is a complete, open-source multipage website template for a pet clinic or pet shop. Download the source, change the brand and ship it — or tell me what you need and I will build the custom version for you.`,crumbs:[{label:`Template`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">MIT licensed · Vite + vanilla JS · No framework</p>`})}

  <div class="container">
    <div class="template-split">
      <div class="template-preview">
        <img src="${h(`/og-pawpals.png`)}" alt="PawPals website template preview" width="1200" height="630" />
      </div>
      <div class="template-copy">
        <h2>Take the whole site. Make it yours.</h2>
        <p>This is not a screenshot or a one-page starter. It is the full project behind the live PawPals demo: the design system, the shop, the basket, the booking form, the content, the prerender step and the PWA setup.</p>
        <ul class="template-list">
          <li>${s.check} 40+ routes, fully designed and linked</li>
          <li>${s.check} Local-first basket, wishlist, care plan and form queue</li>
          <li>${s.check} SEO metadata, sitemap, robots.txt and structured data</li>
          <li>${s.check} Deployed with GitHub Pages, ready to fork</li>
        </ul>
        <div class="template-actions">
          <a class="btn btn--primary btn--large" href="${p.repoZip}" target="_blank" rel="noopener">Download the source</a>
          <a class="btn btn--ghost" href="${p.repo}" target="_blank" rel="noopener">${s.arrowUpRight} View on GitHub</a>
        </div>
        <p class="template-hint">Free for personal and commercial use under the MIT license. Attribution is appreciated but not required.</p>
      </div>
    </div>

    <section class="section">
      ${z({title:`What is included`,subtitle:`A real project, not a mockup. Every page and flow is implemented.`})}
      <div class="template-features">
        ${kt.map(e=>`<article class="template-feature">
              <span class="template-feature__num" aria-hidden="true">${e.num}</span>
              <h3>${e.title}</h3>
              <p>${e.text}</p>
            </article>`).join(``)}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>Extra artwork</h2>
          <p class="section-head__sub">Gift card and clinic card artwork is included too — repurpose it for print, social or a future service.</p>
        </div>
      </div>
      <div class="template-artwork">
        <div><img src="${h(`/artwork/gift-card.svg`)}" alt="PawPals gift card artwork" width="900" height="900" loading="lazy" /></div>
        <div><img src="${h(`/artwork/puppy-starter.svg`)}" alt="PawPals puppy visit card artwork" width="900" height="900" loading="lazy" /></div>
        <div><img src="${h(`/artwork/dental-plan.svg`)}" alt="PawPals dental plan card artwork" width="900" height="900" loading="lazy" /></div>
      </div>
    </section>

    <section class="section">
      <div class="template-hire">
        <div>
          <span class="care-band__kicker">Need something custom?</span>
          <h2>Make it yours — or have it built for you.</h2>
          <p>If you want a fully customized website, premium design, complete integrations, or want to turn this project into your own product, hire me. I build fast, accessible, search-ready websites for small businesses.</p>
          <p class="template-hire__note">Built by ${p.author.name} · ${p.author.email} · WhatsApp +92 307 6987496</p>
        </div>
        <div class="template-contact">
          <a class="btn btn--primary" href="${p.author.contact}" target="_blank" rel="noopener">Start a project</a>
          <a class="btn btn--ghost" href="${p.author.projects}" target="_blank" rel="noopener">See my projects</a>
          <a class="btn btn--ghost" href="${p.author.emailHref}">Email me</a>
          <a class="btn btn--ghost" href="${p.author.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </section>
  </div>
  ${At()}
  `}var Mt=K.filter(e=>e.type!==`Gift pass`),Nt=[{name:`Essential`,price:2500,summary:`The yearly basics, with a familiar face on call.`,features:[`One wellness exam a year`,`Vaccine and parasite reminders`,`Nurse line during opening hours`,`5% off the shop`]},{name:`Complete`,price:4500,featured:!0,summary:`The one most families choose for everyday care.`,features:[`Two wellness exams a year`,`Core vaccines included`,`Annual dental check`,`10% off the shop & grooming`,`Priority booking`]},{name:`Senior`,price:6500,summary:`More time and more checks for the older companion.`,features:[`Two wellness exams a year`,`Annual senior bloodwork`,`Dental check and home plan`,`15% off the shop`,`Quality-of-life review`]}];function Pt(e){return`<article class="plan-option${e.featured?` plan-option--featured`:``}">
    ${e.featured?`<span class="tag tag--sage">Most popular</span>`:`<span class="plan-option__spacer" aria-hidden="true"></span>`}
    <h3>${e.name}</h3>
    <p class="plan-option__price"><strong>${d(e.price)}</strong><span>/ month</span></p>
    <p class="plan-option__summary">${e.summary}</p>
    <ul>
      ${e.features.map(e=>`<li>${s.check}<span>${e}</span></li>`).join(``)}
    </ul>
    <a class="btn ${e.featured?`btn--primary`:`btn--ghost`}" href="${h(`/contact#book`)}" data-link>Ask about ${e.name}</a>
  </article>`}function Ft(){return`
  ${R({title:`The PawPals care plan`,lede:`A calmer way to pay for the routine care: one monthly plan for the exams, vaccines and small questions in between. No spreadsheets, no surprises at the desk.`,crumbs:[{label:`Care plan`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Illustrative demo plans · Cancel with 30 days’ notice</p>`})}

  <div class="container">
    <div class="membership-hero">
      <div class="membership-hero__copy">
        <span class="care-band__kicker">Membership</span>
        <h2>Care, on a calmer schedule.</h2>
        <p>Most of the care a pet needs is predictable: a yearly exam, a dental check, the next vaccine. The plan spreads that out, keeps the reminders in one place and gives you a direct line to the clinic.</p>
        <ul class="membership-benefits">
          <li>${s.check} One simple monthly payment</li>
          <li>${s.check} The same clinic team, every visit</li>
          <li>${s.check} A clear schedule you can actually keep</li>
        </ul>
        <div class="membership-actions">
          <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Talk to the clinic</a>
          <a class="btn btn--ghost" href="${h(`/contact`)}" data-link>Ask a question</a>
        </div>
      </div>

      ${Me()}
    </div>

    <section class="section">
      ${z({title:`Choose a plan`,subtitle:`Illustrative demo pricing. A real clinic can tailor every plan to its own services.`,id:`plans`})}
      <div class="plan-grid">
        ${Nt.map(Pt).join(``)}
      </div>
      <p class="plan-note">All plans are billed monthly in Pakistani rupees. Unused visits do not roll over. The plan covers routine care, not emergencies or procedures; those are quoted before treatment as usual.</p>
    </section>

    <section class="section section--tight" aria-labelledby="member-passes-heading">
      ${z({title:`The passes behind the plan`,subtitle:`Each routine moment has its own card. Keep the artwork; we keep the record.`,href:`/passes`,label:`All eight passes`,id:`member-passes-heading`})}
      <div class="pass-set pass-set--four">
        ${U(Mt,{compact:!1})}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>Plan questions</h2>
          <p class="section-head__sub">The small print, in the same plain language we use at the desk.</p>
        </div>
      </div>
      <div class="accordion">
        <details>
          <summary>Can I use the plan for grooming and the shop?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
          <p class="accordion__body">Yes. Every plan includes a shop discount, and Complete includes grooming. The discount applies to full-price items and cannot be combined with another offer.</p>
        </details>
        <details>
          <summary>What happens if I miss a visit?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
          <p class="accordion__body">Booked visits can be moved with 24 hours’ notice. Unused visits do not roll into the next year, but we will always help you find a sensible time.</p>
        </details>
        <details>
          <summary>Does the plan cover emergencies?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
          <p class="accordion__body">No. Emergencies and procedures are separate and quoted before treatment. If your pet needs urgent care, call the emergency line rather than waiting for a plan visit.</p>
        </details>
      </div>
    </section>
  </div>

  ${W({title:`Not sure which plan fits?`,text:`Tell us about your pet and we will point you to the simplest option — or tell you that a plan is not worth it.`,primaryHref:`/contact`,primaryLabel:`Ask the clinic`})}
  `}function It(e){let t={"@context":`https://schema.org`,"@type":`Article`,headline:e.title,description:e.excerpt,datePublished:e.dateISO,dateModified:e.dateISO,author:{"@type":`Person`,name:e.author},publisher:{"@type":`Organization`,name:p.legalName,logo:{"@type":`ImageObject`,url:`${p.url}/icon-192.png`}},image:`${p.url}/og-pawpals.png`,mainEntityOfPage:`${p.url}/journal/${e.slug}`};return`<script type="application/ld+json">${JSON.stringify(t)}<\/script>`}function Lt(){let[e,...t]=q;return`
  ${R({title:`The care journal`,lede:`Practical notes from the clinic team: what to look for, what to skip and how to make the everyday care feel a little easier.`,crumbs:[{label:`Journal`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">General information, not veterinary advice.</p>`})}

  <div class="container">
    <a class="journal-feature" href="${h(`/journal/${e.slug}`)}" data-link>
      <div class="journal-feature__media">
        <img src="${h(e.cover)}" alt="${e.coverAlt}" width="1200" height="800" fetchpriority="high" decoding="async" />
      </div>
      <div class="journal-feature__copy">
        <span class="tag tag--sage">Featured · ${e.category}</span>
        <h2>${e.title}</h2>
        <p>${e.excerpt}</p>
        <span class="journal-feature__meta">${e.author} · ${e.date} · ${e.readTime}</span>
        <span class="journal-feature__link">Read the note ${s.arrowRight}</span>
      </div>
    </a>

    <div class="journal-grid journal-grid--two">
      ${t.map(V).join(``)}
    </div>
  </div>

  ${W({title:`A question the journal did not answer?`,text:`Send it to the clinic. A real person reads every message, and the fastest answer is often a short visit.`,primaryHref:`/contact#book`,primaryLabel:`Book a visit`})}
  `}function Rt(e){let t=Re(e.slug);if(!t)return Y();let n=q.filter(e=>e.slug!==t.slug).slice(0,2);return`
  ${R({title:t.title,lede:t.excerpt,crumbs:[{label:`Journal`,href:`/journal`},{label:t.title}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">By ${t.author} · ${t.date} · ${t.readTime}</p>`,variant:`article`})}

  <div class="container">
    <div class="article-cover">
      <img src="${h(t.cover)}" alt="${t.coverAlt}" width="1200" height="800" fetchpriority="high" decoding="async" />
    </div>

    <div class="article-layout">
      <article class="article-body">
        ${t.sections.map((e,n)=>`<section>
              <h2>${e.heading}</h2>
              ${e.paragraphs.map(e=>`<p>${e}</p>`).join(``)}
              ${n===0?`<blockquote class="article-quote">${t.quote}</blockquote>`:``}
            </section>`).join(``)}
        <p class="article-disclaimer">${t.disclaimer}</p>
        <a class="section-head__link" href="${h(`/journal`)}" data-link>Back to the journal ${s.arrowRight}</a>
      </article>

      <aside class="article-side">
        <div class="aside-card">
          <h2>Need a real answer?</h2>
          <p>A short visit is often the fastest way to sort out a worry. Same-day urgent visits are available.</p>
          <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Book a visit</a>
        </div>
        <div class="aside-card">
          <h2>More from the journal</h2>
          <ul class="article-related">
            ${n.map(e=>`<li><a href="${h(`/journal/${e.slug}`)}" data-link>
                  <span class="article-related__thumb"><img src="${h(e.cover)}" alt="" width="1200" height="800" loading="lazy" /></span>
                  <span><strong>${e.title}</strong><small>${e.readTime}</small></span>
                </a></li>`).join(``)}
          </ul>
        </div>
      </aside>
    </div>
  </div>

  <section class="section">
    <div class="container">
      ${z({title:`Keep reading`,subtitle:`A few more notes from the clinic team.`,href:`/journal`,label:`All journal notes`})}
      <div class="journal-grid journal-grid--two">
        ${n.map(V).join(``)}
      </div>
    </div>
  </section>
  ${It(t)}
  `}function zt(){return`<div class="empty-state wishlist-empty">
    ${s.heart}
    <h2>Nothing saved yet</h2>
    <p>Tap the heart on anything you like and it will wait for you here. Saved items live on this device.</p>
    <a class="btn btn--primary" href="${h(`/shop`)}" data-link>Browse the shop</a>
  </div>`}function Bt(){return`
  ${R({title:`Saved items`,lede:`The things you have put aside for later. Saved on this device, ready when you are — no account needed.`,crumbs:[{label:`Saved items`}],aside:`<div id="wishlist-actions" class="wishlist-intro-actions"></div>`})}

  <div class="container">
    <div id="wishlist-page">
      ${zt()}
    </div>
  </div>
  `}function Vt(){let e=document.getElementById(`wishlist-page`),t=document.getElementById(`wishlist-actions`);if(!e)return;function n(){let n=j().map(f).filter(Boolean);if(!n.length){e.innerHTML=zt(),t.innerHTML=`<p class="wishlist-hint">Tap a heart on any product to start a list.</p>`;return}t.innerHTML=`
      <button class="btn btn--primary" type="button" data-wishlist-add-all>Add all to basket</button>
      <button class="btn btn--ghost" type="button" data-wishlist-clear>Clear saved</button>`,e.innerHTML=`<p class="shop-count">${n.length} saved ${n.length===1?`item`:`items`}</p>
      <div class="product-grid">${n.map(B).join(``)}</div>`,ve(e)}e.addEventListener(`click`,e=>{if(e.target.closest(`[data-wishlist-add-all]`)){j().map(f).filter(Boolean).forEach(e=>S(e.slug,1)),r(`Saved items added to your basket`);return}e.target.closest(`[data-wishlist-clear]`)&&(ge(),r(`Saved list cleared`))});let i=M(()=>{if(!e.isConnected){i();return}n()});n()}function Ht(){return`<div class="empty-state">
    <h2>Your basket is empty</h2>
    <p>Add something from the shelf and it will show up here. Pickup at the front desk is free.</p>
    <a class="btn btn--primary" href="${h(`/shop`)}" data-link style="margin-top: 1rem">Browse the shop</a>
  </div>`}function Ut(e){return`<div class="cart-page-line" data-cart-page-line="${e.slug}">
    <a class="cart-page-line__media" href="${h(`/shop/${e.slug}`)}" data-link aria-label="View ${e.product.name}">
      <img src="${h(e.product.image)}" alt="" width="180" height="180" loading="lazy" />
    </a>
    <div class="cart-page-line__copy">
      <a class="cart-page-line__name" href="${h(`/shop/${e.slug}`)}" data-link>${e.product.name}</a>
      <span class="cart-page-line__category">${e.product.categoryLabel}</span>
      <span class="cart-page-line__unit">${d(e.product.price)} each</span>
    </div>
    <div class="cart-page-line__qty">
      <div class="qty-stepper">
        <button type="button" data-cart-page-qty data-delta="-1" aria-label="One fewer ${e.product.name}">-</button>
        <output aria-label="Quantity">${e.qty}</output>
        <button type="button" data-cart-page-qty data-delta="1" aria-label="One more ${e.product.name}">+</button>
      </div>
    </div>
    <span class="cart-page-line__total" data-cart-line-total>${d(e.product.price*e.qty)}</span>
    <button class="cart-line__remove" type="button" data-cart-page-remove>Remove</button>
  </div>`}function Wt(){let e=b(),t=R({title:`Your basket`,lede:`A last look before checkout. Pickup at the front desk is free; local delivery is ${d(p.deliveryFee)} and is chosen at checkout.`,crumbs:[{label:`Basket`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Saved on this device · No account needed</p>`});if(!e.length)return`${t}<div class="container" style="padding-top: 24px">${Ht()}</div>`;let n=e.reduce((e,t)=>e+t.product.price*t.qty,0);return`${t}
  <div class="container">
    <div class="cart-page-layout">
      <div class="cart-page-main">
        <div class="cart-page-head">
          <h2>${e.length} ${e.length===1?`item`:`items`} in your basket</h2>
          <a class="section-head__link" href="${h(`/shop`)}" data-link>Continue shopping ${s.arrowRight}</a>
        </div>
        <div class="cart-page-lines" id="cart-page-lines">
          ${e.map(Ut).join(``)}
        </div>
      </div>

      <aside class="order-summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <div class="order-line"><span>Subtotal</span><span data-cart-subtotal>${d(n)}</span></div>
        <div class="order-line"><span>Delivery</span><span>Calculated at checkout</span></div>
        <div class="order-total"><span>Total</span><span data-cart-total>${d(n)}</span></div>
        <a class="btn btn--primary btn--block" href="${h(`/checkout`)}" data-link>Proceed to checkout</a>
        <p class="field__hint">Pickup is free. Local delivery is ${d(p.deliveryFee)} and is selected at checkout.</p>
      </aside>
    </div>
  </div>`}function Gt(){let e=document.querySelector(`.cart-page-layout`),t=document.getElementById(`cart-page-lines`);if(!e||!t)return;function n(){let n=b();if(!n.length){Je();return}t.innerHTML=n.map(Ut).join(``);let r=n.reduce((e,t)=>e+t.product.price*t.qty,0);e.querySelector(`[data-cart-subtotal]`).textContent=d(r),e.querySelector(`[data-cart-total]`).textContent=d(r),e.querySelector(`.cart-page-head h2`).textContent=`${n.length} ${n.length===1?`item`:`items`} in your basket`}e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-cart-page-qty]`);if(t){let e=t.closest(`[data-cart-page-line]`),n=b().find(t=>t.slug===e.dataset.cartPageLine);n&&C(n.slug,n.qty+Number(t.dataset.delta));return}let n=e.target.closest(`[data-cart-page-remove]`);n&&w(n.closest(`[data-cart-page-line]`).dataset.cartPageLine)});let r=te(()=>{if(!e.isConnected){r();return}n()})}var Kt=[[`Food & treats`,`food`],[`Toys`,`toys`],[`Home & comfort`,`home`],[`Grooming`,`grooming`],[`Walk & travel`,`walk`],[`Health & care`,`care`]];function qt(){return`
  ${R({title:`Collections`,lede:`Shop by the way your pet lives: the soft corners, the long walks, the toys that survive and the small daily rituals. Four edits, one considered shelf.`,crumbs:[{label:`Collections`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">18 essentials · Chosen by the clinic team</p>`})}

  <div class="container">
    <div class="collection-feature">
      <div class="collection-feature__media">
        <img src="${h(`/collections/dogs-cats.webp`)}" alt="A golden retriever and a tabby cat resting together on a cream rug in warm afternoon light" width="900" height="900" fetchpriority="high" decoding="async" />
        <span class="collection-feature__tag">Start here</span>
      </div>
      <div class="collection-feature__copy">
        <span class="care-band__kicker">Dogs &amp; cats</span>
        <h2>Everything for the everyday.</h2>
        <p>Beds, bowls, walk gear and the small things that make a day easier. Every item is chosen by the people who will use it, not by a catalogue.</p>
        <div class="collection-feature__actions">
          <a class="btn btn--primary" href="${h(`/collections/dogs-cats`)}" data-link>Explore the collection</a>
          <a class="btn btn--ghost" href="${h(`/shop`)}" data-link>Shop everything</a>
        </div>
      </div>
    </div>

    <section class="section">
      ${z({title:`Shop by collection`,subtitle:`A smaller, more useful way to browse.`})}
      <div class="collection-grid collection-grid--large">
        ${G.map(H).join(``)}
      </div>
    </section>

    <section class="section section--tight">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>Shop by category</h2>
          <p class="section-head__sub">In a hurry?Go straight to the shelf you need.</p>
        </div>
      </div>
      <div class="collection-categories">
        ${Kt.map(([e,t])=>`<a class="pill" href="${h(`/shop?category=${t}`)}" data-link>${e}</a>`).join(``)}
      </div>
    </section>

    <div class="collection-promo">
      <div>
        <span class="care-band__kicker">A little care, wrapped up</span>
        <h2>Gift cards for the pet people.</h2>
        <p>For a new puppy, a helpful cat sitter or the neighbour who always has a spare treat. Choose an amount and ask at the front desk.</p>
      </div>
      <div class="collection-promo__actions">
        <a class="btn btn--primary" href="${h(`/gift-cards`)}" data-link>Explore gift cards ${s.arrow}</a>
        <a class="btn btn--ghost" href="${h(`/passes`)}" data-link>All passes</a>
      </div>
    </div>
  </div>

  ${W({title:`Not sure where to start?`,text:`Tell us about your pet and we will point you to the few things that actually earn their space.`,primaryHref:`/contact`,primaryLabel:`Ask the clinic`})}
  `}function Jt(e){let t=Ie(e.slug);if(!t)return Y();let n=G.indexOf(t),r=t.productSlugs.map(e=>l.find(t=>t.slug===e)).filter(Boolean),i=G.filter(e=>e.slug!==t.slug);return`
  ${R({title:t.title,lede:t.intro,crumbs:[{label:`Collections`,href:`/collections`},{label:t.title}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">${t.note}</p>`})}

  <div class="container">
    <div class="collection-detail">
      <figure class="collection-detail__media">
        <img src="${h(t.image)}" alt="${t.alt}" width="900" height="900" fetchpriority="high" decoding="async" />
        <figcaption>Collection ${String(n+1).padStart(2,`0`)} · PawPals Islamabad</figcaption>
      </figure>
      <div class="collection-detail__copy">
        <span class="care-band__kicker">The collection note</span>
        <h2>What belongs here.</h2>
        <p>${t.story}</p>
        <ul class="collection-detail__facts">
          <li>${s.check} Chosen and used by the clinic team</li>
          <li>${s.truck} Free pickup · Rs 250 local delivery</li>
          <li>${s.returns} 30-day returns on unopened items</li>
        </ul>
        <div class="collection-detail__actions">
          <a class="btn btn--primary" href="${h(`/shop`)}" data-link>Shop the whole shelf</a>
          ${t.serviceHref?`<a class="btn btn--ghost" href="${h(t.serviceHref)}" data-link>${t.serviceLabel}</a>`:`<a class="btn btn--ghost" href="${h(`/passes`)}" data-link>See the passes ${s.arrow}</a>`}
        </div>
      </div>
    </div>

    <section class="section" aria-labelledby="collection-items-heading">
      ${z({title:`Inside ${t.title.toLowerCase()}`,subtitle:`The pieces that earn their place in this edit.`,href:`/shop`,label:`All 18 products`,id:`collection-items-heading`})}
      <div class="product-grid">
        ${r.map(B).join(``)}
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="more-collections-heading">
      ${z({title:`Keep looking`,subtitle:`Three more ways to browse the shelf.`,href:`/collections`,label:`All collections`,id:`more-collections-heading`})}
      <div class="collection-grid">
        ${i.map(e=>H(e,G.indexOf(e))).join(``)}
      </div>
    </section>
  </div>

  ${W({title:`Not sure which one fits?`,text:`Tell us about your pet and we will point you to the few things that actually earn their space.`,primaryHref:`/contact`,primaryLabel:`Ask the clinic`})}
  `}function Yt(){let e=p.locations[0];return`
  ${R({title:`Plan your visit`,lede:`A first appointment is easier when you know what to expect. Here is the practical side: where to park, what to bring and how we keep the room calm.`,crumbs:[{label:`Plan your visit`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">${e.note}</p>`})}

  <div class="container">
    <div class="visit-page-grid">
      <figure class="visit-page-photo">
        <img src="${h(`/journal/calm-visits.webp`)}" alt="A grey tabby cat resting inside a cream canvas carrier with a knitted blanket in a sunlit clinic waiting room" width="1400" height="800" fetchpriority="high" decoding="async" />
      </figure>
      <div class="visit-page-info">
        <span class="care-band__kicker">The short version</span>
        <h2>${e.line1}.</h2>
        <p>Two spaces directly outside on Street 32, with free street parking nearby. The entrance is step-free and the waiting room has space for large dogs.</p>
        ${Fe()}
        <div class="visit-page-info__actions">
          <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Book a visit</a>
          <a class="btn btn--ghost" href="${e.mapHref}" target="_blank" rel="noopener">Get directions</a>
        </div>
      </div>
    </div>

    <section class="section">
      ${z({title:`What happens on the day`,subtitle:`Four small steps, no surprises.`})}
      ${Pe()}
    </section>

    <section class="section section--tight">
      ${z({title:`What to bring`,subtitle:`A little preparation makes the appointment smoother for everyone.`})}
      <div class="visit-bring-grid">
        <article class="visit-bring">
          <span class="visit-bring__icon">${s.check}</span>
          <h3>Records and medication</h3>
          <p>Any previous notes, vaccination history or medication. A photo of the labels is fine if the bottles are heavy.</p>
        </article>
        <article class="visit-bring">
          <span class="visit-bring__icon">${s.paw}</span>
          <h3>A carrier, lead or both</h3>
          <p>Something familiar and secure. A light towel over the carrier makes the waiting room quieter for cats.</p>
        </article>
        <article class="visit-bring">
          <span class="visit-bring__icon">${s.heart}</span>
          <h3>The treat they love</h3>
          <p>A favourite blanket and a small, high-value treat. If your pet is nervous, tell us when you book so we can plan the room.</p>
        </article>
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="locations-heading">
      ${z({title:`Two doors, both yours`,subtitle:`The clinic and shop are in Islamabad. The grooming studio is in Karachi.`,id:`locations-heading`})}
      <div class="location-grid">
        ${p.locations.map(e=>`<article class="location-card">
              <div class="location-card__copy">
                <span class="care-band__kicker">${e.label}</span>
                <h2>${e.name}</h2>
                <p>${e.line1}<br />${e.line2}</p>
                <p><a href="${e.phoneHref}">${e.phone}</a></p>
                <p class="location-card__note">${e.note}</p>
                <a class="section-head__link" href="${e.mapHref}" target="_blank" rel="noopener">Open in Google Maps ${s.arrow}</a>
              </div>
              <div class="map-frame location-card__map">
                <iframe
                  src="${e.mapEmbed}"
                  title="Google map showing ${e.name}"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen
                ></iframe>
              </div>
            </article>`).join(``)}
      </div>
    </section>
  </div>

  ${W({title:`Ready when your pet is.`,text:`Book online in under a minute, or call and we will find you a quiet slot.`})}
  `}var Xt=[`oatmeal-shampoo`,`bristle-brush`,`dental-kit`].map(e=>l.find(t=>t.slug===e)).filter(Boolean),Zt=[{name:`Bath & brush`,note:`Warm bath, coat-appropriate shampoo and a proper dry`,price:`from ${d(6500)}`},{name:`Nail trim`,note:`Quick, calm trims with treats and no wrestling`,price:d(2200)},{name:`Ear clean`,note:`Gentle clean and a check for irritation`,price:d(1800)},{name:`De-shed treatment`,note:`For the coats that are already everywhere`,price:`from ${d(8e3)}`},{name:`Full groom`,note:`Bath, trim, nails and ears with a style note`,price:`from ${d(11e3)}`},{name:`Puppy first groom`,note:`A short, positive introduction to the table`,price:d(5e3)}];function Qt(){return`
  ${R({title:`Grooming & care`,lede:`A proper groom is a health check in disguise. We take our time, use gentle products and send you home with a routine that actually works on your pet.`,crumbs:[{label:`Grooming & care`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Calm handling · Coat-specific products · Demo prices</p>`})}

  <div class="container">
    <div class="grooming-hero">
      <div class="grooming-hero__copy">
        <span class="care-band__kicker">The grooming menu</span>
        <h2>Good hands, gentle products.</h2>
        <p>Every appointment starts with a quick look at the coat and skin, then a plan that suits the pet in front of us. If something needs a vet, we will tell you.</p>
        <ul class="grooming-menu">
          ${Zt.map(e=>`<li><span><strong>${e.name}</strong><small>${e.note}</small></span><span class="grooming-menu__price">${e.price}</span></li>`).join(``)}
        </ul>
        <div class="grooming-hero__actions">
          <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Book a groom</a>
          <a class="btn btn--ghost" href="${h(`/services#grooming`)}" data-link>All services</a>
        </div>
        <p class="field__hint">Demo prices. Confirm the final quote when you book. <a href="${h(`/passes`)}" data-link>See the clinic passes</a>.</p>
      </div>
      <div class="grooming-collage">
        <div class="grooming-collage__tall">
          <img src="${h(`/collections/grooming-hero.webp`)}" alt="A groomer gently towel-drying a small cream dog on a wooden grooming table" width="900" height="1158" loading="lazy" />
        </div>
        <div class="grooming-collage__small">
          <img src="${h(`/collections/grooming-care.webp`)}" alt="A cream terrier being brushed on a wooden grooming table" width="900" height="900" loading="lazy" />
        </div>
        <span class="grooming-collage__tag">Coat care, not a conveyor belt</span>
      </div>
    </div>

    <section class="section">
      ${z({title:`Take the routine home`,subtitle:`The same gentle products we reach for in the clinic.`,href:`/shop?category=grooming`,label:`Shop grooming`})}
      <div class="shelf-grid">
        ${Xt.map(B).join(``)}
      </div>
    </section>

    <section class="section section--tight">
      <div class="grooming-quote">
        <img src="${h(`/journal/grooming.webp`)}" alt="A small dog being gently brushed on a cream towel" width="1200" height="780" loading="lazy" />
        <div class="grooming-quote__card">
          <span class="tag tag--sage">From the journal</span>
          <h2>Grooming is a health check in disguise.</h2>
          <p>Lumps, sore ears and skin changes are easier to find with your hands in the coat every week.</p>
          <a class="section-head__link" href="${h(`/journal/grooming`)}" data-link>Read the note ${s.arrow}</a>
        </div>
      </div>
    </section>
  </div>

  ${W({title:`A calmer groom starts here.`,text:`Tell us what your pet tolerates, what they hate and the treat that changes everything.`,primaryHref:`/contact#book`,primaryLabel:`Book a groom`})}
  `}var $t=d(p.deliveryFee),en=[{icon:s.basket,title:`Pickup at the clinic`,price:`Free`,text:`Ready at the front desk, usually within a few hours. We will email you when it is packed.`},{icon:s.truck,title:`Local delivery`,price:$t,text:`Same-day around Islamabad for orders placed before noon. We will text before we arrive.`},{icon:s.returns,title:`30-day returns`,price:`Easy`,text:`Unopened products can come back within 30 days with a receipt. Chews and gift cards are final sale.`}];function tn(){return`
  ${R({title:`Delivery & returns`,lede:`A small shelf should be easy to get home. Pick up at the desk, have it delivered locally, or bring it back if it is not right.`,crumbs:[{label:`Delivery & returns`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Free pickup · ${$t} local delivery · 30-day returns</p>`})}

  <div class="container">
    <div class="delivery-options">
      ${en.map(e=>`<article class="delivery-option">
            <span class="delivery-option__icon">${e.icon}</span>
            <span class="delivery-option__price">${e.price}</span>
            <h2>${e.title}</h2>
            <p>${e.text}</p>
          </article>`).join(``)}
    </div>

    <section class="section">
      ${z({title:`From basket to doorstep`,subtitle:`Three steps, no mystery.`})}
      <ol class="delivery-steps">
        <li><span aria-hidden="true">01</span><h3>Order before noon</h3><p>Place your order online and choose pickup or local delivery at checkout.</p></li>
        <li><span aria-hidden="true">02</span><h3>We pack it</h3><p>The clinic team checks the order, packs it carefully and emails you when it is ready.</p></li>
        <li><span aria-hidden="true">03</span><h3>Pick it up or stay in</h3><p>Collect at the front desk, or let us bring it to your door around Islamabad.</p></li>
      </ol>
    </section>

    <section class="section section--tight">
      <div class="delivery-faq">
        <div>
          <span class="care-band__kicker">The small print</span>
          <h2>Delivery questions</h2>
          <p>If something is not here, call the clinic. A real person will answer during opening hours.</p>
          <a class="section-head__link" href="${h(`/contact`)}" data-link>Contact the clinic ${s.arrow}</a>
        </div>
        <div class="accordion">
          <details>
            <summary>How fast is local delivery?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">Orders placed before noon are usually delivered the same day around Islamabad. Orders after noon go out the next working day.</p>
          </details>
          <details>
            <summary>Can I collect after hours?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">The front desk is open Monday to Friday 8:00–18:00 and Saturday 9:00–14:00. If you cannot make those hours, call us and we will find a sensible arrangement.</p>
          </details>
          <details>
            <summary>What can I return?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">Unopened products can be returned within 30 days with a receipt. Chews and gift cards are final sale. Anything faulty is replaced regardless.</p>
          </details>
          <details>
            <summary>Do you deliver outside Islamabad?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
            <p class="accordion__body">Local delivery covers F-7, F-6, F-8, Blue Area and the nearby sectors. For further afield, choose pickup or call and we will help you arrange a courier.</p>
          </details>
        </div>
      </div>
    </section>
  </div>

  ${W({title:`Need it today?`,text:`Call the clinic and we will check what is on the shelf before you order.`,primaryHref:`/shop`,primaryLabel:`Back to the shop`,secondaryHref:`/contact`,secondaryLabel:`Call the clinic`})}
  `}var nn=[{amount:d(5e3),image:`/artwork/gift-card.svg`,note:`A small thank you`},{amount:d(1e4),image:`/artwork/gift-card-50.svg`,note:`A useful upgrade`},{amount:d(2e4),image:`/artwork/gift-card-100.svg`,note:`A very good year`}];function rn(){return`
  ${R({title:`Gift cards`,lede:`For the new puppy, the cat sitter who went above and beyond, or anyone whose pet deserves a small upgrade. A PawPals gift card works for clinic visits and everything on the shelf.`,crumbs:[{label:`Gift cards`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Valid for 12 months · Clinic &amp; shop · Ask at the front desk</p>`})}

  <div class="container">
    <div class="gift-hero">
      <div class="gift-hero__visual">
        <img src="${h(`/artwork/gift-card.svg`)}" alt="PawPals cream and black gift card artwork" width="900" height="900" fetchpriority="high" />
        <span class="gift-hero__tag">A little care, wrapped up</span>
      </div>
      <div class="gift-hero__copy">
        <span class="care-band__kicker">The gift of care</span>
        <h2>Good for every paw.</h2>
        <p>Choose an amount, and we will prepare a printed card at the front desk or send a digital card by email. No online payment needed — the clinic team will arrange it with you.</p>
        <div class="gift-hero__actions">
          <a class="btn btn--primary" href="${h(`/contact`)}" data-link>Ask about a gift card</a>
          <a class="btn btn--ghost" href="${p.emailHref}">Email the clinic</a>
        </div>
      </div>
    </div>

    <section class="section">
      ${z({title:`Choose an amount`,subtitle:`Three easy starting points. We can also arrange a custom amount at the desk.`})}
      <div class="gift-amounts">
        ${nn.map(e=>`<article class="gift-amount">
              <div class="gift-amount__media"><img src="${h(e.image)}" alt="PawPals ${e.amount} gift card artwork" width="900" height="900" loading="lazy" /></div>
              <div class="gift-amount__body">
                <span class="gift-amount__note">${e.note}</span>
                <h3>${e.amount}</h3>
                <a class="section-head__link" href="${h(`/contact`)}" data-link>Ask about ${e.amount} ${s.arrow}</a>
              </div>
            </article>`).join(``)}
      </div>
    </section>

    <section class="section section--tight">
      ${z({title:`How it works`,subtitle:`Simple, human and arranged by the clinic team.`,href:`/passes`,label:`See all eight passes`})}
      <div class="gift-steps">
        <div><span aria-hidden="true">01</span><h3>Choose an amount</h3><p>Pick ${d(5e3)}, ${d(1e4)}, ${d(2e4)} or ask for a custom amount.</p></div>
        <div><span aria-hidden="true">02</span><h3>Tell us who it is for</h3><p>We will prepare a printed card or email a digital one.</p></div>
        <div><span aria-hidden="true">03</span><h3>Use it in clinic or shop</h3><p>Valid for 12 months for visits, grooming and the shelf.</p></div>
      </div>
    </section>
  </div>

  ${W({title:`A gift that knows their name.`,text:`Not sure which amount?Tell us about the pet and we will suggest something useful.`,primaryHref:`/contact`,primaryLabel:`Ask the clinic`})}
  `}var an=[{phase:`Choose`,title:`Choose the pass`,text:`Every pass is a small, clear permission: a first visit, a dental check, a walk session or a gift for someone else.`},{phase:`Book`,title:`Book it in`,text:`Call, message or use the booking page. The team confirms the time and tells you what to bring, if anything.`},{phase:`Keep`,title:`Keep the card`,text:`The artwork is yours. Keep it on the fridge, in a wallet or in the Notes app — the clinic keeps the real record.`}];function on(){return`
  ${R({title:`Passes & cards`,lede:`Eight small permissions for a calmer year: a puppy’s first visit, a dental check, senior care, a walk session and three gift cards. Illustrated, numbered and made to be kept.`,crumbs:[{label:`Passes & cards`}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">8 illustrated passes · Clinic, shop &amp; gifts</p>`})}

  <div class="container">
    <div class="pass-feature">
      <div class="pass-feature__art">
        <img src="${h(`/artwork/pass-collection.svg`)}" alt="PawPals pass collection artwork showing all eight numbered clinic and gift passes" width="1000" height="1000" fetchpriority="high" decoding="async" />
        <span class="pass-feature__stamp">8<br />PASSES</span>
      </div>
      <div class="pass-feature__copy">
        <span class="care-band__kicker">The pass collection</span>
        <h2>Eight small permissions.</h2>
        <p>A pass is not a loyalty scheme or a discount card. It is a simple way to say what is covered, what happens next and who it is for. The set covers the first year, the senior years and the everyday walk in between.</p>
        <ul class="pass-feature__list">
          <li>${s.check} Four clinic passes</li>
          <li>${s.check} One outdoor training pass</li>
          <li>${s.check} Three gift cards</li>
        </ul>
        <div class="pass-feature__actions">
          <a class="btn btn--primary" href="${h(`/contact#book`)}" data-link>Book a visit</a>
          <a class="btn btn--ghost" href="${h(`/gift-cards`)}" data-link>Gift cards</a>
        </div>
      </div>
    </div>

    <section class="section" aria-labelledby="pass-set-heading">
      ${z({title:`The full set`,subtitle:`Eight pieces of artwork, eight useful things to book or give.`,id:`pass-set-heading`})}
      <div class="pass-set">
        ${U(K,{compact:!1})}
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="pass-how-heading">
      ${z({title:`How a pass works`,subtitle:`No app, no barcode and no small print on the back.`,id:`pass-how-heading`})}
      <div class="pass-route">
        <div class="pass-route__head">
          <span>How a pass works</span>
          <span>Three small steps</span>
        </div>
        <ol class="pass-steps">
          ${an.map((e,t)=>`<li>
                <span class="pass-steps__num" aria-hidden="true">0${t+1}</span>
                <span class="pass-steps__phase">${e.phase}</span>
                <h3>${e.title}</h3>
                <p>${e.text}</p>
              </li>`).join(``)}
        </ol>
        <div class="pass-route__foot">
          <span>Start: choose a pass</span>
          <span>End: a confirmed visit</span>
        </div>
      </div>
      <p class="pass-note">Illustrative demo artwork. Passes, prices and availability are arranged by the clinic team; they are not sold online.</p>
    </section>
  </div>

  ${W({title:`Start with the first one.`,text:`The puppy visit is the easiest place to begin — or ask us which pass suits the year ahead.`,primaryHref:`/contact#book`,primaryLabel:`Book a visit`,secondaryHref:`/contact`,secondaryLabel:`Ask the clinic`})}
  `}function sn(e){let t=Le(e.slug);if(!t)return Y();let n=typeof t.price==`number`?d(t.price):t.price,r=K.filter(e=>e.slug!==t.slug).slice(0,3);return`
  ${R({title:t.title,lede:t.note,crumbs:[{label:`Passes & cards`,href:`/passes`},{label:t.title}],aside:`<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">${t.code} · ${t.type} · ${t.duration}</p>`})}

  <div class="container">
    <div class="pass-detail">
      <figure class="pass-detail__art">
        <img src="${h(t.image)}" alt="${t.alt}" width="1000" height="1000" fetchpriority="high" decoding="async" />
        <figcaption>${t.code}<br />PAWPALS</figcaption>
      </figure>
      <div class="pass-detail__copy">
        <span class="care-band__kicker">${t.type}</span>
        <h2>${t.service}</h2>
        <p>${t.description}</p>
        <ul class="pass-detail__includes">
          ${t.includes.map(e=>`<li>${s.check}<span>${e}</span></li>`).join(``)}
        </ul>
        <div class="pass-detail__meta">
          <span><strong>${n}</strong><small>${t.type===`Gift pass`?`Gift value`:`Demo price`}</small></span>
          <span><strong>${t.duration}</strong><small>${t.type===`Gift pass`?`Validity`:`Appointment`}</small></span>
        </div>
        <div class="pass-detail__actions">
          <a class="btn btn--primary" href="${h(t.cta.href)}" data-link>${t.cta.label}</a>
          <a class="btn btn--ghost" href="${h(t.type===`Gift pass`?`/gift-cards`:`/services`)}" data-link>${t.type===`Gift pass`?`Gift card details`:`All services`}</a>
        </div>
        <p class="field__hint">Demo pass. The clinic confirms availability, final price and what is included before anything is booked or paid.</p>
      </div>
    </div>

    <section class="section section--tight" aria-labelledby="related-passes-heading">
      ${z({title:`Other passes`,subtitle:`Three more small permissions from the collection.`,href:`/passes`,label:`All eight passes`,id:`related-passes-heading`})}
      ${U(r,{compact:!0})}
    </section>
  </div>

  ${W({title:`Start with the right one.`,text:`Tell us what your pet needs this year and we will point you to the simplest pass — or tell you that a pass is not worth it.`,primaryHref:`/contact`,primaryLabel:`Ask the clinic`,secondaryHref:`/passes`,secondaryLabel:`Browse all passes`})}
  `}var cn=[{path:`/`,view:et,mount:tt,meta:{title:`Free pet clinic & shop website template`,description:`Free, open-source multipage pet clinic & shop website template built with Vite, vanilla JavaScript and PWA. Live demo, source download and custom development.`}},{path:`/services`,view:rt,meta:{title:`Services`,description:`Wellness, dental, senior, training and gifting services at PawPals, each with an illustrated pass and a clear price.`}},{path:`/shop`,view:it,mount:at,meta:{title:`Shop`,description:`A curated shelf of 18 beds, bowls, toys, food, grooming, walk gear and daily care, chosen by the PawPals clinic team.`}},{path:`/shop/:slug`,view:st,mount:ct,meta:e=>{let t=f(e.slug);return t?{title:t.name,description:t.blurb}:{title:`Product not found`,description:`That product is no longer on the shelf.`,noindex:!0}}},{path:`/cart`,view:Wt,mount:Gt,meta:{title:`Your basket`,description:`A last look at your PawPals basket before checkout.`,noindex:!0}},{path:`/wishlist`,view:Bt,mount:Vt,meta:{title:`Saved items`,description:`The PawPals products you have saved on this device.`,noindex:!0}},{path:`/membership`,view:Ft,meta:{title:`The PawPals care plan`,description:`A monthly care plan for routine exams, vaccines, dental checks and everyday advice from the PawPals clinic team.`}},{path:`/collections`,view:qt,meta:{title:`Collections`,description:`Shop PawPals by collection: dogs and cats, toys and play, home and comfort, grooming and care. A considered shelf for every day.`}},{path:`/collections/:slug`,view:Jt,meta:e=>{let t=Ie(e.slug);return t?{title:t.title,description:t.intro}:{title:`Collection not found`,description:`That collection is no longer on the shelf.`,noindex:!0}}},{path:`/visit`,view:Yt,meta:{title:`Plan your visit`,description:`What to expect at a PawPals appointment: parking, accessibility, what to bring and how we keep the room calm.`}},{path:`/grooming`,view:Qt,meta:{title:`Grooming & care`,description:`Gentle grooming at PawPals: baths, brush-outs, nail trims, de-shedding and coat care, plus the products we use at home.`}},{path:`/delivery`,view:tn,meta:{title:`Delivery & returns`,description:`PawPals pickup, local delivery and returns: free clinic pickup, Rs 250 local delivery around Islamabad and 30-day returns.`}},{path:`/gift-cards`,view:rn,meta:{title:`Gift cards`,description:`PawPals gift cards for clinic visits, grooming and the shop. Choose Rs 5,000, Rs 10,000, Rs 20,000 or a custom amount at the front desk.`}},{path:`/passes`,view:on,meta:{title:`Passes & cards`,description:`Eight illustrated PawPals passes: puppy first visit, dental care, senior wellness, walk and train, annual wellness, and three gift cards.`}},{path:`/passes/:slug`,view:sn,meta:e=>{let t=Le(e.slug);return t?{title:t.title,description:t.note}:{title:`Pass not found`,description:`That pass is no longer in the collection.`,noindex:!0}}},{path:`/journal`,view:Lt,meta:{title:`The care journal`,description:`Practical pet-care notes from the PawPals clinic team: first visits, dental care, calmer appointments and everyday prevention.`}},{path:`/journal/:slug`,view:Rt,meta:e=>{let t=Re(e.slug);return t?{title:t.title,description:t.excerpt}:{title:`Journal note not found`,description:`That note is not in the journal.`,noindex:!0}}},{path:`/appointment`,view:yt,mount:bt,meta:{title:`Book a visit`,description:`Request an appointment at PawPals and find the clinic, hours and contact details on the same page.`,noindex:!0}},{path:`/about`,view:lt,meta:{title:`About the clinic`,description:`The people, values and clinic cat behind PawPals Pet Clinic in Islamabad.`}},{path:`/contact`,view:yt,mount:bt,meta:{title:`Book a visit & contact`,description:`Request an appointment, send a message, or find PawPals in F-7/1, Islamabad and the Karachi grooming studio.`}},{path:`/faq`,view:St,meta:{title:`Good questions`,description:`Answers to the questions pet owners ask most about visiting, care and the shop.`}},{path:`/checkout`,view:Tt,mount:Et,meta:{title:`Checkout`,description:`Review your basket and place a pickup or delivery order.`,noindex:!0}},{path:`/privacy`,view:Dt,meta:{title:`Privacy policy`,description:`What this website stores, and how PawPals handles your details.`}},{path:`/terms`,view:Ot,meta:{title:`Terms of use`,description:`Appointments, shop orders, payments and the fine print for PawPals Pet Clinic.`}},{path:`/template`,view:jt,meta:{title:`Free website template download`,description:`Download PawPals, a free open-source multipage pet clinic and shop website template built with Vite, vanilla JavaScript and PWA. Hire Jawad Iftikhar for a custom build.`}},{path:`*`,view:Y,meta:{title:`Page not found`,description:`That page wandered off. Head back home or browse the clinic.`,noindex:!0}}];function ln(e){for(let t of cn){if(t.path===`*`)continue;let n=t.path.split(`/`).filter(Boolean),r=e.split(`/`).filter(Boolean);if(n.length!==r.length)continue;let i={},a=!0;for(let e=0;e<n.length;e+=1){let t=n[e];if(t.startsWith(`:`))i[t.slice(1)]=decodeURIComponent(r[e]);else if(t!==r[e]){a=!1;break}}if(a)return{route:t,params:i}}return{route:cn.find(e=>e.path===`*`),params:{}}}var un=`/PawPals/`;function Q(e){let t=e,n=un.replace(/\/$/,``);return n&&t.startsWith(n)&&(t=t.slice(n.length)||`/`),t=t.replace(/\/+$/,``),t||`/`}function dn(e){let t=un.replace(/\/$/,``);return e===`/`?`${t}/`:`${t}${e}`}function fn(e){document.querySelectorAll(`[data-link]`).forEach(t=>{if(t.closest(`.breadcrumb`))return;let n=new URL(t.href,window.location.origin),r=Q(n.pathname),i;i=n.search?e===r&&window.location.search===n.search:r===`/`?e===`/`:e===r||e.startsWith(`${r}/`),i?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}var pn=!0;function $({scroll:e=!1}={}){let t=document.querySelector(`#app`);if(!t)return;let n=Q(window.location.pathname),{route:r,params:i}=ln(n);if(r){if(t.innerHTML=r.view(i),Oe({...typeof r.meta==`function`?r.meta(i):r.meta,path:n}),fn(n),r.mount&&r.mount(i),Ae(t),document.dispatchEvent(new CustomEvent(`route:rendered`,{detail:{path:n,params:i}})),e){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;window.scrollTo({top:0,behavior:e?`auto`:`instant`})}if(!pn){let e=t.querySelector(`h1`);e&&(e.setAttribute(`tabindex`,`-1`),e.focus({preventScroll:!0}))}pn=!1}}function mn(e){let t=dn(e);t!==window.location.pathname&&(window.history.pushState({},``,t),$({scroll:!0}))}function hn(){document.addEventListener(`click`,e=>{let t=e.target.closest(`a[data-link]`);if(!t||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||t.target===`_blank`)return;e.preventDefault();let n=new URL(t.href,window.location.origin),r=Q(n.pathname);if(mn(r),n.hash){let e=document.getElementById(decodeURIComponent(n.hash.slice(1)));if(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollIntoView({behavior:t?`auto`:`smooth`,block:`start`}),window.history.replaceState({},``,`${dn(r)}${n.hash}`)}}})}function gn(){hn(),window.addEventListener(`popstate`,()=>$()),window.addEventListener(`app:navigate`,e=>mn(e.detail)),window.addEventListener(`app:refresh`,()=>$()),$()}e(),ue(),ye(),Te(),Ee(),a(),De(),gn();