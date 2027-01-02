/* League & UN · Chapter 4 · The UN challenged, 1967–89 (book pp. 68–87) */
addLessons([
{
  id: "un-4-1", book: "un", ch: 4, n: 1, pages: "69–74", mins: 50,
  title: "The UN and the Middle East, 1967 and 1973",
  eq: "Can a resolution make peace?",
  objectives: ["Explain why UNEF was withdrawn and war broke out in 1967", "Describe Resolutions 242 and 338", "Explain how UN peacekeeping developed after 1973"],
  terms: [["UNEF", "UN Emergency Force: peacekeepers placed between Egypt and Israel after the Suez Crisis of 1956."], ["Resolution 242", "1967 Security Council resolution: 'land for peace'."], ["Resolution 338", "1973 resolution calling for a ceasefire and negotiations based on 242."], ["Buffer zone", "Neutral area between opposing forces, patrolled by peacekeepers."]],
  hook: { title: "The peacekeepers leave", text: ["In May 1967 President Nasser of Egypt asked the UN peacekeepers on the border with Israel to leave. Secretary-General U Thant agreed: peacekeepers could stay only with the host country's consent. Within weeks the region was at war."],
    visual: { t: "map", title: "The Middle East, 1967–73", region: [28.5, 27.3, 39.5, 34.6], groups: [{ name: "Israel", countries: ["Israel"], c: "b" }, { name: "Arab states at war in 1967 and/or 1973", countries: ["Egypt", "Syria", "Jordan"], c: "t" }], areas: [{ pts: [[32.3, 31.2], [34.2, 31.3], [34.9, 29.5], [34.3, 27.8], [33.6, 28.2], [32.6, 29.9]], c: "o", o: .5 }, { pts: [[35.6, 33.25], [35.9, 33.3], [35.9, 32.7], [35.6, 32.7]], c: "o", o: .8 }, { pts: [[34.95, 32.5], [35.55, 32.4], [35.55, 31.4], [35.0, 31.35]], c: "o", o: .65 }], labels: [[33.6, 29.6, "Sinai", "k", 13], [36.25, 33.0, "Golan Heights", "k", 11], [35.95, 31.95, "West Bank", "k", 11]], markers: [[32.35, 30.6, "Suez Canal", "ring", -16]], caption: "Shaded orange: areas occupied by Israel in the Six-Day War (June 1967), including Gaza and East Jerusalem.", note: "Simplified map" } },
  learn: [
    { h: "The Six-Day War, 1967", p: ["- **UNEF** had kept the peace on the Egypt–Israel border since 1956.\n- In **May 1967** Nasser demanded its withdrawal; U Thant agreed, and Egypt closed the Straits of Tiran to Israeli shipping.\n- On **5 June 1967** Israel launched a pre-emptive attack. In six days it captured the **Sinai** and **Gaza** from Egypt, the **West Bank** and East Jerusalem from Jordan, and the **Golan Heights** from Syria.\n- U Thant was criticised for withdrawing UNEF so quickly; others argued he had no choice under the rules."] },
    { h: "Resolution 242 (November 1967)", p: ["The Security Council called for:", "- **Withdrawal** of Israeli forces from territories occupied in the conflict.\n- The right of **every state in the area to live in peace** within secure and recognised boundaries.\n- A just settlement of the **refugee** problem.", "This became known as **'land for peace'**. It was deliberately vague (it did not say 'all' territories), so both sides interpreted it differently. It remained the basis for later peace talks."] },
    { h: "The Yom Kippur War, 1973", v: { t: "timeline", items: [["6 Oct 1973", "Egypt and Syria attack Israel on Yom Kippur"], ["Oct 1973", "Superpowers resupply their allies; risk of US–Soviet confrontation"], ["22 Oct 1973", "**Resolution 338**: ceasefire and negotiations based on 242"], ["Oct 1973", "**UNEF II** sent to the Sinai"], ["1974", "US Secretary of State **Henry Kissinger**'s 'shuttle diplomacy' produces **disengagement agreements**; **UNDOF** set up on the Golan Heights (still there today)"], ["1978–79", "Camp David Accords and Egypt–Israel peace treaty between Egypt's President **Anwar Sadat** and Israel's Prime Minister Menachem Begin (negotiated by the USA)"]] } },
    { h: "Peacekeeping guidelines", p: ["After 1973 the UN set clearer **principles for peacekeeping**: forces need the **consent** of the parties; they must be **impartial**; they use force only in **self-defence**; troops come from countries not directly involved; the Security Council directs them."],
      v: { t: "pyramid", title: "Principles of UN peacekeeping (from 1973)", levels: [["Self-defence only", "minimum force"], ["Impartiality", "favour neither side"], ["Consent", "of the parties involved"]] } }
  ],
  do: [
    { t: "order", title: "Sequence", how: "Tap the events in the order they happened, starting with the earliest.", items: ["UNEF set up after Suez", "Nasser asks UNEF to leave", "Six-Day War", "Resolution 242", "Yom Kippur War", "Resolution 338"] },
    { t: "write", title: "Why vague?", how: "Think about diplomacy.", prompt: "Why might Resolution 242 have been written vaguely? Was this a strength or a weakness?", starters: ["It was vague so that…", "This was a strength because…", "But it was a weakness because…"] }
  ],
  check: [
    { q: "Why did UNEF leave Egypt in 1967?", o: ["It was defeated", "Egypt withdrew its consent", "The UN ran out of money", "Israel asked it to"], a: 1, why: "Peacekeepers needed the host's consent." },
    { q: "What is Resolution 242 often called?", o: ["Uniting for Peace", "Land for peace", "Oil for food", "Safe areas"], a: 1, why: "November 1967." },
    { q: "What did Resolution 338 (1973) call for?", o: ["War", "A ceasefire and negotiations based on 242", "Sanctions on Israel", "A UN army"], a: 1, why: "During the Yom Kippur War." },
    { q: "Which peacekeeping force was set up on the Golan Heights in 1974?", o: ["UNEF I", "UNDOF", "UNIFIL", "UNTAG"], a: 1, why: "It is still there." }
  ],
  exam: { type: "b", q: "Explain two causes of the outbreak of war in the Middle East in June 1967.",
    model: ["One cause was the withdrawal of UNEF. In May 1967 Nasser demanded that the UN peacekeepers leave the border with Israel, and U Thant agreed because peacekeepers needed the host's consent. As a result, the buffer between Egypt and Israel disappeared.", "Another cause was Egypt's closure of the Straits of Tiran to Israeli shipping. Israel saw this as an act of war and feared an Arab attack, which led it to launch a pre-emptive strike on 5 June 1967, beginning the Six-Day War."] },
  review: { discuss: ["Should U Thant have refused to withdraw UNEF?", "Essential question: can a resolution make peace?"] }
},
{
  id: "un-4-2", book: "un", ch: 4, n: 2, pages: "75–80", mins: 50,
  title: "The UN in Lebanon, 1975–85",
  eq: "What can peacekeepers do when nobody wants peace?",
  objectives: ["Explain why the UN became involved in Lebanon", "Describe the work and problems of UNIFIL", "Judge the UN's effectiveness in Lebanon"],
  terms: [["UNIFIL", "UN Interim Force in Lebanon, set up in 1978."], ["Resolution 425", "1978 resolution calling for Israeli withdrawal from southern Lebanon."], ["Militia", "An armed group that is not a national army."], ["PLO", "Palestine Liberation Organisation."]],
  hook: { title: "Caught in the middle", text: ["UN peacekeepers in southern Lebanon found themselves surrounded by armed groups: Lebanese militias, Palestinian fighters, an Israeli-backed militia and, in 1982, the Israeli army itself. Their orders were to restore peace, but they could fire only in self-defence."],
    visual: { t: "map", title: "Lebanon, 1978–85", region: [33.8, 32.4, 37.2, 34.8], groups: [{ name: "Lebanon", countries: ["Lebanon"], c: "g" }, { name: "Israel", countries: ["Israel"], c: "b" }, { name: "Syria", countries: ["Syria"], c: "n" }], areas: [{ pts: [[35.1, 33.42], [35.75, 33.42], [35.85, 33.1], [35.1, 33.08]], c: "o", o: .6 }], markers: [[35.5, 33.89, "Beirut", "star"], [35.2, 33.27, "Tyre"]], labels: [[35.5, 33.25, "UNIFIL area", "k", 11], [36.2, 34.1, "Bekaa Valley (Syrian forces)", "k", 10]], note: "Simplified map" } },
  learn: [
    { h: "Why was there conflict?", p: ["- Lebanon's religious communities (Christian, Sunni, Shia, Druze) shared power uneasily. **Civil war** broke out in **1975**.\n- Many **Palestinian refugees** lived in Lebanon, and the **PLO** used southern Lebanon as a base for attacks on Israel.\n- **Syria** sent troops in 1976.\n- In **March 1978** Israel invaded southern Lebanon to push back the PLO."] },
    { h: "UNIFIL", p: ["The Security Council passed **Resolution 425** (March 1978), calling on Israel to withdraw, and set up **UNIFIL** (about 6,000 troops) to confirm withdrawal, restore peace and help the Lebanese government regain control."],
      v: { t: "timeline", items: [["1975", "Lebanese Civil War begins"], ["March 1978", "Israel invades; Resolution 425; **UNIFIL** set up"], ["June 1978", "Israel withdraws, but hands border area to an allied Lebanese militia"], ["June 1982", "Israel invades again, passing straight through UNIFIL lines to Beirut"], ["1982–84", "US, French, Italian and British Multinational Force (not UN) in Beirut"], ["Oct 1983", "Bombings kill 241 US and 58 French troops; MNF later withdraws"], ["1985", "Israel withdraws to a 'security zone' in the south; UNIFIL remains"]] } },
    { h: "Why did UNIFIL struggle?", v: { t: "web", title: "Problems facing UNIFIL", center: "UNIFIL", nodes: [["No peace to keep", "civil war continued"], ["Self-defence only", "could not stop invasions"], ["Many armed groups", "militias, PLO, Israel, Syria"], ["Casualties", "peacekeepers killed"], ["Great Powers", "acted outside the UN"]] },
      p: ["Still, UNIFIL provided **humanitarian aid**, protected some civilians and gave a neutral presence. It is still in Lebanon today."] }
  ],
  do: [
    { t: "sort", title: "Achievements and limits", how: "Sort these statements.", buckets: ["Achievement", "Limitation"],
      items: [["Provided humanitarian aid to villages", 0], ["Could not stop the 1982 invasion", 1], ["Gave a neutral presence", 0], ["Bypassed by the Multinational Force", 1], ["Peacekeepers killed by armed groups", 1], ["Protected some civilians", 0]] },
    { t: "write", title: "Compare", how: "Link to earlier lessons.", prompt: "Why was peacekeeping in Lebanon harder than peacekeeping in Cyprus or on the Golan Heights, where there were clear ceasefire lines?", starters: ["On the Golan Heights…", "In Lebanon, however…", "This shows that peacekeeping works best when…"] }
  ],
  check: [
    { q: "When was UNIFIL set up?", o: ["1967", "1973", "March 1978", "1982"], a: 2, why: "After Israel's first invasion." },
    { q: "What did Resolution 425 call for?", o: ["War on the PLO", "Israeli withdrawal from southern Lebanon", "Syrian control", "Partition"], a: 1, why: "March 1978." },
    { q: "What happened in June 1982?", o: ["Peace treaty", "Israel invaded again, passing UNIFIL", "UNIFIL left", "Civil war ended"], a: 1, why: "UNIFIL could fire only in self-defence." },
    { q: "Who sent the Multinational Force to Beirut?", o: ["The UN", "The USA, France, Italy and Britain", "The Arab League", "The USSR"], a: 1, why: "It operated outside the UN." }
  ],
  exam: { type: "b", q: "Explain two causes of the UN's difficulties in Lebanon in the years 1978–85.",
    model: ["One cause was that there was no peace to keep. Lebanon was in the middle of a civil war between many armed groups, including Lebanese militias, the PLO and an Israeli-backed militia. As a result, UNIFIL's 6,000 troops could not restore order.", "Another cause was UNIFIL's limited mandate. It could use force only in self-defence, so when Israel invaded again in June 1982 its forces simply passed through UNIFIL's lines to Beirut. This led to the UN being bypassed by the US-led Multinational Force."] },
  review: { discuss: ["Should UNIFIL have been withdrawn?", "Essential question: what can peacekeepers do when nobody wants peace?"] }
},
{
  id: "un-4-3", book: "un", ch: 4, n: 3, pages: "81–87", mins: 50,
  title: "The UN and Namibia, 1966–90",
  eq: "Why did it take 24 years to free Namibia?",
  objectives: ["Explain why Namibia's independence was delayed", "Describe the role of the UN, including Resolution 435 and UNTAG", "Explain why the UN finally succeeded in 1989–90"],
  terms: [["South West Africa", "Old name of Namibia, run by South Africa under a League mandate."], ["SWAPO", "South West Africa People's Organisation: the main independence movement."], ["Resolution 435", "1978 plan for UN-supervised elections in Namibia."], ["UNTAG", "UN Transition Assistance Group, 1989–90."]],
  hook: { title: "A mandate ignored", text: ["After the First World War, the League gave South Africa a mandate to run German South West Africa. South Africa treated it as its own territory and introduced apartheid there. When the UN ended the mandate in 1966, South Africa refused to leave."],
    visual: { t: "map", title: "Namibia and southern Africa", region: [8, -35, 36, -12], groups: [{ name: "Namibia (South West Africa)", countries: ["Namibia"], c: "g" }, { name: "South Africa", countries: ["South Africa"], c: "a" }, { name: "Angola (Cuban troops present)", countries: ["Angola"], c: "n" }], markers: [[17.08, -22.56, "Windhoek", "star"]], note: "Simplified map" } },
  learn: [
    { h: "A long struggle", v: { t: "timeline", items: [["1920", "League mandate given to South Africa"], ["1966", "UN General Assembly ends the mandate; SWAPO begins armed struggle"], ["1971", "International Court of Justice rules South Africa's presence **illegal**"], ["1978", "**Resolution 435**: plan for ceasefire and UN-supervised elections"], ["1980s", "Delayed: South Africa and the USA 'link' independence to the withdrawal of **Cuban troops from Angola**"], ["Dec 1988", "New York Accords: South Africa, Angola and Cuba agree"], ["April 1989", "**UNTAG** begins work"], ["Nov 1989", "Elections: SWAPO wins"], ["21 March 1990", "Namibia independent; Sam Nujoma president"]] } },
    { h: "Why was independence delayed?", p: ["- **South Africa** refused to give up control and feared a SWAPO government.\n- The **Cold War**: Angola had a Marxist government backed by Cuban troops; the USA and South Africa insisted Cubans leave Angola first ('linkage').\n- Western powers on the Security Council (USA, UK, France) vetoed tough **sanctions** against South Africa."] },
    { h: "UNTAG and success", p: ["**UNTAG** (about 8,000 military, police and civilian staff from over 100 countries) supervised the ceasefire, the return of refugees, and free and fair elections in November 1989. Turnout was about **97%**. It is seen as one of the UN's most successful operations.", "Secretary-General **Javier Pérez de Cuéllar** oversaw the operation. The elected **Constituent Assembly** wrote Namibia's constitution, and South Africa's new president, **F.W. de Klerk**, accepted independence."],
      v: { t: "web", title: "Why the UN succeeded in 1989–90", center: "Success", nodes: [["Cold War ending", "superpowers cooperated"], ["Cubans left Angola", "New York Accords"], ["South Africa changing", "costly war, sanctions"], ["Clear plan", "Resolution 435"], ["Civilians too", "police, election staff"]] } }
  ],
  do: [
    { t: "order", title: "The road to independence", how: "Tap the events in the order they happened, starting with the earliest.", items: ["League mandate to South Africa", "UN ends the mandate", "ICJ rules South Africa's presence illegal", "Resolution 435", "New York Accords", "UNTAG supervises elections", "Namibian independence"] },
    { t: "rank", title: "Why did success come in 1989?", how: "Rank the reasons.", items: ["The end of the Cold War", "Cuban troops leaving Angola", "Pressure on South Africa", "UNTAG's good organisation", "SWAPO's struggle"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "Who ran Namibia before independence?", o: ["Britain", "South Africa", "Portugal", "Germany"], a: 1, why: "Under a League mandate from 1920." },
    { q: "What was Resolution 435 (1978)?", o: ["Sanctions", "A plan for UN-supervised elections", "War", "Partition"], a: 1, why: "Delayed for over 10 years." },
    { q: "What was 'linkage'?", o: ["Linking Namibia's independence to Cuban troops leaving Angola", "A railway", "A trade deal", "A UN agency"], a: 0, why: "A Cold War condition." },
    { q: "When did Namibia become independent?", o: ["1966", "1978", "21 March 1990", "1994"], a: 2, why: "After the 1989 elections." }
  ],
  exam: { type: "b", q: "Explain two causes of the UN's success in Namibia in 1989–90.",
    model: ["One cause was the end of the Cold War. As the USA and USSR began to cooperate, the 'linkage' problem was solved: in the New York Accords of December 1988, South Africa, Angola and Cuba agreed that Cuban troops would leave Angola. As a result, the plan in Resolution 435 could finally go ahead.", "Another cause was the work of UNTAG. About 8,000 military, police and civilian staff supervised the ceasefire, the return of refugees and elections in November 1989, with a turnout of about 97%. This led to a peaceful transfer of power and independence on 21 March 1990."] },
  review: { discuss: ["Why did the Cold War both delay and then help Namibian independence?", "Essential question: why did it take 24 years to free Namibia?"], task: "This is the book's own exam guidance topic (pp. 86–87)." }
},
{
  id: "un-4-4", book: "un", ch: 4, n: 4, pages: "68–87", mins: 45,
  title: "The Security Council problem and the agencies, 1967–89",
  eq: "Did the Cold War paralyse the UN?",
  objectives: ["Explain how the veto affected the Security Council in 1967–89", "Describe changes in UN membership", "Describe the work of UN agencies in this period"],
  terms: [["Non-Aligned Movement", "Countries that sided with neither the USA nor the USSR."], ["Decolonisation", "Colonies gaining independence."], ["Smallpox eradication", "WHO campaign 1967–80 that wiped out smallpox."]],
  hook: { title: "A changing General Assembly", text: ["The UN began with 51 members in 1945. By 1980 it had over 150, most of them new states in Africa and Asia. Look at the chart: how might this change the balance of power in the General Assembly?"],
    visual: { t: "bars", title: "UN membership", unit: "member states", data: [["1945", 51], ["1955", 76], ["1965", 117], ["1975", 144], ["1985", 159], ["1995", 185], ["2011", 193]] } },
  learn: [
    { h: "The Security Council problem", p: ["- The **veto** continued to block action: the USA and USSR protected their allies (for example the USSR over its invasion of **Afghanistan** in 1979; the USA over Central America and in support of Israel).\n- Major Cold War crises, such as **Vietnam**, were handled outside the UN.\n- In **1971** the People's Republic of China took China's seat from Taiwan.\n- The **General Assembly**, dominated by newly independent states, often criticised the West; the USA reduced its funding in the 1980s."] },
    { h: "The agencies' work", v: { t: "compare", cols: [{ h: "Health (WHO)", items: ["Smallpox eradication campaign 1967–80", "Expanded vaccination programme (1974)"] }, { h: "Children (UNICEF)", items: ["Child survival 'revolution' in the 1980s", "1989 Convention on the Rights of the Child"] }, { h: "Refugees (UNHCR)", items: ["Vietnamese 'boat people'", "Afghan refugees in Pakistan and Iran"] }, { h: "Environment", items: ["UN Environment Programme (UNEP), 1972"] }] } },
    { h: "Judging the period", p: ["The UN was often **paralysed** in big Cold War crises, but its agencies achieved real progress, and peacekeeping continued in places such as Cyprus, the Golan Heights and Lebanon. Namibia in 1989 showed what was possible once the Cold War ended."],
      v: {"t": "photo", "src": "lp/scene-21.jpg", "title": "Blue helmets on patrol", "sub": "UN peacekeepers, who won the Nobel Peace Prize in 1988", "credit": "MONUSCO Photos", "lic": "CC BY-SA 4.0"} }
  ],
  do: [
    { t: "sort", title: "Paralysed or effective?", how: "Sort the evidence.", buckets: ["UN paralysed", "UN effective"],
      items: [["Veto over Afghanistan, 1979", 1], ["Smallpox eradicated", 0], ["Vietnam War handled outside the UN", 1], ["Help for boat people", 0], ["Convention on the Rights of the Child", 0], ["Lebanon invasions not prevented", 1]] },
    { t: "write", title: "Verdict", how: "Give a judgement.", prompt: "Did the Cold War paralyse the UN in the years 1967–89?", starters: ["In some ways it did, because…", "However, the agencies…", "Overall…"] }
  ],
  check: [
    { q: "When did the People's Republic of China take China's UN seat?", o: ["1949", "1971", "1989", "2001"], a: 1, why: "Replacing Taiwan." },
    { q: "When was smallpox declared eradicated?", o: ["1967", "1974", "1980", "1990"], a: 2, why: "A WHO campaign." },
    { q: "Why did the General Assembly change in this period?", o: ["Members left", "Many newly independent states joined", "The USA left", "It was abolished"], a: 1, why: "Decolonisation." },
    { q: "Who won the Nobel Peace Prize in 1988?", o: ["The League", "UN peacekeeping forces", "U Thant", "UNICEF"], a: 1, why: "For their work since 1948." }
  ],
  exam: { type: "feat", q: "Describe two features of the work of the UN's agencies in the years 1967–89.",
    model: ["One feature was the World Health Organization's campaign against smallpox. Launched in 1967, it used mass vaccination and tracking of cases, and in 1980 smallpox was declared eradicated worldwide.", "Another feature was work with refugees by the UNHCR. It helped Vietnamese 'boat people' who fled after 1975 and millions of Afghan refugees in Pakistan and Iran after the Soviet invasion of 1979."] },
  review: { discuss: ["Why do agencies seem to succeed when the Security Council fails?", "Essential question: did the Cold War paralyse the UN?"] }
}
]);
