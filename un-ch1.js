/* League & UN · Chapter 1 · The creation and successes of the League, 1919–29 (book pp. 2–21) */
addLessons([
{
  id: "un-1-1", book: "un", ch: 1, n: 1, pages: "3–4", mins: 45,
  title: "Woodrow Wilson and the creation of the League",
  eq: "Can nations agree never to go to war again?",
  objectives: ["Explain why a League of Nations was proposed after the First World War", "Describe Woodrow Wilson's role", "Explain why the USA did not join"],
  terms: [["League of Nations", "International organisation set up in 1920 to keep peace and improve people's lives."], ["Fourteen Points", "President Wilson's 1918 plan for peace; the fourteenth proposed an association of nations."], ["Collective security", "The idea that all members act together against any aggressor."], ["Isolationism", "Keeping out of other countries' affairs."]],
  hook: { title: "The war to end all wars", text: ["The First World War killed about 9 million soldiers and millions of civilians. Many people believed that such a catastrophe must never happen again, and that the old system of secret alliances had caused it. A new idea was needed."],
    visual: { t: "profile", name: "Woodrow Wilson", dates: "1856–1924", role: "President of the USA, 1913–21", facts: ["Proposed the Fourteen Points in January 1918", "Point 14: 'a general association of nations'", "Won the Nobel Peace Prize in 1919", "Failed to persuade the US Senate to join the League"], verdict: "The League's founder, whose own country never joined." } },
  learn: [
    { h: "Why a League?", p: ["- To **prevent another war** by settling disputes through discussion.\n- To replace secret alliances with **collective security**: if one country attacked another, all members would act together.\n- To encourage **disarmament**.\n- To improve living and working conditions worldwide."] },
    { h: "Wilson and the Paris Peace Conference", p: ["At the Paris Peace Conference in 1919, Wilson insisted that the **Covenant** (rules) of the League be written into the peace treaties. The League officially began in **January 1920**, with its headquarters in **Geneva**, Switzerland."] },
    { h: "Why didn't the USA join?", p: ["Wilson's opponents in the **US Senate**, led by Henry Cabot Lodge, feared the League would drag the USA into foreign wars and limit its independence. Many Americans wanted **isolationism**. The Senate refused to approve the Treaty of Versailles, and the USA **never joined** the League, a huge blow from the start."],
      v: { t: "timeline", items: [["Jan 1918", "Wilson's Fourteen Points"], ["Nov 1918", "Armistice"], ["1919", "Paris Peace Conference: Covenant agreed"], ["Nov 1919 – Mar 1920", "US Senate rejects the Treaty"], ["Jan 1920", "League of Nations begins work in Geneva"]] } }
  ],
  do: [
    { t: "sort", title: "For and against joining", how: "Sort the arguments US senators made.", buckets: ["For joining the League", "Against joining the League"],
      items: [["It would prevent another world war", 0], ["It could drag the USA into foreign wars", 1], ["The USA should lead the world", 0], ["Europe's problems are not America's business", 1], ["It would limit US independence", 1], ["Trade needs a peaceful world", 0]] },
    { t: "write", title: "The empty chair", how: "Think ahead.", prompt: "Why might the absence of the USA weaken the League?", starters: ["The USA was…", "Without the USA, sanctions…", "Other countries might…"] }
  ],
  check: [
    { q: "Who proposed the League of Nations?", o: ["Lloyd George", "Woodrow Wilson", "Clemenceau", "Stresemann"], a: 1, why: "Point 14 of his Fourteen Points." },
    { q: "Where was the League's headquarters?", o: ["Paris", "London", "Geneva", "New York"], a: 2, why: "Switzerland, a neutral country." },
    { q: "Why did the USA not join?", o: ["It wasn't invited", "The Senate refused, fearing foreign wars", "It joined then left", "Wilson opposed it"], a: 1, why: "Isolationism was strong." },
    { q: "What is collective security?", o: ["Each country defends itself", "All members act together against an aggressor", "A military alliance", "Spying on enemies"], a: 1, why: "The League's central idea." }
  ],
  exam: { type: "b", q: "Explain two causes of the setting up of the League of Nations.",
    model: ["One cause was the horror of the First World War. About 9 million soldiers had been killed, and many people believed that the old system of secret alliances had helped cause the war. As a result, there was strong support for a new organisation where disputes could be settled by discussion and collective security.", "Another cause was the role of President Woodrow Wilson. His Fourteen Points of January 1918 proposed 'a general association of nations', and at the Paris Peace Conference he insisted that the Covenant of the League be included in the peace treaties. This led to the League beginning work in Geneva in January 1920."] },
  review: { discuss: ["Was the League doomed without the USA?", "Essential question: can nations agree never to go to war again?"] }
},
{
  id: "un-1-2", book: "un", ch: 1, n: 2, pages: "5–11", mins: 50,
  title: "The Covenant, structure and membership of the League",
  eq: "Can an organisation keep the peace without an army?",
  objectives: ["Describe the Covenant of the League", "Describe the structure of the League", "Explain the strengths and weaknesses of its organisation and membership"],
  terms: [["Covenant", "The League's rules, agreed in 1919."], ["Assembly", "The League's parliament, with all members; met once a year."], ["Council", "Smaller group of powerful members that met more often to deal with crises."], ["Sanctions", "Penalties, such as stopping trade, to make a country obey."], ["Unanimous", "Everyone agreeing."]],
  hook: { title: "Three weapons", text: ["The League had no army of its own. To stop an aggressor it could use only three weapons: moral condemnation, economic sanctions, and asking members to provide troops."],
    visual: { t: "pyramid", title: "How the League tried to stop aggression", levels: [["3 · Military force", "members asked to send troops (never used)"], ["2 · Economic sanctions", "members stop trading with the aggressor"], ["1 · Moral condemnation", "the League tells the aggressor to stop"]] } },
  learn: [
    { h: "The structure of the League", v: { t: "compare", cols: [{ h: "Assembly", items: ["All members, one vote each", "Met once a year", "Decisions had to be **unanimous**"] }, { h: "Council", items: ["Permanent members: Britain, France, Italy, Japan (Germany from 1926)", "Plus elected members", "Met about 4–5 times a year", "Each permanent member had a **veto**"] }, { h: "Secretariat", items: ["The League's civil service", "Kept records, prepared reports"] }, { h: "Permanent Court of International Justice", items: ["At The Hague", "Settled legal disputes between countries", "Could not enforce its rulings"] }, { h: "Commissions and agencies", items: ["International Labour Organisation (ILO)", "Health, Refugees, Mandates, Slavery, Drugs, Disarmament, Minorities"] }] } },
    { h: "Membership", p: ["The League began with **42 members** and reached about **58** at its peak in the 1930s. But key powers were missing:", "- The **USA** never joined.\n- **Germany** was banned until 1926 (and left in 1933).\n- The **USSR** joined only in 1934 (and was expelled in 1939).\n- **Japan** and **Italy** later left.", "In practice the League was dominated by **Britain and France**, both weakened by war and often more interested in their own empires."],
      v: { t: "map", title: "Leading members of the League (1920s)", region: "world", h: 420, groups: [{ name: "Permanent Council members", countries: ["United Kingdom", "France", "Italy", "Japan"], c: "a" }, { name: "Never joined", countries: ["United States of America"], c: "o" }, { name: "Joined late (Germany 1926, USSR 1934)", countries: ["Germany", "USSR"], c: "n" }], note: "Simplified map" } },
    { h: "Weaknesses in the organisation", p: ["- **Unanimity**: decisions were very slow and easily blocked.\n- **No army**: it relied on members to act.\n- **Sanctions** were weak without the USA, a major trading nation.\n- Britain and France were reluctant to take risks."] },
    { h: "Strengthening the League in the 1920s", p: ["- The **Geneva Protocol (1924)** would have made members accept arbitration of disputes; a new British government rejected it in 1925.\n- The **Locarno Treaties (1925)**, agreed outside the League, guaranteed Germany's western borders and led to **Germany joining the League in 1926**.\n- The **Kellogg–Briand Pact (1928)**: over 60 countries promised not to use war to settle disputes, but it had no means of enforcement.", "By **1929** the League seemed to be working well, but these agreements depended on goodwill, which collapsed with the Depression."] }
  ],
  do: [
    { t: "match", title: "Parts of the League", how: "Match each part to its role.", pairs: [["Assembly", "All members met once a year"], ["Council", "Smaller group dealing with crises"], ["Secretariat", "The League's civil service"], ["Permanent Court", "Settled legal disputes at The Hague"], ["ILO", "Improved working conditions"]] },
    { t: "rank", title: "Biggest weakness?", how: "Rank the League's weaknesses.", items: ["The USA never joined", "No army of its own", "Decisions had to be unanimous", "Britain and France were weak and selfish", "Sanctions were hard to enforce"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "How often did the Assembly meet?", o: ["Every week", "Once a year", "Every ten years", "Only in emergencies"], a: 1, why: "All members, once a year." },
    { q: "Which was NOT a permanent Council member in 1920?", o: ["Britain", "France", "Japan", "USA"], a: 3, why: "The USA never joined." },
    { q: "What were economic sanctions?", o: ["Military attacks", "Stopping trade with an aggressor", "Moral speeches", "Fines paid to the League"], a: 1, why: "The League's second 'weapon'." },
    { q: "Why were League decisions slow?", o: ["They had to be unanimous", "Geneva was far away", "There were no meetings", "The USA blocked them"], a: 0, why: "Every member had to agree." }
  ],
  exam: { type: "feat", q: "Describe two features of the organisation of the League of Nations.",
    model: ["One feature was the Assembly. All member states sent a representative and had one vote each; it met once a year in Geneva and its decisions had to be unanimous.", "Another feature was the Council. It was a smaller body with permanent members, Britain, France, Italy and Japan (and Germany from 1926), plus elected members; it met several times a year to deal with crises, and each permanent member had a veto."] },
  review: { discuss: ["Could the League ever have worked without an army?", "Essential question: can an organisation keep the peace without an army?"] }
},
{
  id: "un-1-3", book: "un", ch: 1, n: 3, pages: "12–13", mins: 50,
  title: "Successes of the League: Aaland Islands, Upper Silesia and the Greek–Bulgarian War",
  eq: "When does diplomacy work?",
  objectives: ["Describe how the League settled the Aaland Islands and Upper Silesia disputes", "Describe how it stopped the Greek–Bulgarian War of 1925", "Explain why the League succeeded in these cases"],
  terms: [["Plebiscite", "A public vote on a single question, such as which country a region should belong to."], ["Demilitarised", "With no troops or weapons."], ["Arbitration", "Settling a dispute by asking a neutral body to decide."]],
  hook: { title: "Three disputes, three solutions", text: ["In the 1920s the League settled several dangerous disputes between countries in Europe. Look at where they happened: what do the countries involved have in common?"],
    visual: { t: "map", title: "League successes in the 1920s", region: "europe", groups: [{ name: "Countries involved", countries: ["Sweden", "Finland", "Germany", "Poland", "Greece", "Bulgaria"], c: "a" }], markers: [[20.0, 60.2, "Aaland Islands (1920–21)", "ring"], [18.5, 50.4, "Upper Silesia (1921)", "ring"], [23.1, 41.4, "Petrich: Greek–Bulgarian War (1925)", "ring"], [6.14, 46.2, "Geneva", "star"]], note: "Simplified map" } },
  learn: [
    { h: "The Aaland Islands, 1920–21", p: ["The **Aaland Islands** lie between Sweden and Finland. Most islanders were Swedish-speaking, but the islands belonged to Finland. Both countries claimed them and war seemed possible. The League ruled that the islands should **stay with Finland**, but be **demilitarised** and the Swedish-speaking people protected. Both countries **accepted** the decision."] },
    { h: "Upper Silesia, 1921", p: ["**Upper Silesia**, an important industrial region, was claimed by both **Germany and Poland**. In a 1921 **plebiscite** about 60% voted for Germany, but Polish areas voted for Poland. The League **divided the region**: Germany received most of the land and population, Poland most of the industry. Both sides accepted, and the League protected minorities on both sides."] },
    { h: "The Greek–Bulgarian War, 1925", p: ["In **October 1925** a Greek soldier was shot on the border with Bulgaria, and **Greece invaded Bulgaria**. Bulgaria appealed to the League, which ordered Greece to **withdraw** and pay **compensation** (£45,000) to Bulgaria. Greece obeyed, though it complained that larger powers had got away with similar actions (Italy over Corfu in 1923)."],
      v: { t: "compare", title: "Why did the League succeed?", cols: [{ h: "Reasons for success", items: ["Disputes involved **smaller countries**", "Britain and France supported the decisions", "Both sides wanted to avoid war", "Fair, carefully researched solutions"] }, { h: "Warning signs", items: ["**Corfu, 1923**: Italy (a great power) bullied Greece and got its way", "**Vilna, 1920**: Poland seized Vilna from Lithuania and kept it", "Success depended on countries choosing to obey"] }] } }
  ],
  do: [
    { t: "table", title: "Three successes", how: "Fill in the table.", cols: ["Who was involved?", "What did the League decide?", "Why did it work?"], rows: ["Aaland Islands (1920–21)", "Upper Silesia (1921)", "Greek–Bulgarian War (1925)"] },
    { t: "write", title: "Spot the pattern", how: "Compare with Corfu.", prompt: "Why did the League succeed against Greece in 1925, but fail against Italy over Corfu in 1923?", starters: ["Greece was…", "Italy, however, was…", "This shows that…"] }
  ],
  check: [
    { q: "Who received the Aaland Islands?", o: ["Sweden", "Finland, demilitarised", "Russia", "They became independent"], a: 1, why: "Swedish-speakers were protected." },
    { q: "How was Upper Silesia settled?", o: ["All to Germany", "All to Poland", "Divided between Germany and Poland", "Given to the League"], a: 2, why: "After a plebiscite in 1921." },
    { q: "What did the League order in 1925?", o: ["Bulgaria to pay Greece", "Greece to withdraw and pay compensation", "Both to disarm", "War"], a: 1, why: "Greece obeyed." },
    { q: "What do the League's 1920s successes have in common?", o: ["They involved great powers", "They involved smaller countries", "They used military force", "They were in Asia"], a: 1, why: "Great powers were harder to control." }
  ],
  exam: { type: "b", q: "Explain two causes of the League of Nations' success in the Greek–Bulgarian War of 1925.",
    model: ["One cause was that the countries involved were small powers. Greece and Bulgaria could not ignore the League in the way a great power might, so when the League ordered Greece to withdraw from Bulgaria and pay £45,000 in compensation, Greece obeyed.", "Another cause was the support of the great powers. Britain and France backed the League's decision, which meant Greece faced the possibility of real pressure, such as sanctions, if it refused. As a result, the war ended quickly and the League's authority was upheld."] },
  review: { discuss: ["Were these real tests of the League, or easy cases?", "Essential question: when does diplomacy work?"] }
},
{
  id: "un-1-4", book: "un", ch: 1, n: 4, pages: "14–21", mins: 50,
  title: "The work of the League: refugees, drugs and other commissions",
  eq: "Is preventing suffering as important as preventing war?",
  objectives: ["Describe the work of the Refugee Commission and Nansen", "Describe the League's work against drugs", "Judge the League's humanitarian successes"],
  terms: [["Refugee", "Someone forced to leave their home country by war or persecution."], ["Nansen passport", "An identity document for stateless refugees, created in 1922."], ["Commission", "A League body set up to tackle a particular problem."]],
  hook: { title: "Half a million prisoners", text: ["When the First World War ended, about half a million prisoners of war were stranded in Russia and elsewhere, with no way home. The League gave the job of bringing them home to a famous Norwegian explorer, Fridtjof Nansen."],
    visual: { t: "profile", name: "Fridtjof Nansen", dates: "1861–1930", role: "League High Commissioner for Refugees", facts: ["Famous polar explorer", "Organised the return of about 427,000 prisoners of war", "Created the 'Nansen passport' (1922) for stateless refugees", "Won the Nobel Peace Prize in 1922"] } },
  learn: [
    { h: "The Refugee Commission", p: ["- Returned about **425,000 prisoners of war** to their homes.\n- Created the **Nansen passport** (1922), allowing stateless refugees, such as those fleeing the Russian Civil War, to travel and find work. Over 50 countries recognised it.\n- Helped resettle hundreds of thousands of refugees after wars between Greece and Turkey in the early 1920s.\n- Its work continued after Nansen's death through the Nansen International Office for Refugees."],
      v: {"t": "photo", "src": "lp/scene-18.jpg", "title": "Prisoners of war going home", "sub": "The League, led by Fridtjof Nansen, returned about 427,000 prisoners of war after the First World War", "credit": "National Library of Norway", "lic": "Public domain"} },
    { h: "The fight against drugs", p: ["The League's **Opium Committee** and the **Permanent Central Opium Board** (set up under the 1925 convention, working from 1928) monitored the international trade in opium and other drugs. The **Geneva Opium Convention (1925)** controlled the trade, and the League named and shamed countries and companies involved. Progress was real but limited: some countries refused to cooperate."] },
    { h: "Other commissions", p: ["- **Health Organisation**: fought leprosy, malaria and typhus epidemics.\n- **International Labour Organisation**: campaigned for fair working hours, banning child labour and dangerous materials such as white lead paint.\n- **Slavery Commission**: helped free about 200,000 enslaved people in Sierra Leone; 1926 Slavery Convention.\n- **Mandates Commission**: supervised former German and Ottoman territories run by Britain and France."],
      v: { t: "web", title: "The League's humanitarian work", center: "League commissions", nodes: [["Refugees", "425,000 POWs returned"], ["Drugs", "Opium Board, 1925"], ["Health", "leprosy, malaria"], ["Labour (ILO)", "working conditions"], ["Slavery", "200,000 freed in Sierra Leone"], ["Mandates", "supervising former colonies"]] } },
    { h: "How successful was the League in the 1920s?", p: ["Many historians judge the League's humanitarian work as its **greatest success**. Much of it was later continued by UN agencies. But the League's success in keeping peace depended on the cooperation of the great powers, as the 1930s would show."] }
  ],
  do: [
    { t: "match", title: "Commissions", how: "Match each commission to an achievement.", pairs: [["Refugee Commission", "Nansen passports for stateless people"], ["Opium Board", "Monitored the drugs trade"], ["Health Organisation", "Fought leprosy and malaria"], ["Slavery Commission", "Freed 200,000 people in Sierra Leone"], ["ILO", "Campaigned for fair working hours"]] },
    { t: "rank", title: "Greatest achievement of the 1920s?", how: "Rank the League's achievements.", items: ["Returning 425,000 prisoners of war", "Nansen passports", "Settling the Aaland Islands", "The Greek–Bulgarian War", "Freeing enslaved people in Sierra Leone"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "Who led the League's work with refugees?", o: ["Wilson", "Nansen", "Lytton", "Hammarskjöld"], a: 1, why: "A Norwegian explorer." },
    { q: "What was a Nansen passport?", o: ["A passport for diplomats", "An identity document for stateless refugees", "A visa for Geneva", "A League membership card"], a: 1, why: "Created in 1922." },
    { q: "About how many prisoners of war did the League help return?", o: ["4,250", "42,500", "425,000", "4.25 million"], a: 2, why: "Mostly from Russia." },
    { q: "What did the Slavery Commission achieve?", o: ["Ended slavery worldwide", "Helped free about 200,000 people in Sierra Leone", "Nothing", "Banned drugs"], a: 1, why: "And the 1926 Slavery Convention." }
  ],
  exam: { type: "b", q: "Explain two causes of the League of Nations' involvement with refugees.",
    model: ["One cause was the huge number of prisoners of war left stranded after the First World War. About half a million soldiers were held in Russia and elsewhere with no way home, so the League appointed Nansen to organise their return, and about 427,000 were sent home.", "Another cause was the refugee crisis created by the Russian Civil War and the wars between Greece and Turkey. Millions were left stateless, without documents to travel or work. This led the League to create the Nansen passport in 1922, recognised by over 50 countries, and to help resettle refugees."] },
  review: { discuss: ["Why do historians often see the League's humanitarian work as its greatest success?", "Essential question: is preventing suffering as important as preventing war?"], task: "This is the book's own exam guidance question (pp. 20–21). Use its model to peer-mark answers." }
}
]);
