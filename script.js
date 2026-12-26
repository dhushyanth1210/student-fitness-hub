
/* ============ IMAGES ============ */
function localDate(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function parseLocalDate(s){const [y,m,d]=String(s||'').split('-').map(Number);return (y&&m&&d)?new Date(y,m-1,d):new Date(NaN)}
const U=id=>`https://images.unsplash.com/${id}?w=800&q=75&auto=format&fit=crop`;
const IMG={
 pushup:U('photo-1598971639058-fab3c3109a00'), plank:U('photo-1566241142559-40e1dab266c6'), squat:U('photo-1574680096145-d05b474e2155'),
 run:U('photo-1476480862126-209bfaa8edc8'), dumbbell:U('photo-1581009146145-b5ef050c2e1e'), gym:U('photo-1534438327276-14e5300c3a48'),
 machine:U('photo-1540497077202-7c8a3999166f'), stretch:U('photo-1544367567-0f2fcb009e0b'), yoga:U('photo-1518611012118-696072aa579a'),
 back:U('photo-1603287681836-b174ce5074c2'), shoulder:U('photo-1532029837206-abbe2b7620e3'), curl:U('photo-1583454110551-21f2fa2afe61'),
 legs:U('photo-1434608519344-49d77a699e1d'), core:U('photo-1571019613454-1cb2f99b2d8b'), cycle:U('photo-1517649763962-0c623066013b'),
 swim:U('photo-1530549387789-4c1017266635'), rope:U('photo-1599058917765-a780eda07a3e'), dance:U('photo-1508700929628-666bc8bd84ea'),
 walk:U('photo-1552674605-db6ffd4facb5'), stairs:U('photo-1483721310020-03333e577078'), band:U('photo-1598289431512-b97b0917affc'),
 barbell:U('photo-1517963879433-6ad2b056d712'), dorm:U('photo-1599901860904-17e6ed7083a0'), hiit:U('photo-1549060279-7e168fcee0c2'),
 indian:U('photo-1585937421612-70a008356fbe'), idli:U('photo-1589301760014-d929f3979dbc'), dosa:U('photo-1668236543090-82eba5ee5976'),
 dal:U('photo-1546833999-b9f581a1996d'), thali:U('photo-1567188040759-fb8a883dc6d8'), rice:U('photo-1596797038530-2c107229654b'),
 paneer:U('photo-1631452180519-c014fe946bc7'), egg:U('photo-1482049016688-2d3e1b311543'), fish:U('photo-1519708227418-c8fd9a32b7a2'),
 chicken:U('photo-1598515214211-89d3c73ae83b'), fruit:U('photo-1610832958506-aa56368176cf'), nuts:U('photo-1508061253366-f7da158b6d46'),
 veg:U('photo-1540420773420-3366772f4999'), milk:U('photo-1563636619-e9143da7973b'), grain:U('photo-1574323347407-f5e1ad6d020b'),
 pulses:U('photo-1515543904379-3d757afe72e4'), sprouts:U('photo-1512621776951-a57141f2eefd'), poha:U('photo-1606491956689-2ea866880c84'),
 chole:U('photo-1626132647523-66f5bf380027'), curd:U('photo-1571212515416-fef01fc43637')
};
function fb(img,label){const d=document.createElement('div');d.className='fallback';d.textContent=label||img.alt||'Image';img.replaceWith(d)}
const im=(src,alt)=>`<img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="fb(this,'${esc(alt).replace(/'/g,'')}')">`;
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* ============ EXERCISE DATA ============
 [id, name, group, level, equipment, muscles, dose, image, steps, mistakes, safety, alt(beginner option)] */
const BREATH={chest:'Breathe in as you lower, breathe out as you push.',back:'Breathe out as you pull, breathe in as you return.',shoulders:'Breathe out as you lift, in as you lower.',biceps:'Breathe out as you curl up, in as you lower.',triceps:'Breathe out as you extend, in as you bend.',legs:'Breathe in on the way down, out as you stand/push.',core:'Keep breathing steadily — never hold your breath.',full:'Find a steady rhythm; breathe out on the hardest part.',cardio:'Aim for a pace where you can still speak in short sentences.',mobility:'Slow, deep breaths; relax a little further on each exhale.',dorm:'Breathe steadily and keep the pace comfortable.'};
const EX_RAW=[
['pushup','Push-Up','chest','intermediate','none','Chest, shoulders, triceps, core','3 × 8–12','pushup','Hands slightly wider than shoulders, body in a straight line|Lower chest towards the floor, elbows at ~45°|Push back up until arms are straight','Hips sagging or piking up|Flaring elbows straight out|Half reps','Stop if you feel wrist or shoulder pain; try knee or incline push-ups.','Incline push-up'],
['incline-pushup','Incline Push-Up','chest','beginner','none','Chest, shoulders, triceps','3 × 10–15','pushup','Place hands on a bench, bed edge or table|Walk feet back to form a straight line|Lower chest to the edge, then push away','Letting hips drop|Using an unstable surface','Make sure the surface won\'t slide.','Wall push-up'],
['bench-press','Barbell Bench Press','chest','intermediate','barbell','Chest, front shoulders, triceps','3 × 6–10','barbell','Lie with eyes under the bar, feet flat|Grip slightly wider than shoulders|Lower the bar to mid-chest with control|Press up to straight arms','Bouncing bar off chest|Lifting hips|No spotter on heavy sets','Always use a spotter or safety bars. Start light.','Dumbbell chest press'],
['db-flyes','Dumbbell Flyes','chest','intermediate','dumbbell','Chest','3 × 10–12','dumbbell','Lie on a bench, dumbbells above chest, slight elbow bend|Open arms wide in an arc until you feel a stretch|Bring them back together over the chest','Going too heavy|Lowering too deep|Straight locked elbows','Use light weights; keep the stretch comfortable.','Band chest fly'],
['db-press','Dumbbell Chest Press','chest','beginner','dumbbell','Chest, shoulders, triceps','3 × 8–12','dumbbell','Lie on a bench with dumbbells at chest level|Press up until arms are straight|Lower slowly back to chest level','Clanking dumbbells together|Arching the back excessively','Sit up with dumbbells on your thighs to get into position safely.','Incline push-up'],
['lat-pulldown','Lat Pulldown','back','beginner','machine','Lats, upper back, biceps','3 × 10–12','machine','Sit with thighs under the pad, grip wider than shoulders|Pull the bar to upper chest, squeezing shoulder blades down|Return slowly','Pulling behind the neck|Leaning way back|Using momentum','Keep the bar in front of your face.','Band pulldown'],
['assisted-pullup','Assisted Pull-Up','back','intermediate','machine','Lats, biceps, upper back','3 × 6–10','back','Use an assisted machine or a band looped on the bar|Hang with arms straight|Pull until chin passes the bar|Lower fully with control','Kipping/swinging|Partial range','Choose enough assistance to do clean reps.','Lat pulldown'],
['seated-row','Seated Cable Row','back','beginner','machine','Mid-back, lats, biceps','3 × 10–12','machine','Sit tall, feet on platform, knees soft|Pull the handle to your belly|Squeeze shoulder blades, then return slowly','Rounding the lower back|Rocking back and forth','Keep your chest up throughout.','Band row'],
['db-row','One-Arm Dumbbell Row','back','beginner','dumbbell','Lats, mid-back, biceps','3 × 10 each side','dumbbell','Place one knee and hand on a bench|Hold dumbbell with the other arm straight|Pull it towards your hip|Lower slowly','Twisting the torso|Shrugging the shoulder','Keep your back flat like a table.','Band row'],
['back-ext','Back Extension','back','beginner','none','Lower back, glutes','3 × 10–12','core','Lie face down, hands by temples|Lift chest a few centimetres off the floor|Pause, then lower','Over-arching|Jerking up quickly','Small, controlled range only.','Bird dog'],
['shoulder-press','Dumbbell Shoulder Press','shoulders','beginner','dumbbell','Shoulders, triceps','3 × 8–12','shoulder','Sit or stand tall, dumbbells at shoulder height|Press overhead until arms are straight|Lower slowly to shoulders','Arching the lower back|Pressing forward instead of up','Brace your core; use a back-supported bench if needed.','Band overhead press'],
['lateral-raise','Lateral Raise','shoulders','beginner','dumbbell','Side shoulders','3 × 12–15','shoulder','Stand with light dumbbells at your sides|Raise arms out to shoulder height, elbows soft|Lower slowly','Swinging|Shrugging|Going too heavy','Light weights only — this is a small muscle.','Band lateral raise'],
['front-raise','Front Raise','shoulders','beginner','dumbbell','Front shoulders','3 × 10–12','shoulder','Hold dumbbells in front of thighs|Raise to shoulder height in front of you|Lower slowly','Leaning back|Using momentum','Stop at shoulder height.','Water-bottle raise'],
['reverse-fly','Reverse Fly','shoulders','beginner','dumbbell','Rear shoulders, upper back','3 × 12–15','dumbbell','Hinge forward with a flat back|Let light dumbbells hang|Raise arms out to the sides, squeezing shoulder blades','Rounding the back|Too heavy','Great for posture after long study hours.','Band pull-apart'],
['db-curl','Dumbbell Curl','biceps','beginner','dumbbell','Biceps','3 × 10–12','curl','Stand tall, palms forward|Curl dumbbells up, elbows fixed by your sides|Lower fully','Swinging body|Elbows drifting forward','Control the lowering phase.','Band curl'],
['hammer-curl','Hammer Curl','biceps','beginner','dumbbell','Biceps, forearms','3 × 10–12','curl','Hold dumbbells with palms facing each other|Curl up keeping the neutral grip|Lower slowly','Rushing reps|Leaning back','Keep wrists straight.','Band hammer curl'],
['band-curl','Resistance-Band Curl','biceps','beginner','band','Biceps','3 × 12–15','band','Stand on the band, hold the ends|Curl hands to shoulders|Lower slowly against the band','Letting the band snap back','Check the band for tears before use.','—'],
['pushdown','Triceps Pushdown','triceps','beginner','machine','Triceps','3 × 10–12','machine','Hold the cable bar/rope at chest height|Keep elbows pinned to sides|Push down until arms are straight|Return slowly','Elbows flaring|Leaning over the weight','Use a weight you can control.','Band pushdown'],
['overhead-ext','Overhead Triceps Extension','triceps','beginner','dumbbell','Triceps','3 × 10–12','dumbbell','Hold one dumbbell overhead with both hands|Bend elbows to lower it behind your head|Straighten arms back up','Elbows flaring wide|Arching the back','Go light; protect your elbows.','Band overhead extension'],
['close-pushup','Close-Grip Push-Up','triceps','intermediate','none','Triceps, chest','3 × 6–10','pushup','Hands under shoulders, close together|Lower with elbows tucked to your sides|Push back up','Hips sagging|Hands too close (wrist strain)','Do them on knees or a bench to begin.','Incline close-grip push-up'],
['bench-dip','Bench Dip (Assisted)','triceps','intermediate','none','Triceps, shoulders','3 × 8–10','core','Hands on a sturdy chair edge, legs bent, feet on floor|Bend elbows to lower hips a little|Push back up','Going too deep|Shoulders rolling forward','Skip if you have shoulder discomfort.','Close-grip push-up on knees'],
['squat','Bodyweight Squat','legs','beginner','none','Quads, glutes, hamstrings','3 × 12–15','squat','Feet shoulder-width, toes slightly out|Push hips back and bend knees|Lower until thighs are near parallel|Stand up through your whole foot','Knees caving in|Heels lifting|Rounding the back','Only go as low as is comfortable.','Chair squat'],
['lunge','Reverse Lunge','legs','beginner','none','Quads, glutes','3 × 8 each leg','legs','Stand tall|Step one foot back and lower both knees|Push through the front heel to return','Front knee caving|Leaning forward a lot','Hold a wall for balance if needed.','Static split squat holding a chair'],
['leg-press','Leg Press','legs','beginner','machine','Quads, glutes','3 × 10–12','machine','Sit with back flat against pad, feet hip-width on platform|Lower the platform until knees are ~90°|Press back up without locking knees','Lower back lifting off the pad|Locking knees hard','Keep the safety handles in reach.','Bodyweight squat'],
['step-up','Step-Up','legs','beginner','none','Quads, glutes','3 × 10 each leg','stairs','Stand facing a sturdy step or bench|Step up with one foot, drive through the heel|Step back down with control','Pushing off the back foot|Using an unstable box','Use a low, stable step first.','Low step-up'],
['calf-raise','Calf Raise','legs','beginner','none','Calves','3 × 15–20','legs','Stand on the edge of a step, hold a rail|Rise up onto your toes|Lower heels slowly below the step','Bouncing|Rushing','Hold support for balance.','Floor calf raise'],
['glute-bridge','Glute Bridge','legs','beginner','none','Glutes, hamstrings','3 × 12–15','core','Lie on back, knees bent, feet flat|Push through heels to lift hips|Squeeze glutes at the top, lower slowly','Arching the lower back|Pushing through toes','Keep ribs down.','—'],
['rdl','Romanian Deadlift (Dumbbell)','legs','intermediate','dumbbell','Hamstrings, glutes, lower back','3 × 8–10','dumbbell','Hold dumbbells in front of thighs, knees soft|Push hips back, sliding weights down your legs|Stop when you feel a hamstring stretch, flat back|Drive hips forward to stand','Rounding the back|Squatting it down','Learn with very light weight; flat back always.','Glute bridge'],
['goblet-squat','Goblet Squat','legs','intermediate','dumbbell','Quads, glutes, core','3 × 8–12','squat','Hold a dumbbell at chest|Squat down between your knees|Keep chest tall and stand up','Collapsing forward|Heels lifting','Start with a light dumbbell.','Bodyweight squat'],
['plank','Plank','core','beginner','none','Core, shoulders','3 × 20–40 sec','plank','Forearms on floor, elbows under shoulders|Body in a straight line from head to heels|Squeeze glutes and brace your stomach','Sagging hips|Hips too high|Holding breath','Drop to knees if your lower back aches.','Knee plank'],
['side-plank','Side Plank','core','intermediate','none','Obliques, shoulders','3 × 15–30 sec each side','plank','Lie on your side, elbow under shoulder|Lift hips so body is a straight line|Hold, then switch sides','Hips dropping|Rolling forward','Bend the bottom knee to make it easier.','Knee side plank'],
['dead-bug','Dead Bug','core','beginner','none','Deep core','3 × 8 each side','core','Lie on back, arms up, knees bent at 90° above hips|Slowly extend opposite arm and leg|Return and switch sides','Lower back lifting off the floor|Rushing','Keep your lower back gently pressed down.','—'],
['bird-dog','Bird Dog','core','beginner','none','Core, lower back, glutes','3 × 8 each side','yoga','On hands and knees|Extend opposite arm and leg straight out|Pause, return, switch','Twisting the hips|Arching the back','Move slowly.','—'],
['bicycle','Bicycle Crunch','core','intermediate','none','Abs, obliques','3 × 12 each side','core','Lie on back, hands lightly by head|Bring opposite elbow towards knee as other leg extends|Alternate in a controlled pedal motion','Pulling on the neck|Going too fast','Keep your hands light — no neck pulling.','Dead bug'],
['leg-raise','Controlled Leg Raise','core','intermediate','none','Lower abs','3 × 8–12','core','Lie flat, hands under hips|Raise straight legs to vertical|Lower slowly, stopping before the back arches','Swinging legs|Arched lower back','Bend knees to make it easier.','Bent-knee raise'],
['burpee','Modified Burpee','full','beginner','none','Full body','3 × 6–10','hiit','Squat and place hands on floor|Step feet back to plank one at a time|Step feet back in|Stand up (optional small hop)','Collapsing in plank|Landing hard','Step, don\'t jump, to keep it low-impact.','Squat to stand'],
['mountain-climber','Mountain Climber','full','intermediate','none','Core, shoulders, legs','3 × 20–30 sec','plank','Start in a high plank|Drive one knee towards chest|Switch legs in a steady rhythm','Hips bouncing high|Shoulders behind hands','Slow down to keep good form.','Slow alternating knee tuck'],
['circuit','Beginner Full-Body Circuit','full','beginner','none','Full body','2–3 rounds','hiit','10 squats|8 incline push-ups|20-sec plank|10 glute bridges|Rest 60–90 sec between rounds','Racing through with poor form','Rest as long as you need.','One round only'],
['jumping-jack','Jumping Jacks','full','beginner','none','Full body, heart','3 × 30 sec','hiit','Stand tall|Jump feet out while raising arms|Jump back in|Repeat rhythmically','Landing on heels|Stiff knees','Do step-jacks if jumping is uncomfortable.','Step jacks'],
['ham-stretch','Hamstring Stretch','mobility','beginner','none','Hamstrings','2 × 30 sec each leg','stretch','Sit with one leg straight, other bent|Hinge forward from hips with a long back|Hold a gentle stretch','Bouncing|Rounding the back to reach toes','Stretch should feel mild, never sharp.','Standing hamstring stretch'],
['shoulder-mob','Shoulder Circles & Wall Slides','mobility','beginner','none','Shoulders, upper back','2 × 10','stretch','Roll shoulders slowly forward then back 10 times|Stand back to a wall, arms in a "W"|Slide arms up to a "Y" and back down','Shrugging|Forcing range','Move within a pain-free range.','—'],
['hip-flexor','Hip-Flexor Stretch','mobility','beginner','none','Hip flexors, quads','2 × 30 sec each side','yoga','Kneel on one knee, other foot forward|Tuck your pelvis and shift forward gently|Hold, then switch','Arching the lower back','Use a cushion under the knee.','Standing version'],
['cat-cow','Cat–Cow','mobility','beginner','none','Spine','2 × 10 slow reps','yoga','On hands and knees|Round the back up (cat)|Let the belly drop, lift chest (cow)','Rushing','Move gently with your breath.','Seated cat-cow'],
['childs-pose','Child\'s Pose','mobility','beginner','none','Back, hips, shoulders','2 × 30–60 sec','yoga','Kneel, big toes together, knees apart|Sit back towards heels|Stretch arms forward and rest forehead down','Forcing hips down','Place a pillow under hips if needed.','—'],
['cobra','Cobra / Sphinx Stretch','mobility','beginner','none','Abs, spine','2 × 20–30 sec','stretch','Lie face down, forearms on floor (sphinx)|Gently lift chest|Relax shoulders away from ears','Pushing too high|Clenching glutes hard','Stay in sphinx if cobra pinches the back.','—'],
['chair-squat','Chair Squat','dorm','beginner','none','Quads, glutes','3 × 10–12','squat','Stand in front of a sturdy chair|Sit back slowly until you touch the seat|Stand up without using hands','Dropping into the chair|Knees caving','Use a chair that won\'t roll.','—'],
['wall-pushup','Wall Push-Up','dorm','beginner','none','Chest, shoulders, triceps','3 × 12–15','pushup','Stand an arm\'s length from a wall|Hands on wall at chest height|Bend elbows to bring chest to wall, push back','Hips sticking out','Perfect first step towards floor push-ups.','—'],
['desk-stretch','Desk Stretch Break','dorm','beginner','none','Neck, shoulders, back','Every 45–60 min, 3 min','stretch','Slow neck tilts side to side|Shoulder rolls|Seated twist each side|Stand and reach overhead','Jerky movements','Gentle only.','—'],
['marching','Marching in Place','dorm','beginner','none','Legs, heart','3 × 2 min','walk','Stand tall|Lift knees alternately with arm swing|Gradually raise the pace','Slouching','Good for small rooms — no jumping, no noise.','—'],
['dorm-circuit','No-Equipment Room Routine','dorm','beginner','none','Full body','2 rounds','dorm','2 min marching|12 chair squats|10 wall push-ups|20-sec plank|10 glute bridges|Desk stretches','Skipping the warm-up','Keep it quiet and low-impact for neighbours.','—'],
['band-row','Resistance-Band Row','back','beginner','band','Mid-back, biceps','3 × 12–15','band','Loop the band around a sturdy anchor or your feet|Pull handles to your belly|Squeeze shoulder blades, return slowly','Shrugging|Leaning back','Anchor the band securely.','—'],
['band-press','Resistance-Band Chest Press','chest','beginner','band','Chest, triceps','3 × 12–15','band','Wrap band behind your back, hold ends|Press hands forward to straight arms|Return slowly','Arching the back','Check the band for damage.','—'],
['bb-squat','Barbell Back Squat','legs','advanced','barbell','Quads, glutes, core','3 × 5–8','barbell','Bar on upper back in a rack|Brace core, unrack and step back|Squat to depth with a neutral spine|Drive up','Knees caving|Losing back position|Too heavy too soon','Use safety pins and learn from a trainer first.','Goblet squat'],
['deadlift','Conventional Deadlift','full','advanced','barbell','Hamstrings, glutes, back, grip','3 × 5','barbell','Feet hip-width, bar over mid-foot|Hinge and grip just outside legs|Flat back, push the floor away to stand|Lower with control','Rounded back|Jerking the bar','Learn with a coach; start with a light bar.','Romanian deadlift (dumbbell)'],
['pullup','Pull-Up','back','advanced','none','Lats, biceps, core','3 × 4–8','back','Hang from a bar, palms away|Pull chest towards the bar|Lower fully','Kipping|Half reps','Use assistance until you can do clean reps.','Assisted pull-up'],
];
const CARDIO=[
['walk','Brisk Walking','beginner','walk','Low-impact and easy to fit around classes. Improves heart health and endurance.','20–40 min, most days'],
['jog','Jogging','intermediate','run','Builds aerobic capacity and leg endurance. Increase distance gradually.','20–30 min, 2–3×/week'],
['cycle','Cycling','beginner','cycle','Joint-friendly and great for commuting around campus.','20–45 min'],
['swim','Swimming','intermediate','swim','Works the whole body with almost no impact on joints.','20–30 min'],
['rope','Jump Rope','advanced','rope','High-intensity, improves coordination. Start with short intervals.','5–10 × 30 sec'],
['dance','Dancing / Zumba','beginner','dance','Fun way to raise your heart rate — Bollywood workouts count!','20–30 min'],
['stairs','Stair Climbing','intermediate','stairs','Hostel stairs are a free cardio machine. Builds legs and stamina.','5–15 min'],
['lowimpact','Low-Impact Cardio Circuit','beginner','hiit','Step jacks, knee lifts, side steps — elevated heart rate, no jumping.','15–20 min'],
];
const ICON={chest:'🫁',back:'🧗',shoulders:'🏋️',biceps:'💪',triceps:'🦾',legs:'🦵',core:'🧘',full:'⚡',mobility:'🤸',dorm:'🏠',cardio:'🏃'};
const GROUPS={chest:'Chest',back:'Back',shoulders:'Shoulders',biceps:'Biceps',triceps:'Triceps',legs:'Legs',core:'Core',full:'Full body',mobility:'Mobility',dorm:'Dorm room'};
const EX_IMAGE={
 'pushup':'pushup','incline-pushup':'pushup','bench-press':'barbell','db-flyes':'dumbbell','db-press':'dumbbell',
 'lat-pulldown':'machine','assisted-pullup':'back','seated-row':'machine','db-row':'back','back-ext':'core',
 'shoulder-press':'shoulder','lateral-raise':'shoulder','front-raise':'shoulder','reverse-fly':'back',
 'db-curl':'curl','hammer-curl':'curl','band-curl':'band','pushdown':'machine','overhead-ext':'dumbbell','close-pushup':'pushup','bench-dip':'core',
 'squat':'squat','lunge':'legs','leg-press':'machine','step-up':'stairs','calf-raise':'legs','glute-bridge':'core','rdl':'barbell','goblet-squat':'squat',
 'plank':'plank','side-plank':'plank','dead-bug':'core','bird-dog':'yoga','bicycle':'core','leg-raise':'core',
 'burpee':'hiit','mountain-climber':'hiit','circuit':'hiit','jumping-jack':'hiit','ham-stretch':'stretch','shoulder-mob':'stretch','hip-flexor':'yoga','cat-cow':'yoga','childs-pose':'yoga','cobra':'stretch',
 'chair-squat':'squat','wall-pushup':'pushup','desk-stretch':'stretch','marching':'walk','dorm-circuit':'dorm','band-row':'band','band-press':'band','bb-squat':'barbell','deadlift':'barbell','pullup':'back'
};
// Exact exercise demonstrations from the public-domain Free Exercise DB.
// Only entries with a matching movement in that dataset are overridden here.
const EX_DB={
 'pushup':'Pushups','incline-pushup':'Incline_Push-Up',
 'bench-press':'Barbell_Bench_Press_-_Medium_Grip','db-flyes':'Dumbbell_Flyes','db-press':'Dumbbell_Bench_Press',
 'lat-pulldown':'Wide-Grip_Lat_Pulldown','assisted-pullup':'Band_Assisted_Pull-Up','seated-row':'Seated_Cable_Rows','db-row':'One-Arm_Dumbbell_Row','back-ext':'Hyperextensions_Back_Extensions',
 'shoulder-press':'Dumbbell_Shoulder_Press','lateral-raise':'Side_Lateral_Raise','front-raise':'Front_Two-Dumbbell_Raise','reverse-fly':'Reverse_Flyes',
 'hammer-curl':'Hammer_Curls','pushdown':'Triceps_Pushdown','close-pushup':'Pushups_Close_and_Wide_Hand_Positions',
 'bench-dip':'Bench_Dips','squat':'Bodyweight_Squat','leg-press':'Leg_Press','step-up':'Step-up_with_Knee_Raise',
 'calf-raise':'Standing_Calf_Raises','glute-bridge':'Single_Leg_Glute_Bridge','rdl':'Romanian_Deadlift',
 'goblet-squat':'Goblet_Squat','plank':'Plank','dead-bug':'Dead_Bug','bicycle':'Air_Bike','leg-raise':'Flat_Bench_Lying_Leg_Raise',
 'mountain-climber':'Mountain_Climbers','ham-stretch':'Hamstring_Stretch','cat-cow':'Cat_Stretch',
 'childs-pose':'Childs_Pose','hip-flexor':'Kneeling_Hip_Flexor','chair-squat':'Chair_Squat','bb-squat':'Barbell_Squat','deadlift':'Barbell_Deadlift','pullup':'Pullups'
};
const DB_EXERCISE_BASE='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const EX=EX_RAW.map(r=>({id:r[0],name:r[1],group:r[2],level:r[3],equip:r[4],muscles:r[5],dose:r[6],img:EX_DB[r[0]]?DB_EXERCISE_BASE+EX_DB[r[0]]+'/0.jpg':IMG[EX_IMAGE[r[0]]||r[7]],steps:r[8].split('|'),mistakes:r[9].split('|'),safety:r[10],alt:r[11],breath:BREATH[r[2]]}))
 .concat(CARDIO.map(c=>({id:'c-'+c[0],name:c[1],group:'cardio',level:c[2],equip:'none',muscles:'Heart, lungs, legs',dose:c[5],img:IMG[c[3]],steps:['Warm up 5 minutes at an easy pace','Work at a moderate pace where you can talk in short sentences','Cool down 5 minutes and stretch'],mistakes:['Doing too much too soon','Skipping warm-up','Ignoring pain'],safety:'Stay hydrated; avoid the hottest part of the day.',alt:'Brisk walking',breath:BREATH.cardio,about:c[4]})));
GROUPS.cardio='Cardio';

/* ============ FOOD DATA ============ [name, category, diet(veg/egg/nonveg), budget(bool), image, description, role, serving] */
const FOOD_RAW=[
['Ragi (finger millet)','Grains & millets','veg',1,'grain','A millet used as whole grain or flour in mudde, dosa, porridge and roti.','Contains calcium and fibre; the amount available to the body depends on preparation.','1 small serving'],
['Brown / parboiled rice','Grains & millets','veg',1,'rice','Brown rice retains its bran layer; parboiled rice is treated before milling.','Provides carbohydrate; pairing rice with pulses adds plant protein and improves the overall amino-acid mix.','1 cup cooked'],
['Whole-wheat roti','Grains & millets','veg',1,'grain','Flatbread made from whole-wheat atta.','Whole-wheat flour provides carbohydrate and fibre.','2 rotis'],
['Poha (flattened rice)','Grains & millets','veg',1,'poha','Flattened rice flakes; commonly cooked with vegetables, peanuts and spices.','Provides carbohydrate; adding vegetables and peanuts increases fibre and protein.','1 plate prepared'],
['Oats','Grains & millets','veg',1,'grain','Rolled or whole oat grains, sold plain and used in many breakfast preparations.','Provides soluble fibre (including beta-glucan) and carbohydrate.','1 bowl cooked'],
['Dalia (broken wheat)','Grains & millets','veg',1,'grain','Coarsely cracked whole wheat grains used in porridge and other simple preparations.','A whole-grain wheat option that provides carbohydrate and fibre.','1 bowl cooked'],
['Toor dal','Pulses & legumes','veg',1,'dal','Split pigeon peas (arhar / thuvaram paruppu), used in everyday lentil preparations.','Provides plant protein and fibre.','1 katori cooked'],
['Moong (whole / sprouts)','Pulses & legumes','veg',1,'sprouts','Whole green gram can be cooked as dal or sprouted.','Provides plant protein and fibre; cook sprouts thoroughly before eating.','1 katori cooked'],
['Rajma','Pulses & legumes','veg',1,'chole','Red kidney beans, commonly served in a cooked gravy.','Provides plant protein and fibre; dried kidney beans must be soaked and boiled thoroughly before eating.','1 katori cooked'],
['Chana / chole','Pulses & legumes','veg',1,'chole','Dried chickpeas used in curry, sundal or roasted-chana snacks.','Provides plant protein and fibre; cook dried chickpeas thoroughly.','1 katori cooked / small handful roasted'],
['Besan (gram flour)','Pulses & legumes','veg',1,'pulses','Flour milled from dried chickpeas; used in chilla, dhokla and kadhi.','Adds plant protein to meals and snacks.','As used in 2 chillas'],
['Soy chunks','Pulses & legumes','veg',1,'pulses','Dried textured soy pieces made from defatted soy flour; rehydrate and cook before eating.','A concentrated plant-protein option.','About ½ cup dry, before cooking'],
['Tofu','Pulses & legumes','veg',0,'pulses','Soybean curd made by coagulating soy milk; usually sold as plain blocks or cubes.','Provides plant protein; a soy-based alternative to paneer.','About 100 g'],
['Spinach (palak)','Vegetables','veg',1,'veg','Fresh leafy green used in dal, sabzi and paratha.','Provides folate, vitamin K and carotenoids; include it as part of a varied vegetable intake.','1 katori cooked'],
['Seasonal mixed vegetables','Vegetables','veg',1,'veg','A changing mix such as beans, carrot, cabbage, gourds and other local vegetables.','Different vegetables provide different vitamins, minerals and fibre; variety matters.','1–2 katori'],
['Tomato & onion','Vegetables','veg',1,'veg','Common fresh vegetables used in gravies, salads and everyday cooking.','Add flavour and contribute vitamins, minerals and plant compounds.','As part of meals'],
['Sweet potato','Vegetables','veg',1,'veg','A starchy root vegetable, eaten boiled, roasted or in chaat.','Provides carbohydrate and fibre; orange-fleshed varieties also contain beta-carotene.','1 medium'],
['Banana','Fruits','veg',1,'fruit','A widely available fruit that can be eaten fresh.','Provides carbohydrate, potassium and some fibre.','1 fruit'],
['Guava','Fruits','veg',1,'fruit','Fresh seasonal guava.','A good source of vitamin C and fibre.','1 fruit'],
['Papaya','Fruits','veg',1,'fruit','Fresh papaya fruit, eaten ripe.','Provides vitamin C, carotenoids and fibre.','1 bowl'],
['Seasonal fruit','Fruits','veg',1,'fruit','Choose locally available fruit such as mango, orange, apple or watermelon.','Whole fruit provides fibre and a mix of vitamins; juice usually contains less fibre.','1 serving'],
['Milk','Dairy','veg',1,'milk','Milk; fat content varies between toned, double-toned and whole milk.','Provides protein and calcium; nutrient amounts vary with the type of milk.','1 glass'],
['Curd (dahi)','Dairy','veg',1,'curd','Milk fermented with a curd culture.','Provides protein and calcium; live-culture content depends on how it is made and stored.','1 katori'],
['Buttermilk (chaas)','Dairy','veg',1,'curd','A drink made by diluting curd with water; spices and salt may be added.','Provides fluid; protein and calcium depend on how much curd is used, and salt adds sodium.','1 glass'],
['Paneer','Dairy','veg',0,'paneer','Fresh Indian cheese made by curdling milk and draining the whey.','Provides protein and calcium; fat content varies with the milk used.','About 50–100 g'],
['Peanuts','Nuts & seeds','veg',1,'nuts','Peanuts are legumes commonly eaten as a snack or added to chikki and poha.','Provide plant protein and mostly unsaturated fats.','Small handful'],
['Almonds & walnuts','Nuts & seeds','veg',0,'nuts','Tree nuts that can be eaten plain or added to meals.','Provide unsaturated fats; almonds contain vitamin E and walnuts provide ALA omega-3 fat.','Small handful'],
['Flaxseed','Nuts & seeds','veg',1,'nuts','Small brown or golden seeds, often ground before adding to food.','Provides fibre and plant-based ALA omega-3 fat.','About 1 tbsp'],
['Sesame seeds','Nuts & seeds','veg',1,'nuts','Small sesame seeds used in chutney powders, sweets and cooking.','Provide unsaturated fats and minerals such as calcium; amounts vary by seed and preparation.','About 1 tbsp'],
['Makhana (fox nuts)','Nuts & seeds','veg',0,'nuts','Dried seeds of the Euryale ferox plant, also called fox nuts or phool makhana.','A starchy snack; added oil, ghee and salt change its overall nutrition.','1 small bowl'],
['Eggs','Eggs','egg',1,'egg','Chicken eggs; commonly boiled, scrambled, made into an omelette or curry.','Provide high-quality protein and several micronutrients, including choline.','1–2 eggs'],
['Fish (rohu, sardine, mackerel)','Fish & poultry','nonveg',1,'fish','Fresh fish varieties eaten in India, including rohu, sardine and mackerel.','Provides protein; sardine and mackerel are oily fish that also provide omega-3 fats.','1 piece, depending on size'],
['Chicken','Fish & poultry','nonveg',0,'chicken','Chicken meat, commonly cooked in curry, grilled dishes or other preparations.','Provides protein; fat content depends on the cut, skin and cooking method.','About 100 g cooked'],
];
// Food images: raw ingredient photos for ingredients; exact prepared-food photos for named dishes.
const FOOD_PHOTO_FILES={
 'Ragi (finger millet)':'Food grain finger millet.jpg',
 'Brown / parboiled rice':'Brown Rice.jpg',
 'Whole-wheat roti':'Roti or chappati.jpg',
 'Poha (flattened rice)':'Poha.jpg',
 'Oats':'Rolled Oats.jpg',
 'Dalia (broken wheat)':'Cracked wheat.jpg',
 'Toor dal':'Tur Dal.JPG',
 'Moong (whole / sprouts)':'Mung beans raw.jpg',
 'Rajma':'Red kidney beans 2024-11-27.jpg',
 'Chana / chole':'Dry_chickpea.JPG',
 'Besan (gram flour)':'Basan flour.jpg',
 'Soy chunks':'Soya Chunks.jpg',
 'Tofu':'Tofu.jpg',
 'Spinach (palak)':'Fresh Spinach leaves.jpg',
 'Seasonal mixed vegetables':'a vegetable basket.jpg',
 'Tomato & onion':'Tomatoes and onions.jpg',
 'Sweet potato':'Raw sweet potato.jpg',
 'Banana':'a close up of banana.jpg',
 'Guava':'GUAVA FRUIT.jpg',
 'Papaya':'Fresh papaya fruit.jpg',
 'Seasonal fruit':'A basket of fruits.jpg',
 'Milk':'Milk in a glass.JPG',
 'Curd (dahi)':'Indischer Joghurt Dahi.JPG',
 'Buttermilk (chaas)':'Triangle chaas.jpg',
 'Paneer':'Paneer.jpg',
 'Peanuts':'Peanuts raw.jpg',
 'Almonds & walnuts':'MixedNutsInGlassBowl.JPG',
 'Flaxseed':'Flaxseed.jpg',
 'Sesame seeds':'Sesame Seed.jpg',
 'Makhana (fox nuts)':'Euryale ferox grains (1).jpg',
 'Eggs':'Eggs in basket 2020 G1.jpg',
 'Fish (rohu, sardine, mackerel)':'Rohu ( Labeo rohita ).jpg',
 'Chicken':'CHICKEN BREAST.jpg'
};
const commonsFileUrl=name=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(name)+'?width=900';
const commonsPageUrl=name=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name.replace(/ /g,'_'));
const FOOD_CUSTOM_IMAGES={
 'Ragi (finger millet)': 'assets/images/foods/ragi-finger-millet.jpg',
 'Brown / parboiled rice': 'assets/images/foods/parboiled-rice.webp',
 'Whole-wheat roti': 'assets/images/foods/whole-wheat-roti.jpg',
 'Poha (flattened rice)': 'assets/images/foods/poha-flattened-rice.jpg',
 'Oats': 'assets/images/foods/oats.jpg',
 'Dalia (broken wheat)': 'assets/images/foods/dalia-broken-wheat.jpg',
 'Toor dal': 'assets/images/foods/toor-dal.jpg',
 'Moong (whole / sprouts)': 'assets/images/foods/moong-whole-sprouts.jpg',
 'Rajma': 'assets/images/foods/rajma.jpg',
 'Chana / chole': 'assets/images/foods/chana-chole.webp',
 'Besan (gram flour)': 'assets/images/foods/besan-gram-flour.webp',
 'Soy chunks': 'assets/images/foods/soy-chunks.jpg',
 'Tofu': 'assets/images/foods/tofu.jpg',
 'Spinach (palak)': 'assets/images/foods/spinach-palak.jpg',
 'Seasonal mixed vegetables': 'assets/images/foods/seasonal-mixed-vegetables.webp',
 'Tomato & onion': 'assets/images/foods/tomato-onion.jpg',
 'Sweet potato': 'assets/images/foods/sweet-potato.webp',
 'Banana': 'assets/images/foods/banana.webp',
 'Guava': 'assets/images/foods/guava.webp',
 'Papaya': 'assets/images/foods/papaya.webp',
 'Seasonal fruit': 'assets/images/foods/seasonal-fruit.jpg',
 'Milk': 'assets/images/foods/milk.jpg',
 'Curd (dahi)': 'assets/images/foods/curd-dahi.webp',
 'Buttermilk (chaas)': 'assets/images/foods/buttermilk-chaas.webp',
 'Paneer': 'assets/images/foods/paneer.webp',
 'Peanuts': 'assets/images/foods/peanuts.jpg',
 'Almonds & walnuts': 'assets/images/foods/almonds-walnuts.jpg',
 'Flaxseed': 'assets/images/foods/flaxseed.jpg',
 'Sesame seeds': 'assets/images/foods/sesame-seeds.svg',
 'Makhana (fox nuts)': 'assets/images/foods/makhana-fox-nuts.jpg',
 'Eggs': 'assets/images/foods/eggs.jpg',
 'Fish (rohu, sardine, mackerel)': 'assets/images/foods/fish-rohu-sardine-mackerel.webp',
 'Chicken': 'assets/images/foods/chicken.webp'
};
/* ICMR-NIN IFCT 2017 Authoritative Nutrition Data for all 33 foods */
const FOOD_NUTRI = {
  'Ragi (finger millet)': { p100: 7.3, servingP: '3.7g', servingDesc: '1 ragi mudde / 2 rotis (50g raw flour)', carbs: '72g', fats: '1.3g', fibre: '11.5g', state: 'Raw grain flour', micros: 'Calcium (344mg/100g), Iron, Polyphenols', benefits: 'Exceptional calcium density for peak bone mass; low glycaemic index sustains focus.', hostel: 'Moderate (Hostel mess breakfast / Canteen)', source: 'ICMR-NIN IFCT 2017' },
  'Brown / parboiled rice': { p100: 2.6, servingP: '4.0g', servingDesc: '1 medium katori (150g cooked)', carbs: '35g', fats: '0.9g', fibre: '1.8g', state: 'Cooked edible portion', micros: 'B-Complex vitamins, Manganese, Magnesium', benefits: 'Sustained energy without sudden sugar spikes; pairing with dal creates complete protein.', hostel: 'High (Everyday hostel lunch & dinner staple)', source: 'ICMR-NIN IFCT 2017' },
  'Whole-wheat roti': { p100: 7.8, servingP: '6.2g', servingDesc: '2 medium rotis (80g cooked)', carbs: '38g', fats: '1.5g', fibre: '5.2g', state: 'Cooked without excess oil', micros: 'B-Vitamins, Magnesium, Iron, Zinc', benefits: 'Complex carbohydrates fuel lectures and gym stamina; insoluble fibre supports digestion.', hostel: 'High (Daily mess staple in every hostel)', source: 'ICMR-NIN IFCT 2017' },
  'Poha (flattened rice)': { p100: 6.6, servingP: '4.5g', servingDesc: '1 plate with peanuts (150g cooked)', carbs: '42g', fats: '5.0g', fibre: '2.1g', state: 'Cooked prepared portion', micros: 'Iron (from traditional iron rollers), Thiamine (B1)', benefits: 'Light on stomach, ideal fast pre-workout fuel; roasted peanuts boost healthy unsaturated fats.', hostel: 'High (Mess breakfast rotation & campus canteen snack)', source: 'ICMR-NIN IFCT 2017' },
  'Oats': { p100: 13.6, servingP: '5.4g', servingDesc: '1 bowl cooked in water/milk (40g dry)', carbs: '27g', fats: '3.0g', fibre: '4.2g', state: 'Dry rolled flakes measured', micros: 'Beta-glucan soluble fibre, Iron, Magnesium', benefits: 'Beta-glucan reduces bad LDL cholesterol and provides prolonged satiety between classes.', hostel: 'High (Store jar in hostel room; instant hot water prep)', source: 'ICMR-NIN IFCT 2017' },
  'Dalia (broken wheat)': { p100: 11.8, servingP: '5.9g', servingDesc: '1 bowl cooked khichdi/porridge (50g dry)', carbs: '36g', fats: '1.2g', fibre: '6.3g', state: 'Dry cracked wheat measured', micros: 'Insoluble fibre, B-vitamins, Phosphorus', benefits: 'Gentle colon cleanser that prevents hostel constipation and delivers slow-burning endurance.', hostel: 'Moderate (Weekly mess breakfast / easy kettle prep)', source: 'ICMR-NIN IFCT 2017' },
  'Toor dal': { p100: 6.8, servingP: '6.8g', servingDesc: '1 medium katori cooked dal (150g cooked)', carbs: '18g', fats: '1.2g', fibre: '4.5g', state: 'Cooked dal portion', micros: 'Folic acid, Potassium, Magnesium, Iron', benefits: 'Core daily plant protein for tissue repair; rich folic acid supports red blood cell production.', hostel: 'High (Served daily at hostel lunch and dinner)', source: 'ICMR-NIN IFCT 2017' },
  'Moong (whole / sprouts)': { p100: 7.2, servingP: '7.2g', servingDesc: '1 katori steamed/cooked sprouts (100g)', carbs: '16g', fats: '0.8g', fibre: '5.0g', state: 'Cooked / steamed sprouts', micros: 'Vitamin C (multiplies during sprouting), Folate, Zinc', benefits: 'Sprouting activates bioavailable enzymes, boosting antioxidant defense and muscle recovery.', hostel: 'High (Mess breakfast or easily grown in hostel room bowl)', source: 'ICMR-NIN IFCT 2017' },
  'Rajma': { p100: 8.7, servingP: '13.0g', servingDesc: '1 big katori cooked curry (150g cooked)', carbs: '24g', fats: '1.0g', fibre: '6.4g', state: 'Boiled & cooked curry', micros: 'Molybdenum, Iron, Copper, Potassium', benefits: 'Dense plant protein and complex carbs replenish glycogen and repair muscle fibers.', hostel: 'High (Weekly mess special or campus canteen staple)', source: 'ICMR-NIN IFCT 2017' },
  'Chana / chole': { p100: 8.9, servingP: '13.3g', servingDesc: '1 katori cooked curry / 40g roasted (150g)', carbs: '27g', fats: '2.6g', fibre: '7.6g', state: 'Cooked chickpeas', micros: 'Choline, Manganese, Folate, Iron', benefits: 'Outstanding satiety; high dietary fibre regulates insulin. Roasted chana is the perfect desk snack.', hostel: 'High (Mess weekly curry + roasted chana room snack)', source: 'ICMR-NIN IFCT 2017' },
  'Besan (gram flour)': { p100: 21.8, servingP: '8.7g', servingDesc: '2 medium chillas (40g dry flour)', carbs: '23g', fats: '2.1g', fibre: '4.3g', state: 'Dry chickpea flour', micros: 'Potassium, Thiamine (B1), Folate, Magnesium', benefits: 'Gluten-free nutrient-dense batter for quick, high-protein savoury breakfast chillas.', hostel: 'Moderate (Canteen chilla / mess breakfast rotation)', source: 'ICMR-NIN IFCT 2017' },
  'Soy chunks': { p100: 52.0, servingP: '26.0g', servingDesc: '½ cup dry chunks rehydrated (50g dry)', carbs: '16g', fats: '0.5g', fibre: '6.5g', state: 'Defatted dry soy pieces', micros: 'Isoflavones, Calcium, Iron, Magnesium', benefits: 'Unmatched budget plant protein concentration; ideal for lean student bodybuilding on a stipend.', hostel: 'Moderate (Mess soya pulao or easy room kettle boil)', source: 'ICMR-NIN IFCT 2017' },
  'Tofu': { p100: 14.0, servingP: '14.0g', servingDesc: '1 thick slab / 6-8 cubes (100g fresh)', carbs: '2.8g', fats: '8.0g', fibre: '1.5g', state: 'Fresh firm block', micros: 'Calcium sulphate, Copper, Selenium', benefits: 'Zero-cholesterol complete plant protein with healthy unsaturated fats; ideal dairy alternative.', hostel: 'Low (Campus supermarket or nearby local grocery)', source: 'ICMR-NIN IFCT 2017' },
  'Spinach (palak)': { p100: 2.0, servingP: '2.4g', servingDesc: '1 katori cooked sabzi/dal (120g cooked)', carbs: '3.5g', fats: '0.5g', fibre: '2.6g', state: 'Cooked vegetable portion', micros: 'Vitamin K, Lutein, Carotenoids, Folate', benefits: 'Lutein protects eyes against computer/mobile blue light; nitric oxide enhances gym vascularity.', hostel: 'Moderate (Mess palak dal or aloo palak)', source: 'ICMR-NIN IFCT 2017' },
  'Seasonal mixed vegetables': { p100: 1.6, servingP: '2.4g', servingDesc: '1-2 katoris mixed curry (150g cooked)', carbs: '8.5g', fats: '0.4g', fibre: '4.0g', state: 'Cooked mix (beans, carrots, gourds)', micros: 'Vitamin A (beta-carotene), Vitamin C, Potassium', benefits: 'Broad phytonutrient spectrum feeds the gut microbiome and balances cellular electrolytes.', hostel: 'High (Daily hostel mess lunch & dinner sabzi)', source: 'ICMR-NIN IFCT 2017' },
  'Tomato & onion': { p100: 1.1, servingP: '1.1g', servingDesc: '1 salad bowl / gravy base (100g fresh)', carbs: '6.0g', fats: '0.2g', fibre: '1.8g', state: 'Fresh raw or gravy base', micros: 'Lycopene (tomato), Quercetin (onion), Vitamin C', benefits: 'Lycopene and quercetin combat physical training inflammation and support vascular integrity.', hostel: 'High (Everyday mess salad bar and cooking base)', source: 'ICMR-NIN IFCT 2017' },
  'Sweet potato': { p100: 1.6, servingP: '2.1g', servingDesc: '1 medium boiled/roasted tuber (130g)', carbs: '27g', fats: '0.1g', fibre: '3.9g', state: 'Boiled without skin', micros: 'Beta-carotene (Vitamin A), Vitamin B6, Manganese', benefits: 'Smooth pre-workout glycogen fuel that powers through intense cardio without insulin crashes.', hostel: 'Moderate (Hostel mess seasonal / campus cart snack)', source: 'ICMR-NIN IFCT 2017' },
  'Banana': { p100: 1.2, servingP: '1.4g', servingDesc: '1 medium fresh peeled fruit (115g)', carbs: '27g', fats: '0.3g', fibre: '3.1g', state: 'Fresh whole fruit', micros: 'Potassium (358mg), Vitamin B6, Vitamin C', benefits: 'Natural electrolyte balance prevents exercise cramps; easily portable for fast energy between lectures.', hostel: 'High (Sold everywhere outside campus gate and canteen)', source: 'ICMR-NIN IFCT 2017' },
  'Guava': { p100: 2.6, servingP: '3.4g', servingDesc: '1 medium fresh whole fruit (130g)', carbs: '14g', fats: '0.9g', fibre: '6.8g', state: 'Fresh raw whole fruit', micros: 'Vitamin C (228mg - 4x orange), Lycopene, Folate', benefits: 'Massive vitamin C shield guards against exam-season colds and strengthens collagen synthesis.', hostel: 'High (Local fruit stalls outside student hostels)', source: 'ICMR-NIN IFCT 2017' },
  'Papaya': { p100: 0.6, servingP: '0.9g', servingDesc: '1 medium bowl ripe cubes (150g)', carbs: '15g', fats: '0.2g', fibre: '2.8g', state: 'Fresh raw peeled cubes', micros: 'Papain enzyme, Vitamin A, Vitamin C, Lycopene', benefits: 'Natural papain enzyme assists digestion of heavy mess proteins and relieves gastric acidity.', hostel: 'Moderate (Mess fruit night or local juice stall)', source: 'ICMR-NIN IFCT 2017' },
  'Seasonal fruit': { p100: 1.0, servingP: '1.5g', servingDesc: '1 medium apple / orange / melon cup (150g)', carbs: '18g', fats: '0.3g', fibre: '3.2g', state: 'Fresh raw whole fruit', micros: 'Flavonoids, Vitamin C, Hydration electrolytes', benefits: 'Hydrating cellular fluid combined with natural fructose sharpens brain performance in exam hall.', hostel: 'High (Canteen or campus fruit vendors)', source: 'ICMR-NIN IFCT 2017' },
  'Milk': { p100: 3.3, servingP: '8.2g', servingDesc: '1 large glass toned cow milk (250ml)', carbs: '12g', fats: '7.5g', fibre: '0.0g', state: 'Pasteurised toned milk (3% fat)', micros: 'Calcium (300mg), Vitamin B12, Phosphorus, Riboflavin', benefits: 'Complete 80:20 casein/whey protein ratio provides slow overnight amino-acid release during sleep.', hostel: 'High (Available daily in hostel mess morning/night)', source: 'ICMR-NIN IFCT 2017' },
  'Curd (dahi)': { p100: 3.1, servingP: '6.2g', servingDesc: '1 katori fresh plain dahi (200g)', carbs: '8.0g', fats: '6.0g', fibre: '0.0g', state: 'Fresh cultured dairy', micros: 'Lactobacillus probiotics, Calcium, Vitamin B12', benefits: 'Rejuvenates gut microflora against spicy canteen food; high bioavailable calcium strengthens bones.', hostel: 'High (Served daily with mess lunch)', source: 'ICMR-NIN IFCT 2017' },
  'Buttermilk (chaas)': { p100: 1.5, servingP: '3.8g', servingDesc: '1 large glass spiced chaas (250ml)', carbs: '4.5g', fats: '2.0g', fibre: '0.0g', state: 'Diluted fermented curd drink', micros: 'Electrolytes (Sodium, Potassium), Probiotics', benefits: 'Instant campus post-workout cooler; restores lost electrolytes without excess fat or calories.', hostel: 'High (Mess lunch/summer counter & hostel canteen)', source: 'ICMR-NIN IFCT 2017' },
  'Paneer': { p100: 18.3, servingP: '18.3g', servingDesc: '3-4 thick cubes (100g fresh portion)', carbs: '3.0g', fats: '20.8g', fibre: '0.0g', state: 'Fresh unaged dairy curd', micros: 'Calcium (480mg), Phosphorus, Selenium', benefits: 'Rich slow-digesting casein protein that sustains muscle maintenance over long lecture hours.', hostel: 'High (Weekly mess special or canteen bhurji)', source: 'ICMR-NIN IFCT 2017' },
  'Peanuts': { p100: 25.8, servingP: '7.7g', servingDesc: '1 small handful roasted (30g)', carbs: '4.8g', fats: '14.8g', fibre: '2.6g', state: 'Raw or roasted kernels', micros: 'Biotin, Niacin (B3), Magnesium, Resveratrol', benefits: 'Affordable student power snack packed with heart-healthy monounsaturated fats.', hostel: 'High (Store in hostel room; sold at every campus tea stall)', source: 'ICMR-NIN IFCT 2017' },
  'Almonds & walnuts': { p100: 18.5, servingP: '5.5g', servingDesc: 'Small handful mix / ~10 nuts (30g)', carbs: '3.8g', fats: '17.2g', fibre: '3.1g', state: 'Raw dry kernels', micros: 'ALA Plant Omega-3 (Walnuts), Vitamin E (Almonds)', benefits: 'Walnut ALA omega-3 fuels study memory; almond vitamin E protects cells from oxidative stress.', hostel: 'High (Ideal shelf-stable dry snack for student study desk)', source: 'ICMR-NIN IFCT 2017' },
  'Flaxseed': { p100: 18.3, servingP: '2.7g', servingDesc: '1 tablespoon ground powder (15g)', carbs: '4.3g', fats: '6.3g', fibre: '4.1g', state: 'Dry whole or roasted ground', micros: 'Alpha-Linolenic Acid (Omega-3), Lignans', benefits: 'High vegetarian ALA omega-3 for cognitive brain power; grind seeds for full absorption.', hostel: 'Moderate (Keep small jar in room; sprinkle on oatmeal/curd)', source: 'ICMR-NIN IFCT 2017' },
  'Sesame seeds': { p100: 17.7, servingP: '2.6g', servingDesc: '1 tablespoon seeds / in laddu (15g)', carbs: '3.5g', fats: '7.4g', fibre: '1.8g', state: 'Whole dry seeds', micros: 'Calcium (1450mg/100g unhulled!), Copper, Iron', benefits: 'Unmatched natural calcium powerhouse for developing bone density in young adults.', hostel: 'Moderate (Til chikki / sesame seasoning at canteen)', source: 'ICMR-NIN IFCT 2017' },
  'Makhana (fox nuts)': { p100: 9.7, servingP: '2.9g', servingDesc: '1 bowl lightly roasted (30g)', carbs: '23g', fats: '0.3g', fibre: '2.3g', state: 'Plain popped fox nuts', micros: 'Kaempferol flavonoids, Potassium, Low sodium', benefits: 'Crisp, guilt-free late-night study snack; low glycaemic index and very light on digestion.', hostel: 'High (Store in hostel cupboard; dry-roast in pan)', source: 'ICMR-NIN IFCT 2017' },
  'Eggs': { p100: 13.0, servingP: '13.0g', servingDesc: '2 whole boiled chicken eggs (100g)', carbs: '0.7g', fats: '10.6g', fibre: '0.0g', state: 'Whole boiled egg portion', micros: 'Choline (brain memory), Vitamin B12, Lutein, Zeaxanthin', benefits: 'Gold standard complete protein with 100% biological value; choline directly supports memory retention.', hostel: 'High (Hostel mess breakfast & campus egg bhurji carts)', source: 'ICMR-NIN IFCT 2017' },
  'Fish (rohu, sardine, mackerel)': { p100: 19.5, servingP: '19.5g', servingDesc: '1 medium cooked piece (100g cooked)', carbs: '0.0g', fats: '4.5g', fibre: '0.0g', state: 'Steamed or lightly curried', micros: 'Bioavailable EPA/DHA Omega-3, Vitamin D, Iodine', benefits: 'Preformed EPA & DHA omega-3 reduces post-workout muscle soreness and enhances brain agility.', hostel: 'Moderate (Hostel mess non-veg day / nearby campus diner)', source: 'ICMR-NIN IFCT 2017' },
  'Chicken': { p100: 27.3, servingP: '27.3g', servingDesc: '1 palm-sized cooked portion (100g cooked)', carbs: '0.0g', fats: '3.6g', fibre: '0.0g', state: 'Cooked skinless lean meat', micros: 'Niacin (B3), Vitamin B6, Phosphorus, Selenium', benefits: 'Lean muscle repair fuel with minimal saturated fats; abundant leucine triggers muscle synthesis.', hostel: 'High (Weekly hostel mess non-veg night / campus canteen)', source: 'ICMR-NIN IFCT 2017' }
};

const FOODS=FOOD_RAW.map((f,i)=>{
  const photo=FOOD_PHOTO_FILES[f[0]],custom=FOOD_CUSTOM_IMAGES[f[0]];
  const n=FOOD_NUTRI[f[0]]||{p100:0,servingP:'-',servingDesc:f[7],carbs:'-',fats:'-',fibre:'-',state:'Standard',micros:'Vitamins & Minerals',benefits:f[6],hostel:'Available',source:'ICMR-NIN IFCT 2017'};
  return {
    id:'f'+i,name:f[0],cat:f[1],diet:f[2],budget:!!f[3],
    img:custom||(photo?commonsFileUrl(photo):IMG[f[4]]),
    photoPage:custom?'':(photo?commonsPageUrl(photo):''),
    photoName:photo||'',desc:f[5],role:f[6],serving:f[7],
    nutri:n
  };
});

/* ============ MEAL DATA ============ meal pools: slot, name, diet, region, tags */
const MEALS=[
// breakfast
['b','Idli (3) with sambar & coconut chutney','veg','south','balanced,hostel,active'],
['b','Masala dosa with sambar','veg','south','balanced,active'],
['b','Vegetable upma + glass of milk','veg','south','balanced,quick,hostel'],
['b','Pongal with sambar','veg','south','balanced'],
['b','Ragi dosa with peanut chutney','veg','south','balanced,muscle'],
['b','Vegetable poha with peanuts + banana','veg','north','balanced,quick,hostel,active'],
['b','Besan chilla (2) with curd','veg','north','muscle,balanced,quick'],
['b','Moong dal chilla with mint chutney','veg','north','muscle,balanced'],
['b','Paneer paratha with curd','veg','north','muscle'],
['b','Oats porridge with milk, banana & nuts','veg','any','quick,muscle,active'],
['b','Egg bhurji (2 eggs) with 2 rotis','egg','north','muscle,quick,hostel'],
['b','2 boiled eggs + idli/sambar','egg','south','muscle,balanced'],
['b','Masala omelette with toast & fruit','egg','any','muscle,quick'],
// mid morning
['m','Seasonal fruit','veg','any','balanced,quick,hostel,active'],
['m','Sprouts chaat','veg','any','muscle,balanced'],
['m','Buttermilk + handful of roasted chana','veg','any','hostel,active,quick'],
['m','Banana with a handful of peanuts','veg','any','muscle,active,hostel,quick'],
['m','Curd with fruit','veg','any','balanced,muscle'],
['m','Boiled egg + guava','egg','any','muscle,quick'],
// lunch
['l','Rice, sambar, beans poriyal & curd','veg','south','balanced,hostel'],
['l','Rice, dal, seasonal sabzi & salad','veg','any','balanced,hostel,quick'],
['l','Rajma chawal with salad & curd','veg','north','muscle,balanced'],
['l','Chole with 3 rotis & onion salad','veg','north','muscle,active'],
['l','3 rotis, dal, palak paneer & salad','veg','north','muscle'],
['l','Lemon rice + sundal + curd','veg','south','quick,hostel,active'],
['l','Soy chunk pulao with raita','veg','any','muscle,hostel'],
['l','Rice, egg curry, sabzi & curd','egg','any','muscle,balanced,hostel'],
['l','Rice, fish curry, vegetable thoran','nonveg','south','muscle,balanced'],
['l','3 rotis, chicken curry, dal & salad','nonveg','north','muscle'],
['l','Rice, chicken curry, rasam & cabbage poriyal','nonveg','south','muscle,active'],
// evening
['e','Sundal (chickpea/peanut)','veg','south','balanced,muscle,hostel'],
['e','Roasted makhana + tea/milk','veg','north','balanced,quick'],
['e','Sprouts or peanut chaat','veg','any','muscle,active'],
['e','Fruit + glass of milk','veg','any','muscle,active,quick'],
['e','Dhokla (2–3 pieces)','veg','north','balanced'],
['e','Boiled eggs (2) with pepper','egg','any','muscle,quick,hostel'],
// dinner
['d','2 chapatis with vegetable kurma','veg','south','balanced,hostel'],
['d','Curd rice with carrot-beans poriyal','veg','south','balanced,quick'],
['d','Ragi mudde with sambar & greens','veg','south','balanced,muscle'],
['d','Vegetable khichdi with curd','veg','any','balanced,quick,hostel'],
['d','3 rotis, dal & mixed veg sabzi','veg','north','balanced,hostel,active'],
['d','Paneer bhurji with 2–3 rotis & salad','veg','north','muscle'],
['d','Tofu/soy curry with rice','veg','any','muscle'],
['d','Egg curry with 2–3 rotis','egg','any','muscle,balanced'],
['d','Grilled fish with rice & vegetables','nonveg','any','muscle,balanced'],
['d','Chicken & vegetable stir-fry with rotis','nonveg','any','muscle,quick'],
].map((m,i)=>({id:'m'+i,slot:m[0],name:m[1],diet:m[2],region:m[3],tags:m[4].split(',')}));
const SLOTS={b:['Breakfast','7:30–8:30 am'],m:['Mid-morning snack','10:30–11 am'],l:['Lunch','12:30–1:30 pm'],e:['Evening snack','4:30–5:30 pm'],d:['Dinner','7:30–8:30 pm']};
const GOALS={balanced:['Balanced everyday student meals','balanced','A mix of whole grains, pulses, vegetables, dairy and fruit across the day — the core advice of the ICMR–NIN 2024 guidelines.'],
 muscle:['Muscle-building & strength support','muscle','Protein spread across every meal (dal, paneer, curd, eggs, fish, chicken) supports recovery after training. Training, sleep and time matter just as much.'],
 active:['Active-day meals','active','On sports or long-training days, enough carbohydrate (rice, roti, fruit) gives energy, and fluids replace sweat.'],
 hostel:['Affordable hostel-friendly meals','hostel','Built around what mess and campus stalls usually offer: rice, dal, sabzi, eggs, fruit, roasted chana and peanuts.'],
 quick:['Quick meals for busy schedules','quick','Meals that take under 15 minutes or can be bought on the go, without skipping meals.'],
 veg:['Vegetarian plan','balanced','Combine cereals with pulses (rice + dal, roti + chana) to improve protein quality, and include dairy and nuts.'],
 nonveg:['Non-vegetarian plan','balanced','Eggs, fish and chicken add protein; include plenty of vegetables and whole grains alongside.'],
 flex:['Flexibility & posture support','balanced','Balanced everyday meals with adequate protein, hydration, calcium and vitamin D foods to support mobility and recovery.']};
const WHY={b:'Starts the day with energy and some protein.',m:'Keeps hunger steady until lunch.',l:'The main meal — grain + pulse/protein + vegetables.',e:'Bridges the gap to dinner, useful before training.',d:'An evening meal with grain, protein and vegetables can round out the day.'};

/* ============ STORAGE (localStorage — demo only, not a real database) ============ */
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
async function hash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const users=()=>LS.get('sfh_users',{});
function currentUser(){const e=LS.get('sfh_session',null);return e?users()[e]:null}
function udata(){const u=currentUser();if(!u)return null;return LS.get('sfh_data_'+u.email,{plan:[],logs:[],favEx:[],favMeals:[],favFoods:[],week:null,feedback:[]})}
function saveU(d){const u=currentUser();if(u)LS.set('sfh_data_'+u.email,d)}

/* ============ NAV ============ */
const PRIVATE=['dashboard','planner','progress','profile'];
const TITLES={home:'Home',register:'Register',login:'Login',dashboard:'Dashboard',exercises:'Exercise Library',cardio:'Cardio Training',strength:'Strength Training',bulking:'Muscle Building',mobility:'Flexibility & Mobility',bodypart:'Body-Part Workouts',diet:'Indian Diet Plans',foods:'Food Library',supplements:'Supplements Guide',planner:'Planner',bmi:'BMI Info',progress:'Progress',profile:'Profile',about:'About',contact:'Contact'};
const GROUPNAV={workouts:['cardio','strength','bulking','mobility','bodypart'],nutrition:['diet','foods','supplements'],progress:['progress','bmi']};
function renderNav(active){
 const u=currentUser();const a=p=>p===active?'active':'';
 const grp=(label,key,extra='')=>`<div class="item"><button type="button" class="lnk ${GROUPNAV[key].includes(active)?'active':''}">${label} ▾</button><div class="drop">${GROUPNAV[key].map(p=>`<a role="button" tabindex="0" onclick="go('${p}')">${TITLES[p]}</a>`).join('')}${extra}</div></div>`;
 document.getElementById('menu').innerHTML=
  `<div class="item"><a class="lnk ${a('home')}" role="button" tabindex="0" onclick="go('home')">Home</a></div>`+
  grp('Workouts','workouts')+
  `<div class="item"><a class="lnk ${a('exercises')}" role="button" tabindex="0" onclick="go('exercises')">Exercise Library</a></div>`+
  grp('Diet & Nutrition','nutrition')+
  `<div class="item"><a class="lnk ${a('planner')}" role="button" tabindex="0" onclick="go('planner')">Planner</a></div>`+
  grp('Progress','progress')+
  (u?`<div class="item"><button type="button" class="lnk ${['profile','dashboard'].includes(active)?'active':''}">👤 ${esc(u.name.split(' ')[0])} ▾</button><div class="drop"><a role="button" tabindex="0" onclick="go('dashboard')">Dashboard</a><a role="button" tabindex="0" onclick="go('profile')">Profile & Settings</a><a role="button" tabindex="0" onclick="go('about')">About</a><a role="button" tabindex="0" onclick="go('contact')">Contact</a><a role="button" tabindex="0" onclick="logout()">Log out</a></div></div>`
     :`<div class="item"><a class="lnk ${a('about')}" role="button" tabindex="0" onclick="go('about')">About</a></div><div class="item"><a class="lnk ${a('login')}" role="button" tabindex="0" onclick="go('login')">Log in</a></div><div class="item"><button type="button" class="btn btn-p btn-s" onclick="go('register')">Join free</button></div>`);
}
let pendingPage=null;
function go(p,push=true){
 if(!document.getElementById('page-'+p))p='home';
 if(PRIVATE.includes(p)&&!currentUser()){pendingPage=p;toast('Please log in to open '+TITLES[p]+'.','bad');p='login'}
 document.querySelectorAll('.page').forEach(x=>x.classList.remove('show'));
 document.getElementById('page-'+p).classList.add('show');
 document.getElementById('menu').classList.remove('open');
 renderNav(p);document.title=TITLES[p]+' · Student Fitness Hub';
 if(push&&location.hash!=='#'+p)history.pushState(null,'','#'+p);
 window.scrollTo({top:0,behavior:'instant'});
 const R={dashboard:renderDashboard,exercises:renderExercises,planner:renderPlanner,progress:renderProgress,profile:renderProfile,foods:renderFoods,supplements:renderSupplements,diet:renderDietPage,bodypart:renderBodypart,contact:renderFeedback};
 R[p]&&R[p]();
}
window.addEventListener('popstate',()=>go(location.hash.slice(1)||'home',false));

function toast(msg,type){const t=document.createElement('div');t.className='t '+(type||'');t.textContent=msg;document.getElementById('toast').appendChild(t);setTimeout(()=>t.remove(),3200)}
function alertBox(id,msg,ok){const a=document.getElementById(id);a.className='alert show '+(ok?'ok':'bad');a.textContent=msg}
function setErr(id,m){document.getElementById(id).textContent=m||''}

/* ============ AUTH ============ */
document.getElementById('regForm').addEventListener('submit',async e=>{
 e.preventDefault();const v=id=>document.getElementById(id).value.trim();
 const name=v('rName'),email=v('rEmail').toLowerCase(),age=+v('rAge'),pass=document.getElementById('rPass').value,pass2=document.getElementById('rPass2').value;
 let ok=true;['eName','eEmail','eAge','ePass','ePass2'].forEach(i=>setErr(i));
 if(name.length<2){setErr('eName','Please enter your name.');ok=false}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setErr('eEmail','Enter a valid email.');ok=false}
 if(!age||age<13||age>80){setErr('eAge','Age must be 13–80.');ok=false}
 if(pass.length<8||!/\d/.test(pass)){setErr('ePass','At least 8 characters including a number.');ok=false}
 if(pass!==pass2){setErr('ePass2','Passwords do not match.');ok=false}
 const all=users();if(ok&&all[email]){alertBox('regAlert','An account with this email already exists.');ok=false}
 if(!ok)return;
 all[email]={name,email,age,pref:v('rPref'),goal:v('rGoal'),target:3,pass:await hash(email+pass),joined:Date.now()};
 LS.set('sfh_users',all);LS.set('sfh_session',email);
 toast('Welcome, '+name.split(' ')[0]+'! Account created.');e.target.reset();go('dashboard');
});
document.getElementById('loginForm').addEventListener('submit',async e=>{
 e.preventDefault();const email=document.getElementById('lEmail').value.trim().toLowerCase(),pass=document.getElementById('lPass').value;
 setErr('elEmail',email?'':'Email is required.');setErr('elPass',pass?'':'Password is required.');if(!email||!pass)return;
 const b=document.getElementById('loginBtn');b.innerHTML='<span class="spin"></span> Checking…';
 await new Promise(r=>setTimeout(r,400));
 const u=users()[email];b.textContent='Log in';
 if(!u||u.pass!==await hash(email+pass)){alertBox('loginAlert','Email or password is incorrect.');return}
 LS.set('sfh_session',email);toast('Logged in. Welcome back!');e.target.reset();go(pendingPage||'dashboard');pendingPage=null;
});
function logout(){localStorage.removeItem('sfh_session');toast('You have been logged out.');go('home')}

/* ============ HOME ============ */
const CATS=[['cardio','Cardio','Walk, run, cycle, dance','run'],['strength','Strength','Bodyweight to barbell','gym'],['bulking','Muscle Building','Progressive overload + food','barbell'],['mobility','Mobility','Stretch, posture, recover','yoga'],['bodypart','Body-Part','Chest, back, legs, core…','pushup'],['exercises','Dorm Workouts','No gym? No problem','dorm'],['diet','Indian Diet','Veg, egg & non-veg plans','thali'],['foods','Food Library','33 ingredient foods','fruit']];
document.getElementById('home-cats').innerHTML=CATS.map(c=>`<div class="cat" onclick="${c[0]==='exercises'&&c[1]==='Dorm Workouts'?"exCat='dorm';go('exercises')":`go('${c[0]}')`}">${im(IMG[c[3]],c[1])}<div class="lbl"><h3>${c[1]}</h3><p>${c[2]}</p></div></div>`).join('');
document.getElementById('st-ex').textContent=EX.length;document.getElementById('st-food').textContent=FOODS.length;

/* ============ EXERCISE CARDS & MODAL ============ */
function exCard(x){
 const fav=(udata()?.favEx||[]).includes(x.id);
 return `<div class="card media hov"><div class="img" onclick="openDetails('${x.id}')" style="cursor:pointer">${im(x.img,x.name)}</div><div class="body">
 <div class="tags"><span class="tag ${x.level}">${x.level}</span><span class="tag">${ICON[x.group]} ${GROUPS[x.group]}</span><span class="tag">${x.equip==='none'?'No equipment':x.equip}</span></div>
 <h3 style="cursor:pointer" onclick="openDetails('${x.id}')">${esc(x.name)}</h3><p>${esc(x.muscles)} · <b style="color:var(--text)">${esc(x.dose)}</b></p>
 <div class="row" style="margin-top:auto"><button class="btn btn-p btn-s" onclick="quickPlan('${x.id}')">+ Planner</button><button class="btn btn-g btn-s" onclick="openDetails('${x.id}')">Details</button><button class="btn btn-g btn-s" title="Favourite" onclick="toggleFav('favEx','${x.id}',this)">${fav?'♥':'♡'}</button></div></div></div>`}
function openDetails(id){const x=EX.find(e=>e.id===id);
 document.getElementById('mbox').innerHTML=`<div class="img">${im(x.img,x.name)}</div><div class="in"><button class="x" onclick="closeModal()" aria-label="Close">✕</button>
 <div class="tags"><span class="tag ${x.level}">${x.level}</span><span class="tag">${GROUPS[x.group]}</span></div><h2 style="margin:10px 0">${esc(x.name)}</h2>
 ${x.about?`<p style="color:var(--muted)">${esc(x.about)}</p>`:''}
 <table style="margin-top:12px"><tr><th>Target muscles</th><td>${esc(x.muscles)}</td></tr><tr><th>Equipment</th><td>${x.equip==='none'?'None':esc(x.equip)}</td></tr><tr><th>Suggested</th><td>${esc(x.dose)}</td></tr><tr><th>Easier option</th><td>${esc(x.alt)}</td></tr></table>
 <h4>How to do it</h4><ol>${x.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <h4>Breathing</h4><p style="color:#c6cfdf">${x.breath}</p>
 <h4>Common mistakes</h4><ul>${x.mistakes.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
 <h4>Safety</h4><p style="color:#c6cfdf">${esc(x.safety)} Stop immediately if you feel sharp pain, dizziness or chest discomfort.</p>
 <div class="row" style="margin-top:20px"><button class="btn btn-p" onclick="quickPlan('${x.id}');closeModal()">+ Add to planner</button></div></div>`;
 document.getElementById('modal').classList.add('show')}
function closeModal(){document.getElementById('modal').classList.remove('show')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
function toggleFav(key,id,btn){const d=udata();if(!d){toast('Log in to save favourites.','bad');return}
 const i=d[key].indexOf(id);i>=0?d[key].splice(i,1):d[key].push(id);saveU(d);if(btn)btn.textContent=i>=0?'♡':'♥';toast(i>=0?'Removed from favourites':'Saved to favourites')}

let exCat='';
function renderExercises(){
 const chips=[['','All'],...Object.entries(GROUPS)];
 document.getElementById('exChips').innerHTML=chips.map(([k,v])=>`<button class="chip ${exCat===k?'on':''}" onclick="exCat='${k}';renderExercises()">${k?ICON[k]+' ':''}${v}</button>`).join('');
 const q=document.getElementById('exSearch').value.toLowerCase(),lv=document.getElementById('exLevel').value,eq=document.getElementById('exEquip').value;
 const list=EX.filter(x=>(!exCat||x.group===exCat)&&(!lv||x.level===lv)&&(!eq||x.equip===eq)&&(!q||(x.name+x.muscles+x.equip+x.group).toLowerCase().includes(q)));
 document.getElementById('exCount').textContent=`Showing ${list.length} of ${EX.length} exercises`;
 document.getElementById('exGrid').innerHTML=list.length?list.map(exCard).join(''):'<div class="empty" style="grid-column:1/-1">No exercises match. Try clearing a filter.</div>';
}
['exSearch','exLevel','exEquip'].forEach(id=>document.getElementById(id).addEventListener('input',renderExercises));

/* ============ CATEGORY PAGES ============ */
function catPage(id,crumb,title,intro,img,blocks,exList,routine){
 document.getElementById('page-'+id).innerHTML=`
 <div class="ph"><div class="wrap"><div class="crumb"><a onclick="go('home')">Home</a> / Workouts / ${crumb}</div><h1>${title}</h1><p>${intro}</p></div></div>
 <section><div class="wrap">
  <div class="split"><div>${blocks}</div><div class="rounded-img">${im(IMG[img],title)}</div></div>
  <h2 class="sec" style="margin-top:50px">Exercises</h2><p class="sub">Tap any card for full instructions.</p>
  <div class="grid g3">${exList.map(i=>exCard(EX.find(e=>e.id===i))).join('')}</div>
  <h2 class="sec" style="margin-top:50px">Sample week</h2>
  <div class="card" style="overflow-x:auto"><table><tr><th>Level</th>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<th>${d}</th>`).join('')}</tr>${routine.map(r=>`<tr><td><span class="tag ${r[0]}">${r[0]}</span></td>${r[1].map(c=>`<td style="color:${c==='Rest'?'var(--muted)':'var(--text)'}">${c}</td>`).join('')}</tr>`).join('')}</table></div>
 </div></section>`}
const B=(h,p)=>`<h3 style="margin:16px 0 6px">${h}</h3><p style="color:var(--muted)">${p}</p>`;
catPage('cardio','Cardio','Cardio Training','Cardio strengthens your heart and lungs, improves stamina and helps with stress during exams. The WHO suggests adults aim for 150–300 minutes of moderate activity a week — built up gradually.','run',
 B('How hard?','Moderate = you can talk but not sing. Vigorous = only a few words at a time. Most sessions should be moderate.')+B('Build up slowly','Add about 5 minutes per week. More is not always better — rest days help your body adapt.')+B('Low-impact options','Walking, cycling, swimming and marching are kind to joints and great for beginners.'),
 EX.filter(e=>e.group==='cardio').map(e=>e.id),
 [['beginner',['Walk 20m','Rest','March 15m','Rest','Walk 25m','Dance 20m','Rest']],['intermediate',['Jog 20m','Mobility','Cycle 30m','Rest','Jog 25m','Stairs 10m','Rest']],['advanced',['Jog 30m','Rope intervals','Swim 30m','Rest','Run 35m','Cycle 45m','Rest']]]);
catPage('strength','Strength','Strength Training','Strength training builds muscle, bone strength and better posture. You can start with just your bodyweight and progress to bands, dumbbells and machines.','gym',
 B('Equipment levels','<b>Bodyweight</b>: squats, push-ups, planks. <b>Bands</b>: cheap and hostel-friendly. <b>Dumbbells & machines</b>: for campus gyms.')+B('Compound vs accessory','Compound moves (squat, row, press, deadlift) work many muscles at once — do them first. Accessory moves (curls, raises) come after.')+B('Rest & progression','Train each muscle 2–3 times a week with 48 hours between hard sessions. Add a rep or a little weight only when your form stays clean.'),
 ['squat','pushup','db-row','shoulder-press','glute-bridge','plank','band-row','band-press','lat-pulldown','leg-press','rdl','bench-press'],
 [['beginner',['Full body','Rest','Full body','Rest','Full body','Walk','Rest']],['intermediate',['Upper','Lower','Rest','Upper','Lower','Mobility','Rest']],['advanced',['Push','Pull','Legs','Rest','Upper','Lower','Rest']]]);
catPage('bulking','Muscle Building','Muscle Building & Bulking','Building muscle takes consistent training, enough food, good sleep and time — usually months, not weeks. There are no guaranteed results, and no need for extreme diets or supplements to start.','barbell',
 B('Progressive overload, simply','Do a little more over time: one more rep, one more set, or slightly more weight — while keeping perfect form. Write it down in the Progress tracker.')+B('Routines','<b>Full body</b> 3×/week for beginners. <b>Upper/Lower</b> 4×/week once you\'re consistent. <b>Push/Pull/Legs</b> for experienced lifters.')+B('Recovery & sleep','Muscles grow while you rest. Aim for 7–9 hours of sleep and at least 1–2 rest days a week.')+B('Protein from Indian food','Spread protein across meals: dal, chana, rajma, soy, paneer, curd, milk, peanuts — plus eggs, fish or chicken if you eat them. <a onclick="dpGoal=\'muscle\';go(\'diet\')" style="cursor:pointer">See muscle-building meal plans →</a>'),
 ['bb-squat','bench-press','deadlift','pullup','db-press','db-row','shoulder-press','goblet-squat','rdl','db-curl','pushdown','lateral-raise'],
 [['beginner',['Full body A','Rest','Full body B','Rest','Full body A','Rest','Rest']],['intermediate',['Upper','Lower','Rest','Upper','Lower','Rest','Rest']],['advanced',['Push','Pull','Legs','Rest','Push','Pull','Legs']]]);
catPage('mobility','Flexibility & Mobility','Flexibility & Mobility','Hours of lectures and laptop time stiffen your neck, hips and back. A few minutes of mobility a day helps posture, comfort and better workouts.','yoga',
 B('Warm-up (5–8 min)','Marching, arm circles, hip circles, bodyweight squats — get warm before stretching deeply.')+B('Cool-down','Gentle static stretches held 20–30 seconds after training.')+B('Posture breaks','Every 45–60 minutes of study, stand up and do the desk stretch break.'),
 ['ham-stretch','shoulder-mob','hip-flexor','cat-cow','childs-pose','cobra','desk-stretch','bird-dog','marching'],
 [['beginner',['10m stretch','Desk breaks','10m stretch','Desk breaks','10m stretch','Yoga 20m','Rest']]]);

/* ============ BODY PART ============ */
let bpSel='chest';
function renderBodypart(){
 const keys=['chest','back','shoulders','biceps','triceps','legs','core','full'];
 document.getElementById('bpChips').innerHTML=keys.map(k=>`<button class="chip ${bpSel===k?'on':''}" onclick="bpSel='${k}';renderBodypart()">${ICON[k]} ${GROUPS[k]}</button>`).join('');
 const list=EX.filter(e=>e.group===bpSel);const sample=list.filter(e=>e.level!=='advanced').slice(0,4);
 document.getElementById('bpOut').innerHTML=`<div class="card" style="margin-bottom:22px"><h3>Sample ${GROUPS[bpSel]} session (≈25 min)</h3><p>Warm up 5 min · ${sample.map(s=>`${s.name} (${s.dose})`).join(' → ')} · cool down & stretch. Rest 60–90 sec between sets.</p><button class="btn btn-p btn-s" style="margin-top:12px" onclick="addSession('${bpSel}')">+ Add this session to planner</button></div><div class="grid g3">${list.map(exCard).join('')}</div>`}
function addSession(g){const d=udata();if(!d){toast('Log in to use the planner.','bad');go('login');return}
 EX.filter(e=>e.group===g&&e.level!=='advanced').slice(0,4).forEach(x=>d.plan.push({id:Date.now()+Math.random(),ex:x.id,day:nextDay(),sets:3,reps:x.dose.split('×').pop().trim(),done:false}));saveU(d);toast('Session added for '+nextDay()+'.')}

/* ============ PLANNER ============ */
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function nextDay(){return DAYS[(new Date().getDay()+6)%7]}
function quickPlan(id){const d=udata();if(!d){toast('Log in to use the planner.','bad');pendingPage='planner';go('login');return}
 const x=EX.find(e=>e.id===id);d.plan.push({id:Date.now(),ex:id,day:nextDay(),sets:x.group==='cardio'?1:3,reps:x.dose.includes('×')?x.dose.split('×')[1].trim():x.dose,done:false});saveU(d);toast(x.name+' added to '+nextDay()+'.')}
function renderPlanner(){
 const d=udata();const sel=document.getElementById('pEx');
 if(!sel.options.length){sel.innerHTML=Object.keys(GROUPS).map(g=>`<optgroup label="${GROUPS[g]}">${EX.filter(e=>e.group===g).map(e=>`<option value="${e.id}">${e.name}</option>`).join('')}</optgroup>`).join('');document.getElementById('pDay').innerHTML=DAYS.map(x=>`<option>${x}</option>`).join('');
  sel.onchange=()=>{const x=EX.find(e=>e.id===sel.value);document.getElementById('pReps').value=x.dose.includes('×')?x.dose.split('×')[1].trim():x.dose}}
 const total=d.plan.length,done=d.plan.filter(p=>p.done).length;
 document.getElementById('pSummary').textContent=`${done} of ${total} done this week`;document.getElementById('pBar').style.width=(total?done/total*100:0)+'%';
 document.getElementById('week').innerHTML=DAYS.map(day=>{const items=d.plan.filter(p=>p.day===day);
  return `<div class="day"><h4>${day}${day===nextDay()?' <span class="tag beginner">today</span>':''}</h4>${items.length?items.map(p=>{const x=EX.find(e=>e.id===p.ex)||{name:p.ex,group:'full'};
   return `<div class="pi ${p.done?'done':''}"><div class="nm"><b>${esc(x.name)}</b></div><div style="color:var(--muted)">${p.sets} × ${esc(p.reps)}</div><div class="acts"><button type="button" onclick="completePlan(${p.id})" title="${p.done?'Mark not done':'Mark done'}" aria-label="${p.done?'Mark not done':'Mark done'}">${p.done?'↺':'✓'}</button><button type="button" onclick="editPlan(${p.id})" title="Edit" aria-label="Edit planned exercise">✎</button><button type="button" onclick="removePlan(${p.id})" title="Delete" aria-label="Delete planned exercise">✕</button></div></div>`}).join(''):'<div class="rest">Rest / recovery day 🌙</div>'}</div>`}).join('');
 checkBalance(d);
}
function checkBalance(d){const w=[];const heavy=['chest','back','legs','shoulders'];
 heavy.forEach(g=>{for(let i=0;i<7;i++){const a=d.plan.some(p=>p.day===DAYS[i]&&EX.find(e=>e.id===p.ex)?.group===g),b=d.plan.some(p=>p.day===DAYS[(i+1)%7]&&EX.find(e=>e.id===p.ex)?.group===g);if(a&&b){w.push(GROUPS[g]);break}}});
 const rest=DAYS.filter(x=>!d.plan.some(p=>p.day===x)).length;
 document.getElementById('pWarn').textContent=(w.length?`Tip: ${w.join(', ')} are trained on back-to-back days — consider 48 h recovery. `:'')+(d.plan.length&&rest===0?'Tip: add at least one rest day this week.':'');}
function addPlan(){const d=udata();const sets=+document.getElementById('pSets').value,reps=document.getElementById('pReps').value.trim();
 if(!sets||sets<1||sets>10||!reps){toast('Enter sets (1–10) and reps/time.','bad');return}
 d.plan.push({id:Date.now(),ex:document.getElementById('pEx').value,day:document.getElementById('pDay').value,sets,reps,done:false});saveU(d);renderPlanner();toast('Added to planner.')}
function removePlan(id){const d=udata();d.plan=d.plan.filter(p=>p.id!==id);saveU(d);renderPlanner();toast('Removed.')}
function editPlan(id){const d=udata();const p=d.plan.find(x=>x.id===id);const rawDay=prompt('Day (Mon–Sun):',p.day);if(rawDay===null)return;
 const norm=rawDay.trim().slice(0,3);const day=norm?norm[0].toUpperCase()+norm.slice(1).toLowerCase():'';
 if(!DAYS.includes(day)){toast('Use Mon, Tue, Wed, Thu, Fri, Sat or Sun.','bad');return}
 const setsRaw=prompt('Sets (1–10):',p.sets);if(setsRaw===null)return;const sets=+setsRaw;
 if(!Number.isInteger(sets)||sets<1||sets>10){toast('Sets must be a whole number between 1 and 10.','bad');return}
 const reps=prompt('Reps / time:',p.reps);if(reps===null)return;
 p.sets=sets;if(reps.trim())p.reps=reps.trim();p.day=day;saveU(d);renderPlanner();toast('Updated.')}
function completePlan(id){const d=udata();const p=d.plan.find(x=>x.id===id);p.done=!p.done;
 if(p.done){const x=EX.find(e=>e.id===p.ex);d.logs.push({id:Date.now(),date:localDate(),act:x?.name||'Workout',min:x?.group==='cardio'?20:Math.max(5,p.sets*3),status:'completed',note:'From planner',auto:id})}
 else d.logs=d.logs.filter(l=>l.auto!==id);
 saveU(d);renderPlanner();toast(p.done?'Nice work — logged to progress!':'Marked as not done.')}
const TEMPLATES={
 full:{Mon:['squat','incline-pushup','db-row','plank'],Wed:['lunge','pushup','band-row','dead-bug'],Fri:['glute-bridge','db-press','seated-row','side-plank'],Sat:['c-walk']},
 cardio:{Mon:['c-walk'],Tue:['c-cycle'],Thu:['c-jog'],Sat:['c-dance'],Sun:['ham-stretch']},
 muscle:{Mon:['bench-press','shoulder-press','pushdown'],Tue:['lat-pulldown','db-row','db-curl'],Wed:['bb-squat','rdl','calf-raise'],Fri:['db-press','lateral-raise','overhead-ext'],Sat:['seated-row','hammer-curl','leg-press']},
 mobility:{Mon:['cat-cow','hip-flexor'],Wed:['ham-stretch','shoulder-mob'],Fri:['childs-pose','cobra'],Sun:['desk-stretch']},
 dorm:{Mon:['dorm-circuit'],Wed:['chair-squat','wall-pushup','plank'],Fri:['dorm-circuit'],Sat:['marching','desk-stretch']}};
function loadTemplate(t){const d=udata();if(d.plan.length&&!confirm('Replace your current week with this sample?'))return;
 d.plan=[];let n=0;Object.entries(TEMPLATES[t]).forEach(([day,ids])=>ids.forEach(id=>{const x=EX.find(e=>e.id===id);d.plan.push({id:Date.now()+n++,ex:id,day,sets:x.group==='cardio'||x.group==='dorm'?1:3,reps:x.dose.includes('×')?x.dose.split('×')[1].trim():x.dose,done:false})}));
 saveU(d);renderPlanner();toast('Sample week loaded — edit anything you like.')}
function clearPlan(){if(!confirm('Clear all planned workouts?'))return;const d=udata();d.plan=[];saveU(d);renderPlanner()}

/* ============ PROGRESS ============ */
let charts={};
function mkChart(id,cfg){
 charts[id]?.destroy();
 const canvas=document.getElementById(id);if(!canvas)return;
 const next=canvas.nextElementSibling;
 if(next&&next.classList.contains('chart-fallback'))next.remove();
 if(!window.Chart){
  canvas.style.display='none';
  const msg=document.createElement('p');
  msg.className='chart-fallback';
  msg.style.color='var(--muted)';
  msg.textContent='Charts need an internet connection (Chart.js).';
  canvas.insertAdjacentElement('afterend',msg);
  return;
 }
 canvas.style.display='';
 Chart.defaults.color='#93a0b8';Chart.defaults.borderColor='#26324a';charts[id]=new Chart(canvas,cfg);
}
function addLog(){const d=udata();const date=document.getElementById('gDate').value,act=document.getElementById('gAct').value.trim(),min=+document.getElementById('gMin').value;
 if(!date||!act||!(min>0)){toast('Please fill date, activity and minutes.','bad');return}
 const w=+document.getElementById('gW').value||null,en=+document.getElementById('gE').value||null;
 d.logs.push({id:Date.now(),date,act,min,status:document.getElementById('gStat').value,weight:w,energy:en,note:document.getElementById('gNote').value.trim()});saveU(d);
 ['gAct','gMin','gW','gE','gNote'].forEach(i=>document.getElementById(i).value='');renderProgress();toast('Session saved.')}
function delLog(id){const d=udata();d.logs=d.logs.filter(l=>l.id!==id);saveU(d);renderProgress()}
function renderProgress(){const d=udata();document.getElementById('gDate').value||(document.getElementById('gDate').value=localDate());
 const logs=[...d.logs].sort((a,b)=>b.date.localeCompare(a.date));
 document.getElementById('logList').innerHTML=logs.length?logs.map(l=>`<div class="li"><div><b>${esc(l.act)}</b> <span class="tag ${l.status==='completed'?'beginner':l.status==='partial'?'intermediate':''}">${l.status}</span><div style="color:var(--muted);font-size:.85rem">${l.date} · ${l.min} min${l.weight?' · '+l.weight+' kg':''}${l.energy?' · energy '+l.energy+'/5':''}${l.note?' · '+esc(l.note):''}</div></div><button class="btn btn-d btn-s" onclick="delLog(${l.id})">Delete</button></div>`).join(''):'<div class="empty">No sessions logged yet. Your first one is the most important!</div>';
 const weeks=[];for(let i=7;i>=0;i--){const s=new Date();s.setDate(s.getDate()-s.getDay()-7*i+1);const sDay=new Date(s.getFullYear(),s.getMonth(),s.getDate());const eDay=new Date(sDay);eDay.setDate(sDay.getDate()+7);
  weeks.push({l:sDay.toLocaleDateString('en-IN',{day:'numeric',month:'short'}),v:d.logs.filter(x=>{if(x.status==='skipped')return false;const dt=parseLocalDate(x.date);return dt>=sDay&&dt<eDay}).reduce((a,b)=>a+b.min,0)})}
 mkChart('pChart',{type:'bar',data:{labels:weeks.map(w=>w.l),datasets:[{label:'Minutes',data:weeks.map(w=>w.v),backgroundColor:'#3ef08a',borderRadius:8}]},options:{plugins:{legend:{display:false}}}});
 const wl=d.logs.filter(l=>l.weight).sort((a,b)=>a.date.localeCompare(b.date));
 mkChart('wChart',{type:'line',data:{labels:wl.map(l=>l.date),datasets:[{label:'kg',data:wl.map(l=>l.weight),borderColor:'#4c8dff',tension:.3}]},options:{plugins:{legend:{display:false}}}});
}


/* ============ DAILY STUDENT WELLNESS CHECK-IN ============ */
const DAILY_HABITS=[
 {id:'water',title:'Take regular water breaks',detail:'Keep water nearby and drink across the day.'},
 {id:'meals',title:'Eat regular meals',detail:'Make time for meals that suit your day.'},
 {id:'movement',title:'Take a movement break',detail:'A comfortable walk or gentle stretch counts.'},
 {id:'recovery',title:'Make time for recovery',detail:'Rest and a steady sleep routine matter too.'}
];
function habitStorageKey(){const u=currentUser();return 'sfh_habits_'+u.email}
function renderHabitTracker(){
 const host=document.getElementById('habitCheckin');if(!host)return;
 const all=LS.get(habitStorageKey(),{}),today=all[localDate()]||{};
 const done=DAILY_HABITS.filter(h=>today[h.id]).length;
 const count=document.getElementById('habitCount'),bar=document.getElementById('habitBar');
 if(count)count.textContent=done+' / '+DAILY_HABITS.length+' completed';
 if(bar)bar.style.width=(done/DAILY_HABITS.length*100)+'%';
 host.innerHTML=DAILY_HABITS.map(h=>`<label class="habit-item"><input type="checkbox" ${today[h.id]?'checked':''} onchange="saveHabitToggle('${h.id}',this.checked)"><span><b>${h.title}</b><small>${h.detail}</small></span></label>`).join('');
}
function saveHabitToggle(id,checked){
 if(!DAILY_HABITS.some(h=>h.id===id))return;
 const all=LS.get(habitStorageKey(),{}),date=localDate();
 all[date]=all[date]||{};all[date][id]=!!checked;
 LS.set(habitStorageKey(),all);renderHabitTracker();
}

/* ============ DASHBOARD ============ */
function renderDashboard(){const u=currentUser(),d=udata();
 document.getElementById('dHello').textContent='Hi, '+u.name.split(' ')[0]+' 👋';
 const today=new Date(),wkStart=new Date(today.getFullYear(),today.getMonth(),today.getDate()-((today.getDay()+6)%7));
 const wkLogs=d.logs.filter(l=>l.status!=='skipped'&&parseLocalDate(l.date)>=wkStart);const days=new Set(wkLogs.map(l=>l.date)).size;
 const mins=d.logs.filter(l=>l.status!=='skipped').reduce((a,b)=>a+b.min,0);
 const k=[['Planned workouts',d.plan.length,'rgba(76,141,255,.3)'],['Completed (planner)',d.plan.filter(p=>p.done).length,'rgba(62,240,138,.3)'],['Total minutes',mins,'rgba(139,123,255,.3)'],['Active days this week',`${days}/${u.target||3}`,'rgba(255,181,71,.3)']];
 document.getElementById('kpis').innerHTML=k.map(x=>`<div class="card kpi" style="--accent:${x[2]}"><span style="color:var(--muted);font-size:.85rem">${x[0]}</span><b>${x[1]}</b>${x[0].startsWith('Active')?`<div class="bar"><i style="width:${Math.min(100,days/(u.target||3)*100)}%"></i></div>`:''}</div>`).join('');
 renderHabitTracker();
 const up=d.plan.filter(p=>!p.done).slice(0,6);
 document.getElementById('dUpcoming').innerHTML=up.length?up.map(p=>`<div class="li"><span><b>${p.day}</b> · ${esc(EX.find(e=>e.id===p.ex)?.name)}</span><span style="color:var(--muted)">${p.sets} × ${esc(p.reps)}</span></div>`).join(''):`<div class="empty">Nothing planned. <a onclick="go('planner')" style="cursor:pointer">Open planner →</a></div>`;
 const rec=[...d.logs].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
 document.getElementById('dRecent').innerHTML=rec.length?rec.map(l=>`<div class="li"><span>${esc(l.act)}</span><span style="color:var(--muted)">${l.date} · ${l.min} min</span></div>`).join(''):`<div class="empty">No sessions yet. <a onclick="go('progress')" style="cursor:pointer">Log one →</a></div>`;
 document.getElementById('dMeals').innerHTML=d.favMeals.length?d.favMeals.slice(0,6).map(id=>`<div class="li"><span>${esc(MEALS.find(m=>m.id===id)?.name)}</span></div>`).join(''):`<div class="empty">No saved meals. <a onclick="go('diet')" style="cursor:pointer">Browse meal plans →</a></div>`;
 const lbl=[],val=[];for(let i=13;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);const s=localDate(x);lbl.push(x.toLocaleDateString('en-IN',{day:'numeric',month:'short'}));val.push(d.logs.filter(l=>l.date===s&&l.status!=='skipped').reduce((a,b)=>a+b.min,0))}
 mkChart('dChart',{type:'line',data:{labels:lbl,datasets:[{data:val,borderColor:'#3ef08a',backgroundColor:'rgba(62,240,138,.15)',fill:true,tension:.35}]},options:{plugins:{legend:{display:false}}}});
}

/* ============ DIET ============ */
let dpPref=null,dpGoal='balanced',curPlan=null;
function prefOK(m,pref){return pref==='nonveg'||(pref==='egg'?m.diet!=='nonveg':m.diet==='veg')}
function renderDietPage(){
 const u=currentUser();if(!dpPref)dpPref=u?.pref||'veg';if(u&&dpGoal==='balanced'&&GOALS[u.goal])dpGoal=u.goal;
 document.getElementById('dpPref').innerHTML=[['veg','🥦 Veg'],['egg','🥚 Egg'],['nonveg','🍗 Non-veg']].map(([k,v])=>`<button class="chip ${dpPref===k?'on':''}" onclick="dpPref='${k}';renderDietPage();genPlan()">${v}</button>`).join('');
 const gs=document.getElementById('dpGoal');gs.innerHTML=Object.entries(GOALS).map(([k,v])=>`<option value="${k}" ${k===dpGoal?'selected':''}>${v[0]}</option>`).join('');gs.onchange=()=>{dpGoal=gs.value;if(dpGoal==='veg')dpPref='veg';if(dpGoal==='nonveg')dpPref='nonveg';renderDietPage();genPlan()};
 document.getElementById('foodGroups').innerHTML=[['🌾','Cereals & millets','Rice, wheat, ragi, jowar, bajra — prefer whole grains and millets.'],['🫘','Pulses, legumes & animal foods','Dal, chana, rajma, soy, eggs, fish, chicken — main protein sources.'],['🥬','Vegetables & greens','Half your plate ideally — include green leafy vegetables daily.'],['🍎','Fruits','Whole seasonal fruits rather than juices.'],['🥛','Milk & curd','Protein and calcium; curd and buttermilk are easy daily options.'],['🥜','Nuts, seeds & oils','Small amounts; limit fried foods, sugar and excess salt.']].map(g=>`<div class="card"><h3>${g[0]} ${g[1]}</h3><p>${g[2]}</p></div>`).join('');
 if(!curPlan)genPlan();else drawPlan();
}
function pick(slot,exclude){const reg=document.getElementById('dpRegion').value,tag=GOALS[dpGoal][1];
 let pool=MEALS.filter(m=>m.slot===slot&&prefOK(m,dpPref)&&(reg==='any'||m.region===reg||m.region==='any'));
 let t=pool.filter(m=>m.tags.includes(tag)||m.tags.includes(dpGoal));if(t.length)pool=t;
 if(dpPref!=='veg'){const nv=pool.filter(m=>m.diet===dpPref);if(nv.length&&Math.random()<.6)pool=nv}
 const alt=pool.filter(m=>m.id!==exclude);return (alt.length?alt:pool)[Math.floor(Math.random()*(alt.length?alt:pool).length)]}
function genPlan(){curPlan={};Object.keys(SLOTS).forEach(s=>curPlan[s]=pick(s));drawPlan()}
function swap(s){curPlan[s]=pick(s,curPlan[s].id);drawPlan();toast('Swapped '+SLOTS[s][0].toLowerCase()+'.')}
function drawPlan(){const fav=udata()?.favMeals||[];const g=GOALS[dpGoal];
 document.getElementById('dpInfo').innerHTML=`<div class="card"><div class="eyebrow">${{veg:'Vegetarian',egg:'Egg-inclusive',nonveg:'Non-vegetarian'}[dpPref]}</div><h3 style="margin-top:4px">${g[0]}</h3><p>${g[2]}</p></div>`;
 document.getElementById('dpOut').innerHTML=Object.entries(curPlan).map(([s,m])=>`<div class="meal"><div><b>${SLOTS[s][0]}</b><br><small>${SLOTS[s][1]}</small></div><div><div><b>${esc(m.name)}</b> <span class="tag ${m.diet}">${m.diet==='veg'?'veg':m.diet==='egg'?'egg':'non-veg'}</span></div><small>${WHY[s]} Swap in any similar food you have available.</small></div><div class="row no-print"><button class="btn btn-g btn-s" onclick="swap('${s}')">↻ Swap</button><button class="btn btn-g btn-s" onclick="toggleFav('favMeals','${m.id}',this)">${fav.includes(m.id)?'♥':'♡'}</button></div></div>`).join('')+
 `<div class="note info">Portions are flexible: adjust to your hunger, activity and how you feel. Substitutions: rice ↔ roti ↔ millet; dal ↔ chana ↔ rajma; paneer ↔ tofu ↔ eggs; fish ↔ chicken.</div>`}
function genWeek(){const d=udata();const week=DAYS.map(day=>{const p={};Object.keys(SLOTS).forEach(s=>p[s]=pick(s).id);return [day,p]});
 if(d){d.week={pref:dpPref,goal:dpGoal,days:week};saveU(d)}drawWeek(week);toast(d?'7-day schedule saved to your account.':'Schedule created — log in to save it.')}
function drawWeek(week){document.getElementById('dpWeek').innerHTML=`<h2 class="sec">Your 7-day meal schedule</h2><div class="card" style="overflow-x:auto"><table><tr><th>Day</th>${Object.values(SLOTS).map(s=>`<th>${s[0]}</th>`).join('')}</tr>${week.map(([day,p])=>`<tr><td><b>${day}</b></td>${Object.keys(SLOTS).map(s=>`<td>${esc(MEALS.find(m=>m.id===p[s]).name)}</td>`).join('')}</tr>`).join('')}</table></div>`}

/* ============ SUPPLEMENTS GUIDE ============ */
const SUPPLEMENTS=[
 {name:'Whey Protein (Concentrate & Isolate)',cat:'Protein products',what:'A milk-derived protein powder obtained as a by-product of cheese making. Concentrate has 70-80% protein; isolate has 90%+.',purpose:'Convenient way to meet daily protein needs when whole-food intake is insufficient.',caution:'May cause digestive discomfort in lactose-sensitive people. Not a meal replacement.',does:'Supplies essential amino acids rapidly after workouts, supporting muscle protein synthesis and recovery.',necessary:'Not necessary if you meet your protein needs through dal, paneer, eggs, chicken, curd and legumes. Useful only when diet falls short consistently.',evidence:'Well-studied in adults. Meta-analyses show modest benefits for muscle mass gains when combined with resistance training (Morton et al., 2018). Not a magic builder.',sideEffects:'Bloating, gas, acne flare-ups in some people. Isolate is better tolerated by those with mild lactose sensitivity.',alternatives:'Paneer (18g/100g), eggs (13g/100g), curd, chicken, soy chunks, dal + rice combo, besan chilla.',safetyMinor:'Teenagers should not start protein supplements without consulting a doctor or registered dietitian. Adequate protein from regular Indian meals is usually sufficient for growing bodies.',mythsFacts:'Myth: Whey is essential for muscle building. Fact: Muscles grow from consistent training and adequate total protein — the source matters less than the amount.'},
 {name:'Plant Protein (Soy & Pea)',cat:'Protein products',what:'Protein powders derived from soybeans, peas, or blends of plant sources. They provide a dairy-free alternative.',purpose:'Useful for vegans or those with dairy intolerance who struggle to meet protein goals from food alone.',caution:'Flavour and texture can vary. Check for added sugars and unnecessary fillers.',does:'Delivers plant-based amino acids for muscle repair. Soy protein is a complete protein; pea protein is rich in BCAAs but low in methionine.',necessary:'Not necessary if your diet includes sufficient soy chunks (52g protein/100g dry), tofu, dal, rajma, chana, and other legumes.',evidence:'Research shows soy protein supports muscle gains comparable to whey when total protein intake is matched (Messina et al., 2018).',sideEffects:'Generally well-tolerated. Some people experience bloating. Soy allergies exist but are uncommon.',alternatives:'Soy chunks, tofu, moong sprouts, rajma, chana, besan, peanuts, dal-rice combination.',safetyMinor:'Same as whey — teenagers should prioritise whole foods. Consult a doctor before starting any protein supplement.',mythsFacts:'Myth: Soy increases estrogen and reduces testosterone in men. Fact: Clinical studies show normal soy food intake does not affect male hormones (Reed et al., 2021).'},
 {name:'Creatine Monohydrate',cat:'Sports products',what:'A naturally occurring compound found in muscle cells and in foods like meat and fish. The most researched sports supplement.',purpose:'May improve performance in short, high-intensity activities like sprinting and heavy lifting.',caution:'Not needed to begin exercising. Benefits are modest and mainly relevant for trained individuals.',does:'Increases phosphocreatine stores in muscles, helping regenerate ATP during intense exercise, potentially allowing a few extra reps.',necessary:'Not necessary for general fitness or beginners. Benefits are most noticeable in advanced strength training and are small in magnitude.',evidence:'Hundreds of studies confirm safety and efficacy in adults for strength and power activities (Kreider et al., 2017). Limited evidence for endurance sports.',sideEffects:'Weight gain from water retention (1-2 kg). Rare: stomach cramps if taken without enough water. No proven kidney damage in healthy adults.',alternatives:'Red meat, chicken, and fish naturally contain creatine. The body also produces about 1g daily.',safetyMinor:'Evidence and safety data for adolescents is limited. Do NOT use as a teenager unless a qualified doctor specifically evaluates and supervises it.',mythsFacts:'Myth: Creatine damages kidneys. Fact: No evidence of kidney harm in healthy individuals with normal kidney function at recommended intakes (Antonio et al., 2021).'},
 {name:'Multivitamin & Multimineral',cat:'Vitamins & minerals',what:'A combination product containing multiple vitamins and minerals, typically at or below 100% of daily recommended values.',purpose:'May be considered when food intake is limited or a specific nutritional gap is identified by a clinician.',caution:'More is not better — excess fat-soluble vitamins (A, D, E, K) can accumulate and cause harm.',does:'Fills minor nutritional gaps that may arise from an imperfect diet, travel, or restricted eating patterns.',necessary:'Not necessary if you eat a balanced diet with vegetables, fruits, whole grains, dairy, and protein foods. Most nutrients should come from food.',evidence:'Large trials (like the PHS II) show modest benefits for long-term nutrient adequacy but no major disease prevention in well-nourished populations.',sideEffects:'Nausea if taken on an empty stomach. Iron-containing multivitamins may cause constipation. Excess zinc can interfere with copper absorption.',alternatives:'Seasonal fruits (guava for vitamin C), green vegetables (palak for iron, folate), milk/curd (calcium, B12), eggs (D, B12), peanuts/seeds (E, B-vitamins).',safetyMinor:'Age-appropriate formulations exist. Never take adult mega-dose vitamins. A balanced hostel mess diet with fruits covers most needs.',mythsFacts:'Myth: Everyone needs a daily multivitamin. Fact: Most healthy people eating varied diets get adequate micronutrients from food alone.'},
 {name:'Omega-3 Fatty Acids (Fish Oil)',cat:'Vitamins & minerals',what:'Essential fatty acids (EPA and DHA) found in fatty fish, or ALA found in flaxseed and walnuts. Available as capsules or liquid.',purpose:'Supports heart, brain, and joint health. May be recommended when fish intake is very low.',caution:'Quality varies widely between brands. Fish oil can cause fishy burps and may interact with blood-thinning medications.',does:'EPA and DHA reduce inflammation, support brain cell membrane structure, and may lower triglycerides.',necessary:'Not necessary if you eat fatty fish (mackerel, sardine) 2-3 times per week, or regularly consume walnuts and flaxseed.',evidence:'Strong evidence for cardiovascular benefits in people with heart disease. Moderate evidence for anti-inflammatory effects in general population.',sideEffects:'Fishy aftertaste, mild nausea, loose stools at high doses. Vegetarian algae-based DHA is an alternative.',alternatives:'Fatty fish (sardine, mackerel, rohu), walnuts (ALA omega-3), flaxseed (ALA), chia seeds, mustard oil.',safetyMinor:'Generally safe for teens in food-based amounts. Supplementation should be guided by a healthcare provider.',mythsFacts:'Myth: All fats are bad. Fact: Omega-3 fats are essential — your body cannot make them, so you must get them from food or supplements.'},
 {name:'BCAA (Branched-Chain Amino Acids)',cat:'Sports products',what:'Products containing three amino acids: leucine, isoleucine, and valine, which are found naturally in protein-rich foods.',purpose:'Marketed for muscle recovery, but generally unnecessary when protein intake from food is adequate.',caution:'Not a shortcut to strength. Should not replace balanced meals.',does:'Leucine stimulates muscle protein synthesis. However, all three BCAAs are abundantly present in any complete protein source.',necessary:'Not necessary if your daily protein intake is adequate. Eating eggs, chicken, paneer, dal, or whey already provides all BCAAs needed.',evidence:'Recent meta-analyses suggest BCAAs alone do not enhance muscle growth or recovery when total protein is sufficient (Wolfe, 2017).',sideEffects:'Generally safe but expensive for minimal benefit. May cause nausea in some people.',alternatives:'Any complete protein food: eggs, chicken, fish, paneer, milk, soy chunks, whey protein.',safetyMinor:'Not recommended for teenagers. Focus on whole food protein sources. Consult a healthcare provider before any sports supplement.',mythsFacts:'Myth: BCAAs are essential for muscle recovery after workouts. Fact: If you eat enough protein, supplemental BCAAs provide no additional muscle-building benefit.'},
 {name:'Pre-Workout & Caffeine Stimulants',cat:'Products to avoid',what:'Stimulant products containing caffeine, beta-alanine, and sometimes undisclosed ingredients, marketed to boost workout energy.',purpose:'Not necessary for fitness. Natural energy from proper sleep, nutrition, and hydration is superior.',caution:'Can cause anxiety, insomnia, heart palpitations, and dependency. Many contain excessive caffeine (200-400mg per serving).',does:'Caffeine temporarily blocks adenosine receptors, reducing perceived fatigue. Beta-alanine causes harmless but uncomfortable tingling.',necessary:'Not necessary. A banana, a cup of chai, or a small black coffee provides adequate pre-workout energy without the risks of proprietary blends.',evidence:'Caffeine does improve exercise performance in studies, but commercial pre-workouts often contain untested proprietary blends with unknown safety profiles.',sideEffects:'Insomnia, anxiety, rapid heartbeat, digestive issues, caffeine dependency, blood pressure spikes, potential for contamination with banned substances.',alternatives:'Banana (quick carbs), black coffee or chai (moderate caffeine), oats with honey, proper sleep (7-9 hours), adequate hydration.',safetyMinor:'High-stimulant pre-workouts are NOT appropriate for children or teenagers. Even moderate caffeine can disrupt adolescent sleep patterns and brain development.',mythsFacts:'Myth: You need a pre-workout to have an effective gym session. Fact: Billions of athletes throughout history built strength without pre-workout supplements.'},
 {name:'Vitamin D3',cat:'Vitamins & minerals',what:'A fat-soluble vitamin produced by the skin when exposed to sunlight. Also found in fatty fish, eggs, and fortified foods.',purpose:'A clinician may recommend it when low vitamin D is confirmed by blood test or there is a recognized deficiency risk.',caution:'Do not self-diagnose or take high doses. Excess vitamin D causes calcium buildup and kidney damage.',does:'Facilitates calcium absorption for bone health, supports immune function, and influences muscle performance.',necessary:'May be necessary if you have limited sun exposure, dark skin, or confirmed low levels. Many urban Indian students are deficient.',evidence:'Strong evidence linking deficiency to bone disorders. Supplementation corrects deficiency effectively when supervised (Holick, 2007).',sideEffects:'Toxicity at high doses: nausea, kidney stones, calcium deposits. Standard doses are safe under medical guidance.',alternatives:'Morning sunlight (15-20 min on arms/face), fatty fish, eggs, fortified milk and cereals.',safetyMinor:'Supplementation should follow a blood test and doctor prescription. Do not give children adult-dose vitamin D tablets.',mythsFacts:'Myth: Everyone in India gets enough vitamin D from sunlight. Fact: Studies show 70-90% of Indians are vitamin D deficient due to indoor lifestyles and air pollution.'},
 {name:'Iron Supplements',cat:'Vitamins & minerals',what:'A mineral needed to make haemoglobin, which carries oxygen in the blood. Available as tablets, syrups, or IV infusions.',purpose:'Used when iron deficiency or anaemia is diagnosed by blood test, or specifically advised by a clinician.',caution:'Unneeded iron is harmful. Never take iron tablets just for tiredness without medical advice and blood tests.',does:'Replenishes iron stores to restore haemoglobin levels, reducing fatigue, improving exercise capacity, and supporting cognitive function.',necessary:'Only when diagnosed with iron deficiency. Indian women and vegetarians are at higher risk. Get ferritin levels tested before supplementing.',evidence:'Well-established treatment for iron-deficiency anaemia. WHO recommends targeted supplementation for at-risk populations.',sideEffects:'Constipation, dark stools, nausea, stomach pain. Take with vitamin C (lemon) for better absorption. Avoid with tea/coffee.',alternatives:'Palak (spinach), ragi, bajra, jaggery, rajma, chana, sesame seeds, dried dates, pomegranate, beetroot. Pair with lemon for absorption.',safetyMinor:'Iron supplementation in children and teens should only be under medical supervision. Excess iron is toxic.',mythsFacts:'Myth: Spinach alone can cure anaemia. Fact: Plant iron (non-heme) has low absorption. Pair with vitamin C and avoid tea with meals for better uptake.'},
 {name:'Calcium Supplements',cat:'Vitamins & minerals',what:'Supplements providing calcium in forms like calcium carbonate or calcium citrate, to support bone and teeth health.',purpose:'A clinician may consider it when dietary calcium from food sources is consistently insufficient.',caution:'Food sources should be the first choice. Supplements can interact with medications and cause kidney stones in excess.',does:'Provides calcium for bone mineralization, muscle contraction, and nerve signaling when dietary intake is inadequate.',necessary:'Usually not necessary if you consume 2-3 servings of dairy (milk, curd, paneer) daily plus leafy greens and sesame seeds.',evidence:'Evidence supports calcium supplementation for people with diagnosed deficiency or osteoporosis risk. Less clear benefit for well-nourished individuals.',sideEffects:'Constipation, bloating, and in excessive doses, risk of kidney stones and cardiovascular calcification.',alternatives:'Milk (300mg/glass), curd (200mg/katori), paneer (480mg/100g), sesame seeds (1450mg/100g!), ragi (344mg/100g), leafy greens.',safetyMinor:'Growing teens need 1300mg/day calcium — achievable through 3-4 dairy servings. Supplement only under medical advice.',mythsFacts:'Myth: Only milk provides calcium. Fact: Ragi, sesame seeds, and amaranth are outstanding non-dairy calcium sources.'},
 {name:'Electrolyte Drinks & Powders',cat:'Sports products',what:'Drinks or powders containing minerals like sodium, potassium, and magnesium, designed for rehydration during/after exercise.',purpose:'May help during prolonged heavy sweating, illness, or clinician-directed rehydration. Not needed for regular workouts.',caution:'For everyday activity, water and regular meals are usually enough. Many sports drinks contain excessive sugar and sodium.',does:'Replenishes minerals lost through sweat during intense or prolonged exercise (>60 minutes), preventing cramps and fatigue.',necessary:'Not necessary for workouts under 60 minutes or in air-conditioned gyms. Plain water and a balanced meal handle normal hydration.',evidence:'Evidence supports use during prolonged endurance exercise (>90 min) in heat. For typical gym sessions, water is equally effective.',sideEffects:'Excess sodium intake, unnecessary sugar calories, and potential dental issues from acidic sports drinks.',alternatives:'Nimbu paani (lemon water with salt and sugar), coconut water, buttermilk (chaas), banana, watermelon, ORS for illness.',safetyMinor:'Commercial sports drinks are generally safe but unnecessary for teenage recreational exercise. Water and buttermilk are superior choices.',mythsFacts:'Myth: Sports drinks are healthier than water. Fact: For workouts under 60 minutes, plain water is equally effective without the added sugar.'},
 {name:'Fat Burners & Detox Products',cat:'Products to avoid',what:'Products marketed for rapid fat loss, cleansing, body shaping, or metabolic boosting. Often contain stimulants and unregulated ingredients.',purpose:'There is NO reliable need for these products. No supplement can guarantee fat loss or detoxification.',caution:'AVOID them completely. They may contain hidden stimulants, banned substances, laxatives, or unsafe combinations.',does:'Most contain caffeine or green tea extract as the active ingredient, providing minimal thermogenic effect (burning an extra 50-80 calories/day at most).',necessary:'Never necessary. The human liver and kidneys are the only real detox organs. No supplement can replace caloric deficit through diet and exercise.',evidence:'No credible evidence supports fat burner supplements for meaningful weight loss. "Detox" products have zero scientific backing (Klein & Kiat, 2015).',sideEffects:'Liver damage (reported cases), heart palpitations, anxiety, insomnia, digestive distress, laxative dependency, dehydration from diuretic ingredients.',alternatives:'Caloric awareness, portion control, regular exercise, green tea (the actual beverage), adequate sleep, stress management, patience.',safetyMinor:'NEVER use fat burners or detox products as a teenager. They are dangerous for developing bodies and can cause serious organ damage.',mythsFacts:'Myth: Fat burner supplements melt body fat while you sleep. Fact: No pill replaces the fundamental physics of energy balance — eat less, move more, sleep well.'}
];
function supplementVisual(x){
 const i=SUPPLEMENTS.indexOf(x), themes=[['#dcebe4','#477b65','WHEY'],['#e4ebe7','#558866','PLANT'],['#e8e4f6','#7564a5','CREATINE'],['#e9e4f5','#7661a6','MULTI'],['#f7e9c9','#b47b25','OMEGA-3'],['#e1eee9','#54836f','BCAA'],['#f8e8d7','#ad7042','STIMULANTS'],['#f7e9c9','#b47b25','VITAMIN D'],['#f3e0df','#a65350','IRON'],['#e1edf4','#507c9c','CALCIUM'],['#dcecf0','#438496','ELECTROLYTES'],['#f2e1e1','#a94c4c','AVOID']];
 const [bg,accent,label]=themes[i]||themes[0];
 const art=[
 `<rect x="119" y="42" width="112" height="94" rx="15" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="132" y="28" width="86" height="19" rx="6" fill="${accent}"/><path d="M137 80h76" stroke="${accent}" stroke-width="2" opacity=".35"/><path d="M145 101h60" stroke="${accent}" stroke-width="5" stroke-linecap="round" opacity=".65"/><path d="M85 118l24-34 20 34z" fill="#fff" stroke="${accent}" stroke-width="3"/><circle cx="96" cy="112" r="5" fill="${accent}"/>`,
 `<rect x="126" y="45" width="94" height="91" rx="13" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="144" y="29" width="58" height="20" rx="5" fill="${accent}"/><circle cx="173" cy="89" r="19" fill="${bg}" stroke="${accent}" stroke-width="2"/><path d="M160 83q13-8 26 0q-3 14-13 20q-10-6-13-20z" fill="${accent}" opacity=".4"/><rect x="82" y="101" width="27" height="13" rx="7" fill="#8ebe6a" transform="rotate(-25 82 101)"/>`,
 `<rect x="123" y="43" width="105" height="93" rx="14" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="141" y="28" width="69" height="18" rx="5" fill="${accent}"/><path d="M83 118l24-33 23 33" fill="#fff" stroke="${accent}" stroke-width="3"/><circle cx="105" cy="103" r="7" fill="${accent}"/><path d="M145 85h61" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>`,
 `<rect x="126" y="45" width="94" height="91" rx="13" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="144" y="29" width="58" height="20" rx="5" fill="${accent}"/><circle cx="173" cy="89" r="19" fill="${bg}" stroke="${accent}" stroke-width="2"/><circle cx="166" cy="85" r="4" fill="${accent}"/><circle cx="180" cy="94" r="4" fill="${accent}"/><rect x="82" y="101" width="27" height="13" rx="7" fill="#f0c86b" transform="rotate(-25 82 101)"/>`,
 `<circle cx="95" cy="80" r="30" fill="#fff" stroke="${accent}" stroke-width="3"/><path d="M80 72q15-10 30 0q-5 20-15 28q-10-8-15-28z" fill="${accent}" opacity=".25"/><rect x="155" y="42" width="68" height="90" rx="12" fill="#fff" stroke="${accent}" stroke-width="3"/><path d="M170 75h38" stroke="${accent}" stroke-width="3"/><path d="M170 95h28" stroke="${accent}" stroke-width="3"/>`,
 `<g fill="none" stroke="${accent}" stroke-width="4"><path d="M87 76l31-20 30 20-1 37-30 18-30-18z"/><path d="M118 56v75M87 76l60 37M148 76l-61 37"/></g><circle cx="87" cy="76" r="7" fill="${accent}"/><circle cx="148" cy="76" r="7" fill="${accent}"/><circle cx="117" cy="131" r="7" fill="${accent}"/><rect x="170" y="51" width="53" height="79" rx="10" fill="#fff" stroke="${accent}" stroke-width="3"/>`,
 `<rect x="137" y="37" width="75" height="100" rx="13" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="151" y="23" width="47" height="17" rx="5" fill="${accent}"/><path d="M174 60l-12 24h15l-7 24 24-33h-16l8-15z" fill="#e2a343"/><path d="M86 115h32" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>`,
 `<circle cx="95" cy="67" r="26" fill="#f4c75e"/><path d="M95 24v-12M95 122v-12M52 67H40M150 67h-12M65 37l-9-9M125 107l9 9M125 37l9-9M65 107l-9 9" stroke="#d59a36" stroke-width="4" stroke-linecap="round"/><rect x="145" y="78" width="68" height="42" rx="21" fill="#fff" stroke="${accent}" stroke-width="3" transform="rotate(-20 145 78)"/><path d="M174 70l22 38" stroke="${accent}" stroke-width="2"/>`,
 `<rect x="137" y="40" width="80" height="96" rx="12" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="151" y="26" width="52" height="17" rx="5" fill="${accent}"/><g fill="#d78a87" stroke="${accent}" stroke-width="2"><rect x="79" y="87" width="43" height="18" rx="9" transform="rotate(25 79 87)"/><rect x="96" y="117" width="43" height="18" rx="9" transform="rotate(-20 96 117)"/></g>`,
 `<path d="M83 117V76q0-10 10-10h26q10 0 10 10v41q0 9-9 9H92q-9 0-9-9" fill="#fff" stroke="${accent}" stroke-width="3"/><path d="M90 66q16-28 32 0" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="151" y="42" width="70" height="92" rx="12" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="165" y="28" width="42" height="17" rx="5" fill="${accent}"/><path d="M165 91h42" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>`,
 `<path d="M91 51h53l-6 80q-1 10-11 10h-20q-10 0-11-10z" fill="#fff" stroke="${accent}" stroke-width="3"/><path d="M96 91h43l-2 35q-1 8-10 8h-19q-9 0-10-8z" fill="#9ed4dc"/><path d="M172 42h48l-5 92h-38z" fill="#fff" stroke="${accent}" stroke-width="3"/><path d="M178 69h36" stroke="${accent}" stroke-width="3"/><path d="M184 85h24" stroke="${accent}" stroke-width="3"/>`,
 `<rect x="136" y="39" width="78" height="98" rx="13" fill="#fff" stroke="${accent}" stroke-width="3"/><rect x="151" y="25" width="48" height="17" rx="5" fill="${accent}"/><path d="M115 45l94 89M209 45l-94 89" stroke="#b94f4f" stroke-width="8" stroke-linecap="round"/><circle cx="95" cy="91" r="20" fill="#fff" stroke="${accent}" stroke-width="3"/>`
 ];
 return `<div class="supp-art" role="img" aria-label="Illustration for ${esc(x.name)}"><svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="160" rx="16" fill="${bg}"/><circle cx="265" cy="28" r="34" fill="#fff" opacity=".42"/><circle cx="40" cy="135" r="48" fill="#fff" opacity=".32"/><g>${art[i]||art[0]}</g><text x="160" y="153" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" letter-spacing="2" fill="${accent}">${label}</text></svg></div>`;
}
function renderSupplements(){const q=(document.getElementById('sSearch')?.value||'').toLowerCase(),c=document.getElementById('sCat')?.value||'';const list=SUPPLEMENTS.filter(x=>(!c||x.cat===c)&&(!q||(x.name+x.cat+x.what+x.purpose+x.caution+(x.does||'')+(x.necessary||'')+(x.evidence||'')+(x.sideEffects||'')+(x.alternatives||'')+(x.safetyMinor||'')+(x.mythsFacts||'')).toLowerCase().includes(q)));const el=document.getElementById('suppGrid');if(!el)return;el.innerHTML=list.length?list.map(x=>`<article class="card hov supp-card">${supplementVisual(x)}<div class="tags"><span class="tag">${esc(x.cat)}</span></div><h3 style="margin-top:12px">${esc(x.name)}</h3><p style="margin-top:10px"><b style="color:var(--text)">What it is</b><br>${esc(x.what)}</p><p style="margin-top:10px"><b style="color:var(--text)">Common purpose</b><br>${esc(x.purpose)}</p><p style="margin-top:10px"><b style="color:var(--text)">Safety notes</b><br>${esc(x.caution)}</p><details class="supp-details"><summary class="supp-summary">📖 Deep Dive — Evidence, Alternatives & Safety</summary><div class="supp-body"><div class="supp-sec"><b>What it does:</b><br>${esc(x.does||'')}</div><div class="supp-sec"><b>Is it necessary?</b><br>${esc(x.necessary||'')}</div><div class="supp-sec"><b>Scientific evidence:</b><br>${esc(x.evidence||'')}</div><div class="supp-sec"><b>Possible side effects:</b><br>${esc(x.sideEffects||'')}</div><div class="supp-sec"><b>Natural food alternatives:</b><br>${esc(x.alternatives||'')}</div><div class="supp-sec minor-warn"><b>⚠️ Age safety:</b><br>${esc(x.safetyMinor||'')}</div><div class="myth-fact-box">${(x.mythsFacts||'').split('Fact:').length>1?`<div class="mf-myth">${esc((x.mythsFacts||'').split('Fact:')[0].replace('Myth:','').trim())}</div><div class="mf-fact">${esc('Fact: '+(x.mythsFacts||'').split('Fact:')[1].trim())}</div>`:`<div class="mf-fact">${esc(x.mythsFacts||'')}</div>`}</div></div></details></article>`).join(''):'<div class="empty" style="grid-column:1/-1">No supplements match your search.</div>'}
['sSearch','sCat'].forEach(id=>document.getElementById(id)?.addEventListener('input',renderSupplements));

/* ============ FOODS ============ */
let fFilter='';
function renderFoods(){const cs=document.getElementById('fCat');if(cs.options.length<2)cs.innerHTML+=[...new Set(FOODS.map(f=>f.cat))].map(c=>`<option>${c}</option>`).join('');
 document.getElementById('fChips').innerHTML=[['','All'],['veg','Vegetarian'],['nonveg','Egg & non-veg'],['budget','Budget-friendly']].map(([k,v])=>`<button class="chip ${fFilter===k?'on':''}" onclick="fFilter='${k}';renderFoods()">${v}</button>`).join('');
 const q=document.getElementById('fSearch').value.toLowerCase(),c=cs.value,fav=udata()?.favFoods||[];
 const list=FOODS.filter(f=>(!c||f.cat===c)&&(!q||(f.name+f.desc+f.cat+f.nutri.benefits).toLowerCase().includes(q))&&(!fFilter||(fFilter==='veg'?f.diet==='veg':fFilter==='nonveg'?f.diet!=='veg':f.budget)));
 document.getElementById('fGrid').innerHTML=list.length?list.map(f=>{const n=f.nutri;return `<div class="card media hov"><div class="img">${im(f.img,f.name)}</div><div class="body"><div class="tags"><span class="tag ${f.diet}">${f.diet==='veg'?'veg':f.diet==='egg'?'egg':'non-veg'}</span><span class="tag">${f.cat}</span>${f.budget?'<span class="tag beginner">₹ budget</span>':''}</div>${f.photoPage?`<a class="photo-credit" href="${f.photoPage}" target="_blank" rel="noopener">Photo source: Wikimedia Commons ↗</a>`:''}<h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p><div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0"><span class="macro-badge protein">🥩 ${n.p100}g protein / 100g</span><span class="macro-badge">📏 ${esc(n.servingP)} per serving</span><span class="state-badge">📋 ${esc(n.state)}</span></div><div class="nutrition-grid"><div class="macro-item"><span class="m-val">${esc(n.carbs)}</span><span class="m-lbl">Carbs</span></div><div class="macro-item"><span class="m-val">${esc(n.fats)}</span><span class="m-lbl">Fats</span></div><div class="macro-item"><span class="m-val">${esc(n.fibre)}</span><span class="m-lbl">Fibre</span></div></div><span class="hostel-badge">🏠 ${esc(n.hostel)}</span><details class="nutri-details"><summary class="nutri-summary">📊 Full Nutrition Details</summary><div class="nutri-body"><p><b>Serving:</b> ${esc(n.servingDesc)}</p><p><b>Key Micronutrients:</b> ${esc(n.micros)}</p><p><b>Health Benefits:</b> ${esc(n.benefits)}</p><span class="source-tag">Source: ${esc(n.source)}</span></div></details><button class="btn btn-g btn-s" style="margin-top:8px;align-self:flex-start" onclick="toggleFav('favFoods','${f.id}',this)">${fav.includes(f.id)?'♥':'♡'}</button></div></div>`}).join(''):'<div class="empty" style="grid-column:1/-1">No foods match.</div>'}
['fSearch','fCat'].forEach(id=>document.getElementById(id).addEventListener('input',renderFoods));

/* ============ BMI ============ */
function calcBMI(){const h=+document.getElementById('bH').value/100,w=+document.getElementById('bW').value,a=+document.getElementById('bA').value,o=document.getElementById('bOut');
 if(!(h>=1&&h<=2.5)||!(w>=20&&w<=300)||!(a>=1&&a<=120)){o.innerHTML='<div class="alert show bad">Enter a realistic height (100–250 cm), weight (20–300 kg) and age (1–120 years).</div>';return}
 const b=(w/(h*h)).toFixed(1),bVal=parseFloat(b);
 if(a<18){o.innerHTML=`<div class="card" style="background:var(--bg2)"><b style="font-size:1.8rem;font-family:var(--font-display)">${b}</b><p>For under-18s, adult categories don't apply. BMI must be read on age- and sex-specific growth charts — please ask a doctor to interpret it.</p></div>`;return}
 const [c,col]=bVal<18.5?['Below the usual range','var(--blue)']:bVal<23?['Within the usual range','var(--green)']:bVal<25?['Above the usual range (Asian Indian cut-off)','var(--warn)']:['Well above the usual range (Asian Indian cut-off)','var(--warn)'];
 o.innerHTML=`<div class="card" style="background:var(--bg2)"><b style="font-size:1.8rem;font-family:var(--font-display);color:${col}">${b}</b><p style="color:var(--text)">${c}</p><p>This is a screening number, not a diagnosis. Muscle, body shape and health habits matter. Talk to a doctor if you have concerns.</p></div>`}

/* ============ PROFILE ============ */
function renderProfile(){const u=currentUser(),d=udata();
 document.getElementById('prName').value=u.name;document.getElementById('prAge').value=u.age;document.getElementById('prPref').value=u.pref;document.getElementById('prGoal').value=u.goal;document.getElementById('prTarget').value=u.target||3;
 const f=[...d.favEx.map(i=>['🏋️',EX.find(e=>e.id===i)?.name]),...d.favMeals.map(i=>['🍛',MEALS.find(m=>m.id===i)?.name]),...d.favFoods.map(i=>['🥗',FOODS.find(x=>x.id===i)?.name])].filter(x=>x[1]);
 document.getElementById('prFavs').innerHTML=f.length?f.map(x=>`<div class="li"><span>${x[0]} ${esc(x[1])}</span></div>`).join(''):'<div class="empty">Tap ♡ on exercises, meals or foods to save them here.</div>'}
function saveProfile(){const all=users(),u=currentUser();const name=document.getElementById('prName').value.trim(),age=+document.getElementById('prAge').value,t=+document.getElementById('prTarget').value;
 if(name.length<2||!(age>=13&&age<=80)||!(t>=1&&t<=7)){toast('Check name, age (13–80) and target (1–7).','bad');return}
 Object.assign(all[u.email],{name,age,pref:document.getElementById('prPref').value,goal:document.getElementById('prGoal').value,target:t});LS.set('sfh_users',all);dpPref=null;renderNav('profile');toast('Profile saved.')}
function exportData(){const blob=new Blob([JSON.stringify({profile:{...currentUser(),pass:undefined},data:udata(),habits:LS.get(habitStorageKey(),{})},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fitness-hub-data.json';a.click()}
function resetData(){if(!confirm('Delete all your plans, logs, habits and favourites?'))return;saveU({plan:[],logs:[],favEx:[],favMeals:[],favFoods:[],week:null,feedback:udata().feedback});localStorage.removeItem(habitStorageKey());renderProfile();toast('Your data was reset.')}

/* ============ CONTACT ============ */
function renderFeedback(){const u=currentUser();if(u){document.getElementById('cName').value||(document.getElementById('cName').value=u.name);document.getElementById('cEmail').value||(document.getElementById('cEmail').value=u.email)}
 const fbk=LS.get('sfh_feedback',[]).filter(f=>!!u&&f.email===u.email);
 document.getElementById('fbList').innerHTML=fbk.length?fbk.slice().reverse().map(f=>`<div class="li"><div><span class="tag">${esc(f.type)}</span> <small style="color:var(--muted)">${new Date(f.at).toLocaleString('en-IN')}</small><p style="margin-top:6px">${esc(f.msg)}</p></div></div>`).join(''):'<div class="empty">No messages yet.</div>'}
async function sendFeedback(){const n=document.getElementById('cName').value.trim(),e=document.getElementById('cEmail').value.trim(),m=document.getElementById('cMsg').value.trim();
 setErr('ecName',n.length<2?'Please enter your name.':'');setErr('ecEmail',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?'':'Enter a valid email.');setErr('ecMsg',m.length<10?'Message should be at least 10 characters.':'');
 if(n.length<2||m.length<10||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))return;
 const b=document.getElementById('cBtn');b.innerHTML='<span class="spin"></span> Sending…';await new Promise(r=>setTimeout(r,500));b.textContent='Send';
 const all=LS.get('sfh_feedback',[]);all.push({name:n,email:e.toLowerCase(),type:document.getElementById('cType').value,msg:m,at:Date.now()});LS.set('sfh_feedback',all);
 document.getElementById('cMsg').value='';renderFeedback();toast('Thanks! Your message was saved.')}

/* Keyboard support for interactive role="button" elements */
document.addEventListener('keydown',e=>{
 const el=e.target.closest?.('[role="button"][onclick]');
 if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();el.click()}
});

/* ============ START ============ */
go(location.hash.slice(1)||'home',false);
