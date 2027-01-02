/* USA · Chapter 2 · Increased social tensions in the 1920s (book pp. 27–48) */
addLessons([
{
  id: "usa-2-1", book: "usa", ch: 2, n: 1, pages: "28–29", mins: 50,
  title: "Attitudes and policies towards immigration",
  eq: "Who gets to be an American?",
  objectives: ["Explain why attitudes to immigration hardened after 1918", "Describe the immigration laws of 1921 and 1924", "Explain the effects of these laws"],
  terms: [["Quota", "A fixed limit on the number of people allowed in."], ["WASP", "White Anglo-Saxon Protestant: the group that dominated US society."], ["Eugenics", "The false 'science' claiming some races or groups were superior and should be encouraged to have children."], ["Melting pot", "The idea that immigrants from many countries would blend into one American people."]],
  hook: { title: "Closing the 'golden door'", text: ["Between 1900 and 1914 about 13 million immigrants arrived in the USA. Many came from southern and eastern Europe: Italians, Poles, Russians, Jews. In the 1920s Congress slammed the door almost shut."],
    visual: { t: "bars", title: "Maximum immigrants allowed each year", data: [["Before 1921", 1000000], ["1921 Act", 357000], ["1924 Act", 150000]], unit: "People per year (1914 arrivals exceeded one million; later figures are legal limits)", ask: "How much did the limit fall between 1921 and 1924?" } },
  learn: [
    { h: "Why did attitudes harden?", p: ["- **Fear of competition**: immigrants worked for low wages, so many workers saw them as a threat to jobs.\n- **Fear of radicals**: after the Russian Revolution, many immigrants were suspected of being communists or anarchists.\n- **Racism and eugenics**: 'experts' such as **Harry Laughlin** told Congress that southern and eastern Europeans were 'inferior'.\n- **Religion and culture**: most new immigrants were Catholic or Jewish, not Protestant, and spoke little English.\n- **Isolationism**: many Americans wanted to stay out of Europe's problems."] },
    { h: "The immigration laws", v: { t: "timeline", items: [["1917", "**Literacy test**: immigrants had to read 40 words in their own language"], ["1921", "**Emergency Quota Act**: each nationality limited to 3% of those living in the USA in 1910; maximum 357,000 a year"], ["1924", "**Immigration (National Origins) Act**: 2% of the 1890 population (favouring northern Europeans); maximum 150,000; Asian immigration banned"], ["1929", "Quotas based on 'national origins'; still about 150,000 a year"]] },
      p: ["Using the **1890 census** was a deliberate choice: before 1890 most immigrants came from **northern and western Europe**, so the quotas favoured British, Irish and German immigrants and squeezed out Italians, Poles and Jews."] },
    { h: "Effects", p: ["Immigration fell dramatically. The 'melting pot' idea gave way to a more exclusive view of who was 'American'. Families were separated, and many who fled persecution in Europe in the 1930s would find the door closed."],
      v: {"t": "photo", "src": "lp/scene-26.jpg", "title": "Arriving in New York harbour", "sub": "Liberty seen from the deck of a liner: the 'golden door' that the quota laws half-closed", "credit": "Bain Collection, Library of Congress", "lic": "Public domain"} }
  ],
  do: [
    { t: "sort", title: "Reasons for restriction", how: "Sort each reason.", buckets: ["Economic", "Political", "Racial / cultural"],
      items: [["Immigrants worked for lower wages", 0], ["Fear of communists and anarchists", 1], ["Eugenics claims about 'inferior' races", 2], ["Most were Catholic or Jewish", 2], ["Fear of strikes led by radicals", 1], ["Competition for jobs", 0]] },
    { t: "write", title: "Why 1890?", how: "Think about the evidence.", prompt: "Why did the 1924 Act base its quotas on the 1890 census, not the 1910 census? What does this reveal about its aims?", starters: ["Before 1890, most immigrants came from…", "Using 1890 meant…", "This shows that…"] }
  ],
  check: [
    { q: "What did the 1921 Emergency Quota Act do?", o: ["Banned all immigration", "Limited each nationality to 3% of those in the USA in 1910", "Allowed unlimited immigration", "Only allowed Asians"], a: 1, why: "Maximum 357,000 a year." },
    { q: "Which census did the 1924 Act use?", o: ["1910", "1890", "1920", "1850"], a: 1, why: "To favour northern Europeans." },
    { q: "Who was Harry Laughlin?", o: ["An immigrant leader", "A eugenicist who told Congress some groups were 'inferior'", "President in 1924", "A gangster"], a: 1, why: "His evidence supported restriction." },
    { q: "Which group was completely banned by the 1924 Act?", o: ["British", "Germans", "Asians", "Irish"], a: 2, why: "Asian immigration was banned." }
  ],
  exam: { type: "src", q: "How far does Source A support the evidence of Source B about immigration to the USA in the 1920s? Explain your answer.",
    sources: [
      { label: "Source A", origin: "Written for this course: a speech in the style of a congressman supporting the 1924 Act", text: "Our country has been flooded with people from the south and east of Europe who do not share our language, our religion or our ideals. They crowd our cities, take our jobs at starvation wages and listen to every agitator with a red flag. It is time America was kept for Americans." },
      { label: "Source B", origin: "Written for this course: a summary of an Italian immigrant's memories of the 1920s", text: "We worked twelve hours a day for less than the Americans would accept, and still they called us dangerous. At the factory they said we were all anarchists because of the Sacco and Vanzetti case. My cousin could not join us: the new law said too many Italians had come already." }
    ],
    model: ["Source A supports Source B to a large extent about attitudes towards immigrants, though they see them from opposite points of view.", "Both sources agree that immigrants were seen as an economic threat: Source A says they 'take our jobs at starvation wages', and Source B confirms they worked 'for less than the Americans would accept'. Both also agree immigrants were suspected of radical politics: Source A refers to 'every agitator with a red flag', and Source B says Italians were called 'anarchists'.", "Source B also supports Source A's demand for restriction, since the immigrant's cousin 'could not join us' because of the new law, showing the quota system in action.", "However, they differ in attitude: Source A presents immigrants as a danger, while Source B suggests they were hard-working and unfairly treated. Overall, Source A supports Source B's evidence about how immigrants were viewed and treated, but not about whether those views were justified."] },
  review: { discuss: ["Were the immigration laws about jobs, politics or prejudice?", "Do you see similar debates about immigration today?", "Essential question: who gets to be an American?"], task: "Book exam guidance Part (b) (pp. 47–48): this exact question type. Highlight agreement in one colour and difference in another." }
},
{
  id: "usa-2-2", book: "usa", ch: 2, n: 2, pages: "30–31", mins: 45,
  title: "The Red Scare and the Palmer Raids",
  eq: "Does fear make a country safer?",
  objectives: ["Explain the causes of the Red Scare", "Describe the Palmer Raids", "Explain the consequences of the Red Scare"],
  terms: [["Red Scare", "Fear of a communist revolution in the USA after 1917."], ["Anarchist", "Someone who believes all government should be abolished."], ["Palmer Raids", "Raids in 1919–20 ordered by Attorney General Mitchell Palmer to arrest suspected radicals."], ["Deport", "To expel someone from a country."]],
  hook: { title: "A bomb on the doorstep", text: ["On 2 June 1919 a bomb exploded outside the Washington home of Attorney General **A. Mitchell Palmer**. Bombs went off in eight cities that night. Palmer was convinced that a revolution was coming, and he decided to strike first."],
    visual: { t: "profile", name: "A. Mitchell Palmer", dates: "1872–1936", role: "US Attorney General, 1919–21", facts: ["His house was bombed in June 1919", "Ordered mass raids on suspected radicals", "Predicted a revolution on 1 May 1920; nothing happened", "His reputation collapsed"] } },
  learn: [
    { h: "Causes of the Red Scare", p: ["- The **Russian Revolution** (1917) and the founding of the Communist International (1919) frightened Americans.\n- **Strikes** in 1919: over 3,000 strikes, including a general strike in Seattle, a police strike in Boston and a huge steel strike.\n- **Bombings**: letter bombs were posted to leading politicians and businessmen in April 1919, and bombs exploded in June.\n- Many radicals were **immigrants**, which linked the Red Scare to fear of immigration."],
      v: {"t": "photo", "src": "lp/scene-27.jpg", "title": "The Seattle General Strike, 1919", "sub": "Shipyard workers walk out. Over 3,000 strikes that year fed fears of revolution", "credit": "Webster & Stevens", "lic": "Public domain"} },
    { h: "The Palmer Raids, 1919–20", p: ["Palmer, helped by a young **J. Edgar Hoover**, ordered raids on the offices of radical groups, trade unions and immigrant clubs. Between November 1919 and January 1920 thousands of people were arrested, often without warrants, and held without trial. About **550 were deported**, including the anarchist Emma Goldman. Very few were found to have done anything illegal."] },
    { h: "Consequences", p: ["Palmer predicted a revolution on **1 May 1920**. Police and troops stood ready; nothing happened. Palmer was ridiculed and the Red Scare faded. But it left lasting suspicion of radicals and immigrants, weakened trade unions and contributed to the Sacco and Vanzetti case."],
      v: { t: "flow", items: [["1917", "Russian Revolution"], ["1919", "Strikes and bombs"], ["Nov 1919–Jan 1920", "Palmer Raids: thousands arrested"], ["1 May 1920", "Predicted revolution doesn't happen"], ["After", "Palmer discredited; suspicion remains"]] } }
  ],
  do: [
    { t: "order", title: "Sequence the Red Scare", how: "Tap the events in the order they happened, starting with the earliest.", items: ["Russian Revolution", "Wave of strikes and letter bombs", "Bomb at Palmer's house", "Palmer Raids begin", "Predicted May Day revolution fails"] },
    { t: "write", title: "Justified or not?", how: "Weigh the evidence.", prompt: "Were the Palmer Raids a justified response to a real threat? Explain your view.", starters: ["There was a real threat because…", "However, the raids…", "Overall…"] }
  ],
  check: [
    { q: "What was the Red Scare?", o: ["Fear of a communist revolution", "A fire in Chicago", "A stock market crash", "A disease"], a: 0, why: "Triggered by the Russian Revolution, strikes and bombs." },
    { q: "Who ordered the raids of 1919–20?", o: ["Hoover", "Palmer", "Coolidge", "Ford"], a: 1, why: "Attorney General A. Mitchell Palmer." },
    { q: "About how many people were deported?", o: ["About 55", "About 550", "About 55,000", "About 5 million"], a: 1, why: "Thousands were arrested." },
    { q: "What happened on 1 May 1920?", o: ["A revolution began", "Nothing: Palmer's prediction failed", "Palmer became President", "Sacco and Vanzetti were executed"], a: 1, why: "Palmer was ridiculed." }
  ],
  exam: { type: "feat", q: "Describe two features of the Red Scare in the USA.",
    model: ["One feature was a wave of strikes and bombings in 1919. There were over 3,000 strikes, including the Seattle general strike and the Boston police strike, and in June 1919 bombs exploded in eight cities, including outside Attorney General Palmer's house.", "Another feature was the Palmer Raids. Between November 1919 and January 1920 thousands of suspected radicals were arrested, often without warrants, and about 550 were deported, including the anarchist Emma Goldman."] },
  review: { discuss: ["Why were immigrants especially targeted?", "Essential question: does fear make a country safer?"] }
},
{
  id: "usa-2-3", book: "usa", ch: 2, n: 3, pages: "32–34", mins: 50,
  title: "The Sacco and Vanzetti case",
  eq: "Can a trial be fair in a time of fear?",
  objectives: ["Describe the case against Sacco and Vanzetti", "Explain why the trial was controversial", "Explain what the case reveals about 1920s America"],
  terms: [["Anarchist", "Someone who wants to abolish all government."], ["Alibi", "Evidence that someone was somewhere else when a crime was committed."], ["Prejudice", "An unfair opinion formed without knowing the facts."]],
  hook: { title: "Two Italian anarchists", text: ["In April 1920 two men were shot dead in a payroll robbery in South Braintree, Massachusetts. Weeks later police arrested Nicola Sacco, a shoemaker, and Bartolomeo Vanzetti, a fish seller. Both were Italian immigrants. Both were anarchists. Both were armed."],
    visual: {"t": "photo", "src": "lp/scene-28.jpg", "title": "Norfolk County Courthouse, Dedham", "sub": "Where Sacco and Vanzetti were tried in 1921", "credit": "Kenneth C. Zirkel", "lic": "CC BY 4.0"} },
  learn: [
    { h: "The case", v: { t: "timeline", items: [["April 1920", "Robbery and murders in South Braintree"], ["May 1920", "Sacco and Vanzetti arrested, carrying guns and anarchist leaflets"], ["1921", "Trial; Judge Webster Thayer; both found guilty and sentenced to death"], ["1925", "Another prisoner, Celestino Madeiros, confesses to the crime"], ["August 1927", "Sacco and Vanzetti executed after years of appeals and worldwide protests"], ["1977", "Massachusetts Governor declares they did not get a fair trial"]] } },
    { h: "Why was the trial controversial?", v: { t: "compare", cols: [{ h: "Evidence against them", items: ["Both were armed when arrested", "Both lied to police at first", "Some witnesses identified them", "Ballistics experts linked Sacco's gun to a bullet"] }, { h: "Doubts and prejudice", items: ["Many witnesses (over 100) supported their alibis, mostly Italian immigrants who were not believed", "Judge Thayer was openly hostile, privately calling them 'anarchist bastards'", "Jury chosen during the Red Scare; no Italians on it", "Ballistics evidence was disputed", "Madeiros confessed in 1925"] }] } },
    { h: "What does the case reveal?", p: ["The case showed how fear of **radicals** and **immigrants** could undermine justice. Supporters around the world, including famous writers and scientists, protested. Historians still argue about whether Sacco was guilty, but most agree the **trial was not fair**."] }
  ],
  do: [
    { t: "sort", title: "Guilty or framed?", how: "Sort the evidence.", buckets: ["Suggests guilt", "Suggests an unfair trial"],
      items: [["Both were carrying guns", 0], ["The judge showed open prejudice", 1], ["They lied to police", 0], ["Alibi witnesses were not believed", 1], ["Ballistics linked a bullet to Sacco's gun", 0], ["Another man confessed in 1925", 1], ["Trial held during the Red Scare", 1]] },
    { t: "write", title: "Your verdict", how: "Be a historian, not a juror.", prompt: "Was the trial of Sacco and Vanzetti fair? Use the evidence on both sides.", starters: ["Some evidence suggests…", "However, the trial was unfair because…", "Overall…"] }
  ],
  check: [
    { q: "What were Sacco and Vanzetti?", o: ["Gangsters", "Italian immigrant anarchists", "Policemen", "Politicians"], a: 1, why: "A shoemaker and a fish seller." },
    { q: "When were they executed?", o: ["1920", "1921", "1927", "1977"], a: 2, why: "After years of appeals." },
    { q: "Who confessed to the crime in 1925?", o: ["Al Capone", "Celestino Madeiros", "Judge Thayer", "Palmer"], a: 1, why: "His confession was ignored." },
    { q: "Why was the trial controversial?", o: ["It was too quick", "The judge was prejudiced and alibi witnesses were ignored", "They confessed", "It took place in Italy"], a: 1, why: "Prejudice against immigrants and radicals." }
  ],
  exam: { type: "int", q: "Extract C suggests that Sacco and Vanzetti were convicted because of prejudice rather than evidence. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
    extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "Sacco and Vanzetti were tried as much for who they were as for what they had done. In the courtroom of Judge Thayer, the words 'Italian' and 'anarchist' weighed more heavily than any bullet. The jury, chosen in the shadow of the Red Scare, needed little persuading." },
    model: ["I mainly agree with the interpretation, although there was some genuine evidence against the two men.", "Extract C is supported by my own knowledge. Judge Thayer was openly hostile, privately calling the men 'anarchist bastards', and the trial took place in 1921 during the Red Scare, when Italians and anarchists were widely feared. Over 100 witnesses, mainly Italian immigrants, supported their alibis but were not believed, and in 1925 Celestino Madeiros confessed.", "However, the interpretation ignores the evidence against them: both were armed when arrested, both lied to the police, and ballistics experts linked a bullet to Sacco's gun.", "Overall, I agree to a large extent: there was some evidence, but prejudice against immigrants and radicals meant the trial was unfair, as Massachusetts itself admitted in 1977."] },
  review: { discuss: ["Why did people around the world protest about this case?", "Essential question: can a trial be fair in a time of fear?"] }
},
{
  id: "usa-2-4", book: "usa", ch: 2, n: 4, pages: "35–36", mins: 45,
  title: "Attitudes towards black Americans",
  eq: "What does freedom mean without equality?",
  objectives: ["Describe the position of black Americans in the South", "Explain the Great Migration and life in the North", "Describe how black Americans responded"],
  terms: [["Jim Crow laws", "Laws in southern states enforcing segregation of black and white people."], ["Segregation", "Separating people by race."], ["Lynching", "Murder by a mob, without trial."], ["Great Migration", "The movement of over a million black Americans from the South to northern cities."]],
  hook: { title: "Leaving the South", text: ["Between 1916 and 1930 over a million black Americans left the rural South for northern cities like Chicago, Detroit and New York. They were escaping poverty, segregation and violence, and looking for jobs and dignity."],
    visual: { t: "map", title: "The Great Migration", base: "us", groups: [{ name: "Southern states with Jim Crow laws", countries: ["Alabama", "Mississippi", "Georgia", "Louisiana", "South Carolina", "North Carolina", "Tennessee", "Arkansas", "Texas", "Florida", "Virginia", "Oklahoma"], c: "a" }], arrows: [{ pts: [[-90.2, 32.3], [-89, 37], [-87.6, 41.9]], c: "k" }, { pts: [[-86.8, 33.5], [-85, 38], [-83.05, 42.3]], c: "k" }, { pts: [[-84.4, 33.7], [-80, 37], [-74.0, 40.7]], c: "k" }, { pts: [[-81, 34], [-77, 38], [-75.2, 39.95]], c: "k" }], markers: [[-87.6, 41.9, "Chicago"], [-83.05, 42.33, "Detroit"], [-74.0, 40.7, "New York (Harlem)"], [-75.16, 39.95, "Philadelphia", "dot", -9]], caption: "Over a million black Americans moved north between 1916 and 1930.", note: "Simplified map" } },
  learn: [
    { h: "The South", p: ["About three-quarters of black Americans lived in the South. **Jim Crow laws** segregated schools, transport, restaurants and even drinking fountains. Black citizens were prevented from voting by literacy tests and poll taxes. Most were poor **sharecroppers**. **Lynching** was common: dozens of black Americans were murdered by mobs each year, and the killers were almost never punished."] },
    { h: "The North", p: ["In the North, black Americans found jobs in factories, but also discrimination: they were the last hired, first fired, paid less and forced into overcrowded **ghettos** such as Chicago's South Side and New York's **Harlem**. In the **'Red Summer' of 1919** there were race riots in over 20 cities; in Chicago 38 people died."] },
    { h: "Responses and achievements", p: ["- The **Harlem Renaissance**: a flowering of black culture, with writers like **Langston Hughes**, jazz musicians and artists.\n- The **NAACP** (National Association for the Advancement of Colored People), led by figures such as W.E.B. Du Bois, campaigned against lynching and segregation through the courts.\n- **Marcus Garvey's** UNIA promoted black pride and independence, attracting hundreds of thousands of supporters."],
      v: { t: "people", items: [{ name: "Langston Hughes", dates: "1901–1967", role: "Poet, Harlem Renaissance", facts: ["Wrote about black life and pride"] }, { name: "W.E.B. Du Bois", dates: "1868–1963", role: "Co-founder of the NAACP", facts: ["Campaigned for civil rights through law"] }, { name: "Marcus Garvey", dates: "1887–1940", role: "Founder of the UNIA", facts: ["Promoted black pride and self-reliance"] }] } }
  ],
  do: [
    { t: "table", title: "South and North compared", how: "Compare the experience of black Americans.", cols: ["In the South", "In the North"], rows: ["Work", "Housing", "Rights and voting", "Violence", "Opportunities"] },
    { t: "write", title: "Why leave?", how: "Explain push and pull.", prompt: "Explain why so many black Americans moved north in the Great Migration. Use 'push' and 'pull' factors.", starters: ["Push factors in the South included…", "Pull factors in the North included…", "However, in the North they still faced…"] }
  ],
  check: [
    { q: "What were Jim Crow laws?", o: ["Laws allowing alcohol", "Laws enforcing segregation in the South", "Immigration laws", "Laws protecting voting rights"], a: 1, why: "They separated black and white people." },
    { q: "What was the Great Migration?", o: ["Immigration from Europe", "The movement of black Americans from South to North", "Farmers moving west", "The Okies moving to California"], a: 1, why: "Over a million people moved." },
    { q: "What was the Harlem Renaissance?", o: ["A political party", "A flowering of black culture in New York", "A court case", "A new law"], a: 1, why: "Writers, musicians and artists." },
    { q: "What did the NAACP campaign against?", o: ["Prohibition", "Lynching and segregation", "Immigration", "Jazz"], a: 1, why: "Mainly through the courts." }
  ],
  exam: { type: "feat", q: "Describe two features of the treatment of black Americans in the southern states in the 1920s.",
    model: ["One feature was segregation under Jim Crow laws. Schools, transport, restaurants and other public places were separated by race, and facilities for black Americans were usually much worse.", "Another feature was violence and the denial of rights. Black Americans were kept from voting by literacy tests and poll taxes, and lynchings by white mobs killed dozens of people every year, with the killers almost never punished."] },
  review: { discuss: ["Was life really better in the North?", "Essential question: what does freedom mean without equality?"] }
},
{
  id: "usa-2-5", book: "usa", ch: 2, n: 5, pages: "37–38", mins: 45,
  title: "The Ku Klux Klan",
  eq: "Why do hate groups grow?",
  objectives: ["Describe the beliefs and methods of the Ku Klux Klan", "Explain why the Klan grew in the 1920s", "Explain why it declined after 1925"],
  terms: [["Ku Klux Klan (KKK)", "A white supremacist organisation, revived in 1915."], ["White supremacy", "The racist belief that white people are superior to others."], ["Imperial Wizard", "The title of the Klan's national leader."]],
  hook: { title: "Five million members", text: ["The original Klan was formed after the Civil War and had faded away. In 1915 it was revived. By the mid-1920s it may have had up to 5 million members, not just in the South but in the North and Midwest too. In 1925 about 40,000 Klansmen marched through Washington, D.C."],
    visual2: { t: "photo", src: "photo-kkk.jpg", title: "The Klan marches on Washington", sub: "Pennsylvania Avenue, Washington DC, 1920s", credit: "Library of Congress (via Wikimedia Commons)", caption: "Tens of thousands of Klan members marched openly through the capital in 1925 and 1926." },
    visual: { t: "bars", title: "Klan membership (estimates)", data: [["1920", 0.1], ["1922", 1], ["1925", 5], ["1930", 0.03]], unit: "Millions of members (estimates vary)", ask: "What happened after 1925? Why?" } },
  learn: [
    { h: "Beliefs and methods", p: ["The Klan said it stood for 'true Americanism'. It was **anti-black, anti-Catholic, anti-Jewish, anti-immigrant and anti-communist**, and claimed to defend Protestant morality. Klansmen wore white robes and hoods and burned crosses to terrorise victims. Its methods included threats, beatings, tar-and-feathering and murder, often targeting black Americans."] },
    { h: "Why did it grow?", p: ["- Fear of **immigrants**, Catholics and Jews, and of change in a modernising society.\n- The Red Scare and suspicion of radicals.\n- **William Simmons** relaunched the Klan in 1915 at Stone Mountain, Georgia, inspired by the film ***The Birth of a Nation*** (1915), which glorified the original Klan.\n- Skilful recruitment and marketing: recruiters were paid for each new member.\n- It offered ordinary white Protestants a sense of belonging and power; some police and politicians were members."] },
    { h: "Decline", p: ["In 1925 **David Stephenson**, Klan leader in Indiana, was convicted of the brutal assault and murder of a young woman. Revelations of corruption followed. Membership collapsed. But the Klan's racism did not disappear, and many of its ideas lived on."],
      v: { t: "flow", items: [["1915", "Klan revived"], ["1920–25", "Rapid growth"], ["1925", "40,000 march in Washington"], ["1925", "Stephenson scandal"], ["1930", "Membership collapses"]] } }
  ],
  do: [
    { t: "sort", title: "Why did the Klan grow and decline?", how: "Sort the reasons.", buckets: ["Reason for growth", "Reason for decline"],
      items: [["Fear of immigrants and Catholics", 0], ["The Stephenson scandal", 1], ["The Birth of a Nation", 0], ["Paid recruiters", 0], ["Revelations of corruption", 1], ["Fear of social change", 0]] },
    { t: "write", title: "Why did people join?", how: "Explain, don't excuse.", prompt: "Why did millions of ordinary Americans join the Klan in the early 1920s?", starters: ["Many joined because…", "The Klan also offered…", "This shows that…"] }
  ],
  check: [
    { q: "When was the Klan revived?", o: ["1865", "1915", "1925", "1933"], a: 1, why: "After the film The Birth of a Nation." },
    { q: "Which group did the Klan NOT target?", o: ["Black Americans", "Catholics", "Jews", "White Protestants"], a: 3, why: "It claimed to defend white Protestants." },
    { q: "About how many members did the Klan have at its peak?", o: ["50,000", "500,000", "Up to 5 million", "50 million"], a: 2, why: "Estimates vary." },
    { q: "What helped cause its decline?", o: ["The Wall Street Crash", "The Stephenson scandal of 1925", "Prohibition", "The New Deal"], a: 1, why: "Membership collapsed." }
  ],
  exam: { type: "feat", q: "Describe two features of the Ku Klux Klan in the 1920s.",
    model: ["One feature was its racist and intolerant beliefs. The Klan was anti-black, anti-Catholic, anti-Jewish and anti-immigrant, claiming to defend white Protestant 'Americanism'.", "Another feature was its violent methods and mass membership. Wearing white robes and hoods, Klansmen burned crosses, beat and murdered victims, and by the mid-1920s the Klan may have had up to 5 million members, with 40,000 marching in Washington in 1925."] },
  review: { discuss: ["Why was the Klan popular outside the South too?", "Essential question: why do hate groups grow?"] },
  teacher: { think: "Present Klan beliefs clearly as racist and false. Avoid reproducing Klan imagery." }
},
{
  id: "usa-2-6", book: "usa", ch: 2, n: 6, pages: "39–41", mins: 45,
  title: "Morals and values: the 'Monkey Trial'",
  eq: "Can a law decide what is true?",
  objectives: ["Describe the clash between traditional and modern values", "Describe the Scopes 'Monkey Trial' of 1925", "Explain its significance"],
  terms: [["Fundamentalism", "Belief that the Bible is literally true in every detail."], ["Evolution", "Charles Darwin's theory that species, including humans, developed over millions of years."], ["Butler Act", "Tennessee law of 1925 banning the teaching of evolution in state schools."]],
  hook: { title: "A trial in Dayton, Tennessee", text: ["In July 1925 the small town of Dayton, Tennessee, was packed with reporters from across the USA and the world. A young biology teacher, John Scopes, was on trial for teaching that humans had evolved. The newspapers called it the 'Monkey Trial'."],
    visual: {"t": "photo", "src": "lp/scene-29.jpg", "title": "The 'Monkey Trial', July 1925", "sub": "Darrow questions Bryan outdoors, in front of a crowd, because of the summer heat", "credit": "Smithsonian Institution", "lic": "No known restrictions"} },
  learn: [
    { h: "A clash of values", p: ["The 1920s saw a clash between **modern, urban America** (jazz, cinema, flappers, science) and **traditional, rural America**, where many people were Protestant **fundamentalists** who believed the Bible was literally true. In the 'Bible Belt' of the South and Midwest, several states tried to ban the teaching of evolution."] },
    { h: "The Scopes Trial", p: ["Tennessee's **Butler Act** (1925) banned teaching evolution. **John Scopes** agreed to test the law. His defence lawyer was the famous **Clarence Darrow**; the prosecution was helped by **William Jennings Bryan**, a former presidential candidate and leading fundamentalist.", "The highlight came when Darrow put Bryan on the stand as an expert on the Bible and asked whether the world was really made in six days. Bryan's answers made him look foolish to many reporters. But Scopes was found **guilty** and fined **$100** (later overturned on a technicality)."],
      v: { t: "people", items: [{ name: "Clarence Darrow", dates: "1857–1938", role: "Defence lawyer", facts: ["Famous for defending unpopular causes"] }, { name: "William Jennings Bryan", dates: "1860–1925", role: "Prosecution", facts: ["Three-time presidential candidate; fundamentalist", "Died days after the trial"] }, { name: "John Scopes", dates: "1900–1970", role: "Biology teacher", facts: ["Fined $100"] }] } },
    { h: "Significance", p: ["Fundamentalists won the case but lost the argument in much of the press, which mocked them. Yet the Butler Act stayed law until 1967, and evolution was left out of many textbooks for decades. The trial showed how deeply divided America was."] }
  ],
  do: [
    { t: "sort", title: "Two Americas", how: "Sort these features.", buckets: ["Modern, urban America", "Traditional, rural America"],
      items: [["Jazz clubs", 0], ["Fundamentalist churches", 1], ["Flappers", 0], ["The Butler Act", 1], ["Hollywood films", 0], ["Support for Prohibition", 1]] },
    { t: "write", title: "Who won?", how: "Weigh it up.", prompt: "Who really won the Monkey Trial? Explain your answer.", starters: ["Legally, …", "However, in the newspapers…", "In the long term…"] }
  ],
  check: [
    { q: "What did the Butler Act ban?", o: ["Alcohol", "Teaching evolution in Tennessee state schools", "Jazz", "Immigration"], a: 1, why: "Passed in 1925." },
    { q: "Who defended Scopes?", o: ["William Jennings Bryan", "Clarence Darrow", "Mitchell Palmer", "Al Capone"], a: 1, why: "A famous lawyer." },
    { q: "What was the verdict?", o: ["Not guilty", "Guilty, fined $100", "Imprisoned for 5 years", "Case dismissed"], a: 1, why: "Later overturned on a technicality." },
    { q: "What is fundamentalism?", o: ["Belief in evolution", "Belief that the Bible is literally true", "A political party", "A type of jazz"], a: 1, why: "Strong in the 'Bible Belt'." }
  ],
  exam: { type: "feat", q: "Describe two features of the Scopes 'Monkey Trial' of 1925.",
    model: ["One feature was the law being tested. Tennessee's Butler Act of 1925 banned teaching evolution in state schools, and biology teacher John Scopes was prosecuted for doing so in Dayton.", "Another feature was the clash between famous lawyers. Clarence Darrow defended Scopes, while William Jennings Bryan, a leading fundamentalist, helped the prosecution; Darrow questioned Bryan about the Bible, embarrassing him, although Scopes was still found guilty and fined $100."] },
  review: { discuss: ["Should laws decide what scientists and teachers can teach?", "Essential question: can a law decide what is true?"] }
},
{
  id: "usa-2-7", book: "usa", ch: 2, n: 7, pages: "42–48", mins: 55,
  title: "Prohibition and the gangsters",
  eq: "What happens when a law is impossible to enforce?",
  objectives: ["Explain why Prohibition was introduced", "Describe how people broke the law and the rise of gangsters", "Explain why Prohibition failed and was repealed"],
  terms: [["Prohibition", "The ban on making, selling and transporting alcohol, 1920–33."], ["Bootlegger", "Someone who made or smuggled illegal alcohol."], ["Speakeasy", "An illegal bar."], ["Repeal", "To cancel a law."]],
  hook: { title: "Chicago, 14 February 1929", text: ["On St Valentine's Day 1929, men dressed as police officers lined seven members of a rival gang against a garage wall in Chicago and shot them dead. Everyone suspected Al Capone. Nobody was ever convicted."],
    visual: { t: "profile", name: "Al Capone", dates: "1899–1947", role: "Chicago gang leader", facts: ["Controlled bootlegging, gambling and speakeasies in Chicago", "Earned tens of millions of dollars a year", "Bribed police, judges and politicians", "Jailed in 1931, for tax evasion"], verdict: "A symbol of how Prohibition fed organised crime." } },
  learn: [
    { h: "Why Prohibition?", p: ["The **18th Amendment** (1919, in force January 1920) and the **Volstead Act** banned alcohol. Supporters, such as the **Anti-Saloon League** and the **Women's Christian Temperance Union**, argued that alcohol caused crime, poverty, domestic violence and lost working days. Many Protestants saw drink as sinful, and during the war brewing was linked to German-Americans."] },
    { h: "Breaking the law", p: ["- **Speakeasies**: illegal bars, thousands in big cities.\n- **Bootleggers** smuggled alcohol from Canada and the Caribbean.\n- **Moonshine**: home-made alcohol, sometimes poisonous.\n- There were too few **Prohibition agents** to enforce the law, and many were corrupt."] },
    { h: "Gangsters", p: ["Organised crime made fortunes from illegal alcohol. In Chicago, **Al Capone** ran an empire of speakeasies, gambling and protection rackets, bribing police and officials. Gang wars killed hundreds. The **St Valentine's Day Massacre** (1929) shocked the nation. Capone was finally jailed in 1931, not for murder but for **tax evasion**."],
      v: { t: "photo", src: "photo-prohibition.jpg", title: "Pouring away the evidence", sub: "Agents empty barrels of alcohol into a sewer, New York, 1920s", credit: "Library of Congress (via Wikimedia Commons)", caption: "Raids like this were well publicised, but most illegal alcohol was never found." } },
    { h: "Why was it repealed?", p: ["- It was **impossible to enforce**: millions of ordinary Americans kept drinking.\n- It **fuelled organised crime** and corruption.\n- The government lost **tax** revenue; during the Depression, legal alcohol could create jobs and taxes.\n- Public opinion turned against it.", "The **21st Amendment** repealed Prohibition in **December 1933**."],
      v2: { t: "timeline", items: [["Jan 1920", "Prohibition begins"], ["1920s", "Speakeasies, bootlegging, gang wars"], ["Feb 1929", "St Valentine's Day Massacre"], ["1931", "Capone jailed for tax evasion"], ["Dec 1933", "21st Amendment repeals Prohibition"]] } }
  ],
  do: [
    { t: "sort", title: "Arguments for and against", how: "Sort the arguments.", buckets: ["For Prohibition", "Against Prohibition"],
      items: [["Alcohol causes domestic violence", 0], ["It is impossible to enforce", 1], ["Drinking is sinful", 0], ["It gives gangsters huge profits", 1], ["Workers miss less work", 0], ["The government loses tax revenue", 1], ["It encourages corruption", 1]] },
    { t: "rank", title: "Why did Prohibition fail?", how: "Rank the reasons.", items: ["Too few agents to enforce it", "Millions of people wanted to drink", "Corruption of police and officials", "The power of gangsters", "The Depression made tax revenue vital"], justify: "Explain your top choice." }
  ],
  check: [
    { q: "Which amendment introduced Prohibition?", o: ["18th", "19th", "21st", "1st"], a: 0, why: "In force from January 1920." },
    { q: "What was a speakeasy?", o: ["A radio station", "An illegal bar", "A police raid", "A jazz dance"], a: 1, why: "Thousands in big cities." },
    { q: "What was Al Capone jailed for?", o: ["Murder", "Tax evasion", "Bootlegging", "Bribery"], a: 1, why: "In 1931." },
    { q: "When was Prohibition repealed?", o: ["1929", "1931", "1933", "1941"], a: 2, why: "The 21st Amendment, December 1933." }
  ],
  exam: { type: "int", q: "Extract C suggests that Prohibition failed mainly because of the power of the gangsters. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
    extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "Prohibition handed the cities to the gangsters. With millions of dollars flowing in from illegal beer and whisky, men like Al Capone could buy policemen, judges and mayors. No law could survive against an enemy so rich and so ruthless." },
    model: ["I partly agree. The gangsters made Prohibition impossible to enforce, but the deeper reason it failed was that millions of ordinary Americans wanted to drink.", "Extract C is right that gangsters were powerful. Al Capone made tens of millions of dollars a year, bribed police and officials, and gang wars such as the St Valentine's Day Massacre of 1929 showed how ruthless they were.", "However, gangsters only made money because so many Americans kept drinking in speakeasies, buying bootleg and making moonshine. There were also far too few Prohibition agents, and many were corrupt. The Depression added another reason: legal alcohol would bring jobs and taxes, which helped lead to repeal in 1933.", "Overall, the gangsters were a major symptom of Prohibition's failure, but the main cause was public demand for alcohol, which made the law unenforceable."] },
  review: { discuss: ["Can you think of other laws that are hard to enforce? What makes them so?", "Essential question: what happens when a law is impossible to enforce?"], task: "Book exam guidance Part (b) (pp. 47–48): source comparison practice." }
}
]);
