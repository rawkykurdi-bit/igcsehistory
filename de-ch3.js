/* Germany · Chapter 3 · The rise of Hitler and the Nazis to January 1933 (book pp. 39–59) */
addLessons([
{
  id: "de-3-1", book: "germany", ch: 3, n: 1, pages: "40–42", mins: 50,
  title: "Hitler and the German Workers' Party, 1919–22",
  eq: "How does a nobody become a leader?",
  objectives: ["Describe Hitler's early life and how he joined the German Workers' Party", "Describe the changes Hitler made to the party in 1920–22", "Explain what the Nazis stood for"],
  terms: [["DAP", "German Workers' Party, founded by Anton Drexler in 1919."], ["Lebensraum", "'Living space': Hitler's idea that Germany must conquer land in eastern Europe, especially the USSR, for the German people."], ["NSDAP", "National Socialist German Workers' Party: the Nazi Party, renamed in 1920."], ["25-Point Programme", "The party's aims, published in February 1920."], ["SA", "Sturmabteilung ('storm troopers' or 'Brownshirts'): the Nazis' private army, set up in 1921."], ["Führer", "'Leader'. Hitler became party leader in July 1921."]],
  hook: { title: "A failed artist in a Munich beer hall", text: ["In September 1919 the army sent a former corporal to spy on a tiny political group meeting in a Munich beer hall. It had only a few dozen members. He joined it instead. His name was Adolf Hitler."],
    visual: { t: "profile", name: "Adolf Hitler", dates: "1889–1945", role: "Leader of the Nazi Party from 1921", facts: ["Born in Austria; twice rejected by the Vienna Academy of Fine Arts", "Served in the German army in WWI; awarded the Iron Cross", "Bitter about defeat and Versailles; strongly antisemitic", "A powerful, emotional public speaker"], verdict: "His speaking skill turned a tiny party into a national movement." } },
  learn: [
    { h: "Hitler joins the German Workers' Party", p: ["The **German Workers' Party (DAP)** was founded by **Anton Drexler** in 1919. It was nationalist, anti-communist and antisemitic. Hitler joined in September 1919 and soon became its star **speaker**: crowds came to hear him attack Versailles, the 'November Criminals' and the Jews."] },
    { h: "Changes to the party, 1920–22", p: ["- **February 1920**: the **25-Point Programme** was published, and the party was renamed the **National Socialist German Workers' Party (NSDAP)**: the Nazis.\n- The **swastika** became the party symbol; the party bought a newspaper, the *Völkischer Beobachter*.\n- **July 1921**: Hitler became party **leader (Führer)**, with total control.\n- **1921**: the **SA** was set up to protect Nazi meetings and attack opponents.\n- Membership rose from a few dozen to thousands."],
      v: { t: "bars", title: "Nazi Party membership (approximate)", data: [["1920", 1100], ["1921", 3300], ["1922", 6000], ["Nov 1923", 55000]], unit: "Members (approximate figures)", ask: "What happened to membership between 1922 and 1923? Why might that be?" } },
    { h: "What did the Nazis believe?", v: { t: "compare", title: "Key points of the 25-Point Programme", cols: [{ h: "Nationalism", items: ["Scrap the Treaty of Versailles", "Unite all German-speakers in a 'Greater Germany'", "Land (**Lebensraum**, living space) for Germans: later aimed at eastern Europe"] }, { h: "Racism", items: ["Only those of 'German blood' could be citizens", "Jews could not be citizens", "Stop immigration of non-Germans"] }, { h: "'Socialism'", items: ["Share in profits of big industry", "Nationalise large businesses", "Help for small shopkeepers and the old"] }, { h: "Strong government", items: ["A strong central government", "Opposition to democracy and communism"] }] },
      p: ["The 'socialist' points attracted some workers but were later quietly dropped when Hitler sought support from big business."] }
  ],
  do: [
    { t: "order", title: "The party's early years", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Drexler founds the German Workers' Party", "Hitler joins the party", "The 25-Point Programme is published", "Hitler becomes party leader", "The SA is set up"] },
    { t: "sort", title: "Who did the programme appeal to?", how: "Sort each promise by the group it was most likely to attract.", buckets: ["Nationalists and ex-soldiers", "Workers", "Small shopkeepers and the middle class"],
      items: [["Scrap the Treaty of Versailles", 0], ["Share in the profits of big industry", 1], ["Protect small shopkeepers from big department stores", 2], ["Unite all German-speakers", 0], ["Nationalise large businesses", 1], ["Help for the old", 2]] }
  ],
  check: [
    { q: "Who founded the German Workers' Party?", o: ["Hitler", "Anton Drexler", "Ernst Röhm", "Joseph Goebbels"], a: 1, why: "Drexler founded the DAP in 1919." },
    { q: "When did Hitler become party leader?", o: ["1919", "July 1921", "1923", "1933"], a: 1, why: "He gained total control of the party." },
    { q: "What was the SA?", o: ["The Nazi newspaper", "The Nazis' private army", "The 25-Point Programme", "The secret police"], a: 1, why: "Set up in 1921 to protect meetings and attack opponents." },
    { q: "What did NSDAP stand for?", o: ["New Socialist German Army Party", "National Socialist German Workers' Party", "National Security Department", "Nationalist Social Democrats"], a: 1, why: "The party was renamed in 1920." }
  ],
  exam: { type: "b", q: "Explain two changes Hitler made to the Nazi Party in the years 1920–22.",
    model: ["One change was to the party's identity and aims. In 1920 the party was renamed the National Socialist German Workers' Party and published the 25-Point Programme, which demanded the scrapping of Versailles and attacked Jews. The swastika became its symbol. This gave the party a clear, recognisable message that attracted nationalists.", "Another change was in leadership and organisation. In July 1921 Hitler became party leader with total control, and in 1921 the SA was set up to protect Nazi meetings and attack opponents. As a result, the party became more disciplined and aggressive, and membership grew to about 6,000 by 1922."] },
  review: { discuss: ["Why might Hitler's speeches have appealed to Germans in 1919–22?", "Why include 'socialist' in the party's name?", "Essential question: how does a nobody become a leader?"] },
  teacher: { learn: "Handle antisemitic content factually and critically; make clear these were Nazi beliefs, not facts." }
},
{
  id: "de-3-2", book: "germany", ch: 3, n: 2, pages: "43–46", mins: 50,
  title: "The Munich Putsch, 1923",
  eq: "Can a failure be a victory in disguise?",
  objectives: ["Explain the causes of the Munich Putsch", "Describe the events of 8–9 November 1923", "Explain the results of the Putsch for Hitler and the Nazis"],
  terms: [["Putsch", "An attempt to seize power by force."], ["Bürgerbräukeller", "The Munich beer hall where the Putsch began."], ["Mein Kampf", "'My Struggle': the book Hitler wrote in prison, setting out his ideas."]],
  hook: { title: "A pistol shot in a beer hall", text: ["On the evening of 8 November 1923, Hitler burst into a packed Munich beer hall where Bavaria's leaders were speaking. He fired a shot into the ceiling and announced: the national revolution has begun!"],
    visual: {"t": "photo", "src": "lp/scene-07.jpg", "title": "The Bürgerbräukeller, Munich", "sub": "A Nazi meeting in the beer hall where Hitler launched the putsch in 1923", "credit": "Heinrich Hoffmann / Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
  learn: [
    { h: "Causes", p: ["- **1923 crisis**: hyperinflation and the Ruhr occupation made the Republic deeply unpopular.\n- **Calling off passive resistance** (September 1923) enraged nationalists.\n- **Bavaria's** right-wing government was hostile to Berlin; Hitler hoped its leaders (Kahr, Lossow, Seisser) would join him.\n- **Mussolini's** March on Rome (1922) showed a nationalist could seize power.\n- Hitler had the SA, the war hero **General Ludendorff**, and 55,000 members by November 1923."] },
    { h: "Events of 8–9 November 1923", v: { t: "timeline", items: [["8 Nov, evening", "Hitler and the SA take over the Bürgerbräukeller and force Kahr, Lossow and Seisser to promise support at gunpoint"], ["8 Nov, night", "The Bavarian leaders are allowed to leave, and they withdraw their support"], ["9 Nov, morning", "Hitler, Ludendorff and about 2,000 Nazis march into central Munich"], ["9 Nov", "Armed police block the march and open fire: **16 Nazis and 4 policemen** are killed; Hitler flees"], ["11 Nov", "Hitler is arrested"]] } },
    { h: "Results", v: { t: "compare", cols: [{ h: "Short-term failure", items: ["The Putsch collapsed in hours", "Hitler arrested; party banned", "Leaders imprisoned"] }, { h: "Long-term gains", items: ["**Trial** (Feb–Apr 1924) gave Hitler national publicity", "Lenient judges: 5-year sentence, released after **9 months**", "Wrote **Mein Kampf** in Landsberg prison", "Decided to win power **legally**, through elections"] }] },
      p: ["Hitler used his trial as a stage, attacking the Republic in speeches reported across Germany. In prison he concluded that the Nazis must win power through the ballot box, even if 'outvoting them takes longer than outshooting them'."] }
  ],
  do: [
    { t: "sort", title: "Causes, events, results", how: "Sort each card.", buckets: ["Cause", "Event", "Result"],
      items: [["Hyperinflation and the Ruhr crisis", 0], ["Hitler fires a shot in the beer hall", 1], ["Hitler writes Mein Kampf", 2], ["Mussolini's March on Rome", 0], ["Police open fire on the marchers", 1], ["Hitler decides to win power legally", 2], ["The trial gives Hitler publicity", 2]] },
    { t: "write", title: "Failure or success?", how: "Weigh it up.", prompt: "Was the Munich Putsch a failure or a success for Hitler? Give evidence for both sides and decide.", starters: ["In the short term it was a failure because…", "However, in the long term…", "Overall, I think…"] }
  ],
  check: [
    { q: "Where did the Munich Putsch begin?", o: ["The Reichstag", "A Munich beer hall", "Landsberg prison", "Nuremberg"], a: 1, why: "The Bürgerbräukeller." },
    { q: "Which war hero marched with Hitler?", o: ["Hindenburg", "Ludendorff", "Röhm", "Stresemann"], a: 1, why: "General Ludendorff supported the Putsch." },
    { q: "How long did Hitler actually spend in prison?", o: ["5 years", "9 months", "2 years", "1 month"], a: 1, why: "He was sentenced to five years but released after nine months." },
    { q: "What did Hitler decide after the Putsch?", o: ["To give up politics", "To win power legally through elections", "To move to Austria", "To join the communists"], a: 1, why: "He switched to a legal strategy." }
  ],
  exam: { type: "b", q: "Explain two results of the Munich Putsch for Hitler and the Nazi Party.",
    model: ["One result was that Hitler gained national publicity. At his trial in 1924 he was allowed to make long speeches attacking the Weimar Republic, which were reported across Germany. The judges were sympathetic and gave him only five years, of which he served nine months, so he emerged as a well-known nationalist leader.", "Another result was a change in tactics. While in Landsberg prison Hitler wrote Mein Kampf and decided that the Nazis must win power legally through elections rather than by force. This led to the reorganisation of the party after 1925 to fight elections."] },
  review: { discuss: ["Why were the judges so lenient?", "Why do you think the Bavarian leaders changed their minds overnight?", "Essential question: can a failure be a victory in disguise?"] }
},
{
  id: "de-3-3", book: "germany", ch: 3, n: 3, pages: "47–49", mins: 45,
  title: "Reorganising the Party: the lean years, 1924–29",
  eq: "What does it take to keep a movement alive when nobody is listening?",
  objectives: ["Describe how Hitler reorganised the Nazi Party in 1924–28", "Explain why support for the Nazis stayed limited in 1924–29"],
  terms: [["Gauleiter", "A Nazi regional party leader."], ["SS", "Schutzstaffel: Hitler's personal bodyguard, set up in 1925, later led by Himmler."], ["Bamberg Conference", "1926 meeting where Hitler asserted his control over the party's policies."]],
  hook: { title: "2.6%", text: ["In the Reichstag election of May 1928 the Nazis won just **2.6%** of the vote and 12 seats. Stresemann's Germany was prosperous and calm. The Nazis seemed finished. But behind the scenes Hitler was building a machine ready for the next crisis."],
    visual: { t: "bars", title: "Nazi seats in the Reichstag, 1924–28", data: [["May 1924", 32], ["Dec 1924", 14], ["May 1928", 12]], unit: "Seats (out of about 490)", ask: "Why do you think Nazi support fell between 1924 and 1928?" } },
  learn: [
    { h: "Rebuilding the party", p: ["The party was refounded in **February 1925**. Hitler made important changes:", "- **Regional organisation**: Germany was divided into regions, each run by a **Gauleiter**.\n- **Bamberg Conference (1926)**: Hitler defeated the more 'socialist' wing led by Gregor Strasser, confirming his total control (the 'leader principle').\n- New organisations: the **SS** (1925), the **Hitler Youth** (1926) and groups for students, women, teachers and doctors.\n- **Joseph Goebbels** became Gauleiter of Berlin (1926) and took charge of propaganda.\n- Membership grew from 27,000 (1925) to **108,000** (1928)."],
      v: { t: "people", items: [{ name: "Joseph Goebbels", dates: "1897–1945", role: "Propaganda chief", facts: ["Gauleiter of Berlin from 1926", "Master of slogans, posters and rallies"] }, { name: "Heinrich Himmler", dates: "1900–1945", role: "Leader of the SS from 1929", facts: ["Built the SS into an elite force"] }, { name: "Ernst Röhm", dates: "1887–1934", role: "Leader of the SA", facts: ["Built the SA into a mass army", "Killed in 1934"] }] } },
    { h: "Why was support still limited?", p: ["- The **Golden Years**: with a stable economy, few voters wanted extremists.\n- Stresemann's success abroad reduced anger over Versailles.\n- Many Germans saw the Nazis as violent troublemakers.\n- Hitler was banned from public speaking in many states until 1927–28."],
      box: { h: "Key idea", p: "The Nazis built their organisation in the good years, so they were **ready** when the Depression struck in 1929.", tip: true } }
  ],
  do: [
    { t: "match", title: "Building the machine", how: "Match each change to its purpose.", pairs: [["Gauleiters", "Ran the party in each region"], ["SS", "Elite bodyguard loyal to Hitler"], ["Hitler Youth", "Won over young Germans"], ["Bamberg Conference", "Confirmed Hitler's total control"], ["Goebbels", "Ran Nazi propaganda"]] },
    { t: "write", title: "Ready for the crisis", how: "Explain the link.", prompt: "How did the reorganisation of 1924–28 prepare the Nazis to take advantage of the Depression after 1929?", starters: ["The new regional structure meant…", "Propaganda under Goebbels…", "So when the Depression came…"] }
  ],
  check: [
    { q: "What share of the vote did the Nazis win in 1928?", o: ["2.6%", "18%", "37%", "44%"], a: 0, why: "Only 12 seats." },
    { q: "What was a Gauleiter?", o: ["A storm trooper", "A regional party leader", "A propaganda poster", "A Reichstag deputy"], a: 1, why: "Germany was divided into regions." },
    { q: "What did the Bamberg Conference (1926) confirm?", o: ["The Nazis would join the government", "Hitler's total control over party policy", "The end of the SA", "An alliance with the communists"], a: 1, why: "Strasser's wing was defeated." },
    { q: "Why was Nazi support low in 1924–29?", o: ["The economy was stable and prosperous", "Hitler was in America", "The Nazis were banned for good", "Germany was at war"], a: 0, why: "Few voters wanted extremists in the Golden Years." }
  ],
  exam: { type: "b", q: "Explain two reasons why support for the Nazis was limited in the years 1924–29.",
    model: ["One reason was the economic recovery. Under Stresemann, the Rentenmark and the Dawes Plan stabilised the economy, and by 1928 industrial production was higher than in 1913. Because most Germans were better off, few were attracted to an extremist party, so the Nazis won only 2.6% of the vote in 1928.", "Another reason was greater stability in politics and foreign affairs. There were no coup attempts between 1924 and 1929, and Stresemann's successes, such as the Locarno Treaties and joining the League in 1926, reduced anger about Versailles. This led to Nazi arguments about national humiliation having less appeal."] },
  review: { discuss: ["Was the reorganisation more important than the Depression in the Nazis' later success?", "Essential question: what does it take to keep a movement alive when nobody is listening?"] }
},
{
  id: "de-3-4", book: "germany", ch: 3, n: 4, pages: "50–52", mins: 55,
  title: "The impact of the Great Depression",
  eq: "Why do people turn to extremes in hard times?",
  objectives: ["Explain how the Wall Street Crash affected Germany", "Describe the social and political effects of the Depression", "Explain how the Depression helped the Nazis"],
  terms: [["Wall Street Crash", "The collapse of share prices on the New York Stock Exchange in October 1929."], ["Depression", "A long period of severe economic decline and mass unemployment."], ["Brüning", "Heinrich Brüning, Chancellor 1930–32, who ruled by decree and cut spending."]],
  hook: { title: "Six million", text: ["By early 1932 about six million Germans were out of work: roughly one worker in three. Men stood on street corners with signs reading 'I'll take any job'."],
    visual: { t: "line", title: "Unemployment in Germany, 1928–33", series: [{ name: "Unemployed", data: [[1928, 1.4], [1929, 1.9], [1930, 3.1], [1931, 4.5], [1932, 5.6], [1933, 4.8]] }], unit: "Millions (annual averages; the peak, early 1932–33, was about 6 million)", notes: [[1932, 5.6, "About 1 in 3 workers"]], ask: "When did unemployment rise fastest?" } },
  learn: [
    { h: "From Wall Street to Germany", p: ["In **October 1929** share prices collapsed in New York. American banks, desperate for money, **called in their loans** to Germany. German businesses could not repay; factories and banks closed. Trade collapsed worldwide. Germany, built on borrowed American money, was hit harder than almost any country."],
      v: { t: "flow", items: [["Oct 1929", "Wall Street Crash"], ["1929–30", "US banks recall loans to Germany"], ["1930–32", "Businesses and banks collapse"], ["1932", "6 million unemployed"]] } },
    { h: "Social effects", p: ["- **Unemployment**: by 1932 about **6 million** were out of work.\n- **Poverty**: soup kitchens, homelessness and hunger; unemployment benefit was cut.\n- **Farmers** were ruined by falling prices.\n- **Middle classes** feared losing everything, as in 1923.\n- Rising crime and street violence."],
      v2: {"t": "photo", "src": "lp/scene-08.jpg", "title": "Unemployed SA men, Berlin", "sub": "Many jobless young men joined the SA for food, uniforms and a sense of purpose", "credit": "Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
    { h: "Political effects", p: ["The coalition government collapsed in 1930 over cuts to unemployment benefit. The new Chancellor, **Heinrich Brüning**, could not get a majority, so he governed using **Article 48** decrees from President Hindenburg. He cut spending and raised taxes, which made things worse; he was nicknamed the 'Hunger Chancellor'. Democracy was already being bypassed.", "Desperate voters turned to the **extremes**: the Communists (KPD) and, above all, the Nazis."],
      v: { t: "line", title: "Seats won in Reichstag elections, 1928–33", series: [{ name: "Nazis", data: [[1928, 12], [1930, 107], [1932.5, 230], [1932.8, 196], [1933, 288]] }, { name: "Communists (KPD)", data: [[1928, 54], [1930, 77], [1932.5, 89], [1932.8, 100], [1933, 81]] }], cat: true, xfmt: x => ({ 1928: "May 1928", 1930: "Sep 1930", 1932.5: "Jul 1932", 1932.8: "Nov 1932", 1933: "Mar 1933" })[x], unit: "Reichstag seats", notes: [[1932.5, 230, "Largest party"]] } }
  ],
  do: [
    { t: "order", title: "The chain of crisis", how: "Tap the events in the order they happened, starting with the earliest.", items: ["The Wall Street Crash", "US banks call in their loans", "German businesses and banks collapse", "Unemployment reaches 6 million", "Voters turn to extremist parties"] },
    { t: "table", title: "Who suffered, and how might they vote?", how: "For each group, say how the Depression affected them and which party might appeal to them.", cols: ["How the Depression affected them", "Which party might appeal, and why"], rows: ["An unemployed factory worker", "A farmer", "A middle-class shopkeeper", "A young person leaving school"] }
  ],
  check: [
    { q: "When did the Wall Street Crash happen?", o: ["October 1923", "October 1929", "January 1933", "1931"], a: 1, why: "It triggered the Great Depression." },
    { q: "Why was Germany hit so hard?", o: ["It depended on American loans that were recalled", "It had no industry", "France invaded again", "Hitler was in power"], a: 0, why: "The recovery had been built on borrowed money." },
    { q: "How did Brüning govern?", o: ["With a large majority", "By decree under Article 48", "As a dictator", "Through referendums"], a: 1, why: "Democracy was already being bypassed." },
    { q: "How many seats did the Nazis win in July 1932?", o: ["12", "107", "230", "288"], a: 2, why: "They became the largest party." }
  ],
  exam: { type: "b", q: "Explain two effects of the Great Depression on Germany.",
    model: ["One effect was mass unemployment. After the Wall Street Crash in 1929 American banks called in their loans, and German businesses collapsed. As a result unemployment rose from about 1.4 million in 1928 to around 6 million by 1932, causing widespread poverty and hunger.", "Another effect was a political crisis. The coalition government collapsed in 1930, and Chancellor Brüning ruled by decree using Article 48 because he had no majority. This led to democracy being bypassed and to voters turning to extremist parties, so that by July 1932 the Nazis were the largest party with 230 seats."] },
  review: { discuss: ["Would Hitler have come to power without the Depression?", "Why did the Communists' rise frighten many middle-class Germans into voting Nazi?", "Essential question: why do people turn to extremes in hard times?"] }
},
{
  id: "de-3-5", book: "germany", ch: 3, n: 5, pages: "53–54", mins: 50,
  title: "Nazi methods to win support and the role of the SA",
  eq: "What makes a message irresistible?",
  objectives: ["Describe the methods the Nazis used to win support", "Explain the role of the SA", "Explain why different groups supported the Nazis"],
  terms: [["Propaganda", "Spreading ideas, often one-sided, to persuade people."], ["Scapegoat", "A person or group unfairly blamed for problems."], ["Brownshirts", "Members of the SA, named after their uniforms."]],
  hook: { title: "'Hitler over Germany'", text: ["In the 1932 election campaigns Hitler flew from city to city by aeroplane, sometimes speaking in five places in a single day. No German politician had campaigned like this before."],
    visual: {"t": "photo", "src": "lp/scene-09.jpg", "title": "Nazi election posters, Berlin", "sub": "'Work, freedom and bread!' Posters promised something to every group of voters", "credit": "Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
  learn: [
    { h: "Propaganda", p: ["Led by **Joseph Goebbels**, Nazi propaganda was modern and relentless:", "- Simple, repeated **slogans**: 'Work and Bread', 'Germany awake!'\n- Eye-catching **posters**, newspapers, films and gramophone records.\n- Huge **rallies** with flags, music and torchlight.\n- **Hitler as saviour**: a strong leader above party squabbles.\n- **Scapegoats**: blaming Jews, communists, Versailles and the 'November Criminals'.\n- Different messages for **different groups**: jobs for workers, protection for farmers, order for the middle class."],
      v: { t: "web", title: "Who did the Nazis appeal to?", center: "Nazi appeal, 1930–32", nodes: [["Unemployed", "'Work and Bread'"], ["Farmers", "help with debts and prices"], ["Middle classes", "fear of communism"], ["Big business", "anti-communism, order"], ["Young people", "energy, uniforms, a future"], ["Women", "family and traditional values"]] } },
    { h: "The role of the SA", p: ["By 1932 the **SA** had about **400,000** members, more than four times the size of the army. Many were unemployed young men, given food, uniforms and a sense of purpose. The SA:", "- **Protected** Nazi meetings and **disrupted** opponents' meetings.\n- Fought **street battles**, especially with Communists.\n- Gave an image of **discipline and strength**, while also spreading fear.\n- Paraded through towns to show Nazi power."],
      v: {"t": "photo", "src": "lp/scene-10.jpg", "title": "An SA march in Spandau, Berlin", "sub": "About 400,000 Brownshirts by 1932", "credit": "Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
    { h: "Money and support from the elites", p: ["Hitler won financial backing from some wealthy industrialists, who feared communism. The media owner **Hugenberg** gave the Nazis publicity in his newspapers after 1929. Many in the army and the old elites saw the Nazis as useful allies against the Left."] }
  ],
  do: [
    { t: "sort", title: "Method and message", how: "Sort each method into propaganda, the SA, or support from the elites.", buckets: ["Propaganda", "The SA", "Support from elites"],
      items: [["Torchlight rallies", 0], ["Street fights with Communists", 1], ["Money from industrialists", 2], ["'Work and Bread' posters", 0], ["Breaking up opponents' meetings", 1], ["Hugenberg's newspapers", 2], ["Hitler flying between cities", 0]] },
    { t: "write", title: "Design an election poster", how: "Think like Goebbels in 1932.", prompt: "Describe a Nazi poster aimed at either unemployed workers or farmers. What image and slogan would it use? Then explain what it hides.", starters: ["The poster would show…", "Its slogan…", "It hides the fact that…"] }
  ],
  check: [
    { q: "Who ran Nazi propaganda?", o: ["Röhm", "Goebbels", "Himmler", "Papen"], a: 1, why: "Joseph Goebbels." },
    { q: "How big was the SA by 1932?", o: ["About 4,000", "About 40,000", "About 400,000", "About 4 million"], a: 2, why: "Larger than the German army." },
    { q: "Which slogan aimed at the unemployed?", o: ["'Work and Bread'", "'Peace, land and bread'", "'Dancing on a volcano'", "'Not one step back'"], a: 0, why: "Simple promises of jobs." },
    { q: "Why did some industrialists fund the Nazis?", o: ["They wanted higher wages", "They feared communism", "Hitler promised to nationalise them", "They supported the Weimar Constitution"], a: 1, why: "The Nazis were seen as a barrier against the Left." }
  ],
  exam: { type: "c", q: "'The main reason why support for the Nazis increased in the years 1929–32 was the Great Depression.' How far do you agree? Explain your answer.", stimulus: ["The Great Depression", "Nazi propaganda"],
    plan: ["Depression: unemployment, fear, weak Brüning government", "Propaganda: Goebbels, slogans, Hitler as saviour, messages for each group", "Own factor: the SA; fear of communism; Hitler's personal appeal", "Judgement: was the Depression the condition, and propaganda the way they used it?"],
    model: ["I mainly agree. The Depression created the conditions for Nazi success, although propaganda and the SA explain why the Nazis, rather than another party, benefited.", "The Depression was crucial. After the Wall Street Crash American loans were recalled, and unemployment rose to about 6 million by 1932. Brüning's decrees and spending cuts made the Republic look uncaring, and desperate voters looked for radical answers: Nazi seats rose from 12 in 1928 to 230 in July 1932.", "Nazi propaganda turned this desperation into votes. Goebbels used simple slogans like 'Work and Bread', huge rallies and modern campaigns such as Hitler's flights across Germany, presenting Hitler as a strong saviour and blaming Jews and communists.", "The SA also helped. With about 400,000 members by 1932, it protected Nazi meetings, attacked Communists and created an image of strength, while fear of a communist revolution drove many middle-class voters to the Nazis.", "Overall, the Depression was the main reason because, as the 1928 result of just 2.6% shows, Nazi propaganda achieved little in good times. But it took Nazi methods to make the most of the crisis."] },
  review: { discuss: ["Was it Hitler, the message or the moment that won support?", "Why might violence by the SA attract some voters rather than put them off?", "Essential question: what makes a message irresistible?"] }
},
{
  id: "de-3-6", book: "germany", ch: 3, n: 6, pages: "55–59", mins: 55,
  title: "1932–January 1933: how Hitler became Chancellor",
  eq: "Was Hitler elected, or was he let in?",
  objectives: ["Describe the political events of 1932", "Explain the roles of Hindenburg, von Papen and von Schleicher", "Explain why Hitler was appointed Chancellor in January 1933"],
  terms: [["Chancellor", "Head of the German government, appointed by the President."], ["Backstairs intrigue", "Secret deals between a small group of powerful people."], ["Vice-Chancellor", "Deputy head of government."]],
  hook: { title: "'We have hired him'", text: ["When Franz von Papen persuaded President Hindenburg to appoint Hitler as Chancellor, he reassured worried friends: 'We have hired him.' He believed he and the old elites could control Hitler. It was one of the worst misjudgements in history."],
    visual: { t: "people", title: "The men who made Hitler Chancellor", items: [{ name: "Paul von Hindenburg", dates: "1847–1934", role: "President, 1925–34", facts: ["Elderly war hero", "Disliked Hitler, but appointed him"] }, { name: "Franz von Papen", dates: "1879–1969", role: "Chancellor June–Nov 1932", facts: ["Aristocrat with little support in the Reichstag", "Persuaded Hindenburg to appoint Hitler"] }, { name: "Kurt von Schleicher", dates: "1882–1934", role: "Chancellor Dec 1932–Jan 1933", facts: ["General and political schemer", "Tried to split the Nazis"] }] } },
  learn: [
    { h: "1932: the year of elections", v: { t: "timeline", items: [["March–April 1932", "Presidential election: **Hindenburg** wins (53%), but **Hitler** gains 37% in the second round"], ["May 1932", "Brüning dismissed; **von Papen** becomes Chancellor"], ["July 1932", "Reichstag election: Nazis win **230 seats**, the largest party. Hitler demands to be Chancellor; Hindenburg refuses"], ["November 1932", "Another election: Nazis drop to **196 seats**; party short of money"], ["December 1932", "**von Schleicher** becomes Chancellor; tries to split the Nazis"], ["January 1933", "Papen persuades Hindenburg to appoint Hitler, with Papen as Vice-Chancellor"], ["30 January 1933", "**Hitler becomes Chancellor**"]] } },
    { h: "Why was Hitler appointed?", p: ["- The Nazis were the **largest party** in the Reichstag: no stable government could work without them.\n- Papen and Schleicher had **little support**; governing by decree could not go on forever.\n- Papen wanted revenge on Schleicher, and made a **deal** with Hitler.\n- The elites (army, industrialists, landowners) feared **communism** and thought Hitler could be **controlled**: only three Nazis were in the cabinet.\n- Hindenburg, aged 85, was persuaded against his better judgement."],
      v: { t: "donut", title: "The Reichstag after the July 1932 election", data: [["Nazis", 230], ["SPD", 133], ["KPD (Communists)", 89], ["Centre & BVP", 97], ["DNVP", 37], ["Others", 22]], center: "608", centerLabel: "seats", pct: true, caption: "The Nazis had the most seats but not a majority." } },
    { h: "Elected or let in?", p: ["Hitler never won a majority in a free election; the Nazis' best was 37% in July 1932. He came to power legally, but through a **backstairs deal** by a small group of conservatives who thought they could use him."],
      box: { h: "Exam guidance (pp. 58–59)", p: "This chapter's exam guidance focuses on Part (a) extract questions: look for the author's **impression** and back it with **quoted detail**.", tip: true } }
  ],
  do: [
    { t: "order", title: "The road to 30 January", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Hindenburg re-elected President", "Papen becomes Chancellor", "Nazis win 230 seats", "Nazis fall to 196 seats", "Schleicher becomes Chancellor", "Hitler appointed Chancellor"] },
    { t: "rank", title: "Who was most responsible?", how: "Rank these from most to least responsible for Hitler becoming Chancellor.", items: ["Hitler and the Nazi campaign", "Von Papen", "President Hindenburg", "Von Schleicher", "German voters", "The Great Depression"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "What was the Nazis' best result in a free Reichstag election?", o: ["18%", "37%", "51%", "60%"], a: 1, why: "July 1932: 230 seats, but no majority." },
    { q: "Who said 'We have hired him'?", o: ["Hindenburg", "Von Papen", "Schleicher", "Goebbels"], a: 1, why: "Papen thought Hitler could be controlled." },
    { q: "How many Nazis were in Hitler's first cabinet?", o: ["Three", "Seven", "All of them", "None"], a: 0, why: "Hitler, Frick and Göring." },
    { q: "When did Hitler become Chancellor?", o: ["9 November 1923", "30 January 1933", "27 February 1933", "2 August 1934"], a: 1, why: "Appointed by Hindenburg." }
  ],
  exam: { type: "a", q: "What impression does the author give about how Hitler became Chancellor? You must use Extract A to explain your answer.",
    extract: { origin: "Extract written for this course in the style of a modern history of Germany", text: "Hitler did not storm the gates of power; they were opened for him from the inside. A handful of ageing aristocrats and generals, men who despised him as a vulgar upstart, decided that he would be useful. They would supply the respectability, and he would supply the crowds. They were sure they could keep him on a leash. Within months the leash was around their own necks." },
    model: ["The author gives the impression that Hitler was let into power by a small group of overconfident conservatives rather than winning it himself. The phrase 'they were opened for him from the inside' suggests a deal by insiders, and 'a handful of ageing aristocrats and generals' emphasises how few people decided.", "The author also suggests they badly misjudged him. They thought they could 'keep him on a leash', but the final sentence reverses the image ('the leash was around their own necks'), creating an ironic tone that shows how quickly Hitler outmanoeuvred them."] },
  review: { discuss: ["Was Hitler's appointment inevitable after July 1932?", "Which person could most easily have stopped it?", "Essential question: was Hitler elected, or was he let in?"], task: "Book exam guidance (pp. 58–59): annotate the model Part (a) answer, highlighting the impression and the evidence." }
}
]);
