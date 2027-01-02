/* USA · Chapter 3 · The USA in Depression, 1929–33 (book pp. 49–70) */
addLessons([
{
  id: "usa-3-1", book: "usa", ch: 3, n: 1, pages: "50–52", mins: 50,
  title: "Causes of the Wall Street Crash",
  eq: "Why do bubbles burst?",
  objectives: ["Explain how the stock market worked in the 1920s", "Explain the causes of the Wall Street Crash", "Describe the events of October 1929"],
  terms: [["Shares", "Parts of a company that people can buy; their value rises and falls."], ["Speculation", "Buying shares to sell them quickly at a profit."], ["Black Tuesday", "29 October 1929, the worst day of the Crash."], ["Bull market", "A period when share prices keep rising."]],
  hook: { title: "Black Tuesday", text: ["On Tuesday 29 October 1929, panic swept the New York Stock Exchange. Over 16 million shares were sold in a single day. Prices collapsed. Fortunes vanished in hours."],
    visual: { t: "line", title: "The Dow Jones index, 1924–32", cat: true, series: [{ name: "Dow Jones", data: [[1924, 100], [1926, 160], [1928, 300], [1929.7, 381], [1929.9, 198], [1930, 164], [1931, 78], [1932.5, 41]] }], xfmt: x => ({ 1929.7: "Sep 29", 1929.9: "Nov 29", 1932.5: "Jul 32" })[x] || x, notes: [[1929.7, 381, "Peak: 381"], [1932.5, 41, "Low: 41"]], unit: "Index value (approximate): a measure of the share prices of leading companies", ask: "By how much did share prices fall from the peak to the low point?" } },
  learn: [
    { h: "The stock market boom", p: ["In the 1920s share prices rose year after year. More and more people bought shares, many hoping for a quick profit (**speculation**). Many bought **on the margin**: putting down perhaps 10% and borrowing the rest from their broker. As long as prices rose, everyone won."] },
    { h: "Causes of the Crash", v: { t: "web", title: "Why did the Crash happen?", center: "The Wall Street Crash, October 1929", nodes: [["Speculation", "shares bought to sell, not to keep"], ["Buying on the margin", "borrowed money; forced selling"], ["Over-production", "factories making more than people could buy"], ["Uneven wealth", "most people couldn't afford more goods"], ["Unregulated banks", "risky lending and investing"], ["Loss of confidence", "panic selling"]] },
      p: ["By 1929 the economy was already slowing: car and house sales were falling, and many companies could not sell all they produced. Share prices no longer matched how well companies were really doing. When some big investors began to sell, others panicked."] },
    { h: "October 1929", v: { t: "timeline", items: [["Sept 1929", "Prices peak and begin to wobble"], ["Thursday 24 Oct", "**Black Thursday**: nearly 13 million shares sold; bankers try to steady prices"], ["Monday 28 Oct", "Prices fall sharply again"], ["Tuesday 29 Oct", "**Black Tuesday**: over 16 million shares sold; prices collapse"], ["Nov 1929", "Share values have roughly halved"]] },
      v2: { t: "photo", src: "photo-wallstreet.jpg", title: "Crowds on Wall Street", sub: "New York, October 1929", credit: "Library of Congress (via Wikimedia Commons)", caption: "Anxious crowds gathered outside the New York Stock Exchange as share prices collapsed." } }
  ],
  do: [
    { t: "order", title: "How the bubble burst", how: "Tap the events in the order they happened, starting with the earliest.", items: ["People buy shares on the margin", "Share prices rise far above companies' real value", "Signs of over-production appear", "Big investors start selling", "Panic selling on Black Thursday and Black Tuesday", "Investors who borrowed are ruined"] },
    { t: "rank", title: "Most important cause?", how: "Rank the causes of the Crash.", items: ["Speculation", "Buying on the margin", "Over-production", "Uneven distribution of wealth", "Loss of confidence"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "What was Black Tuesday?", o: ["24 October 1929", "29 October 1929", "4 March 1933", "1 January 1930"], a: 1, why: "Over 16 million shares sold." },
    { q: "What does 'buying on the margin' mean?", o: ["Buying with borrowed money", "Buying cheap shares", "Buying abroad", "Buying at the end of the day"], a: 0, why: "Investors had to sell when prices fell." },
    { q: "Roughly how far did the Dow Jones fall from its peak to its 1932 low?", o: ["From 381 to 41", "From 381 to 300", "From 100 to 90", "It rose"], a: 0, why: "A fall of about 90%." },
    { q: "Which was a long-term cause of the Crash?", o: ["The Bonus Army", "Over-production and uneven wealth", "The New Deal", "Prohibition's repeal"], a: 1, why: "The economy was already slowing." }
  ],
  exam: { type: "feat", q: "Describe two features of the Wall Street Crash of 1929.",
    model: ["One feature was panic selling. On Black Thursday, 24 October 1929, nearly 13 million shares were sold, and on Black Tuesday, 29 October, over 16 million shares were sold as investors rushed to get out.", "Another feature was the collapse of share prices. The Dow Jones index fell from a peak of 381 in September 1929 to about 198 by November, and eventually to just 41 in 1932, ruining investors who had bought on the margin."] },
  review: { discuss: ["Was the Crash a cause of the Depression or a symptom of deeper problems?", "Essential question: why do bubbles burst?"] }
},
{
  id: "usa-3-2", book: "usa", ch: 3, n: 2, pages: "52–55", mins: 50,
  title: "Consequences of the Crash and causes of the Great Depression",
  eq: "How can a crisis in one street spread across the world?",
  objectives: ["Explain the consequences of the Wall Street Crash", "Explain the other causes of the Great Depression", "Explain the collapse of the banks"],
  terms: [["Great Depression", "The severe economic slump of 1929–39."], ["Run on a bank", "When many people try to withdraw their money at once, causing the bank to collapse."], ["Hawley–Smoot Tariff", "1930 law raising tariffs, which led other countries to retaliate."]],
  hook: { title: "A chain reaction", text: ["People who lost money in the Crash stopped spending. Shops sold less, so factories cut production, so workers lost their jobs, so they spent even less. The Crash turned into the Great Depression."],
    visual: { t: "flow", title: "The downward spiral", items: [["Crash", "investors and banks lose money"], ["Less spending", "people buy fewer goods"], ["Factories cut back", "production falls"], ["Unemployment", "workers lose jobs"], ["Even less spending", "the spiral continues"]] } },
  learn: [
    { h: "The role of the Federal Reserve", p: ["The **Federal Reserve** (the USA's central bank) made things worse. In the mid-1920s it kept **interest rates low**, which made borrowing cheap and encouraged speculation. When it raised rates in 1928–29 it was too late to stop the bubble. After the Crash it **failed to support the banks** or increase the supply of money, so thousands of banks failed and credit dried up."] },
    { h: "Consequences of the Crash", p: ["- **Bankruptcy**: investors who had borrowed to buy shares were ruined.\n- **Banks failed**: banks had lent money to speculators and invested customers' savings in shares. When people rushed to withdraw their savings (**runs on banks**), thousands of banks collapsed and customers lost everything. Over 5,000 banks failed between 1929 and 1932.\n- **Businesses closed** as credit dried up and sales fell.\n- **Confidence collapsed**: people stopped buying and investing."] },
    { h: "Other causes of the Depression", p: ["- **Under-consumption**: most Americans did not earn enough to keep buying.\n- **Over-production** in industry and farming.\n- **Weak banking system**: thousands of small, unregulated banks.\n- **Tariffs**: the **Hawley–Smoot Tariff (1930)** raised taxes on imports, and other countries retaliated, so US exports collapsed.\n- **Problems in Europe**: Europe could not repay its loans or buy US goods; US banks called in loans to Germany and elsewhere, spreading the Depression worldwide."],
      v: { t: "bars", title: "Bank failures in the USA", data: [["1929", 659], ["1930", 1350], ["1931", 2293], ["1932", 1453], ["1933", 4000]], unit: "Number of banks that failed (approximate)", ask: "Why might bank failures make the Depression worse?" } },
    { h: "A world depression", v: { t: "map", title: "The Depression goes global", region: "world", h: 420, groups: [{ name: "USA", countries: ["United States of America"], c: "a" }, { name: "Badly hit by recalled loans and falling trade", countries: ["Germany", "United Kingdom", "France", "Austria", "Canada", "Australia", "Brazil", "Argentina", "Japan", "Chile"], c: "o" }], caption: "As US banks recalled loans and world trade collapsed, the Depression spread around the world.", note: "Simplified map" } }
  ],
  do: [
    { t: "sort", title: "Crash consequence or deeper cause?", how: "Sort each factor.", buckets: ["Consequence of the Crash", "Deeper cause of the Depression"],
      items: [["Investors bankrupted", 0], ["Under-consumption", 1], ["Runs on banks", 0], ["Over-production", 1], ["Collapse of confidence", 0], ["Uneven distribution of wealth", 1], ["Hawley–Smoot Tariff", 1]] },
    { t: "write", title: "Why did banks fail?", how: "Explain clearly.", prompt: "Explain why so many American banks failed after 1929, and why this made the Depression worse.", starters: ["Banks had lent money to…", "When customers rushed to…", "As a result…"] }
  ],
  check: [
    { q: "What is a run on a bank?", o: ["A robbery", "Many customers withdrawing money at once", "A bank opening", "A government loan"], a: 1, why: "It caused thousands of banks to collapse." },
    { q: "What did the Hawley–Smoot Tariff (1930) do?", o: ["Lowered taxes", "Raised import taxes, leading to retaliation", "Helped farmers", "Created jobs"], a: 1, why: "US exports collapsed." },
    { q: "What is under-consumption?", o: ["Making too little", "People not earning enough to buy what was produced", "Eating too little", "Exporting too much"], a: 1, why: "Wealth was very unequal." },
    { q: "How did the Depression spread abroad?", o: ["US banks recalled loans and trade collapsed", "War", "Disease", "It didn't"], a: 0, why: "Germany was hit especially hard." }
  ],
  exam: { type: "src", q: "How far does Source A support the evidence of Source B about the effects of the Wall Street Crash? Explain your answer.",
    sources: [
      { label: "Source A", origin: "Written for this course: a newspaper report in the style of November 1929", text: "The fall of prices on the Stock Exchange has wiped out the savings of thousands. In the city, brokers' offices are silent. Yet the President assures us that the business of the country is fundamentally sound, and that the setback will be brief." },
      { label: "Source B", origin: "Written for this course: a summary of a bank clerk's memories of 1930–31", text: "First it was the speculators who came in white-faced. Then it was ordinary folk, the grocer, the schoolteacher, queuing at the door to take out every cent. One morning the doors simply did not open. Our customers lost their savings, and I lost my job." }
    ],
    model: ["Source A supports Source B to some extent. Both show that people lost their savings: Source A says the Crash 'wiped out the savings of thousands', and Source B describes customers who 'lost their savings' when the bank closed.", "However, they differ about how serious and lasting the effects were. Source A, written in 1929, reports the President's claim that business was 'fundamentally sound' and the setback 'brief', while Source B shows the crisis spreading from speculators to ordinary people, with runs on banks, a bank collapse and job losses.", "Overall, Source A supports Source B about the immediate losses, but not about the scale of the crisis. This is partly because Source A was written right after the Crash, before the banks began to fail in 1930–31."] },
  review: { discuss: ["Was the Depression caused by the Crash, or would it have happened anyway?", "Essential question: how can a crisis in one street spread across the world?"] }
},
{
  id: "usa-3-3", book: "usa", ch: 3, n: 3, pages: "56–58", mins: 50,
  title: "The impact on agriculture and industry: the Dust Bowl",
  eq: "Can people cause natural disasters?",
  objectives: ["Describe the impact of the Depression on agriculture and industry", "Explain the causes and effects of the Dust Bowl"],
  terms: [["Dust Bowl", "Area of the Great Plains hit by drought and dust storms in the 1930s."], ["Okies", "Farming families from Oklahoma and nearby states who migrated west, often to California."], ["Soil erosion", "The loss of topsoil, blown or washed away."]],
  hook: { title: "Black blizzards", text: ["In the mid-1930s giant dust storms, 'black blizzards', rolled across the Great Plains, turning day into night. Dust from Oklahoma fell on ships in the Atlantic. Farms disappeared under drifts of soil."],
    visual: { t: "photo", src: "photo-dustbowl.jpg", title: "A dust storm approaches", sub: "Stratford, Texas, 1935", credit: "NOAA / US government (via Wikimedia Commons)", caption: "Storms like this buried farms, killed livestock and drove families off the land." } },
  learn: [
    { h: "Agriculture: the economic crisis", p: ["Farmers were already struggling in the 1920s. After 1929 prices collapsed further: by 1932 wheat sold for about 38 cents a bushel, less than the cost of growing it. Farm incomes halved. Thousands of farmers could not repay loans and lost their farms; some farmers organised to stop foreclosure auctions."] },
    { h: "Agriculture: the environmental crisis", p: ["In the 1910s–20s farmers had ploughed up the grassland of the **Great Plains** to grow wheat. In the 1930s a long **drought** struck. With no grass roots to hold it, the dry topsoil blew away in huge dust storms. Hundreds of thousands of families, nicknamed **'Okies'**, packed their belongings into old cars and headed west to **California**, where they found low-paid seasonal work and hostility."],
      v: { t: "map", title: "The Dust Bowl and the trek west", base: "us", groups: [{ name: "Worst-hit Dust Bowl states", countries: ["Oklahoma", "Kansas", "Texas", "Colorado", "New Mexico"], c: "o" }, { name: "California", countries: ["California"], c: "g" }], arrows: [{ pts: [[-97.5, 35.5], [-108, 35.2], [-119.4, 36.7]], c: "k", label: "The 'Okies' head west" }], note: "Simplified map" } },
    { h: "Industry", p: ["Industrial production fell by nearly **half** between 1929 and 1932. Steel, car and construction industries collapsed. Businesses closed or cut wages and hours. By 1933 almost **13 million** Americans were unemployed: about one in four workers."],
      v: { t: "stats", items: [["≈ 50%", "fall in industrial production, 1929–32"], ["38 cents", "price of a bushel of wheat in 1932"], ["≈ 12.8 million", "unemployed in 1933 (24.9%)"]] } }
  ],
  do: [
    { t: "order", title: "How the Dust Bowl happened", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Grassland ploughed up for wheat", "Long drought in the 1930s", "Dry topsoil has nothing to hold it", "Strong winds create dust storms", "Farms ruined; families migrate west"] },
    { t: "write", title: "Human or natural?", how: "Weigh it up.", prompt: "Was the Dust Bowl a natural disaster or a human-made one? Explain your view.", starters: ["Natural factors included…", "Human factors included…", "Overall…"] }
  ],
  check: [
    { q: "What caused the Dust Bowl?", o: ["Floods", "Drought plus over-ploughing of the Great Plains", "Earthquakes", "Industrial pollution"], a: 1, why: "Topsoil blew away." },
    { q: "Who were the 'Okies'?", o: ["Gangsters", "Farming families who migrated west", "Bankers", "Native Americans"], a: 1, why: "Many went to California." },
    { q: "By how much did industrial production fall from 1929 to 1932?", o: ["About 10%", "About half", "About 90%", "It rose"], a: 1, why: "Factories closed across the country." },
    { q: "How many were unemployed in 1933, according to the book?", o: ["1.5 million", "About 12.8 million", "25 million", "500,000"], a: 1, why: "24.9% of workers." }
  ],
  exam: { type: "feat", q: "Describe two features of the impact of the Great Depression on American farmers.",
    model: ["One feature was the collapse of farm prices. By 1932 wheat sold for about 38 cents a bushel, less than it cost to grow, so farm incomes halved and many farmers lost their farms when they could not repay their loans.", "Another feature was the Dust Bowl. In the 1930s drought and over-ploughing of the Great Plains caused huge dust storms in states like Oklahoma and Kansas, and hundreds of thousands of families, the 'Okies', migrated to California looking for work."] },
  review: { discuss: ["Who was to blame for the Dust Bowl?", "Essential question: can people cause natural disasters?"] }
},
{
  id: "usa-3-4", book: "usa", ch: 3, n: 4, pages: "59–63", mins: 50,
  title: "The impact on people: unemployment, Hoovervilles and the Bonus Marchers",
  eq: "What does a government owe people who have lost everything?",
  objectives: ["Describe the effects of unemployment and homelessness", "Describe Hoovervilles", "Explain the events and significance of the Bonus March (1932)"],
  terms: [["Hooverville", "A shanty town of homeless people, named mockingly after President Hoover."], ["Bonus Marchers", "First World War veterans who marched to Washington in 1932 demanding early payment of a promised bonus."], ["Hobo", "A homeless person travelling in search of work, often by riding freight trains."]],
  hook: { title: "From 3% to 25%", text: ["In 1929 about 1.5 million Americans were unemployed. By 1933 it was almost 13 million: one worker in four. There was little government help: no national unemployment benefit, no pensions."],
    visual: { t: "line", title: "Unemployment in the USA, 1929–41", series: [{ name: "Unemployed", data: [[1929, 1.55], [1933, 12.83], [1935, 10.61], [1937, 7.7], [1938, 10.39], [1941, 5.56]] }], cat: true, unit: "Millions (figures from the student book, p.103)", notes: [[1933, 12.83, "24.9% of workers"]], ask: "When was unemployment highest? What happened in 1938?" } },
  learn: [
    { h: "Unemployment and homelessness", p: ["- Families lost their homes when they could not pay rent or mortgages.\n- Over a million people became **hobos**, riding freight trains in search of work.\n- **Soup kitchens** and breadlines were run by charities.\n- Health suffered; some children were malnourished.\n- **Black Americans** were 'last hired, first fired', and unemployment among them was often double the white rate. In Harlem, people held 'rent parties' to raise money for rent."],
      v: { t: "photo", src: "photo-soupkitchen.jpg", title: "Queuing for free soup", sub: "Unemployed men in Chicago, February 1931", credit: "US National Archives (via Wikimedia Commons)", caption: "Soup kitchens run by charities, churches and even gangsters fed the hungry." } },
    { h: "Hoovervilles", p: ["Homeless people built shanty towns of cardboard, scrap wood and tin on waste ground in almost every city. They were bitterly called **'Hoovervilles'**, blaming President Hoover. Newspapers used as blankets were called 'Hoover blankets'."] },
    { h: "The Bonus Marchers, 1932", p: ["In 1924 Congress had promised First World War veterans a **bonus**, payable in 1945. In summer 1932 about **20,000** desperate veterans, many with their families, marched to Washington to demand it now. They camped in a huge Hooverville by the Anacostia River.", "Congress refused. In July Hoover ordered the army, under **General MacArthur**, to clear them. Troops used tear gas, bayonets and tanks, and burned the camp. Two veterans had already been killed by police. Newsreels of soldiers attacking veterans horrified the nation."],
      v: { t: "timeline", items: [["May–June 1932", "Veterans arrive in Washington"], ["June 1932", "The Senate rejects the bonus bill"], ["28 July 1932", "Police clash with marchers; two veterans killed"], ["28 July 1932", "Army under MacArthur drives out the marchers and burns the camp"], ["Nov 1932", "Hoover loses the election heavily"]] } }
  ],
  do: [
    { t: "write", title: "Newsreel commentary", how: "Write as a 1932 reporter.", prompt: "Write a short radio report on the clearing of the Bonus Army camp. Include at least four facts.", starters: ["Today in Washington…", "The veterans had…", "Troops led by…"] },
    { t: "match", title: "Depression vocabulary", how: "Match each term.", pairs: [["Hooverville", "Shanty town of the homeless"], ["Hoover blanket", "Newspaper used for warmth"], ["Hobo", "Homeless traveller seeking work"], ["Breadline", "Queue for free food"], ["Bonus Marchers", "Veterans demanding early payment"]] }
  ],
  check: [
    { q: "What was a Hooverville?", o: ["A government building", "A shanty town of homeless people", "A type of bank", "A dam"], a: 1, why: "Named to blame Hoover." },
    { q: "What did the Bonus Marchers want?", o: ["Votes for veterans", "Early payment of a promised bonus", "Jobs in the army", "An end to Prohibition"], a: 1, why: "Due in 1945." },
    { q: "Who led the troops that cleared the Bonus Army?", o: ["Roosevelt", "General MacArthur", "Al Capone", "Palmer"], a: 1, why: "Tear gas and tanks were used." },
    { q: "About what share of workers were unemployed in 1933?", o: ["5%", "10%", "About 25%", "50%"], a: 2, why: "24.9%." }
  ],
  exam: { type: "feat", q: "Describe two features of the Bonus March of 1932.",
    model: ["One feature was the veterans' protest. In summer 1932 about 20,000 First World War veterans and their families marched to Washington to demand early payment of a bonus promised for 1945, camping in a large Hooverville by the Anacostia River.", "Another feature was the violent response. After Congress refused the bonus, President Hoover ordered the army under General MacArthur to clear the camp in July 1932; troops used tear gas and bayonets and burned the shacks, which badly damaged Hoover's reputation."] },
  review: { discuss: ["Why was the Bonus March so damaging to Hoover?", "Essential question: what does a government owe people who have lost everything?"] }
},
{
  id: "usa-3-5", book: "usa", ch: 3, n: 5, pages: "64–70", mins: 55,
  title: "Hoover's reaction to the Great Depression",
  eq: "Is doing a little worse than doing nothing?",
  objectives: ["Explain Hoover's beliefs: rugged individualism and volunteerism", "Describe the actions Hoover took", "Explain why he lost the 1932 election"],
  terms: [["Rugged individualism", "The belief that people should succeed through their own efforts, not government help."], ["Volunteerism", "Hoover's idea that businesses, charities and local communities should voluntarily help people, not the federal government."], ["RFC", "Reconstruction Finance Corporation (1932): lent government money to banks and businesses."]],
  hook: { title: "'Prosperity is just around the corner'", text: ["President Herbert Hoover kept assuring Americans that recovery was coming soon. Years passed, and things got worse. Was Hoover heartless, or simply trapped by his beliefs?"],
    visual2: { t: "photo", src: "photo-bonusarmy.jpg", title: "The Bonus Army camp burns", sub: "Anacostia Flats, Washington DC, July 1932", credit: "US National Archives (via Wikimedia Commons)", caption: "Troops cleared the veterans' camp; the Capitol can be seen behind. Many Americans blamed Hoover." },
    visual: { t: "profile", name: "Herbert Hoover", dates: "1874–1964", role: "President, 1929–33 (Republican)", facts: ["Self-made millionaire mining engineer", "Organised famous food aid to Europe in WWI", "Believed in rugged individualism and limited government", "Lost the 1932 election in a landslide"] } },
  learn: [
    { h: "Hoover's beliefs", p: ["Hoover believed in **rugged individualism**: Americans should stand on their own feet. He feared that direct government handouts (relief) would make people lazy and dependent, and would be too expensive. Instead he favoured **volunteerism**: businesses, charities and local and state governments should help."] },
    { h: "What did Hoover do?", v: { t: "compare", cols: [{ h: "Intervention (more than people realise)", items: ["Asked business leaders not to cut wages (1929)", "Tax cuts (1929)", "Federal Farm Board to buy surplus crops", "**Reconstruction Finance Corporation** (1932): $2 billion of loans to banks and businesses", "$300 million to states for relief (1932)", "Public works such as the Hoover (Boulder) Dam"] }, { h: "Limits and mistakes", items: ["No direct federal relief for the unemployed", "**Hawley–Smoot Tariff** (1930) worsened trade", "Loans went to banks, not people: 'help for the rich'", "Constant optimism seemed out of touch", "The Bonus Army disaster (1932)"] }] },
      v2: {"t": "photo", "src": "lp/scene-30.jpg", "title": "Building the Hoover Dam, 1934", "sub": "Intake towers under construction, begun in 1931", "credit": "National Archives", "lic": "Public domain"} },
    { h: "The 1932 election", p: ["Hoover faced the Democrat **Franklin D. Roosevelt**, who promised a **'New Deal'** for the American people. Hoover's reputation was destroyed by the Depression, Hoovervilles and the Bonus Army. Roosevelt won a landslide: **472 electoral votes to 59**, winning 42 of the 48 states."],
      v: { t: "donut", title: "1932 presidential election: electoral votes", data: [["Roosevelt (Democrat)", 472, "#1f4fa8"], ["Hoover (Republican)", 59, "#c8102e"]], center: "531", centerLabel: "electoral votes", pct: true } }
  ],
  do: [
    { t: "sort", title: "Did Hoover act?", how: "Sort Hoover's actions.", buckets: ["Helped", "Made things worse or didn't help enough"],
      items: [["Reconstruction Finance Corporation", 0], ["Hawley–Smoot Tariff", 1], ["Hoover Dam", 0], ["Refusing direct relief to the unemployed", 1], ["Clearing the Bonus Army", 1], ["$300 million to states for relief", 0]] },
    { t: "write", title: "Judge Hoover", how: "Be fair and balanced.", prompt: "Was Hoover's response to the Depression a failure? Give evidence on both sides.", starters: ["Hoover did more than people think, for example…", "However…", "Overall…"] }
  ],
  check: [
    { q: "What was 'rugged individualism'?", o: ["Government help for all", "People succeeding through their own efforts", "A type of tariff", "A New Deal agency"], a: 1, why: "Hoover's core belief." },
    { q: "What did the RFC (1932) do?", o: ["Gave money directly to the unemployed", "Lent money to banks and businesses", "Built Hoovervilles", "Ended Prohibition"], a: 1, why: "$2 billion in loans." },
    { q: "Which Hoover policy made trade worse?", o: ["The RFC", "The Hawley–Smoot Tariff", "The Hoover Dam", "Tax cuts"], a: 1, why: "Other countries retaliated." },
    { q: "What was the result of the 1932 election?", o: ["Hoover won", "Roosevelt won a landslide", "A tie", "It was cancelled"], a: 1, why: "472 electoral votes to 59." }
  ],
  exam: { type: "int", q: "Extract C suggests that the Wall Street Crash destroyed the overall confidence in the country. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
    extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "The Crash did more than ruin investors. It shattered the faith on which the whole boom had rested: the belief that prosperity was permanent. Shoppers stopped buying, businessmen stopped investing and bankers stopped lending. Fear spread from Wall Street to every Main Street in America." },
    model: ["I mainly agree. The Crash destroyed confidence and this was a key reason the downturn became the Great Depression, although deeper economic weaknesses also mattered.", "Extract C is supported by the evidence. After Black Tuesday, 29 October 1929, people who had lost money stopped spending, businesses cut production and investment, and runs on banks led to thousands of bank failures, which destroyed people's trust in banks.", "However, the loss of confidence was not the only problem. The economy already had serious weaknesses: over-production, under-consumption because wealth was so unequal, and a weak banking system. The Hawley–Smoot Tariff of 1930 also made things worse by cutting exports.", "Overall, I agree that the Crash destroyed confidence across the country, but it did so because the boom had been built on weak foundations. The loss of confidence turned an economic downturn into a depression."] },
  review: { discuss: ["Was Hoover unlucky, or did he deserve to lose?", "Essential question: is doing a little worse than doing nothing?"], task: "This is the book's own Part (c) exam question (pp. 69–70). Use its guidance to plan and write the full answer." }
}
]);
