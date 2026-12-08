/* Companion content: lessons, glossary, pairing rules and extra quiz questions.
   Written in my own words from the ideas in Kobrand's KES 101 training series. */
const chipList=a=>`<div class="fam">${a.map(x=>`<span>${x}</span>`).join("")}</div>`;
const LESSONS2=[
 {k:"grid",ic:"✦",t:"The tasting grid",s:"The same steps for every glass",h:`<p>A grid keeps you from jumping straight to "I like it." Work the same steps in the same order every time and you can compare any two glasses fairly.</p>
  <div class="steps"><div><b>1</b>Sight</div><div><b>2</b>Smell</div><div><b>3</b>Taste</div><div><b>4</b>Finish</div><div><b>5</b>Verdict</div></div>
  <p><b>Sight:</b> color, clarity, bubbles.<br><b>Smell:</b> swirl, then sniff and name what you find.<br><b>Taste:</b> a small sip, rolled over the tongue. Sweetness, acidity, tannin, alcohol, body and flavor.<br><b>Finish:</b> swallow or spit, then notice how long the flavor lasts.<br><b>Verdict:</b> pull the clues together into one sentence.</p>
  <p>Cleanse your palate with a plain cracker or bread first. Candy, gum, coffee or soda leave flavors that spoil the first sip. If you taste many wines, spit, so your senses stay sharp.</p>`},
 {k:"sight",ic:"1",t:"Sight",s:"What the glass shows you",h:`<p>Hold the glass at an angle against something white. Is it white, red or pink? Which shade? Clear or cloudy? Any bubbles?</p>
  <p><b>Whites</b> run from pale straw to gold as they age or see oak. <b>Reds</b> run from purple-ruby when young to garnet and brick with age.</p>
  <p>Swirl and watch the streaks, called legs or tears, run down the glass. More legs point to more alcohol, which usually means a fuller body.</p>
  <p>Cloudy sake is not a flaw: <i>nigori</i> is left unfiltered on purpose.</p>`},
 {k:"smell",ic:"2",t:"Smell",s:"Use the aroma tree",h:`<p>Smell is most of what we call taste. Without it we would only get sweet, sour, bitter and salty. Swirl to mix the wine with air, put your nose over the glass and sniff.</p>
  <p>Sort what you smell into a family first, then get specific. The aroma tree groups them like this:</p>
  <p><b>Fruity:</b> citrus (lemon, orange, grapefruit), berry (blackberry, raspberry, cassis), tree fruit (apple, peach, apricot), tropical (pineapple, banana, melon), dried (raisin, fig, prune).</p>
  ${chipList(["Floral: violet, rose, honeysuckle","Spices: pepper, clove, cinnamon","Nutty: almond, hazelnut","Caramelized: honey, butterscotch, chocolate","Woody: cedar, vanilla, smoke","Earthy: mushroom, dusty","Vegetative: cut grass, bell pepper, hay"])}
  <p>A wet-cardboard or musty smell can mean the bottle is corked, which is a fault, not a style.</p>`},
 {k:"taste",ic:"3",t:"Taste",s:"Where you feel each element",h:`<p>These building blocks can be sensed and compared. They are objective, unlike "I like it."</p>
  <p><b>Sweetness:</b> felt first on the tip of the tongue. It is residual sugar left in the wine.<br><b>Acidity:</b> the crisp, fresh, mouth-watering part, strongest along the sides of the tongue. Good acidity is a plus, and it helps wine go with food. Use words like crisp, lively or tart rather than sour.<br><b>Tannin:</b> a drying, grippy feeling, like strong tea. It comes from grape skins, seeds and stems, so reds have more. It softens with age.<br><b>Alcohol:</b> warmth, especially at the back of the throat.<br><b>Oak:</b> a slight drying feel plus vanilla, toast or spice aromas. It adds body and complexity.</p>
  <p>Quality shows up as balance: all the pieces present and none shouting over the others.</p>
  <p>Highest in tannin: bold reds such as California Cabernet, red Bordeaux, Shiraz and Barolo. Lowest: most whites, Beaujolais and Pinot Noir.</p>`},
 {k:"sweetfruit",ic:"≠",t:"Sweet is not fruity",s:"The most common mix-up",h:`<p><b>Sweet</b> is a taste on the tongue that comes from sugar. <b>Fruity</b> is an aroma and flavor you pick up through your nose. Almost every wine smells of fruit, but only a few are sweet.</p>
  <p>A dry Sauvignon Blanc can taste "sweet" to someone because of its ripe fruit flavors. A Moscato really is sweet. Try one after the other and the difference is easy to feel.</p>
  <p>This matters when you are helping someone choose: customers often use the wrong word for what they like.</p>`},
 {k:"finish",ic:"4",t:"Finish",s:"Count the seconds",h:`<p>After you swallow or spit, notice what is left. How does your mouth feel? Do flavors linger, and for how long?</p>
  <p>Under about 5 seconds is short, 5 to 10 medium, longer is long. A long, pleasant finish is one of the most reliable signs of a well-made wine.</p>
  <p>Wine changes as it warms in the glass, so come back to it a few minutes later.</p>`},
 {k:"bigsix",ic:"6",t:"The Big Six grapes",s:"Light to full, three whites and three reds",h:`<p>Six grapes cover most of what people order in the U.S. Learn these and you can place almost any bottle.</p>
  <div class="card" style="margin:6px 0"><b>Whites</b><br>Light: Pinot Grigio<br>Medium: Sauvignon Blanc<br>Full: Chardonnay</div>
  <div class="card" style="margin:6px 0"><b>Reds</b><br>Light: Pinot Noir<br>Medium: Merlot<br>Full: Cabernet Sauvignon</div>
  <p>See the Kobrand bottles for each:</p>
  <div class="fam"><button data-a="goexplore" data-v="Pinot Grigio">Pinot Grigio</button><button data-a="goexplore" data-v="Sauvignon Blanc">Sauvignon Blanc</button><button data-a="goexplore" data-v="Chardonnay">Chardonnay</button><button data-a="goexplore" data-v="Pinot Noir">Pinot Noir</button><button data-a="goexplore" data-v="Merlot">Merlot</button><button data-a="goexplore" data-v="Cabernet Sauvignon">Cabernet Sauvignon</button></div>`},
 {k:"oldnew",ic:"⇄",t:"Old World vs New World",s:"Same grape, different accent",h:`<p>Taste a French Chardonnay beside a California one and the lesson is obvious.</p>
  <p>A Mâconnais white Burgundy, such as Pouilly-Fuissé, is often made without oak. Expect citrus, apple, mineral notes and a clean, fresh finish. Many California Chardonnays spend longer in oak and show riper tropical fruit, butterscotch and toast.</p>
  <p>Neither is better. The point is to notice what place and winemaking do to one grape.</p>
  <div class="fam"><button data-a="goexplore" data-v="Pouilly">Pouilly-Fuissé</button><button data-a="goexplore" data-v="Sonoma County Chardonnay">Sonoma Chardonnay</button></div>`},
 {k:"lingo",ic:"Aa",t:"Vino lingo",s:"Words to describe what you taste",h:`<p>Good words make your notes useful to someone else. Pick the ones that fit:</p>
  <p><b>Color</b></p>${chipList(["pale","straw","gold","amber","ruby","purple","garnet","brick","brilliant","hazy"])}
  <p><b>Aroma</b></p>${chipList(["fragrant","floral","citrusy","earthy","fresh","delicate","pronounced","subtle","complex","aromatic"])}
  <p><b>Body and balance</b></p>${chipList(["light","silky","soft","round","velvety","crisp","full","robust","elegant","harmonious","austere"])}
  <p><b>Finish</b></p>${chipList(["short","clean","lingering","long","smooth","tannic","dry","luscious","bitter"])}`},
 {k:"pairing",ic:"♦",t:"Food and wine pairing",s:"Principles that work almost every time",h:`<p>Pairing is personal, so treat these as a head start, not rules.</p>
  <p><b>Watch acidity.</b> High-acid wines are the most versatile with food. Acidic foods such as tomatoes, citrus or goat cheese suit acidic wines like Sauvignon Blanc and Pinot Grigio. A very acidic dish can make a rich Chardonnay taste flat and a tannic Cabernet taste hard.</p>
  <p><b>Salt and spice want fruit or a touch of sweet.</b> Soy-seasoned and spicy dishes are good with light, fruity wines such as Riesling, Gewürztraminer, Pinot Noir, Beaujolais or sparkling.</p>
  <p><b>Use a bridge ingredient.</b> Goat cheese on a salad links it to Sauvignon Blanc. Peppercorns link a sauce to a peppery Syrah. Toasted nuts link a dish to a toasty Chardonnay.</p>
  <p><b>Mirror or contrast.</b> Chardonnay with creamy chowder mirrors richness. Crisp Riesling with rich roast pork contrasts it, and each bite makes you want the next sip.</p>
  <p><b>Match weight.</b> Delicate dishes need delicate wines, bold dishes need bold ones. Whites, lightest to boldest: Pinot Grigio, Riesling, Sauvignon Blanc, Chardonnay. Reds: Pinot Noir, Sangiovese, Merlot, Syrah, Cabernet.</p>
  <p><b>Go easy on oak.</b> Heavily oaked wines often taste hard with food. Unoaked styles are friendlier.</p>
  <p><b>Dessert:</b> the wine should be sweeter than the dessert. Port suits dark chocolate better than milk chocolate.</p>
  <button class="btn sm" data-a="tab" data-v="pair">Try the pairing finder</button>`},
 {k:"sake",ic:"酒",t:"Sake in one page",s:"Grades and how to read them",h:`<p>Sake is brewed from rice, water, koji and yeast. The rice is polished before brewing, and more polishing usually gives a more delicate, fragrant sake.</p>
  <p><b>Junmai:</b> rice only, usually fuller and savory.<br><b>Honjozo:</b> a little distilled alcohol added, lighter and drier.<br><b>Ginjo and Daiginjo:</b> highly polished, fragrant, fruity and floral.<br><b>Nigori:</b> cloudy, creamy and softly sweet.<br><b>Sparkling, umeshu and yuzu:</b> friendly starting points for newcomers.</p>
  <p>Chill the delicate ones. Richer junmai can be served cool or gently warm.</p>
  <button class="btn sm" data-a="goexplore" data-v="Junmai">See the sakes</button>`},
 {k:"spirits",ic:"♨",t:"Spirits in one page",s:"Brandy, gin, liqueurs, shochu and soju",h:`<p><b>Brandy (Armagnac, Cognac):</b> distilled from wine and aged in oak, so look for dried fruit, vanilla and spice. Sip neat.<br><b>Gin:</b> a neutral spirit flavored with juniper and other botanicals.<br><b>Liqueurs and amari:</b> sweetened spirits flavored with fruit, herbs or coffee. Amaro is bitter-herbal, usually Italian.<br><b>Shochu and soju:</b> clear Asian spirits, lighter than whiskey or brandy. Flavored sojus are sweet.<br><b>Grappa:</b> distilled from the grape skins and seeds left after pressing.</p>
  <p>Use the same grid, but go gently: look at color, smell from a distance, take a very small sip and note the warmth and the finish.</p>`},
 {k:"made",ic:"⚗",t:"How wine is made",s:"From vine to bottle",h:`<p><b>Four things make wines differ:</b> climate and weather, soil and site, grape variety, and what the grower and winemaker do.</p>
  <p><b>The vine's year:</b> budbreak, flowering, veraison (the grapes change color), harvest.</p>
  <p><b>White wine:</b> harvest, crush and press, ferment, mature, bottle.<br><b>Red wine:</b> harvest, crush, ferment on the skins and press, malolactic fermentation, mature, bottle.</p>
  <p><b>Alcoholic fermentation:</b> sugar plus yeast makes alcohol, carbon dioxide and heat.<br><b>Malolactic fermentation:</b> bacteria turn sharp malic acid into softer lactic acid. This is where a buttery note can come from.</p>
  <p><b>Aging</b> can happen in stainless steel, cement or wood, in small barrels or large vats, in American or French oak. Each shapes the taste.</p>`},
 {k:"whatis",ic:"?",t:"What is wine?",s:"A few good facts",h:`<p>Wine is fermented fruit juice, usually from grapes. Fermented apple juice is cider.</p>
  <p>Wines fall into three families: table, sparkling and fortified (port is the best known).</p>
  <p>There are thousands of grape varieties in the world, but only a small fraction are planted in large amounts. A single barrel holds roughly 740 pounds of grapes, which becomes about 59 gallons, 295 bottles or around 1,180 glasses.</p>`},
 {k:"serve",ic:"°",t:"Serving temperature",s:"Chill it right",h:`<p><b>Sparkling and whites:</b> well chilled, about 45 to 50°F. <b>Rosé:</b> chilled. <b>Light reds:</b> a little cool. <b>Full reds and port:</b> just under room temperature.</p>
  <p>Too cold hides aroma, and too warm makes wine taste flabby. A wine will warm in the glass, so start a bit cooler.</p>`},
 {k:"discovery",ic:"?!",t:"Ask before you suggest",s:"Discovery questions for the team",staff:1,h:`<p>People often describe what they like with the wrong words, so ask before you recommend.</p>
  <p><b>Try:</b> "What do you usually like to drink?" "Do you prefer lighter or bigger wines?" "Is this for a meal, and what are you eating?" "Anything you have not enjoyed?"</p>
  <p>If someone says they love White Zinfandel, they are telling you they like a little sweetness, not that they want a bone-dry white. If someone says a wine is "too sweet," check whether they meant sweet or just very fruity.</p>
  <p>Do not pre-judge or intimidate. Offer all the options, starting with the best, and never invent an answer. Say you will find out.</p>`},
 {k:"service",ic:"♜",t:"Wine service basics",s:"Present, open, pour",staff:1,h:`<p><b>Present:</b> show the label to the host, say the name and vintage aloud, and let them confirm.</p>
  <p><b>Open still wine:</b> cut the foil below the lip, wipe the top, twist the worm into the center of the cork, and ease the cork straight out. Do not pop it. Wipe the top again and set the cork by the host.</p>
  <p><b>Open sparkling wine:</b> drape a napkin over the top, loosen the cage while holding the cork, then twist the bottle (not the cork) and ease it out so it sighs rather than pops. The pressure inside is high, so keep control of the cork the whole time.</p>
  <p><b>Pour:</b> a small taste for the host first, then the guests, with the host last. Fill glasses about half full and pour lightly if the bottle must stretch.</p>
  <p><b>Decant</b> an old wine with sediment, a young wine that needs air, or for show.</p>
  <p>Know your list, the main grapes and their body styles, and your top sellers with their pairings. Suggest at every step: a drink to start, wine with the meal, and port or an after-dinner drink. Never say prices aloud; point to them on the list.</p>`},
 {k:"legal",ic:"21",t:"Please enjoy responsibly",s:"For adults of legal drinking age",h:`<p>This guide is for people 21 and over. Taste in small pours, spit if you are driving, and never drink and drive. This preview is unofficial and built from public product information and Kobrand's educational ideas.</p>`}
];

const FOODS=[
 {k:"shellfish",e:"🦐",t:"Shellfish, light fish, salads",tip:"Crisp, unoaked whites and bubbles keep the dish fresh.",f:i=>(i.type==="white"&&i.acid>=4&&i.body<=3)||i.type==="spark"},
 {k:"poultry",e:"🍗",t:"Chicken, pork, creamy sauces",tip:"Medium-bodied whites or light, fruity reds match the richness.",f:i=>(i.type==="white"&&i.body>=3&&i.body<=4)||(i.type==="red"&&i.body<=3)||i.type==="rose"},
 {k:"redmeat",e:"🥩",t:"Steak, lamb, rich roasts",tip:"Fat and protein soften tannin, so full-bodied reds shine.",f:i=>i.type==="red"&&i.body>=4&&i.tannin>=3},
 {k:"spicy",e:"🌶️",t:"Spicy, salty or soy-seasoned",tip:"Fruity, lower-alcohol or slightly sweet wines. Bubbles and rosé also work.",f:i=>i.type==="spark"||i.type==="rose"||((i.type==="white"||i.type==="sake")&&i.sweet>=2&&i.sweet<=3)},
 {k:"tomato",e:"🍕",t:"Tomato sauces, pizza, pasta",tip:"Acidic food needs an acidic wine. Look for lively, medium-bodied reds.",f:i=>i.type==="red"&&i.acid>=3&&i.body<=4&&i.tannin<=3},
 {k:"cheese",e:"🧀",t:"Goat cheese, tangy bites",tip:"Tangy meets tangy, so go for a zesty, high-acid white.",f:i=>i.type==="white"&&i.acid>=4},
 {k:"smoked",e:"🐟",t:"Smoked or salty starters",tip:"Acidity cuts salt and smoke, which is why bubbles love smoked salmon.",f:i=>i.type==="spark"||(i.type==="white"&&i.acid>=4)},
 {k:"sushi",e:"🍣",t:"Sushi and Japanese dishes",tip:"Clean, delicate sakes and crisp whites keep the flavors clear.",f:i=>(i.type==="sake"&&i.sweet<=2&&i.body<=3)||(i.type==="white"&&i.acid>=4&&i.body<=2)},
 {k:"dessert",e:"🍰",t:"Dessert and chocolate",tip:"The wine should be sweeter than the dessert. Port suits dark chocolate.",f:i=>i.type==="dessert"||i.type==="port"||(i.type==="spark"&&i.sweet>=3)}
];

const EXTRA_CONCEPTS=[
 ["Where do you first notice sweetness on the tongue?",["The tip","The sides","The back of the throat","The roof of the mouth"],0,"Sweetness registers first on the tip of the tongue. Acidity is strongest along the sides."],
 ["Which sensation comes from tannin?",["Drying, astringent grip","Warmth in the throat","Mouth-watering tingle","Creamy sweetness"],0,"Tannin dries and grips, like strong tea. It comes from grape skins, seeds and stems."],
 ["Which word should you prefer over \"sour\" when describing good acidity in wine?",["Crisp","Burnt","Flat","Heavy"],0,"Crisp, lively or tart describe pleasant acidity. Sour suggests something closer to vinegar."],
 ["A customer says they like White Zinfandel. What are they telling you?",["They like a little sweetness","They want a bone-dry white","They want a heavy oaky red","They want sparkling wine"],0,"White Zinfandel has some residual sugar, so the preference points to a touch of sweetness."],
 ["What is the difference between sweet and fruity?",["Sweet is sugar on the tongue, fruity is aroma and flavor","They are the same thing","Fruity is on the tongue, sweet is in the nose","Sweet means high alcohol"],0,"Sweetness is a taste from residual sugar. Fruitiness is an aroma and flavor, and most dry wines have plenty."],
 ["Which Big Six grape is the full-bodied white?",["Chardonnay","Pinot Grigio","Sauvignon Blanc","Pinot Noir"],0,"The whites run light to full: Pinot Grigio, Sauvignon Blanc, Chardonnay."],
 ["Which Big Six grape is the light-bodied red?",["Pinot Noir","Merlot","Cabernet Sauvignon","Chardonnay"],0,"The reds run light to full: Pinot Noir, Merlot, Cabernet Sauvignon."],
 ["Why does acidic food (like tomato) make a tannic red taste harsh?",["High food acidity makes tannic wine seem hard","It adds sugar to the wine","It lowers the alcohol","It removes the color"],0,"Very acidic food can make a tannic wine seem hard and tinny, which is why tomato and Cabernet clash."],
 ["With a dessert, the wine should be...",["Sweeter than the dessert","Drier than the dessert","The same as a red table wine","Served warm"],0,"If the wine is less sweet than the dessert, it tastes dull and bland."],
 ["What is a bridge ingredient?",["A food that ties a dish to a wine","A type of oak barrel","A winemaking acid","A kind of glass"],0,"Goat cheese on a salad, for example, links the dish to a tangy Sauvignon Blanc."],
 ["What does malolactic fermentation do?",["Turns sharp malic acid into softer lactic acid","Turns sugar into alcohol","Removes the tannin","Adds bubbles"],0,"Bacteria convert malic acid to lactic acid, softening the wine and sometimes adding a buttery note."],
 ["What does alcoholic fermentation produce?",["Alcohol, carbon dioxide and heat","Only water","Tannin and color","Malic acid"],0,"Yeast turns sugar into alcohol, carbon dioxide and heat."],
 ["Which stage comes at veraison?",["Grapes change color","The grapes are harvested","Buds appear","The wine is bottled"],0,"Veraison is when the grapes begin to ripen and change color, just before harvest."],
 ["When opening sparkling wine, what should you do?",["Cover the cork with a napkin and ease it out","Shake the bottle","Pop the cork as loudly as possible","Remove the wire cage and let go"],0,"There is high pressure in the bottle, so keep control of the cork and let it ease out."],
 ["Who gets the first small pour at the table?",["The host, to approve the wine","The oldest guest","The server","The guest on the left"],0,"The host tastes first, then guests are served and the host is served last."],
 ["Which wines are usually lowest in tannin?",["Most whites, Beaujolais, Pinot Noir","Cabernet and Barolo","Bordeaux and Shiraz","Port"],0,"Reds like Cabernet, Bordeaux, Shiraz and Barolo are high in tannin. Whites and Pinot Noir are low."],
 ["Which sake style is cloudy and creamy?",["Nigori","Daiginjo","Honjozo","Futsushu"],0,"Nigori is coarsely filtered and left cloudy, giving it a soft, creamy character."],
 ["What is grappa made from?",["Grape skins and seeds left after pressing","Rice","Juniper berries","Sugar cane"],0,"Grappa is distilled from the pomace left after grapes are pressed."],
 ["Which food pairs best with a salty, soy-seasoned dish?",["A wine with a touch of sweetness","A very dry, tannic red","A heavily oaked white","Plain water only"],0,"Soy's saltiness dulls many wines. A hint of sweetness brings balance."],
 ["What is a good first step when you taste several wines?",["Cleanse your palate with a plain cracker","Eat something sweet","Have a coffee","Skip the smell step"],0,"Plain crackers or bread reset your palate. Sweet or strong flavors would distort the first sip."]
];
