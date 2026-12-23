// Format tiap baris: ungkapan | arti | contoh kalimat
const DAYS = [
["Small Talk & Greetings", `
How's it going?|Apa kabar?|Hey, how's it going? Busy morning?
I can't complain.|Baik-baik saja|I can't complain. Work's been pretty steady.
Long time no see.|Lama tidak bertemu|Long time no see! Where have you been?
What have you been up to?|Lagi sibuk apa?|So, what have you been up to lately?
catch up|ngobrol melepas kangen|Let's grab a coffee and catch up.
hit it off|langsung akrab|I met my roommate and we hit it off right away.
I'm still settling in.|Aku masih beradaptasi|I moved here last week, so I'm still settling in.
break the ice|mencairkan suasana|A quick joke really helps break the ice.
That sounds awesome.|Kedengarannya seru|A trip to Niagara Falls? That sounds awesome.
I hear you.|Aku paham maksudmu|I hear you. Rent here is no joke.
no worries|santai, tidak apa-apa|No worries, take your time.
It was great chatting with you.|Senang ngobrol denganmu|It was great chatting with you. See you around!
I've got to get going.|Aku harus pergi|I've got to get going, or I'll miss my train.
Take it easy.|Hati-hati, santai ya|All right, take it easy!
genuinely|sungguh-sungguh, tulus|I'm genuinely glad we met.`],
["Getting Around", `
How do I get to...?|Bagaimana ke...?|Excuse me, how do I get to Penn Station?
hop on|naik (bus/kereta)|Just hop on the downtown train.
get off|turun|You get off at the third stop.
transfer|pindah jalur|You'll have to transfer at Times Square.
a couple of blocks|beberapa blok|The pharmacy is a couple of blocks from here.
head uptown|menuju arah utara kota|I'm heading uptown after work.
rush hour|jam sibuk|The subway is packed during rush hour.
stuck in traffic|kena macet|Sorry, I'm stuck in traffic.
running late|bakal telat|I'm running about ten minutes late.
give someone a ride|memberi tumpangan|Could you give me a ride to work?
drop me off|turunkan aku|You can drop me off at the corner.
pick someone up|menjemput|My coworker will pick me up at seven.
within walking distance|bisa jalan kaki|The grocery store is within walking distance.
Am I going the right way?|Apa arahku benar?|Am I going the right way for Central Park?
approximately|kira-kira|The ride takes approximately forty minutes.`],
["Shopping & Money", `
I'm just browsing.|Cuma lihat-lihat|No thanks, I'm just browsing.
Do you carry...?|Apa toko ini jual...?|Do you carry halal chicken?
try it on|mencoba (baju)|Can I try it on?
It's a good deal.|Harganya bagus|Two for ten dollars? That's a good deal.
a rip-off|kemahalan|Eight dollars for water is a rip-off.
on sale|sedang diskon|Are these shoes on sale?
ring up|menghitung di kasir|I think you rang that up twice.
Paper or plastic?|Kantong kertas atau plastik?|Paper or plastic? Paper is fine, thanks.
split the bill|patungan|Do you want to split the bill?
It's on me.|Aku yang traktir|Put your wallet away, it's on me.
get a refund|minta uang kembali|I'd like to get a refund, please.
exchange|tukar barang|Can I exchange this for a smaller size?
afford|mampu membeli|I can't afford a car right now.
cut back on|mengurangi|I'm cutting back on eating out.
on a tight budget|keuangan sedang pas-pasan|I'm on a tight budget this month.`],
["Apartment & Home", `
sign a lease|tanda tangan kontrak sewa|I just signed a one-year lease.
utilities|listrik, air, gas|Are utilities included in the rent?
security deposit|uang jaminan|The security deposit is one month's rent.
landlord|pemilik tempat sewa|I'll text my landlord about it.
move in|mulai menempati|When can I move in?
The sink is clogged.|Wastafel mampet|The sink is clogged again.
leak|bocor|There's a leak under the bathroom sink.
out of order|rusak|The elevator is out of order.
take out the trash|buang sampah|It's your turn to take out the trash.
do the laundry|mencuci baju|I usually do the laundry on Sundays.
run out of|kehabisan|We've run out of dish soap.
pitch in|ikut membantu atau patungan|If everyone pitches in, it'll be quick.
tidy up|beres-beres|Let me tidy up before they come over.
come over|mampir ke rumah|Why don't you come over tonight?
It slipped my mind.|Aku lupa|Sorry about the trash, it slipped my mind.`],
["Health & Services", `
I'd like to make an appointment.|Mau buat janji|Hi, I'd like to make an appointment for Friday.
come down with|mulai kena (sakit)|I think I'm coming down with a cold.
under the weather|kurang enak badan|I'm feeling a bit under the weather.
It's been bothering me.|Sudah mengganggu|My back has been bothering me for days.
over the counter|obat bebas tanpa resep|You can get that over the counter.
prescription|resep dokter|I'm here to pick up a prescription.
side effects|efek samping|Does it have any side effects?
Do you take my insurance?|Terima asuransiku?|Before I book, do you take my insurance?
open an account|buka rekening|I'd like to open a checking account.
fill out a form|mengisi formulir|Please fill out this form.
Could you walk me through it?|Bisa jelaskan langkahnya?|I'm new to this. Could you walk me through it?
on hold|menunggu di telepon|I've been on hold for twenty minutes.
follow up|menindaklanjuti|I'm calling to follow up on my application.
take its toll|lama-lama berdampak|Night shifts can really take their toll.
call in sick|izin sakit|I have to call in sick today.`],
["Sound Smart, Stay Natural", `
That makes sense.|Masuk akal|Oh, that makes sense now.
We're on the same page.|Kita sepaham|Great, so we're on the same page.
I didn't see that coming.|Tidak kusangka|He quit? I didn't see that coming.
Let's not jump to conclusions.|Jangan buru-buru menyimpulkan|Let's not jump to conclusions yet.
I'll get back to you on that.|Nanti kukabari|Good question. I'll get back to you on that.
Easier said than done.|Lebih mudah diomongkan|Saving money here is easier said than done.
I'm not a hundred percent sure.|Aku belum yakin betul|I'm not a hundred percent sure, but I think so.
Correct me if I'm wrong.|Koreksi kalau aku salah|Correct me if I'm wrong, but it closes at nine.
To be honest,|Jujur saja,|To be honest, I'd rather stay in tonight.
I'd rather...|Aku lebih pilih...|I'd rather walk than take a cab.
come up with|menemukan ide|She came up with a great idea.
figure out|mencari tahu solusinya|Give me a second to figure this out.
pay off|membuahkan hasil|All that practice is going to pay off.
largely|sebagian besar|It's largely a matter of confidence.
I'm looking forward to it.|Aku menantikannya|Dinner on Saturday? I'm looking forward to it.`]
];

// Tanya jawab per hari: pertanyaan | ungkapan target | contoh jawaban
const QA = [`
Hey! How's it going?|can't complain|I can't complain. How about you?
You're new here, right? How are things?|settling in|Yes, I'm still settling in, but everyone's been really nice.
We haven't talked in ages! What's new?|long time no see|Long time no see! I moved to New York last month.
Do you want to grab coffee this week?|catch up|Sure, I'd love to catch up.
I have to run. Nice talking to you!|great chatting with you|It was great chatting with you. Take it easy!`,`
Why are you late this morning?|stuck in traffic|Sorry, I was stuck in traffic.
Excuse me, how can I get to Times Square from here?|hop on|Just hop on the downtown train.
How far is the grocery store?|within walking distance|It's within walking distance, just a couple of blocks.
Where should I stop the car?|drop me off|You can drop me off at the corner.
Where are you headed after work?|heading uptown|I'm heading uptown to see a friend.`,`
Hi there! Can I help you find anything?|just browsing|No thanks, I'm just browsing.
These jeans come in medium and large. What do you think?|try it on|The medium looks good. Can I try it on?
Why don't you eat out much these days?|cutting back|I'm cutting back on eating out to save money.
This jacket doesn't fit. What would you like to do?|get a refund|I'd like to get a refund, please.
Who's paying for lunch today?|it's on me|Don't worry about it, it's on me.`,`
What seems to be the problem in the kitchen?|clogged|The sink is clogged again.
Why can't we wash the dishes?|run out of|We've run out of dish soap.
Did you take out the trash last night?|slipped my mind|Sorry, it slipped my mind. I'll do it now.
Are you happy with your new apartment?|signed a|Yes, I just signed a one-year lease.
The house is a mess. What should we do?|pitch in|If we all pitch in, we'll finish quickly.`,`
You don't look well. Are you okay?|under the weather|I'm feeling a bit under the weather.
How can I help you at the clinic today?|make an appointment|I'd like to make an appointment, please.
This bank form is confusing, isn't it?|walk me through|It is. Could you walk me through it?
Will you make it to your shift today?|call in sick|No, I have to call in sick today.
Why are you calling the office again?|follow up|I'm calling to follow up on my application.`,`
Can you work a double shift on Friday?|get back to you|I'll get back to you on that by tonight.
So we start at seven tomorrow, right?|same page|Yes, we're on the same page.
Did you hear the manager quit?|didn't see that coming|Wow, I didn't see that coming.
Want to go out tonight?|i'd rather|To be honest, I'd rather stay in.
Do you think your English is getting better?|pay off|Yes, all that practice is starting to pay off.`
].map(t=>t.trim().split('\n').map(l=>l.split('|')));

// ===== Minggu 2 (cafe), 3 (restoran), 4 (interview & lancar) =====
const add=(title,words,qa)=>{DAYS.push([title,words]);QA.push(qa.trim().split('\n').map(l=>l.split('|')))};

add("Cafe: Taking Orders",`
What can I get started for you?|Mau pesan apa?|Hi there! What can I get started for you?
For here or to go?|Minum di sini atau dibawa?|Is that for here or to go?
Anything else for you?|Ada tambahan?|Great choice. Anything else for you?
Can I get a name for the order?|Atas nama siapa?|Can I get a name for the order, please?
Go ahead whenever you're ready.|Silakan kalau sudah siap|Go ahead whenever you're ready, no rush.
Take your time.|Santai saja|Take your time, the menu is pretty long.
Would you like to make that a combo?|Mau dibuat paket?|Would you like to make that a combo for two dollars more?
Just to confirm,|Saya pastikan ya,|Just to confirm, that's two lattes and one bagel.
Did I get that right?|Sudah benar?|One cappuccino, extra hot. Did I get that right?
It'll be right up.|Segera siap|Have a seat, it'll be right up.
What size would you like?|Mau ukuran apa?|What size would you like for that?
We're all out of|Sudah habis|Sorry, we're all out of croissants.
Can I interest you in...?|Mau coba...?|Can I interest you in a fresh muffin?
next in line|antrean berikutnya|I can help the next in line.
I'll have that ready for you.|Nanti saya siapkan|I'll have that ready for you in a few minutes.`,`
You're next. What would you say to the customer?|what can i get|Hi there! What can I get started for you?
How do you ask where they will drink it?|for here or to go|Is that for here or to go?
How do you repeat the order to check it?|just to confirm|Just to confirm, that's one iced latte.
The customer is still reading the menu. What do you say?|take your time|No rush, take your time.
A customer asks for a croissant, but there are none. What do you say?|all out of|Sorry, we're all out of croissants today.`);

add("Cafe: Drinks & Custom Orders",`
a shot of espresso|satu shot espresso|Can I add a shot of espresso?
oat milk|susu oat|We can make that with oat milk.
decaf|tanpa kafein|I'll take a decaf, please.
half sweet|manisnya separuh|Could you make it half sweet?
light ice|es sedikit|I'd like an iced tea with light ice.
on the side|dipisah|Can I get the cream on the side?
whipped cream|krim kocok|Do you want whipped cream on top?
a splash of|sedikit saja (cairan)|Just a splash of milk, please.
drip coffee|kopi seduh biasa|Our drip coffee is fresh.
pour-over|kopi seduh manual|The pour-over takes about four minutes.
It comes with|Sudah termasuk|It comes with vanilla syrup.
steamed milk|susu panas berbusa|A latte is mostly espresso and steamed milk.
Would you like room for cream?|Disisakan ruang untuk krim?|Would you like room for cream in that?
seasonal|musiman|The seasonal drink is pumpkin spice.
swap|ganti|Can I swap the syrup for honey?`,`
A customer can't drink regular milk. What do you offer?|oat milk|No problem, we can make it with oat milk.
The customer finds it too sweet. What do you offer?|half sweet|I can make it half sweet for you.
They want more caffeine. What do you suggest?|shot of espresso|I can add a shot of espresso.
How do you ask about space for cream?|room for cream|Would you like room for cream?
What if they don't want sauce poured on the food?|on the side|Sure, I'll put the sauce on the side.`);

add("Cafe: Register & Payment",`
Your total comes to|Totalnya|Your total comes to twelve fifty.
Cash or card?|Tunai atau kartu?|Will that be cash or card?
You can tap or insert your card.|Bisa tap atau masukkan kartu|You can tap or insert your card right here.
It got declined.|Kartunya ditolak|I'm sorry, it got declined.
Would you like a receipt?|Mau struk?|Would you like a receipt with that?
Out of twenty?|Uangnya dua puluh ya?|Out of twenty? Here's your change.
keep the change|ambil saja kembaliannya|Keep the change, have a good one.
leave a tip|memberi tip|Many people leave a tip at the counter.
gift card|kartu hadiah|You can use a gift card too.
void|membatalkan transaksi|I need to void that order.
overcharge|kelebihan menagih|I think we overcharged you, let me fix that.
break a fifty|menukar pecahan lima puluh|Can you break a fifty for me?
loyalty program|program pelanggan setia|Do you want to join our loyalty program?
on the house|gratis dari kami|Your coffee is on the house today.
Have a good one!|Semoga harimu baik!|Thanks a lot. Have a good one!`,`
The order is twelve dollars. How do you tell the customer?|your total comes to|Your total comes to twelve dollars.
The card does not work. What do you say politely?|declined|I'm sorry, it looks like the card got declined.
You made them wait too long. How do you offer a free drink?|on the house|I'm sorry about the wait. This one's on the house.
The customer was charged twice. What do you say?|let me fix that|I'm so sorry about that. Let me fix that right away.
How do you say goodbye at the counter?|have a good one|Thank you! Have a good one.`);

add("Cafe: Handling Problems",`
I'm so sorry about that.|Maaf sekali|I'm so sorry about that, let me help.
Let me remake that for you.|Saya buatkan ulang ya|Let me remake that for you right away.
My apologies for the wait.|Maaf sudah menunggu|My apologies for the wait, we're short today.
mix-up|kekeliruan|There was a mix-up with your order.
I understand how frustrating that is.|Saya paham itu menjengkelkan|I understand how frustrating that is.
Let me make it right.|Biar saya perbaiki|Let me make it right for you.
lukewarm|suam-suam kuku|Sorry your latte was lukewarm.
spill|tumpah|Watch out, there's a spill near the door.
Bear with me.|Mohon sabar sebentar|Bear with me, the register is slow today.
get the manager|memanggil manajer|I'll get the manager for you.
straighten out|meluruskan masalah|Let's straighten this out.
follow through|menepati sampai tuntas|I'll follow through on that for you.
calm down|tenang|Let's all calm down and sort it out.
I appreciate your patience.|Terima kasih sudah sabar|I appreciate your patience.
backed up|menumpuk, antre panjang|We're a little backed up right now.`,`
A customer says the coffee is cold. What do you do?|remake that|I'm so sorry. Let me remake that for you.
The line is very long. How do you apologize?|apologies for the wait|My apologies for the wait.
The computer is slow. What do you ask the customer?|bear with me|Please bear with me for a moment.
Two orders got switched. How do you explain?|mix-up|I'm sorry, there was a mix-up with your order.
They waited calmly. How do you thank them?|appreciate your patience|I really appreciate your patience.`);

add("Cafe: Coworkers & Shifts",`
Can you cover my shift?|Bisa gantikan shiftku?|Can you cover my shift on Sunday?
swap shifts|tukar jadwal|Do you want to swap shifts this week?
clock in|absen masuk|Don't forget to clock in.
clock out|absen pulang|I'll clock out at nine.
take a break|istirahat|You should take a break now.
I've got your back.|Aku bantu kamu|Don't worry, I've got your back.
Behind you!|Awas, aku di belakang!|Behind you! Hot coffee coming through.
get the hang of it|mulai terbiasa|You'll get the hang of it soon.
show someone the ropes|mengajari karyawan baru|Maria will show you the ropes.
slow day|hari sepi|It's been a pretty slow day.
rush|jam ramai|The morning rush was crazy.
keep an eye on|mengawasi|Could you keep an eye on the register?
step in|turun tangan|I can step in if you need a hand.
heads up|sekadar info|Just a heads up, we're low on cups.
team player|orang yang mau bekerja sama|She's a real team player.`,`
You can't work on Sunday. What do you ask your coworker?|cover my shift|Could you cover my shift on Sunday?
A new worker is nervous. How do you encourage them?|get the hang of it|Don't worry, you'll get the hang of it.
You are walking behind a coworker with hot coffee. What do you say?|behind you|Behind you, hot coffee!
You need to leave the register for a minute. What do you ask?|keep an eye on|Could you keep an eye on the register?
How do you warn your team that cups are almost gone?|heads up|Just a heads up, we're almost out of cups.`);

add("Cafe: Cleaning, Stock & Closing",`
wipe down|mengelap sampai bersih|Please wipe down the tables.
restock|mengisi ulang stok|I'll restock the napkins.
running low|hampir habis|We're running low on oat milk.
sanitize|mensterilkan|Sanitize the counter every hour.
rinse out|membilas|Rinse out the pitcher after each use.
top off|menambah sampai penuh|Can you top off the sugar jars?
closing duties|tugas tutup toko|Here are your closing duties.
lock up|mengunci toko|I'll lock up tonight.
break down|membongkar (kardus, alat)|Break down these boxes, please.
inventory|stok barang|We do inventory on Mondays.
expired|kedaluwarsa|This milk is expired.
rotate the stock|pakai stok lama dulu|Remember to rotate the stock.
spotless|bersih sekali|The counter looks spotless.
wrap up|menyelesaikan|Let's wrap up and go home.
call it a day|sudah cukup hari ini|We're done, let's call it a day.`,`
The oat milk is almost gone. What do you tell your manager?|running low|We're running low on oat milk.
The tables are dirty. What will you do?|wipe down|I'll wipe down the tables right now.
The napkin holder is empty. What will you do?|restock|I'll restock the napkins.
Everything is finished at night. What do you say to your team?|call it a day|Great work, everyone. Let's call it a day.
Who will lock the door tonight? Say it's you.|lock up|I can lock up tonight.`);

add("Restaurant: Greeting & Seating",`
How many in your party?|Untuk berapa orang?|Good evening! How many in your party?
Do you have a reservation?|Sudah reservasi?|Hi, do you have a reservation with us?
Right this way.|Mari ikut saya|Your table is ready. Right this way.
booth or table|sofa atau meja biasa|Would you like a booth or table?
It'll be about fifteen minutes.|Sekitar lima belas menit|It'll be about fifteen minutes for a table.
waitlist|daftar tunggu|I can add you to the waitlist.
I'll be your server tonight.|Saya pelayan Anda malam ini|My name is Ayu, and I'll be your server tonight.
Can I start you off with a drink?|Mau minum dulu?|Can I start you off with a drink?
walk-in|tamu tanpa reservasi|We have a few walk-ins tonight.
high chair|kursi bayi|Do you need a high chair?
patio|area luar|We have seats on the patio.
fully booked|penuh dipesan|We're fully booked until eight.
seat|mengantar ke kursi|I'll seat them at table five.
Make yourselves comfortable.|Silakan santai|Make yourselves comfortable.
Enjoy your meal.|Selamat makan|Here you go. Enjoy your meal.`,`
Guests arrive. How do you ask the number of people?|in your party|Good evening! How many in your party?
There is no table yet. What can you offer?|waitlist|I can add you to the waitlist.
The table is ready. How do you lead them?|right this way|Right this way, please.
How do you introduce yourself to the table?|your server|Hi, I'll be your server tonight.
How do you offer drinks first?|start you off|Can I start you off with a drink?`);

add("Restaurant: Menu & Recommending",`
today's special|menu spesial hari ini|Today's special is grilled salmon.
I'd go with|Saya sarankan|Honestly, I'd go with the steak.
house favorite|andalan restoran|The fried chicken is a house favorite.
It's on the spicy side.|Agak pedas|Just so you know, it's on the spicy side.
appetizer|makanan pembuka|Would you like an appetizer?
entrée|makanan utama (US)|Every entrée comes with a salad.
side dish|menu pendamping|You can pick one side dish.
How would you like that cooked?|Mau tingkat kematangan apa?|How would you like that cooked?
medium rare|setengah matang|I'll have it medium rare.
dressing|saus salad|What dressing would you like?
portion|porsi|The portions are pretty generous.
goes well with|cocok dengan|The soup goes well with our bread.
made from scratch|dibuat dari nol|Our sauces are made from scratch.
mouthwatering|menggugah selera|That dessert looks mouthwatering.
Are you ready to order?|Sudah siap pesan?|Are you ready to order, or do you need a minute?`,`
A guest asks what is good here. What do you say?|i'd go with|Honestly, I'd go with the grilled salmon.
The dish is hot. How do you warn the guest?|spicy side|Just so you know, it's on the spicy side.
A guest orders steak. What do you ask next?|that cooked|How would you like that cooked?
What can you say about your most popular dish?|house favorite|The fried chicken is a house favorite.
How do you suggest bread with the soup?|goes well with|The soup goes well with our fresh bread.`);

add("Restaurant: Serving & Table Checks",`
Here you go.|Ini pesanannya|Here you go, one chicken sandwich.
Careful, the plate is hot.|Hati-hati, piringnya panas|Careful, the plate is very hot.
How is everything tasting?|Bagaimana rasanya?|How is everything tasting so far?
Can I get you anything else?|Ada lagi yang bisa dibantu?|Can I get you anything else?
refill|isi ulang minum|Would you like a refill?
Let me clear that for you.|Saya angkat ya|Let me clear that for you.
Are you still working on that?|Masih mau dimakan?|Are you still working on that?
box it up|membungkus sisa makanan|Would you like me to box it up?
save room for dessert|sisakan untuk penutup|I hope you saved room for dessert.
I'll be right back with that.|Segera saya bawakan|Extra napkins? I'll be right back with that.
silverware|alat makan (US)|Let me grab you some clean silverware.
bring out|menghidangkan|I'll bring out your food shortly.
run food|mengantar makanan|Can you run food to table six?
check on|memeriksa keadaan|I'll check on your order.
No rush at all.|Tidak perlu buru-buru|Here's your check, no rush at all.`,`
Two minutes after serving, what do you ask?|how is everything|How is everything tasting so far?
The guest's glass is empty. What do you offer?|refill|Would you like a refill?
There is food left on the plate. What do you ask?|still working on|Are you still working on that?
The guest wants to take food home. What do you offer?|box it up|Sure, I can box it up for you.
The food is late. What will you do?|check on|Let me check on your order right now.`);

add("Restaurant: Kitchen Talk",`
Heard!|Siap, dimengerti!|Two burgers, no onions. Heard!
in the weeds|keteteran|I'm totally in the weeds right now.
eighty-six|menu habis atau dicoret|We had to eighty-six the salmon.
on the fly|segera, mendadak|I need fries on the fly.
prep|menyiapkan bahan|I'll prep the vegetables.
Corner!|Awas, aku belok!|Corner! I'm coming through.
Hot behind!|Awas panas di belakang!|Hot behind! Watch your back.
ticket|kertas pesanan|We have ten tickets waiting.
fire|mulai masak sekarang|Chef, can you fire table four?
two-top|meja dua orang|I've got a two-top by the window.
behind on|tertinggal|We're behind on the dishes.
hands full|sibuk sekali|I've got my hands full here.
pick up the pace|percepat|We need to pick up the pace.
the walk-in|kulkas ruangan|The lettuce is in the walk-in.
double-check|cek ulang|Let me double-check that ticket.`,`
The chef gives you an order. How do you say you got it?|heard|Heard, chef!
You have far too many tables. What do you say?|in the weeds|I'm in the weeds. Can someone help me?
You are not sure the order is right. What will you do?|double-check|Let me double-check the ticket.
You carry a hot pan behind a coworker. What do you shout?|hot behind|Hot behind!
The team is too slow. What do you say nicely?|pick up the pace|Let's pick up the pace, everyone.`);

add("Restaurant: Complaints & Allergies",`
Do you have any allergies?|Ada alergi?|Before you order, do you have any allergies?
I'm allergic to|Saya alergi|I'm allergic to peanuts.
contains|mengandung|This sauce contains dairy.
gluten-free|bebas gluten|We have a gluten-free option.
cross-contamination|tercampur antar bahan|We're careful about cross-contamination.
Let me check with the kitchen.|Saya tanyakan ke dapur|Let me check with the kitchen for you.
undercooked|kurang matang|I think this chicken is undercooked.
overdone|terlalu matang|My steak is a bit overdone.
send it back|mengembalikan makanan|Would you like to send it back?
That's not what I ordered.|Itu bukan pesanan saya|Excuse me, that's not what I ordered.
We'll take that off your bill.|Kami hapus dari tagihan|We'll take that off your bill.
look into it|menyelidikinya|I'll look into it right away.
make it up to you|menebusnya|Let us make it up to you with dessert.
Thanks for letting me know.|Terima kasih infonya|Thanks for letting me know.
safe to eat|aman dimakan|I want to make sure it's safe to eat.`,`
What must you ask before taking an order?|any allergies|Do you have any allergies?
A guest asks if the sauce has nuts, and you are not sure. What do you say?|check with the kitchen|Let me check with the kitchen to be sure.
A guest says the steak is overcooked. What do you offer?|send it back|I'm sorry. Would you like to send it back?
You want to remove the dish from the price. What do you say?|off your bill|We'll take that off your bill.
How do you offer something to say sorry?|make it up to you|Let us make it up to you with a free dessert.`);

add("Restaurant: Check & Goodbye",`
Could we get the check?|Minta tagihannya|Excuse me, could we get the check?
Are you paying together or separately?|Bayar digabung atau sendiri?|Are you paying together or separately?
Whenever you're ready.|Kapan saja Anda siap|I'll leave this here, whenever you're ready.
I'll take that for you.|Saya ambil ya|Are you all set? I'll take that for you.
gratuity|uang tip|Gratuity is included for large groups.
sign here|tanda tangan di sini|Just sign here, please.
We hope to see you again.|Sampai jumpa lagi|Thank you, we hope to see you again.
How was your visit?|Bagaimana kunjungannya?|So, how was your visit today?
closing time|jam tutup|It's almost closing time.
leftovers|sisa makanan|Don't forget your leftovers.
You're all set.|Sudah beres|Here's your card. You're all set.
rave about|memuji-muji|My friends rave about this place.
worth it|sepadan|It was expensive, but totally worth it.
come back|datang lagi|Please come back soon.
Get home safe.|Hati-hati di jalan|Good night, get home safe.`,`
Guests want to pay. How do you ask about splitting?|together or separately|Are you paying together or separately?
You leave the bill but don't want to rush them. What do you say?|whenever you're ready|Whenever you're ready, no rush.
Payment is finished. What do you say?|all set|You're all set. Thank you!
How do you invite them to return?|see you again|We hope to see you again.
Guests leave late at night. What do you say?|get home safe|Good night, and get home safe.`);

add("Job Hunting & Interview",`
apply for|melamar|I'd like to apply for the barista position.
Are you hiring?|Apa sedang cari karyawan?|Hi, are you hiring right now?
hands-on experience|pengalaman langsung|I have hands-on experience with customers.
quick learner|cepat belajar|I'm a quick learner.
work under pressure|bekerja di bawah tekanan|I can work under pressure.
strength|kelebihan|My biggest strength is staying calm.
weakness|kekurangan|My weakness is that I can be too careful.
reliable|bisa diandalkan|I'm punctual and reliable.
availability|jadwal tersedia|My availability is flexible.
take on|menerima tanggung jawab|I'm happy to take on more tasks.
stand out|menonjol|What makes me stand out is my attitude.
thrive|berkembang pesat|I thrive in a busy environment.
eager|sangat ingin|I'm eager to learn.
hourly rate|upah per jam|What's the hourly rate?
I appreciate the opportunity.|Terima kasih atas kesempatannya|I appreciate the opportunity to meet you.`,`
Why should we hire you?|quick learner|I'm a quick learner and I'm very reliable.
How do you handle busy hours?|under pressure|I work well under pressure and stay calm.
When can you work?|availability|My availability is flexible, including weekends.
What kind of workplace do you like?|thrive|I thrive in a busy, friendly environment.
The interview is over. What do you say?|appreciate the opportunity|Thank you. I really appreciate the opportunity.`);

add("Schedules & Talking to Your Boss",`
Do you have a minute?|Ada waktu sebentar?|Do you have a minute to talk?
I was wondering if|Saya ingin tanya apakah|I was wondering if I could leave early.
time off|cuti atau libur|I'd like to request some time off.
in advance|jauh-jauh hari|Please tell me in advance.
on short notice|mendadak|Sorry to ask on short notice.
pay stub|slip gaji|Could I get a copy of my pay stub?
overtime|lembur|Do we get paid for overtime?
feedback|masukan|I'd love some feedback.
fill in for|menggantikan|I can fill in for him tonight.
work out|bisa diatur, berhasil|I hope the schedule works out.
push back|memundurkan jadwal|Can we push back the meeting?
keep you posted|terus mengabari|I'll keep you posted.
touch base|mengobrol singkat|Let's touch base on Monday.
commitment|komitmen|I have a family commitment on Friday.
go the extra mile|berusaha lebih|She always goes the extra mile.`,`
You want to talk to your manager. How do you start?|do you have a minute|Hi, do you have a minute?
You want a day off next week. How do you ask politely?|i was wondering if|I was wondering if I could take Monday off.
You must ask for something very late. How do you apologize?|short notice|I'm sorry to ask on such short notice.
Your manager wants news about your visa appointment. What do you promise?|keep you posted|Sure, I'll keep you posted.
A coworker is sick tonight. What do you offer?|fill in for|I can fill in for her tonight.`);

add("Emergencies & Safety",`
Call nine one one.|Telepon nomor darurat|Someone fainted. Call nine one one!
first aid kit|kotak P3K|Where's the first aid kit?
I burned my hand.|Tanganku terbakar|Ouch, I burned my hand.
slippery|licin|Careful, the floor is slippery.
fire exit|pintu darurat|The fire exit is in the back.
pass out|pingsan|A customer just passed out.
bleeding|berdarah|His finger is bleeding.
Stay with me.|Tetap sadar ya|Stay with me, help is coming.
injury|cedera|You have to report any injury.
hazard|bahaya|That loose cable is a hazard.
evacuate|mengungsi, keluar gedung|We need to evacuate now.
I need help right away.|Saya butuh bantuan segera|Please, I need help right away.
I lost my wallet.|Dompetku hilang|Excuse me, I lost my wallet.
file a report|membuat laporan|I'd like to file a report.
Are you all right?|Kamu tidak apa-apa?|That was a bad fall. Are you all right?`,`
Someone falls at work. What do you ask first?|are you all right|Oh no, are you all right?
The floor is wet. How do you warn people?|slippery|Be careful, the floor is slippery.
A coworker cuts a finger. What do you look for?|first aid kit|Where's the first aid kit?
A customer is not breathing well. What do you tell your coworker?|call nine one one|Call nine one one right now!
You can't find your wallet. What do you say?|lost my wallet|Excuse me, I lost my wallet.`);

add("Opinions & Polite Disagreement",`
If you ask me,|Kalau menurutku,|If you ask me, mornings are the best shift.
I see your point, but|Aku paham, tapi|I see your point, but it might be too slow.
I couldn't agree more.|Setuju sekali|I couldn't agree more.
I'm not so sure about that.|Aku kurang yakin soal itu|Hmm, I'm not so sure about that.
That's a fair point.|Masuk akal juga|That's a fair point.
on the other hand|di sisi lain|On the other hand, the pay is better.
it depends on|tergantung|It depends on the schedule.
Have you considered|Sudah dipikirkan belum|Have you considered taking the train?
I'm leaning toward|Aku cenderung memilih|I'm leaning toward the morning shift.
a deal breaker|hal yang membatalkan|No weekends off is a deal breaker.
in the long run|dalam jangka panjang|It saves money in the long run.
weigh the options|menimbang pilihan|Let me weigh the options.
compromise|jalan tengah|Let's find a compromise.
No offense, but|Jangan tersinggung ya, tapi|No offense, but I think this is better.
Fair enough.|Baiklah, masuk akal|You'd rather stay? Fair enough.`,`
What is the best time of day, in your opinion?|if you ask me|If you ask me, the morning is the best time.
I think city life is better than a small town. Do you agree?|see your point|I see your point, but small towns are calmer.
Learning English takes practice, right?|couldn't agree more|I couldn't agree more.
Is it better to walk or take the subway?|it depends on|It depends on the distance.
Which shift do you want, morning or night?|leaning toward|I'm leaning toward the morning shift.`);

add("Telling Stories",`
You won't believe this.|Kamu tidak akan percaya|You won't believe this. I met an actor today!
So get this,|Coba dengar,|So get this, the customer tipped fifty dollars.
out of nowhere|tiba-tiba|The rain came out of nowhere.
end up|akhirnya jadi|We ended up walking home.
turn out|ternyata|It turned out he was my neighbor.
at first|awalnya|At first I was nervous.
all of a sudden|mendadak|All of a sudden, the lights went out.
long story short|singkatnya|Long story short, I got the job.
the best part|bagian terbaiknya|The best part was the free food.
freak out|panik|I totally freaked out.
crack up|tertawa terbahak|Everyone cracked up.
run into|tidak sengaja bertemu|I ran into my old boss.
in the middle of|sedang di tengah|I was in the middle of my shift.
as it happens|kebetulan|As it happens, I speak a little Spanish.
You had to be there.|Harus lihat sendiri|It was so funny. You had to be there.`,`
Tell me about something surprising today.|you won't believe|You won't believe what happened at work today.
How did your day finish?|ended up|I ended up staying late to help the team.
Did you meet anyone you know this week?|ran into|Yes, I ran into my neighbor at the store.
How did you feel on your first day?|at first|At first I was nervous, but then I relaxed.
Can you give me the short version?|long story short|Long story short, everything worked out.`);

add("Sounding Sharp (C1)",`
That being said,|Meski begitu,|The job is tiring. That being said, I enjoy it.
for what it's worth|sekadar pendapatku|For what it's worth, you did great.
I'm on the fence.|Aku masih ragu|I'm on the fence about moving.
a steep learning curve|banyak yang harus dipelajari cepat|The first week was a steep learning curve.
hit the ground running|langsung sigap sejak awal|I want to hit the ground running.
read the room|peka suasana|A good server knows how to read the room.
go above and beyond|melampaui harapan|She goes above and beyond for guests.
second nature|jadi kebiasaan otomatis|Now making lattes is second nature.
from my perspective|dari sudut pandangku|From my perspective, it's a smart move.
make the most of|memanfaatkan sebaik mungkin|I want to make the most of this year.
step out of my comfort zone|keluar dari zona nyaman|I like to step out of my comfort zone.
get the ball rolling|memulai|Let's get the ball rolling.
play it by ear|lihat situasi nanti|We'll play it by ear.
blessing in disguise|hikmah terselubung|Losing that job was a blessing in disguise.
It goes without saying|Sudah pasti|It goes without saying that safety comes first.`,`
How was your first week at a new job?|steep learning curve|It was a steep learning curve, but I enjoyed it.
Do you want to move to Virginia or stay in New York?|on the fence|Honestly, I'm still on the fence.
Is speaking English still hard for you?|second nature|Not yet second nature, but I'm getting there.
What are your plans for this weekend?|play it by ear|I don't know yet. I'll play it by ear.
What is your goal for this year abroad?|make the most of|I want to make the most of every day.`);

// ===== Minggu 5 (pabrik), 6 (ekspedisi), 7 (upgrade C1) =====
add("Factory: First Day & Safety",`
safety gear|perlengkapan keselamatan|Put on your safety gear before you go in.
hard hat|helm proyek|Hard hats are required in this area.
steel-toed boots|sepatu pelindung berujung baja|Do I need steel-toed boots?
earplugs|penyumbat telinga|Grab some earplugs, it gets loud.
safety goggles|kacamata pelindung|Keep your safety goggles on.
badge in|absen pakai kartu|Remember to badge in at the door.
orientation|pengenalan karyawan baru|Orientation starts at seven.
supervisor|atasan lapangan|Ask your supervisor if you're unsure.
off limits|dilarang masuk|That area is off limits to new staff.
follow procedures|ikuti prosedur|Always follow procedures, even when it's busy.
emergency stop|tombol berhenti darurat|Where's the emergency stop button?
speak up|berani bicara|If something looks unsafe, speak up.
protective gloves|sarung tangan pelindung|You need protective gloves for this.
training session|sesi pelatihan|We have a training session this afternoon.
by the book|sesuai aturan|Here we do everything by the book.`,`
The floor is very loud. What will you use?|earplugs|I'll grab some earplugs.
You see something dangerous. What should a good worker do?|speak up|I should speak up right away.
You're not sure about a task. Who do you ask?|supervisor|I'll ask my supervisor first.
How do you ask about special shoes?|steel-toed boots|Do I need steel-toed boots for this job?
How does your company want the work done?|by the book|We do everything by the book.`);

add("Factory: On the Line",`
assembly line|jalur perakitan|I work on the assembly line.
conveyor belt|ban berjalan|Don't touch the moving conveyor belt.
quota|target produksi|We hit our quota early today.
batch|satu kelompok produksi|This batch is ready for inspection.
defect|cacat produk|I found a defect in this part.
quality check|pemeriksaan mutu|Every box goes through a quality check.
keep up with|mengimbangi|It's hard to keep up with the line at first.
jammed|macet (mesin)|The machine is jammed again.
shut down|mematikan|Shut down the machine before you clean it.
start up|menyalakan|It takes a few minutes to start up.
malfunction|tidak berfungsi normal|Report any malfunction right away.
maintenance|perawatan mesin|Maintenance is on the way.
shift change|pergantian shift|Let's brief the team at shift change.
output|hasil produksi|Our output went up this week.
up and running|sudah jalan lagi|The line is up and running again.`,`
The machine stops because something is stuck. What do you say?|jammed|The machine is jammed. Can someone take a look?
You see a broken part. What do you report?|defect|I found a defect in this part.
The line is too fast for you. What do you say?|keep up with|I'm still learning to keep up with the line.
What must you do before cleaning a machine?|shut down|I need to shut down the machine first.
The problem is fixed. How do you tell your boss?|up and running|The line is up and running again.`);

add("Factory: Reporting Problems",`
something's off|ada yang tidak beres|Something's off with this machine.
acting up|bermasalah, rewel|The scanner is acting up again.
broke down|rusak, mogok|The forklift broke down this morning.
flag it|menandai untuk dilaporkan|If you see damage, flag it.
loop in|melibatkan, memberi tahu|Let's loop in the supervisor.
look over|memeriksa sekilas|Could you look this over for me?
sort out|membereskan|We need to sort out this problem.
on top of it|sedang ditangani|Don't worry, I'm on top of it.
cut corners|potong jalan, asal jadi|We never cut corners on safety.
near miss|nyaris celaka|I need to report a near miss.
fall behind|tertinggal target|We can't afford to fall behind.
make up for|mengejar, menebus|We'll make up for lost time.
as soon as possible|secepatnya|Please fix it as soon as possible.
in charge of|bertanggung jawab atas|Who's in charge of this station?
hand over|serah terima|I'll hand over my station at three.`,`
A tool is not working properly. How do you describe it?|acting up|This tool is acting up again.
How do you include your boss in the problem?|loop in|Let's loop in the supervisor.
Someone almost got hurt. What do you report?|near miss|I need to report a near miss.
Your boss worries about a task you're handling. What do you say?|on top of it|Don't worry, I'm on top of it.
Your team is late. How will you fix it?|make up for|We'll work faster to make up for lost time.`);

add("Factory: Teamwork & Overtime",`
pull a double|kerja dua shift|I had to pull a double yesterday.
day off|hari libur|Tomorrow is my day off.
mandatory overtime|lembur wajib|We have mandatory overtime this week.
worn out|kelelahan|I'm completely worn out.
push through|bertahan sampai selesai|Let's push through the last hour.
lend a hand|membantu|Can you lend a hand with these boxes?
carry my weight|mengerjakan bagianku|I always try to carry my weight.
pull together|kompak bekerja sama|The whole team pulled together.
get along with|akur dengan|I get along with my coworkers.
rely on|mengandalkan|You can rely on me.
take turns|bergantian|We take turns cleaning the station.
ahead of schedule|lebih cepat dari jadwal|We're ahead of schedule today.
call out|izin tidak masuk|Two people called out this morning.
short-staffed|kekurangan orang|We're short-staffed tonight.
paycheck|gaji|My paycheck comes every other Friday.`,`
You are extremely tired after work. What do you say?|worn out|I'm completely worn out.
Two coworkers didn't come. How is the team?|short-staffed|We're really short-staffed today.
How do you ask for help lifting boxes?|lend a hand|Could you lend a hand with these boxes?
How do you promise to do your part?|carry my weight|I'll always carry my weight.
How is your relationship with your team?|get along with|I get along with everyone on my team.`);

add("Factory: Talking to the Lead",`
Could you show me again?|Bisa tunjukkan lagi?|Sorry, could you show me again?
I didn't catch that.|Aku tidak menangkapnya|Sorry, I didn't catch that.
Just to make sure,|Untuk memastikan,|Just to make sure, this goes in bin two?
What's the priority?|Mana yang didahulukan?|We have three orders. What's the priority?
I've got it covered.|Sudah kutangani|Go on your break, I've got it covered.
Where do you want me?|Aku ditempatkan di mana?|I just finished. Where do you want me?
I'm running into an issue.|Aku menemui kendala|I'm running into an issue at station four.
Got a second?|Ada waktu sebentar?|Got a second? I have a question.
My bad.|Salahku|My bad, I grabbed the wrong part.
It won't happen again.|Tidak akan terulang|I'm sorry. It won't happen again.
I'm up to speed.|Aku sudah paham situasinya|Thanks, now I'm up to speed.
Fill me in.|Ceritakan yang kulewatkan|I just got here. Fill me in.
I'll take care of it.|Biar kuurus|Leave it to me, I'll take care of it.
pick up on|cepat menangkap|She picks up on things quickly.
get the job done|menyelesaikan pekerjaan|We'll do whatever gets the job done.`,`
The lead speaks too fast. What do you say?|didn't catch that|Sorry, I didn't catch that.
You finished your task. What do you ask?|where do you want me|I'm done here. Where do you want me?
You made a small mistake. How do you admit it casually?|my bad|My bad, I'll fix it now.
You just arrived for your shift. How do you ask for news?|fill me in|Can you fill me in?
There are many tasks. What do you ask first?|the priority|What's the priority right now?`);

add("Factory: Commute & Payday",`
night shift|shift malam|I'm on the night shift this month.
graveyard shift|shift tengah malam|He works the graveyard shift.
carpool|berangkat bareng satu mobil|We carpool to the factory.
commute|perjalanan ke tempat kerja|My commute takes about an hour.
punctual|tepat waktu|My boss likes punctual people.
direct deposit|gaji ditransfer|Do you offer direct deposit?
benefits|tunjangan|Does this job come with benefits?
probation period|masa percobaan|The probation period is three months.
raise|kenaikan gaji|I'm hoping for a raise next year.
promotion|naik jabatan|She got a promotion last month.
work your way up|naik bertahap|You can work your way up here.
make ends meet|mencukupi kebutuhan|Some people work two jobs to make ends meet.
put money aside|menyisihkan uang|I put money aside every week.
steady job|pekerjaan tetap|I'm looking for a steady job.
worn down|terkuras pelan-pelan|The long commute has worn me down.`,`
How do you get to work with your friends?|carpool|We usually carpool to work.
What do you want to know about extras like insurance?|benefits|Does this job come with benefits?
What is your long-term plan at this company?|my way up|I want to work my way up.
Why do some people have two jobs?|make ends meet|They need two jobs to make ends meet.
What do you do with part of your pay?|put money aside|I put money aside every month.`);

add("Warehouse Basics",`
warehouse|gudang|I work at a warehouse near the port.
loading dock|area bongkar muat|The truck is at the loading dock.
pallet|palet|Stack the boxes on the pallet.
forklift|forklift|Are you certified to drive a forklift?
aisle|lorong rak|You'll find it in aisle seven.
shelf space|ruang di rak|We're running out of shelf space.
stack|menumpuk|Don't stack them too high.
label|menempel label|Please label every box.
scan|memindai|Scan the barcode before you pack it.
pick and pack|ambil dan kemas pesanan|My job is to pick and pack orders.
fragile|mudah pecah|Careful, that one is fragile.
heavy lifting|angkat beban berat|This job involves some heavy lifting.
lift with your legs|angkat dengan tumpuan kaki|Lift with your legs, not your back.
in stock|stok tersedia|Is this item still in stock?
backorder|pesanan menunggu stok|That model is on backorder.`,`
The box has glass inside. What do you tell your coworker?|fragile|Careful, this box is fragile.
How do you warn someone about lifting safely?|lift with your legs|Lift with your legs, not your back.
Where does the truck wait?|loading dock|The truck is waiting at the loading dock.
An item is still available. What do you say?|in stock|Yes, we still have it in stock.
What is your main job in the warehouse?|pick and pack|I pick and pack customer orders.`);

add("Shipping & Tracking",`
shipment|kiriman barang|The shipment arrived this morning.
freight|muatan kargo|We handle freight from overseas.
tracking number|nomor resi|Could you send me the tracking number?
out for delivery|sedang diantar|Your package is out for delivery.
estimated arrival|perkiraan tiba|The estimated arrival is Friday.
delayed|tertunda|The truck is delayed because of snow.
held up|tertahan|The order got held up at customs.
customs|bea cukai|It's still waiting at customs.
packing slip|daftar isi paket|Check the packing slip first.
invoice|faktur tagihan|I'll email you the invoice.
return label|label pengembalian|Do you need a return label?
overnight shipping|kirim kilat semalam|Overnight shipping costs more.
drop off|menyerahkan paket|You can drop off the package here.
sign for|tanda tangan penerimaan|Someone has to sign for it.
on its way|sedang dalam perjalanan|Don't worry, it's on its way.`,`
A customer asks where the package is today. What do you say?|out for delivery|Good news, it's out for delivery.
Bad weather stopped the truck. How do you explain?|delayed|The truck is delayed because of the weather.
How do you ask for the number to follow a package?|tracking number|Could I get the tracking number, please?
The package is stopped by officials. What happened?|held up|It got held up at customs.
The customer must receive it personally. What do you say?|sign for|Someone needs to sign for this.`);

add("Delivery Driving",`
route|rute|I have a new route this week.
detour|jalan memutar|There's a detour on Main Street.
traffic jam|kemacetan|I'm stuck in a traffic jam.
pull over|menepi|Let me pull over and check the map.
double-park|parkir sejajar di jalan|Don't double-park, you'll get a ticket.
parking ticket|surat tilang parkir|I got a parking ticket downtown.
fill up|isi bensin penuh|I need to fill up before we leave.
driver's license|SIM|Do you have a valid driver's license?
back up|memundurkan kendaraan|Can you guide me while I back up?
blind spot|titik buta|Check your blind spot before turning.
leave it at the door|taruh di depan pintu|Should I leave it at the door?
front desk|meja resepsionis|You can leave it at the front desk.
buzz me in|bukakan pintu gedung|I'm downstairs, can you buzz me in?
wrong address|alamat salah|I think this is the wrong address.
on schedule|sesuai jadwal|We're still on schedule.`,`
The road is closed. What do you tell your boss?|detour|There's a detour, so I'll be a bit late.
The customer isn't home. What do you ask on the phone?|leave it at the door|Should I leave it at the door?
You're at a locked apartment building. What do you say?|buzz me in|Hi, could you buzz me in?
The van has little gas. What will you do?|fill up|I'll fill up before the next stop.
You need to stop to check the map. What do you do?|pull over|I'll pull over and check the map.`);

add("Phone Calls at Work",`
This is Ayu calling from|Saya menelepon dari|Hi, this is Ayu calling from the warehouse.
Who am I speaking with?|Saya bicara dengan siapa?|Sorry, who am I speaking with?
Could you spell that?|Bisa dieja?|Could you spell that for me?
You're breaking up.|Suaramu putus-putus|Sorry, you're breaking up.
Could you speak up?|Bisa lebih keras?|It's noisy here. Could you speak up?
put you through|menyambungkan telepon|I'll put you through to the manager.
hang on|tunggu sebentar|Hang on, let me grab a pen.
take a message|mencatat pesan|Can I take a message?
call you back|menelepon balik|Can I call you back in five minutes?
reach out|menghubungi|Feel free to reach out anytime.
get hold of|berhasil menghubungi|I couldn't get hold of the driver.
voicemail|pesan suara|I left you a voicemail.
get cut off|terputus|Sorry, we got cut off.
wrong number|salah sambung|I think you have the wrong number.
Thanks for calling.|Terima kasih sudah menelepon|Thanks for calling, have a great day.`,`
The signal is bad. What do you say?|breaking up|Sorry, you're breaking up.
You don't know the caller. What do you ask politely?|who am i speaking with|Sorry, who am I speaking with?
The manager is not there. What do you offer?|take a message|Can I take a message for him?
You're busy now. What do you ask?|call you back|Can I call you back in ten minutes?
You tried to contact the driver but failed. What do you report?|get hold of|I couldn't get hold of the driver.`);

add("Difficult Customers",`
How can I help you sort this out?|Bagaimana saya bisa bantu?|How can I help you sort this out?
I completely understand.|Saya sangat mengerti|I completely understand why you're upset.
Here's what I can do.|Ini yang bisa saya lakukan|Here's what I can do for you.
bear in mind|harap diingat|Please bear in mind that we're short-staffed.
store policy|kebijakan toko|I'm afraid it's store policy.
make an exception|memberi pengecualian|Let me see if we can make an exception.
escalate|meneruskan ke atasan|I'll escalate this to my manager.
compensate|memberi ganti rugi|We'd like to compensate you for the delay.
resolve|menyelesaikan masalah|I want to resolve this today.
rest assured|tenang saja, pasti|Rest assured, we'll fix it.
lose your temper|hilang kesabaran|Try not to lose your temper.
keep your cool|tetap tenang|He always keeps his cool.
go out of my way|berusaha ekstra|I'll go out of my way to help.
up to you|terserah Anda|A refund or a replacement, it's up to you.
no hard feelings|tidak ada dendam|No hard feelings, I hope.`,`
A customer is angry. How do you show empathy?|completely understand|I completely understand how you feel.
You can't solve it yourself. What will you do?|escalate|I'll escalate this to my manager.
The rule can't be broken. How do you explain?|store policy|I'm sorry, but it's store policy.
You offer two solutions. How do you let them choose?|up to you|A refund or a new one, it's up to you.
How do you promise the problem will be fixed?|rest assured|Rest assured, we'll take care of it.`);

add("Renting, Bank & Paperwork",`
proof of address|bukti alamat|They asked for proof of address.
photo ID|kartu identitas berfoto|Can I see a photo ID?
paperwork|urusan berkas|I'm still doing the paperwork.
application fee|biaya pendaftaran|Is there an application fee?
due date|tanggal jatuh tempo|The due date is the first of the month.
late fee|denda keterlambatan|Pay on time or there's a late fee.
monthly statement|laporan bulanan|Check your monthly statement.
credit score|skor kredit|A good credit score helps you rent.
roommate|teman sekamar atau serumah|I'm looking for a roommate.
furnished|sudah ada perabot|Is the room furnished?
notice|pemberitahuan sebelum pindah|You have to give thirty days' notice.
renew|memperpanjang|I'd like to renew my lease.
fine print|syarat tulisan kecil|Always read the fine print.
set up|mengatur, mendaftarkan|I need to set up autopay.
expire|habis masa berlaku|My card will expire soon.`,`
What should you check before signing a contract?|fine print|I should read the fine print.
You want to stay another year. What do you ask?|renew|Could I renew my lease?
How do you ask if the room has a bed and table?|furnished|Is the room furnished?
You will move out next month. What must you give?|notice|I have to give thirty days' notice.
What did the bank ask to confirm where you live?|proof of address|They asked for proof of address.`);

add("Everyday Phrasal Verbs (C1)",`
look into|menyelidiki|I'll look into it first thing tomorrow.
put off|menunda|I can't put it off any longer.
bring up|mengangkat topik|I didn't want to bring it up at work.
turn down|menolak|I had to turn down the offer.
carry out|melaksanakan|We carry out safety checks daily.
point out|menunjukkan, menyoroti|Thanks for pointing that out.
rule out|mencoret kemungkinan|I wouldn't rule out moving to Virginia.
phase out|menghapus bertahap|They're phasing out plastic bags.
iron out|membereskan detail|We still need to iron out the details.
follow along|mengikuti penjelasan|Could you slow down so I can follow along?
brush up on|mengasah lagi|I'm brushing up on my English.
keep up|mempertahankan|You're doing great, keep it up.
wind down|bersantai setelah sibuk|I like to wind down with some music.
pull off|berhasil melakukan yang sulit|I can't believe we pulled it off.
come across as|terkesan sebagai|I don't want to come across as rude.`,`
Your English was rusty. What are you doing now?|brushing up on|I'm brushing up on my English.
How do you relax after a long shift?|wind down|I wind down with a hot shower and music.
Your team finished an impossible order. What do you say?|pulled it off|Wow, we actually pulled it off!
You don't want to do a task today. What shouldn't you do?|put it off|I shouldn't put it off.
Someone noticed your mistake. How do you respond?|pointing that out|Thanks for pointing that out.`);

add("Idioms Americans Use (C1)",`
a piece of cake|gampang sekali|The test was a piece of cake.
hang in there|bertahan ya|Hang in there, it gets easier.
call it even|anggap impas|You bought lunch, so let's call it even.
on the same wavelength|sefrekuensi|We're totally on the same wavelength.
cut to the chase|langsung ke intinya|Let me cut to the chase.
the last straw|puncak kekesalan|That rude email was the last straw.
under my belt|sudah jadi pengalaman|I have two years of experience under my belt.
touch and go|belum pasti, genting|It was touch and go for a while.
up in the air|belum diputuskan|My travel date is still up in the air.
get the gist|menangkap intinya|I didn't hear it all, but I got the gist.
a long shot|peluangnya kecil|It's a long shot, but I'll try.
on the ball|sigap dan cekatan|Our new hire is really on the ball.
sleep on it|pikirkan semalam dulu|Let me sleep on it.
bite the bullet|memberanikan diri|I finally bit the bullet and applied.
off the top of my head|seingatku saat ini|Off the top of my head, I'd say ten.`,`
How was the easy task your boss gave you?|piece of cake|It was a piece of cake.
You need time to decide. What do you say?|sleep on it|Can I sleep on it?
Your departure date is not decided. How do you say it?|up in the air|It's still up in the air.
Your friend is having a hard week. How do you encourage them?|hang in there|Hang in there, you're doing fine.
You don't remember the exact number. How do you start your answer?|off the top of my head|Off the top of my head, about twenty.`);

add("Speak Like a Pro (C1)",`
What I mean is,|Maksudku,|What I mean is, we need more time.
The thing is,|Masalahnya,|The thing is, I don't have a car yet.
As far as I know,|Setahuku,|As far as I know, the store opens at eight.
Now that you mention it,|Karena kamu menyebutnya,|Now that you mention it, I am hungry.
Having said that,|Walau begitu,|Having said that, I'd still give it a try.
Let me put it this way.|Begini saja penjelasannya|Let me put it this way. It's worth it.
If I'm being honest,|Kalau boleh jujur,|If I'm being honest, I was a bit nervous.
It's not my cup of tea.|Bukan seleraku|Loud bars are not my cup of tea.
I'm all for it.|Aku sangat mendukung|A team dinner? I'm all for it.
I might be overthinking it.|Mungkin aku terlalu memikirkannya|I might be overthinking it.
That rings a bell.|Rasanya pernah dengar|That name rings a bell.
I'm drawing a blank.|Aku mendadak lupa|Sorry, I'm drawing a blank.
How should I put it?|Bagaimana mengatakannya ya?|It was, how should I put it, unusual.
Long story, but|Ceritanya panjang, tapi|Long story, but I'm glad I'm here.
I'll take your word for it.|Aku percaya katamu|I haven't tried it, so I'll take your word for it.`,`
Do you know when the bank closes?|as far as i know|As far as I know, it closes at five.
Why don't you drive to work?|the thing is|The thing is, I don't have a license yet.
Your coworkers plan a dinner. Show your support.|i'm all for it|Dinner together? I'm all for it.
Someone asks a name you can't remember. What do you say?|drawing a blank|Sorry, I'm drawing a blank.
Do you like very loud parties?|cup of tea|Not really, they're not my cup of tea.`);

add("New in Town: Making Friends",`
reach out to|menghubungi duluan|I decided to reach out to my neighbors.
hang out|nongkrong|Do you want to hang out this weekend?
I'm new around here.|Aku orang baru di sini|Hi, I'm new around here.
Where are you from originally?|Asli dari mana?|So, where are you from originally?
I grew up in|Aku besar di|I grew up in Indonesia.
homesick|kangen rumah|I get a little homesick sometimes.
get used to|terbiasa dengan|I'm still getting used to the cold.
culture shock|gegar budaya|The tipping thing was a culture shock.
fit in|berbaur|It took a while to fit in.
have a lot in common|banyak kesamaan|We have a lot in common.
keep in touch|tetap berhubungan|Let's keep in touch.
I'd love to, but|Mau sekali, tapi|I'd love to, but I'm working tonight.
rain check|lain kali saja|Can I take a rain check?
Count me in.|Aku ikut|Karaoke on Friday? Count me in.
make yourself at home|anggap rumah sendiri|Come in and make yourself at home.`,`
Someone invites you, but you're busy. How do you ask for another time?|rain check|Sorry, can I take a rain check?
Do you miss your family?|homesick|Yes, I get homesick sometimes.
How is the weather treating you?|get used to|I'm still trying to get used to it.
Friends are going bowling. Say you will join.|count me in|Bowling? Count me in!
You're saying goodbye to a new friend. What do you suggest?|keep in touch|Let's keep in touch.`);
