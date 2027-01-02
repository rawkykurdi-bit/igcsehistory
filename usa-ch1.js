/* USA · Chapter 1 · The Roaring Twenties (book pp. 2–26) */
addLessons([
{
  id: "usa-1-1", book: "usa", ch: 1, n: 1, pages: "3–7", mins: 50,
  title: "The USA in 1918 and the economic benefits of the First World War",
  eq: "Can a war make a country rich?",
  objectives: ["Describe the USA in 1918: its people, government and attitudes", "Explain how the First World War benefited the US economy", "Understand the Republican policies of the 1920s"],
  terms: [["Isolationism", "Keeping out of the affairs of other countries, especially Europe."], ["Laissez-faire", "The government leaving business alone, with few rules or controls."], ["Tariff", "A tax on imported goods, to protect home industries."], ["Creditor", "A country or person that is owed money."]],
  hook: { title: "A nation of immigrants", text: ["In 1920 the USA had about 106 million people. Millions had arrived from Europe in the previous 40 years, through ports such as New York. It was rich in land, coal, oil and timber. And the First World War, which had ruined Europe, had made the USA the world's leading economic power."],
    visual: {"t": "photo", "src": "lp/scene-22.jpg", "title": "The Statue of Liberty, New York", "sub": "For millions of immigrants, the first sight of America", "credit": "William Warby", "lic": "CC BY 2.0"} },
  learn: [
    { h: "The USA in 1918", p: ["The USA was a **federal** country: each state had its own government, while the federal government in Washington, D.C. dealt with national matters. Power was shared between the **President**, **Congress** (the Senate and the House of Representatives) and the **Supreme Court**.", "Most people were white Anglo-Saxon Protestants (**WASPs**), but there were millions of Catholics, Jews, Black Americans and recent immigrants from Italy, Eastern Europe and elsewhere. Tensions between these groups would shape the 1920s."],
      v: { t: "pyramid", title: "How the USA was governed", levels: [["President", "head of the government; can veto laws"], ["Congress", "Senate and House of Representatives make laws"], ["Supreme Court", "decides if laws are constitutional"], ["48 states", "own governments, laws and taxes"]] } },
    { h: "Economic benefits of the First World War", p: ["- The USA joined the war only in **1917**, so it suffered far fewer losses than Europe.\n- It **sold** food, weapons and raw materials to the Allies, and **lent** them billions of dollars: it became the world's biggest **creditor**.\n- While European factories made weapons, US firms **took over export markets** in Latin America and Asia.\n- The war boosted new industries such as **chemicals**: US firms took over German patents.\n- Industry became more efficient and mechanised."],
      v: { t: "web", title: "How the war helped the US economy", center: "The USA in 1919: world's leading economy", nodes: [["Late entry", "joined only in 1917"], ["Selling to the Allies", "food, arms, materials"], ["Loans", "the Allies owed the USA billions"], ["New markets", "Latin America, Asia"], ["New industries", "chemicals, plastics"]] } },
    { h: "Republican policies in the 1920s", p: ["Three Republican presidents (Harding, Coolidge and Hoover) ran the USA from 1921 to 1933. They believed in:", "- **Laissez-faire**: let business do its job with few controls.\n- **Low taxes**, especially for the rich, to encourage investment.\n- **Tariffs** (e.g. the Fordney–McCumber Tariff, 1922) to protect US industry from foreign competition.\n- **Isolationism**: the USA refused to join the League of Nations.", "President Coolidge summed it up: 'The chief business of the American people is business.'"] }
  ],
  do: [
    { t: "sort", title: "War benefits", how: "Sort the statements.", buckets: ["A benefit of the war", "A Republican policy"],
      items: [["Took over Germany's chemical patents", 0], ["Low taxes for the rich", 1], ["Allies owed the USA billions", 0], ["The Fordney–McCumber Tariff", 1], ["New export markets in Latin America", 0], ["Refusing to join the League of Nations", 1], ["Laissez-faire", 1]] },
    { t: "write", title: "Explain the link", how: "Connect causes.", prompt: "Explain how the First World War helped the US economy. Give two developed points.", starters: ["One way was…", "This meant that…", "Another way was…"] }
  ],
  check: [
    { q: "When did the USA enter the First World War?", o: ["1914", "1915", "1917", "1918"], a: 2, why: "Late entry meant fewer losses." },
    { q: "What does laissez-faire mean?", o: ["Strict government controls", "The government leaving business alone", "High taxes", "Joining the League"], a: 1, why: "The Republicans' approach." },
    { q: "What was a tariff?", o: ["A tax on imported goods", "A loan", "A type of share", "A federal law on alcohol"], a: 0, why: "To protect US industry." },
    { q: "Who said 'The chief business of the American people is business'?", o: ["Hoover", "Coolidge", "Roosevelt", "Ford"], a: 1, why: "President Calvin Coolidge." }
  ],
  exam: { type: "feat", q: "Describe two features of the economic effects of the First World War on the USA.",
    model: ["One feature was that the USA became the world's leading creditor. During the war it lent billions of dollars to the Allies, such as Britain and France, so after the war these countries owed the USA large sums.", "Another feature was the growth of new markets and industries. While European factories were busy making weapons, US companies took over export markets in Latin America and Asia, and the chemical industry grew after US firms took over German patents."] },
  review: { discuss: ["Was the USA's wealth in 1919 earned or lucky?", "Who might be left out of the USA's prosperity?", "Essential question: can a war make a country rich?"] }
},
{
  id: "usa-1-2", book: "usa", ch: 1, n: 2, pages: "8–12", mins: 55,
  title: "The boom: Ford, mass production and consumerism",
  eq: "Does buying more make people happier?",
  objectives: ["Explain how Henry Ford's mass production worked", "Explain the roles of hire purchase, advertising and consumerism", "Explain the popularity of the stock market"],
  terms: [["Mass production", "Making huge numbers of identical goods quickly and cheaply, often on an assembly line."], ["Hire purchase", "Buying goods by paying in instalments: 'buy now, pay later'."], ["Consumerism", "A way of life centred on buying goods."], ["Buying on the margin", "Buying shares with a small deposit and borrowing the rest."]],
  hook: { title: "'Any colour… so long as it is black'", text: ["In 1908 a Model T Ford took over 12 hours to build and cost $850. By 1925 one rolled off the line every few seconds, and it cost under $300. Henry Ford had changed the way the world made things."],
    visual: { t: "profile", name: "Henry Ford", dates: "1863–1947", role: "Car manufacturer", facts: ["Introduced the moving assembly line in 1913", "Model T: over 15 million sold by 1927", "Paid workers $5 a day (1914): double the usual wage", "Fiercely opposed trade unions"], verdict: "His methods made cars affordable for ordinary families." } },
  learn: [
    { h: "Ford and mass production", p: ["Ford's **moving assembly line** brought the car to the worker: each worker did one simple task again and again. Building a car fell from **12.5 hours to about 1.5 hours**. Cheaper production meant cheaper cars, so more people could buy them. Ford paid **$5 a day** to keep workers despite the boring, exhausting work."],
      v: { t: "bars", title: "The falling price of a Model T Ford", data: [["1908", 850], ["1916", 360], ["1925", 290]], unit: "US dollars", ask: "Why did the price fall so much?" },
      v2: { t: "photo", src: "photo-ford.jpg", title: "The moving assembly line", sub: "Ford's Highland Park factory, Michigan, 1913", credit: "Library of Congress (via Wikimedia Commons)", caption: "Each worker stayed in one place and did one small job as the parts moved past." } },
    { h: "The motor industry's knock-on effects", p: ["The car industry created millions of jobs in other industries: **steel, rubber, glass, oil**, road-building, petrol stations, motels and roadside restaurants. Suburbs grew because people could drive to work. By 1929 there were about **23 million cars** on US roads."] },
    { h: "Consumerism: hire purchase and advertising", p: ["- **Electricity** reached most town homes, so families bought new goods: radios, fridges, washing machines, vacuum cleaners.\n- **Hire purchase** ('buy now, pay later') let people buy goods they could not afford outright.\n- **Advertising**, on billboards, in magazines and on the radio, persuaded people they needed the latest products.\n- Mail-order catalogues and chain stores brought goods to every town."],
      v: { t: "web", title: "Why did the boom happen?", center: "The 1920s boom", nodes: [["Mass production", "cheap goods"], ["New industries", "cars, electrical goods"], ["Hire purchase", "buy now, pay later"], ["Advertising", "creating demand"], ["Republican policies", "low taxes, tariffs"], ["Confidence", "everyone expected growth"]] } },
    { h: "The stock market", p: ["Millions of Americans bought **shares**, hoping their value would rise. Many bought **on the margin**, borrowing most of the money. Share prices rose and rose: the Dow Jones index more than tripled between 1924 and 1929. It seemed everyone could get rich. In reality much of the rise was **speculation**: buying shares just to sell them for a profit."] }
  ],
  do: [
    { t: "order", title: "The chain of the boom", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Ford introduces the moving assembly line", "Cars become much cheaper", "Millions of families buy cars", "Steel, rubber, glass and oil industries grow", "More jobs and wages to spend on more goods"] },
    { t: "match", title: "Key terms", how: "Match each term to its meaning.", pairs: [["Mass production", "Making many identical goods quickly and cheaply"], ["Hire purchase", "Paying in instalments"], ["Consumerism", "A way of life centred on buying"], ["Speculation", "Buying shares to sell quickly for profit"], ["Buying on the margin", "Buying shares mostly with borrowed money"]] }
  ],
  check: [
    { q: "When did Ford introduce the moving assembly line?", o: ["1908", "1913", "1920", "1929"], a: 1, why: "At his Highland Park factory." },
    { q: "What did 'hire purchase' allow?", o: ["Hiring workers cheaply", "Buying goods in instalments", "Buying shares abroad", "Renting houses"], a: 1, why: "'Buy now, pay later'." },
    { q: "Which industries grew because of the car?", o: ["Coal and textiles", "Steel, rubber, glass and oil", "Fishing and farming", "Shipbuilding only"], a: 1, why: "The car had huge knock-on effects." },
    { q: "What was 'buying on the margin'?", o: ["Buying goods at a discount", "Buying shares with borrowed money", "Selling shares", "Buying land"], a: 1, why: "Very risky if prices fell." }
  ],
  exam: { type: "feat", q: "Describe two features of the methods Henry Ford used to produce cars in the 1920s.",
    model: ["One feature was the moving assembly line. Introduced in 1913, it brought the car to the workers, each of whom did one simple task. This cut the time to build a Model T from about 12.5 hours to about 1.5 hours.", "Another feature was high wages to keep workers. Ford paid $5 a day in 1914, about twice the usual rate, because the repetitive work on the line led many workers to quit. This also meant his workers could afford to buy cars themselves."] },
  review: { discuss: ["Was the boom built on real wealth or on credit and confidence?", "Who might be left behind in a consumer boom?", "Essential question: does buying more make people happier?"] }
},
{
  id: "usa-1-3", book: "usa", ch: 1, n: 3, pages: "13–14", mins: 45,
  title: "The leisure industry: cinema, jazz, sport, radio and motoring",
  eq: "Why were the 1920s called 'Roaring'?",
  objectives: ["Describe the growth of cinema, jazz, dancing, sport and radio", "Explain why the leisure industry boomed", "Explain why some Americans disapproved"],
  terms: [["Jazz", "Music that grew from African-American traditions, with improvisation and strong rhythms."], ["Talkies", "Films with recorded sound; the first was The Jazz Singer (1927)."], ["Speakeasy", "An illegal bar during Prohibition."]],
  hook: { title: "The Jazz Age", text: ["More money, more free time, cars, radios and cinemas: in the 1920s many Americans had more fun than ever before. The writer F. Scott Fitzgerald called it 'the Jazz Age'."],
    visual: {"t": "photo", "src": "lp/scene-23.jpg", "title": "King Oliver's jazz band", "sub": "Jazz spread from New Orleans to Chicago, New York and the radio", "credit": "Dave Stuart", "lic": "Public domain"} },
  learn: [
    { h: "Cinema", p: ["Hollywood became the centre of the world film industry. Stars such as **Charlie Chaplin**, **Rudolph Valentino** and **Clara Bow** became celebrities. The first 'talkie', ***The Jazz Singer***, appeared in **1927**. By 1930 around **100 million cinema tickets** were sold every week."],
      v: {"t": "photo", "src": "lp/scene-24.jpg", "title": "'The Jazz Singer' (1927)", "sub": "A cinema handbill for the first feature-length 'talkie'", "credit": "Douglass Theatre, Macon", "lic": "No known restrictions"} },
    { h: "Jazz and dancing", p: ["Jazz came from Black American musicians in New Orleans and spread north to Chicago and New York's **Harlem**. Stars included **Louis Armstrong** and **Duke Ellington**. Young people danced the **Charleston** in clubs and speakeasies. Older and more conservative Americans thought jazz and dancing were immoral."] },
    { h: "Sport, radio and motoring", p: ["- **Sport**: huge crowds watched baseball (**Babe Ruth**), boxing (Jack Dempsey) and American football.\n- **Radio**: the first commercial station began in 1920; by 1929 about 10 million homes had a radio. Radio spread music, sport, news and advertising.\n- **Motoring**: cars let families visit the countryside, beaches and national parks, and young people escape their parents."],
      v: { t: "stats", items: [["≈ 100 million", "cinema tickets a week by 1930"], ["≈ 10 million", "homes with a radio by 1929"], ["≈ 23 million", "cars on the roads by 1929"]] } },
    { h: "Why did leisure boom?", p: ["More **wages** and **free time** (many workers had Saturday afternoons off), new **technology** (radio, cinema, cars), **advertising**, and a mood of fun after the war."] }
  ],
  do: [
    { t: "match", title: "Who's who?", how: "Match each name to their fame.", pairs: [["Charlie Chaplin", "Silent film comedian"], ["Louis Armstrong", "Jazz trumpeter"], ["Babe Ruth", "Baseball star"], ["Clara Bow", "Film star, the 'It girl'"], ["The Jazz Singer", "The first talkie (1927)"]] },
    { t: "write", title: "Exam practice: features", how: "Two features, with detail.", prompt: "Describe two features of the leisure industry in the 1920s. (This is the book's own exam guidance question, p.25.)", starters: ["One feature was…", "For example…", "Another feature was…"] }
  ],
  check: [
    { q: "What was the first 'talkie'?", o: ["Gone with the Wind", "The Jazz Singer", "Modern Times", "King Kong"], a: 1, why: "1927." },
    { q: "Where did jazz grow from?", o: ["European classical music", "African-American musical traditions", "Hollywood", "Radio advertising"], a: 1, why: "New Orleans, then Chicago and Harlem." },
    { q: "About how many cinema tickets were sold each week by 1930?", o: ["1 million", "10 million", "100 million", "1 billion"], a: 2, why: "Cinema was hugely popular." },
    { q: "Which was a famous dance of the 1920s?", o: ["The waltz", "The Charleston", "The tango", "The twist"], a: 1, why: "Danced in clubs and speakeasies." }
  ],
  exam: { type: "feat", q: "Describe two features of the leisure industry in the 1920s.",
    model: ["One feature was the popularity of the cinema. Hollywood produced films with stars such as Charlie Chaplin and Rudolph Valentino, and in 1927 The Jazz Singer became the first talkie. By 1930 around 100 million cinema tickets were sold each week.", "Another feature was jazz and dancing. Jazz, developed by Black American musicians like Louis Armstrong, spread from New Orleans to cities such as Chicago and New York, and young people danced the Charleston in clubs and speakeasies."] },
  review: { discuss: ["Did everyone share in the fun of the Roaring Twenties?", "Why might older Americans disapprove of jazz and cinema?", "Essential question: why were the 1920s called 'Roaring'?"], task: "Use the book's Exam guidance (pp. 25–26) to peer-mark your 'two features' answers." }
},
{
  id: "usa-1-4", book: "usa", ch: 1, n: 4, pages: "15–18", mins: 45,
  title: "The changing position of women and the flappers",
  eq: "How much does a vote change a woman's life?",
  objectives: ["Describe changes in women's lives in the 1920s", "Describe the flappers", "Explain the limits of change for women"],
  terms: [["Flapper", "A young, fashionable woman of the 1920s who challenged traditional rules of behaviour."], ["19th Amendment", "1920 change to the Constitution giving women the right to vote."], ["Suffrage", "The right to vote."]],
  hook: { title: "Short hair, short skirts", text: ["Flappers cut their hair short, wore shorter skirts and make-up, smoked and drank in public, drove cars and danced the Charleston. Their mothers were shocked. But were flappers typical of American women?"],
    visual: { t: "compare", title: "Before and after", cols: [{ h: "1900s woman", items: ["Long skirts, long hair", "Chaperoned when meeting men", "No vote", "Expected to marry and stay at home"] }, { h: "1920s flapper", items: ["Short skirts, bobbed hair, make-up", "Went out without a chaperone", "Vote from 1920", "Some worked before marriage"] }] } },
  learn: [
    { h: "Improvements for women", p: ["- **Political**: the **19th Amendment (1920)** gave women the vote. A few women were elected to Congress and became state governors.\n- **Work**: during the war women had done 'men's jobs'. In the 1920s the number of working women rose from about **8 million to over 10 million**, especially as typists, telephonists and shop assistants.\n- **Home**: electrical goods such as vacuum cleaners and washing machines reduced housework for those who could afford them.\n- **Social**: more freedom in dress, behaviour and leisure; divorce became easier in some states."],
      v: { t: "bars", title: "Women in paid work", data: [["1920", 8.3], ["1929", 10.6]], unit: "Millions (approximate)" } },
    { h: "Limitations", p: ["- Most women still earned **less than men** and were kept out of top jobs.\n- Most women in work were **single**; married women were expected to stay at home.\n- **Flappers** were mainly young, middle-class, city women: rural and poor women saw little change.\n- **Black women** and immigrant women faced extra discrimination.\n- Conservative groups, such as the Anti-Flirt League, campaigned against flappers' behaviour."],
      v: { t: "web", title: "Who changed, and who didn't?", center: "Women in the 1920s", nodes: [["Young, urban, middle class", "most change"], ["Rural women", "little change"], ["Working-class women", "low-paid jobs"], ["Black women", "double discrimination"], ["Married women", "still expected at home"]] } }
  ],
  do: [
    { t: "sort", title: "Change or continuity?", how: "Sort the evidence.", buckets: ["Change", "Continuity"],
      items: [["Women gained the vote in 1920", 0], ["Women still paid less than men", 1], ["Flappers smoked and drank in public", 0], ["Rural women's lives barely changed", 1], ["More women worked as typists and telephonists", 0], ["Married women expected to stay at home", 1]] },
    { t: "write", title: "Typical or not?", how: "Weigh it up.", prompt: "How typical were the flappers of American women in the 1920s?", starters: ["Flappers were…", "However, most women…", "Overall…"] }
  ],
  check: [
    { q: "What did the 19th Amendment (1920) do?", o: ["Banned alcohol", "Gave women the vote", "Limited immigration", "Ended slavery"], a: 1, why: "Women's suffrage." },
    { q: "Who were the flappers mostly?", o: ["Rural women", "Young, middle-class, urban women", "Elderly women", "Black women in the South"], a: 1, why: "Their lifestyle was not typical." },
    { q: "Which jobs grew for women in the 1920s?", o: ["Miners", "Typists and telephonists", "Senators", "Factory managers"], a: 1, why: "Mostly low-paid office work." },
    { q: "Which was a limitation for women?", o: ["They could not vote", "They earned less than men", "They could not drive", "They could not go to the cinema"], a: 1, why: "The pay gap remained." }
  ],
  exam: { type: "int", q: "Extract C suggests that the lives of American women were transformed in the 1920s. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
    extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "The 1920s set American women free. They voted for the first time, they poured into offices and shops, and the flapper, with her bobbed hair and her cigarette, announced to the world that the old rules no longer applied. A daughter of 1925 lived a life her grandmother could scarcely have imagined." },
    model: ["I partly agree. Some women's lives changed greatly, but for most the 1920s brought limited change.", "Extract C is right that women gained new political rights and opportunities. The 19th Amendment of 1920 gave women the vote, and the number of working women rose from about 8 to over 10 million, many as typists and shop assistants. Flappers with bobbed hair, make-up and short skirts challenged traditional rules.", "However, the extract exaggerates. Flappers were mainly young, middle-class women in cities; rural and poor women saw little change. Women still earned less than men, married women were expected to stay at home, and Black women faced both racism and sexism.", "Overall, I agree only to a limited extent. The 1920s transformed the lives of some young urban women, but 'set American women free' is too strong a description of most women's experience."] },
  review: { discuss: ["Was the vote or the job more important for women's independence?", "Essential question: how much does a vote change a woman's life?"] }
},
{
  id: "usa-1-5", book: "usa", ch: 1, n: 5, pages: "19–26", mins: 50,
  title: "Problems in farming and the decline of older industries",
  eq: "Who gets left behind in a boom?",
  objectives: ["Explain why farming was in trouble in the 1920s", "Explain the decline of older industries", "Describe the unequal distribution of wealth"],
  terms: [["Over-production", "Producing more than people want to buy, so prices fall."], ["Mechanisation", "Using machines instead of human or animal labour."], ["Foreclosure", "When a bank takes back a farm or house because the loan is not repaid."]],
  hook: { title: "Not everyone roared", text: ["In 1929, while share prices soared, about 60% of American families earned less than $2,000 a year, the amount thought necessary for a basic standard of living. Farmers, miners and textile workers saw little of the boom."],
    visual: { t: "donut", title: "Who had the wealth? (USA, late 1920s)", data: [["Richest 5% of people", 33], ["Everyone else (95%)", 67]], center: "1/3", centerLabel: "of income to the richest 5%", pct: true, caption: "Approximate share of national income." } },
  learn: [
    { h: "Problems in farming", p: ["- **End of war demand**: Europe stopped buying so much US food after 1918.\n- **Over-production**: farmers grew more and more food, so **prices fell**: wheat fell from about $2 a bushel in 1919 to about $1 in 1923.\n- **Mechanisation**: tractors and combine harvesters increased output but cost money; many farmers borrowed to buy them.\n- **Competition** from Canadian and Argentinian wheat.\n- **Tariffs**: other countries put tariffs on US food in revenge.\n- Prohibition reduced demand for grain used in alcohol.", "Many farmers fell into debt; thousands lost their farms to the banks (**foreclosure**)."],
      v: {"t": "photo", "src": "lp/scene-25.jpg", "title": "Harvesting wheat, 1920s", "sub": "Farmers grew more and more, so prices fell and debts rose", "credit": "Steve Shook", "lic": "CC BY 2.0"} },
    { h: "The decline of older industries", p: ["- **Coal**: oil, gas and electricity replaced coal; mines closed and wages were cut.\n- **Textiles**: new artificial fibres like rayon and the move of mills to the low-wage South hit northern textile towns.\n- **Railways**: cars and lorries took passengers and goods."] },
    { h: "Other groups left out", p: ["- **Black Americans** in the South worked as poor sharecroppers or labourers.\n- **Native Americans** lived in great poverty on reservations.\n- **Recent immigrants** often had low-paid, unskilled jobs.", "The uneven spread of wealth meant many Americans could not afford the goods being produced: a problem that helped cause the Depression."],
      v: { t: "compare", title: "Two Americas", cols: [{ h: "Boom", items: ["Car, electrical and chemical industries", "Construction and advertising", "Stock market investors", "City middle classes"] }, { h: "Bust", items: ["Farmers", "Coal miners", "Textile workers", "Black Americans in the South", "Native Americans"] }] } }
  ],
  do: [
    { t: "sort", title: "Boom or bust?", how: "Sort the groups.", buckets: ["Did well in the 1920s", "Struggled in the 1920s"],
      items: [["Car workers in Detroit", 0], ["Wheat farmers in Kansas", 1], ["Coal miners", 1], ["Advertising executives", 0], ["Textile workers in New England", 1], ["Stock market investors", 0], ["Black sharecroppers", 1]] },
    { t: "rank", title: "Why were farmers in trouble?", how: "Rank the causes.", items: ["End of wartime demand", "Over-production", "Mechanisation and debt", "Foreign competition", "Tariffs abroad"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "What is over-production?", o: ["Making too little", "Producing more than people buy, so prices fall", "Working too long", "Exporting too much"], a: 1, why: "It hit farmers hard." },
    { q: "Why did the coal industry decline?", o: ["Too many miners", "Competition from oil, gas and electricity", "Prohibition", "The stock market"], a: 1, why: "New fuels replaced coal." },
    { q: "About what share of national income went to the richest 5%?", o: ["5%", "About a third", "Half", "Three-quarters"], a: 1, why: "Wealth was very unequal." },
    { q: "What is foreclosure?", o: ["Closing a factory", "A bank taking back a farm or house", "A type of tariff", "Ending a strike"], a: 1, why: "Thousands of farmers lost their land." }
  ],
  exam: { type: "feat", q: "Describe two features of the problems facing American farmers in the 1920s.",
    model: ["One feature was over-production. Farmers grew more food than could be sold, especially after European demand fell at the end of the First World War, so prices collapsed: wheat fell from about $2 a bushel in 1919 to about $1 by 1923.", "Another feature was debt. Many farmers borrowed money to buy tractors and other machines, but with falling prices they could not repay their loans, so thousands had their farms taken back by banks."] },
  review: { discuss: ["Was the boom a myth?", "How might the problems of farmers and the poor matter for the future of the economy?", "Essential question: who gets left behind in a boom?"] }
}
]);
