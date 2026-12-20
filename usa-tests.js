/* USA · Unit tests and full exam practice (Unit 2 · Historical Investigation) */
addTests([
{ id: "test-usa-1", book: "usa", ch: 1, mins: 35, title: "Unit test: the Roaring Twenties",
  qs: [
    { q: "When did the USA enter the First World War?", o: ["1914", "1917", "1918", "1916"], a: 1, why: "Late entry meant fewer losses." },
    { q: "What does laissez-faire mean?", o: ["Strict regulation", "Leaving business alone", "High taxes", "State ownership"], a: 1, why: "The Republican approach." },
    { q: "When did Ford introduce the moving assembly line?", o: ["1908", "1913", "1920", "1927"], a: 1, why: "At Highland Park." },
    { q: "What was hire purchase?", o: ["Renting workers", "Paying for goods in instalments", "Buying shares", "A tariff"], a: 1, why: "'Buy now, pay later'." },
    { q: "What was the first talkie?", o: ["The Jazz Singer", "Modern Times", "King Kong", "Metropolis"], a: 0, why: "1927." },
    { q: "Who was Babe Ruth?", o: ["A jazz star", "A baseball star", "A film star", "A gangster"], a: 1, why: "Sport drew huge crowds." },
    { q: "What did the 19th Amendment do?", o: ["Banned alcohol", "Gave women the vote", "Limited immigration", "Created tariffs"], a: 1, why: "1920." },
    { q: "Who were the flappers?", o: ["Farmers", "Young, fashionable, mostly urban women", "Gangsters", "Pilots"], a: 1, why: "Not typical of all women." },
    { q: "Why did farm prices fall in the 1920s?", o: ["Shortages", "Over-production", "Prohibition alone", "Too few farmers"], a: 1, why: "Plus falling European demand." },
    { q: "Which industry declined in the 1920s?", o: ["Cars", "Coal", "Radio", "Advertising"], a: 1, why: "Replaced by oil and electricity." }
  ],
  exams: [
    { type: "feat", q: "Describe two features of the changing position of women in the 1920s." },
    { type: "int", q: "Extract C suggests that the boom of the 1920s benefited all Americans. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
      extract: { label: "Extract C", origin: "Extract written for this course", text: "The 1920s were years of plenty. New cars filled the roads, radios filled the living rooms and money filled the stock market. For the first time, ordinary Americans could share in the good things of life." } }
  ] },
{ id: "test-usa-2", book: "usa", ch: 2, mins: 35, title: "Unit test: social tensions in the 1920s",
  qs: [
    { q: "What did the 1924 Immigration Act use as its base?", o: ["1910 census", "1890 census", "1920 census", "1850 census"], a: 1, why: "To favour northern Europeans." },
    { q: "Who ordered the 1919–20 raids on radicals?", o: ["Palmer", "Hoover", "Coolidge", "Capone"], a: 0, why: "Attorney General A. Mitchell Palmer." },
    { q: "When were Sacco and Vanzetti executed?", o: ["1920", "1921", "1927", "1933"], a: 2, why: "After years of appeals." },
    { q: "What were Jim Crow laws?", o: ["Alcohol laws", "Segregation laws in the South", "Immigration laws", "Union laws"], a: 1, why: "Separating black and white people." },
    { q: "What was the Great Migration?", o: ["Europeans to America", "Black Americans moving north", "Okies to California", "Americans to Europe"], a: 1, why: "Over a million people." },
    { q: "About how many members did the KKK have at its peak?", o: ["50,000", "500,000", "Up to 5 million", "50 million"], a: 2, why: "Mid-1920s." },
    { q: "What did the Butler Act ban?", o: ["Alcohol", "Teaching evolution in Tennessee", "Jazz", "Strikes"], a: 1, why: "Tested in the Scopes trial." },
    { q: "Who defended John Scopes?", o: ["Bryan", "Darrow", "Palmer", "Long"], a: 1, why: "Clarence Darrow." },
    { q: "Which amendment introduced Prohibition?", o: ["18th", "19th", "21st", "14th"], a: 0, why: "In force from 1920." },
    { q: "What was Al Capone jailed for?", o: ["Murder", "Tax evasion", "Bootlegging", "Bribery"], a: 1, why: "1931." }
  ],
  exams: [
    { type: "feat", q: "Describe two features of the Palmer Raids." },
    { type: "src", q: "How far does Source A support the evidence of Source B about Prohibition? Explain your answer.",
      sources: [
        { label: "Source A", origin: "Written for this course: a temperance campaigner's view, 1919", text: "The saloon is the enemy of the home. It takes the working man's wages, fills the jails and leaves wives and children hungry. With alcohol banned, America will be a cleaner, safer and more prosperous nation." },
        { label: "Source B", origin: "Written for this course: a Chicago journalist's view, 1929", text: "The saloons are closed, but the city has never been wetter. Every street has its speakeasy, every policeman his price. The gangs grow rich, the jails are full of small bootleggers, and the big men are never touched." }
      ] }
  ] },
{ id: "test-usa-3", book: "usa", ch: 3, mins: 35, title: "Unit test: the USA in Depression, 1929–33",
  qs: [
    { q: "What was Black Tuesday?", o: ["24 Oct 1929", "29 Oct 1929", "4 Mar 1933", "1 Jan 1930"], a: 1, why: "Over 16 million shares sold." },
    { q: "What does buying on the margin mean?", o: ["Buying with borrowed money", "Buying cheaply", "Buying abroad", "Selling shares"], a: 0, why: "Very risky." },
    { q: "What is a run on a bank?", o: ["A robbery", "Many withdrawing money at once", "A bank opening", "A loan"], a: 1, why: "Thousands of banks failed." },
    { q: "What did the Hawley–Smoot Tariff do?", o: ["Raised import taxes", "Cut taxes", "Helped farmers", "Created jobs"], a: 0, why: "Others retaliated." },
    { q: "What caused the Dust Bowl?", o: ["Floods", "Drought and over-ploughing", "Pollution", "Earthquakes"], a: 1, why: "Topsoil blew away." },
    { q: "Who were the Okies?", o: ["Gangsters", "Migrant farming families", "Bankers", "Soldiers"], a: 1, why: "Many went to California." },
    { q: "What was a Hooverville?", o: ["A dam", "A shanty town", "A bank", "A law"], a: 1, why: "Named to blame Hoover." },
    { q: "What did the Bonus Marchers want?", o: ["Votes", "Early payment of a promised bonus", "Jobs", "Land"], a: 1, why: "1932." },
    { q: "What did the RFC do?", o: ["Gave money to the unemployed", "Lent money to banks and businesses", "Built Hoovervilles", "Paid veterans"], a: 1, why: "1932." },
    { q: "Who won the 1932 election?", o: ["Hoover", "Roosevelt", "Long", "Landon"], a: 1, why: "472 electoral votes to 59." }
  ],
  exams: [
    { type: "feat", q: "Describe two features of Hoovervilles." },
    { type: "int", q: "Extract C suggests that Hoover did nothing to deal with the Depression. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
      extract: { label: "Extract C", origin: "Extract written for this course", text: "While the queues outside the soup kitchens grew longer, the President waited for prosperity to return by itself. Believing that government should not interfere, Hoover sat in the White House and did nothing." } }
  ] },
{ id: "test-usa-4", book: "usa", ch: 4, mins: 35, title: "Unit test: Roosevelt and the New Deal",
  qs: [
    { q: "What were the 3 Rs?", o: ["Relief, Recovery, Reform", "Rights, Rules, Rewards", "Reading, Writing, Arithmetic", "Recovery, Rearmament, Revolution"], a: 0, why: "The New Deal's aims." },
    { q: "What was the bank holiday?", o: ["A day off", "Closing all banks while they were checked", "A tax cut", "A celebration"], a: 1, why: "March 1933." },
    { q: "What were fireside chats?", o: ["Radio broadcasts", "Cabinet meetings", "Newspaper columns", "Rallies"], a: 0, why: "Roosevelt spoke to the nation." },
    { q: "What did the CCC do?", o: ["Pensions", "Conservation jobs for young men", "Bank insurance", "Union rights"], a: 1, why: "About 2.5 million served." },
    { q: "Why did the AAA pay farmers to produce less?", o: ["To raise prices", "To save soil", "To feed Europe", "To build dams"], a: 0, why: "Over-production kept prices low." },
    { q: "What was the Blue Eagle?", o: ["NRA symbol", "A dam", "A plane", "A bank"], a: 0, why: "'We Do Our Part'." },
    { q: "How many states did the TVA cover?", o: ["One", "Three", "Seven", "Ten"], a: 2, why: "A poor region." },
    { q: "About how many people did the WPA employ?", o: ["850,000", "8.5 million", "85 million", "85,000"], a: 1, why: "Over its life." },
    { q: "What did the Social Security Act create?", o: ["Pensions and unemployment insurance", "Union rights", "Dams", "Bank insurance"], a: 0, why: "1935." },
    { q: "What share of farms had electricity by 1941?", o: ["10%", "35%", "75%", "100%"], a: 1, why: "Thanks partly to the REA." }
  ],
  exams: [
    { type: "feat", q: "Describe two features of the Second New Deal." },
    { type: "src", q: "How far does Source A support the evidence of Source B about the Civilian Conservation Corps (CCC)? Explain your answer.",
      sources: [
        { label: "Source A", origin: "Written for this course: a CCC member's letter home, 1934", text: "We plant trees from morning till evening and the food is better than anything we had at home. The money goes straight to you, Ma, so the little ones can eat. I've put on ten pounds and I feel like I'm worth something again." },
        { label: "Source B", origin: "Written for this course: a critic's article, 1935", text: "The CCC takes young men off the streets and puts them in camps in the woods, run like an army. It is useful work, perhaps, but it is temporary, and it does nothing for the millions of older men with families who need a real job." }
      ] }
  ] },
{ id: "test-usa-5", book: "usa", ch: 5, mins: 35, title: "Unit test: opposition to the New Deal",
  qs: [
    { q: "Which agency did the Schechter case strike down?", o: ["TVA", "NRA", "CCC", "WPA"], a: 1, why: "1935." },
    { q: "What was court-packing?", o: ["Abolishing the Court", "Adding up to six judges", "Electing judges", "Moving the Court"], a: 1, why: "1937, rejected by Congress." },
    { q: "When was the Liberty League founded?", o: ["1929", "1934", "1937", "1941"], a: 1, why: "By wealthy businessmen." },
    { q: "Why did businessmen dislike the Wagner Act?", o: ["It lowered taxes", "It supported unions", "It built dams", "It banned alcohol"], a: 1, why: "Union rights." },
    { q: "What was Share Our Wealth?", o: ["Long's plan", "Coughlin's show", "Townsend's pension", "Sinclair's EPIC"], a: 0, why: "Huey Long, 1934." },
    { q: "Who was the 'radio priest'?", o: ["Long", "Coughlin", "Townsend", "Sinclair"], a: 1, why: "Up to 40 million listeners." },
    { q: "What did Townsend propose?", o: ["$200 a month for over-60s", "State farms", "Limits on fortunes", "Ending the New Deal"], a: 0, why: "They had to spend it." },
    { q: "What happened to unemployment in 1938?", o: ["Fell to zero", "Rose to about 19%", "Stayed at 14%", "Rose to 40%"], a: 1, why: "Recession." },
    { q: "Which New Deal aim had the most lasting effect?", o: ["Relief", "Recovery", "Reform", "None"], a: 2, why: "Social Security, unions, regulation." },
    { q: "What do many historians say ended the Depression?", o: ["The AAA", "War production", "The Supreme Court", "Prohibition"], a: 1, why: "From 1940–41." }
  ],
  exams: [
    { type: "feat", q: "Describe two features of Father Coughlin's opposition to the New Deal." },
    { type: "int", q: "Extract C suggests that the main opposition to the New Deal came from the Supreme Court. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
      extract: { label: "Extract C", origin: "Extract written for this course", text: "Roosevelt could ignore the millionaires of the Liberty League and outlast the radio preachers. What he could not ignore were nine judges who, with a stroke of the pen, could sweep away years of work." } }
  ] },
{ id: "mock-usa", book: "usa", ch: 0, mins: 50, title: "Full exam practice: the USA, 1918–41",
  blurb: "A full Historical Investigation question, as in Unit 2 Section A: answer (a), (b) and (c). 30 marks · about 50 minutes.",
  qs: [],
  exams: [
    { type: "feat", q: "Describe two features of the Ku Klux Klan in the 1920s." },
    { type: "src", q: "How far does Source A support the evidence of Source B about the impact of the Great Depression? Explain your answer.",
      sources: [
        { label: "Source A", origin: "Written for this course: a social worker's report, Chicago, 1932", text: "Families of five and six are living in one room without heat. The men go out each morning looking for work and come back each evening without it. Children are coming to school too hungry to learn. The charities have run out of money." },
        { label: "Source B", origin: "Written for this course: a farmer's memories of Oklahoma in the 1930s", text: "Wheat wasn't worth the cost of cutting it. The bank took the farm in '33, and then the dust came and took what was left. We loaded the truck and headed for California, like everyone else on our road." }
      ] },
    { type: "int", q: "Extract C suggests that the main reason for the Wall Street Crash was speculation. How far do you agree with this interpretation? Explain your answer, using Extract C and your own knowledge of the historical context.",
      extract: { label: "Extract C", origin: "Extract written for this course in the style of a modern history of the USA", text: "By 1929 the stock market had become a casino. Shoeshine boys and schoolteachers borrowed money to buy shares they knew nothing about, certain that prices could only go up. When the music stopped, the crash was inevitable." } }
  ] }
]);
