/* Germany · Chapter 5 · Germany and the occupied territories during the Second World War (book pp. 93–110) */
addLessons([
{
  id: "de-5-1", book: "germany", ch: 5, n: 1, pages: "94–97", mins: 60,
  title: "Nazi policies towards the Jews: ghettos, death squads and the Final Solution",
  eq: "How could ordinary people take part in genocide, and why must we remember?",
  objectives: ["Describe the ghettos set up in occupied Poland", "Describe the actions of the death squads (Einsatzgruppen)", "Explain the Final Solution and the death camps"],
  terms: [["Ghetto", "A closed-off area of a city where Jews were forced to live."], ["Einsatzgruppen", "SS death squads that followed the German army into the USSR, shooting Jews and others."], ["Final Solution", "The Nazi plan to murder all the Jews of Europe."], ["Holocaust", "The murder of about six million Jews by the Nazis and their collaborators. Also called the Shoah."]],
  hook: { title: "Six million", text: ["Between 1939 and 1945 the Nazis and their collaborators murdered about **six million Jews**: two-thirds of the Jews of Europe, including about one and a half million children. They also murdered Roma and Sinti people, disabled people, Soviet prisoners of war, Poles and many others.", "Behind every number was a person with a name, a family and a life."],
    visual: { t: "timeline", title: "From persecution to genocide", items: [["Sept 1939", "Germany invades Poland: about 2 million more Jews under Nazi rule"], ["1939–41", "Jews forced into **ghettos**: Łódź (1940), Warsaw (1940)"], ["June 1941", "Germany invades the USSR; **Einsatzgruppen** begin mass shootings"], ["Sept 1941", "Babi Yar, near Kiev: over 33,000 Jews shot in two days"], ["Dec 1941", "First death camp, Chełmno, begins killing with gas"], ["Jan 1942", "**Wannsee Conference** organises the 'Final Solution'"], ["1942–44", "Death camps in occupied Poland: Treblinka, Sobibór, Bełżec, Majdanek, Auschwitz-Birkenau"], ["Jan 1945", "Soviet troops liberate Auschwitz"]] } },
  learn: [
    { h: "The ghettos", p: ["After conquering Poland, the Nazis forced Jews into **ghettos**, sealed areas of cities surrounded by walls and guards. The **Warsaw ghetto** held over 400,000 people in a tiny area. Food rations were starvation level; disease spread quickly. Tens of thousands died of hunger and typhus. In **April 1943** Jews in the Warsaw ghetto rose up against the Germans and held out for nearly a month."] },
    { h: "The death squads", p: ["When Germany invaded the USSR in June 1941, SS **Einsatzgruppen** followed the army. Helped by police units and local collaborators, they rounded up Jews in towns and villages and **shot** them at pits and ravines. At **Babi Yar** near Kiev, over 33,000 Jews were murdered in two days in September 1941. Over a million Jews were killed this way."] },
    { h: "The Final Solution", p: ["At the **Wannsee Conference** in January 1942, senior Nazis led by Reinhard Heydrich organised the 'Final Solution': the murder of all Europe's Jews. Jews from across occupied Europe were transported by train to **death camps** in occupied Poland, where most were murdered in gas chambers on arrival. At **Auschwitz-Birkenau** about one million Jews were murdered.", "Some prisoners were used as forced labour. In Auschwitz, the Polish priest **Maximilian Kolbe** volunteered to die in place of another prisoner in 1941."],
      v: { t: "map", title: "Ghettos, concentration camps and death camps", region: [6, 46.5, 27, 56], groups: [{ name: "Germany", countries: ["Germany", "Austria"], c: "n" }, { name: "Occupied Poland", countries: ["Poland"], c: "#c8c1b4" }], markers: [[19.2, 50.03, "Auschwitz-Birkenau", "x"], [22.05, 52.63, "Treblinka", "x"], [23.55, 51.45, "Sobibór", "x"], [23.46, 50.37, "Bełżec", "x", -9], [18.73, 52.15, "Chełmno", "x", -9], [22.6, 51.22, "Majdanek", "x", -9], [21.0, 52.23, "Warsaw ghetto", "dot"], [19.45, 51.76, "Łódź ghetto", "dot", -9], [11.47, 48.27, "Dachau", "ring"], [11.25, 51.02, "Buchenwald", "ring"], [13.26, 52.77, "Sachsenhausen", "ring", -9], [9.9, 52.76, "Bergen-Belsen", "ring"], [13.15, 53.19, "Ravensbrück", "ring"]], caption: "✕ death camps · ○ concentration camps · ● ghettos. The death camps were built in occupied Poland, at the heart of Europe's Jewish population.", note: "Simplified map" } },
    { h: "Remembering", p: ["After the war, survivors' testimony, Nazi records and the evidence of the camps proved the scale of the crime. Today Holocaust Memorial Day (27 January, the day Auschwitz was liberated) remembers the victims. Studying the Holocaust helps us understand how prejudice, propaganda and indifference can lead to genocide."],
      v: { t: "stats", items: [["≈ 6 million", "Jews murdered"], ["≈ 1.5 million", "of them children"], ["≈ 1 million", "Jews murdered at Auschwitz-Birkenau"]] } }
  ],
  do: [
    { t: "order", title: "Stages of the Holocaust", how: "Put the stages in order.", items: ["Persecution in Germany (1933–39)", "Ghettos in occupied Poland", "Mass shootings by the Einsatzgruppen", "Wannsee Conference", "Deportation to death camps", "Liberation of the camps"] },
    { t: "write", title: "Why remember?", how: "Reflect carefully and respectfully.", prompt: "Why is it important to study and remember the Holocaust today? Use what you have learned in this lesson and in lesson 4.7.", starters: ["It is important because…", "The Holocaust shows how…", "Remembering the victims means…"] }
  ],
  check: [
    { q: "What was a ghetto?", o: ["A death camp", "A sealed area of a city where Jews were forced to live", "A Nazi youth camp", "A prison for soldiers"], a: 1, why: "The Warsaw ghetto held over 400,000 people." },
    { q: "Who were the Einsatzgruppen?", o: ["Resistance fighters", "SS death squads", "Allied soldiers", "Factory workers"], a: 1, why: "They shot over a million Jews in the USSR." },
    { q: "What was decided at the Wannsee Conference (January 1942)?", o: ["To invade the USSR", "The organisation of the 'Final Solution'", "To surrender", "To build the autobahns"], a: 1, why: "Led by Reinhard Heydrich." },
    { q: "About how many Jews were murdered in the Holocaust?", o: ["60,000", "600,000", "About 6 million", "60 million"], a: 2, why: "Two-thirds of Europe's Jews." }
  ],
  exam: { type: "b", q: "Explain two ways in which Nazi policies towards the Jews changed during the Second World War.",
    model: ["One way was the creation of ghettos. After the invasion of Poland in 1939, Jews were forced into sealed ghettos such as Warsaw, which held over 400,000 people. Because food was kept at starvation level, tens of thousands died of hunger and disease.", "Another way was the move to mass murder. After the invasion of the USSR in 1941, Einsatzgruppen shot over a million Jews, and at the Wannsee Conference in January 1942 the 'Final Solution' was organised. This led to Jews from across Europe being deported to death camps such as Auschwitz-Birkenau, where about six million Jews in total were murdered."] },
  review: { discuss: ["What does the Holocaust teach us about prejudice and propaganda?", "Why do historians stress individual stories as well as numbers?", "Essential question: how could ordinary people take part in genocide, and why must we remember?"], task: "Quiet reflection: students write a short, respectful response to the essential question. Teacher may share survivor testimony resources." },
  teacher: { think: "The most sensitive lesson in the course. Establish ground rules; no simulation or role-play. Monitor students' wellbeing; allow quiet reflection. No graphic images are used in this lesson by design." }
},
{
  id: "de-5-2", book: "germany", ch: 5, n: 2, pages: "98–100", mins: 50,
  title: "The Home Front: rationing, total war and women",
  eq: "What happens to ordinary life when a country goes to total war?",
  objectives: ["Describe rationing and shortages in wartime Germany", "Explain the move to 'total war' after 1943", "Describe the changing role of women during the war"],
  terms: [["Rationing", "Limiting the amount of food and goods each person can buy."], ["Total war", "Using every person and resource for the war effort."], ["Albert Speer", "Minister of Armaments from 1942, who reorganised war production."], ["Forced labour", "Millions of foreign workers and prisoners made to work in Germany."]],
  hook: { title: "'Do you want total war?'", text: ["On 18 February 1943, two weeks after the disaster at Stalingrad, Goebbels spoke to a hand-picked crowd in Berlin's Sportpalast. 'Do you want total war?' he shouted. The crowd roared 'Yes!' Germany's war was entering a new, desperate stage."],
    visual: { t: "scene", art: "rally", title: "The Sportpalast speech, 18 February 1943", sub: "Goebbels calls for total war" } },
  learn: [
    { h: "Rationing and shortages", p: ["Rationing began as soon as war broke out in **1939**, for food, clothing and soap. At first Germany lived well by taking food from conquered countries. As the war turned, rations were cut: meat, fat and coffee became scarce, and people relied on substitutes like acorn 'coffee'. Fuel and clothing were in short supply."] },
    { h: "Total war", p: ["After defeat at **Stalingrad** (February 1943), Goebbels declared **total war**:", "- Non-essential businesses such as luxury shops and restaurants were closed.\n- **Albert Speer** reorganised armaments production, which rose sharply until 1944.\n- Women aged 17–45 were required to register for work (1943).\n- **Over 7 million foreign workers** and prisoners were forced to work in Germany by 1944.\n- In late 1944 the **Volkssturm** called up boys and old men to fight."],
      v: { t: "stats", items: [["1939", "rationing begins"], ["Feb 1943", "total war declared"], ["7 million+", "forced foreign workers by 1944"]] } },
    { h: "The changing role of women", p: ["Nazi ideas said women belonged at home, so at first the government was reluctant to make women work. But labour shortages forced a change: women worked in factories, on farms, as nurses and as auxiliaries for the army, and from 1943 they had to register for war work. Still, compared with Britain, Germany mobilised women slowly."],
      v: { t: "compare", cols: [{ h: "Before the war", items: ["'Children, kitchen, church'", "Married women pushed out of many jobs", "Rewards for large families"] }, { h: "During the war", items: ["Women needed in factories and farms", "Registration for work from 1943", "Army auxiliaries, nurses", "Running homes alone amid bombing and shortages"] }] } },
    { h: "Evacuation", p: ["From 1940, millions of children were evacuated from cities to the countryside to escape bombing, often in camps run by the Hitler Youth."] }
  ],
  do: [
    { t: "sort", title: "Early war or total war?", how: "Sort each feature by period.", buckets: ["1939–42", "1943–45 (total war)"],
      items: [["Rationing begins", 0], ["Goebbels' Sportpalast speech", 1], ["Food taken from conquered countries", 0], ["Women must register for work", 1], ["Luxury shops closed", 1], ["Volkssturm of boys and old men", 1]] },
    { t: "write", title: "A diary entry", how: "Imagine you are a German woman in a city in 1944.", prompt: "Write a short diary entry describing your daily life. Mention at least four features of the home front.", starters: ["Today I queued for…", "At the factory…", "Last night the sirens…"] }
  ],
  check: [
    { q: "When did rationing begin in Germany?", o: ["1933", "1939", "1943", "1945"], a: 1, why: "As soon as the war started." },
    { q: "What event led Goebbels to declare 'total war'?", o: ["D-Day", "Defeat at Stalingrad", "The July Plot", "The invasion of Poland"], a: 1, why: "February 1943." },
    { q: "Who reorganised armaments production from 1942?", o: ["Albert Speer", "Robert Ley", "Rudolf Hess", "Ernst Röhm"], a: 0, why: "Production rose until 1944." },
    { q: "How many foreign forced workers were in Germany by 1944?", o: ["About 70,000", "About 700,000", "Over 7 million", "About 70 million"], a: 2, why: "Many were treated brutally." }
  ],
  exam: { type: "b", q: "Explain two effects of the Second World War on the German Home Front.",
    model: ["One effect was rationing and shortages. Rationing of food, clothing and soap began in 1939, and as the war turned against Germany rations were cut, so meat, fat and coffee became scarce. As a result, daily life became increasingly hard for ordinary Germans.", "Another effect was the move to total war after Stalingrad in 1943. Luxury businesses were closed, Albert Speer increased armaments production and women aged 17–45 had to register for work. This led to the whole of German society being organised for the war, including over 7 million foreign forced workers."] },
  review: { discuss: ["Why was the Nazi government slow to make women work?", "How did the war change the lives of German civilians?", "Essential question: what happens to ordinary life when a country goes to total war?"] }
},
{
  id: "de-5-3", book: "germany", ch: 5, n: 3, pages: "101–102", mins: 45,
  title: "The effects of Allied bombing",
  eq: "Can bombing break a nation's will?",
  objectives: ["Describe the Allied bombing campaign against Germany", "Explain the effects of bombing on German civilians, industry and morale"],
  terms: [["Area bombing", "Bombing whole cities rather than specific targets, to destroy homes, industry and morale."], ["Firestorm", "A fire so intense it creates its own winds, sucking in air and burning everything."], ["Morale", "People's spirit and willingness to keep going."]],
  hook: { title: "Hamburg, July 1943", text: ["In late July 1943, British and American bombers attacked Hamburg for over a week. One night the fires joined into a firestorm with temperatures of hundreds of degrees. About 40,000 people were killed and much of the city was destroyed."],
    visual: { t: "photo", src: "photo-nuremberg.jpg", title: "A German city in ruins", sub: "Nuremberg, 1945", credit: "US Army / US government (via Wikimedia Commons)", caption: "Allied bombing destroyed much of Germany's cities by 1945." } },
  learn: [
    { h: "The bombing campaign", p: ["From 1942 Britain's Bomber Command, led by Arthur Harris, used **area bombing** against German cities. The Americans bombed by day, aiming at industry. Major raids hit **Cologne** (1942), **Hamburg** (1943), **Berlin** (1943–45) and **Dresden** (February 1945, about 25,000 killed)."],
      v: { t: "map", title: "Major Allied bombing targets", region: [-2, 47, 16, 56], groups: [{ name: "Germany", countries: ["Germany"], c: "n" }, { name: "Britain", countries: ["United Kingdom"], c: "b" }], arrows: [{ pts: [[0.5, 52.6], [5, 53.6], [9.7, 53.6]], c: "b" }, { pts: [[0.5, 52.0], [3.5, 51.2], [6.7, 50.95]], c: "b" }, { pts: [[0.8, 52.3], [7, 52.7], [13.0, 52.5]], c: "b" }, { pts: [[0.8, 51.6], [7, 51.1], [13.4, 51.05]], c: "b" }], markers: [[10.0, 53.55, "Hamburg (1943)", "ring"], [6.96, 50.94, "Cologne (1942)", "ring", -9], [13.4, 52.52, "Berlin", "ring"], [13.74, 51.05, "Dresden (1945)", "ring"], [7.0, 51.45, "Ruhr industry", "ring", -9], [11.08, 49.45, "Nuremberg", "ring"]], note: "Simplified map" } },
    { h: "Effects", v: { t: "compare", cols: [{ h: "On civilians", items: ["Hundreds of thousands killed (estimates up to about 600,000)", "Millions made homeless", "Evacuation of children", "Constant fear and sleepless nights in shelters"] }, { h: "On industry", items: ["Production was disrupted but kept rising until 1944", "Factories moved underground or out of cities", "Attacks on oil and transport in 1944–45 were very damaging"] }, { h: "On morale", items: ["Did not cause a collapse", "Many people grew bitter and tired", "Some blamed the regime; others the Allies", "Propaganda promised 'revenge weapons'"] }] } }
  ],
  do: [
    { t: "sort", title: "Effects of bombing", how: "Sort the effects.", buckets: ["Civilians", "Industry", "Morale"],
      items: [["Millions made homeless", 0], ["Factories moved underground", 1], ["People grew exhausted and bitter", 2], ["Children evacuated", 0], ["Oil plants destroyed in 1944", 1], ["Propaganda promised revenge weapons", 2]] },
    { t: "write", title: "Did it work?", how: "Use evidence.", prompt: "How far did Allied bombing achieve its aims of destroying German industry and morale?", starters: ["Bombing damaged…", "However, production…", "Morale…"] }
  ],
  check: [
    { q: "What is area bombing?", o: ["Bombing only military targets", "Bombing whole cities", "Dropping leaflets", "Bombing from submarines"], a: 1, why: "To destroy homes, industry and morale." },
    { q: "About how many died in the Hamburg firestorm of 1943?", o: ["4,000", "40,000", "400,000", "4 million"], a: 1, why: "Much of the city was destroyed." },
    { q: "When was Dresden bombed?", o: ["1940", "1942", "February 1945", "1946"], a: 2, why: "About 25,000 were killed." },
    { q: "Did bombing cause German morale to collapse?", o: ["Yes, immediately", "No, Germans kept going despite great suffering", "It made them surrender in 1943", "It had no effect at all"], a: 1, why: "Morale suffered but did not break." }
  ],
  exam: { type: "b", q: "Explain two effects of Allied bombing on the German people.",
    model: ["One effect was huge loss of life and homes. Area bombing of cities such as Hamburg in 1943, where a firestorm killed about 40,000 people, and Dresden in 1945 killed hundreds of thousands of civilians and left millions homeless. As a result, many families were evacuated and lived in fear.", "Another effect was on morale and daily life. Constant raids meant sleepless nights in shelters and growing exhaustion. However, this did not lead to a collapse: many Germans kept working, and propaganda promised revenge, so bombing made life miserable without breaking the will to continue."] },
  review: { discuss: ["Was area bombing justified? What arguments did people make at the time and since?", "Essential question: can bombing break a nation's will?"] }
},
{
  id: "de-5-4", book: "germany", ch: 5, n: 4, pages: "103–105", mins: 50,
  title: "Opposition: the Edelweiss Pirates and the White Rose",
  eq: "What does courage look like under a dictatorship?",
  objectives: ["Describe youth opposition: the Edelweiss Pirates and the Swing Youth", "Describe the White Rose group", "Explain why opposition grew during the war"],
  terms: [["Edelweiss Pirates", "Groups of working-class young people who rejected the Hitler Youth and, in some cases, fought back."], ["Swing Youth", "Middle-class young people who loved banned jazz and swing music."], ["White Rose", "Student group in Munich that distributed anti-Nazi leaflets, 1942–43."]],
  hook: { title: "Six leaflets", text: ["In 1942–43 a small group of Munich students secretly printed six leaflets calling on Germans to resist Hitler. On 18 February 1943 Hans and Sophie Scholl scattered copies in their university. A caretaker saw them. Four days later they were executed."],
    visual: { t: "people", items: [{ name: "Sophie Scholl", dates: "1921–1943", role: "White Rose", facts: ["Student at Munich University", "Executed 22 February 1943, aged 21"] }, { name: "Hans Scholl", dates: "1918–1943", role: "White Rose", facts: ["Medical student; had served on the Eastern Front", "Executed with his sister"] }] } },
  learn: [
    { h: "Youth opposition", p: ["- **Edelweiss Pirates**: working-class teenagers, mainly in western cities like Cologne, who refused to join the Hitler Youth, went hiking, sang banned songs and attacked Hitler Youth patrols. Some helped escaped prisoners and deserters. In **November 1944, 13 people linked to the Edelweiss Pirates were publicly hanged in Cologne**.\n- **Swing Youth**: middle-class young people who listened and danced to banned American jazz, wore their hair long and mocked Nazi values. Some were sent to camps."],
      v: { t: "scene", art: "jazz", title: "Swing Youth", sub: "Rebellion through music and style" } },
    { h: "The White Rose", p: ["The White Rose was formed in 1942 by students including **Hans and Sophie Scholl** and Christoph Probst, with their professor Kurt Huber. Shocked by what they had seen and heard of the mass murder in the east, they wrote **six leaflets** condemning the Nazis and calling for passive resistance. After their arrest the core members were tried by the People's Court and **executed**. A copy of their leaflet was smuggled to Britain, and the RAF dropped thousands over Germany."] },
    { h: "Church opposition", p: ["In 1941 the Catholic **Bishop von Galen** of Münster preached openly against the Nazi programme of murdering disabled people ('euthanasia'). The programme was officially stopped soon afterwards, though killings continued in secret."] },
    { h: "Why did opposition grow?", p: ["- Defeats such as Stalingrad showed Germany might lose.\n- News of atrocities spread.\n- Bombing and shortages caused bitterness.\n- Young people resented being forced into the Hitler Youth.", "But open opposition remained small and very dangerous; most Germans conformed."] }
  ],
  do: [
    { t: "table", title: "Compare the groups", how: "Fill in the table.", cols: ["Edelweiss Pirates", "Swing Youth", "White Rose"], rows: ["Who they were", "What they did", "How the Nazis responded", "How serious a threat?"] },
    { t: "rank", title: "Most effective opposition?", how: "Rank these from most to least effective.", items: ["The White Rose", "The Edelweiss Pirates", "The Swing Youth", "Bishop von Galen"], justify: "Explain what 'effective' means to you, and why your top choice was most effective." }
  ],
  check: [
    { q: "Who were the Edelweiss Pirates?", o: ["SS officers", "Working-class youths who rejected the Hitler Youth", "University students", "Army officers"], a: 1, why: "Mainly in western cities like Cologne." },
    { q: "What did the White Rose do?", o: ["Planted bombs", "Wrote and distributed anti-Nazi leaflets", "Played jazz", "Hid Jewish children"], a: 1, why: "Six leaflets, 1942–43." },
    { q: "When were Hans and Sophie Scholl executed?", o: ["1939", "February 1943", "July 1944", "May 1945"], a: 1, why: "Four days after their arrest." },
    { q: "What did Bishop von Galen preach against in 1941?", o: ["Rationing", "The murder of disabled people", "The Hitler Youth", "Jazz"], a: 1, why: "The 'euthanasia' programme." }
  ],
  exam: { type: "a", q: "What impression does the author give about the White Rose group? You must use Extract A to explain your answer.",
    extract: { origin: "Extract written for this course in the style of a modern history of German resistance", text: "They had no weapons, no organisation to speak of and no chance of success. What they had were a duplicating machine, a few hundred envelopes and the conviction that silence was itself a crime. The students of the White Rose knew exactly what they were risking. That they went ahead anyway, and faced the executioner with such composure, is why Germany remembers them today." },
    model: ["The author gives the impression that the White Rose was hopelessly weak in practical terms but morally very brave. The repetition of 'no weapons, no organisation… no chance of success' stresses how little they had, contrasted with 'a duplicating machine' and 'a few hundred envelopes'.", "The author also clearly admires them. Phrases such as 'the conviction that silence was itself a crime' and facing death 'with such composure' create a respectful, admiring tone, suggesting their importance lies in their courage and example."] },
  review: { discuss: ["Was it worth risking death to distribute leaflets?", "Why did most Germans not resist?", "Essential question: what does courage look like under a dictatorship?"] }
},
{
  id: "de-5-5", book: "germany", ch: 5, n: 5, pages: "106–110", mins: 55,
  title: "The July Bomb Plot and the end of the Third Reich",
  eq: "Why did it take so long to stop Hitler?",
  objectives: ["Describe the July Bomb Plot of 1944 and why it failed", "Judge the extent of opposition to Hitler", "Describe Hitler's death and the end of the Third Reich"],
  terms: [["July Bomb Plot", "The attempt by army officers to kill Hitler on 20 July 1944."], ["Wolf's Lair", "Hitler's headquarters in East Prussia, where the bomb exploded."], ["Unconditional surrender", "Surrender without any terms: Germany surrendered on 7–8 May 1945."]],
  hook: { title: "A briefcase under the table", text: ["On 20 July 1944, Colonel Claus von Stauffenberg placed a briefcase containing a bomb under the map table at Hitler's headquarters and left the room. At 12.42 it exploded. Four people died. Hitler survived."],
    visual: { t: "profile", name: "Claus von Stauffenberg", dates: "1907–1944", role: "Army officer; leader of the July Plot", facts: ["Badly wounded in North Africa: lost an eye, his right hand and two fingers", "Came to see Hitler as a criminal leading Germany to ruin", "Planted the bomb on 20 July 1944", "Shot in Berlin that same night"] } },
  learn: [
    { h: "The July Bomb Plot, 20 July 1944", p: ["By 1944 some army officers, diplomats and aristocrats (such as the Kreisau Circle and the former army chief of staff **General Ludwig Beck**) believed Hitler must be removed to save Germany. Their plan, **Operation Valkyrie**, was to kill Hitler and use the reserve army to take control of Berlin.", "**Why it failed**: the briefcase was moved behind a heavy oak table leg, shielding Hitler; the meeting was in a wooden hut, not a concrete bunker, so the blast escaped; only one of two bombs was primed; and the plotters in Berlin hesitated when news came that Hitler was alive."],
      v: { t: "flow", title: "20 July 1944", items: [["12.42", "Bomb explodes at the Wolf's Lair"], ["Afternoon", "Stauffenberg flies to Berlin; plotters act slowly"], ["Evening", "News: Hitler is alive; troops stay loyal"], ["Night", "Stauffenberg and others shot in Berlin"], ["After", "About 5,000 people executed in revenge"]] } },
    { h: "How much opposition was there?", v: { t: "compare", cols: [{ h: "Signs of opposition", items: ["Youth groups: Edelweiss Pirates, Swing Youth", "White Rose students", "Church leaders like Galen and Niemöller", "Army officers: the July Plot", "Communist and socialist underground groups"] }, { h: "Limits", items: ["Small, divided groups", "Terror made resistance deadly", "Propaganda and loyalty to Hitler", "Many Germans benefited or conformed", "Army oath of loyalty"] }] } },
    { h: "The end of the Third Reich", p: ["After D-Day (June 1944) the Allies advanced from the west; the Red Army advanced from the east. In April 1945 Soviet forces reached Berlin. On **30 April 1945**, Hitler killed himself in his bunker. Germany **surrendered unconditionally on 7–8 May 1945**. Germany was occupied and divided by the Allies; leading Nazis were tried at **Nuremberg** in 1945–46."],
      v: { t: "timeline", items: [["6 June 1944", "D-Day: Allies land in France"], ["20 July 1944", "July Bomb Plot fails"], ["Jan 1945", "Red Army liberates Auschwitz; enters Germany"], ["April 1945", "Soviet troops reach Berlin"], ["30 April 1945", "Hitler kills himself"], ["7–8 May 1945", "Germany surrenders"]] } }
  ],
  do: [
    { t: "rank", title: "Why did the plot fail?", how: "Rank the reasons.", items: ["The briefcase was moved behind a table leg", "The meeting was in a wooden hut", "Only one bomb was primed", "The plotters in Berlin hesitated", "Most of the army stayed loyal"], justify: "Explain your top choice." },
    { t: "write", title: "Why so little opposition?", how: "Bring together the whole course.", prompt: "Why was there so little effective opposition to Hitler between 1933 and 1945? Give at least three reasons.", starters: ["One reason was the police state, because…", "Another was propaganda…", "A third was…"] }
  ],
  check: [
    { q: "Who planted the bomb on 20 July 1944?", o: ["Hans Scholl", "Claus von Stauffenberg", "Erwin Rommel", "Martin Niemöller"], a: 1, why: "At the Wolf's Lair." },
    { q: "Why did Hitler survive?", o: ["He wasn't there", "The briefcase was shielded by a table leg and the hut let the blast escape", "The bomb was a fake", "He was warned"], a: 1, why: "Several things went wrong." },
    { q: "When did Hitler die?", o: ["20 July 1944", "30 April 1945", "8 May 1945", "1946"], a: 1, why: "He killed himself in his Berlin bunker." },
    { q: "When did Germany surrender?", o: ["November 1918", "7–8 May 1945", "6 June 1944", "January 1945"], a: 1, why: "Unconditional surrender." }
  ],
  exam: { type: "c", q: "'The main reason for the lack of effective opposition to Hitler was the Nazi police state.' How far do you agree? Explain your answer.", stimulus: ["The Gestapo and the SS", "Propaganda"],
    model: ["I partly agree. The police state made opposition extremely dangerous, but propaganda and genuine support explain why so few Germans wanted to oppose Hitler at all.", "The police state was very important. The SS and Gestapo arrested opponents without trial, and the People's Court sentenced them to death: the White Rose members were executed within days, and about 5,000 people were killed after the July Plot. Fear stopped most people from speaking out.", "Propaganda was also important. Goebbels controlled radio, newspapers and films, building the cult of Hitler and spreading fear of communists and Jews. Many Germans, especially young people raised in the Hitler Youth, genuinely admired Hitler.", "Other factors mattered too: many Germans benefited from jobs and national recovery in the 1930s, the army had sworn an oath of loyalty, and opposition groups were small and divided.", "Overall, the police state was the main reason opposition failed, because it crushed every group that tried. But propaganda and the regime's popularity explain why so few tried in the first place."] },
  review: { discuss: ["If the July Plot had succeeded, how might history have been different?", "Were the July plotters heroes, even though some had served Hitler for years?", "Essential question: why did it take so long to stop Hitler?"], task: "Book exam guidance Part (a) (pp. 109–110): final practice before the unit test." }
}
]);
