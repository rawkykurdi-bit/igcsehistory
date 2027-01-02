/* League & UN · Chapter 2 · The League challenged, 1930–39 (book pp. 22–43) */
addLessons([
{
  id: "un-2-1", book: "un", ch: 2, n: 1, pages: "23–25", mins: 50,
  title: "The Manchurian Crisis, 1931–33",
  eq: "What happens when a great power breaks the rules?",
  objectives: ["Explain why Japan invaded Manchuria", "Describe how the League responded", "Explain why the League failed"],
  terms: [["Manchuria", "A region of north-east China, rich in raw materials."], ["Mukden Incident", "September 1931 explosion on a Japanese railway, used by Japan as an excuse to invade."], ["Lytton Report", "The League's 1932 investigation, which condemned Japan."], ["Manchukuo", "The puppet state Japan set up in Manchuria in 1932."]],
  hook: { title: "An explosion on the railway", text: ["On 18 September 1931 a small explosion damaged a Japanese-owned railway near Mukden in Manchuria. The Japanese army blamed Chinese soldiers and invaded. In fact Japanese officers had planted the bomb themselves."],
    visual: { t: "map", title: "Japan and Manchuria, 1931–33", region: "eastasia", groups: [{ name: "Japan", countries: ["Japan", "South Korea", "North Korea", "Taiwan"], c: "a" }, { name: "China", countries: ["China", "Mongolia"], c: "n" }], areas: [{ pts: [[119, 53], [126, 53.3], [134.5, 48], [131, 42.5], [124, 40], [119.5, 41.5], [118, 46]], c: "a", o: .55 }], markers: [[123.43, 41.8, "Mukden (Shenyang)", "ring"], [139.7, 35.7, "Tokyo", "star"]], labels: [[125, 46.5, "Manchuria (Manchukuo)", "k", 15]], caption: "Korea and Taiwan were Japanese colonies at this time.", note: "Simplified map" } },
  learn: [
    { h: "Why did Japan invade?", p: ["- The **Depression** hit Japan's silk exports hard; Japan needed raw materials and markets.\n- **Manchuria** had coal, iron, timber and farmland, and Japan already controlled its railway.\n- The Japanese **army** was increasingly powerful and acted without the government's permission.\n- China was weak and divided by civil war."] },
    { h: "The League's response", v: { t: "timeline", items: [["Sept 1931", "Mukden Incident; Japan invades Manchuria"], ["1931", "China appeals to the League; League tells Japan to withdraw; Japan ignores it"], ["Jan–Mar 1932", "Japan attacks **Shanghai**, killing thousands of Chinese civilians; League-backed truce"], ["Feb 1932", "Japan sets up the puppet state of **Manchukuo**"], ["Oct 1932", "**Lytton Report** condemns Japan, a year after the invasion"], ["Feb 1933", "Assembly votes 42–1 against Japan"], ["March 1933", "**Japan leaves the League**"], ["1937", "Japan invades the rest of China"]] } },
    { h: "Why did the League fail?", p: ["- **Slow**: the Lytton Commission took a year to report.\n- **No sanctions**: Britain and France did not want to damage trade with Japan during the Depression; the USA (not a member) carried on trading anyway.\n- **No military action**: no country was willing or able to send forces to the Far East.\n- **Distance**: Manchuria was far from Europe.\n- Japan was a **permanent Council member** and simply left."],
      v: { t: "web", title: "Why the League failed in Manchuria", center: "League failure", nodes: [["Slow", "Lytton took a year"], ["No sanctions", "Depression; trade"], ["No army", "nobody would fight"], ["USA absent", "kept trading"], ["Great power", "Japan simply left"]] } }
  ],
  do: [
    { t: "order", title: "Sequence the crisis", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Mukden Incident", "Japan invades Manchuria", "Manchukuo set up", "Lytton Report published", "Assembly condemns Japan", "Japan leaves the League"] },
    { t: "rank", title: "Main reason for failure?", how: "Rank the reasons.", items: ["Britain and France put trade first", "The League was too slow", "No League army", "The USA was not a member", "Japan was a great power"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "When did Japan invade Manchuria?", o: ["1923", "1931", "1935", "1937"], a: 1, why: "After the Mukden Incident." },
    { q: "What did the Lytton Report conclude?", o: ["Japan was right", "Japan was the aggressor", "China started it", "Nothing"], a: 1, why: "But it took a year." },
    { q: "What did Japan do after the League condemned it?", o: ["Withdrew", "Left the League", "Paid compensation", "Apologised"], a: 1, why: "March 1933." },
    { q: "Why were there no sanctions?", o: ["Japan had no trade", "Britain and France feared losing trade during the Depression", "The USA refused to stop", "Both of these: trade and the USA"], a: 3, why: "The League was powerless." }
  ],
  exam: { type: "b", q: "Explain two causes of the League of Nations' failure to deal effectively with the Manchurian Crisis of 1931–33.",
    model: ["One cause was the League's slowness. After Japan invaded in September 1931, the League sent the Lytton Commission, but its report was not published until October 1932. By then Japan had already set up the puppet state of Manchukuo, so the League's condemnation came too late to change anything.", "Another cause was the unwillingness of the great powers to act. During the Depression Britain and France did not want to lose trade with Japan by imposing sanctions, and the USA, not a member, continued trading. As a result, the League had no way to force Japan out, and Japan simply left the League in 1933."] },
  review: { discuss: ["What lesson might Hitler and Mussolini have learned from Manchuria?", "Essential question: what happens when a great power breaks the rules?"], task: "This is the book's own exam guidance question (pp. 42–43)." }
},
{
  id: "un-2-2", book: "un", ch: 2, n: 2, pages: "26–28", mins: 50,
  title: "The Abyssinian Crisis, 1935–36",
  eq: "Is a half-measure worse than no measure at all?",
  objectives: ["Explain why Italy invaded Abyssinia", "Describe the League's response, including sanctions and the Hoare–Laval Pact", "Explain the consequences for the League"],
  terms: [["Abyssinia", "The old name for Ethiopia, one of the few independent African states."], ["Hoare–Laval Pact", "Secret 1935 British–French plan to give Italy much of Abyssinia."], ["Oil sanctions", "Stopping oil supplies: the sanction that might have stopped Italy, but was never applied."]],
  hook: { title: "An emperor speaks", text: ["In June 1936 Emperor Haile Selassie of Abyssinia stood before the League in Geneva. His country had been conquered by Italian troops using aircraft and poison gas. He warned the delegates that what had happened to Abyssinia today could happen to them tomorrow."],
    visual: { t: "map", title: "Italy and Abyssinia, 1935", region: "africa", groups: [{ name: "Italy and its colonies", countries: ["Italy", "Eritrea", "Libya", "Somalia", "Somaliland"], c: "a" }, { name: "Abyssinia (Ethiopia)", countries: ["Ethiopia"], c: "g" }, { name: "British-controlled Egypt and Suez Canal route", countries: ["Egypt", "Sudan"], c: "n" }], markers: [[32.35, 30.6, "Suez Canal (kept open)", "ring"], [38.75, 9.0, "Addis Ababa", "star"]], arrows: [{ pts: [[12, 41.5], [20, 35], [32.3, 31], [35, 24], [39, 15.5]], c: "k", label: "Italian supply route" }], note: "Simplified map" } },
  learn: [
    { h: "Why did Mussolini invade?", p: ["- To build a new **Roman Empire** and boost Italian prestige.\n- **Revenge**: Italy had been defeated by Abyssinia at Adowa in 1896.\n- Abyssinia lay between Italy's colonies of Eritrea and Somaliland.\n- To distract Italians from the Depression.\n- He believed Britain and France would not stop him."] },
    { h: "The League's response", v: { t: "timeline", items: [["Dec 1934", "Wal Wal incident: clash between Italian and Abyssinian troops"], ["Oct 1935", "Italy invades Abyssinia; League condemns Italy and imposes **limited sanctions**"], ["Dec 1935", "**Hoare–Laval Pact** leaked: Britain and France had secretly offered Italy two-thirds of Abyssinia; public outrage"], ["May 1936", "Italy captures Addis Ababa; Abyssinia conquered"], ["June 1936", "Haile Selassie addresses the League"], ["July 1936", "Sanctions abandoned"], ["1937", "Italy leaves the League"]] } },
    { h: "Why did the League fail?", p: ["- Sanctions did **not include oil, coal or steel**, which Italy needed for war: Britain and France feared driving Mussolini into an alliance with Hitler, and the USA would supply oil anyway.\n- Britain kept the **Suez Canal open**, letting Italian troops and supplies through.\n- The **Hoare–Laval Pact** showed Britain and France were willing to reward aggression.\n- They were more worried about Hitler, who reoccupied the Rhineland in March 1936 while attention was on Abyssinia."] },
    { h: "Consequences", p: ["Abyssinia was a **death blow** to the League's credibility. Collective security had been tested against a European power and failed. Mussolini moved closer to Hitler (Rome–Berlin Axis, 1936). Smaller states lost faith in the League."],
      v: { t: "profile", name: "Haile Selassie", dates: "1892–1975", role: "Emperor of Abyssinia (Ethiopia)", facts: ["Appealed in person to the League in June 1936", "'It is us today. It will be you tomorrow.'", "Returned to power in 1941 with British help"] } }
  ],
  do: [
    { t: "sort", title: "Strong or weak response?", how: "Sort the League's actions.", buckets: ["Strong action", "Weak or damaging action"],
      items: [["Condemning Italy", 0], ["Sanctions that excluded oil", 1], ["Keeping the Suez Canal open", 1], ["The Hoare–Laval Pact", 1], ["Banning arms sales to Italy", 0], ["Dropping sanctions in July 1936", 1]] },
    { t: "write", title: "Manchuria v Abyssinia", how: "Compare the two crises.", prompt: "Which failure was more damaging to the League: Manchuria or Abyssinia? Explain your view.", starters: ["Manchuria showed…", "Abyssinia was worse/less damaging because…", "Overall…"] }
  ],
  check: [
    { q: "When did Italy invade Abyssinia?", o: ["1931", "October 1935", "1937", "1939"], a: 1, why: "After the Wal Wal incident." },
    { q: "Which crucial sanction was NOT applied?", o: ["Arms ban", "Oil sanctions", "Condemnation", "Loan ban"], a: 1, why: "Italy needed oil for war." },
    { q: "What was the Hoare–Laval Pact?", o: ["An alliance against Italy", "A secret plan to give Italy much of Abyssinia", "A trade deal", "A peace treaty"], a: 1, why: "Leaked in December 1935." },
    { q: "Why did Britain keep the Suez Canal open?", o: ["It was forced to", "To avoid war with Italy", "It supported Abyssinia", "The League ordered it"], a: 1, why: "Italian supplies passed through." }
  ],
  exam: { type: "b", q: "Explain two causes of the League's failure in the Abyssinian Crisis (1935–36).",
    model: ["One cause was the weakness of the sanctions. The League banned some trade with Italy, but did not include oil, which Italy needed to fight the war, because Britain and France feared pushing Mussolini towards Hitler. As a result, the sanctions did little to slow the invasion.", "Another cause was the Hoare–Laval Pact. In December 1935 it was revealed that the British and French foreign ministers had secretly offered Italy two-thirds of Abyssinia. This led to outrage and showed that the League's leading members were willing to reward aggression, destroying the League's credibility."] },
  review: { discuss: ["Should Britain and France have risked war with Italy?", "Essential question: is a half-measure worse than no measure at all?"] }
},
{
  id: "un-2-3", book: "un", ch: 2, n: 3, pages: "29–35", mins: 50,
  title: "The Great Powers, the veto and the failure to curb the dictators",
  eq: "Can peace be kept by giving in to aggressors?",
  objectives: ["Explain the problem of the veto and the role of the Great Powers", "Describe the failure of disarmament", "Explain how the League failed to curb Hitler and Mussolini"],
  terms: [["Veto", "The power of one member to block a decision."], ["Disarmament", "Reducing weapons and armed forces."], ["Appeasement", "Giving in to an aggressor's demands to avoid war."]],
  hook: { title: "Step by step", text: ["Between 1933 and 1939 Hitler broke the Treaty of Versailles again and again. Each time, the League did nothing effective. Look at the map: what pattern do you see?"],
    visual: { t: "map", title: "Hitler's expansion, 1935–39", region: [2, 44, 26, 57], groups: [{ name: "Germany (modern borders shown)", countries: ["Germany"], c: "d" }, { name: "Austria (Anschluss, 1938)", countries: ["Austria"], c: "a" }, { name: "Czechoslovakia (1938–39)", countries: ["Czechia"], c: "o" }, { name: "Poland (invaded Sept 1939)", countries: ["Poland"], c: "n" }], areas: [{ pts: [[6.4, 49.6], [7.4, 49.6], [7.4, 49.1], [6.5, 49.1]], c: "g", o: .9 }, { pts: [[5.9, 51.8], [7.4, 51.9], [8.2, 50.0], [8.2, 49.1], [6.5, 49.3]], c: "g", o: .55 }], labels: [[6.9, 49.85, "Saar 1935", "k", 11], [7.1, 50.8, "Rhineland 1936", "k", 11], [15.3, 49.8, "Sudetenland 1938", "k", 11], [14.0, 47.6, "Anschluss 1938", "k", 11]], markers: [[11.58, 48.14, "Munich (Sept 1938)", "ring"]], note: "Simplified map" } },
  learn: [
    { h: "The Great Powers and the veto", p: ["The League's Council made decisions **unanimously**, so any member could block action: in effect, a **veto**. The League relied on **Britain and France**, but they were weakened by war and Depression, and put their own interests first. The USA never joined; Germany, Japan and Italy left; the USSR joined only in 1934."] },
    { h: "The failure of disarmament", p: ["The **World Disarmament Conference** met in 1932–34. Germany demanded equality with other powers; France refused. In **October 1933 Hitler withdrew** from the conference and the League. From 1935 Germany openly rearmed. Disarmament had failed."] },
    { h: "Failure to curb the dictators", v: { t: "timeline", items: [["1933", "Germany leaves the League and the Disarmament Conference"], ["1935", "Germany announces conscription and an air force (breaking Versailles); Saar votes to rejoin Germany"], ["1935–36", "Italy conquers Abyssinia"], ["June 1935", "**Anglo-German Naval Treaty**: Britain allows Germany a navy 35% the size of its own, accepting a breach of Versailles"], ["March 1936", "Germany reoccupies the Rhineland"], ["1936–39", "Spanish Civil War: Germany and Italy intervene"], ["March 1938", "Anschluss: union with Austria"], ["Sept 1938", "Munich Agreement: Sudetenland given to Germany"], ["March 1939", "Germany occupies the rest of Czechoslovakia"], ["Sept 1939", "Germany invades Poland: war"]] },
      p: ["Britain and France followed **appeasement**, dealing with Hitler directly, not through the League. The League was simply **bypassed**. When war came in 1939, it had no role."] }
  ],
  do: [
    { t: "order", title: "The road to war", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Germany leaves the League", "Rhineland reoccupied", "Anschluss with Austria", "Munich Agreement", "Rest of Czechoslovakia occupied", "Germany invades Poland"] },
    { t: "rank", title: "Why did the League fail in the 1930s?", how: "Rank the reasons.", items: ["The Depression made countries selfish", "The USA was not a member", "Britain and France chose appeasement", "No League army", "Aggressive dictators simply left"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "When did Germany leave the League?", o: ["1926", "1933", "1936", "1939"], a: 1, why: "And the Disarmament Conference." },
    { q: "What was appeasement?", o: ["Fighting aggressors", "Giving in to an aggressor's demands to avoid war", "Disarmament", "Collective security"], a: 1, why: "Britain and France's policy." },
    { q: "What was agreed at Munich in 1938?", o: ["The Anschluss", "The Sudetenland given to Germany", "German disarmament", "The Rhineland returned"], a: 1, why: "The League was not involved." },
    { q: "Why could League decisions be blocked easily?", o: ["They needed to be unanimous", "The USA had a veto", "Geneva was too small", "There were no meetings"], a: 0, why: "Any member could block action." }
  ],
  exam: { type: "b", q: "Explain two causes of the League of Nations' failure to curb the dictators in the 1930s.",
    model: ["One cause was the weakness and self-interest of the Great Powers. Britain and France, weakened by the Depression, were unwilling to use sanctions or force; they followed appeasement and dealt with Hitler directly, as at Munich in 1938. As a result, the League was bypassed.", "Another cause was that the dictators simply left the League. Germany and Japan left in 1933 and Italy in 1937, so the League had no way to pressure them. This led to Hitler breaking the Treaty of Versailles repeatedly, from rearmament in 1935 to the invasion of Poland in 1939."] },
  review: { discuss: ["Was appeasement sensible in the 1930s?", "Essential question: can peace be kept by giving in to aggressors?"] }
},
{
  id: "un-2-4", book: "un", ch: 2, n: 4, pages: "36–43", mins: 50,
  title: "The work of the specialised agencies and the end of the League",
  eq: "Can an organisation fail and succeed at the same time?",
  objectives: ["Describe the work of the Child Welfare Committee, the slavery commissions and work against trafficking", "Explain how the League came to an end", "Judge the League's overall record"],
  terms: [["Child Welfare Committee", "League body that worked to protect children."], ["Declaration of the Rights of the Child", "1924 statement of children's rights adopted by the League."], ["People trafficking", "Moving people illegally to exploit them, e.g. for forced labour."]],
  hook: { title: "The work went on", text: ["Even as the League failed to stop the dictators, its agencies kept working: protecting children, fighting slavery and trafficking, and tackling disease. Much of this work was handed on to the United Nations."],
    visual: {"t": "photo", "src": "lp/scene-19.jpg", "title": "The Declaration of Geneva, 1924", "sub": "The Declaration of the Rights of the Child, adopted by the League of Nations", "credit": "UN Library & Archives Geneva", "lic": "Public domain"} },
  learn: [
    { h: "The Child Welfare Committee", p: ["The League adopted the **Declaration of the Rights of the Child** in **1924**: children must be given food, care, shelter and protection from exploitation. The Child Welfare Committee studied issues such as child labour, juvenile courts and orphans, and encouraged countries to pass laws protecting children. It could advise but not enforce."] },
    { h: "Slavery and trafficking", p: ["- **Dame Rachel Crowdy**, head of the League's Social Section (1919–31), led work on trafficking, drugs and child welfare.\n- The **Slavery Convention (1926)** committed members to end slavery and forced labour. Commissions investigated slavery in places such as Liberia and Abyssinia.\n- The League worked against **trafficking in women and children**, collecting evidence and pressing countries to act."] },
    { h: "The end of the League", p: ["The League could not prevent the Second World War. Its last Secretary-General, **Sean Lester**, kept a small staff working in Geneva through the war. It expelled the **USSR** in December 1939 for attacking Finland, its last significant act. During the war it was largely inactive. In **April 1946** the League held its final Assembly and handed its buildings and many of its agencies to the new **United Nations**."],
      v: { t: "compare", title: "The League's record", cols: [{ h: "Successes", items: ["Settled small disputes in the 1920s", "Refugees: 425,000 POWs returned", "Health, drugs, slavery, children", "Ideas and agencies passed to the UN"] }, { h: "Failures", items: ["Manchuria (1931–33)", "Abyssinia (1935–36)", "Disarmament", "Could not stop Hitler or the Second World War"] }] } }
  ],
  do: [
    { t: "sort", title: "Success or failure?", how: "Sort the League's record.", buckets: ["Success", "Failure"],
      items: [["Declaration of the Rights of the Child", 0], ["Manchuria", 1], ["Slavery Convention", 0], ["Disarmament Conference", 1], ["Refugee work", 0], ["Abyssinia", 1], ["Stopping the Second World War", 1]] },
    { t: "write", title: "Final verdict", how: "Judge the whole League.", prompt: "Was the League of Nations a failure? Give a balanced judgement.", starters: ["In keeping peace, the League…", "However, in humanitarian work…", "Overall…"] }
  ],
  check: [
    { q: "When was the Declaration of the Rights of the Child adopted?", o: ["1919", "1924", "1936", "1948"], a: 1, why: "By the League." },
    { q: "Which country was expelled from the League in December 1939?", o: ["Germany", "Italy", "USSR", "Japan"], a: 2, why: "For attacking Finland." },
    { q: "When did the League hold its final Assembly?", o: ["1939", "1945", "April 1946", "1950"], a: 2, why: "It handed over to the UN." },
    { q: "What was the 1926 Slavery Convention?", o: ["A meeting of enslaved people", "An agreement to end slavery and forced labour", "A trade deal", "A war"], a: 1, why: "Signed by League members." }
  ],
  exam: { type: "chg", q: "How far did the League of Nations' ability to keep peace change in the years 1920–39?", stimulus: ["The Greek–Bulgarian War (1925)", "The Abyssinian Crisis (1935–36)"],
    model: ["The League's ability to keep peace changed a great deal: it had some success in the 1920s but collapsed in the 1930s.", "In the 1920s the League settled several disputes. It decided the Aaland Islands (1920–21) and Upper Silesia (1921), and in 1925 it ordered Greece to withdraw from Bulgaria and pay compensation, which Greece did. These successes involved smaller powers and had British and French support.", "In the 1930s its ability collapsed. Japan ignored the League over Manchuria and left in 1933. In the Abyssinian Crisis of 1935–36, sanctions excluded oil, the Hoare–Laval Pact was exposed, and Italy conquered Abyssinia. Hitler then broke Versailles repeatedly while the League was bypassed.", "However, there was continuity: the League always depended on Britain and France and could never force a great power to obey, as Corfu in 1923 had already shown. Overall, the change was large in results, because the Depression and aggressive great powers exposed weaknesses that had existed from the start."] },
  review: { discuss: ["Which of the League's ideas lived on in the UN?", "Essential question: can an organisation fail and succeed at the same time?"] }
}
]);
