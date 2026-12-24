ROYAL WALKING WOODS WEBSITE  -  OWNER'S GUIDE
=============================================
Open index.html in a browser to see the site. All settings are in ONE file: app.js (open it with Notepad).
Only change what is between quotes or the numbers. Do not delete commas, quotes or { } brackets.
Always keep a backup copy of app.js before editing. After saving, refresh the browser with Ctrl+F5.

A) BANK DETAILS (do this BEFORE going live)
  1. In app.js find the line that starts with   bank:
  2. Replace [ADD BANK] and [ADD ACCOUNT NO] with your real bank name and account number.
     Customers who choose "Bank deposit" will see exactly this text.

B) CHANGE A PRICE OR THE DISCOUNT
  (If the Google Sheet is connected (see H), change these in the Products tab of the sheet instead.)
  1. In app.js find the product, for example   name:"Derby Handle"
  2. Change the lines under it:
       price:1250            the selling price for one piece (numbers only, no commas)
       oldPrice:1800         the crossed-out usual price. Type 0 to hide it
       buy2get1:true         Buy 2 Get 1 Free: every 3rd piece (any finish) is free. Use false for no offer
       discountBadge:"Buy 2 Get 1 Free"   the badge on the product (English). Type "" for no badge
       discountBadgeSi:"2ක් ගත්තොත් 1ක් නොමිලේ"  the same badge in Sinhala
  3. The top bar, popup and home page messages ("Special price", "Buy 2 Get 1 Free") are written in the
     list called SI and in the page files. Ask your web person to change them if the offer changes.

C) ADD OR CHANGE A PRODUCT PHOTO
  1. Copy the photo into the "images" folder. Use a short name with no spaces, for example  my-fan.jpg
     (JPG or PNG, under 300 KB is best so the site loads fast on phones).
  2. In app.js find the product and change the image line:
       image:"images/my-fan.jpg",
  3. Photo with a plain WHITE background?  set  multiply:true  (the white blends into the box).
     Photo that should fill the whole box?   set  cover:true
  4. Extra photos of the same product (shown as small pictures under the big one):
       galleryImages:["images/a.jpg","images/b.jpg"],
  5. Walking stick with a different photo for each finish:
       finishImages:{red:"images/r.png", brown:"images/b.png", black:"images/k.png"},
  6. If you type a wrong file name, the site shows the drawn picture instead of a broken icon.
     If a photo does not appear, check the spelling and capital letters of the file name.

D) ADD A NEW PRODUCT
  Copy one whole block from { to }, including the comma after it, paste it below the last product,
  and change id (must be new), name, nameSi (Sinhala name), description, descriptionSi, price and image.

E) SHOP OWNERS AND BULK BUYERS
  The site does not show bulk prices. The home page invites shop owners to message you on WhatsApp
  (077 128 4760) or call, and you quote the price yourself.

F) SINHALA / ENGLISH
  The button at the top right switches the language and remembers the choice.
  Sinhala texts are in the list called SI in app.js (English on the left, Sinhala on the right).
  Product names in Sinhala are the  nameSi  and  descriptionSi  lines of each product.

G) ORDERS AND PAYMENTS
  Orders open in WhatsApp (077 128 4760) and are also kept in the customer's own browser.
  For automatic order storage and real card payments you need hosting plus a gateway such as PayHere and a small backend.

H) GOOGLE SHEET + EMAIL ALERTS (free)
  When you connect the Google Sheet (set orderEndpoint at the top of app.js), prices, stock, discounts, descriptions,
  photos, delivery charge and reviews are managed in the sheet instead of this file, and every order is saved
  in the sheet (orders, items, payments with receipt numbers, customers, courier details) and EMAILED to you
  (with product photos). Telegram messages are optional.
  Follow SHEET-SETUP-SI.txt (Sinhala, step by step). The code is in apps-script/Code.gs.
  The product list in app.js then only acts as a backup if the sheet cannot be reached.
