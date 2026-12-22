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
