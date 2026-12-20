/* League & UN · Chapter 5 · The UN at bay, 1990–2011 (book pp. 88–115) */
addLessons([
{
  id: "un-5-1", book: "un", ch: 5, n: 1, pages: "89–93", mins: 50,
  title: "A new world order? The Gulf War, 1990–91",
  eq: "Did the end of the Cold War let the UN work as intended?",
  objectives: ["Describe the UN's plans for long-term peace after the Cold War", "Explain how the UN responded to Iraq's invasion of Kuwait", "Describe the aftermath, including the safe haven for the Kurds"],
  terms: [["Resolution 678", "November 1990: authorised 'all necessary means' to remove Iraq from Kuwait."], ["Coalition", "A group of countries acting together."], ["Resolution 688", "April 1991: condemned Iraq's repression of its civilians, including the Kurds."], ["Safe haven", "A protected area for civilians."]],
  hook: { title: "2 August 1990", text: ["Iraqi forces invaded Kuwait and took it over in a day. For the first time since 1945, the five permanent members of the Security Council agreed on how to respond. US President George H. W. Bush spoke of a 'new world order'."],
    visual: { t: "map", title: "The Gulf War, 1990–91", region: "gulf", groups: [{ name: "Iraq", countries: ["Iraq"], c: "n" }, { name: "Kuwait (invaded Aug 1990)", countries: ["Kuwait"], c: "r" }, { name: "Saudi Arabia (coalition base)", countries: ["Saudi Arabia"], c: "b" }], areas: [{ pts: [[42.3, 37.1], [44.8, 37.3], [46.0, 35.8], [45.4, 35.0], [43.5, 36.0]], c: "g", o: .55 }], markers: [[44.36, 33.31, "Baghdad", "star"], [47.98, 29.37, "Kuwait City"]], labels: [[44.1, 36.55, "Kurdish safe haven (1991)", "k", 11]], note: "Simplified map" } },
  learn: [
    { h: "Long-term peace after the Cold War", p: ["With the Cold War over, the veto was used far less and the UN took on many more missions. Secretary-General **Boutros Boutros-Ghali**'s **Agenda for Peace (1992)** described preventive diplomacy, peacemaking, peacekeeping and **peacebuilding** (rebuilding states after war). Later, the **Millennium Development Goals (2000)** set targets to reduce poverty, and the UN and **Kofi Annan** won the Nobel Peace Prize in 2001."],
      v: { t: "bars", title: "New UN peacekeeping operations started", unit: "operations started in each period", data: [["1948–59", 2], ["1960–69", 3], ["1970–79", 3], ["1980–89", 5], ["1990–99", 36], ["2000–09", 15]], note: "Approximate figures" } },
    { h: "The UN and the invasion of Kuwait", v: { t: "timeline", items: [["2 Aug 1990", "Iraq invades Kuwait; **Resolution 660** demands withdrawal"], ["6 Aug 1990", "**Resolution 661**: economic sanctions on Iraq"], ["29 Nov 1990", "**Resolution 678**: 'all necessary means' if Iraq is not out by 15 January 1991"], ["17 Jan 1991", "Operation Desert Storm: a US-led coalition of about 35 countries attacks"], ["28 Feb 1991", "Kuwait liberated; ceasefire"], ["April 1991", "**Resolution 687**: weapons inspections; **Resolution 688**: protect Iraq's civilians"]] } },
    { h: "The aftermath and the Kurds", p: ["After the war, Kurds in the north and Shia Arabs in the south rose up against Saddam Hussein. The uprisings were crushed and over a million Kurds fled towards the Turkish and Iranian borders. **Resolution 688** condemned the repression, and a coalition set up a **safe haven** in northern Iraq. The USA, Britain and France also enforced **no-fly zones**, though these were not directly authorised by a UN resolution. UN **sanctions** and **weapons inspectors** (UNSCOM) continued through the 1990s; the sanctions caused great hardship for ordinary Iraqis, eased by the 'oil-for-food' programme from 1996."] },
    { h: "Judging the Gulf War", v: { t: "compare", cols: [{ h: "Success for the UN?", items: ["P5 agreed for the first time", "Aggression reversed; Kuwait freed", "Collective security worked as intended", "Humanitarian protection for the Kurds"] }, { h: "Limits", items: ["Fought by a US-led coalition, not UN forces", "Saddam Hussein stayed in power", "Uprisings crushed", "Sanctions hurt civilians"] }] } }
  ],
  do: [
    { t: "order", title: "Sequence", how: "Put these resolutions and events in order.", items: ["Iraq invades Kuwait", "Resolution 661: sanctions", "Resolution 678: all necessary means", "Operation Desert Storm", "Kuwait liberated", "Resolution 688: protect civilians"] },
    { t: "write", title: "League v UN", how: "Compare with Abyssinia.", prompt: "Compare the UN's response to Iraq in 1990–91 with the League's response to Italy in 1935–36. What had changed?", starters: ["In 1935 the League…", "In 1990 the UN…", "The key difference was…"] }
  ],
  check: [
    { q: "When did Iraq invade Kuwait?", o: ["1980", "August 1990", "January 1991", "2003"], a: 1, why: "2 August 1990." },
    { q: "What did Resolution 678 authorise?", o: ["Sanctions only", "'All necessary means' to remove Iraq", "Peace talks", "A no-fly zone"], a: 1, why: "Deadline 15 January 1991." },
    { q: "What did Resolution 688 do?", o: ["Ended the war", "Condemned Iraq's repression of civilians including the Kurds", "Lifted sanctions", "Created a UN army"], a: 1, why: "April 1991." },
    { q: "Who wrote 'An Agenda for Peace' (1992)?", o: ["Kofi Annan", "Boutros Boutros-Ghali", "U Thant", "George Bush"], a: 1, why: "Secretary-General 1992–96." }
  ],
  exam: { type: "b", q: "Explain two causes of the UN's success in removing Iraq from Kuwait in 1991.",
    model: ["One cause was the end of the Cold War. For the first time since 1945 the five permanent members agreed, so no veto blocked action: the Security Council passed Resolution 661 (sanctions) and Resolution 678, authorising 'all necessary means' if Iraq did not withdraw by 15 January 1991.", "Another cause was the military power of the US-led coalition. About 35 countries took part in Operation Desert Storm from 17 January 1991, and Kuwait was liberated by 28 February. As a result, aggression was reversed in a way the League had never managed."] },
  review: { discuss: ["Was this a UN war or a US war (compare with Korea)?", "Essential question: did the end of the Cold War let the UN work as intended?"] }
},
{
  id: "un-5-2", book: "un", ch: 5, n: 2, pages: "94–95", mins: 45,
  title: "The Iraq War, 2003",
  eq: "Who decides when a war is legal?",
  objectives: ["Describe the UN's role before the 2003 Iraq War, including Resolution 1441", "Explain why the Security Council divided", "Judge the effect on the UN"],
  terms: [["Resolution 1441", "November 2002: gave Iraq 'a final opportunity' to disarm."], ["Weapons of mass destruction (WMD)", "Nuclear, chemical and biological weapons."], ["Weapons inspectors", "UN experts checking for banned weapons; in 2002–03 led by Hans Blix."]],
  hook: { title: "A divided Council", text: ["In early 2003 the USA and Britain argued that Iraq had weapons of mass destruction and must be disarmed by force. France, Russia and Germany wanted UN inspectors to be given more time. The Security Council could not agree."],
    visual: { t: "compare", title: "The Security Council divides, 2003", cols: [{ h: "For military action", items: ["USA, UK (also Spain)", "Iraq had not cooperated fully for 12 years", "Believed Iraq had WMD", "Argued earlier resolutions already authorised force"] }, { h: "Against military action now", items: ["France, Russia, China (also Germany)", "Inspectors needed more time", "War needed a new resolution", "France and Russia said they would veto one"] }] } },
  learn: [
    { h: "Resolution 1441", p: ["In **November 2002** the Security Council unanimously passed **Resolution 1441**, giving Iraq 'a final opportunity' to comply with its disarmament obligations and warning of 'serious consequences'. UN inspectors led by **Hans Blix** returned to Iraq. Blix reported some cooperation but said more time was needed."] },
    { h: "War without a second resolution", p: ["The USA and Britain sought a **second resolution** authorising force, but France and Russia indicated they would veto it, and it was withdrawn. On **20 March 2003** a US-led coalition invaded. Saddam Hussein's government fell within weeks. **No weapons of mass destruction were found.** In 2004 Secretary-General **Kofi Annan** said the war was not in conformity with the UN Charter; the US and UK governments maintained it was lawful under earlier resolutions."],
      v: { t: "timeline", items: [["1991–98", "UNSCOM inspections; Iraq obstructs; inspectors leave in 1998"], ["Nov 2002", "**Resolution 1441**"], ["Nov 2002 – Mar 2003", "Hans Blix's inspectors in Iraq"], ["March 2003", "Second resolution withdrawn; invasion begins"], ["Aug 2003", "Bombing of the UN headquarters in Baghdad kills 22, including envoy Sérgio Vieira de Mello"]] } },
    { h: "The effect on the UN", p: ["Supporters of the war argued the UN had failed to enforce its own resolutions. Critics argued the war showed that powerful states could act without UN approval. Either way, the UN's authority was damaged and the Council was deeply divided."] }
  ],
  do: [
    { t: "sort", title: "Two arguments", how: "Sort the arguments made at the time.", buckets: ["Argument for war in 2003", "Argument against war in 2003"],
      items: [["Iraq had ignored resolutions for 12 years", 0], ["Inspectors needed more time", 1], ["Resolution 1441 warned of serious consequences", 0], ["Force needed a new resolution", 1], ["Iraq was believed to have WMD", 0], ["War would destabilise the region", 1]] },
    { t: "write", title: "Compare 1991 and 2003", how: "Use both lessons.", prompt: "Why did the UN support military action against Iraq in 1991 but not in 2003?", starters: ["In 1991…", "In 2003, however…", "The key difference was…"] }
  ],
  check: [
    { q: "What did Resolution 1441 give Iraq?", o: ["Independence", "A final opportunity to disarm", "Aid", "A seat on the Council"], a: 1, why: "November 2002." },
    { q: "Who led the UN weapons inspectors in 2002–03?", o: ["Kofi Annan", "Hans Blix", "Boutros-Ghali", "Bernadotte"], a: 1, why: "He asked for more time." },
    { q: "Why was a second resolution withdrawn?", o: ["The USA changed its mind", "France and Russia indicated they would veto it", "Iraq disarmed", "Britain objected"], a: 1, why: "The Council was divided." },
    { q: "What did inspectors find after the invasion?", o: ["Large WMD stockpiles", "No weapons of mass destruction", "Nuclear bombs", "Nothing was checked"], a: 1, why: "A major controversy." }
  ],
  exam: { type: "b", q: "Explain two causes of the divisions in the Security Council over Iraq in 2003.",
    model: ["One cause was disagreement about the weapons inspections. After Resolution 1441 (November 2002), Hans Blix's inspectors reported some cooperation but asked for more time. France and Russia argued the inspectors should continue, while the USA and Britain believed Iraq was not disarming.", "Another cause was disagreement over whether force needed a new resolution. The USA and Britain argued earlier resolutions already allowed it; France and Russia said a second resolution was needed and indicated they would veto one. As a result, the second resolution was withdrawn and the invasion went ahead in March 2003 without explicit UN authorisation."] },
  review: { discuss: ["Does the 2003 war show the UN was weak, or that it refused to be used?", "Essential question: who decides when a war is legal?"] },
  teacher: { learn: "A politically contested topic. Present both governments' arguments and the critics' case evenly, and keep to the book's evidence." }
},
{
  id: "un-5-3", book: "un", ch: 5, n: 3, pages: "96–103", mins: 55,
  title: "The UN in the Balkans, 1991–99",
  eq: "What is a 'safe area' if nobody protects it?",
  objectives: ["Explain why the UN became involved in the former Yugoslavia", "Describe UNPROFOR, the no-fly zone and the safe areas, including Srebrenica", "Describe the Kosovo crisis of 1999"],
  terms: [["Yugoslavia", "A federation of six republics that broke up from 1991."], ["UNPROFOR", "UN Protection Force in Croatia and Bosnia, 1992–95."], ["Safe area", "Town declared protected by the UN in 1993."], ["Ethnic cleansing", "Forcing an ethnic group out of an area by violence and terror."], ["Genocide", "Acts committed with intent to destroy a national, ethnic, racial or religious group."]],
  hook: { title: "Srebrenica, July 1995", text: ["Srebrenica in eastern Bosnia had been declared a UN 'safe area'. A small, lightly armed Dutch UN battalion was stationed there. In July 1995 Bosnian Serb forces overran the town and killed about 8,000 Bosniak Muslim men and boys. International courts later ruled it genocide."],
    visual: { t: "map", title: "The break-up of Yugoslavia, 1991–99", region: "balkans", groups: [{ name: "Slovenia (independent 1991)", countries: ["Slovenia"], c: "g" }, { name: "Croatia (war 1991–95)", countries: ["Croatia"], c: "b" }, { name: "Bosnia and Herzegovina (war 1992–95)", countries: ["Bosnia and Herz."], c: "o" }, { name: "Serbia and Montenegro", countries: ["Serbia", "Montenegro"], c: "n" }, { name: "Kosovo (crisis 1998–99)", countries: ["Kosovo"], c: "a" }], markers: [[18.41, 43.86, "Sarajevo (besieged 1992–95)", "ring", -16, 18], [19.3, 44.1, "Srebrenica", "x"], [20.46, 44.82, "Belgrade", "star"]], note: "Simplified map: modern borders" } },
  learn: [
    { h: "Why did Yugoslavia break up?", p: ["After the communist leader Tito died (1980) and communism collapsed, nationalism grew among Yugoslavia's peoples. **Slovenia** and **Croatia** declared independence in **June 1991**, followed by **Bosnia** in 1992. Serbia, led by **Slobodan Milošević**, and Serb populations in Croatia and Bosnia fought to keep areas with Serb majorities. All sides committed atrocities, but Bosnian Muslims suffered most."] },
    { h: "The UN's response in Bosnia", v: { t: "timeline", items: [["1991", "UN arms embargo on all of Yugoslavia"], ["Feb 1992", "**UNPROFOR** set up, first in Croatia, then Bosnia"], ["Oct 1992", "**No-fly zone** over Bosnia (Resolution 781), enforced by NATO from 1993"], ["1993", "Six **safe areas** declared, including Sarajevo and Srebrenica; **ICTY** war crimes tribunal set up"], ["July 1995", "**Srebrenica** massacre"], ["Aug–Sept 1995", "NATO air strikes on Bosnian Serb forces"], ["Nov–Dec 1995", "**Dayton Agreement** ends the war; NATO force replaces UNPROFOR"]] },
      v2: { t: "web", title: "Why UNPROFOR failed to protect civilians", center: "UNPROFOR", nodes: [["Weak mandate", "deliver aid, not fight"], ["Too few troops", "safe areas undefended"], ["Arms embargo", "hit Bosnian Muslims hardest"], ["Divided Council", "Russia sympathised with Serbs"], ["Peacekeepers as hostages", "1995"]] } },
    { h: "Kosovo, 1998–99", p: ["**Kosovo**, a province of Serbia, had an Albanian majority. In 1998–99 Serbian forces fought the Kosovo Liberation Army and drove out hundreds of thousands of Albanians. Russia and China opposed military action in the Security Council, so **NATO bombed Serbia (March–June 1999) without Security Council authorisation**. Serbia withdrew, and **Resolution 1244** placed Kosovo under **UN administration (UNMIK)**. Kosovo declared independence in 2008."] },
    { h: "Judging the UN in the Balkans", v: { t: "compare", cols: [{ h: "Achievements", items: ["Delivered humanitarian aid; kept Sarajevo supplied", "War crimes tribunal (ICTY): Milošević put on trial", "Rebuilt Kosovo under UNMIK"] }, { h: "Failures", items: ["Safe areas not protected: Srebrenica", "Weak mandate and too few troops", "NATO, not the UN, ended both wars", "Kosovo action bypassed the Security Council"] }] } }
  ],
  do: [
    { t: "order", title: "Sequence", how: "Put these in order.", items: ["Slovenia and Croatia declare independence", "UNPROFOR set up", "Safe areas declared", "Srebrenica massacre", "Dayton Agreement", "NATO bombs Serbia over Kosovo", "UNMIK administers Kosovo"] },
    { t: "rank", title: "Why did the UN fail at Srebrenica?", how: "Rank the reasons.", items: ["UNPROFOR's mandate did not allow it to fight", "Too few, lightly armed troops", "Delays in calling NATO air support", "Great Power divisions", "The arms embargo"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "When did Slovenia and Croatia declare independence?", o: ["1980", "June 1991", "1995", "1999"], a: 1, why: "Starting the wars." },
    { q: "What happened at Srebrenica in July 1995?", o: ["A peace treaty", "About 8,000 Bosniak men and boys were killed in a UN safe area", "NATO bombing", "Elections"], a: 1, why: "Ruled genocide." },
    { q: "Which agreement ended the Bosnian war?", o: ["Camp David", "Dayton", "Oslo", "Rome"], a: 1, why: "Late 1995." },
    { q: "Why did NATO bomb Serbia in 1999 without UN authorisation?", o: ["The UN asked it to", "Russia and China opposed action in the Security Council", "Serbia agreed", "The UN had no rules"], a: 1, why: "Over Kosovo." }
  ],
  exam: { type: "b", q: "Explain two causes of the UN's failure to protect civilians in Bosnia, 1992–95.",
    model: ["One cause was UNPROFOR's weak mandate. Its main role was to deliver humanitarian aid, and its troops could use force mainly in self-defence. As a result, when Bosnian Serb forces attacked the 'safe area' of Srebrenica in July 1995, the small Dutch battalion could not stop them, and about 8,000 Bosniak men and boys were killed.", "Another cause was the lack of troops and Great Power division. Thousands of extra soldiers were thought necessary to defend the safe areas, but member states sent only a small fraction, and Russia's sympathy for the Serbs made firm Council action difficult. This led to the war being ended only by NATO air strikes and the Dayton Agreement in 1995."] },
  review: { discuss: ["Should the UN have declared safe areas it could not protect?", "Essential question: what is a 'safe area' if nobody protects it?"] },
  teacher: { learn: "Srebrenica involves mass killing. Keep descriptions factual and non-graphic, and give students space to respond." }
},
{
  id: "un-5-4", book: "un", ch: 5, n: 4, pages: "104–108", mins: 50,
  title: "The UN in Africa: Somalia and Mozambique",
  eq: "Why did one mission fail and the other succeed?",
  objectives: ["Describe the UN's involvement in Somalia, 1991–95", "Describe the UN's involvement in Mozambique, 1990–94", "Explain the differences in outcome"],
  terms: [["UNOSOM", "UN Operation in Somalia (I: 1992–93; II: 1993–95)."], ["UNITAF", "US-led task force sent to Somalia in December 1992."], ["ONUMOZ", "UN Operation in Mozambique, 1992–94."], ["Demobilisation", "Disbanding armed forces and returning fighters to civilian life."]],
  hook: { title: "Two countries, two outcomes", text: ["In the early 1990s the UN sent missions to two African countries torn by civil war. In Somalia the mission ended in withdrawal and failure. In Mozambique it ended with peaceful elections. Why?"],
    visual: { t: "map", title: "Somalia and Mozambique", region: [10, -30, 55, 14], groups: [{ name: "Somalia", countries: ["Somalia", "Somaliland"], c: "a" }, { name: "Mozambique", countries: ["Mozambique"], c: "g" }], markers: [[45.34, 2.05, "Mogadishu", "star"], [32.58, -25.97, "Maputo", "star"]], note: "Simplified map" } },
  learn: [
    { h: "Somalia, 1991–95", v: { t: "timeline", items: [["1991", "Government collapses; clan warlords fight; famine kills hundreds of thousands"], ["April 1992", "**UNOSOM I**: small force to protect aid; warlords steal food"], ["Dec 1992", "**UNITAF**: US-led force (Resolution 794) secures aid routes"], ["May 1993", "**UNOSOM II**: peace enforcement and disarmament of warlords"], ["June 1993", "24 Pakistani peacekeepers killed"], ["Oct 1993", "**Battle of Mogadishu**: 18 US soldiers and many Somalis killed"], ["1994", "USA withdraws"], ["March 1995", "UN leaves; Somalia still without a government"]] },
      p: ["Lessons: the UN took sides against one warlord, lost its impartiality and had no peace to keep. Afterwards the USA became reluctant to support UN missions, which affected the response to **Rwanda** in 1994."] },
    { h: "Mozambique, 1990–94", p: ["Mozambique had suffered civil war between the **FRELIMO** government and **RENAMO** rebels since the late 1970s; about a million people died. With the Cold War over, outside support for the war dried up. The **Rome General Peace Accords (October 1992)** ended the fighting. **ONUMOZ** (about 6,500 troops plus civilian staff) monitored the ceasefire, **demobilised** about 90,000 fighters, helped over a million refugees return and supervised elections in **October 1994**. RENAMO accepted the result."] },
    { h: "Why the difference?", v: { t: "compare", cols: [{ h: "Somalia: failure", items: ["No peace agreement to keep", "No government", "UN took sides against a warlord", "Peace enforcement, not peacekeeping", "US casualties led to withdrawal"] }, { h: "Mozambique: success", items: ["Peace agreement signed first (Rome, 1992)", "Both sides wanted peace", "UN impartial", "Demobilisation and elections", "Strong international funding"] }] } }
  ],
  do: [
    { t: "sort", title: "Somalia or Mozambique?", how: "Sort these features.", buckets: ["Somalia", "Mozambique"],
      items: [["Battle of Mogadishu", 0], ["Rome General Peace Accords", 1], ["Warlords stole food aid", 0], ["90,000 fighters demobilised", 1], ["Elections in 1994", 1], ["UNITAF", 0]] },
    { t: "write", title: "The key factor", how: "Explain.", prompt: "What was the most important reason for success in Mozambique but failure in Somalia?", starters: ["The most important difference was…", "This mattered because…", "In comparison…"] }
  ],
  check: [
    { q: "What was UNITAF?", o: ["A UN agency", "A US-led force sent to Somalia in December 1992", "A Mozambican party", "A peace treaty"], a: 1, why: "Resolution 794." },
    { q: "What happened in October 1993?", o: ["Mozambican elections", "The Battle of Mogadishu", "The Rome Accords", "Rwanda genocide"], a: 1, why: "18 US soldiers killed." },
    { q: "Which agreement ended Mozambique's civil war?", o: ["Dayton", "Rome General Peace Accords, 1992", "Camp David", "New York Accords"], a: 1, why: "October 1992." },
    { q: "Why did ONUMOZ succeed?", o: ["It fought RENAMO", "There was a peace agreement both sides supported", "The USA ran it", "It was very small"], a: 1, why: "There was a peace to keep." }
  ],
  exam: { type: "b", q: "Explain two causes of the UN's failure in Somalia, 1992–95.",
    model: ["One cause was that there was no peace to keep. Somalia had no government and rival clan warlords were fighting; they stole food aid meant for famine victims. As a result, UNOSOM I's small force could not protect aid deliveries.", "Another cause was that UNOSOM II moved into peace enforcement and took sides against one warlord. After 24 Pakistani peacekeepers were killed in June 1993, UN and US forces hunted the warlord, leading to the Battle of Mogadishu in October 1993, in which 18 US soldiers died. This led the USA to withdraw in 1994 and the UN to leave in 1995."] },
  review: { discuss: ["What lessons should the UN have learned from Somalia?", "Essential question: why did one mission fail and the other succeed?"] }
},
{
  id: "un-5-5", book: "un", ch: 5, n: 5, pages: "109–115", mins: 55,
  title: "Sudan, South Sudan and human rights, 1991–2011",
  eq: "Does the world have a responsibility to protect?",
  objectives: ["Describe the UN's role in Sudan (Darfur) and South Sudan, 2005–11", "Describe how the UN's role in promoting human rights developed 1991–2011", "Judge how far that role changed"],
  terms: [["Darfur", "Region of western Sudan where conflict began in 2003."], ["UNAMID", "Joint African Union–UN mission in Darfur, authorised in 2007."], ["ICC", "International Criminal Court, set up in 2002 to try individuals for genocide, war crimes and crimes against humanity."], ["Responsibility to Protect (R2P)", "2005 principle that the world should act when a state fails to protect its people from mass atrocities."]],
  hook: { title: "Never again?", text: ["After the Holocaust, the world said 'never again'. Yet in 1994 about 800,000 people were killed in the Rwandan genocide while a small UN force stood by. Over the next 20 years, the UN tried to find new ways to protect people and punish those responsible."],
    visual: { t: "map", title: "Sudan and South Sudan", region: [20, 2, 40, 23], groups: [{ name: "Sudan", countries: ["Sudan"], c: "n" }, { name: "South Sudan (independent 2011)", countries: ["S. Sudan"], c: "g" }], areas: [{ pts: [[22, 16], [27.5, 16], [27.5, 9.5], [23.5, 9.5], [22, 12]], c: "a", o: .55 }], markers: [[32.53, 15.59, "Khartoum", "star"], [31.58, 4.86, "Juba"]], labels: [[24.8, 13.2, "Darfur", "k", 15]], note: "Simplified map" } },
  learn: [
    { h: "Darfur", v: { t: "timeline", items: [["2003", "Rebellion in Darfur; government-backed **Janjaweed** militias attack villages; hundreds of thousands die, millions displaced"], ["2004", "African Union mission (AMIS) sent, but small and underfunded"], ["2005", "**Resolution 1593** refers Darfur to the **ICC**"], ["2007", "**Resolution 1769** creates **UNAMID**: joint AU–UN force, deployed from 2008"], ["2009", "ICC issues an arrest warrant for President **Omar al-Bashir**"]] },
      p: ["Sudan's government resisted UN troops for years, and China and Russia, with interests in Sudan, opposed tough sanctions. UNAMID protected some civilians but struggled with too few troops and equipment."] },
    { h: "South Sudan", p: ["The long civil war between north and south ended with the **Comprehensive Peace Agreement (2005)**, supported by the UN mission **UNMIS**. In a **January 2011** referendum, about 99% of southerners voted for independence. **South Sudan** became independent on **9 July 2011** and joined the UN as its **193rd member**; a new mission, UNMISS, was set up."] },
    { h: "Human rights, 1991–2011", v: { t: "timeline", items: [["1993", "**ICTY**: tribunal for the former Yugoslavia"], ["1994", "**Rwanda** genocide; **ICTR** tribunal set up"], ["1998–2002", "Rome Statute; **International Criminal Court** opens (2002)"], ["2005", "World Summit agrees the **Responsibility to Protect**"], ["2006", "**Human Rights Council** replaces the Human Rights Commission"], ["2011", "Resolution 1973 on Libya cites protection of civilians"]] } },
    { h: "How far did the UN's role change?", v: { t: "compare", cols: [{ h: "Change", items: ["Individuals, even heads of state, could now be tried", "New courts: ICTY, ICTR, ICC", "R2P: sovereignty no longer a shield for atrocities", "Protecting civilians became part of peacekeeping mandates"] }, { h: "Continuity", items: ["Still depended on the P5: vetoes and divisions", "Failed in Rwanda and Srebrenica", "Darfur: slow and under-resourced", "States could ignore arrest warrants"] }] } }
  ],
  do: [
    { t: "match", title: "Human rights milestones", how: "Match each to its description.", pairs: [["ICTY (1993)", "Tribunal for the former Yugoslavia"], ["ICC (2002)", "Permanent court for individuals"], ["R2P (2005)", "Duty to act against mass atrocities"], ["Human Rights Council (2006)", "Replaced the Human Rights Commission"], ["UNAMID (2007)", "Joint AU–UN force in Darfur"]] },
    { t: "write", title: "Plan the big question", how: "Prepare for the exam.", prompt: "How far did the UN's role in promoting human rights change in the years 1991–2011? Plan two paragraphs (change and continuity) and a conclusion.", starters: ["The UN's role changed because…", "However, it stayed the same in that…", "Overall, the change was…"] }
  ],
  check: [
    { q: "What was UNAMID?", o: ["A UN court", "A joint African Union–UN force in Darfur", "A refugee agency", "A peace treaty"], a: 1, why: "Authorised in 2007." },
    { q: "When did South Sudan become independent?", o: ["2005", "2008", "9 July 2011", "2015"], a: 2, why: "The UN's 193rd member." },
    { q: "What is the ICC?", o: ["A UN army", "A court that tries individuals for genocide and war crimes", "A trade body", "A health agency"], a: 1, why: "Opened in 2002." },
    { q: "What did the Responsibility to Protect (2005) mean?", o: ["States can do anything in their own borders", "The world should act when a state fails to protect its people from atrocities", "Only the USA can intervene", "The UN must protect its buildings"], a: 1, why: "Agreed at the 2005 World Summit." }
  ],
  exam: { type: "chg", q: "How far did the UN's role in promoting human rights change in the years 1991–2011?", stimulus: ["The International Criminal Court", "Darfur"],
    model: ["The UN's role in promoting human rights changed significantly in principle, but less in practice.", "There was major change in holding individuals responsible. The UN set up tribunals for the former Yugoslavia (1993) and Rwanda (1994), and the International Criminal Court opened in 2002. In 2005 the Security Council referred Darfur to the ICC, which in 2009 issued an arrest warrant for a serving head of state, President al-Bashir.", "There was also change in ideas: the 2005 Responsibility to Protect stated that sovereignty would not protect governments committing atrocities, and the Human Rights Council replaced the discredited Commission in 2006.", "However, there was continuity in the UN's dependence on the great powers and on member states. It failed to prevent genocide in Rwanda (1994) and Srebrenica (1995). In Darfur, Sudan resisted UN troops and China and Russia opposed sanctions, so UNAMID arrived only in 2008 and was under-resourced; al-Bashir was not handed over.", "Overall, the UN's role changed considerably in the tools and principles available, but the ability to enforce them still depended on the will of member states. This is the book's own exam guidance question (pp. 114–115)."] },
  review: { discuss: ["Should the world intervene when a government attacks its own people? Who decides?", "Essential question: does the world have a responsibility to protect?"] },
  teacher: { learn: "Rwanda and Darfur involve mass atrocities. Keep material factual and non-graphic." }
}
]);
