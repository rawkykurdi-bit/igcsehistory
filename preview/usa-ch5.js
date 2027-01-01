/* USA · Chapter 5 · The opposition to the New Deal (book pp. 91–110) */
addLessons([
{
  id: "usa-5-1", book: "usa", ch: 5, n: 1, pages: "92–94", mins: 50,
  title: "Opposition from the Supreme Court",
  eq: "Who should have the final say: the President or the judges?",
  objectives: ["Explain why the Supreme Court opposed parts of the New Deal", "Describe the Schechter and Butler cases", "Explain Roosevelt's 'court-packing' plan and why it failed"],
  terms: [["Supreme Court", "The highest court in the USA; it decides whether laws follow the Constitution."], ["Unconstitutional", "Against the rules of the Constitution."], ["Court-packing", "Roosevelt's 1937 plan to add up to six new judges to the Supreme Court."]],
  hook: { title: "Nine old men", text: ["Most of the nine Supreme Court judges were elderly conservatives, appointed by Republican presidents. Roosevelt's supporters called them 'the nine old men'. Between 1935 and 1936 they struck down key parts of the New Deal."],
    visual: {"t": "photo", "src": "lp/scene-35.jpg", "title": "The US Capitol in snow", "sub": "Congress passed the New Deal laws; the Supreme Court struck several down in 1935–36", "credit": "Harris & Ewing", "lic": "Public domain"} },
  learn: [
    { h: "Why did the Court object?", p: ["The judges argued that some New Deal laws gave the **federal government** powers that belonged to the **states**, or gave the President too much power. They believed in limited government and the rights of property."] },
    { h: "Key cases", v: { t: "compare", cols: [{ h: "Schechter case, 1935", items: ["The 'sick chicken' case: a poultry firm had broken NRA rules", "Court ruled the **NRA** was unconstitutional", "The federal government could not control business within a state"] }, { h: "Butler case, 1936", items: ["Court ruled the **AAA** was unconstitutional", "Farming was a matter for the states", "Taxes to pay farmers were not allowed"] }] } },
    { h: "Roosevelt's court-packing plan, 1937", p: ["After his huge election victory in 1936, Roosevelt proposed adding a new judge for every judge over 70: up to **six new judges**, all of whom he would choose. Critics, including many Democrats, said he was trying to make himself a **dictator** by destroying the independence of the courts. Congress rejected the plan.", "Yet Roosevelt partly won: the Court began to accept New Deal laws such as the Wagner Act and Social Security, and as old judges retired he appointed new ones."],
      v: { t: "timeline", items: [["May 1935", "Schechter case: NRA struck down"], ["Jan 1936", "Butler case: AAA struck down"], ["Nov 1936", "Roosevelt wins a landslide re-election"], ["Feb 1937", "Court-packing plan announced"], ["1937", "Court upholds the Wagner Act and Social Security; plan defeated in Congress"]] } }
  ],
  do: [
    { t: "write", title: "Was Roosevelt right?", how: "Weigh both sides.", prompt: "Was Roosevelt right to try to change the Supreme Court in 1937? Consider both sides.", starters: ["Roosevelt argued that…", "Critics argued that…", "In my view…"] },
    { t: "sort", title: "Court or President?", how: "Sort the arguments.", buckets: ["For Roosevelt's plan", "Against Roosevelt's plan"],
      items: [["Voters had just re-elected him in a landslide", 0], ["Courts must be independent of the President", 1], ["The judges were blocking help for the poor", 0], ["It could lead to dictatorship", 1], ["Many judges were very old", 0], ["The Constitution limits federal power", 1]] }
  ],
  check: [
    { q: "Which agency did the Schechter case strike down?", o: ["TVA", "NRA", "CCC", "WPA"], a: 1, why: "The 'sick chicken' case, 1935." },
    { q: "Which agency did the Butler case strike down?", o: ["AAA", "FDIC", "WPA", "REA"], a: 0, why: "1936." },
    { q: "What was the court-packing plan?", o: ["Abolishing the Supreme Court", "Adding up to six judges chosen by Roosevelt", "Electing judges", "Moving the Court"], a: 1, why: "Rejected by Congress." },
    { q: "Why did critics oppose court-packing?", o: ["It was too cheap", "It threatened the courts' independence", "It helped business", "Judges wanted more pay"], a: 1, why: "They feared dictatorship." }
  ],
  exam: { type: "feat", q: "Describe two features of the Supreme Court's opposition to the New Deal.",
    model: ["One feature was the ruling against the NRA. In the Schechter 'sick chicken' case of 1935, the Court ruled that the NRA was unconstitutional because the federal government could not control business within a single state.", "Another feature was the ruling against the AAA. In the Butler case of 1936, the Court ruled that the AAA was unconstitutional because farming was a matter for the states, which led Roosevelt to propose adding up to six new judges in 1937."] },
  review: { discuss: ["Was the Court protecting the Constitution or blocking democracy?", "Essential question: who should have the final say: the President or the judges?"] }
},
{
  id: "usa-5-2", book: "usa", ch: 5, n: 2, pages: "94–96", mins: 45,
  title: "Opposition from Republicans, business and the Liberty League",
  eq: "Is helping the poor fair to the rich?",
  objectives: ["Explain why Republicans and businessmen opposed the New Deal", "Describe the American Liberty League", "Judge how successful this opposition was"],
  terms: [["American Liberty League", "Group of wealthy businessmen and politicians set up in 1934 to oppose the New Deal."], ["Socialism", "A system where the state owns or controls much of the economy; critics used it as an insult against the New Deal."], ["Laissez-faire", "Leaving business free from government control."]],
  hook: { title: "'Traitor to his class'", text: ["Roosevelt came from one of America's richest families. Yet many wealthy Americans came to hate him, calling him a 'traitor to his class'. Why?"],
    visual: {"t": "photo", "src": "lp/scene-36.jpg", "title": "Wall Street", "sub": "Many business leaders saw the New Deal as a threat to free enterprise", "credit": "Nationaal Archief", "lic": "No known restrictions"} },
  learn: [
    { h: "Why did they oppose it?", p: ["- **Laissez-faire**: Republicans like Hoover believed the government should not interfere in business; the New Deal was 'un-American'.\n- **Socialism**: critics claimed it was turning the USA into a socialist state.\n- **Cost**: the New Deal was paid for by borrowing and **higher taxes**, especially on the rich.\n- **Unions**: businessmen hated the Wagner Act's support for trade unions.\n- **Power**: they feared the President was becoming a dictator.\n- **Dependency**: relief would make people lazy."] },
    { h: "The American Liberty League", p: ["Founded in **1934** by wealthy businessmen including the **du Pont** family and conservative Democrats like former presidential candidate **Al Smith**, the League spent heavily on pamphlets and radio broadcasts attacking the New Deal as a threat to liberty and property."] },
    { h: "How successful were they?", p: ["Not very, at the ballot box. In **1936** Roosevelt won a landslide, carrying **46 of 48 states**. The League's wealth made it easy to portray as a club of millionaires defending their privileges, and it faded by 1940. But business opposition did make Roosevelt more cautious after 1937."],
      v: { t: "donut", title: "1936 presidential election: electoral votes", data: [["Roosevelt (Democrat)", 523, "#1f4fa8"], ["Landon (Republican)", 8, "#c8102e"]], center: "531", centerLabel: "electoral votes", pct: true } }
  ],
  do: [
    { t: "sort", title: "Arguments against the New Deal", how: "Sort each criticism.", buckets: ["Economic", "Political", "Moral"],
      items: [["Taxes on the rich were too high", 0], ["The President was becoming a dictator", 1], ["Relief makes people lazy", 2], ["Government debt was rising", 0], ["It was un-American socialism", 1], ["Unions disrupted business", 0]] },
    { t: "write", title: "Answer the critics", how: "Write a reply as Roosevelt might.", prompt: "Write a short reply from Roosevelt to the Liberty League's claim that the New Deal threatened liberty.", starters: ["My friends, the Liberty League says…", "But what liberty does a hungry man have…", "The New Deal protects…"] }
  ],
  check: [
    { q: "When was the American Liberty League founded?", o: ["1929", "1934", "1937", "1941"], a: 1, why: "By wealthy businessmen." },
    { q: "Which family helped found the Liberty League?", o: ["The Fords", "The du Ponts", "The Roosevelts", "The Kennedys"], a: 1, why: "A rich chemical-industry family." },
    { q: "Why did businessmen dislike the Wagner Act?", o: ["It lowered taxes", "It supported trade unions", "It banned alcohol", "It built dams"], a: 1, why: "Union rights increased costs and strikes." },
    { q: "How many states did Roosevelt win in 1936?", o: ["24", "38", "46", "48"], a: 2, why: "A landslide." }
  ],
  exam: { type: "int", q: "Extract C suggests that businesses and Republicans opposed the New Deal because they supported laissez-faire. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
    extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "To the men of the Liberty League, the New Deal was an attack on everything they believed. Government, they insisted, had no business running farms, fixing wages or telling a man what he might charge for his goods. The free market had made America great; Roosevelt was smothering it." },
    model: ["I agree to a large extent, but laissez-faire was not the only reason for their opposition.", "Extract C is right that belief in laissez-faire was central. Republicans like Hoover and members of the Liberty League, founded in 1934, believed government should not control prices, wages or farming, which is exactly what the NRA and AAA tried to do.", "However, there were other reasons too. Many businessmen objected to higher taxes on the rich and to the Wagner Act of 1935, which gave workers the right to join unions. Some feared Roosevelt was becoming a dictator, especially with his court-packing plan of 1937, and others thought relief made people lazy.", "Overall, belief in laissez-faire was the main reason because it explains their objections to almost every New Deal measure, but self-interest over taxes and unions also played an important part. This is the book's own exam guidance question (pp. 109–110)."] },
  review: { discuss: ["Was opposition from the rich self-interest or principle?", "Essential question: is helping the poor fair to the rich?"] }
},
{
  id: "usa-5-3", book: "usa", ch: 5, n: 3, pages: "97–101", mins: 50,
  title: "Radical critics: Long, Coughlin, Townsend and Sinclair",
  eq: "Did the New Deal go too far, or not far enough?",
  objectives: ["Describe the ideas of Huey Long, Father Coughlin, Dr Townsend and Upton Sinclair", "Explain why they attracted support", "Explain how they influenced Roosevelt"],
  terms: [["Radical", "Wanting deep, far-reaching change."], ["Share Our Wealth", "Huey Long's plan to redistribute the wealth of the rich."], ["Demagogue", "A politician who wins support by appealing to people's emotions and prejudices."]],
  hook: { title: "Not far enough!", text: ["While the rich said the New Deal went too far, others said it did not go nearly far enough. Millions listened to radical critics who promised to make every American comfortable."],
    visual: { t: "people", title: "The radical critics", items: [{ name: "Huey Long", dates: "1893–1935", role: "Senator, Louisiana", facts: ["'Share Our Wealth': limit fortunes; give every family a home and income", "Over 7 million members claimed", "Assassinated September 1935"] }, { name: "Father Charles Coughlin", dates: "1891–1979", role: "Radio priest", facts: ["Up to 40 million listeners", "National Union for Social Justice (1934)", "Became openly antisemitic"] }, { name: "Dr Francis Townsend", dates: "1867–1960", role: "Pension campaigner", facts: ["$200 a month for over-60s, who must spend it", "Thousands of Townsend Clubs"] }, { name: "Upton Sinclair", dates: "1878–1968", role: "Novelist and politician", facts: ["'End Poverty in California' (EPIC) campaign, 1934", "Lost the governor's election"] }] } },
  learn: [
    { h: "Huey Long's 'Share Our Wealth'", p: ["As Governor and then Senator for Louisiana, **Huey Long** built roads, schools and hospitals, but ran the state almost as a dictator. His **Share Our Wealth** plan (1934) proposed limiting personal fortunes and using the money to give every family a home, a car and a minimum income. He planned to challenge Roosevelt in 1936 but was **assassinated in September 1935**."] },
    { h: "Father Coughlin", p: ["A Catholic priest from Detroit, **Charles Coughlin** reached tens of millions through weekly radio broadcasts. At first he supported Roosevelt, then attacked him for not doing enough to control the banks. In 1934 he set up the **National Union for Social Justice**. His broadcasts became increasingly **antisemitic**, and he lost support by the late 1930s."] },
    { h: "Townsend and Sinclair", p: ["- **Dr Francis Townsend** proposed paying everyone over 60 a pension of **$200 a month**, on condition that they spent it all, which would boost spending and free up jobs for the young. Thousands of Townsend Clubs were set up.\n- The novelist **Upton Sinclair** ran for Governor of California in 1934 with his **EPIC** plan (End Poverty in California), proposing state-run farms and factories for the unemployed. He lost after a fierce campaign against him."] },
    { h: "Their impact", p: ["None of them toppled Roosevelt, but they showed the strength of popular discontent. Historians argue they pushed Roosevelt to the left: the **Second New Deal** of 1935, with **Social Security** pensions and higher taxes on the rich, took the wind out of their sails."],
      v: { t: "flow", items: [["1934", "Share Our Wealth; EPIC; Townsend Clubs; National Union for Social Justice"], ["1935", "Second New Deal: Social Security, Wealth Tax"], ["Sept 1935", "Long assassinated"], ["1936", "Roosevelt re-elected in a landslide"]] } }
  ],
  do: [
    { t: "match", title: "Who proposed what?", how: "Match each critic to their idea.", pairs: [["Huey Long", "Share Our Wealth"], ["Father Coughlin", "National Union for Social Justice"], ["Dr Townsend", "$200 a month pension for over-60s"], ["Upton Sinclair", "End Poverty in California (EPIC)"]] },
    { t: "rank", title: "Biggest threat to Roosevelt?", how: "Rank the radical critics.", items: ["Huey Long", "Father Coughlin", "Dr Townsend", "Upton Sinclair"], justify: "Explain why your top choice was the greatest threat." }
  ],
  check: [
    { q: "What was 'Share Our Wealth'?", o: ["Coughlin's radio show", "Huey Long's plan to redistribute wealth", "A New Deal agency", "A pension scheme"], a: 1, why: "Launched in 1934." },
    { q: "What did Dr Townsend propose?", o: ["Higher taxes on farmers", "$200 a month for over-60s who spent it", "State-run factories", "Ending the New Deal"], a: 1, why: "Thousands of clubs supported it." },
    { q: "How did Father Coughlin reach his audience?", o: ["Newspapers", "Radio", "Films", "Rallies only"], a: 1, why: "Up to 40 million listeners." },
    { q: "How did the radical critics influence Roosevelt?", o: ["He resigned", "They pushed him towards the Second New Deal", "They had no effect", "He banned them"], a: 1, why: "Social Security answered some of their demands." }
  ],
  exam: { type: "feat", q: "Describe two features of Huey Long's opposition to the New Deal.",
    model: ["One feature was his 'Share Our Wealth' plan. Launched in 1934, it proposed limiting the fortunes of the rich and using the money to give every family a home, a car and a minimum income, because Long argued the New Deal did not go far enough.", "Another feature was his mass support and political ambition. Long claimed over 7 million members for his Share Our Wealth clubs and planned to challenge Roosevelt for the presidency in 1936, but he was assassinated in September 1935."] },
  review: { discuss: ["Why were radical ideas so popular in the mid-1930s?", "Essential question: did the New Deal go too far, or not far enough?"] }
},
{
  id: "usa-5-4", book: "usa", ch: 5, n: 4, pages: "102–110", mins: 60,
  title: "The achievements and shortcomings of the New Deal",
  eq: "Did the New Deal end the Depression?",
  objectives: ["Judge the New Deal against its aims of relief, recovery and reform", "Explain its shortcomings, including for women, black Americans and Native Americans", "Explain the impact of the Second World War"],
  terms: [["Recession", "A fall in economic activity; there was a sharp one in 1937–38."], ["Indian Reorganization Act", "1934 law giving Native Americans more control over their land and affairs."], ["Lend-Lease", "1941 programme supplying Britain and its allies, which boosted US industry."]],
  hook: { title: "The scorecard", text: ["Unemployment fell from about 25% in 1933 to 14% in 1937, then jumped again to 19% in 1938. It only fell below 10% in 1941, as factories geared up to supply the war. So what did the New Deal actually achieve?"],
    visual: { t: "line", title: "Unemployment rate in the USA, 1929–41", series: [{ name: "Unemployment rate", data: [[1929, 3.2], [1933, 24.9], [1935, 20.4], [1937, 14.3], [1938, 19.0], [1941, 9.9]] }], cat: true, unit: "% of workers unemployed (student book, p.103)", notes: [[1938, 19.0, "1937–38 recession"]], ask: "What do these figures suggest about how far the New Deal achieved recovery?" } },
  learn: [
    { h: "Judging the New Deal against its aims", v: { t: "compare", cols: [{ h: "Relief: largely successful", items: ["Millions fed, housed and employed through FERA, CCC, PWA and WPA", "Banks saved; deposits insured", "Hope and confidence restored"] }, { h: "Recovery: limited", items: ["Unemployment never fell below 14% before the war", "1937–38 recession when spending was cut", "Full recovery came only with war production from 1940–41"] }, { h: "Reform: lasting", items: ["Social Security pensions", "Union rights (Wagner Act)", "Regulation of banks and the stock market", "The federal government's role changed permanently"] }] } },
    { h: "Who was left out?", p: ["- **Women**: some New Deal agencies paid women less or excluded them; the CCC was for men only. But Eleanor Roosevelt and Frances Perkins (the first woman Cabinet member) became prominent.\n- **Black Americans**: many agencies were segregated; the AAA drove many sharecroppers off the land; Social Security left out farm and domestic workers. Yet many black voters switched to the Democrats, valuing relief.\n- **Native Americans**: the **Indian Reorganization Act (1934)** returned some land and self-government, but poverty remained severe."] },
    { h: "The impact of the Second World War", p: ["From 1939, orders for weapons from Britain and France, then **Lend-Lease** (1941), and finally US entry into the war in December 1941 created millions of jobs. Unemployment fell sharply. Many historians argue that **war, not the New Deal, ended the Depression**, though the New Deal kept the country going and built the foundations."],
      v: {"t": "photo", "src": "lp/scene-37.jpg", "title": "Building bombers, 1942", "sub": "Checking wing sections. War production finally ended mass unemployment", "credit": "Ann Rosener", "lic": "Public domain"} }
  ],
  do: [
    { t: "table", title: "The New Deal report card", how: "Give a grade (A–E) and evidence for each aim.", cols: ["Grade", "Evidence"], rows: ["Relief", "Recovery", "Reform", "Fairness to all groups"] },
    { t: "write", title: "Your verdict", how: "Bring the course together.", prompt: "How successful was the New Deal? Write a paragraph giving your overall judgement, with criteria.", starters: ["Judged by relief, the New Deal…", "Judged by recovery…", "Overall, I believe… because the most important test is…"] }
  ],
  check: [
    { q: "What happened to unemployment in 1938?", o: ["It fell to zero", "It rose again to about 19%", "It stayed at 14%", "It rose to 50%"], a: 1, why: "The 1937–38 recession." },
    { q: "Which aim of the New Deal had the most lasting effect?", o: ["Relief", "Recovery", "Reform", "None"], a: 2, why: "Social Security, union rights, bank regulation." },
    { q: "What did the Indian Reorganization Act (1934) do?", o: ["Banned Native American languages", "Returned some land and self-government", "Moved Native Americans west", "Ended reservations"], a: 1, why: "But poverty remained." },
    { q: "What do many historians say ended the Depression?", o: ["The AAA", "War production from 1940–41", "Prohibition's repeal", "The Supreme Court"], a: 1, why: "Unemployment fell sharply." }
  ],
  exam: { type: "int", q: "Extract C suggests that the New Deal failed to bring about economic recovery. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
    extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "For all its energy, the New Deal never solved the problem it was created to solve. Eight years after Roosevelt took office, millions were still out of work. It was not the alphabet agencies but the arms factories of 1941 that finally put America back to work." },
    model: ["I mainly agree that the New Deal did not achieve full recovery, but the extract underestimates what it did achieve.", "Extract C is supported by the evidence on unemployment. Although it fell from 24.9% in 1933 to 14.3% in 1937, it rose again to 19% in the 1937–38 recession and only fell below 10% in 1941, when war orders and Lend-Lease created millions of jobs.", "However, the New Deal did achieve partial recovery. The banking system was saved in 1933 and deposits were insured, farm incomes rose under the AAA, and agencies such as the PWA and WPA created millions of jobs and built roads, schools and dams. It also achieved lasting reform through Social Security and the Wagner Act.", "Overall, I agree that the New Deal did not end the Depression, which was only ended by war production. But it prevented collapse, provided relief for millions and laid foundations for the future, so it was far from a complete failure."] },
  review: { discuss: ["Was the New Deal a success? For whom?", "Should governments spend heavily in a depression?", "Essential question: did the New Deal end the Depression?"], task: "Final debate: 'The New Deal was a success.' Teams use evidence from chapters 3–5." }
}
]);
