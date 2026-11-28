# Black Friday Deal Finder — Riset Ulang v2 (Verifikasi URL Produk)

- **Tanggal cek:** Sabtu, 28 Nov 2026, 08:07–08:55 WITA (00:07–00:55 UTC)
- **Sumber v1:** `research-deals.md` (56 deal, dicek 28 Nov 2026 07:41 WITA)
- **Kompetisi tutup:** 29 Nov 2026 08:42 WITA
- **Metode:** `browser.search` (indeks halaman toko) + `browser.open` ke halaman produk (berhasil untuk Best Buy dan Home Depot; halaman Best Buy Sony XM5 dibuka live 28 Nov 00:07 UTC, halaman Home Depot Milwaukee dibuka live 28 Nov 00:08 UTC, halaman Home Depot Ryobi dibuka live 28 Nov 00:11 UTC). Harga dari halaman toko sendiri = bukti diterima. Artikel roundup TIDAK dipakai sebagai bukti harga kali ini (sesuai aturan tugas).
- **Keputusan Amazon (penting):** 14 deal Amazon DIBUANG dari tabel utama. Halaman amazon.com mengembalikan HTTP 403 dua kali (AirPods Pro 3 dp B0FQFB8FMG; Samsung 9100 Pro dp B0DX2DPJZ5) dan indeks pencarian tidak memuat satu pun harga Amazon terkini dari amazon.com sendiri. Harga ke-14 deal itu memang terkonfirmasi oleh banyak tracker independen pada 27 Nov 2026, tapi itu bukti roundup — tidak diterima sebagai bukti harga ronde ini. Ke-14 deal dicantumkan lengkap di Lampiran A (dengan harga tracker + ASIN) supaya parent/builder bisa memutuskan sendiri apakah mau mengembalikannya. Tanpa Amazon, total tetap 47 deal (40 asli + 7 pengganti), masih dalam rentang 40–60.
- **Tingkatan bukti di tabel:** `Toko-langsung` = harga + harga biasa tampil di halaman produk toko itu sendiri. `Toko-listing` = harga tampil di halaman pencarian/kategori toko itu sendiri (diterima sebagai alternatif). `Was-v1` = harga biasa tidak tampil di halaman toko hari ini; angka was diambil dari v1/roundup dan ditandai — diskon % untuk baris ini bertumpu pada angka was tersebut, bukan pada halaman toko.

## Tabel 1 — 40 deal asli yang LOLOS (harga + URL produk terverifikasi 28 Nov 2026)

| ID | Produk | Toko | Kat. | Sale baru | Was baru | Diskon | Hemat | URL PRODUK | Jam cek | Verdict | Bukti / catatan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 6 | Sony WH-1000XM5 | Best Buy | Electronics | $169.99 | $398.00 | 57% | $228.01 | https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG | ~08:10 | REAL DEAL | Toko-langsung, dibuka live 00:07 UTC, InStock |
| 7 | Hisense 98" QD5 QLED 4K | Best Buy | Electronics | $799.99 | $2,499.99 | 68% | $1,700.00 | https://www.bestbuy.com/product/hisense-98-class-qd5-hi-qled-series-4k-uhd-smart-fire-tv-2026/J3Z9Z42FS4 | ~08:10 | REAL DEAL | Toko-langsung (crawl 1 hari). Hemat $ terbesar |
| 8 | LG 65" C6 OLED evo | Best Buy | Electronics | $1,399.99 | $2,699.99 | 48% | $1,300.00 | https://www.bestbuy.com/product/lg-65-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKZ8H | ~08:10 | REAL DEAL | Toko-langsung (crawl 18 jam) |
| 9 | TCL 65" S4CF 4K Fire TV | Best Buy | Electronics | $229.99 | $469.99 | 51% | $240.00 | https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP | ~08:10 | REAL DEAL | Toko-langsung (crawl 1 hari) |
| 10 | iPhone Air 256GB Unlocked | Best Buy | Electronics | **$799.99** | **$1,099.99** | 27% | $300.00 | https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-sky-blue/JX87LR97LP | ~08:10 | REAL DEAL | Toko-langsung (crawl 2 hari). HARGA BERUBAH: v1 $799.00/$1,099.00 |
| 11 | iPad A16 128GB Wi-Fi | Target | Electronics | $379.99 | $449.99 | 16% | $70.00 | https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-128gb-2025-11th-generation-pink/-/A-85966360 | ~08:15 | REAL DEAL | Toko-langsung (crawl 1 hari) |
| 12 | Samsung 65" U8000H Crystal UHD | Costco | Electronics | $299.99 | $538.48 | 44% | $238.49 | https://www.costco.com/p/-/samsung-65-class-u8000h-crystal-uhd-series-4k-smart-tv/4201040398?langId=-1 | ~08:18 | REAL DEAL | Toko-langsung sale $299.99 (Black Friday Deal, berlaku s.d. 30 Nov). Was $538.48 TIDAK tampil di halaman Costco (Was-v1) |
| 13 | LG 77" C6H OLED evo | Costco | Electronics | $1,999.99 | $3,699.00 | 46% | $1,699.01 | https://www.costco.com/p/-/lg-77-class---oled-evo-ai-c6h-series---4k-smart-tv---allstate-3-year-protection-plan-bundle-included-for-5-years-of-total-coverage/4201003638 | ~08:18 | REAL DEAL | Toko-langsung sale (crawl 1 hari), berlaku 21–30 Nov. Was $3,699 TIDAK tampil di halaman Costco (Was-v1). STOK: OutOfStock online, mungkin tersedia di gudang lokal |
| 14 | Gigabyte Z890 Aorus Master | Newegg | Electronics | $289.99 | $499.99 | 42% | $210.00 | https://www.newegg.com/p/13-145-523/questions | ~08:20 | REAL DEAL | Harga $289.99/$499.99 di listing Newegg sendiri (Black Friday Deal, lowest price 30 hari). CATATAN: URL bersih /p/ tidak dikembalikan mesin pencari; yang dipakai URL sub-halaman Q&A produk yang sama (13-145-523) |
| 15 | Nintendo Switch 2 + Mario Kart World Bundle | Walmart | Gaming | $499.00 | $549.99 | 9% | $50.99 | https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029 | ~08:25 | REAL DEAL (tipis) | Toko-langsung sale $499.00 (crawl 4 hari). Was $549.99 TIDAK tampil (Was-v1); Walmart sendiri membingkainya hemat $37.98 vs beli terpisah |
| 16 | Meta Quest 3S 128GB | Walmart | Gaming | $297.00 | $349.99 | 15% | $52.99 | https://www.walmart.com/ip/Meta-Quest-3S-128GB-VR-Headset-Level-Double-Storage-2X-Graphical-Processing-Power-Virtual-Reality-Without-Wires-Access-40-Games-3-Month-Trial-Meta-Ho/17134772732 | ~08:25 | REAL DEAL | Toko-langsung sale $297.00 (crawl 4 hari). Was $349.99 TIDAK tampil (Was-v1) |
| 17 | DualSense PS5 Wireless Controller (Midnight Black) | Walmart | Gaming | $54.00 | $74.99 | 28% | $20.99 | https://www.walmart.com/ip/Sony-PS5-DualSense-Wireless-Controller-Midnight-Black/18288610344 | ~08:25 | REAL DEAL | Toko-langsung (crawl 3 hari). Warna lain beda was (Cosmic Red was $74.00; Gray was $67.61) |
| 19 | Nex Playground + 12-mo Play Pass Bundle | Costco | Gaming | $289.99 | $349.99 | 17% | $60.00 | https://www.costco.com/p/-/nex-playground-12-month-play-pass-bundle/4201009659 | ~08:18 | REAL DEAL | Toko-langsung: list $349.99, $60 OFF berlaku 19–30 Nov. STOK: halaman produk OutOfStock online (crawl 1 hari) |
| 20 | ABS Cyclone Aqua RTX 5060 (i7-14700F, 32GB, 1TB) | Newegg | Gaming | $1,599.99 | **$1,799.99** | 11% | $200.00 | https://www.newegg.com/abs-cyclone-aqua-gaming-desktop-pc-geforce-rtx-5060-intel-core-i7-14700f-32gb-ddr5-1tb-nvme-ssd-ca14700f50605-black/p/N82E16883360977 | ~08:20 | REAL DEAL (tipis) | Toko-langsung. HARGA BERUBAH: was v1 $1,779.99 → $1,799.99 (diskon 10% → 11%) |
| 26 | Blink Whole Home Smart Security Bundle | Costco | Smart Home | $99.99 | $259.99 | 62% | $160.00 | https://www.costco.com/p/-/blink-whole-home-smart-security-camera-and-doorbell-system-bundle/4201017291 | ~08:18 | REAL DEAL | Toko-langsung: $99.99 setelah $160 OFF; JSON-LD halaman $259.99 (= was v1). STOK: halaman produk OutOfStock (crawl 8 hari) |
| 27 | DeWalt ATOMIC 20V Max 2-Tool Combo Kit DCK225D2 | Home Depot | Home | **$149.00** | $249.00 | 40% | $100.00 | https://www.homedepot.com/p/DEWALT-ATOMIC-20-Volt-MAX-Lithium-Ion-Cordless-Combo-Kit-2-Tool-with-2-2-0Ah-Batteries-Charger-and-Bag-DCK225D2/322138483 | ~08:35 | REAL DEAL | Toko-langsung JSON-LD $149 (crawl 1 hari, 2x). HARGA BERUBAH: v1 $169 → $149 (turun lagi). Was $249 dari cek PopSci 24 Nov, tidak tampil di halaman toko. JANGAN tertukar DCK225D2WWA1195 ($189) atau DCK200D1P1 ($299) |
| 28 | Milwaukee M18 Brushless Compact Drill/Driver Kit 3601-21P | Home Depot | Home | $99.00 | $199.00 | 50% | $100.00 | https://www.homedepot.com/p/Milwaukee-M18-18V-Lithium-Ion-Brushless-Cordless-1-2-in-Compact-Drill-Driver-with-One-2-0-Ah-Battery-Charger-and-Tool-Bag-3601-21P/325479354 | ~08:35 | REAL DEAL | Toko-langsung, dibuka live 28 Nov 00:08 UTC (JSON-LD $99). Was $199 dari PopSci 24 Nov, tidak tampil di halaman toko |
| 30 | Milwaukee M18 5-Tool Combo Kit 3692-25 | Home Depot | Home | $349.00 | $699.00 | 50% | $350.00 | https://www.homedepot.com/p/Milwaukee-M18-18V-Lithium-Ion-Cordless-Combo-Kit-with-Two-Batteries-and-Charger-5-Tool-3692-25/341564749 | ~08:35 | REAL DEAL | Toko-langsung sale $349 (crawl 4 hari). Was $699 TIDAK tampil di halaman toko (Was-v1) |
| 31 | Milwaukee M12 XC 4.0Ah Battery 2-Pack 48-11-2442 | Home Depot | Home | $79.00 | $149.00 | 47% | $70.00 | https://www.homedepot.com/p/Milwaukee-M12-12-Volt-Lithium-Ion-XC-Extended-Capacity-4-0-Ah-Battery-Pack-2-Pack-48-11-2442/317577871 | ~08:35 | REAL DEAL | Toko-langsung (crawl 1–2 hari, "Exclusive, Black Friday"). Baterai tunggal 48-11-2440 ($99) produk berbeda |
| 32 | Dyson V8 Cyclone + Car Cleaning Kit | Dyson | Home | $299.99 | $449.99 | 33% | $150.00 | https://www.dyson.com/vacuum-cleaners/cordless/v8-cyclone/car-cleaning-kit | ~08:30 | REAL DEAL | Toko-langsung (crawl 1 hari) |
| 33 | KitchenAid 5.5Qt Bowl-Lift Stand Mixer KSM55 | Target | Kitchen | $299.99 | $499.99 | 40% | $200.00 | https://www.target.com/p/kitchenaid-5-5qt-bowl-lift-stand-mixer-ksm55-black-matte/-/A-88368977 | ~08:15 | REAL DEAL | Toko-langsung (crawl 3 hari) |
| 34 | Ninja Foodi 6qt 2-Basket Air Fryer DZ090GY | Target | Kitchen | $99.99 | $179.99 | 44% | $80.00 | https://www.target.com/p/ninja-foodi-dz090gy-6qt-2-basket-air-fryer-gray/-/A-94646347 | ~08:15 | REAL DEAL | Toko-langsung $99.99 InStock (crawl 1 hari). Was $179.99 TIDAK tampil di snippet (Was-v1) |
| 36 | Cuisinart 1800W Air Fryer Toaster Oven CTOA-122NAS | Target | Kitchen | $99.99 | $229.99 | 57% | $130.00 | https://www.target.com/p/cuisinart-1800w-air-fryer-toaster-oven-stainless-steel-finish/-/A-92969684 | ~08:15 | REAL DEAL | Toko-langsung (crawl 1 hari) |
| 37 | Keurig K-Supreme Gen 2 Coffee Maker | Target | Kitchen | $109.99 | $169.99 | 35% | $60.00 | https://www.target.com/p/keurig-k-supreme-gen-2-coffee-maker-black/-/A-1010869242 | ~08:15 | REAL DEAL | Toko-langsung $109.99 reg $169.99, InStock (crawl 3 hari) |
| 40 | LEGO Technic Koenigsegg Jesko Absolut Grey 42173 | Walmart | Toys | **$24.99** | **$49.99** | 50% | $25.00 | https://www.walmart.com/ip/LEGO-Technic-Koenigsegg-Jesko-Absolut-Grey-Hypercar-Sports-Car-Building-Toy-Set-Boys-Girls-Vehicle-Racing-Car-Kids-Buildable-Model-Kit-Sports-Car-Toy/5305163212 | ~08:25 | REAL DEAL | Toko-langsung. HARGA BERUBAH: v1 $25.00/$50.00 → $24.99/$49.99 |
| 41 | Concord Bikes 16" Kids Bike (Blue) | Walmart | Toys | $40.00 | $148.00 | 73% | $108.00 | https://www.walmart.com/ip/Concord-Bikes-16-inch-Kids-Unisex-Bike-Blue-Fits-Riders-42-48-in/17412171941 | ~08:25 | REAL DEAL | Toko-langsung (crawl 1–3 hari). Diskon % TERBESAR. STOK: satu listing menyebut Out of stock |
| 42 | LEGO Friends Panda Sanctuary 42648 | Walmart | Toys | $15.00 | $29.99 | 50% | $14.99 | https://www.walmart.com/ip/13965421347 | ~08:25 | REAL DEAL | Toko-langsung |
| 43 | LEGO Creator 3-in-1 Cute Animals Red Panda 31394 | Walmart | Toys | $15.00 | $29.99 | 50% | $14.99 | https://www.walmart.com/ip/LEGO-Creator-3-1-Cute-Animals-Red-Panda-Building-Toy-Girls-Boys-Ages-8-3-Building-Options-Bookshelf-Bedroom-Decor-Gift-Idea-Kids-31394/18640609617 | ~08:25 | REAL DEAL | Toko-langsung (crawl 1 hari). "65% of this deal is gone" |
| 44 | Barbie Careers Snowboarder Doll | Walmart | Toys | $10.00 | $19.99 | 50% | $9.99 | https://www.walmart.com/ip/Barbie-Careers-Snowboarder-Doll-in-Pink-Jacket-with-10-Accessories-Including-Color-Change-Snowboard/17704462372 | ~08:25 | REAL DEAL | Toko-langsung |
| 45 | Hot Wheels Action Loop Cyclone Challenge Track Set + 5 Cars (Walmart Exclusive) | Walmart | Toys | $20.00 | $39.99 | 50% | $19.99 | https://www.walmart.com/ip/Hot-Wheels-Action-Loop-Cyclone-Challenge-Track-Set-with-5-Die-Cast-Toy-Cars-Walmart-Exclusive/18957021849 | ~08:25 | REAL DEAL | Toko-langsung $20.00 was $39.99 (crawl 7 hari) + halaman kategori Walmart. Versi 1 mobil juga $20 tapi OutOfStock — jangan tertukar |
| 46 | Calvin Klein Hooded Packable Jacket (Men) | Macy's | Fashion | **$79.99** | $225.00 | 64% | $145.01 | https://www.macys.com/shop/product/calvin-klein-mens-hooded-packable-jacket?ID=27268843&swatchColor=Charcoal&swatchSize=M | ~08:40 | REAL DEAL | Toko-langsung (hal. kategori crawl 1 hari). HARGA BERUBAH: v1 $80.00 → $79.99 |
| 47 | Tommy Hilfiger Hooded Puffer Jacket (Men) | Macy's | Fashion | $69.99 | $225.00 | 69% | $155.01 | https://www.macys.com/shop/product/tommy-hilfiger-mens-hooded-puffer-jacket?ID=27230602 | ~08:40 | REAL DEAL | Toko-langsung (crawl 1 hari) |
| 48 | Lauren Ralph Lauren Hooded Puffer Coat (Women, faux-fur) | Macy's | Fashion | $129.99 | $325.00 | 60% | $195.01 | https://www.macys.com/shop/product/lauren-ralph-lauren-womens-hooded-puffer-coat?ID=26645792 | ~08:40 | REAL DEAL | Toko-langsung (hal. brand crawl 1 hari: $129.99, 60% off). Was $325 implisit dari 60% off |
| 50 | Club Room Lammar Chelsea Boots (Men) | Macy's | Fashion | **$29.99** | **$79.99** | 63% | $50.00 | https://www.macys.com/shop/product/club-room-lammar-slip-on-suede-chelsea-boots-macys-exclusive?ID=26770151&swatchColor=Olive+Brown&swatchSize=7.5 | ~08:40 | REAL DEAL | Toko-langsung $29.99 (63% off) $79.99, InStock (crawl 10 hari). HARGA BERUBAH: v1 $30.00/$80.00 → $29.99/$79.99 |
| 51 | Cole Haan Grand Crosscourt Daily Slip-On Sneakers (Men) | Macy's | Fashion | $95.00 | $190.00 | 50% | $95.00 | https://www.macys.com/shop/product/cole-haan-mens-grand-crosscourt-daily-lace-to-toe-slip-on-sneakers?ID=25894089&swatchColor=Birch+Beige+Nubuck&swatchSize=8 | ~08:40 | REAL DEAL | Toko-langsung (crawl 2 hari) |
| 52 | Kate Spade Hudson Pebbled Leather Flap Small Shoulder Bag | Macy's | Fashion | $196.80 | $328.00 | 40% | $131.20 | https://www.macys.com/shop/product/kate-spade-new-york-hudson-small-pebbled-leather-flap-shoulder-bag?ID=18435911&swatchColor=Peach+Sugar | ~08:40 | REAL DEAL | Toko-langsung, Black Friday Deal (crawl 2 hari) |
| 53 | Dyson Airwrap Origin (Nickel/Copper) | Dyson | Beauty | $399.99 | $549.99 | 27% | $150.00 | https://www.dyson.com/hair-care/hair-stylers/airwrap-origin/nickel-copper | ~08:30 | REAL DEAL | Toko-langsung, InStock (crawl 1 hari) |
| 54 | Dyson Supersonic Nural (Ceramic Khaki) | Dyson | Beauty | $329.99 | **$429.99** | 23% | $100.00 | https://www.dyson.com/hair-care/hair-dryers/supersonic-nural/ceramic-khaki | ~08:30 | REAL DEAL | Toko-langsung (crawl 1 hari). HARGA BERUBAH: was v1 $399.99 → $429.99 (diskon 18% → 23%). Warna lain $349.99 was $449.99 |
| 55 | Dyson Supersonic r (Jasper Plum) | Dyson | Beauty | **$449.99** | **$549.99** | 18% | $100.00 | https://www.dyson.com/hair-care/hair-dryers/supersonic-r/jasper-plum | ~08:30 | REAL DEAL | Toko-langsung. HARGA BERUBAH: v1 $459.99/$649.99 → $449.99/$549.99 (diskon 29% → 18%). Hemat tetap $100 |
| 56 | Dyson Supersonic Origin (Black/Nickel) | Dyson | Beauty | **$279.99** | $399.99 | 30% | $120.00 | https://www.dyson.com/hair-care/hair-dryers/supersonic-origin/black-nickel | ~08:30 | REAL DEAL | Toko-langsung (crawl 1 hari). HARGA BERUBAH: v1 $280.00 → $279.99 |

## Tabel 2 — 7 deal PENGGANTI (semua harga + URL produk terverifikasi 28 Nov 2026)

| ID | Produk | Toko | Kat. | Sale | Was | Diskon | Hemat | URL PRODUK | Jam cek | Verdict | Bukti / catatan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R1 | PlayStation DualSense Edge Wireless Controller | Walmart | Gaming | $169.00 | $199.99 | 15% | $30.99 | https://www.walmart.com/ip/Sony-PS5-DualSense-Edge-Wireless-Controller/1707140316 | ~08:50 | REAL DEAL | Toko-langsung (crawl 4–9 hari). Mengganti Amazon #18 (DualSense Edge) |
| R2 | Ninja Air Fryer Pro XL 6.5Qt AF181 | Target | Kitchen | $99.99 | $179.99 | 44% | $80.00 | https://www.target.com/c/air-fryers-kitchen-appliances-dining/free-standing/ninja/-/N-ncrpxZ5em1p | ~08:50 | REAL DEAL | Toko-listing Target $99.99 reg $179.99 (crawl 1–2 hari); URL /p/ tidak dikembalikan mesin pencari, bukti pakai halaman kategori Target sendiri. Mengganti Amazon #35 (AF181 yang sama, di Target). Harga sempat $129.99 (10 Nov) → $99.99 sekarang |
| R3 | Dyson Airwrap i.d. Straight+Wavy (Ceramic Pink/Rose Gold) | Dyson | Beauty | $499.99 | $649.99 | 23% | $150.00 | https://www.dyson.com/hair-care/hair-stylers/airwrap-id/straight-wavy-ceramic-pink-rose-gold | ~08:50 | REAL DEAL | Toko-langsung, In stock (crawl 12 jam). Mengganti slot Beauty yang hilang (tidak ada; Beauty utuh, ini penambah) |
| R4 | DeWalt 20V MAX 2.0Ah Battery 2-Pack DCB203-2 | Home Depot | Home | $79.00 | $169.00 | 53% | $90.00 | https://www.homedepot.com/p/DEWALT-20V-MAX-Lithium-Ion-2-0Ah-Battery-2-Pack-DCB203-2/204222440 | ~08:50 | REAL DEAL | Toko-langsung $79 (JSON-LD, crawl 1–2 hari) + tabel compare $79/$169. Mengganti Home Depot #29 (Ryobi, dibuang) |
| R5 | Calvin Klein Hooded & Quilted Packable Jacket (Men) | Macy's | Fashion | $67.50 | $225.00 | 70% | $157.50 | https://www.macys.com/shop/product/calvin-klein-mens-hooded-quilted-packable-jacket?ID=14492423 | ~08:50 | REAL DEAL | Toko-langsung $67.50, 70% off, Black Friday Deal (hal. brand crawl 8 hari; hal. produk crawl 33 hari). Mengganti Macy's #49 (Cole Haan, dibuang) |
| R6 | Concord Bikes 20" Kids Bike (Blue/Green) | Walmart | Toys | $44.00 | $88.00 | 50% | $44.00 | https://www.walmart.com/ip/Concord-Bikes-20-in-Kids-Bike-Blue-and-Green-Fits-Riders-44-in-56-in-Unisex/17452705216 | ~08:50 | REAL DEAL | Toko-langsung $44.00 InStock, Black Friday Deal, 2K+ bought (crawl 1 hari). Penambah Toys |
| R7 | LEGO Bluey: Bluey's Beach & Family Car Trip 11202 | Walmart | Toys | $15.00 | $29.49 | 49% | $14.49 | https://business.walmart.com/ip/info/13998857261 | ~08:50 | REAL DEAL | Harga $15.00 was $29.49 di halaman produk Walmart Business + halaman toko Walmart (crawl 1–3 hari, Black Friday Deal). URL /ip/ walmart.com biasa tidak dikembalikan; yang dipakai halaman produk business.walmart.com. Penambah Toys |

## Deal DIBUANG

### A. Ditolak karena harga tidak terverifikasi / produk tidak dijual (2 deal)
| ID | Produk | Toko | Alasan |
|---|---|---|---|
| 49 | Cole Haan Classic Fit Car Coat | Macy's | Halaman produk Macy's (ID 11350588, crawl 2 hari) menampilkan Price $0.00, Availability OutOfStock. Crawl lama (90 hari) menunjukkan $147.50 (50% off) $295.00. Harga v1 ($89.00/$298.00) tidak ditemukan di mana pun di halaman toko. Produk praktis tidak dijual lagi → BUANG. |
| 29 | Ryobi ONE+ 18V 4.0Ah Battery 2-Pack PBP2005 | Home Depot | Halaman produk DIBUKA LIVE 28 Nov 00:11 UTC: JSON-LD price **$149**, tanpa badge Black Friday. Harga v1 ($99.00/$229.00) ternyata salah baca tabel compare lama — kolom $99.00 di tabel itu baterai lain, dan crawl segar (2 hari) juga menunjukkan $149. Tidak ada diskon (harga reguler $149) → BUANG. Diganti R4 (DeWalt DCB203-2 $79/$169). |

### B. Ditolak karena halaman toko tidak bisa diakses — Amazon (14 deal)
Amazon.com mengembalikan HTTP 403 pada dua percobaan `browser.open` (AirPods Pro 3, Samsung 9100 Pro) dan indeks pencarian tidak memuat satu pun harga terkini dari amazon.com sendiri. Sesuai aturan tugas (roundup bukan bukti harga), ke-14 deal di bawah DIBUANG dari tabel utama. Detail harga tracker ada di Lampiran A.

| ID | Produk | Harga v1 | Alasan buang |
|---|---|---|---|
| 1 | AirPods Pro 3 | $149.00 / $249.00 | Amazon 403; harga hanya dari tracker |
| 2 | Samsung Galaxy S26 Ultra 256GB | $949.99 / $1,399.99 | Amazon 403; harga hanya dari tracker |
| 3 | Kindle Paperwhite 2024 | $129.99 / $199.99 | Amazon 403; harga hanya dari tracker; was $199.99 diragukan (itu harga model 2026, bukan model 2024) |
| 4 | Samsung 9100 Pro SSD 2TB | $349.99 / $679.99 | Amazon 403; harga hanya dari tracker; "list" $679.97 mungkin melebih-lebihkan (harga pra-sale $399.99 menurut satu sumber) |
| 5 | Apple AirTag (2nd gen) | $18.00 / $29.00 | Amazon 403; harga hanya dari tracker; ASIN tidak tertangkap |
| 18 | DualSense Edge | $169.00 / $199.99 | Amazon 403; harga hanya dari tracker; ASIN tidak tertangkap. Diganti R1 (versi Walmart, terverifikasi) |
| 21 | Fire TV Stick 4K | $19.99 / $59.99 | Amazon 403; harga hanya dari tracker; ASIN tidak tertangkap; Amazon menggabungkan model 4K/4K Plus ke satu model baru (Vega OS) — #21 dan #22 mungkin kini produk yang sama |
| 22 | Fire TV Stick 4K Plus | $29.99 / $69.99 | Amazon 403; harga hanya dari tracker; ASIN tidak tertangkap; kemungkinan duplikat #21 (lihat atas) |
| 23 | Echo Studio | $159.99 / $219.99 | Amazon 403; harga hanya dari tracker; model B0DMQ1QMVV. Produk yang sama $159.99 di Best Buy (halaman toko, crawl 2 hari) tapi itu Best Buy, bukan Amazon |
| 24 | Blink Mini 2K Plus | $15.00 / $39.00 | Amazon 403; harga hanya dari tracker; KONFLIK HARGA: beberapa sumber segar menyebut $15.99 (was $39.99), bukan $15.00 |
| 25 | Kasa Smart Bulb KL110 | $7.00 / $16.00 | Amazon 403; harga hanya dari tracker; KONFLIK HARGA: sumber segar menyebut $7.99 (reg $11.99), 33% off — bukan $7.00/$16.00 (56%) |
| 35 | Ninja Air Fryer Pro XL AF181 | $99.99 / $189.99 | Amazon 403; harga hanya dari tracker. Diganti R2 (versi Target, terverifikasi) |
| 38 | Breville Barista Pro BES878BSS | $564.95 / $849.95 | Amazon 403; harga hanya dari tracker; HARGA BERUBAH: deal kilat $564.95 SUDAH BERAKHIR (StackTheDeal); harga berdiri kini $629.95 (ProductBible, update 22 Nov), hemat $220, 26% |
| 39 | Vitamix 5200 | $299.95 / $499.95 | Amazon 403; harga hanya dari tracker |

## Harga BERUBAH (deal yang dipertahankan) — 10 deal
| ID | Produk | v1 | v2 | Efek |
|---|---|---|---|---|
| 10 | iPhone Air | $799.00 / $1,099.00 | $799.99 / $1,099.99 | +$0.99, diskon tetap 27% |
| 20 | ABS Cyclone Aqua | $1,599.99 / $1,779.99 | $1,599.99 / $1,799.99 | was naik $20, diskon 10% → 11% |
| 27 | DeWalt DCK225D2 | $169.00 / $249.00 | **$149.00** / $249.00 | sale TURUN $20 lagi, diskon 32% → 40% |
| 40 | LEGO Jesko 42173 | $25.00 / $50.00 | $24.99 / $49.99 | −$0.01, diskon tetap 50% |
| 46 | CK Hooded Packable Jacket | $80.00 / $225.00 | $79.99 / $225.00 | −$0.01, diskon tetap 64% |
| 50 | Club Room Lammar Boots | $30.00 / $80.00 | $29.99 / $79.99 | −$0.01, diskon tetap 63% |
| 54 | Dyson Supersonic Nural | $329.99 / $399.99 | $329.99 / **$429.99** | was naik $30, diskon 18% → 23% |
| 55 | Dyson Supersonic r | $459.99 / $649.99 | **$449.99** / **$549.99** | sale −$10, was −$100, diskon 29% → 18%, hemat tetap $100 |
| 56 | Dyson Supersonic Origin | $280.00 / $399.99 | $279.99 / $399.99 | −$0.01, diskon tetap 30% |
| — | (Amazon, tracker saja) Blink Mini #24 | $15.00 / $39.00 | $15.99 / $39.99 | +$0.99; dan Kasa #25 $7.00/$16.00 → $7.99/$11.99; Breville #38 $564.95 → $629.95 (deal kilat berakhir) |

## Ringkasan hitungan akhir (47 deal)

- **Total deal: 47** (v1: 56; dibuang 16; ditambah 7 pengganti). Rentang tugas 40–60: TERPENUHI.
- **Per toko:** Walmart 12 (9 asli + 3 pengganti), Macy's 7 (6+1), Target 6 (5+1), Dyson 6 (5+1), Best Buy 5, Home Depot 5 (4+1), Costco 4, Newegg 2, Amazon 0.
- **Per kategori:** Electronics 9, Toys 8, Fashion 7, Gaming 6, Home 6, Beauty 5, Kitchen 5, Smart Home 1.
- **Diskon % terbesar:** Concord Bikes 16" (Walmart, #41) — 73% ($40.00 dari $148.00, hemat $108.00). Berikutnya: CK Hooded & Quilted Packable Jacket (R5) 70%, Tommy Hilfiger puffer (#47) 69%, Hisense 98" (#7) 68%.
- **Hemat $ terbesar:** Hisense 98" QD5 (Best Buy, #7) — $1,700.00 ($799.99 dari $2,499.99). Berikutnya: LG 77" C6H (Costco, #13) $1,699.01; LG 65" C6 (Best Buy, #8) $1,300.00.
- **Total hemat (47 deal): $9,771.65** (40 deal asli $9,204.67 + 7 pengganti $566.98).
- **Harga berubah:** 10 deal dipertahankan (tabel di atas) + 3 konflik/berubah di Amazon (tracker saja).
- **Deal dibuang:** 16 (2 harga tak terverifikasi/produk tak dijual + 14 Amazon karena halaman toko diblokir).
- **URL produk ketemu:** 45 dari 47 deal final punya URL halaman produk langsung; 2 memakai bukti alternatif dari halaman toko sendiri (R2: halaman kategori Target; R7: halaman produk business.walmart.com). Satu URL memakai sub-halaman Q&A produk Newegg (#14) karena URL /p/ bersih tidak dikembalikan mesin pencari.

## Peringatan stok & akhir sale (untuk builder)
- Costco LG 77" C6H (#13), Nex Playground (#19), Blink bundle (#26): halaman produk OutOfStock online (mungkin tersedia di gudang lokal).
- Concord 16" (#41): satu listing Out of stock. LEGO Red Panda (#43): "65% of this deal is gone".
- Akhir sale (v1, belum diverifikasi ulang): Best Buy mayoritas berakhir Sab 28 Nov 2026; Walmart/Target berakhir Min 29 Nov 2026; Amazon s.d. Sen 30 Nov 2026; Macy's berakhir 28 Nov 2026. Costco: penawaran berlaku s.d. 30 Nov 2026 (tertera di halaman produk).
- Was-price yang TIDAK tampil di halaman toko hari ini (diskon % bertumpu pada v1/roundup): Costco keempatnya (#12, #13, #19, #26 sebagian), Walmart #15/#16, Home Depot #27/#28/#30, Target #34. Builder sebaiknya tidak menampilkan "% off" untuk baris ini tanpa catatan, atau tampilkan sale price saja.

## Lampiran A — 14 deal Amazon (DIBUANG dari tabel utama; harga dari tracker independen, BUKAN bukti toko)
Keputusan ada di parent/builder: kalau aturan bukti dilonggarkan untuk Amazon (halaman diblokir 403, bukan karena deal tidak ada), deal-deal ini bisa dikembalikan apa adanya — semuanya terkonfirmasi oleh ≥2 tracker pada 27 Nov 2026 dan Amazon Black Friday Week berjalan 19–30 Nov 2026.

| ID | Produk | Sale (tracker) | Was | Diskon | Hemat | URL / ASIN | Sumber tracker (27 Nov 2026, kecuali disebut) |
|---|---|---|---|---|---|---|---|
| 1 | AirPods Pro 3 | $149.00 | $249.00 | 40% | $100.00 | https://www.amazon.com/dp/B0FQFB8FMG | 9to5Mac (update 26 Nov), CNN, The Verge; $149 juga di Walmart, $149.99 di Best Buy |
| 2 | Galaxy S26 Ultra 256GB | $949.99 | $1,399.99 | 32% | $450.00 | https://www.amazon.com/dp/B0GLJMVJ8X (512GB: B0GGV63SN7) | PCGuide 27 Nov, GizmoChina 27 Nov (live, in stock, s.d. 30 Nov PT) |
| 3 | Kindle Paperwhite 2024 | $129.99 | $199.99 | 35% | $70.00 | https://www.amazon.com/dp/B0DFYWDGW6 (juga B0CFPJYX7P) | PopSci, MacObserver 23 Nov, ProductBible 22 Nov. CATATAN: $199.99 adalah harga model 2026 yang baru; vs harga luncur model 2024 ($159.99) hemat sebenarnya ~$30. Model ini diganti Okt 2026, listing berbanner "newer model exists" |
| 4 | Samsung 9100 Pro SSD 2TB | $349.99 | $679.97 | 49% | $329.98 | https://www.amazon.com/dp/B0DX2DPJZ5 | PCGuide 27 Nov, DatacenterDisk (dicek 27 Nov 05:49 UTC), screenshot halaman Amazon di Threads. CATATAN: satu sumber menyebut harga pra-sale $399.99 — "list" $679.97 mungkin melebih-lebihkan hemat |
| 5 | Apple AirTag (2nd gen) | $18.00 | $29.00 | 38% | $11.00 | ASIN tidak tertangkap | The Points Guy 27 Nov 08:00 EST, CNN, MacRumors 27 Nov, AppleInsider 24 Nov, 9to5Toys; 4-pack $79.99 (reg $99.99); screenshot halaman Amazon di Instagram 27 Nov |
| 18 | DualSense Edge | $169.00 | $199.99 | 15% | $30.99 | ASIN tidak tertangkap | The Shortcut 27 Nov, Gizmodo, Kotaku 26–27 Nov, GameRant; promo Sony s.d. 14 Des |
| 21 | Fire TV Stick 4K | $19.99 | $59.99 | 67% | $40.00 | ASIN tidak tertangkap | PCWorld 27 Nov, 9to5Toys, UberGizmo; harga terendah sepanjang masa. PCWorld: Amazon menggabungkan Fire TV Stick 4K Select + 4K Plus ke satu model baru "Fire TV Stick 4K" (Vega OS) — #21 dan #22 mungkin kini produk yang sama |
| 22 | Fire TV Stick 4K Plus | $29.99 | $69.99 | 57% | $40.00 | ASIN tidak tertangkap | Haldergroup (23 Nov); lihat catatan konsolidasi model di #21 |
| 23 | Echo Studio | $159.99 | $219.99 | 27% | $60.00 | Model B0DMQ1QMVV (dp URL tidak terverifikasi — tidak ditebak) | The Shortcut 27 Nov, BasketPrice (terverifikasi 27 Nov 14:53 UTC), Security.org. Cross-check: produk sama $159.99 di Best Buy (halaman toko, crawl 2 hari) |
| 24 | Blink Mini 2K Plus | **$15.99** | $39.99 | 60% | $24.00 | ASIN tidak tertangkap | Tom's Guide/Gizmodo $15; How-To Geek, XDA, Sweet2Save, SmartHomeGen (cek halaman Amazon 21 Nov) $15.99. Kemungkinan harga kini $15.99, bukan $15.00 (v1) |
| 25 | Kasa Smart Bulb KL110 | **$7.99** | **$11.99** | 33% | $4.00 | https://www.amazon.com/dp/B07G1PH3JL | DealBrainer (crawl <1 jam) $7.99 reg $11.99; GetFindsy $7.99, 33% off; SmartHomePerfected (cek 16 Nov): harga coret memang harga jual nyata selama berbulan-bulan. v1 ($7.00/$16.00, 56%) kemungkinan salah |
| 35 | Ninja Air Fryer Pro XL AF181 | $99.99 | $189.99 | 47% | $90.00 | ASIN tidak tertangkap | PopSci, SouthernSavers, StackTheDeal, Keendeals (update 25 Nov). ProductBible mencatat $98.99 / list $179.99 (23 Nov) — selisih $1 |
| 38 | Breville Barista Pro BES878BSS | **$629.99** | $849.95 | 26% | $220.00 | ASIN tidak tertangkap | ProductBible update 22 Nov: $629.95 (harga berdiri). Deal kilat $564.95 (PopSci, StackTheDeal 19 Nov) SUDAH BERAKHIR. Business Insider menyebut $629.95 harga terendah yang pernah mereka lihat |
| 39 | Vitamix 5200 | $299.95 | $499.95 | 40% | $200.00 | https://www.amazon.com/dp/B004F9L4EI | ProductBible (cek Amazon 22 Nov), PopSci, The Gadgeteer, Slickdeals; $45 di bawah Prime Day; Vitamix.com sendiri $499.95 |

## Lampiran B — Kandidat pengganti lain yang sempat terlihat (BELUM diverifikasi penuh, jangan dipakai tanpa cek ulang)
- Walmart DualSense Edge sudah dipakai sebagai R1. Walmart LEGO Bluey sudah dipakai sebagai R7.
- Macy's Tommy Hilfiger Quilted Puffer $67.50, 70% off (terlihat di halaman kategori Macy's).
- Best Buy LG 65" NU700B $299.99 (terlihat di halaman LG C6; harga biasa tidak diketahui).
- Costco Samsung S90H OLED $1,399.99–$1,899.99 (Holiday Savings; rentang harga terlalu kabur, kemungkinan tidak bisa dipakai).
- Home Depot DeWalt 20V 2.0Ah battery 2-pack sudah dipakai sebagai R4.

---
*File ini: `research-deals-v2.md`. `app/data.js` TIDAK diubah. Tidak ada submit. Catatan kerja interim ada di `v2-notes.md` (bukan deliverable).*
