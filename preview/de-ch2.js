/* Germany · Chapter 2 · The recovery of Germany, 1924–29 (book pp. 24–38) */
addLessons([
{
  id: "de-2-1", book: "germany", ch: 2, n: 1, pages: "25–27", mins: 50,
  title: "Stresemann rescues the economy: the Rentenmark and the Dawes Plan",
  eq: "Can borrowed money buy real recovery?",
  objectives: ["Explain how Stresemann ended hyperinflation", "Describe the Dawes Plan and the role of US loans", "Explain how the German economy recovered after 1924"],
  terms: [["Rentenmark", "The temporary new currency introduced in November 1923, backed by German land and industry."], ["Dawes Plan", "1924 agreement that reorganised reparations payments and provided US loans."], ["US loans", "Money lent by American banks and businesses to Germany after 1924."]],
  hook: { title: "The man of 1923", text: ["In August 1923 Gustav Stresemann became Chancellor. He lasted only about 100 days, but in that time he ended passive resistance and the hyperinflation. He then served as Foreign Minister until his death in 1929."],
    visual: { t: "profile", name: "Gustav Stresemann", dates: "1878–1929", role: "Chancellor (1923) and Foreign Minister (1923–29)", facts: ["Leader of the German People's Party (DVP)", "Called off passive resistance in September 1923", "Brought in the Rentenmark and agreed the Dawes Plan", "Won the Nobel Peace Prize in 1926; died in October 1929"], verdict: "The politician most associated with Weimar's 'Golden Years'." } },
  learn: [
    { h: "Ending the crisis of 1923", p: ["Stresemann took two brave and unpopular decisions:", "- He **called off passive resistance** in the Ruhr (September 1923), so workers went back to work and production restarted.\n- He promised to **resume reparations payments**, to win back the trust of Britain, France and the USA.", "Nationalists accused him of surrender, but the decisions worked."] },
    { h: "The Rentenmark, November 1923", p: ["In November 1923 the worthless old marks were replaced by a new currency, the **Rentenmark**, carefully limited in supply and backed by German land and industry. People trusted it. In 1924 it was replaced by the **Reichsmark**, backed by gold. Hyperinflation was over."] },
    { h: "The Dawes Plan, 1924", p: ["The American banker **Charles Dawes** led a committee that reorganised reparations:", "- Payments were made **smaller to start with**, rising as the economy recovered.\n- The French agreed to **leave the Ruhr** (they had gone by 1925).\n- Germany received an **800 million mark loan** from the USA, and US banks and businesses then lent billions more."],
      v: { t: "flow", title: "The circle of money", items: [["USA", "US banks lend money to Germany"], ["Germany", "uses loans to rebuild industry and pay reparations"], ["Britain & France", "use reparations to repay their war debts…"], ["…back to the USA", "and the circle starts again"]] } },
    { h: "Economic recovery", p: ["With loans and a stable currency, German industry recovered quickly. New factories, roads, schools and housing were built. By **1928 industrial production was higher than in 1913**, and Germany was once again one of the world's leading industrial powers."],
      v: { t: "bars", title: "German industrial production (1913 = 100)", data: [["1913", 100], ["1923", 47], ["1925", 83], ["1928", 103]], unit: "Index of industrial output (approximate)", ask: "When did German industry overtake its pre-war level?" } }
  ],
  do: [
    { t: "match", title: "Stresemann's toolkit", how: "Match each policy to what it did.", pairs: [["Ending passive resistance", "Got Ruhr workers back to work"], ["Rentenmark", "Stable new currency that ended hyperinflation"], ["Dawes Plan", "Lower reparations at first, plus US loans"], ["Reichsmark", "Gold-backed currency from 1924"], ["US loans", "Paid for new factories, housing and roads"]] },
    { t: "write", title: "Brave or risky?", how: "Think like a German voter in 1923.", prompt: "Why were Stresemann's decisions in 1923 unpopular with some Germans, even though they worked?", starters: ["Nationalists saw calling off passive resistance as…", "Promising to pay reparations meant…", "However, the decisions worked because…"] }
  ],
  check: [
    { q: "What replaced the worthless mark in November 1923?", o: ["The euro", "The Rentenmark", "The dollar", "The Reichstaler"], a: 1, why: "It was backed by German land and industry." },
    { q: "What did the Dawes Plan do?", o: ["Cancelled reparations", "Reduced early payments and provided US loans", "Gave Germany back its colonies", "Let Germany join the League"], a: 1, why: "It also led to the French leaving the Ruhr." },
    { q: "By 1928, German industrial production was…", o: ["Half its 1913 level", "Higher than in 1913", "The same as in 1923", "Falling fast"], a: 1, why: "The recovery was rapid." },
    { q: "Why was relying on US loans risky?", o: ["The loans were tiny", "If the USA asked for the money back, the German economy would collapse", "They had to be repaid in gold the next day", "Only farmers received them"], a: 1, why: "This is exactly what happened after 1929." }
  ],
  exam: { type: "b", q: "Explain two ways in which Stresemann helped the German economy to recover in the years 1923–24.",
    model: ["One way was by introducing a new currency. In November 1923 the worthless mark was replaced by the Rentenmark, whose supply was strictly limited and which was backed by German land and industry. Because people trusted it, prices stabilised and hyperinflation ended.", "Another way was through the Dawes Plan of 1924. It reduced reparations payments at first, persuaded the French to leave the Ruhr, and gave Germany an 800 million mark loan from the USA. As a result, US banks lent Germany billions more, which paid for new factories, and by 1928 industrial output was higher than in 1913."] },
  review: { discuss: ["Was Stresemann's recovery built on solid foundations?", "Why might some Germans see the Dawes Plan as accepting Versailles?", "Essential question: can borrowed money buy real recovery?"] }
},
{
  id: "de-2-2", book: "germany", ch: 2, n: 2, pages: "28–30", mins: 45,
  title: "The Young Plan and the limits of recovery",
  eq: "Were the 'Golden Years' really golden?",
  objectives: ["Describe the Young Plan of 1929", "Explain the weaknesses of the economic recovery", "Judge how far Germany had recovered by 1929"],
  terms: [["Young Plan", "1929 agreement that cut total reparations to about £1,850 million, to be paid over 59 years."], ["Referendum", "A public vote on a single issue."], ["Golden Years", "The period of relative stability and prosperity in Weimar Germany, 1924–29."]],
  hook: { title: "Paying until 1988", text: ["In 1929 a new plan cut Germany's reparations by more than two-thirds. But it also set payments until **1988**, almost 60 years away. To some Germans this felt like their grandchildren being sold into debt."],
    visual: { t: "bars", title: "Total reparations bill", data: [["1921 (original)", 6600], ["1929 (Young Plan)", 1850]], unit: "£ millions", ask: "By how much did the Young Plan reduce the bill?" } },
  learn: [
    { h: "The Young Plan, 1929", p: ["The American **Owen Young** led a committee that agreed:", "- Total reparations reduced to about **£1,850 million**.\n- Payments spread over **59 years**, until 1988.\n- Allied troops to leave the Rhineland early (they left in 1930).", "Nationalists, led by the media owner **Alfred Hugenberg** and joined by **Hitler**, campaigned for a referendum to reject it. They lost heavily, but the campaign gave Hitler national publicity and rich new friends."] },
    { h: "How golden were the Golden Years?", v: { t: "compare", cols: [{ h: "Signs of recovery", items: ["Stable currency", "Industrial output above 1913 by 1928", "New housing, schools, roads", "Wages rose for many workers", "No attempted coups 1924–29", "Extremist parties lost support"] }, { h: "Hidden weaknesses", items: ["**Dependence on US loans**", "Unemployment never fell much below 1.3 million", "**Farmers** struggled with low prices and debt", "Middle classes never got back savings lost in 1923", "Coalitions still fragile", "Extremists still there, waiting"] }] },
      p: ["Stresemann himself warned in 1928 that Germany was **'dancing on a volcano'**: if the short-term US loans were called in, the economy would collapse. He was right."] },
    { h: "Weimar culture", p: ["The Golden Years were also a time of exciting **culture**: Berlin's cabarets and nightlife, the **Bauhaus** school of design, expressionist cinema and new freedoms for women. To many conservative Germans, especially in the countryside, this modern culture seemed shocking and immoral, another reason to dislike the Republic."],
      v: {"t": "photo", "src": "lp/scene-05.jpg", "title": "Potsdamer Platz, Berlin", "sub": "One of Europe's busiest squares in the 'Golden Twenties'", "credit": "Willy Pragher", "lic": "CC BY 3.0"} }
  ],
  do: [
    { t: "sort", title: "Golden or fragile?", how: "Sort the evidence.", buckets: ["Shows real recovery", "Shows hidden weakness"],
      items: [["Industrial output higher than 1913 by 1928", 0], ["Economy depended on short-term US loans", 1], ["No coups between 1924 and 1929", 0], ["Farmers in debt", 1], ["New housing and schools built", 0], ["Unemployment still over 1 million", 1], ["Middle classes never recovered savings", 1]] },
    { t: "write", title: "'Dancing on a volcano'", how: "Explain Stresemann's own warning.", prompt: "What did Stresemann mean when he said Germany was 'dancing on a volcano'? Was he right?", starters: ["He meant that…", "The 'volcano' was…", "He was proved right in 1929 when…"] }
  ],
  check: [
    { q: "What did the Young Plan do?", o: ["Increased reparations", "Cut total reparations to about £1,850 million over 59 years", "Cancelled reparations", "Created the Rentenmark"], a: 1, why: "Payments were to last until 1988." },
    { q: "Who campaigned with Hugenberg against the Young Plan?", o: ["Stresemann", "Hitler", "Ebert", "Dawes"], a: 1, why: "It gave Hitler national publicity." },
    { q: "Which group struggled even during the Golden Years?", o: ["Bankers", "Farmers", "Film-makers", "Foreign Minister"], a: 1, why: "Low food prices left many farmers in debt." },
    { q: "What did Stresemann mean by 'dancing on a volcano'?", o: ["Germany was about to be invaded", "The recovery depended on US loans that could be withdrawn", "Berlin was too hot", "The Nazis were about to win"], a: 1, why: "The loans were short-term and could be called in." }
  ],
  exam: { type: "a", q: "What impression does the author give about the German economy in the years 1924–29? You must use Extract A to explain your answer.",
    extract: { origin: "Extract written for this course in the style of a modern economic history", text: "On the surface Germany glittered. Factories hummed, new apartment blocks rose in every city, and the shops of Berlin were full again. Yet the foundations were made of borrowed money. American loans, many repayable at short notice, paid for much of the boom. Farmers sank deeper into debt, and a million and more remained out of work even in the best years." },
    model: ["The author gives the impression that the German economy looked prosperous but was actually fragile. The phrase 'on the surface Germany glittered', with images of humming factories and full shops, describes the appearance of success.", "However, the word 'Yet' introduces the author's real view: the 'foundations were made of borrowed money', implying the boom could collapse. Mentioning loans 'repayable at short notice', farmers in debt and continuing unemployment creates a warning tone."] },
  review: { discuss: ["Who benefited most from the Golden Years, and who least?", "Could anything have protected Germany from the coming crash?", "Essential question: were the 'Golden Years' really golden?"] }
},
{
  id: "de-2-3", book: "germany", ch: 2, n: 3, pages: "31–38", mins: 55,
  title: "Stresemann's successes abroad",
  eq: "Can a defeated country win back respect without firing a shot?",
  objectives: ["Describe the Locarno Treaties, League membership and the Kellogg–Briand Pact", "Explain how these improved Germany's position", "Judge how successful Stresemann's foreign policy was"],
  terms: [["Locarno Treaties", "1925 agreements in which Germany accepted its western borders set at Versailles."], ["League of Nations", "International organisation set up in 1920 to keep peace. Germany joined in 1926."], ["Kellogg–Briand Pact", "1928 agreement by which countries promised not to use war to settle disputes."], ["Fulfilment", "Stresemann's strategy of carrying out the Treaty's terms to win the Allies' trust and get them changed."]],
  hook: { title: "From outcast to partner", text: ["In 1919 Germany had been treated as a guilty outcast, banned from the League of Nations. By 1926 its Foreign Minister was sharing the Nobel Peace Prize with France's Foreign Minister. How did Stresemann achieve this turnaround?"],
    visual: {"t": "photo", "src": "lp/scene-06.jpg", "title": "Geneva, September 1926", "sub": "German delegates after Germany was admitted to the League of Nations", "credit": "Bundesarchiv", "lic": "CC BY-SA 3.0 de"} },
  learn: [
    { h: "The Locarno Treaties, 1925", p: ["Germany, France and Belgium agreed to **accept their borders** as set at Versailles, guaranteed by Britain and Italy. The **Rhineland** would stay demilitarised. Germany's eastern borders were not fixed, leaving the door open to change later.", "Locarno created a new spirit of cooperation, the 'Spirit of Locarno', and showed Germany was being treated as an **equal**."] },
    { h: "Joining the League of Nations, 1926", p: ["In **1926** Germany joined the League and was given a **permanent seat on the Council**, alongside Britain, France, Italy and Japan. It was a clear sign that Germany was a great power again."] },
    { h: "The Kellogg–Briand Pact, 1928", p: ["Germany was one of 62 countries that signed the pact promising **not to use war** to achieve their aims. Germany was now part of the world's major agreements."],
      v: { t: "timeline", title: "Stresemann's diplomacy", items: [["1924", "Dawes Plan; French begin to leave the Ruhr"], ["1925", "**Locarno Treaties**"], ["1926", "Germany joins the **League of Nations**; Stresemann and Briand share the Nobel Peace Prize"], ["1928", "**Kellogg–Briand Pact**"], ["1929", "**Young Plan**; Stresemann dies in October"], ["1930", "Last Allied troops leave the Rhineland"]] } },
    { h: "How successful was he?", v: { t: "compare", cols: [{ h: "Successes", items: ["Germany treated as an equal again", "Permanent seat on the League Council", "Reparations reduced (Dawes, Young)", "Allied troops left the Ruhr and the Rhineland", "Greater stability at home"] }, { h: "Limits and criticism", items: ["Versailles remained; lost lands not returned", "Nationalists said Locarno meant accepting Versailles", "Reparations still being paid", "Success depended on the goodwill of others", "Stresemann died in October 1929, just before the crash"] }] } }
  ],
  do: [
    { t: "table", title: "Event, impact", how: "Complete the book's activity (p.35): what did each achieve for Germany?", cols: ["What it was", "Impact on Germany"], rows: ["Locarno Treaties (1925)", "Joining the League (1926)", "Kellogg–Briand Pact (1928)", "Young Plan (1929)"] },
    { t: "rank", title: "Biggest success?", how: "Rank Stresemann's achievements.", items: ["Ending hyperinflation", "The Dawes Plan", "The Locarno Treaties", "Joining the League of Nations", "The Young Plan"], justify: "Explain why your top choice mattered most." }
  ],
  check: [
    { q: "What did Germany accept in the Locarno Treaties (1925)?", o: ["Its eastern borders", "Its western borders as set at Versailles", "Union with Austria", "Higher reparations"], a: 1, why: "The eastern borders were left open." },
    { q: "When did Germany join the League of Nations?", o: ["1920", "1924", "1926", "1933"], a: 2, why: "With a permanent seat on the Council." },
    { q: "What did the Kellogg–Briand Pact (1928) say?", o: ["Germany must pay more", "Countries would not use war to settle disputes", "The League would have an army", "Germany could rearm"], a: 1, why: "62 countries signed." },
    { q: "Why did nationalists criticise Stresemann?", o: ["He increased reparations", "They thought he was accepting the Treaty of Versailles", "He joined the Nazis", "He left the League"], a: 1, why: "They wanted Versailles overturned, not fulfilled." }
  ],
  exam: { type: "c", q: "'Stresemann's achievements in foreign policy were the main reason for Germany's recovery in the years 1924–29.' How far do you agree? Explain your answer.", stimulus: ["The Locarno Treaties", "The Dawes Plan"],
    model: ["I partly agree. Foreign policy restored Germany's status, but economic measures and US loans did more to bring about recovery inside Germany.", "Stresemann's foreign policy restored Germany's position. In the Locarno Treaties of 1925 Germany accepted its western borders and was treated as an equal, and in 1926 it joined the League of Nations with a permanent seat on the Council. This improved relations with France and Britain and brought more stability.", "However, the Dawes Plan was more important for recovery at home. It reduced reparations in the short term, led to the French leaving the Ruhr and brought an 800 million mark US loan, followed by billions more. This money rebuilt German industry, which by 1928 was producing more than in 1913.", "The Rentenmark was also vital, because without ending hyperinflation in 1923 no recovery was possible.", "Overall, foreign policy made recovery possible by winning the trust of other countries, but the main reason for economic recovery was the money that flowed in through the Dawes Plan. However, this also made Germany dangerously dependent on the USA."] },
  review: { discuss: ["Was 'fulfilment' a sensible strategy or a humiliation?", "If Stresemann had lived longer, could he have saved the Republic?", "Essential question: can a defeated country win back respect without firing a shot?"], task: "Book exam guidance Part (b) (pp. 37–38): peer-mark answers using the levels." }
}
]);
