/* ============================================================
   SETTINGS: the part you normally edit.
   See README.txt for a step-by-step guide.
   ============================================================ */
const CFG={
  name:"Royal Walking Woods (Pvt) Ltd",
  wa:"94771284760",        // WhatsApp number for orders: country code, no + and no spaces
  popupDelay:3500,         // milliseconds before the welcome offer pops up
  // !!! IMPORTANT: add your real bank details on the next line BEFORE going live.
  // Customers who choose "Bank deposit" will see exactly this text.
  bank:"Bank: [ADD BANK] · Branch: Warakapola · Account name: Royal Walking Woods (Pvt) Ltd · Account no: [ADD ACCOUNT NO]"
};
const COLORS={
  natural:{n:"Natural",si:"ස්වාභාවික",c:"#b98a55"},
  mahogany:{n:"Mahogany Brown",si:"මහෝගනි දුඹුරු",c:"#8d3a28"},
  ebony:{n:"Ebony Black",si:"එබනි කළු",c:"#3a2c22"}
};
/* ------------------------------------------------------------
   PRODUCTS. One block { ... } per product. Fields:
   id              short unique code, no spaces (do not change after going live)
   type            "stick" (has 3 finishes) or "pooja"
   name            English name            nameSi          Sinhala name
   description     English description     descriptionSi   Sinhala description
   price           selling price for one piece, in rupees (numbers only, no commas)
   oldPrice        crossed-out "usual price" shown beside the price. Use 0 to hide it
   discountBadge   English badge on the product, for example "Up to 50% OFF". Use "" for no badge
   discountBadgeSi the same badge in Sinhala, for example "50% දක්වා වට්ටම්"
   image           ONE photo, for example "images/my-photo.jpg". Leave "" to show the drawn illustration
   finishImages    optional: one photo per finish { natural:"..", mahogany:"..", ebony:".." }. Use {} for none
   galleryImages   optional: extra photos shown as small thumbnails. Use [] for none
   multiply        true if the photo has a plain WHITE background (the white blends into the box)
   cover           true if the photo should fill the whole box (photos with a full background)
   If a photo file name is wrong or missing, the drawn illustration shows instead.
   ------------------------------------------------------------ */
const P=[
 {
  id:"derby", type:"stick",
  name:"Derby Handle", nameSi:"ඩර්බි මිට හැරමිටිය",
  description:"Smooth derby handle, shaped to sit comfortably in the hand.",
  descriptionSi:"අතට සුවපහසු ලෙස හැඩගැන්වූ සුමට ඩර්බි මිටක්.",
  price:1250, oldPrice:1800,
  discountBadge:"Up to 50% OFF", discountBadgeSi:"50% දක්වා වට්ටම්",
  image:"images/stick-clean-1.jpg",
  finishImages:{natural:"images/stick-clean-1.jpg", mahogany:"images/stick-clean-1-mahogany.png", ebony:"images/stick-clean-1-ebony.png"},
  galleryImages:["images/stick-clean-2.jpg","images/stick-collage.jpg"],
  multiply:true, cover:false
 },
 {
  id:"crook", type:"stick",
  name:"Classic Crook", nameSi:"සාම්ප්‍රදායික වක් මිට",
  description:"The traditional curved handle. Hooks over an arm or chair.",
  descriptionSi:"වක් වූ සාම්ප්‍රදායික මිටක්. අතක හෝ පුටුවක එල්ලා තැබීමට පහසුයි.",
  price:1250, oldPrice:1800,
  discountBadge:"Up to 50% OFF", discountBadgeSi:"50% දක්වා වට්ටම්",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"knob", type:"stick",
  name:"Round Knob", nameSi:"වටකුරු මිට",
  description:"A smooth round top that sits in the palm.",
  descriptionSi:"අල්ලට ගැළපෙන සුමට වටකුරු මිටක්.",
  price:1250, oldPrice:1800,
  discountBadge:"Up to 50% OFF", discountBadgeSi:"50% දක්වා වට්ටම්",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"t", type:"stick",
  name:"T-Grip", nameSi:"ටී හැඩැති මිට",
  description:"A flat cross handle that spreads weight across the hand.",
  descriptionSi:"බර අත පුරා සමව බෙදා හරින පැතලි හරස් මිටක්.",
  price:1250, oldPrice:1800,
  discountBadge:"Up to 50% OFF", discountBadgeSi:"50% දක්වා වට්ටම්",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"slant", type:"stick",
  name:"Slant Grip", nameSi:"ඇල මිට",
  description:"An angled handle that keeps the wrist straight.",
  descriptionSi:"මැණික් කටුව සෘජුව තබා ගැනීමට උදව් වන ඇල මිටක්.",
  price:1250, oldPrice:1800,
  discountBadge:"Up to 50% OFF", discountBadgeSi:"50% දක්වා වට්ටම්",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"ring", type:"stick",
  name:"Ring Top", nameSi:"මුදු මිට",
  description:"A loop handle you can hang up or hold with two fingers.",
  descriptionSi:"එල්ලා තැබීමට හෝ ඇඟිලි දෙකකින් අල්ලා ගැනීමට හැකි වළල්ලක් වැනි මිටක්.",
  price:1250, oldPrice:1800,
  discountBadge:"Up to 50% OFF", discountBadgeSi:"50% දක්වා වට්ටම්",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"fan", type:"pooja",
  name:"Wataapatha", nameSi:"වටාපත",
  description:"Palm-leaf fan with a turned wooden handle.",
  descriptionSi:"කැරකවා සකස් කළ ලී මිටක් සහිත තල් පත්‍ර වටාපතක්.",
  price:650, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"images/fan-natural.jpg", finishImages:{}, galleryImages:[], multiply:false, cover:true
 },
 {
  id:"fan2", type:"pooja",
  name:"Decorated Wataapatha", nameSi:"අලංකාර වටාපත",
  description:"Palm fan with gold trim and a fabric-wrapped handle.",
  descriptionSi:"රන්වන් දාරයක් සහ රෙදි ඔතා ඇති මිටක් සහිත වටාපතක්.",
  price:1200, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"images/fan-gold.jpg", finishImages:{}, galleryImages:[], multiply:true, cover:false
 },
 {
  id:"cloth", type:"pooja",
  name:"Yellow Pooja Cloth", nameSi:"කහ පැහැති පූජා රෙදි කඩ",
  description:"Yellow sequin cloth with a fringed edge.",
  descriptionSi:"දිලිසෙන කුඩා පුල්ලි සහ දාර සහිත කහ පැහැති රෙදි කඩක්.",
  price:450, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"images/cloth.jpg", finishImages:{}, galleryImages:[], multiply:true, cover:false
 },
 {
  id:"pack", type:"pooja",
  name:"Atapirikara Pooja Pack", nameSi:"අටපිරිකර පූජා පැකේජය",
  description:"Wrapped pooja pack, ready to offer.",
  descriptionSi:"පූජා කිරීමට සූදානම් කර ඔතා ඇති පැකේජයක්.",
  price:2500, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"images/pack.jpg", finishImages:{}, galleryImages:[], multiply:true, cover:false
 },
 {
  id:"tray", type:"pooja",
  name:"Pooja Flower Tray", nameSi:"පූජා මල් තැටිය",
  description:"Footed wooden tray for flowers and offerings.",
  descriptionSi:"මල් සහ පූජා ද්‍රව්‍ය තැබීමට පාද සහිත ලී තැටියක්.",
  price:2500, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"lamp", type:"pooja",
  name:"Oil Lamp Stand", nameSi:"ලී පහන් ස්ථාවරය",
  description:"Tall wooden stand with a lamp bowl on top.",
  descriptionSi:"මුදුනේ පහන් බඳුනක් සහිත උස ලී ස්ථාවරයක්.",
  price:4800, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"incense", type:"pooja",
  name:"Incense Holder", nameSi:"සුවඳ දුම් කූරු රඳවනය",
  description:"Long wooden holder for incense sticks.",
  descriptionSi:"සුවඳ දුම් කූරු සිටුවීමට දිගු ලී රඳවනයක්.",
  price:950, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"bowls", type:"pooja",
  name:"Offering Bowl Set", nameSi:"පූජා පාත්‍ර කට්ටලය",
  description:"Set of three wooden bowls for offerings.",
  descriptionSi:"පූජා ද්‍රව්‍ය තැබීමට ලී පාත්‍ර තුනකින් යුත් කට්ටලයක්.",
  price:2200, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"bell", type:"pooja",
  name:"Bell Stand", nameSi:"සීනු රාමුව",
  description:"Wooden frame with a hanging pooja bell.",
  descriptionSi:"පූජා සීනුවක් එල්ලා ඇති ලී රාමුවක්.",
  price:3600, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 },
 {
  id:"rest", type:"pooja",
  name:"Book Rest", nameSi:"පොත් රඳවනය",
  description:"Folding wooden rest for books and prayer texts.",
  descriptionSi:"පොත් සහ ධර්ම ග්‍රන්ථ තැබීමට නැවිය හැකි ලී රඳවනයක්.",
  price:1800, oldPrice:0,
  discountBadge:"", discountBadgeSi:"",
  image:"", finishImages:{}, galleryImages:[], multiply:false, cover:false
 }
];
/* ============================================================
   SINHALA TRANSLATIONS. Left side = English text exactly as written
   in the page or code, right side = Sinhala. {words in braces} are filled in automatically.
   ============================================================ */
const SI={
"Royal Walking Woods | Wooden Walking Sticks and Pooja Items, Warakapola":"රෝයල් වෝකින් වුඩ්ස් | ලී හැරමිටි සහ පූජා භාණ්ඩ, වරකාපොල",
"Shop | Royal Walking Woods":"වෙළඳසැල | රෝයල් වෝකින් වුඩ්ස්",
"About us | Royal Walking Woods":"අප ගැන | රෝයල් වෝකින් වුඩ්ස්",
"Contact | Royal Walking Woods":"සම්බන්ධ වන්න | රෝයල් වෝකින් වුඩ්ස්",
"Royal Walking Woods":"රෝයල් වෝකින් වුඩ්ස්",
"Royal Walking Woods (Pvt) Ltd":"රෝයල් වෝකින් වුඩ්ස් (පුද්ගලික) සමාගම",
"Heramiti and pooja items · Warakapola":"හැරමිටි සහ පූජා භාණ්ඩ · වරකාපොල",
"Home":"මුල් පිටුව","Shop":"වෙළඳසැල","About us":"අප ගැන","Contact":"සම්බන්ධ වන්න","Cart":"කරත්තය","Menu":"මෙනුව","Language":"භාෂාව",
"Makers of wooden walking sticks (Heramiti) and pooja items since 2022. Wholesale and retail.":"2022 සිට ලී හැරමිටි සහ පූජා භාණ්ඩ නිෂ්පාදනය කරන්නෝ. තොග සහ සිල්ලර.",
"Visit or call":"පැමිණෙන්න හෝ අමතන්න","Mirigama Road, Warakapola":"මීරිගම පාර, වරකාපොල","Ordering":"ඇණවුම් කිරීම",
"Free delivery, within 7 days":"නොමිලේ බෙදාහැරීම, දින 7ක් ඇතුළත","Pay by cash on delivery, card or bank deposit":"බඩු ලැබුණු පසු මුදල් ගෙවීම, කාඩ්පත හෝ බැංකු තැන්පතුවෙන් ගෙවන්න","All rights reserved.":"සියලු හිමිකම් ඇවිරිණි.",
"Your order":"ඔබේ ඇණවුම","Close":"වසන්න",
"Limited stock":"සීමිත තොගයක්","Shop the offer":"දැන්ම මිලදී ගන්න","Maybe later":"පසුව බලමු",
"Free delivery. Cash on delivery available.":"නොමිලේ බෙදාහැරීම. බඩු ලැබුණු පසු ගෙවීමේ පහසුකම ඇත.",
"Quick view":"ඉක්මන් බැලීම","View":"බලන්න","Add to cart":"කරත්තයට එක් කරන්න","Finish":"වර්ණය","each":"එකක්","Total":"මුළු මුදල","Order now":"දැන්ම ඇණවුම් කරන්න",
"Your cart is empty.":"ඔබේ කරත්තය හිස්ය.","Browse the shop":"වෙළඳසැල බලන්න","Subtotal":"උප එකතුව","Delivery":"බෙදාහැරීම","Free":"නොමිලේ","Remove":"ඉවත් කරන්න","Clear cart":"කරත්තය හිස් කරන්න","Click again to clear the cart":"කරත්තය හිස් කිරීමට නැවත ඔබන්න","Continue to delivery":"ඊළඟට: බෙදාහැරීමේ තොරතුරු",
"Full name":"සම්පූර්ණ නම","Mobile number":"ජංගම දුරකථන අංකය","For example 077 123 4567":"උදාහරණ: 077 123 4567","Delivery address":"බෙදාහැරීමේ ලිපිනය","Town / city":"නගරය","Notes (optional)":"සටහන් (අවශ්‍ය නම්)",
"Payment":"ගෙවීම","Cash on delivery":"බඩු ලැබුණු පසු මුදල් ගෙවීම","Pay the rider in cash when your order arrives.":"ඔබේ ඇණවුම ලැබෙන විට බෙදාහරින්නාට මුදල් ගෙවන්න.",
"Card payment":"කාඩ්පත මගින් ගෙවීම","We will send you a secure payment link after you place the order.":"ඇණවුම ලබා දුන් පසු ආරක්ෂිත ගෙවීම් සබැඳියක් අපි එවන්නෙමු.","Bank deposit":"බැංකු තැන්පතුව",
"Free delivery, within 7 days.":"නොමිලේ බෙදාහැරීම, දින 7ක් ඇතුළත.","Place order":"ඇණවුම තහවුරු කරන්න","Back to items":"භාණ්ඩ වෙත ආපසු",
"Order received":"ඇණවුම ලැබුණා","Your order number is":"ඔබේ ඇණවුම් අංකය",
"Important: Click the button below to send your order details via WhatsApp to confirm your order.":"වැදගත්: ඔබේ ඇණවුම තහවුරු කිරීමට පහත බොත්තම ඔබා ඇණවුම් විස්තර වට්ස්ඇප් හරහා අපට එවන්න.",
"Send order on WhatsApp":"ඇණවුම වට්ස්ඇප් හරහා යවන්න","Keep shopping":"තවත් බලන්න",
"Please deposit {total} to: {bank}. Then send the deposit slip on WhatsApp with your order number.":"කරුණාකර {total}ක් මෙම ගිණුමට තැන්පත් කරන්න: {bank}. ඉන්පසු තැන්පත් කළ රිසිට්පත ඇණවුම් අංකය සමඟ වට්ස්ඇප් හරහා එවන්න.",
"We will send you a secure card payment link on WhatsApp or by phone to complete this order.":"මෙම ඇණවුම සම්පූර්ණ කිරීමට ආරක්ෂිත කාඩ්පත් ගෙවීම් සබැඳියක් වට්ස්ඇප් හරහා හෝ දුරකථනයෙන් අපි එවන්නෙමු.",
"Pay the rider in cash when your order arrives within 7 days.":"දින 7ක් ඇතුළත ඔබේ ඇණවුම ලැබෙන විට බෙදාහරින්නාට මුදල් ගෙවන්න.",
"New order":"නව ඇණවුම","Name":"නම","Phone":"දුරකථන අංකය","Address":"ලිපිනය","Notes":"සටහන්","Enquiry":"විමසීම",
/* page text */
"Walking sticks and pooja items, made in Warakapola":"වරකාපොලදී නිෂ්පාදිත හැරමිටි සහ පූජා භාණ්ඩ",
"Six handle designs in three finishes, plus wataapatha and pooja items. Buy one for your family, or order in bulk for your shop.":"මිට හැඩතල හයක්, වර්ණ තුනකින්, ඊට අමතරව වටාපත සහ පූජා භාණ්ඩ. ඔබේ පවුලේ කෙනෙකුට එකක් ගන්න, නැතහොත් ඔබේ වෙළඳසැලට තොග වශයෙන් ඇණවුම් කරන්න.",
"Shop now":"දැන්ම මිලදී ගන්න","Order on WhatsApp":"වට්ස්ඇප් හරහා ඇණවුම් කරන්න","Free delivery":"නොමිලේ බෙදාහැරීම","Card or bank deposit":"කාඩ්පත හෝ බැංකු තැන්පතුව",
"Derby Handle · try a finish":"ඩර්බි මිට · වර්ණයක් තෝරා බලන්න","View and order":"බලන්න සහ ඇණවුම් කරන්න",
"Offers right now":"දැනට පවතින දීමනා","Limited stock. Prices are per walking stick.":"තොග සීමිතයි. මිල එක් හැරමිටියකටයි.",
"Walking sticks":"හැරමිටි","Tap a colour to change the finish. Tap the picture for a closer view.":"වර්ණය වෙනස් කිරීමට වර්ණයක් ඔබන්න. විස්තරාත්මකව බැලීමට පින්තූරය ඔබන්න.",
"Wataapatha and pooja items":"වටාපත සහ පූජා භාණ්ඩ","Wataapatha and pooja items for temples and homes.":"විහාර සහ නිවෙස් සඳහා වටාපත සහ පූජා භාණ්ඩ.","See all pooja items":"සියලු පූජා භාණ්ඩ බලන්න",
"From our workshop":"අපගේ වැඩපළෙන්","Real photos of our walking stick: the handle, shaft and rubber tip.":"අපගේ හැරමිටියේ සැබෑ ඡායාරූප: මිට, කඳ සහ රබර් අග.",
"Order in three steps":"පියවර තුනකින් ඇණවුම් කරන්න",
"<b>Pick</b><br>Choose an item and finish. Use Order now to skip straight to delivery.":"<b>තෝරන්න</b><br>භාණ්ඩයක් සහ වර්ණයක් තෝරන්න. කෙලින්ම බෙදාහැරීමේ තොරතුරු වෙත යාමට 'දැන්ම ඇණවුම් කරන්න' ඔබන්න.",
"<b>Fill in</b><br>Name, phone and address. We remember them for next time.":"<b>පුරවන්න</b><br>නම, දුරකථන අංකය සහ ලිපිනය. ඊළඟ වතාවට අපි ඒවා මතක තබාගන්නෙමු.",
"<b>Pay your way</b><br>Cash on delivery, card or bank deposit. Free delivery within 7 days.":"<b>ඔබට ගැළපෙන ලෙස ගෙවන්න</b><br>බඩු ලැබුණු පසු ගෙවීම, කාඩ්පත හෝ බැංකු තැන්පතුව. දින 7ක් ඇතුළත නොමිලේ බෙදාහැරීම.",
"All":"සියල්ල","Pooja items":"පූජා භාණ්ඩ",
"Made in Warakapola since 2022":"2022 සිට වරකාපොලදී නිෂ්පාදනය",
"Royal Walking Woods (Pvt) Ltd began in 2022 with one product: the Heramiti, the wooden walking stick. We make it in six handle designs and three finishes, and sell it to individual customers and to shops.":"රෝයල් වෝකින් වුඩ්ස් (පුද්ගලික) සමාගම 2022 දී ආරම්භ වූයේ එක් නිෂ්පාදනයකිනි: ලී හැරමිටියයි. අපි එය මිට හැඩතල හයකින් සහ වර්ණ තුනකින් නිපදවා, තනි පුද්ගලයින්ටත් වෙළඳසැල්වලටත් විකුණමු.",
"We also supply wataapatha and pooja items for homes and temples.":"නිවෙස් සහ විහාර සඳහා වටාපත සහ පූජා භාණ්ඩත් අපි සපයමු.",
"How we work":"අපි වැඩ කරන ආකාරය",
"Pay by cash on delivery, card or bank deposit.":"බඩු ලැබුණු පසු මුදල් ගෙවීම, කාඩ්පත හෝ බැංකු තැන්පතුවෙන් ගෙවන්න.",
"Find us":"අප හමුවන්න","Contact us":"අප අමතන්න",
"Address":"ලිපිනය","Open in Google Maps":"ගූගල් සිතියමේ විවෘත කරන්න","(mobile and WhatsApp)":"(ජංගම සහ වට්ස්ඇප්)","(landline)":"(ස්ථාවර)",
"Send an enquiry":"විමසීමක් එවන්න","Enquiry type":"විමසීමේ වර්ගය","Retail order":"සිල්ලර ඇණවුම","Other":"වෙනත්",
"Your name":"ඔබේ නම","Phone number":"දුරකථන අංකය","Message":"පණිවිඩය","Send on WhatsApp":"වට්ස්ඇප් හරහා යවන්න",
"Up to 50% discount · Walking sticks {retail} (usually {old}+) · Free delivery":"50% දක්වා වට්ටම් · හැරමිටි {retail} (සාමාන්‍ය මිල {old}+) · නොමිලේ බෙදාහැරීම",
"Up to 50% discount":"50% දක්වා වට්ටම්",
"Walking sticks {retail}, usually {old}+. Free delivery and cash on delivery.":"හැරමිටි {retail}, සාමාන්‍ය මිල {old}+. නොමිලේ බෙදාහැරීම සහ බඩු ලැබුණු පසු ගෙවීමේ පහසුකම.",
"Walking sticks {retail}, usually {old}+. Free delivery, cash on delivery available.":"හැරමිටි {retail}, සාමාන්‍ය මිල {old}+. නොමිලේ බෙදාහැරීම, බඩු ලැබුණු පසු ගෙවීමේ පහසුකම ඇත.",
"Up to 50% discount on walking sticks":"හැරමිටි සඳහා 50% දක්වා වට්ටම්",
"Walking sticks {retail}, usually {old}+":"හැරමිටි {retail}, සාමාන්‍ය මිල {old}+",
"Added to cart":"කරත්තයට එක් කළා",
"Shop owners and bulk buyers":"වෙළඳසැල් හිමිකරුවන් සහ තොග ගැනුම්කරුවන්",
"Buying for your shop or a large order? Message us on WhatsApp or call us for special bulk rates.":"ඔබේ වෙළඳසැලට හෝ විශාල ඇණවුමක් සඳහාද? විශේෂ තොග මිල සඳහා වට්ස්ඇප් හරහා පණිවිඩයක් එවන්න, නැතහොත් අපට අමතන්න.",
"Message us on WhatsApp":"වට්ස්ඇප් හරහා පණිවිඩයක් එවන්න","Call us":"අපට අමතන්න",
"Up to 50% discount on walking sticks. Free delivery on every order.":"හැරමිටි සඳහා 50% දක්වා වට්ටම්. සෑම ඇණවුමකටම නොමිලේ බෙදාහැරීම.",
"Customers order online and we deliver free within 7 days. For bulk orders for your shop, message us on WhatsApp or call us.":"ගනුදෙනුකරුවන් අන්තර්ජාලයෙන් ඇණවුම් කරයි, අපි දින 7ක් ඇතුළත නොමිලේ බෙදාහරිමු. ඔබේ වෙළඳසැල සඳහා තොග ඇණවුම් වලට වට්ස්ඇප් හරහා පණිවිඩයක් එවන්න, නැතහොත් අපට අමතන්න.",
"Handle, rubber tip, shaft and full length":"මිට, රබර් අග, කඳ සහ සම්පූර්ණ දිග","Full length view":"සම්පූර්ණ දිගින්","Another angle":"තවත් කෝණයකින්",
"Bulk order for a shop":"වෙළඳසැලක් සඳහා තොග ඇණවුම"
};
/* ---- helpers ---- */
let LANG="en";try{LANG=localStorage.getItem("rww_lang")==="si"?"si":"en"}catch(e){}
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rs=n=>(LANG=="si"?"රු. ":"Rs. ")+n.toLocaleString("en-LK");
const V=()=>({retail:rs(P[0].price),old:rs(P[0].oldPrice)});
const fmt=(s,v)=>{const g=V();return s.replace(/\{(\w+)\}/g,(m,k)=>v&&k in v?v[k]:k in g?g[k]:m)};
const t=(s,v)=>fmt((LANG=="si"&&SI[s])||s,v);
const pn=p=>LANG=="si"&&p.nameSi?p.nameSi:p.name,pd=p=>LANG=="si"&&p.descriptionSi?p.descriptionSi:p.description,cn=k=>LANG=="si"?COLORS[k].si:COLORS[k].n;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const cust=()=>{try{return JSON.parse(localStorage.getItem("rww_cust"))||{}}catch(e){return{}}};
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),m=f<0?0:255,k=Math.abs(f);return"#"+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(m-v)*k).toString(16).padStart(2,"0")).join("")};
let uid=0;
function stick(id,c){
 const k="g"+(++uid),s=`stroke="url(#${k})" stroke-linecap="round" fill="none"`;
 const h={derby:`<path d="M34 66V56C34 44 42 40 54 40H68" ${s} stroke-width="9"/>`,
  crook:`<path d="M34 70V52a20 20 0 0 1 40 0" ${s} stroke-width="8"/>`,
  knob:`<circle cx="34" cy="46" r="14" fill="url(#${k})"/>`,
  t:`<path d="M10 56H58" ${s} stroke-width="10"/>`,
  slant:`<path d="M34 72L70 46" ${s} stroke-width="9"/>`,
  ring:`<circle cx="34" cy="46" r="13" ${s} stroke-width="7"/>`}[id]||`<path d="M34 70V52a20 20 0 0 1 40 0" ${s} stroke-width="8"/>`;
 return `<svg viewBox="0 0 84 320" role="img" aria-label="${id} handle walking stick"><defs><linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="0" x2="84"><stop offset="0" stop-color="${shade(c,-.5)}"/><stop offset=".38" stop-color="${shade(c,.28)}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.55)}"/></linearGradient></defs><ellipse cx="34" cy="312" rx="17" ry="3" fill="#000" fill-opacity=".4"/><path d="M34 58V298" ${s} stroke-width="8"/>${h}<path d="M32 92V282M36 130V250" stroke="#000" stroke-opacity=".14" stroke-width=".8"/><path d="M31 96V290" stroke="#fff" stroke-opacity=".2" stroke-width="1.5"/><rect x="29" y="80" width="10" height="5" rx="2" fill="#d9a62e"/><path d="M30 296h8l2 14H28z" fill="#16110d"/></svg>`;
}
function pooja(id){
 const c="#c8924f",d="#7b4a28",g="#d9a62e";
 const a={tray:`<ellipse cx="100" cy="120" rx="80" ry="22" fill="${c}"/><ellipse cx="100" cy="114" rx="66" ry="14" fill="#fff" fill-opacity=".2"/><rect x="62" y="138" width="10" height="28" fill="${d}"/><rect x="128" y="138" width="10" height="28" fill="${d}"/><circle cx="80" cy="108" r="9" fill="#e48fa0"/><circle cx="104" cy="104" r="9" fill="#f3d36b"/><circle cx="126" cy="109" r="9" fill="#fff"/>`,
 table:`<rect x="30" y="70" width="140" height="14" rx="2" fill="${c}"/><rect x="40" y="84" width="10" height="90" fill="${d}"/><rect x="150" y="84" width="10" height="90" fill="${d}"/><rect x="50" y="130" width="100" height="8" fill="${c}"/>`,
 lamp:`<ellipse cx="100" cy="170" rx="38" ry="8" fill="${d}"/><rect x="95" y="80" width="10" height="90" fill="${c}"/><path d="M60 78Q100 110 140 78Z" fill="${d}"/><path d="M100 32q14 20 0 36q-14-16 0-36" fill="#ffae42"/>`,
 incense:`<rect x="30" y="130" width="140" height="26" rx="4" fill="${c}"/><path d="M60 130L48 60M100 130V50M140 130l12-70" stroke="#e8d9c0" stroke-width="3"/>`,
 pedestal:`<rect x="55" y="50" width="90" height="14" rx="3" fill="${c}"/><rect x="68" y="64" width="64" height="56" fill="${d}"/><rect x="48" y="120" width="104" height="18" rx="3" fill="${c}"/><rect x="40" y="138" width="120" height="14" rx="3" fill="${d}"/>`,
 shrine:`<path d="M35 74L100 30l65 44z" fill="${d}"/><rect x="45" y="74" width="110" height="88" fill="${c}"/><path d="M78 162v-52a22 22 0 0 1 44 0v52z" fill="#1c120a"/><circle cx="100" cy="146" r="6" fill="#ffae42"/>`,
 bowls:`<path d="M10 96h56q-4 40-28 40t-28-40z" fill="${c}"/><path d="M72 96h56q-4 40-28 40t-28-40z" fill="${d}"/><path d="M134 96h56q-4 40-28 40t-28-40z" fill="${c}"/>`,
 bell:`<path d="M48 172V48h104v124" stroke="${d}" stroke-width="9" fill="none"/><path d="M86 82h28q3 30 13 42H73q10-12 13-42z" fill="${g}"/><circle cx="100" cy="130" r="5" fill="${g}"/><path d="M100 52v30" stroke="${c}" stroke-width="3"/>`,
 vase:`<path d="M78 100h44q10 40-4 72H82q-14-32-4-72z" fill="${c}"/><rect x="72" y="94" width="56" height="10" rx="3" fill="${d}"/><path d="M92 94L78 40M108 94l14-54M100 94V30" stroke="#3f9b5f" stroke-width="3"/><circle cx="78" cy="38" r="9" fill="#e48fa0"/><circle cx="122" cy="38" r="9" fill="#f3d36b"/><circle cx="100" cy="28" r="9" fill="#fff"/>`,
 rest:`<rect x="40" y="40" width="120" height="14" rx="3" fill="${c}"/><path d="M58 54L140 170M142 54L60 170" stroke="${d}" stroke-width="11" stroke-linecap="round"/><rect x="62" y="22" width="76" height="20" rx="3" fill="#e8d9c0"/>`}[id]||`<rect x="40" y="60" width="120" height="80" rx="10" fill="${c}"/><circle cx="100" cy="100" r="22" fill="${d}"/>`;
 return `<svg viewBox="0 0 200 200" role="img" aria-label="${id}">${a}</svg>`;
}
const byId=id=>P.find(p=>p.id==id);
const heroSrc=k=>{const p=byId("derby");return (p.finishImages&&p.finishImages[k])||p.image};
const badge=(p,cls)=>{const b=LANG=="si"?p.discountBadgeSi||p.discountBadge:p.discountBadge;return b?`<span class="dbadge${cls||""}">${esc(b)}</span>`:""};
const illus=(p,k)=>p.type=="stick"?stick(p.id,COLORS[k].c):pooja(p.id);
const imgTag=(src,p,k,cls)=>`<img src="${esc(src)}" alt="${esc(pn(p))}" class="${cls}" loading="lazy" data-p="${p.id}" data-c="${k}" onerror="fb(this)">`;
function fb(img){const p=byId(img.dataset.p);if(p)img.outerHTML=illus(p,img.dataset.c||"natural")}  /* wrong or missing photo -> drawn illustration */
const art=(p,c)=>{const k=c||"natural",src=(p.finishImages&&p.finishImages[k])||p.image;
 return src?imgTag(src,p,k,[p.cover?"cover":"",p.multiply?"multiply":""].join(" ").trim()):illus(p,k)};
const dots=cur=>Object.entries(COLORS).map(([k,v])=>`<button type="button" class="dot${k==cur?" on":""}" data-c="${k}" style="--c:${v.c}" title="${cn(k)}" aria-label="${cn(k)}"></button>`).join("");
const WAI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8ZM8.6 7.3c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.9 4.5 4 2.2.9 2.7.7 3.1.7.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.6-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.5-1.8-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.700c-.2-.5-.4-.4-.6-.4Z"/></svg>';

const D={open:false,step:"items",done:null,draft:null},M={};
let FILTER="all",chipOff=false,ci=0,popSeen=false;try{popSeen=!!sessionStorage.getItem("rww_pop")}catch(e){}
const markPop=()=>{popSeen=true;try{sessionStorage.setItem("rww_pop","1")}catch(e){}};
const cart=()=>load("rww_cart");
const count=()=>{const n=cart().reduce((a,i)=>a+i.q,0);$$("#cartCount").forEach(e=>e.textContent=n)};
const setCart=k=>{save("rww_cart",k);count();if(D.open)drawer()};
function toast(m){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";e.setAttribute("role","status");document.body.append(e)}e.textContent=m;e.classList.add("show");clearTimeout(e.h);e.h=setTimeout(()=>e.classList.remove("show"),2600)}
function add(id,c,q,quiet){const k=cart(),f=k.find(i=>i.id==id&&i.c==c);f?f.q+=q:k.push({id,c,q});setCart(k);if(!quiet)toast(t("Added to cart"))}
function totals(){let sub=0;const items=cart().filter(i=>byId(i.id)).map(i=>{const p=byId(i.id),u=p.price;sub+=u*i.q;return{...i,p,u}});return{items,sub,total:sub}}
const lock=()=>document.body.classList.toggle("lock",D.open||!$("#modal").hidden||!$("#pop").hidden);

function card(p){
 return `<article class="card" data-id="${p.id}" data-c="natural"><button class="art${p.type=="pooja"&&!p.image?" p":""}" data-view aria-label="${esc(t("View")+" "+pn(p))}"><span class="im">${art(p)}</span>${badge(p)}<span class="qv">${t("Quick view")}</span></button><div class="cb"><h3>${pn(p)}</h3>${p.type=="stick"?`<div class="sw">${dots("natural")}</div>`:""}<div class="price">${rs(p.price)}${p.oldPrice?` <s>${rs(p.oldPrice)}</s>`:""}</div><div class="buy"><button class="btn alt" data-view>${t("View")}</button><button class="btn" data-add>${t("Add to cart")}</button></div></div></article>`}
const render=(el,list)=>{el.innerHTML=list.map(card).join("")};

/* ---- quick view ---- */
function openModal(id,c,keep){
 const p=byId(id);M.id=id;M.c=p.type=="stick"?(c||"natural"):"";if(!keep){M.q=1;M.v=0}
 const th=p.galleryImages.length?`<div class="th" id="mTh"><button type="button" data-v="0"></button>${p.galleryImages.map((g,i)=>`<button type="button" data-v="${i+1}">${imgTag(g,p,M.c||"natural","cover").replace('onerror="fb(this)"','onerror="this.remove()"')}</button>`).join("")}</div>`:"";
 $("#modal").innerHTML=`<div class="mbox"><button class="x" data-close aria-label="${t("Close")}">×</button><div class="mv"><div class="mainv" id="mMain"></div>${th}</div><div class="mi"><h2>${pn(p)}</h2>${badge(p," inl")}<p class="lead">${pd(p)}</p>${p.type=="stick"?`<p class="fl">${t("Finish")}: <b id="mFin"></b></p><div class="sw big">${dots(M.c)}</div>`:""}<div class="pr" id="mPrice"></div><div class="qty big"><button type="button" data-mq="-1" aria-label="-">−</button><input id="mQty" type="number" min="1" max="999" value="1" aria-label="Quantity"><button type="button" data-mq="1" aria-label="+">+</button><b id="mTotal"></b></div><div class="buy"><button class="btn alt" data-madd>${t("Add to cart")}</button><button class="btn" data-mnow>${t("Order now")}</button></div></div></div>`;
 $("#modal").hidden=false;mRefresh();lock();$("#modal .x").focus()}
function mRefresh(){const p=byId(M.id);
 $("#mMain").innerHTML=M.v?imgTag(p.galleryImages[M.v-1],p,M.c||"natural","cover"):art(p,M.c);
 $$("#mTh button").forEach((b,i)=>b.classList.toggle("on",i==M.v));const t0=$("#mTh button");if(t0)t0.innerHTML=art(p,M.c);
 if(p.type=="stick"){$$("#modal .dot").forEach(d=>d.classList.toggle("on",d.dataset.c==M.c));$("#mFin").textContent=cn(M.c)}
 $("#mQty").value=M.q;$("#mPrice").innerHTML=`${rs(p.price)} ${p.oldPrice?`<s>${rs(p.oldPrice)}</s>`:""}`;
 $("#mTotal").textContent=t("Total")+" "+rs(p.price*M.q)}

/* ---- cart drawer: items -> details -> done ---- */
function nextText(pay,total){return pay=="bank"?t("Please deposit {total} to: {bank}. Then send the deposit slip on WhatsApp with your order number.",{total:rs(total),bank:CFG.bank}):pay=="card"?t("We will send you a secure card payment link on WhatsApp or by phone to complete this order."):t("Pay the rider in cash when your order arrives within 7 days.")}
function openDrawer(step){D.open=true;if(step)D.step=step;$("#modal").hidden=true;$("#pop").hidden=true;drawer();$("#drawer").classList.add("open");$("#drawer").setAttribute("aria-hidden","false");$("#scrim").classList.add("show");lock();$("#drawer .x").focus()}
function closeAll(){D.open=false;if(D.step=="done")D.step="items";$("#drawer").classList.remove("open");$("#drawer").setAttribute("aria-hidden","true");$("#scrim").classList.remove("show");$("#modal").hidden=true;$("#pop").hidden=true;lock()}
function drawer(){
 const el=$("#dbody"),T=totals();
 if(D.step=="done"&&D.done){const d=D.done;el.innerHTML=`<h3>${t("Order received")}</h3><p>${t("Your order number is")} <b id="doneNo">${d.no}</b>.</p><div class="note" id="doneNext">${esc(nextText(d.pay,d.total))}</div><div class="note warn" id="waWarn">${t("Important: Click the button below to send your order details via WhatsApp to confirm your order.")}</div><a class="btn" id="waBtn" target="_blank" rel="noopener" href="${d.wa}">${WAI}<span>${t("Send order on WhatsApp")}</span></a><p class="acts"><button class="btn alt" data-close>${t("Keep shopping")}</button></p><pre id="doneMsg">${esc(d.msg)}</pre>`;return}
 if(!T.items.length){D.step="items";el.innerHTML=`<div class="empty"><p>${t("Your cart is empty.")}</p><p><a class="btn" href="shop.html">${t("Browse the shop")}</a></p></div>`;return}
 const sum=`<div class="sum"><div><span>${t("Subtotal")}</span><span>${rs(T.sub)}</span></div><div><span>${t("Delivery")}</span><span>${t("Free")}</span></div><div class="tot"><span>${t("Total")}</span><span>${rs(T.total)}</span></div></div>`;
 if(D.step=="form"){const c={...cust(),...(D.draft||{})},v=k=>esc(c[k]||""),ck=x=>(c.pay||"cod")==x?" checked":"";
  el.innerHTML=`<form id="orderForm"><label>${t("Full name")}<input name="name" required autocomplete="name" value="${v("name")}"></label><label>${t("Mobile number")}<input name="phone" type="tel" required pattern="[0-9+ ]{9,15}" title="${esc(t("For example 077 123 4567"))}" autocomplete="tel" value="${v("phone")}"></label><label>${t("Delivery address")}<textarea name="addr" rows="2" required autocomplete="street-address">${v("addr")}</textarea></label><label>${t("Town / city")}<input name="city" required value="${v("city")}"></label><label>${t("Notes (optional)")}<input name="notes" value="${v("notes")}"></label><h3>${t("Payment")}</h3><div class="pay"><label><input type="radio" name="pay" value="cod"${ck("cod")}><span>${t("Cash on delivery")}</span></label><div class="info${ck("cod")?" show":""}" data-for="cod">${t("Pay the rider in cash when your order arrives.")}</div><label><input type="radio" name="pay" value="card"${ck("card")}><span>${t("Card payment")}</span></label><div class="info${ck("card")?" show":""}" data-for="card">${t("We will send you a secure payment link after you place the order.")}</div><label><input type="radio" name="pay" value="bank"${ck("bank")}><span>${t("Bank deposit")}</span></label><div class="info${ck("bank")?" show":""}" data-for="bank">${esc(CFG.bank)}</div></div>${sum}<p class="small">${t("Free delivery, within 7 days.")}</p><button class="btn wide" id="placeBtn">${t("Place order")} · ${rs(T.total)}</button><button type="button" class="lnk" data-step="items">${t("Back to items")}</button></form>`;return}
 const fin=(i,x)=>i.p.type=="stick"?`<select data-f="${x}" aria-label="${t("Finish")}">${Object.keys(COLORS).map(k=>`<option value="${k}"${k==i.c?" selected":""}>${cn(k)}</option>`).join("")}</select>`:"";
 el.innerHTML=T.items.map((i,x)=>`<div class="line"><div class="t">${art(i.p,i.c)}</div><div><b>${pn(i.p)}</b><br>${fin(i,x)}<small>${rs(i.u)} ${t("each")}</small><div class="qty"><button type="button" data-q="${x}" data-d="-1" aria-label="-">−</button><input type="number" min="1" max="999" value="${i.q}" data-n="${x}" aria-label="Quantity"><button type="button" data-q="${x}" data-d="1" aria-label="+">+</button><button type="button" class="rm" data-r="${x}">${t("Remove")}</button></div></div><b>${rs(i.u*i.q)}</b></div>`).join("")+sum+`<button class="btn wide" data-step="form">${t("Continue to delivery")}</button><button type="button" class="lnk" id="clearBtn" data-clear>${t("Clear cart")}</button>`;
}
function place(f){const d=new FormData(f),T=totals();if(!T.items.length)return;
 const no="RWW-"+Date.now().toString().slice(-6),pay=d.get("pay"),payName={cod:t("Cash on delivery"),card:t("Card payment"),bank:t("Bank deposit")}[pay];
 const lines=T.items.map(i=>`• ${pn(i.p)}${i.c?" ("+cn(i.c)+")":""} × ${i.q} = ${rs(i.u*i.q)}`).join("\n");
 const msg=`${t("New order")} ${no}\n${lines}\n${t("Delivery")}: ${t("Free")}\n${t("Total")}: ${rs(T.total)}\n${t("Payment")}: ${payName}\n\n${t("Name")}: ${d.get("name")}\n${t("Phone")}: ${d.get("phone")}\n${t("Address")}: ${d.get("addr")}, ${d.get("city")}\n${t("Notes")}: ${d.get("notes")||"-"}`;
 const o=load("rww_orders");o.push({no,msg,at:new Date().toISOString()});save("rww_orders",o);
 save("rww_cust",{name:d.get("name"),phone:d.get("phone"),addr:d.get("addr"),city:d.get("city")});
 D.draft=null;D.done={no,msg,pay,total:T.total,wa:"https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(msg)};D.step="done";setCart([]);if(!D.open)openDrawer();drawer()}

/* ---- popups: welcome offer once; the small chip never shows after it ---- */
const popHTML=()=>`<div class="pbox"><button class="x" data-close aria-label="${t("Close")}">×</button><p class="tag">${t("Limited stock")}</p><h2>${t("Up to 50% discount")}</h2><p class="lead">${t("Walking sticks {retail}, usually {old}+. Free delivery and cash on delivery.")}</p><p class="acts"><a class="btn" href="shop.html">${t("Shop the offer")}</a><button class="btn alt" data-close>${t("Maybe later")}</button></p></div>`;
const MSGS=()=>[t("Up to 50% discount on walking sticks"),t("Walking sticks {retail}, usually {old}+"),t("Free delivery. Cash on delivery available.")];
function chip(){if(chipOff||popSeen)return;const c=$("#chip"),m=MSGS();c.firstElementChild.textContent=m[ci++%m.length];c.classList.add("show");setTimeout(()=>{c.classList.remove("show");setTimeout(chip,5000)},6000)}
function popups(){
 if(!popSeen)setTimeout(()=>{if(!popSeen&&!D.open&&$("#modal").hidden){$("#pop").hidden=false;markPop();$("#chip").classList.remove("show");lock()}},CFG.popupDelay);
 setTimeout(chip,CFG.popupDelay+9000)}

/* ---- layout + language ---- */
function shell(){
 const pg=document.body.dataset.page,N=[["index.html","Home","home"],["shop.html","Shop","shop"],["about.html","About us","about"],["contact.html","Contact","contact"]];
 $("#hdr").innerHTML=`<div class="ann">${t("Up to 50% discount · Walking sticks {retail} (usually {old}+) · Free delivery")}</div><header><div class="wrap"><a class="logo" href="index.html">${t("Royal Walking Woods")}<small>${t("Heramiti and pooja items · Warakapola")}</small></a><nav id="nav">${N.map(n=>`<a href="${n[0]}" ${pg==n[2]?'aria-current="page"':""}>${t(n[1])}</a>`).join("")}</nav><div class="hact"><button class="langbtn" data-lang aria-label="${t("Language")}">${LANG=="si"?"English":"සිංහල"}</button><button class="cartbtn" data-cart>${t("Cart")} <span id="cartCount">0</span></button><button id="menuBtn" aria-expanded="false">${t("Menu")}</button></div></div></header>`;
 $("#ftr").innerHTML=`<footer><div class="wrap"><div><h3>${t("Royal Walking Woods (Pvt) Ltd")}</h3><p>${t("Makers of wooden walking sticks (Heramiti) and pooja items since 2022. Wholesale and retail.")}</p></div><div><h3>${t("Visit or call")}</h3><p>${t("Mirigama Road, Warakapola")}<br><a href="tel:+94771284760">077 128 4760</a><br><a href="tel:+94332275192">033 2275192</a></p></div><div><h3>${t("Ordering")}</h3><p>${t("Free delivery, within 7 days")}<br>${t("Pay by cash on delivery, card or bank deposit")}</p></div><p class="c">© 2022–${new Date().getFullYear()} ${t("Royal Walking Woods (Pvt) Ltd")}. ${t("All rights reserved.")}</p></div></footer>`;
 count()}
function overlays(){document.body.insertAdjacentHTML("beforeend",`<div id="scrim"></div><aside id="drawer" aria-hidden="true"><div class="dh"><h2 id="dTitle"></h2><button class="x" data-close>×</button></div><div id="dbody"></div></aside><div id="modal" hidden role="dialog" aria-modal="true"></div><div id="pop" hidden role="dialog" aria-modal="true"></div><div id="chip" role="status"><span></span><button data-chipx aria-label="Dismiss">×</button></div>`);refreshOverlays()}
function refreshOverlays(){$("#dTitle").textContent=t("Your order");$("#drawer .x").setAttribute("aria-label",t("Close"));$("#pop").innerHTML=popHTML()}
function i18n(){document.documentElement.lang=LANG=="si"?"si":"en";
 $$("[data-i18n]").forEach(e=>{if(e.dataset.en==null)e.dataset.en=e.innerHTML.trim();e.innerHTML=t(e.dataset.en)});
 $$("[data-hero]").forEach(b=>{b.title=cn(b.dataset.hero);b.setAttribute("aria-label",cn(b.dataset.hero))});const hp=$("[data-hero][aria-pressed=true]");if(hp)$("#heroFin").textContent=cn(hp.dataset.hero)}
function pages(){({home,shop,contact})[document.body.dataset.page]?.()}
function home(){$("#heroImg").src=heroSrc($("[data-hero][aria-pressed=true]").dataset.hero);render($("#feat"),P.filter(p=>p.type=="stick"));render($("#poojaGrid"),P.filter(p=>p.type=="pooja").slice(0,4))}
function shop(){const g=$("#grid"),draw=f=>{FILTER=f;render(g,P.filter(p=>f=="all"||p.type==f))};draw(FILTER);
 $$(".tabs button").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.f==FILTER);b.onclick=()=>{$$(".tabs button").forEach(x=>x.setAttribute("aria-pressed",x==b));draw(b.dataset.f)}})}
function contact(){$("#enq").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);window.open("https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(`${t("Enquiry")} (${f.get("type")})\n${t("Name")}: ${f.get("name")}\n${t("Phone")}: ${f.get("phone")}\n${f.get("msg")}`),"_blank")}}
function setLang(l){LANG=l;try{localStorage.setItem("rww_lang",l)}catch(e){}
 const f=$("#orderForm");if(f)D.draft=Object.fromEntries(new FormData(f));
 shell();refreshOverlays();i18n();pages();if(D.open)drawer();if(!$("#modal").hidden)openModal(M.id,M.c,true);else $("#modal").innerHTML=""}
const closeNav=()=>{const n=$("#nav");if(n){n.classList.remove("open");const m=$("#menuBtn");if(m)m.setAttribute("aria-expanded","false")}};

/* ---- events ---- */
document.addEventListener("click",e=>{const g=e.target,b=s=>g.closest(s);let x;
 if($("#nav")&&$("#nav").classList.contains("open")&&!b("#nav")&&!b("#menuBtn"))closeNav();
 if(b("[data-close]")||g.id=="scrim"||g.id=="modal"||g.id=="pop")return closeAll();
 if(b("#menuBtn")){const o=$("#nav").classList.toggle("open");return b("#menuBtn").setAttribute("aria-expanded",o)}
 if(b("[data-lang]"))return setLang(LANG=="si"?"en":"si");
 if(b("[data-chipx]")){chipOff=true;return $("#chip").classList.remove("show")}
 if(b("[data-cart]"))return openDrawer("items");
 if(x=b("[data-step]")){D.step=x.dataset.step;return drawer()}
 if(x=b("[data-hero]")){$("#heroImg").src=heroSrc(x.dataset.hero);$$("[data-hero]").forEach(d=>d.setAttribute("aria-pressed",d==x));$("#heroFin").textContent=cn(x.dataset.hero);return}
 if(b("[data-hero-view]"))return openModal("derby",$("[data-hero][aria-pressed=true]").dataset.hero);
 if(x=b("[data-view]")){const c=b(".card");return openModal(c.dataset.id,c.dataset.c)}
 if(b("[data-add]")){const c=b(".card"),p=byId(c.dataset.id);return add(p.id,p.type=="stick"?c.dataset.c:"",1)}
 if(x=b(".dot")){if(b("#modal")){M.c=x.dataset.c;return mRefresh()}const c=b(".card");if(c){c.dataset.c=x.dataset.c;$$(".dot",c).forEach(d=>d.classList.toggle("on",d==x));$(".im",c).innerHTML=art(byId(c.dataset.id),x.dataset.c)}return}
 if(x=b("#mTh [data-v]")){M.v=+x.dataset.v;return mRefresh()}
 if(x=b("[data-mq]")){M.q=Math.min(999,Math.max(1,M.q+ +x.dataset.mq));return mRefresh()}
 if(b("[data-madd]")){add(M.id,M.c,M.q);return closeAll()}
 if(b("[data-mnow]")){add(M.id,M.c,M.q,true);return openDrawer("form")}
 if(b("[data-clear]")){if(g.dataset.sure){setCart([])}else{g.dataset.sure=1;g.textContent=t("Click again to clear the cart")}return}
 if(x=b("[data-q]")){const k=cart();k[x.dataset.q].q=Math.min(999,Math.max(1,k[x.dataset.q].q+ +x.dataset.d));return setCart(k)}
 if(x=b("[data-r]")){const k=cart();k.splice(x.dataset.r,1);return setCart(k)}
});
document.addEventListener("change",e=>{const g=e.target,k=cart();
 if(g.id=="mQty"){M.q=Math.min(999,Math.max(1,parseInt(g.value)||1));return mRefresh()}
 if(g.dataset.n!=null){k[g.dataset.n].q=Math.min(999,Math.max(1,parseInt(g.value)||1));return setCart(k)}
 if(g.dataset.f!=null){const it=k[g.dataset.f];it.c=g.value;const m=k.findIndex((o,j)=>j!=g.dataset.f&&o.id==it.id&&o.c==it.c);if(m>-1){k[m].q+=it.q;k.splice(g.dataset.f,1)}return setCart(k)}
 if(g.name=="pay")$$(".info").forEach(i=>i.classList.toggle("show",i.dataset.for==g.value))});
document.addEventListener("submit",e=>{if(e.target.id=="orderForm"){e.preventDefault();place(e.target)}});
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeAll()});
shell();overlays();i18n();pages();popups();
