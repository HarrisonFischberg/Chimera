// Celebrity and custom-cast registry. Every entry carries:
//  voice   — a Chimera voice profile [timbre, body, vibratoDepth, presence, rate], the same shape as performers.js cast rows.
//  photo   — bundled portrait screenshot in cast/celebrities/<photo>.jpg (Wikipedia thumbnails).
//  wiki    — Wikipedia page title used for live reference lookups (see cast-api.js).
//  hf      — a Hugging Face source with their exact voice: an RVC checkpoint, XTTS fine-tune or space when verified, otherwise a live search URL.
//  model3d — hints for finding a free likeness: Sketchfab / VRoid Hub search queries.
//  video   — appearance and staging notes for the cast directory.
//  phrase  — a signature line used to audition exact-voice providers (ElevenLabs, HF spaces).
// Local voices are impressions from the physical vocal model; for the exact celebrity timbre use hf / ElevenLabs (docs/CELEBRITY-CAST.md).
// JSON literals are also read by the standard-library MCP server.
export const celebrityCast={
  "Donald Trump": {
    "voice": [
      "Braggish baritone",
      "male",
      10,
      0.35,
      4.8
    ],
    "photo": "donald-trump",
    "wiki": "Donald Trump",
    "hf": "https://huggingface.co/spaces/iliasamly/sail-rvc-Donald_Trump__RVC_v2_",
    "hfMore": [
      {
        "title": "Trump RVC checkpoint",
        "url": "https://huggingface.co/0x3e9/Trump_RVC"
      },
      {
        "title": "All Trump voice models",
        "url": "https://huggingface.co/models?search=trump%20rvc"
      }
    ],
    "model3d": {
      "sketchfab": "donald trump head bust",
      "vroid": null
    },
    "video": "a large businessman in a long red overcoat and extra-long red tie, tiny hands, blond comb-over, podium with gilded microphones",
    "phrase": "Nobody knows more about singing than me. Believe me."
  },
  "Vladimir Putin": {
    "voice": [
      "Cool measured baritone",
      "male",
      6,
      -0.25,
      4.4
    ],
    "photo": "vladimir-putin",
    "wiki": "Vladimir Putin",
    "hf": "https://huggingface.co/Zirum/PutinRVC",
    "hfMore": [
      {
        "title": "Alternate Putin RVC",
        "url": "https://huggingface.co/voidptrt/putin-rvc"
      },
      {
        "title": "All Putin voice models",
        "url": "https://huggingface.co/models?search=putin%20rvc"
      }
    ],
    "model3d": {
      "sketchfab": "vladimir putin",
      "vroid": null
    },
    "video": "a stoic man in a grey suit, shirtless on horseback in the snow, judo dojo, icy throne room",
    "phrase": "Comrades, the beat drops now."
  },
  "Jerry Garcia": {
    "voice": [
      "Folk-rock tenor",
      "male",
      22,
      0.12,
      5.6
    ],
    "photo": "jerry-garcia",
    "wiki": "Jerry Garcia",
    "hf": "https://huggingface.co/models?search=jerry%20garcia%20rvc",
    "hfMore": [
      {
        "title": "Grateful Dead voice models",
        "url": "https://huggingface.co/models?search=grateful%20dead"
      }
    ],
    "model3d": {
      "sketchfab": "jerry garcia",
      "vroid": null
    },
    "video": "a lanky bearded gray-haired guitarist with sunglasses and tie-dye shirts, surrounded by flowers, lasers and light shows",
    "phrase": "What a long, strange trip it is to the high note."
  },
  "David Attenborough": {
    "voice": [
      "Gentle narrator baritone",
      "male",
      8,
      -0.3,
      4.7
    ],
    "photo": "david-attenborough",
    "wiki": "David Attenborough",
    "hf": "https://huggingface.co/drewThomasson/xtts_David_Attenborough_fine_tune",
    "hfMore": [
      {
        "title": "Attenborough voice model",
        "url": "https://huggingface.co/Chris-Reid/Attenborough"
      },
      {
        "title": "All Attenborough models",
        "url": "https://huggingface.co/models?search=attenborough"
      }
    ],
    "model3d": {
      "sketchfab": "david attenborough elderly man",
      "vroid": null
    },
    "video": "a kind gray-haired gentleman in a khaki bush jacket whispering in a jungle while exotic animals lip-sync along",
    "phrase": "Here we see... the wild baritone, in its natural habitat."
  },
  "Samuel L. Jackson": {
    "voice": [
      "Punchy bass",
      "male",
      14,
      -0.45,
      4.9
    ],
    "photo": "samuel-l-jackson",
    "wiki": "Samuel L. Jackson",
    "hf": "https://huggingface.co/models?search=samuel%20l%20jackson%20voice",
    "model3d": {
      "sketchfab": "samuel l jackson",
      "vroid": null
    },
    "video": "a bald goateed man in a purple velour suit pointing dramatically at the camera",
    "phrase": "Say \"ah-ah\" one more time and see what happens."
  },
  "Morgan Freeman": {
    "voice": [
      "Warm wise bass",
      "male",
      9,
      -0.38,
      4.5
    ],
    "photo": "morgan-freeman",
    "wiki": "Morgan Freeman",
    "hf": "https://huggingface.co/models?search=morgan%20freeman%20tts",
    "model3d": {
      "sketchfab": "morgan freeman bust",
      "vroid": null
    },
    "video": "a distinguished bald man in a tuxedo narrating from a golden throne room while doves fly by",
    "phrase": "In a world of music videos... one singer sings.",
    "hfMore": [
      {
        "title": "Community RVC candidate · openrail",
        "url": "https://huggingface.co/DeputyRipper/Morgan_Freeman_RVCV2"
      }
    ]
  },
  "Freddie Mercury": {
    "voice": [
      "Operatic rock tenor",
      "male",
      26,
      0.3,
      5.8
    ],
    "photo": "freddie-mercury",
    "wiki": "Freddie Mercury",
    "hf": "https://huggingface.co/models?search=freddie%20mercury%20singing",
    "model3d": {
      "sketchfab": "freddie mercury",
      "vroid": null
    },
    "video": "a wild-haired mustachioed rock star in a white tank top holding a half-mic stand, stadium of flashing lights, confetti",
    "phrase": "Ay-oh! Everybody crowd, get ready to hit the high note.",
    "hfMore": [
      {
        "title": "Community RVC candidate · openrail",
        "url": "https://huggingface.co/bowlql/FreddieMercuryInnuendoRVC"
      },
      {
        "title": "Community RVC candidate · openrail",
        "url": "https://huggingface.co/bowlql/FreddieMercuryRVC86-88"
      }
    ]
  },
  "Elvis Presley": {
    "voice": [
      "Smoldering baritone",
      "male",
      18,
      0.05,
      5
    ],
    "photo": "elvis-presley",
    "wiki": "Elvis Presley",
    "hf": "https://huggingface.co/models?search=elvis%20presley%20singing",
    "model3d": {
      "sketchfab": "elvis presley",
      "vroid": null
    },
    "video": "a pompadoured hero in a white rhinestone jumpsuit on a Las Vegas stage, hips swaying, spotlights",
    "phrase": "Thank you... thank you very much. Well, alright."
  },
  "Aretha Franklin": {
    "voice": [
      "Gospel soprano",
      "female",
      24,
      -0.15,
      5.7
    ],
    "photo": "aretha-franklin",
    "wiki": "Aretha Franklin",
    "hf": "https://huggingface.co/models?search=aretha%20franklin",
    "model3d": {
      "sketchfab": "aretha franklin",
      "vroid": null
    },
    "video": "a soulful woman in a glittering gown at a church piano, choir behind her, golden light",
    "phrase": "When I sing, you gonna tell me what? Hmm?"
  },
  "Frank Sinatra": {
    "voice": [
      "Velvet crooner baritone",
      "male",
      15,
      -0.2,
      4.9
    ],
    "photo": "frank-sinatra",
    "wiki": "Frank Sinatra",
    "hf": "https://huggingface.co/models?search=frank%20sinatra%20voice",
    "model3d": {
      "sketchfab": "frank sinatra",
      "vroid": null
    },
    "video": "a slick suited singer with a cigarette holder at a 1950s microphone, jazz club, spotlight and rose petals",
    "phrase": "I did it my way. You can too."
  },
  "Prince": {
    "voice": [
      "Funky falsetto tenor",
      "male",
      28,
      0.42,
      6
    ],
    "photo": "prince",
    "wiki": "Prince (musician)",
    "hf": "https://huggingface.co/models?search=prince%20voice%20singing",
    "model3d": {
      "sketchfab": "prince symbol",
      "vroid": null
    },
    "video": "a man in an ornate purple robe and curly blond hair playing guitar on a cloud shaped like a love sign",
    "phrase": "The dancefloor tonight is my mirrorball."
  },
  "Whitney Houston": {
    "voice": [
      "Powerful alto",
      "female",
      21,
      -0.05,
      5.6
    ],
    "photo": "whitney-houston",
    "wiki": "Whitney Houston",
    "hf": "https://huggingface.co/AIVER-SE/WhitneyHouston",
    "hfMore": [
      {
        "title": "Alternate Whitney models",
        "url": "https://huggingface.co/models?search=whitney%20houston"
      }
    ],
    "model3d": {
      "sketchfab": "whitney houston",
      "vroid": null
    },
    "video": "an elegant woman in a flowing white gown singing into a stand microphone, cathedral light beams",
    "phrase": "I will always love this high note."
  },
  "Bob Ross": {
    "voice": [
      "Soft soothing baritone",
      "male",
      7,
      -0.42,
      4.6
    ],
    "photo": "bob-ross",
    "wiki": "Bob Ross",
    "hf": "https://huggingface.co/models?search=bob%20ross%20voice",
    "model3d": {
      "sketchfab": "bob ross painter",
      "vroid": null
    },
    "video": "an afro-haired happy painter with a palette singing while happy little trees dance on a canvas",
    "phrase": "Let's sing a happy little song together. There are no mistakes.",
    "hfMore": [
      {
        "title": "Community RVC candidate · openrail",
        "url": "https://huggingface.co/rayzox57/BobRoss_RVC"
      }
    ]
  },
  "Snoop Dogg": {
    "voice": [
      "Laid-back tenor",
      "male",
      12,
      0.25,
      4.7
    ],
    "photo": "snoop-dogg",
    "wiki": "Snoop Dogg",
    "hf": "https://huggingface.co/models?search=snoop%20dogg%20voice",
    "model3d": {
      "sketchfab": "snoop dogg",
      "vroid": null
    },
    "video": "a tall smooth rapper in sunglasses and furs gliding through a haze of green light on a gold couch",
    "phrase": "Can I tell you somethin? This drop is... fo shizzle."
  },
  "Homer Simpson": {
    "voice": [
      "Nasal baritone",
      "male",
      19,
      0.55,
      5.2
    ],
    "photo": "homer-simpson",
    "wiki": "Homer Simpson",
    "hf": "https://huggingface.co/models?search=homer%20simpson%20voice",
    "model3d": {
      "sketchfab": "homer simpson 3d",
      "vroid": "homer simpson"
    },
    "video": "a yellow cartoon man in a white shirt singing with wide open mouth, donuts floating around him, living-room couch",
    "phrase": "Woo-hoo! A song! And it contains... D'oh!"
  },
  "Shrek": {
    "voice": [
      "Swampy bass",
      "male",
      16,
      -0.55,
      4.8
    ],
    "photo": "shrek",
    "wiki": "Shrek (character)",
    "hf": "https://huggingface.co/models?search=shrek%20voice",
    "model3d": {
      "sketchfab": "shrek ogre 3d",
      "vroid": null
    },
    "video": "a large green ogre in a brown medieval vest singing in a swamp while onions and fairytale creatures join in",
    "phrase": "Ogres are like onions. They have... layers. And belts.",
    "hfMore": [
      {
        "title": "Community RVC candidate · openrail",
        "url": "https://huggingface.co/bowlql/ShrekLatRVC"
      }
    ]
  },
  "Robot Singer": {
    "voice": [
      "Metallic tenor",
      "male",
      4,
      0.6,
      5.5
    ],
    "photo": null,
    "wiki": "Robot",
    "hf": "https://huggingface.co/models?search=robot%20voice%20tts",
    "model3d": {
      "sketchfab": "singing robot",
      "vroid": "robot anime"
    },
    "video": "a chrome humanoid robot with glowing LED eyes singing into a plasma microphone, neon stage, holographic dancers",
    "phrase": "Beep boop. Vocal subsystem online.",
    "original": true
  },
  "Alien Overlord": {
    "voice": [
      "Ominous bass",
      "male",
      24,
      -0.7,
      4.3
    ],
    "photo": null,
    "wiki": "Extraterrestrial life",
    "hf": "https://huggingface.co/models?search=deep%20alien%20voice",
    "model3d": {
      "sketchfab": "alien creature 3d",
      "vroid": "alien"
    },
    "video": "a tall purple alien with four arms and glowing eyes conducting a galaxy orchestra, nebulae pulsing to the beat",
    "phrase": "Your planet has been added to the setlist.",
    "original": true
  },
  "Disco Dragon": {
    "voice": [
      "Bold baritone",
      "male",
      20,
      0.15,
      5.3
    ],
    "photo": null,
    "wiki": "Dragon",
    "hf": "https://huggingface.co/models?search=dragon%20roar%20voice",
    "model3d": {
      "sketchfab": "dragon cartoon 3d",
      "vroid": "dragon"
    },
    "video": "a bright green dragon in sunglasses and a sequined jacket dancing on a mirror ball dance floor breathing confetti fire",
    "phrase": "Groovy, tiny human. Dance with me.",
    "original": true
  },
  "Luna Moth": {
    "voice": [
      "Moonlit alto",
      "female",
      17,
      0.18,
      5.25
    ],
    "photo": null,
    "wiki": "Luna moth",
    "hf": "https://huggingface.co/models?search=alto%20singing",
    "model3d": {
      "sketchfab": "luna moth",
      "vroid": "moth wings"
    },
    "video": "a mint green luna moth with velvet antennae singing under silver birches at twilight",
    "phrase": "Meet me in the moonlight.",
    "original": true
  }
};
export const REAL_VOICES={
  "Donald Trump": "donald-trump",
  "Vladimir Putin": "vladimir-putin",
  "David Attenborough": "david-attenborough",
  "Samuel L. Jackson": "samuel-l-jackson",
  "Elvis Presley": "elvis-presley",
  "Frank Sinatra": "frank-sinatra",
  "Aretha Franklin": "aretha-franklin"
};
export function realVoiceUrl(name){
 const s=REAL_VOICES[name];
 return s?'cast/voices/'+s+'.m4a':null;
}

// Resolve any performer name — bundled cast or registry celebrity — to a voice profile.
export function voiceProfile(name,cast){
 const star=celebrityCast[name];
 if(star)return star.voice;
 return cast?cast[name]:null;
}

// Bundled portrait screenshot when available; null falls back to initials in the UI.
export function portraitUrl(name){
 const s=celebrityCast[name];
 return s?.photo?'cast/celebrities/'+s.photo+'.jpg':null;
}

// All Hugging Face voice sources for a celebrity, best match first.
export function voiceSources(name){
 const s=celebrityCast[name];
 if(!s)return [];
 const out=[{title:'Community voice sources (Hugging Face)',url:s.hf}];
 for(const m of s.hfMore||[])out.push(m);
 return out;
}

// Prompt fragments for original performers.
export function singingPrompt(name,{background='',extra=''}={}){
 const star=celebrityCast[name];
 const looks=star?(star.original?star.video:'the subject of the uploaded reference photo'):name+' on stage';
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