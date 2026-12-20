/* USSR · Chapter 3 · Purges, show trials, the cult of Stalin and the revision of history (book pp. 43–67) */
addLessons([
{
  id: "ussr-3-1", book: "ussr", ch: 3, n: 1, pages: "44–47", mins: 50,
  title: "Why did the purges happen? The murder of Kirov",
  eq: "Why would a leader who had already won turn on his own side?",
  objectives: ["Explain how Kirov's murder helped lead to the purges", "Explain how Stalin's desire for total control was a key reason", "Understand how economic failures, Stalin's personality and Lenin's legacy contributed"],
  terms: [["Purge", "Removing people seen as enemies or disloyal from the Party, government or society: by expulsion, imprisonment or execution."], ["NKVD", "The Soviet secret police from 1934 (earlier the Cheka and OGPU)."], ["Paranoia", "Extreme, unreasonable suspicion that others are plotting against you."], ["Congress of Victors", "The 17th Party Congress (1934), celebrating the success of the Five Year Plan and collectivisation."]],
  hook: { title: "A murder in Leningrad", text: ["On 1 December 1934, Sergei Kirov, the popular Party boss of Leningrad, was shot dead in the corridor outside his office by a young Party member, Leonid Nikolaev. Kirov's bodyguard was mysteriously absent. Within hours Stalin had arrived in Leningrad to take charge of the investigation."],
    visual: { t: "wiki", page: "Sergei_Kirov", title: "Sergei Kirov (1886–1934)", caption: "Kirov was popular and seen by some as a possible rival to Stalin.", ask: "Who gained most from Kirov's death? Does that prove who was behind it?" } },
  learn: [
    { h: "The Congress of Victors, 1934", p: ["At the 17th Party Congress in early 1934, many delegates were privately worried about the brutality of collectivisation. In the secret vote for the Central Committee, **Kirov reportedly received fewer votes against him than Stalin**, and there were rumours that some delegates wanted Kirov to replace Stalin as General Secretary."] },
    { h: "Kirov's murder: an excuse for terror", p: ["Stalin claimed Kirov had been killed by a conspiracy of Trotsky's and Zinoviev's supporters. On the day of the murder a new law allowed **rapid trials and immediate execution** of 'terrorists' with no appeal. Zinoviev and Kamenev were arrested and imprisoned. Thousands in Leningrad were arrested.", "Many historians suspect Stalin arranged the murder himself to remove a rival and create an excuse to destroy his enemies. It has never been proved, but Kirov's death was certainly **used** to launch the purges."] },
    { h: "Other reasons for the purges", v: { t: "compare", cols: [
      { h: "Desire for total control", items: ["Removing anyone who might challenge him, including old Bolsheviks who remembered Lenin's Testament", "Making everyone too afraid to oppose him"] },
      { h: "Removing political opposition", items: ["Old rivals (Zinoviev, Kamenev, Bukharin) and their supporters were still alive", "Fear of a 'fifth column' working for foreign enemies if war came"] },
      { h: "Economic scapegoats", items: ["Failures of the Five Year Plans and the famine could be blamed on 'wreckers' and 'saboteurs'"] },
      { h: "Stalin's personality", items: ["Suspicious, ruthless, possibly paranoid", "Never forgot an insult or a rival"] },
      { h: "Lenin's legacy", items: ["Lenin had already used the secret police, terror and the ban on factions", "The one-party state gave Stalin the tools"] }] } },
    { h: "Linking the reasons", p: ["The best explanations show how reasons **connect**. For example: Stalin's suspicious personality made him want total control; Lenin's legacy gave him the tools (secret police, ban on factions); Kirov's murder gave him the **excuse**; and economic failures gave him the **scapegoats**."],
      box: { h: "Cause types", p: "Kirov's murder was a **trigger** (short-term). Stalin's desire for control and Lenin's legacy were **long-term** causes.", tip: true } }
  ],
  do: [
    { t: "sort", title: "Long-term or trigger?", how: "Sort these causes of the purges.", buckets: ["Long-term cause", "Short-term trigger"],
      items: [["Lenin's use of terror and the secret police", 0], ["Kirov's murder, December 1934", 1], ["Stalin's suspicious personality", 0], ["The vote at the Congress of Victors", 1], ["The ban on factions (1921)", 0], ["Old rivals still alive from the 1920s", 0]] },
    { t: "rank", title: "What mattered most?", how: "Rank the reasons for the purges.", items: ["Stalin's desire for total control", "Kirov's murder", "Removing old political opponents", "Finding scapegoats for economic failures", "Stalin's personality", "Lenin's legacy of terror"], justify: "Explain how your top reason links to at least one other." }
  ],
  check: [
    { q: "When was Kirov murdered?", o: ["January 1924", "December 1934", "August 1936", "June 1941"], a: 1, why: "He was shot in Leningrad on 1 December 1934." },
    { q: "How did Stalin use Kirov's murder?", o: ["He ignored it", "He blamed a conspiracy and used it as an excuse for arrests and terror", "He resigned", "He blamed Germany"], a: 1, why: "A new law allowed rapid trials and executions of 'terrorists'." },
    { q: "Why might Stalin have seen Kirov as a threat?", o: ["Kirov supported Trotsky", "Kirov was popular and some delegates wanted him to lead", "Kirov controlled the army", "Kirov wrote Lenin's Testament"], a: 1, why: "At the 1934 Congress Kirov appeared more popular than Stalin." },
    { q: "Which is an economic reason for the purges?", o: ["Kirov's murder", "Blaming 'wreckers' for the failures of the Plans", "Lenin's Testament", "The ban on factions"], a: 1, why: "Scapegoats could be blamed for shortages and failures." }
  ],
  exam: { type: "b", q: "Explain two reasons why Stalin carried out the purges in the 1930s.",
    model: ["One reason was Kirov's murder in December 1934. Kirov had appeared more popular than Stalin at the 1934 Party Congress. Stalin blamed his murder on a conspiracy of Trotsky's and Zinoviev's supporters and introduced a law allowing rapid trials and executions. This gave him an excuse to arrest thousands of people and begin the purges.", "Another reason was Stalin's desire for total control. Old Bolsheviks such as Zinoviev, Kamenev and Bukharin were still alive and remembered Lenin's criticism of Stalin. Stalin feared they could become a focus for opposition, especially if war came. By removing them, and making everyone too afraid to criticise, he made his power unchallengeable."] },
  review: { discuss: ["Did Stalin order Kirov's murder? What evidence would you need to be sure?", "Which is more convincing: purges as a rational plan, or purges as paranoia?", "Essential question: why would a leader who had already won turn on his own side?"] }
},
{
  id: "ussr-3-2", book: "ussr", ch: 3, n: 2, pages: "47–48", mins: 50,
  title: "Yezhov, the NKVD and the Gulag",
  eq: "How does terror become part of everyday life?",
  objectives: ["Explain the roles of Yagoda, Yezhov and Beria and the NKVD", "Describe the Great Terror of 1937–38", "Describe conditions in the Gulag"],
  terms: [["Gulag", "The system of forced-labour camps across the USSR."], ["Yezhovshchina", "'The time of Yezhov': the height of the Great Terror, 1937–38."], ["Denunciation", "Secretly reporting someone to the authorities as an enemy."], ["Quota", "In the Terror, the number of arrests and executions each region was ordered to carry out."]],
  hook: { title: "The knock at the door", text: ["During the Great Terror, the NKVD usually came at night. Many people kept a small suitcase packed by the door, just in case. Arrests often seemed random: a careless joke, a foreign stamp collection, or a jealous neighbour's denunciation could be enough."],
    visual: { t: "wiki", page: "Nikolai_Yezhov", title: "Nikolai Yezhov (1895–1940)", caption: "Head of the NKVD, 1936–38. He was later arrested and shot himself.", ask: "Why might Stalin have wanted the man in charge of the Terror to be removed afterwards?" } },
  learn: [
    { h: "The heads of the NKVD", v: { t: "timeline", items: [["1934–36 · Genrikh Yagoda", "Organised the first show trial. Replaced for being 'too slow'; tried and shot in 1938."], ["1936–38 · Nikolai Yezhov", "Led the worst of the Terror (the **Yezhovshchina**). Removed in 1938, shot in 1940."], ["1938 onwards · Lavrentiy Beria", "Ended the mass terror but kept the system of fear; ran the Gulag and wartime security, and stayed in charge of security until 1953."]] },
      p: ["Notice the pattern: each head of the secret police could himself be purged. **Nobody was safe**, not even the people running the Terror."] },
    { h: "The Great Terror, 1937–38", p: ["In 1937 the NKVD was given **quotas**: each region had to arrest and shoot a set number of 'enemies'. Local officials often asked to exceed them. People were arrested on the flimsiest evidence, tortured into confessing and naming others, then shot or sent to the camps.", "Historians estimate that in 1937–38 about **1.5 million people were arrested** and around **700,000 were executed**. Victims included Party members, army officers, engineers, scientists, writers, priests, ethnic minorities and ordinary workers and peasants."] },
    { h: "The Gulag", p: ["Millions passed through the **Gulag** camps, many in the freezing north and Siberia. Prisoners cut timber, mined gold and coal, and built canals and railways. Food depended on meeting work quotas, so the weakest got less and grew weaker still. Disease, exhaustion and cold killed huge numbers.", "The Gulag was also an **economic tool**: prisoner labour supplied a significant part of the Soviet economy in remote regions."],
      v: { t: "wiki", page: "Gulag", title: "The Gulag", caption: "A network of hundreds of camps stretched across the Soviet Union." } },
    { h: "A society of fear", p: ["People stopped trusting each other. Families of 'enemies' lost jobs and homes; wives could be arrested too and children were sent to orphanages. Some people **denounced** others to settle scores, win a flat or a job, or protect themselves."] }
  ],
  do: [
    { t: "match", title: "Key people and terms", how: "Match each to its description.", pairs: [["Yagoda", "NKVD head 1934–36, shot in 1938"], ["Yezhov", "NKVD head during the worst of the Terror, 1936–38"], ["Beria", "NKVD head from 1938 who ended the mass terror"], ["Gulag", "System of forced-labour camps"], ["Denunciation", "Secretly reporting someone as an enemy"]] },
    { t: "write", title: "Why did ordinary people denounce each other?", how: "Think about the pressures people faced.", prompt: "Give three reasons why ordinary people might denounce friends, colleagues or neighbours during the Terror.", starters: ["Some people denounced others to…", "Others were afraid that…", "A third reason was…"] }
  ],
  check: [
    { q: "Who led the NKVD during the worst of the Terror (1937–38)?", o: ["Yagoda", "Yezhov", "Beria", "Kirov"], a: 1, why: "The period is called the Yezhovshchina after him." },
    { q: "What happened to Yezhov?", o: ["He became Stalin's deputy", "He was removed in 1938 and shot in 1940", "He fled abroad", "He died in the war"], a: 1, why: "Even the head of the Terror was not safe." },
    { q: "Roughly how many people were executed in 1937–38?", o: ["About 7,000", "About 70,000", "About 700,000", "About 7 million"], a: 2, why: "Historians estimate around 700,000 executions, with about 1.5 million arrests." },
    { q: "Why was the Gulag important to the economy?", o: ["It produced consumer goods", "Prisoner labour built canals, railways and mines in remote areas", "It trained Stakhanovites", "It exported grain"], a: 1, why: "Forced labour supplied work in the harshest regions." }
  ],
  exam: { type: "a", q: "What impression does the author give about the Great Terror? You must use Extract A to explain your answer.",
    extract: { origin: "Extract written for this course in the style of a modern history of the USSR", text: "By 1937 the machinery of terror had a life of its own. Regional chiefs competed to exceed their quotas of 'enemies', and interrogators beat confessions out of men who could not imagine what crime they had committed. Neighbours watched neighbours. A whispered joke, a letter from abroad, a grudge over a shared kitchen: any of these could end in a bullet in a cellar." },
    model: ["The author gives the impression that the Great Terror was out of control and could strike anyone. The phrase 'had a life of its own' suggests it was no longer about real enemies, and officials who 'competed to exceed their quotas' implies arrests were driven by numbers, not guilt.", "The author also stresses how random and frightening it was. The list 'a whispered joke, a letter from abroad, a grudge over a shared kitchen' shows how trivial the causes could be, and ending with the blunt image of 'a bullet in a cellar' creates a dark, shocking tone."] },
  review: { discuss: ["How did the Terror change the way people behaved in everyday life?", "Why did Stalin remove the heads of the NKVD one after another?", "Essential question: how does terror become part of everyday life?"] },
  teacher: { think: "Sensitive content: arrests, executions, family separation. Some students may have family histories of political persecution in the region; keep the focus on historical evidence and allow opt-out of role-play." }
},
{
  id: "ussr-3-3", book: "ussr", ch: 3, n: 3, pages: "48–49", mins: 50,
  title: "The Moscow Show Trials, 1936–38",
  eq: "Why would innocent people confess to crimes they did not commit?",
  objectives: ["Explain why Stalin staged the Moscow Show Trials", "Describe the key features of the three main trials", "Explain why the accused confessed"],
  terms: [["Show trial", "A public trial where the verdict is decided in advance and the aim is propaganda, not justice."], ["Old Bolsheviks", "Party members who had joined before 1917 and worked with Lenin."], ["Vyshinsky", "Andrei Vyshinsky, chief prosecutor at the Moscow Show Trials."]],
  hook: { title: "Lenin's comrades in the dock", text: ["In August 1936 Zinoviev and Kamenev, two of Lenin's closest comrades and former leaders of the Party, stood in a Moscow courtroom and confessed to plotting with Trotsky to murder Stalin. Foreign journalists and diplomats watched. Within 24 hours of the verdict they were shot."],
    visual: { t: "wiki", page: "Moscow_trials", title: "The Moscow Trials", caption: "The trials were held in public, in front of foreign journalists and diplomats.", ask: "Why hold these trials in public rather than simply shooting the accused in secret?" } },
  learn: [
    { h: "Why stage show trials?", p: ["- To **destroy the reputations** of the Old Bolsheviks who could rival Stalin, not just kill them.\n- To 'prove' that a vast **conspiracy** led by Trotsky and foreign powers existed, which justified the Terror.\n- To provide **scapegoats** for economic problems ('wrecking').\n- To **frighten** everyone else into obedience."] },
    { h: "The three great trials", v: { t: "compare", cols: [
      { h: "Trial of the Sixteen · Aug 1936", items: ["Zinoviev, Kamenev and 14 others", "Accused of Kirov's murder and plotting to kill Stalin with Trotsky", "All found guilty and shot"] },
      { h: "Trial of the Seventeen · Jan 1937", items: ["Pyatakov, Radek and others", "Accused of sabotage ('wrecking') in industry and spying for Germany and Japan", "Most shot"] },
      { h: "Trial of the Twenty-One · Mar 1938", items: ["Bukharin, Rykov and even former NKVD chief Yagoda", "Accused of treason, spying and plotting against Lenin and Stalin", "Most shot, including Bukharin"] }] } },
    { h: "Why did they confess?", p: ["The confessions were extraordinary: the accused admitted to absurd crimes. Reasons included: **torture**, sleep deprivation and endless interrogation; **threats to their families**; promises (never kept) that they would be spared; and for some, a twisted sense of loyalty, a belief that confessing would serve the Party. Bukharin, in his final speech, cleverly admitted general guilt while denying specific charges."],
      src: { label: "Source A", origin: "Andrei Vyshinsky, chief prosecutor, closing speech at the trial of Zinoviev and Kamenev, August 1936 (commonly quoted translation)", text: "I demand that these dogs gone mad should be shot, every one of them!", q: "What does the prosecutor's language tell you about the purpose of the trial?" } },
    { h: "Reactions", p: ["Some Western observers were convinced by the confessions. Others saw them as obviously staged: for example, one defendant confessed to meeting Trotsky's son in a Copenhagen hotel that had been demolished years before. Inside the USSR, the trials sent a clear message: **if Lenin's comrades could be destroyed, anyone could**."] }
  ],
  do: [
    { t: "order", title: "Order the trials", how: "Put the events in chronological order.", items: ["Kirov is murdered", "Trial of the Sixteen: Zinoviev and Kamenev", "Trial of the Seventeen: Pyatakov and Radek", "Trial of the Twenty-One: Bukharin and Yagoda", "Yezhov is removed as head of the NKVD"] },
    { t: "rank", title: "Why confess?", how: "Rank the reasons the accused confessed, from most to least convincing.", items: ["Torture and sleep deprivation", "Threats to their families", "False promises that their lives would be spared", "Loyalty to the Party", "Hopelessness: they knew they would die anyway"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "Who were the main defendants in the first show trial (1936)?", o: ["Bukharin and Rykov", "Zinoviev and Kamenev", "Pyatakov and Radek", "Tukhachevsky and Yakir"], a: 1, why: "The Trial of the Sixteen, August 1936." },
    { q: "Which former NKVD chief was tried in 1938?", o: ["Yezhov", "Beria", "Yagoda", "Vyshinsky"], a: 2, why: "Yagoda stood trial alongside Bukharin in the Trial of the Twenty-One." },
    { q: "What was the main purpose of a show trial?", o: ["To find out the truth", "Propaganda: to discredit the accused and justify the Terror", "To give the accused a fair hearing", "To impress the army"], a: 1, why: "Verdicts were decided in advance." },
    { q: "Who was the chief prosecutor?", o: ["Yezhov", "Vyshinsky", "Kirov", "Zhdanov"], a: 1, why: "Andrei Vyshinsky led the prosecutions." }
  ],
  exam: { type: "b", q: "Explain two effects of the Moscow Show Trials.",
    model: ["One effect was the destruction of Stalin's old rivals. Leading Old Bolsheviks such as Zinoviev, Kamenev and Bukharin were forced to confess to treason and were shot. As a result, nobody remained who had worked closely with Lenin and might challenge Stalin's claim to be his true successor.", "Another effect was to spread fear and justify the wider Terror. The trials 'proved' that a huge conspiracy of spies and wreckers existed. This led to ordinary people believing, or pretending to believe, that enemies were everywhere, and made them too frightened to criticise the government."] },
  review: { discuss: ["Why do you think some foreign observers believed the confessions?", "How would the trials have affected ordinary Party members?", "Essential question: why would innocent people confess to crimes they did not commit?"], task: "Courtroom analysis: in groups, read the charges against Bukharin and list what evidence a fair court would need. Compare with what the show trial used." }
},
{
  id: "ussr-3-4", book: "ussr", ch: 3, n: 4, pages: "50–55", mins: 55,
  title: "Purging the Party and the army: the impact of the purges",
  eq: "Does fear make a country stronger or weaker?",
  objectives: ["Describe the purge of the wider Communist Party", "Explain the purge of the armed forces and its consequences", "Judge the overall impact of the purges on the Soviet Union"],
  terms: [["Tukhachevsky", "Marshal Mikhail Tukhachevsky, the Red Army's most talented commander, shot in 1937."], ["Central Committee", "The senior governing body of the Communist Party, which elected the Politburo."], ["Rehabilitated", "Officially declared innocent, often after the person had died."]],
  hook: { title: "The Congress of Victors, four years later", text: ["Of the 1,966 delegates at the 1934 'Congress of Victors', 1,108 were arrested during the purges. Of the 139 members of the Central Committee elected there, 98 were arrested and shot."],
    visual: { t: "bars", title: "What happened to the Central Committee elected in 1934?", series: ["Members"], unit: "Number of Central Committee members", data: [["Elected 1934", 139], ["Arrested & shot by 1939", 98]] } },
  learn: [
    { h: "The purge of the wider Party", p: ["The purges began with the Party itself. Members were expelled for 'Trotskyism', for knowing the wrong people or for failing to show enough enthusiasm. Regional Party leaders across the country were arrested and replaced by younger, more obedient officials, people who owed everything to Stalin."] },
    { h: "The purge of the armed forces, 1937–38", p: ["In June 1937 **Marshal Tukhachevsky** and seven other top commanders were accused of plotting with Germany, tried in secret and shot. The purge spread quickly: **3 of the 5 marshals**, 13 of the 15 army commanders and most senior admirals were killed, and tens of thousands of officers were dismissed, imprisoned or shot.", "The consequences were serious. Experienced commanders were replaced by inexperienced ones. In the **Winter War against Finland (1939–40)** the Red Army performed badly, and Hitler concluded it was weak. When Germany invaded in 1941, the army was still recovering."],
      v: { t: "wiki", page: "Mikhail_Tukhachevsky", title: "Marshal Mikhail Tukhachevsky (1893–1937)", caption: "A modernising commander who championed tanks and aircraft. Shot in June 1937; rehabilitated in 1957." } },
    { h: "The impact of the purges", v: { t: "compare", cols: [
      { h: "Political impact", items: ["Stalin's power became **total**: every rival destroyed", "A new generation of loyal officials", "Nobody dared to criticise"] },
      { h: "Economic impact", items: ["Loss of skilled managers, engineers and scientists", "Fear made managers avoid risks and lie about figures", "Gulag labour used in remote industries"] },
      { h: "Military impact", items: ["Loss of experienced officers", "Poor performance against Finland, 1939–40", "Weakness when Germany invaded in 1941"] },
      { h: "Social impact", items: ["Millions of victims and their families", "Fear, mistrust and denunciations", "Population of the Gulag soared"] }] },
      p: ["By 1938 Stalin realised the Terror was damaging the country. Yezhov was removed, mass arrests slowed and some prisoners were released. But the system of fear remained until Stalin's death."] }
  ],
  do: [
    { t: "sort", title: "Strength or weakness?", how: "Did each result of the purges make the USSR (or Stalin) stronger, or weaker?", buckets: ["Made Stalin/the USSR stronger", "Made the USSR weaker"],
      items: [["No rivals left to challenge Stalin", 0], ["Loss of experienced army officers", 1], ["Loyal new officials owed their jobs to Stalin", 0], ["Engineers and scientists arrested", 1], ["Poor performance in the Winter War", 1], ["Nobody dared criticise government policy", 0], ["Managers too afraid to take risks", 1]], explain: "Notice the paradox: the purges made Stalin stronger but the Soviet Union weaker." },
    { t: "write", title: "Explain the paradox", how: "Use your sort.", prompt: "How could the purges make Stalin more powerful but the Soviet Union weaker?", starters: ["The purges strengthened Stalin because…", "However, they weakened the USSR because…", "This was especially dangerous because…"] }
  ],
  check: [
    { q: "Who was Tukhachevsky?", o: ["Head of the NKVD", "The Red Army's leading marshal, shot in 1937", "A show-trial prosecutor", "A Stakhanovite"], a: 1, why: "He was accused of plotting with Germany and shot in June 1937." },
    { q: "How many of the 5 marshals of the Soviet Union were killed?", o: ["1", "2", "3", "5"], a: 2, why: "Three of the five marshals were killed." },
    { q: "What did the Winter War (1939–40) reveal?", o: ["The Red Army was the strongest in the world", "The Red Army had been badly weakened", "Finland was communist", "The purges had ended"], a: 1, why: "Poor performance against Finland convinced Hitler the Red Army was weak." },
    { q: "Of 139 Central Committee members elected in 1934, how many were shot?", o: ["9", "39", "98", "139"], a: 2, why: "98 of 139 were arrested and shot." }
  ],
  exam: { type: "c", q: "'The main effect of the purges was to strengthen Stalin's control over the Soviet Union.' How far do you agree? Explain your answer.", stimulus: ["The removal of Stalin's rivals", "The purge of the armed forces"],
    plan: ["Agree: rivals destroyed (show trials), loyal new officials, fear stops criticism", "Disagree: armed forces purge weakened the USSR (Tukhachevsky, Finland, 1941)", "Own factor: economic impact (loss of experts) or social impact (fear, Gulag)", "Judgement: strengthen Stalin v weaken the USSR"],
    model: ["I agree that strengthening Stalin's control was the main effect, but this came at the cost of weakening the Soviet Union, especially its army.", "The purges removed all of Stalin's possible rivals. In the show trials Zinoviev, Kamenev and Bukharin were forced to confess and shot, and 98 of the 139 Central Committee members elected in 1934 were killed. They were replaced by younger officials who owed their careers to Stalin, so his control became total.", "However, the purge of the armed forces weakened the USSR. Marshal Tukhachevsky and three of the five marshals were killed, along with thousands of officers. As a result the Red Army performed badly in the Winter War against Finland in 1939–40 and was unprepared when Germany invaded in 1941.", "The economy was also damaged. Skilled engineers, managers and scientists were arrested as 'wreckers', and fear made managers avoid risks and falsify figures, slowing progress.", "Overall, the purges did mainly strengthen Stalin's personal control, which was their purpose. But they weakened the Soviet Union itself, so while Stalin gained, the country lost."] },
  review: { discuss: ["Was the army purge Stalin's biggest mistake?", "Why did Stalin end the mass terror in 1938?", "Essential question: does fear make a country stronger or weaker?"] }
},
{
  id: "ussr-3-5", book: "ussr", ch: 3, n: 5, pages: "56–59", mins: 50,
  title: "The cult of personality",
  eq: "Why would people worship a leader who frightened them?",
  objectives: ["Explain the meaning of propaganda and censorship", "Describe the methods of Stalin's cult of personality", "Explain the reasons for the cult"],
  terms: [["Cult of personality", "Using propaganda to present a leader as a hero or almost god-like figure who deserves worship."], ["Censorship", "Controlling what people can read, see or hear by banning or changing information."], ["Propaganda", "Spreading information or images to make people think or behave in a certain way."]],
  hook: { title: "Thank you, Comrade Stalin", text: ["In the 1930s, Soviet children sang songs thanking Stalin for their happy childhood. His portrait hung in schools, offices and homes. Cities, factories and mountains were named after him. Yet these were the years of famine and terror."],
    visual: { t: "wiki", page: "Stalin's_cult_of_personality", title: "Stalin's cult of personality", caption: "Posters, statues and portraits of Stalin appeared everywhere in the Soviet Union.", ask: "How is Stalin usually shown in these images? What qualities do they try to suggest?" } },
  learn: [
    { h: "Propaganda and censorship", p: ["**Propaganda** told people what to think; **censorship** stopped them hearing anything else. The state controlled newspapers (*Pravda* means 'truth'), radio, film, books and art. Criticism of Stalin was impossible to publish, and dangerous even to say in private."] },
    { h: "The methods of the cult", v: { t: "compare", cols: [
      { h: "Stalin as political genius", items: ["Lenin's closest comrade and true heir", "Wise teacher and leader of the world's workers", "Photos and paintings placed him beside Lenin"] },
      { h: "Stalin as great economic planner", items: ["Credited with every success of the Five Year Plans", "Failures blamed on 'wreckers'"] },
      { h: "Stalin as man of the people", items: ["Shown with children, workers and peasants", "'Father of the peoples', kind and caring"] },
      { h: "Stalin as Generalissimo (later)", items: ["During and after the war: the military genius who saved the nation"] }] },
      p: ["Places were renamed: **Stalingrad**, Stalino, Stalinabad, even Mount Stalin. Speeches ended with long ovations; nobody wanted to be the first to stop clapping. Poems, songs and paintings praised him. His birthday became a national celebration."] },
    { h: "Reasons for the cult", p: ["- To **strengthen Stalin's power** and make opposition unthinkable.\n- To give a vast, multinational country a single **focus of loyalty**.\n- To fill the place once held by the Tsar and the Church in people's lives.\n- To **take credit for successes** while blaming others for failures.\n- To prepare the people to accept sacrifice and hardship."],
      box: { h: "Did people believe it?", p: "Many did, especially young people raised under Stalin. Others only pretended, out of fear. Historians stress that both belief and fear kept the cult going.", tip: true } }
  ],
  do: [
    { t: "sort", title: "Image of Stalin", how: "Which image of Stalin does each piece of propaganda create?", buckets: ["Political genius / Lenin's heir", "Great planner", "Man of the people"],
      items: [["A painting of Stalin at Lenin's side in 1917", 0], ["A poster crediting Stalin with Magnitogorsk", 1], ["A photo of Stalin holding a smiling girl", 2], ["A book calling Stalin 'the Lenin of today'", 0], ["A song thanking Stalin for the factories", 1], ["Peasants presenting Stalin with flowers", 2]] },
    { t: "write", title: "Design a poster (and then decode it)", how: "Think like a Soviet propagandist, then like a historian.", prompt: "Describe a propaganda poster for 1936 celebrating Stalin. What would it show, and what message would it give? Then explain what it would leave out.", starters: ["The poster would show…", "Its message is…", "It hides the fact that…"] }
  ],
  check: [
    { q: "What is a cult of personality?", o: ["A religious group", "Propaganda presenting a leader as a hero to be worshipped", "A secret society", "A type of censorship law"], a: 1, why: "Stalin was presented as wise, kind and all-knowing." },
    { q: "Which city was named after Stalin?", o: ["Leningrad", "Stalingrad", "Magnitogorsk", "Kiev"], a: 1, why: "Tsaritsyn was renamed Stalingrad in 1925." },
    { q: "How did the cult deal with economic failures?", o: ["Stalin admitted them", "They were blamed on 'wreckers' and saboteurs", "They were ignored completely", "Lenin was blamed"], a: 1, why: "Stalin took credit for successes; failures were blamed on others." },
    { q: "Why did audiences applaud for so long after Stalin's speeches?", o: ["They loved long speeches", "Nobody dared to be the first to stop clapping", "It was a tradition from Tsarist times", "They were paid to"], a: 1, why: "Fear shaped even applause." }
  ],
  exam: { type: "a", q: "What impression does the author give about Stalin's cult of personality? You must use Extract A to explain your answer.",
    extract: { origin: "Extract written for this course in the style of a modern history of the USSR", text: "Stalin's face was inescapable. It gazed down from classroom walls and factory gates, smiled from the front page of every newspaper and towered over parades in Red Square. Poets compared him to the sun. Children thanked him for their happiness. The more terrible the reality of famine and terror became, the brighter and more loving the official image of the leader grew." },
    model: ["The author gives the impression that the cult of personality was everywhere and deeply dishonest. Words such as 'inescapable' and the list of places where his face appeared ('classroom walls and factory gates… every newspaper') suggest people could not get away from it.", "The author also suggests the cult hid the truth. The final sentence contrasts the 'terrible reality of famine and terror' with an image that grew 'brighter and more loving', creating an ironic tone that implies the propaganda was used to cover up suffering."] },
  review: { discuss: ["Why might young people have been more likely to believe the cult?", "Are there similarities between Stalin's cult and modern political image-making?", "Essential question: why would people worship a leader who frightened them?"] }
},
{
  id: "ussr-3-6", book: "ussr", ch: 3, n: 6, pages: "59–62", mins: 45,
  title: "Socialist realism and censorship in culture",
  eq: "What is art for?",
  objectives: ["Explain what socialist realism was", "Describe how it affected art, music, literature and film", "Explain how artists who did not conform were treated"],
  terms: [["Socialist realism", "The official style for Soviet art from 1932–34: art had to be easy to understand, optimistic and glorify the workers, the Party and Stalin."], ["Union of Soviet Writers", "Set up in 1934; writers had to belong to it to be published."], ["Formalism", "An insult used for experimental art that the Party said ordinary people could not understand."]],
  hook: { title: "'Muddle instead of music'", text: ["In January 1936 Stalin went to see Dmitri Shostakovich's popular opera *Lady Macbeth of Mtsensk*. He left early. Two days later *Pravda* attacked the opera as 'muddle instead of music'. Shostakovich, the USSR's most famous young composer, feared he would be arrested."],
    visual: { t: "wiki", page: "Dmitri_Shostakovich", title: "Dmitri Shostakovich (1906–1975)", caption: "He survived by writing music the authorities approved of, while many believe he hid criticism in his works.", ask: "Why might a composer be seen as a threat to the state?" } },
  learn: [
    { h: "What was socialist realism?", p: ["In the 1920s Soviet artists had experimented with bold new styles. Under Stalin this ended. From 1934 all art had to follow **socialist realism**: it should be **realistic and easy to understand**, show the USSR as it would be under communism (happy, heroic, successful), and celebrate **workers, peasants, the Party and Stalin**. Writers were called 'engineers of human souls'."] },
    { h: "Art, music and literature", v: { t: "compare", cols: [
      { h: "Painting & sculpture", items: ["Heroic workers, smiling collective farmers, Stalin with children", "Huge statues like *Worker and Kolkhoz Woman* (1937)"] },
      { h: "Music & dance", items: ["Tuneful, patriotic music; folk songs", "Experimental music condemned as 'formalist'"] },
      { h: "Literature", items: ["Novels about heroic workers, e.g. *How the Steel Was Tempered*", "Writers had to join the Union of Soviet Writers (1934)"] },
      { h: "Film", items: ["Popular musicals and historical epics", "Eisenstein's *Alexander Nevsky* (1938): patriotic history"] }] } },
    { h: "Conform or suffer", p: ["Artists who did not conform could lose their careers, or their lives. The poet **Osip Mandelstam** wrote a poem mocking Stalin; he was arrested and died in a transit camp in 1938. Writers such as Isaac Babel were shot. Others, like the poet Anna Akhmatova, were silenced and could not publish. Many artists practised **self-censorship**, avoiding anything risky.", "Some, like Shostakovich, survived by producing approved works. His Fifth Symphony (1937) was praised by the authorities, though many listeners heard sadness and irony beneath its triumphant ending."] }
  ],
  do: [
    { t: "sort", title: "Approved or condemned?", how: "Would these works have been approved under socialist realism?", buckets: ["Likely approved", "Likely condemned"],
      items: [["A painting of happy workers at a new dam", 0], ["An abstract painting of coloured shapes", 1], ["A novel about a heroic Komsomol member", 0], ["A poem mocking Stalin's moustache", 1], ["An experimental, discordant opera", 1], ["A patriotic film about a Russian hero defeating invaders", 0]] },
    { t: "write", title: "Why control the arts?", how: "Think about power and ideas.", prompt: "Why did Stalin think it was so important to control artists, writers and musicians?", starters: ["Art could be used to…", "Artists were dangerous because…", "By forcing them to follow socialist realism, Stalin…"] }
  ],
  check: [
    { q: "What did socialist realism require?", o: ["Experimental, abstract art", "Optimistic, easily understood art glorifying workers, the Party and Stalin", "Art criticising the government", "Only religious art"], a: 1, why: "Art had to serve the state and be understood by ordinary people." },
    { q: "Why was Shostakovich attacked in 1936?", o: ["He supported Trotsky", "Pravda condemned his opera as 'muddle instead of music'", "He refused to join the army", "He left the USSR"], a: 1, why: "Stalin disliked the opera Lady Macbeth of Mtsensk." },
    { q: "What happened to the poet Osip Mandelstam?", o: ["He became Stalin's favourite poet", "He was arrested after mocking Stalin and died in a camp in 1938", "He emigrated to France", "He wrote the national anthem"], a: 1, why: "His poem about Stalin led to his arrest." },
    { q: "What was the Union of Soviet Writers (1934)?", o: ["A trade union for strikes", "An organisation writers had to belong to in order to be published", "A secret anti-Stalin group", "A school"], a: 1, why: "It controlled who could publish." }
  ],
  exam: { type: "b", q: "Explain two ways in which Stalin controlled culture in the Soviet Union.",
    model: ["One way was through socialist realism. From 1934 all art had to be optimistic, easy to understand and glorify the workers, the Party and Stalin. Writers had to belong to the Union of Soviet Writers to be published. This meant culture became a form of propaganda, showing the USSR as happy and successful.", "Another way was by punishing artists who did not conform. When Pravda attacked Shostakovich's opera in 1936 he feared arrest, and the poet Mandelstam died in a camp in 1938 after writing a poem mocking Stalin. As a result, many artists practised self-censorship and avoided anything that might be seen as criticism."] },
  review: { discuss: ["Can art made under orders still be great art?", "Why might Shostakovich's Fifth Symphony be read in two different ways?", "Essential question: what is art for?"] }
},
{
  id: "ussr-3-7", book: "ussr", ch: 3, n: 7, pages: "63–67", mins: 55,
  title: "Controlling the young and rewriting history",
  eq: "Who controls the past, and why does it matter?",
  objectives: ["Explain why the young were targeted with propaganda", "Describe how the Party controlled education and youth groups", "Explain how history was rewritten to benefit Stalin"],
  terms: [["Komsomol", "The Communist youth league for young people aged about 14–28."], ["Young Pioneers", "The Communist organisation for children aged about 10–14."], ["Short Course", "The official 'History of the Communist Party' (1938), which presented Stalin as Lenin's chief helper."], ["Non-person", "Someone who had been purged and was then erased from records, books and photographs."]],
  hook: { title: "The vanishing commissar", text: ["In 1937 a photograph showed Stalin walking beside the Moscow–Volga canal with Nikolai Yezhov. After Yezhov was arrested, the photograph was published again, but Yezhov had disappeared, replaced by water."],
    visual: { t: "wiki", page: "Censorship_of_images_in_the_Soviet_Union", title: "Doctored photographs", caption: "Purged officials were removed from photographs, books and encyclopaedias.", ask: "Why go to the trouble of removing a person from a photograph?" } },
  learn: [
    { h: "Why target the young?", p: ["Young people had no memory of life before the revolution. If they were raised as loyal communists, they would support the system for life. They were also needed as enthusiastic workers, soldiers and future Party members."] },
    { h: "Youth organisations", p: ["- **Octobrists** (under 10), **Young Pioneers** (10–14) and the **Komsomol** (14–28) taught loyalty to the Party and to Stalin.\n- Members took part in camps, sport, parades and 'socially useful' work such as helping on collective farms.\n- Komsomol members were expected to report anti-Soviet behaviour, even by their parents.\n- Propaganda celebrated **Pavlik Morozov**, a boy said to have denounced his father as a kulak and been murdered by relatives: he was made a hero, though much of the story was invented."] },
    { h: "Control of education", p: ["Schools taught communist values. Textbooks were controlled by the state and praised Stalin. Teachers who said the wrong thing risked arrest. (You'll learn more about changes in education in lesson 4.4.)"] },
    { h: "Rewriting history", p: ["Stalin wanted history to show that he had always been Lenin's closest comrade and the hero of the revolution and Civil War. In 1938 the **Short Course** history of the Party became the official version that every student had to study.", "- **Trotsky** was removed from accounts of 1917 and the Civil War, or shown as a traitor.\n- Purged leaders became **non-persons**: their names vanished from books and their faces from photographs.\n- Paintings showed Stalin at Lenin's side at key moments where he had not been.\n- Encyclopaedia owners were sent instructions to cut out and replace articles about purged people."],
      src: { label: "Source A", origin: "Written for this course: a summary of a typical Stalin-era school history lesson", text: "In October 1917 Comrade Lenin and his faithful comrade Stalin led the workers to victory. Throughout the Civil War Comrade Stalin organised the defence of the young Soviet republic, while the traitor Trotsky worked secretly with the enemies of the people.", q: "Which parts of this account are false, according to what you learned in Chapter 1?" } }
  ],
  do: [
    { t: "match", title: "Youth and history", how: "Match each term to its meaning.", pairs: [["Young Pioneers", "Communist organisation for children aged 10–14"], ["Komsomol", "Communist youth league for ages 14–28"], ["Pavlik Morozov", "Boy hero of propaganda said to have denounced his father"], ["Short Course", "Official 1938 history of the Party"], ["Non-person", "Purged figure erased from records and photographs"]] },
    { t: "write", title: "Spot the rewriting", how: "Use Source A and your knowledge from Chapter 1.", prompt: "Identify two things in Source A that are false or misleading, and explain why Stalin wanted history taught this way.", starters: ["Source A claims that…, but in fact…", "Trotsky actually…", "Stalin wanted this version because…"], answer: "Source A exaggerates Stalin's role in 1917 and the Civil War and turns Trotsky, who organised the October seizure of power and led the Red Army, into a traitor. Stalin wanted to appear as Lenin's chosen heir and erase rivals, to legitimise his rule and the purges." }
  ],
  check: [
    { q: "Which organisation was for young people aged about 14–28?", o: ["Young Pioneers", "Octobrists", "Komsomol", "NKVD"], a: 2, why: "The Komsomol was the Communist youth league." },
    { q: "Why was Pavlik Morozov celebrated?", o: ["He was a great athlete", "Propaganda said he denounced his own father", "He built Magnitogorsk", "He wrote the Short Course"], a: 1, why: "He was used to encourage loyalty to the state above family." },
    { q: "What was the Short Course (1938)?", o: ["A military training course", "The official history of the Party, glorifying Stalin", "A Five Year Plan", "A youth camp"], a: 1, why: "Every student had to study this version of history." },
    { q: "What happened to Yezhov in the canal photograph?", o: ["He was given a medal", "He was erased after his arrest", "He was made bigger", "Stalin was removed"], a: 1, why: "Purged figures became 'non-persons'." }
  ],
  exam: { type: "c", q: "'Propaganda was the main reason Stalin was able to control the Soviet people in the 1930s.' How far do you agree? Explain your answer.", stimulus: ["The cult of personality", "The purges"],
    plan: ["Propaganda: cult of personality, socialist realism, youth groups, rewriting history", "Terror: purges, NKVD, Gulag, show trials", "Own factor: censorship / control of education / rewards (Stakhanovites)", "Judgement: belief v fear: which mattered more, and for whom?"],
    model: ["I partly agree. Propaganda was very important, especially with young people, but terror was the main reason Stalin could control the population.", "Propaganda created loyalty. The cult of personality presented Stalin as Lenin's heir and 'father of the peoples', and his portrait was everywhere. Youth groups such as the Komsomol and the Young Pioneers taught children to put loyalty to Stalin first, and the 1938 Short Course rewrote history to glorify him.", "However, the purges were more important because they created fear. About 1.5 million people were arrested in 1937–38 and around 700,000 shot. If Lenin's comrades could be destroyed in the show trials, nobody felt safe, so even people who did not believe the propaganda obeyed.", "Censorship also played a part. Writers had to follow socialist realism, and those who did not, like Mandelstam, were punished, so people heard only the official view.", "Overall, propaganda explains why many, especially the young, genuinely supported Stalin. But terror explains why almost nobody opposed him, so I think it was the main reason. The two worked together: propaganda told people what to believe, and terror punished anyone who did not."] },
  review: { discuss: ["Is rewriting history still happening in the world today? How can historians spot it?", "Why does Stalin's control of history matter for us, studying this period now?", "Essential question: who controls the past, and why does it matter?"], task: "Book link (pp. 66–67): use the Exam guidance Part (c) pages to plan this essay in pairs before writing individually." }
}
]);
