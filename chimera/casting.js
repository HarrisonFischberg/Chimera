// Celebrity and custom-cast registry. Every entry carries:
//  voice   — a Chimera voice profile [timbre, body, vibratoDepth, presence, rate], the same shape as performers.js cast rows.
//  wiki    — Wikipedia page title used for live portrait + reference lookups (see cast-api.js).
//  model3d — hints for finding a free likeness: Sketchfab / VRoid Hub search queries plus an optional direct GLB URL.
//  video   — appearance and staging notes that happywan-mcp turns into singing-video prompts.
// Voices here are local impressions from the physical vocal model, not samples. For true replica timbre, run the rendered
// stem through a voice conversion model listed by cast-api.searchVoices (RVC / OpenVoice / XTTS families). See docs/CELEBRITY-CAST.md.
export const celebrityCast={
 'Donald Trump':{voice:['Braggish baritone','male',10,.35,4.8],wiki:'Donald Trump',model3d:{sketchfab:'donald trump head bust',vroid:null},video:'a large businessman in a long red overcoat and extra-long red tie, tiny hands, blond comb-over, podium with gilded microphones'},
 'Vladimir Putin':{voice:['Cool measured baritone','male',6,-.25,4.4],wiki:'Vladimir Putin',model3d:{sketchfab:'vladimir putin',vroid:null},video:'a stoic man in a grey suit, shirtless on horseback in the snow, judo dojo, icy throne room'},
 'Jerry Garcia':{voice:['Folk-rock tenor','male',22,.12,5.6],wiki:'Jerry Garcia',model3d:{sketchfab:'jerry garcia',vroid:null},video:'a lanky bearded gray-haired guitarist with sunglasses and tie-dye shirts, surrounded by flowers, lasers and light shows'},
 'David Attenborough':{voice:['Gentle narrator baritone','male',8,-.30,4.7],wiki:'David Attenborough',model3d:{sketchfab:'david attenborough elderly man',vroid:null},video:'a kind gray-haired gentleman in a khaki bush jacket whispering in a jungle while exotic animals lip-sync along'},
 'Samuel L. Jackson':{voice:['Punchy bass','male',14,-.45,4.9],wiki:'Samuel L. Jackson',model3d:{sketchfab:'samuel l jackson',vroid:null},video:'a bald goateed man in a purple velour suit pointing dramatically at the camera'},
 'Morgan Freeman':{voice:['Warm wise bass','male',9,-.38,4.5],wiki:'Morgan Freeman',model3d:{sketchfab:'morgan freeman bust',vroid:null},video:'a distinguished bald man in a tuxedo narrating from a golden throne room while doves fly by'},
 'Freddie Mercury':{voice:['Operatic rock tenor','male',26,.30,5.8],wiki:'Freddie Mercury',model3d:{sketchfab:'freddie mercury',vroid:null},video:'a wild-haired mustachioed rock star in a white tank top holding a half-mic stand, stadium of flashing lights, confetti'},
 'Elvis Presley':{voice:['Smoldering baritone','male',18,.05,5.0],wiki:'Elvis Presley',model3d:{sketchfab:'elvis presley',vroid:null},video:'a pompadoured hero in a white rhinestone jumpsuit on a Las Vegas stage, hips swaying, spotlights'},
 'Aretha Franklin':{voice:['Gospel soprano','female',24,-.15,5.7],wiki:'Aretha Franklin',model3d:{sketchfab:'aretha franklin',vroid:null},video:'a soulful woman in a glittering gown at a church piano, choir behind her, golden light'},
 'Frank Sinatra':{voice:['Velvet crooner baritone','male',15,-.20,4.9],wiki:'Frank Sinatra',model3d:{sketchfab:'frank sinatra',vroid:null},video:'a slick suited singer with a cigarette holder at a 1950s microphone, jazz club, spotlight and rose petals'},
 'Prince':{voice:['Funky falsetto tenor','male',28,.42,6.0],wiki:'Prince (musician)',model3d:{sketchfab:'prince symbol',vroid:null},video:'a man in an ornate purple robe and curly blond hair playing guitar on a cloud shaped like a love sign'},
 'Whitney Houston':{voice:['Powerful alto','female',21,-.05,5.6],wiki:'Whitney Houston',model3d:{sketchfab:'whitney houston',vroid:null},video:'an elegant woman in a flowing white gown singing into a stand microphone, cathedral light beams'},
 'Bob Ross':{voice:['Soft soothing baritone','male',7,-.42,4.6],wiki:'Bob Ross',model3d:{sketchfab:'bob ross painter',vroid:null},video:' an afro-haired happy painter with a palette singing while happy little trees dance on a canvas'},
 'Snoop Dogg':{voice:['Laid-back tenor','male',12,.25,4.7],wiki:'Snoop Dogg',model3d:{sketchfab:'snoop dogg',vroid:null},video:'a tall smooth rapper in sunglasses and furs gliding through a haze of green light on a gold couch'},
 'Homer Simpson':{voice:['Nasal baritone','male',19,.55,5.2],wiki:'Homer Simpson',model3d:{sketchfab:'homer simpson 3d',vroid:'homer simpson'},video:'a yellow cartoon man in a white shirt singing with wide open mouth, donuts floating around him, living-room couch'},
 'Shrek':{voice:['Swampy bass','male',16,-.55,4.8],wiki:'Shrek (character)',model3d:{sketchfab:'shrek ogre 3d',vroid:null},video:'a large green ogre in a brown medieval vest singing in a swamp while onions and fairytale creatures join in'},
 'Robot Singer':{voice:['Metallic tenor','male',4,.60,5.5],wiki:null,model3d:{sketchfab:'singing robot',vroid:'robot anime'},video:'a chrome humanoid robot with glowing LED eyes singing into a plasma microphone, neon stage, holographic dancers'},
 'Alien Overlord':{voice:['Ominous bass','male',24,-.70,4.3],wiki:null,model3d:{sketchfab:'alien creature 3d',vroid:'alien'},video:'a tall purple alien with four arms and glowing eyes conducting a galaxy orchestra, nebulae pulsing to the beat'},
 'Disco Dragon':{voice:['Bold baritone','male',20,.15,5.3],wiki:null,model3d:{sketchfab:'dragon cartoon 3d',vroid:'dragon'},video:'a bright green dragon in sunglasses and a sequined jacket dancing on a mirror ball dance floor breathing confetti fire'}
};

// Resolve any performer name — bundled cast or registry celebrity — to a voice profile.
export function voiceProfile(name,cast){
 const star=celebrityCast[name];
 if(star)return star.voice;
 return cast[name]||null;
}

// Prompt fragments for happywan-mcp reference-to-video generation.
export function singingPrompt(name,{background='',extra=''}={}){
 const star=celebrityCast[name];
 const looks=star?star.video:name+' on stage';
 const staging=background?' against a '+String(background).toLowerCase()+' background':'';
 return [looks+', lip-syncing and singing expressively into the camera, musical performance, '+
  'cinematic lighting'+staging+'.',extra].filter(Boolean).join(' ');
}

// Remember user-added custom characters so discovery results can become performers.
const CUSTOM='chimera-custom-cast';
export function customCast(){try{return JSON.parse(localStorage.getItem(CUSTOM))||{}}catch{return {}}}
export function saveCustom(name,entry){
 const all=customCast();all[name]=entry;
 try{localStorage.setItem(CUSTOM,JSON.stringify(all))}catch{}
 return all;
}

// Merge every cast source into one searchable directory for the UI and MCP tooling.
export function fullDirectory(cast){
 const base=Object.entries(cast||{}).map(([name,v])=>({name,kind:'Performer',voice:v[0],gender:v[1]}));
 const stars=Object.entries(celebrityCast).map(([name,v])=>({name,kind:'Celebrity',voice:v.voice[0],gender:v.voice[1]}));
 const custom=Object.entries(customCast()).map(([name,v])=>({name,kind:'Custom',voice:v.voice?.[0]||'Custom voice',gender:v.voice?.[1]||'male'}));
 return [...base,...stars,...custom];
}