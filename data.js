/* EDITABLE CONTENT: edit text, names and file paths here */
const CATS=['Body','Door','Lock','Solutions'];
const STATS=[[80,'Believe that the number of available lockers is insufficient.'],[75,'Believe that the current locker size is too small.'],[70,'Believe that lockers are poorly organized inside and need shelves and separate compartments.']];
const IMPORT=[['🎒','Reducing physical burden','They reduce carrying heavy books, laptops, and personal belongings throughout the university day.'],['🗄️','Personal storage','They provide students with designated spaces to store their personal belongings.'],['⏱️','Convenience','Students can easily access their belongings between lectures and activities.'],['📚','Organization','They help students keep their educational materials and personal items organized.'],['🔒','Security','Lockers with keys or padlocks provide an additional level of protection for personal belongings.']];
const DESIGN=[['📏','Size','Lockers should have enough space for books, bags, and personal belongings.'],['🧱','Material','Durable materials such as steel and suitable wood-based panels.'],['🛡️','Safety','Strong doors and reliable locking mechanisms are important.'],['♿','Accessibility','Lockers should be placed at comfortable heights for different users.'],['🌬️','Ventilation','Ventilation openings can help improve airflow inside the lockers.']];
const TEAM='[Team names]';

/* ----- Thinking hats (from the team's Six Thinking Hats sheet) ----- */
const HATS=[
{n:'White',s:'Facts and information',c:'#f4f4f4',b:[['Facts',['Students carry heavy bags throughout the university day.','Some students have long breaks between lectures.','Students carry books, drawing tools, laptops, and personal belongings.','There is no dedicated personal storage space for every student.','Carrying heavy supplies can be uncomfortable.']],['Information we need to collect',['How many students would use lockers?','What locker sizes would students prefer?','Where should the lockers be installed?','How much would installation cost?']]]},
{n:'Red',s:'Feelings and intuition',c:'#e5383b',b:[['Possible emotional benefits',['Comfort.','Security.','Relaxation.','Independence.','Organization.','Peace of mind.']]]},
{n:'Black',s:'Risks and critical thinking',c:'#1d1d22',b:[['Risks and problems',['High installation costs.','Risk of theft or damaged belongings.','Students may lose their keys.','Lockers might take up too much space.','Some students may occupy lockers without using them.']]]},
{n:'Yellow',s:'Benefits and optimism',c:'#ffd23f',b:[['Benefits',['Makes moving between lectures easier.','Saves students time.','Provides a safe place for personal belongings.','Helps students organize their books and supplies.']],['Additional positive ideas',['Personal name or number labels.','Digital lockers with electronic access.','Charging lockers for phones and laptops.']]]},
{n:'Green',s:'Creativity and new ideas',c:'#2fbf71',b:[['New ideas',['Smart lockers that open using student ID cards.','Colorful lockers with different designs.','Personalized lockers with students’ names.','Eco-friendly lockers made from recycled materials.','Lockers with built-in charging ports.']]]},
{n:'Blue',s:'Process and organization',c:'#3a86ff',b:[['Step 1: Research',['Identify students’ storage needs.','Determine the most suitable locations.','Calculate the expected budget.']],['Step 2: Planning',['Decide on locker sizes and quantities.','Choose suitable materials.','Select the security system.']],['Step 3: Design',['Choose colors that match the university.','Design a user-friendly locker system.','Consider accessibility for all students.']],['Step 4: Implementation',['Install lockers in selected locations.','Introduce the locker reservation system.','Provide students with instructions.']]]}];
/* ----- Interview: ONE full-screen video. Replace src with your file (mp4, webm, ogv, mov). Empty src shows a placeholder. ----- */
const INTERVIEW={src:'/assets/video/interview.mp4',poster:''};
/* ----- College experience: two panoramic locations (the arrow on location 1 leads to location 2) ----- */
const LOCATIONS=[
{name:'[Location 1 name]',src:'/assets/img/college-1.jpg',alt:'Atrium with a planted island in the middle',hot:{x:.5,y:.68,dir:'forward',to:1,label:'Walk forward'}},
{name:'[Location 2 name]',src:'/assets/img/college-2.jpg',alt:'Entrance hall with a stained glass panel',hot:{x:.5,y:.7,dir:'back',to:0,label:'Go back'}}];
/* ----- SCAMPER (ideas come from the team sketch and notes; empty list shows a placeholder to fill in) ----- */
const SCAMPER=[
['S','Substitute','#ff7a59',['Sketch: a key replaced by an RFID card lock.']],
['C','Combine','#f7b84b',['Sketch: side-edge grab drying rails, for wet paintings.','Team note: “Combine flash inside the lockers and make pencil cases for brushes and for papers.”']],
['A','Adapt','#c3e11a',['Sketch: a fold-down desk.','Sketch: a bottom bench base.','Sketch: transparent glass to see your tools.','Team note: “Adapt the material of lockers to material that keep the colours consistency in winter.”']],
['M','Modify','#4fd1a5',['Team note: “Modify make the lockers long and wide.”']],
['P','Put to another use','#9de0ee',[]],
['E','Eliminate','#a79ff7',[]],
['R','Reverse','#ff5fa2',[]]];
/* ----- QR code: set SITE_URL to your deployed address, or leave '' to use the live address automatically once deployed ----- */
const SITE_URL='';
const QR_AUTO=true;
/* ----- BEFORE & AFTER chapter: each pair = a real campus photo (before) + a detail of our After sketch (after). o = zoom point on the sketch ----- */
const TRANSFORM=[
{tag:'Dimensions',before:'/assets/img/problem-2.jpg',bt:'Undersized dimensions. A quarter-sheet sketchbook and a large T-square do not fit, so students carry oversized tools all day.',at:'Large space for T-squares and tubes.',o:'55% 45%'},
{tag:'Organization',before:'/assets/img/problem-10.jpg',bt:'The inside is an empty box without shelves. Tools are placed on top of each other, so colors can spill and boards can bend.',at:'Flat shelves for sketchbooks and large sketchboards.',o:'22% 68%'},
{tag:'Security',before:'/assets/img/problem-5.jpg',bt:'Bags, portfolios and drawing pads are left out on benches and ledges.',at:'A student ID for the lock (an RFID card lock appears in our SCAMPER sketch).',o:'48% 33%'},
{tag:'Our sketch',before:'/assets/img/before.jpg',bt:'Undersized dimensions. A quarter-sheet sketchbook and a large T-square don’t fit, so students carry oversized tools all day. There is no organization inside.',at:'A concept with a tambour roll-up door, flat shelves for sketchbooks and large sketchboards, a student ID for the lock, and large space for T-squares and tubes. Shown as a concept, not a final design.',o:'50% 50%',z:0}];
/* ----- Team ----- */
const LEADERS={'Team Leadership':['Yara Ayman','Overall Team Leader'],AI:['Soheir Mohamed','AI Team Leader'],Interviews:['Yasmin Sabry','Interview Team Leader'],Presentation:['Tasneem Emad','Presentation Team Leader'],Sketches:['Shams Shawky','Sketch Team Leader'],Documentation:['Yassin Mohamed','Documentation Team Leader'],Creative:['Tarneem','Creative Team Leader'],Research:['Yosra','Research Team Leader']};
const MEMBERS={
Photography:['Shahd Sameh','Waad Wael','Yasmin Mohamed','Tasbeeh','Sohaila Mohamed','Sohaila Waleed','Tarneem','Toqa Mohamed'],
Research:['Souad','Yasmin Ahmed','Sohaila Mohamed','Tasbeeh Ahmed','Shefaa','Yosra','Shorouk','Shahd Sameh'],
Interviews:['Taiyam Haitham','Yassin Amr','Yasmin Hafez','Yasmin Sabry','Yassin Haitham','Yasmin','Waad Wael','Sohaila Mohamed'],
Sketches:['Yara Mohamed','Souad','Shams Shawky','Tasbeeh'],
Creative:['Tarneem','Shams Shawky','Shahd Mohamed','Yasmin Hafez','Toqa Mahmoud','Shahd Hany'],
Presentation:['Yara Ayman','Sohaila Waleed','Tasneem Emad','Toqa Mohamed','Sham Yasser','Sohaila Haitham','Shahd Rizk'],
Documentation:['Sondos Tarek','Yassin Mohamed','Yasmin Hazem','Yasmin Mohamed'],
AI:['Soheir','Shahd Adel','Yara Hany','Tasneem Mohamed','Sham Yasser','Sohaila Waleed']};
const ALIAS={'Soheir':'Soheir Mohamed'};
const BRANCHES=[['Photography','#9de0ee'],['Research','#c3e11a'],['Interviews','#f7b84b'],['Sketches','#ff7a59'],['Creative','#ff5fa2'],['Presentation','#a79ff7'],['Documentation','#4fd1a5'],['AI','#5b8cff'],['Team Leadership','#ffffff']];
