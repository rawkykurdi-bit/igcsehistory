/* Germany · Chapter 4 · Nazi Germany, 1933–39 (book pp. 60–92) */
addLessons([
{
  id: "de-4-1", book: "germany", ch: 4, n: 1, pages: "61–64", mins: 50,
  title: "The Reichstag Fire and the Enabling Act",
  eq: "Can democracy vote itself out of existence?",
  objectives: ["Describe the Reichstag Fire and how Hitler used it", "Explain how the Enabling Act was passed", "Explain the consequences of the Enabling Act"],
  terms: [["Reichstag Fire", "The burning of the German parliament building on 27 February 1933."], ["Enabling Act", "Law of March 1933 giving Hitler's government the power to make laws without the Reichstag."], ["Decree", "An order with the force of law, issued without a vote in parliament."], ["One-party state", "A country where only one political party is allowed."]],
  hook: { title: "The parliament on fire", text: ["On the night of 27 February 1933, less than a month after Hitler became Chancellor, the Reichstag building in Berlin burst into flames. A young Dutch communist, Marinus van der Lubbe, was found inside. Within hours Hitler was calling it the signal for a communist revolution."] },
  learn: [
    { h: "Consequences of the fire", p: ["Hitler persuaded Hindenburg to sign the **Decree for the Protection of the People and the State** (28 February). It suspended civil rights: freedom of speech, of the press and of assembly. Police could arrest without trial. About **4,000 Communists** were arrested.", "Historians still debate who started the fire. Van der Lubbe was executed in 1934. Some believe the Nazis set it themselves; most now think he acted alone. Either way, the **Nazis used it brilliantly**."] },
    { h: "The March 1933 election", p: ["In the election of **5 March 1933**, with Communist leaders in prison and the SA intimidating voters, the Nazis won **288 seats (44%)**. With their allies the Nationalists (DNVP, 52 seats) they had a slim majority, but not the two-thirds needed to change the Constitution."],
      v: { t: "donut", title: "Reichstag election, March 1933", data: [["Nazis", 288], ["DNVP (allies)", 52], ["SPD", 120], ["KPD (banned)", 81], ["Centre & BVP", 92], ["Others", 14]], center: "647", centerLabel: "seats", pct: true } },
    { h: "The Enabling Act, 23 March 1933", p: ["The Enabling Act let Hitler's cabinet make laws **without the Reichstag** for four years. To pass it, Hitler needed two-thirds of the votes:", "- Communist deputies were **arrested or prevented** from attending.\n- The **SA and SS surrounded** the meeting hall (the Kroll Opera House).\n- The **Centre Party** was promised that the Catholic Church's rights would be protected.\n- The Act passed by **444 votes to 94**. Only the SPD voted against."] },
    { h: "Consequences: a one-party state", v: { t: "timeline", items: [["April 1933", "Jews and political opponents removed from the civil service"], ["2 May 1933", "**Trade unions abolished**; replaced by the German Labour Front"], ["14 July 1933", "**Law against the Formation of New Parties**: Germany becomes a one-party state"], ["January 1934", "State parliaments abolished; Germany run from Berlin"]] } }
  ],
  do: [
    { t: "order", title: "From Chancellor to dictator", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Hitler becomes Chancellor", "The Reichstag Fire", "Decree suspending civil rights", "March 1933 election", "Enabling Act passed", "Trade unions abolished", "Other parties banned"] },
    { t: "write", title: "Who burned the Reichstag?", how: "Weigh the possibilities.", prompt: "Does it matter who started the Reichstag Fire? Explain your answer.", starters: ["It matters because…", "However, what mattered most was how Hitler…", "This shows that…"] }
  ],
  check: [
    { q: "Who was arrested for the Reichstag Fire?", o: ["Ernst Röhm", "Marinus van der Lubbe", "Franz von Papen", "Ernst Thälmann"], a: 1, why: "A young Dutch communist." },
    { q: "What did the decree of 28 February 1933 do?", o: ["Banned the Nazis", "Suspended civil rights", "Abolished the army", "Made Hitler President"], a: 1, why: "Free speech and the right to a trial were removed." },
    { q: "What was the vote on the Enabling Act?", o: ["444 to 94", "288 to 120", "230 to 196", "Unanimous"], a: 0, why: "Only the SPD voted against." },
    { q: "When did Germany become a one-party state?", o: ["March 1933", "July 1933", "August 1934", "1935"], a: 1, why: "The Law against the Formation of New Parties." }
  ],
  exam: { type: "b", q: "Explain two consequences of the Enabling Act (March 1933).",
    model: ["One consequence was that Hitler could make laws without the Reichstag. The Act gave his cabinet the power to pass laws for four years without parliament's approval. As a result, Hitler no longer needed the support of other parties or the President's decrees, and democracy was effectively over.", "Another consequence was the creation of a one-party state. Using his new powers, Hitler abolished the trade unions in May 1933 and replaced them with the German Labour Front, and in July 1933 banned all other political parties. This led to the removal of all legal opposition to the Nazis."] },
  review: { discuss: ["Why did the Centre Party vote for the Enabling Act? Was it a reasonable decision?", "Was the Enabling Act legal? Was it democratic?", "Essential question: can democracy vote itself out of existence?"] }
},
{
  id: "de-4-2", book: "germany", ch: 4, n: 2, pages: "65–68", mins: 50,
  title: "The Night of the Long Knives and Hitler as Führer",
  eq: "Why would a leader destroy his own supporters?",
  objectives: ["Explain why Hitler moved against the SA", "Describe the Night of the Long Knives", "Explain how Hitler became Führer in August 1934"],
  terms: [["Night of the Long Knives", "30 June–2 July 1934, when Hitler had SA leaders and other opponents murdered."], ["Führer", "'Leader': Hitler's title after combining the roles of Chancellor and President."], ["Oath of loyalty", "A solemn promise. From August 1934 soldiers swore loyalty to Hitler personally."]],
  hook: { title: "Three million Brownshirts", text: ["By 1934 the SA had about three million members, many times the size of the army, which Versailles limited to 100,000. Its leader, Ernst Röhm, wanted the SA to take over the army. The generals were horrified. Hitler had to choose."],
    visual: { t: "profile", name: "Ernst Röhm", dates: "1887–1934", role: "Leader of the SA", facts: ["One of Hitler's oldest comrades", "Wanted a 'second revolution' against big business", "Wanted the SA to absorb the army", "Murdered on Hitler's orders, 1 July 1934"] } },
  learn: [
    { h: "Why move against the SA?", p: ["- **The army** feared being swallowed by the SA; Hitler needed the army's support.\n- **Röhm** wanted a 'second revolution' to attack big business, which Hitler also needed.\n- The SA's **violence** worried many Germans and Hindenburg.\n- Röhm was a **rival** with his own private army.\n- Hindenburg was dying: Hitler wanted the army's backing to succeed him."] },
    { h: "The Night of the Long Knives, 30 June 1934", p: ["Claiming that Röhm was planning a coup, Hitler had the **SS** arrest and shoot SA leaders. **Röhm** was killed, along with former Chancellor **von Schleicher**, Gregor **Strasser** and **von Kahr** (who had crushed the Munich Putsch). Officially about 85 were killed; historians estimate many more.", "Hitler told the Reichstag that he had acted as 'the supreme judge of the German people'. The army leaders were pleased; the SA was reduced in power, and the **SS**, led by Himmler, rose."],
      v: { t: "compare", cols: [{ h: "Losers", items: ["Röhm and the SA leadership", "Old enemies like Schleicher and Kahr", "The rule of law: murder declared legal"] }, { h: "Winners", items: ["Hitler: rivals removed", "The army: SA threat ended", "The SS: now independent and powerful"] }] } },
    { h: "Hitler becomes Führer", p: ["**President Hindenburg died on 2 August 1934**. Hitler combined the offices of Chancellor and President and called himself **Führer**. The same day every soldier swore an **oath of loyalty** to Hitler personally. A plebiscite (public vote) in August 1934 approved the change with about **90%** voting yes."],
      v: { t: "flow", title: "Becoming Führer", items: [["30 Jan 1933", "Chancellor"], ["Mar 1933", "Enabling Act"], ["Jul 1933", "One-party state"], ["Jun 1934", "SA leadership destroyed"], ["Aug 1934", "Führer; army oath"]] } }
  ],
  do: [
    { t: "sort", title: "Why destroy the SA?", how: "Sort the reasons by who they mattered to most.", buckets: ["Mattered to the army", "Mattered to big business", "Mattered to Hitler personally"],
      items: [["Röhm wanted the SA to absorb the army", 0], ["Röhm called for a 'second revolution'", 1], ["Röhm was a potential rival", 2], ["Generals threatened to withdraw support", 0], ["SA violence frightened investors", 1], ["Hitler needed army support to become President", 2]] },
    { t: "write", title: "Judge Hitler's actions", how: "Use evidence.", prompt: "Why was the Night of the Long Knives such an important step in creating Hitler's dictatorship?", starters: ["It removed…", "It won the support of…", "It showed that the law…"] }
  ],
  check: [
    { q: "When did the Night of the Long Knives take place?", o: ["30 June 1934", "27 February 1933", "9 November 1938", "2 August 1934"], a: 0, why: "It continued to 2 July." },
    { q: "Which organisation carried out the killings?", o: ["The SA", "The SS", "The army", "The police"], a: 1, why: "Himmler's SS." },
    { q: "Why did the army welcome the purge?", o: ["The SA threatened to take over the army", "Röhm was a general", "Hitler promised to leave politics", "The army wanted a second revolution"], a: 0, why: "Röhm wanted the SA to absorb the army." },
    { q: "What happened on 2 August 1934?", o: ["Hitler became Chancellor", "Hindenburg died and Hitler became Führer", "The SA was founded", "Germany left the League"], a: 1, why: "Soldiers swore loyalty to Hitler personally." }
  ],
  exam: { type: "b", q: "Explain two reasons why Hitler carried out the Night of the Long Knives (1934).",
    model: ["One reason was to win the support of the army. The SA had about three million members and Röhm wanted it to absorb the army, which horrified the generals. Hitler needed the army's backing, especially as Hindenburg was dying, so by destroying the SA leadership he won the army's loyalty, shown by its oath to him in August 1934.", "Another reason was to remove rivals. Röhm had his own private army and wanted a 'second revolution', which threatened Hitler's control and his relations with big business. This led Hitler to have Röhm and other opponents, such as Schleicher and Strasser, killed by the SS."] },
  review: { discuss: ["Why did so few Germans protest about these murders?", "What did the army gain, and what did it lose, by swearing an oath to Hitler?", "Essential question: why would a leader destroy his own supporters?"] }
},
{
  id: "de-4-3", book: "germany", ch: 4, n: 3, pages: "69–70", mins: 50,
  title: "Terror and the police state",
  eq: "Does a police state run on police, or on fear?",
  objectives: ["Describe the roles of the SS, the Gestapo and the SD", "Describe the use of concentration camps and the control of the courts", "Judge how far the police state controlled Germans"],
  terms: [["Police state", "A country where the government uses police, especially secret police, to control people."], ["Gestapo", "The Nazi secret police."], ["SS", "Led by Himmler: the core of the Nazi police state."], ["Concentration camp", "A prison camp for political opponents and others, without trial."]],
  hook: { title: "The neighbour who listens", text: ["The Gestapo was surprisingly small: in many cities a few dozen officers watched hundreds of thousands of people. How could it control a nation? Much of its information came from ordinary Germans informing on their neighbours."],
    visual: {"t": "photo", "src": "lp/scene-11.jpg", "title": "The gate at Dachau", "sub": "'Arbeit macht frei' ('Work sets you free'). Dachau opened in March 1933 for political opponents", "credit": "Nacaru", "lic": "CC BY-SA 4.0"} },
  learn: [
    { h: "The machinery of terror", v: { t: "pyramid", title: "The Nazi police state", levels: [["Hitler", "the Führer"], ["Himmler and the SS", "the core of the system"], ["Gestapo · SD", "secret police · intelligence service"], ["Courts and police", "judges loyal to the Nazis; the People's Court"], ["Block wardens and informers", "watching every street"]] },
      p: ["- The **SS**, led by **Heinrich Himmler**, ran the police and the camps.\n- The **Gestapo** arrested people without trial and used torture.\n- The **SD** gathered intelligence on opponents.\n- **Block wardens** reported on everyone in their street."] },
    { h: "Concentration camps", p: ["The first camp opened at **Dachau** in March 1933. Communists, socialists, trade unionists, then Jehovah's Witnesses, homosexuals, Roma and others the Nazis called 'asocial' were held without trial. Prisoners were forced to work, beaten and often killed. Other camps included **Sachsenhausen** and **Buchenwald**."],
      v: { t: "profile", name: "Carl von Ossietzky", dates: "1889–1938", role: "Journalist and pacifist", facts: ["Exposed Germany's secret rearmament in the 1920s", "Sent to concentration camps from 1933", "Awarded the Nobel Peace Prize while a prisoner (1935 prize)", "Died in 1938 from illnesses caused by his treatment"] } },
    { h: "Control of the law", p: ["Judges had to belong to the Nazi lawyers' association. The **People's Court** (1934) tried 'enemies of the state', often with death sentences. The law became whatever served Hitler."] },
    { h: "How effective was it?", v: { t: "compare", cols: [{ h: "Effective", items: ["Organised opposition destroyed", "Fear stopped most people speaking out", "Informers made everyone cautious"] }, { h: "Limits", items: ["The Gestapo was small and relied on denunciations", "Many denunciations were personal grudges", "Opposition continued in private and in small groups", "Many Germans conformed willingly, not from fear"] }] } }
  ],
  do: [
    { t: "match", title: "Who did what?", how: "Match each part of the police state to its role.", pairs: [["SS", "Led by Himmler; ran police and camps"], ["Gestapo", "Secret police; arrests without trial"], ["SD", "Intelligence service"], ["People's Court", "Tried 'enemies of the state'"], ["Block warden", "Reported on everyone in a street"]] },
    { t: "write", title: "Fear or consent?", how: "Weigh it up.", prompt: "Was the Nazi police state the main reason there was so little opposition to Hitler in the 1930s?", starters: ["The police state was important because…", "However, many Germans…", "Overall…"] }
  ],
  check: [
    { q: "Who led the SS?", o: ["Röhm", "Himmler", "Goebbels", "Göring"], a: 1, why: "Heinrich Himmler." },
    { q: "Where was the first concentration camp?", o: ["Auschwitz", "Dachau", "Treblinka", "Belsen"], a: 1, why: "Opened in March 1933 near Munich." },
    { q: "How did the Gestapo get much of its information?", o: ["Spy satellites", "Ordinary Germans informing on others", "The British", "Newspapers"], a: 1, why: "It was small and relied on denunciations." },
    { q: "Who was Carl von Ossietzky?", o: ["An SS leader", "A journalist and pacifist who won the Nobel Peace Prize while a prisoner", "A judge", "A Nazi propagandist"], a: 1, why: "He died in 1938." }
  ],
  exam: { type: "a", q: "What impression does the author give about the Nazi police state? You must use Extract A to explain your answer.",
    extract: { origin: "Extract written for this course in the style of a modern social history of Nazi Germany", text: "The Gestapo was never the all-seeing monster of popular imagination. In Würzburg, a city of over a hundred thousand people, it had barely two dozen officers. What made it frightening was that it did not need to see everything. Neighbours, colleagues and even relatives did the watching for it, some out of loyalty, many out of spite. Silence became a survival skill." },
    model: ["The author gives the impression that the police state worked through fear and ordinary people's cooperation rather than through sheer size. The phrase 'never the all-seeing monster of popular imagination' and the detail of 'barely two dozen officers' for a large city show how small the Gestapo really was.", "The author suggests its power came from informers: 'Neighbours, colleagues and even relatives did the watching for it'. Saying many acted 'out of spite' and that 'silence became a survival skill' creates a disturbing tone about how fear spread through society."] },
  review: { discuss: ["Why might people inform on their neighbours?", "Does it matter whether people conformed out of fear or agreement?", "Essential question: does a police state run on police, or on fear?"] }
},
{
  id: "de-4-4", book: "germany", ch: 4, n: 4, pages: "71–74", mins: 50,
  title: "Censorship and propaganda",
  eq: "Can you control what people think by controlling what they see and hear?",
  objectives: ["Describe Nazi censorship of the media and culture", "Describe the methods of Nazi propaganda", "Judge how successful propaganda was"],
  terms: [["Ministry of Propaganda", "Goebbels' ministry, set up in March 1933, controlling the media and culture."], ["Reich Chamber of Culture", "Body that all writers, artists, musicians and film-makers had to join."], ["People's Receiver", "A cheap radio produced so that most Germans could hear Nazi broadcasts."]],
  hook: { title: "Books on fire", text: ["On 10 May 1933 students in Berlin and other cities burned thousands of books by Jewish, socialist and other 'un-German' authors. Goebbels spoke to the crowd as the flames rose."],
    visual: {"t": "photo", "src": "lp/scene-12.jpg", "title": "A Volksempfänger VE 301 radio", "sub": "The '301' in its name marked 30 January, the day Hitler took power", "credit": "Rijksmuseum", "lic": "CC0"} },
  learn: [
    { h: "Censorship", p: ["- **Newspapers**: opposition papers closed; the rest told what to print each day.\n- **Books**: 'un-German' books banned and burned (May 1933).\n- **Culture**: all artists, writers and musicians had to join the **Reich Chamber of Culture**; modern art was mocked as 'degenerate' (1937 exhibition); jazz was restricted.\n- **Radio**: controlled by the state; listening to foreign stations became a crime in wartime."] },
    { h: "Propaganda", p: ["**Joseph Goebbels** ran the Ministry of Propaganda:", "- **Radio**: cheap **People's Receivers**; loudspeakers in streets and workplaces. By 1939 about 70% of households had a radio.\n- **Rallies**: the annual **Nuremberg Rallies**, with hundreds of thousands of uniformed marchers, searchlights and speeches.\n- **Film**: newsreels before every film; Leni Riefenstahl's *Triumph of the Will* (1935).\n- **The 1936 Berlin Olympics**: a showcase for the 'new Germany'. Germany won the most medals, though the African-American athlete **Jesse Owens** won four golds."],
      v: {"t": "photo", "src": "lp/scene-13.jpg", "title": "A Nuremberg rally", "sub": "SA columns march across the rally grounds: spectacle designed to show unity and power", "credit": "Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
    { h: "How successful was it?", v: { t: "compare", cols: [{ h: "Successful", items: ["Built the cult of Hitler; many genuinely admired him", "Strengthened support among the young", "Spread fear of Jews and communists", "Most people heard only the Nazi message"] }, { h: "Less successful", items: ["Less effective with those who had been socialists or committed Christians", "People grew bored of constant propaganda", "Some listened to foreign radio in secret", "Worked best when it built on existing beliefs (anti-Versailles, anti-communism)"] }] } }
  ],
  do: [
    { t: "sort", title: "Censorship or propaganda?", how: "Censorship stops ideas; propaganda spreads them. Sort each method.", buckets: ["Censorship", "Propaganda"],
      items: [["Book burning", 0], ["Nuremberg Rallies", 1], ["People's Receiver radios", 1], ["Banning opposition newspapers", 0], ["'Degenerate art' exhibition", 0], ["1936 Olympics", 1], ["Newsreels before films", 1], ["Restricting jazz", 0]] },
    { t: "rank", title: "Most effective method?", how: "Rank these propaganda methods.", items: ["Radio", "Rallies", "Film", "Newspapers", "Posters", "The Olympics"], justify: "Explain why your top method reached and persuaded the most people." }
  ],
  check: [
    { q: "Who ran the Ministry of Propaganda?", o: ["Himmler", "Goebbels", "Göring", "Ley"], a: 1, why: "Joseph Goebbels, from March 1933." },
    { q: "What happened on 10 May 1933?", o: ["The Reichstag Fire", "Book burnings", "The Olympics opened", "The Enabling Act"], a: 1, why: "Students burned 'un-German' books." },
    { q: "Why were People's Receivers made cheaply?", o: ["To boost exports", "So most Germans could hear Nazi broadcasts", "To play jazz", "For the army"], a: 1, why: "By 1939 about 70% of households had a radio." },
    { q: "Which athlete won four golds at the 1936 Berlin Olympics?", o: ["Jesse Owens", "Leni Riefenstahl", "Max Schmeling", "Carl Lewis"], a: 0, why: "An embarrassment for Nazi racial ideas." }
  ],
  exam: { type: "b", q: "Explain two ways in which the Nazis used propaganda to control the German people.",
    model: ["One way was through the radio. Goebbels' Ministry of Propaganda produced cheap People's Receivers and placed loudspeakers in streets and workplaces, so that by 1939 about 70% of households had a radio. As a result, Hitler's speeches and Nazi messages reached almost every German.", "Another way was through mass rallies and events. The annual Nuremberg Rallies, with huge parades, searchlights and speeches, and the 1936 Berlin Olympics showed Germany as strong and united. This led many Germans to feel part of a powerful nation and strengthened the cult of Hitler."] },
  review: { discuss: ["Is propaganda only something dictatorships use?", "Why might censorship and propaganda need each other?", "Essential question: can you control what people think by controlling what they see and hear?"] }
},
{
  id: "de-4-5", book: "germany", ch: 4, n: 5, pages: "75–79", mins: 55,
  title: "Young people, education and women",
  eq: "Who owns a child's future?",
  objectives: ["Describe Nazi policies towards young people and education", "Describe Nazi policies towards women", "Judge the impact of these policies"],
  terms: [["Hitler Youth", "Nazi organisation for boys; compulsory from 1939."], ["League of German Maidens (BDM)", "Nazi organisation for girls."], ["Kinder, Küche, Kirche", "'Children, kitchen, church': the Nazi view of women's role."], ["Mother's Cross", "Award for mothers with many children."]],
  hook: { title: "'Your child belongs to us already'", text: ["Hitler told opponents that it did not matter if they resisted him: their children already belonged to the new Germany. Winning the young was central to Nazi plans."],
    visual: { t: "bars", title: "Membership of Nazi youth organisations", data: [["1933", 2.3], ["1936", 5.4], ["1939", 8.7]], unit: "Millions of members (approximate)", ask: "Why did membership jump by 1939?" } },
  learn: [
    { h: "Youth organisations", p: ["- Boys: **German Young People** (10–14), then **Hitler Youth** (14–18): camping, sport, marching, shooting, military training and Nazi ideas.\n- Girls: **Young Girls** (10–14), then the **League of German Maidens** (14–18): fitness, domestic skills, preparation for motherhood.\n- Other youth groups were banned; the **Hitler Youth Law (1936)** made it the official youth organisation, and membership became **compulsory in 1939**."],
      v: { t: "compare", cols: [{ h: "Boys", items: ["German Young People (10–14)", "Hitler Youth (14–18)", "Sport, marching, military skills", "Preparing to be soldiers"] }, { h: "Girls", items: ["Young Girls (10–14)", "League of German Maidens (14–18)", "Fitness, cooking, housework", "Preparing to be wives and mothers"] }] } },
    { h: "Education", p: ["- **Teachers** had to join the Nazi Teachers' League and could be sacked for disloyalty.\n- **Curriculum**: history glorified Germany; **race studies** taught Nazi racial ideas; biology taught 'racial purity'; maths problems used military examples.\n- **PE** took up about one-sixth of the timetable.\n- Girls studied domestic science; boys prepared for the army.\n- Elite schools (Napolas, Adolf Hitler Schools) trained future leaders."],
      v: {"t": "photo", "src": "lp/scene-14.jpg", "title": "A Napola elite school", "sub": "Pupils of a National Political Institute of Education, a Nazi boarding school for future leaders", "credit": "Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
    { h: "Women", p: ["The Nazis believed women's role was **'Kinder, Küche, Kirche'**: children, kitchen, church.", "- From 1933 many married women were removed from jobs as doctors, teachers and civil servants.\n- **Law for the Encouragement of Marriage (1933)**: a loan of 1,000 marks to newly-weds; a quarter was cancelled for each child born.\n- **Mother's Cross**: bronze for 4–5 children, silver for 6–7, gold for 8 or more.\n- Women were discouraged from wearing make-up and trousers.\n- But from 1937, labour shortages meant more women were needed in work again."],
      v2: { t: "line", title: "Births in Germany, 1933–39", series: [{ name: "Births", data: [[1933, 0.97], [1934, 1.20], [1936, 1.28], [1939, 1.41]] }], unit: "Millions of births a year (approximate)", ask: "Do these figures prove that Nazi policies worked? What else might explain the rise?" } }
  ],
  do: [
    { t: "sort", title: "Boy, girl or both?", how: "Who did each policy apply to?", buckets: ["Boys", "Girls and women", "Both"],
      items: [["Military training", 0], ["Mother's Cross", 1], ["Race studies at school", 2], ["League of German Maidens", 1], ["Hitler Youth", 0], ["Compulsory youth membership from 1939", 2], ["Marriage loans", 1]] },
    { t: "table", title: "Did the policies work?", how: "Judge the impact.", cols: ["Evidence of success", "Evidence of limits"], rows: ["Young people", "Education", "Women"] }
  ],
  check: [
    { q: "What did 'Kinder, Küche, Kirche' mean?", o: ["Work, study, fight", "Children, kitchen, church", "Strength through joy", "One people, one leader"], a: 1, why: "The Nazi view of women's role." },
    { q: "When did Hitler Youth membership become compulsory?", o: ["1933", "1936", "1939", "1941"], a: 2, why: "The 1936 law made it official; 1939 made it compulsory." },
    { q: "What was a gold Mother's Cross awarded for?", o: ["4 children", "6 children", "8 or more children", "Joining the Nazi Party"], a: 2, why: "Bronze 4–5, silver 6–7, gold 8+." },
    { q: "Which subject was new in Nazi schools?", o: ["Latin", "Race studies", "Music", "Geography"], a: 1, why: "Teaching Nazi racial ideas." }
  ],
  exam: { type: "c", q: "'Nazi policies towards young people were successful.' How far do you agree? Explain your answer.", stimulus: ["The Hitler Youth", "Education"],
    model: ["I partly agree. Nazi policies reached almost all young people and won many over, but they did not create a completely loyal generation.", "The Hitler Youth was successful in many ways. Membership rose from about 2.3 million in 1933 to 8.7 million in 1939, when it became compulsory. Camping, sport and marching appealed to many, and boys were prepared for military service.", "Education also spread Nazi ideas. Teachers had to join the Nazi Teachers' League, and subjects like history and race studies taught Nazi beliefs, while PE took up a large part of the timetable.", "However, there were limits. Some young people found the Hitler Youth boring and militaristic, attendance fell as it became compulsory, and groups like the Edelweiss Pirates and Swing Youth rejected it. Academic standards also fell.", "Overall, the policies were largely successful in reaching young people and spreading Nazi ideas, but they did not win over every young German, as later youth opposition shows."] },
  review: { discuss: ["Why might the Hitler Youth have been exciting for some teenagers?", "Were Nazi policies towards women consistent? Why did they change after 1937?", "Essential question: who owns a child's future?"] }
},
{
  id: "de-4-6", book: "germany", ch: 4, n: 6, pages: "80–81", mins: 45,
  title: "The Nazis and the Churches",
  eq: "Can faith survive a dictatorship?",
  objectives: ["Explain why the Nazis saw the Churches as a threat", "Describe Nazi policies towards the Catholic and Protestant Churches", "Explain how some church members resisted"],
  terms: [["Concordat", "1933 agreement between Hitler and the Pope: the Catholic Church would stay out of politics if left alone."], ["Reich Church", "The Nazi-controlled Protestant Church."], ["Confessing Church", "Protestants who opposed Nazi control of the Church, led by Martin Niemöller."]],
  hook: { title: "Two-thirds and one-third", text: ["About two-thirds of Germans were Protestant and one-third Catholic. Churches had their own schools, youth groups and loyalty. The Nazis could not simply ban religion, but they wanted no rival to their own beliefs."],
    visual: { t: "donut", title: "Religion in Germany in the 1930s (approximate)", data: [["Protestant", 62], ["Catholic", 33], ["Other / none", 5]], center: "Faith", centerLabel: "Germany 1933", pct: true } },
  learn: [
    { h: "The Catholic Church", p: ["In **July 1933** Hitler signed a **Concordat** with Pope Pius XI: the Church would stay out of politics, and the Nazis would leave Catholic schools and worship alone. Hitler soon broke it: Catholic schools were closed, the Catholic Youth was banned (1936) and hundreds of priests were sent to camps.", "In **1937** the Pope issued a letter, **'With Burning Concern'**, read in Catholic churches, criticising the Nazis. The Nazis responded with more arrests."] },
    { h: "The Protestant Church", p: ["The Nazis set up a **Reich Church** led by **Reich Bishop Ludwig Müller**, and pro-Nazi 'German Christians' put swastikas in churches. Many Protestants refused. Pastor **Martin Niemöller** founded the **Confessing Church** (1934); he was arrested in 1937 and spent the rest of the Nazi period in camps. Pastor **Dietrich Bonhoeffer** was executed in 1945."],
      v: { t: "people", items: [{ name: "Martin Niemöller", dates: "1892–1984", role: "Founder of the Confessing Church", facts: ["Former U-boat commander", "Imprisoned 1937–45"] }, { name: "Dietrich Bonhoeffer", dates: "1906–1945", role: "Confessing Church pastor", facts: ["Linked to plots against Hitler", "Executed April 1945"] }] } },
    { h: "How successful were the Nazis?", p: ["The Nazis **controlled** the Churches' public activity and many clergy kept quiet. But they never destroyed Christianity: most Germans kept their faith, and the Churches remained the only organisations outside complete Nazi control."] }
  ],
  do: [
    { t: "sort", title: "Catholic or Protestant?", how: "Sort these.", buckets: ["Catholic Church", "Protestant Church"],
      items: [["The Concordat (1933)", 0], ["Reich Bishop Müller", 1], ["'With Burning Concern' (1937)", 0], ["Martin Niemöller", 1], ["Catholic Youth banned", 0], ["The Confessing Church", 1]] },
    { t: "write", title: "Why were Churches a threat?", how: "Explain.", prompt: "Why did the Nazis see the Christian Churches as a threat, even though most Nazis were not openly anti-Christian?", starters: ["The Churches had their own…", "Christian teaching about…", "Loyalty to God might…"] }
  ],
  check: [
    { q: "What was the Concordat (1933)?", o: ["A Protestant Church", "An agreement between Hitler and the Pope", "A Nazi youth group", "A ban on religion"], a: 1, why: "Hitler soon broke it." },
    { q: "Who founded the Confessing Church?", o: ["Ludwig Müller", "Martin Niemöller", "Pope Pius XI", "Goebbels"], a: 1, why: "He was imprisoned from 1937." },
    { q: "What did 'With Burning Concern' (1937) do?", o: ["Praised Hitler", "Criticised the Nazis, read in Catholic churches", "Created the Reich Church", "Banned the Hitler Youth"], a: 1, why: "The Pope's letter." },
    { q: "Who led the Nazi-controlled Reich Church?", o: ["Niemöller", "Bonhoeffer", "Ludwig Müller", "Himmler"], a: 2, why: "Reich Bishop Müller." }
  ],
  exam: { type: "b", q: "Explain two ways in which the Nazis tried to control the Churches.",
    model: ["One way was through agreement with the Catholic Church. In July 1933 Hitler signed the Concordat with the Pope, which kept the Church out of politics. When the Nazis broke it, they closed Catholic schools, banned the Catholic Youth in 1936 and sent priests to camps, reducing the Church's influence.", "Another way was by creating a Nazi-controlled Protestant Church. The Reich Church, led by Reich Bishop Müller, aimed to unite Protestants under Nazi control. Protestants who refused, like Martin Niemöller of the Confessing Church, were arrested, which led many other clergy to keep quiet."] },
  review: { discuss: ["Why could the Nazis not simply ban Christianity?", "Should more church leaders have spoken out?", "Essential question: can faith survive a dictatorship?"] }
},
{
  id: "de-4-7", book: "germany", ch: 4, n: 7, pages: "82–85", mins: 55,
  title: "Racial policy and the persecution of the Jews, 1933–39",
  eq: "How does persecution grow step by step?",
  objectives: ["Describe Nazi racial ideas", "Describe the increasing persecution of Jews in 1933–39", "Explain how persecution escalated"],
  terms: [["Antisemitism", "Hatred of, or prejudice against, Jewish people."], ["Nuremberg Laws", "1935 laws that took away Jews' citizenship and banned marriage between Jews and non-Jews."], ["Kristallnacht", "'Night of Broken Glass', 9–10 November 1938: violent attacks on Jews, synagogues and Jewish property."], ["Kindertransport", "Rescue scheme that brought about 10,000 mainly Jewish children to Britain, 1938–40."]],
  hook: { title: "Less than 1%", text: ["In 1933 about 500,000 Jews lived in Germany: less than 1% of the population. Many were proud Germans whose families had lived there for centuries; thousands had fought for Germany in the First World War. Step by step, the Nazis took away their rights, their livelihoods and their safety."],
    visual: { t: "timeline", title: "Step by step, 1933–39", items: [["April 1933", "Boycott of Jewish shops; Jews banned from the civil service"], ["1934–35", "Jews banned from the army, many professions, parks and swimming pools in many towns"], ["Sept 1935", "**Nuremberg Laws**: Jews lose citizenship; marriage between Jews and non-Jews banned"], ["1936", "Persecution eased briefly during the Berlin Olympics"], ["1938", "Jewish businesses taken over; Jewish passports stamped 'J'"], ["9–10 Nov 1938", "**Kristallnacht**"], ["1938–39", "Jewish children expelled from schools; Kindertransport begins"]] } },
  learn: [
    { h: "Nazi racial ideas", p: ["The Nazis claimed Germans were a superior **'Aryan' master race** and that other groups, above all **Jews**, were inferior and dangerous. These ideas were false and pseudo-scientific, but they were taught in schools and spread by propaganda. Roma and Sinti people, Black Germans and disabled people were also persecuted."] },
    { h: "Sterilisation and the 'Untermenschen'", p: ["The Nazis called groups they saw as racially 'inferior' **Untermenschen** ('subhumans'): Jews, Slavs, Roma and Sinti. Others were targeted to 'protect' the race: under the **Sterilisation Law (July 1933)** about 400,000 people with disabilities or illnesses thought to be hereditary were forcibly sterilised. From 1939 the secret **T4 'euthanasia' programme** murdered about 70,000 disabled people."] },
    { h: "Kristallnacht, 9–10 November 1938", p: ["After a young Jewish man shot a German diplomat in Paris, Goebbels organised attacks presented as 'spontaneous'. Across Germany, the SA and others smashed and looted Jewish shops, burned synagogues and attacked Jewish people. About **91 Jews were killed**, around 7,500 businesses wrecked, hundreds of synagogues destroyed, and about **30,000 Jewish men** sent to concentration camps. The Jewish community was then fined **1 billion marks** for the damage."],
      v: { t: "stats", title: "Kristallnacht in numbers", items: [["≈ 91", "Jews killed"], ["≈ 7,500", "Jewish businesses wrecked"], ["Hundreds", "of synagogues burned"], ["≈ 30,000", "Jewish men sent to camps"]] } },
    { h: "Responses", p: ["Many Jews **emigrated**: by 1939 more than half of Germany's Jews had left, though leaving was hard and other countries limited how many they accepted. The **Kindertransport** brought about **10,000** children to Britain, most of whom never saw their parents again. Few non-Jewish Germans protested openly; some helped secretly; many looked away."],
      box: { h: "Remember", p: "These events happened to real people. When you write about them, use accurate terms and treat the victims with respect.", tip: true } }
  ],
  do: [
    { t: "order", title: "How persecution escalated", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Boycott of Jewish shops", "Jews banned from the civil service", "Nuremberg Laws", "Jewish businesses taken over", "Kristallnacht", "Jewish children expelled from schools"] },
    { t: "write", title: "Step by step", how: "Explain the pattern.", prompt: "Why do you think the Nazis persecuted the Jews step by step, rather than all at once?", starters: ["Gradual steps meant that…", "Each step made the next one…", "Propaganda helped by…"] }
  ],
  check: [
    { q: "What did the Nuremberg Laws (1935) do?", o: ["Banned the Nazi Party", "Took away Jews' citizenship and banned mixed marriages", "Created the Hitler Youth", "Ended the boycott"], a: 1, why: "They made Jews second-class subjects." },
    { q: "When was Kristallnacht?", o: ["April 1933", "September 1935", "9–10 November 1938", "January 1942"], a: 2, why: "The 'Night of Broken Glass'." },
    { q: "About how many children did the Kindertransport save?", o: ["100", "1,000", "10,000", "100,000"], a: 2, why: "Mainly Jewish children brought to Britain." },
    { q: "What percentage of Germany's population was Jewish in 1933?", o: ["Less than 1%", "About 10%", "About 25%", "Half"], a: 0, why: "About 500,000 people." }
  ],
  exam: { type: "b", q: "Explain two ways in which the persecution of Jews in Germany increased in the years 1933–39.",
    model: ["One way was through laws taking away Jews' rights. In April 1933 Jews were banned from the civil service, and in 1935 the Nuremberg Laws took away their German citizenship and banned marriages between Jews and non-Jews. As a result, Jews became second-class subjects with no legal protection.", "Another way was through violence and the seizure of property. In 1938 Jewish businesses were taken over, and on Kristallnacht (9–10 November 1938) synagogues were burned, about 91 Jews were killed and around 30,000 Jewish men were sent to camps. This led to many Jews trying desperately to emigrate."] },
  review: { discuss: ["Why did so few Germans protest?", "What could other countries have done?", "Essential question: how does persecution grow step by step?"] },
  teacher: { think: "Sensitive lesson. Establish norms first; avoid role-play of perpetrators or victims. The Kindertransport box (book p.85) offers a human focus." }
},
{
  id: "de-4-8", book: "germany", ch: 4, n: 8, pages: "86–92", mins: 55,
  title: "Work and leisure: reducing unemployment, the Labour Front and Strength Through Joy",
  eq: "Is a job worth more than freedom?",
  objectives: ["Explain how the Nazis reduced unemployment", "Describe the Labour Service, the Labour Front and Strength Through Joy", "Judge how far workers benefited"],
  terms: [["RAD", "Reich Labour Service: compulsory for men aged 18–25 from 1935."], ["DAF", "German Labour Front, which replaced trade unions in 1933."], ["KdF", "Strength Through Joy: organised cheap leisure for workers."], ["Invisible unemployment", "People left out of the unemployment figures, such as women and Jews forced out of jobs."]],
  hook: { title: "From six million to half a million", text: ["When Hitler came to power about six million Germans were unemployed. By 1939, according to official figures, unemployment was under half a million. How did the Nazis do it, and what did workers give up in return?"],
    visual: { t: "line", title: "Official unemployment in Germany, 1933–39", series: [{ name: "Unemployed", data: [[1933, 4.8], [1934, 2.7], [1935, 2.2], [1936, 1.6], [1937, 0.9], [1938, 0.4], [1939, 0.1]] }], unit: "Millions (annual averages; January 1933 peak about 6 million)", ask: "Who might be missing from these official figures?" } },
  learn: [
    { h: "How unemployment was reduced", v: { t: "web", title: "Getting Germany to work", center: "Unemployment falls", nodes: [["Labour Service (RAD)", "6 months' compulsory work, 1935"], ["Public works", "autobahns, buildings"], ["Rearmament", "weapons factories"], ["Conscription (1935)", "army of over 1 million by 1939"], ["Invisible unemployment", "women, Jews removed from figures"]] },
      p: ["The autobahn programme employed tens of thousands; by 1938 about 3,000 km had been built. Rearmament and conscription absorbed huge numbers. But the figures were also massaged: women and Jews forced out of work were not counted."] },
    { h: "The German Labour Front (DAF)", p: ["Trade unions were abolished in May 1933. The **DAF**, led by **Robert Ley**, controlled workers: it set wages and hours, and **strikes were banned**. Working hours rose from about 43 to 49 hours a week by 1939, while real wages barely grew."] },
    { h: "Strength Through Joy and Beauty of Labour", p: ["- **Strength Through Joy (KdF)** offered cheap holidays, cruises, concerts, theatre trips and sports, rewarding loyal workers and keeping them under watch.\n- **Beauty of Labour** improved workplaces: canteens, washrooms, sports facilities.\n- The **Volkswagen** ('people's car') scheme: workers paid instalments for a car; none was delivered before the war, as factories switched to military vehicles."],
      v: {"t": "photo", "src": "lp/scene-15.jpg", "title": "On board the KdF ship Wilhelm Gustloff, 1938", "sub": "Strength Through Joy offered cheap cruises to loyal workers", "credit": "Unknown photographer", "lic": "Public domain"} },
    { h: "Did workers benefit?", v: { t: "compare", cols: [{ h: "Gains", items: ["Jobs and security", "Cheap leisure and holidays", "Better workplaces", "Pride in national recovery"] }, { h: "Losses", items: ["No trade unions, no strikes", "Longer hours", "Wages barely rose", "Volkswagen money never repaid", "Constant supervision"] }] } },
    { h: "Schacht, autarky and the Four Year Plan", p: ["**Hjalmar Schacht**, President of the **Reichsbank** and Economics Minister (1934–37), managed the recovery. His **New Plan** (1934) limited imports and made trade deals with countries in south-east Europe, paid for in German goods. He funded rearmament secretly with **'Mefo bills'** (government IOUs).", "Hitler wanted **autarky**: self-sufficiency, so Germany could fight a war without relying on imports. In **1936** **Goering** was put in charge of a **Four Year Plan** to prepare the economy for war: more synthetic rubber and oil, more steel, and control of prices and wages. Schacht, who warned that rearmament was going too fast, resigned in 1937.", "By 1939 Germany still imported about a third of its raw materials: autarky was **not** achieved, and ordinary Germans faced shortages of fats and meat ('guns or butter')."] }
  ],
  do: [
    { t: "match", title: "Organisations", how: "Match each to its role.", pairs: [["RAD", "Compulsory work for men aged 18–25"], ["DAF", "Replaced trade unions; set wages and hours"], ["KdF", "Cheap holidays and leisure"], ["Beauty of Labour", "Improved workplaces"], ["Volkswagen scheme", "Savings for a car never delivered"]] },
    { t: "rank", title: "What reduced unemployment most?", how: "Rank the causes.", items: ["Rearmament", "Conscription", "Public works like autobahns", "The Labour Service", "Invisible unemployment"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "What replaced trade unions in 1933?", o: ["The SA", "The German Labour Front (DAF)", "The RAD", "The Gestapo"], a: 1, why: "Led by Robert Ley." },
    { q: "What was 'invisible unemployment'?", o: ["Unemployed people hiding", "People like women and Jews left out of the figures", "Unemployed soldiers", "Workers on holiday"], a: 1, why: "It made the figures look better." },
    { q: "What did Strength Through Joy offer?", o: ["Higher wages", "Cheap leisure: holidays, cruises, concerts", "The right to strike", "Free cars"], a: 1, why: "Leisure under Nazi control." },
    { q: "What happened to working hours by 1939?", o: ["Fell to 35", "Rose to about 49 a week", "Stayed the same", "Were halved"], a: 1, why: "From about 43 hours." }
  ],
  exam: { type: "c", q: "'German workers benefited from Nazi rule in the years 1933–39.' How far do you agree? Explain your answer.", stimulus: ["The fall in unemployment", "The German Labour Front"],
    model: ["I partly agree. Workers gained jobs and leisure opportunities, but they lost their rights, their unions and much of their freedom.", "Unemployment fell dramatically, from about 6 million in 1933 to under half a million by 1939, through the Labour Service, public works such as autobahns, rearmament and conscription. For millions of families, a steady job was a real benefit after the misery of the Depression.", "However, the German Labour Front replaced trade unions in 1933 and banned strikes. Workers could no longer bargain for better pay, working hours rose to about 49 a week, and real wages barely increased.", "Strength Through Joy and Beauty of Labour gave some benefits, such as cheap holidays and better workplaces, but they were also ways of controlling workers. The Volkswagen scheme took workers' savings without delivering cars.", "Overall, workers benefited in terms of security, but at a heavy cost: they gave up freedom and rights for jobs, and many of the figures hid people forced out of work."] },
  review: { discuss: ["Would you swap freedom for a secure job? Would someone in 1933 have answered differently?", "Why might the Nazis want to control workers' leisure time?", "Essential question: is a job worth more than freedom?"], task: "Book exam guidance Part (c) (pp. 90–92): plan the essay in pairs using the 'for / against / judgement' structure." }
}
]);
