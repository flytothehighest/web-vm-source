(function(){var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(()=>{let e=/* @__PURE__ */ new Int16Array(256);e.fill(-1);let t=[150,151,154,155,157,158,159,166,167,171,172,173,174,175,178,179,180,181,182,183,185,186,187,188,189,190,191,203,205,206,207,211,214,215,217,218,219,220,221,222,223,229,230,231,233,234,235,236,237,238,239,242,243,244,245,246,247,249,250,251,252,253,254,255];for(let n=0;n<t.length;n++)e[t[n]]=n;return e})();let t=65536,n=98048,r=/* @__PURE__ */ function(e){return e[e.IDLE=0]=`IDLE`,e[e.RUNNING=-1]=`RUNNING`,e[e.PAUSED=-2]=`PAUSED`,e[e.NEED_BOOT=-3]=`NEED_BOOT`,e[e.NEED_RESET=-4]=`NEED_RESET`,e}({}),i=/* @__PURE__ */ function(e){return e[e.MACHINE_STATE=0]=`MACHINE_STATE`,e[e.CLICK=1]=`CLICK`,e[e.DRIVE_PROPS=2]=`DRIVE_PROPS`,e[e.DRIVE_SOUND=3]=`DRIVE_SOUND`,e[e.ERRORMSG=4]=`ERRORMSG`,e[e.GET_MEMORY_RESPONSE=5]=`GET_MEMORY_RESPONSE`,e[e.SAVE_STATE=6]=`SAVE_STATE`,e[e.SAVE_STATE_LOCAL_STORAGE=7]=`SAVE_STATE_LOCAL_STORAGE`,e[e.RUMBLE=8]=`RUMBLE`,e[e.HELP_TEXT=9]=`HELP_TEXT`,e[e.SHOW_APPLE_MOUSE=10]=`SHOW_APPLE_MOUSE`,e[e.MBOARD_SOUND=11]=`MBOARD_SOUND`,e[e.COMM_DATA=12]=`COMM_DATA`,e[e.MIDI_DATA=13]=`MIDI_DATA`,e[e.ENHANCED_MIDI=14]=`ENHANCED_MIDI`,e[e.REQUEST_THUMBNAIL=15]=`REQUEST_THUMBNAIL`,e[e.SOFTSWITCH_DESCRIPTIONS=16]=`SOFTSWITCH_DESCRIPTIONS`,e[e.INSTRUCTIONS=17]=`INSTRUCTIONS`,e[e.SERIAL_CONFIG_CHANGE=18]=`SERIAL_CONFIG_CHANGE`,e[e.VERA_FRAME=19]=`VERA_FRAME`,e[e.VERA_PCM_WRITE=20]=`VERA_PCM_WRITE`,e[e.VERA_PSG_WRITE=21]=`VERA_PSG_WRITE`,e[e.VERA_PSG_BATCH=22]=`VERA_PSG_BATCH`,e[e.VERA_FM_WRITE=23]=`VERA_FM_WRITE`,e[e.VERA_FM_RESET=24]=`VERA_FM_RESET`,e[e.OPERATION_RESULT=25]=`OPERATION_RESULT`,e[e.VERA_SD_STATUS=26]=`VERA_SD_STATUS`,e[e.VERA_SD_IMAGE_DATA=27]=`VERA_SD_IMAGE_DATA`,e}({}),a=/* @__PURE__ */ function(e){return e[e.APPLE_PRESS=0]=`APPLE_PRESS`,e[e.APPLE_RELEASE=1]=`APPLE_RELEASE`,e[e.APP_MODE=2]=`APP_MODE`,e[e.AUTO_SNAPSHOT=3]=`AUTO_SNAPSHOT`,e[e.BASIC_STEP=4]=`BASIC_STEP`,e[e.BREAKPOINTS=5]=`BREAKPOINTS`,e[e.COMM_DATA=6]=`COMM_DATA`,e[e.CYCLES_TO_RUN=7]=`CYCLES_TO_RUN`,e[e.DEBUG=8]=`DEBUG`,e[e.DRIVE_NEW_DATA=9]=`DRIVE_NEW_DATA`,e[e.DRIVE_PROPS=10]=`DRIVE_PROPS`,e[e.ENABLE_GAME_PATCHES=11]=`ENABLE_GAME_PATCHES`,e[e.EXECUTE_BASIC_COMMAND=12]=`EXECUTE_BASIC_COMMAND`,e[e.GAMEPAD=13]=`GAMEPAD`,e[e.GET_MEMORY_REQUEST=14]=`GET_MEMORY_REQUEST`,e[e.GET_SAVE_STATE=15]=`GET_SAVE_STATE`,e[e.GET_SAVE_STATE_SNAPSHOTS=16]=`GET_SAVE_STATE_SNAPSHOTS`,e[e.GET_SAVE_STATE_LOCAL_STORAGE=17]=`GET_SAVE_STATE_LOCAL_STORAGE`,e[e.KEYBOARD_STATE=18]=`KEYBOARD_STATE`,e[e.KEY_SEQUENCE=19]=`KEY_SEQUENCE`,e[e.KEYPRESS=20]=`KEYPRESS`,e[e.KEYRELEASE=21]=`KEYRELEASE`,e[e.MACHINE_NAME=22]=`MACHINE_NAME`,e[e.MEMORY_DUMP_STATE=23]=`MEMORY_DUMP_STATE`,e[e.MIDI_DATA=24]=`MIDI_DATA`,e[e.MOUSEEVENT=25]=`MOUSEEVENT`,e[e.PASTE_TEXT=26]=`PASTE_TEXT`,e[e.RAMWORKS=27]=`RAMWORKS`,e[e.RESTORE_STATE=28]=`RESTORE_STATE`,e[e.REVERSE_YAXIS=29]=`REVERSE_YAXIS`,e[e.RUN_MODE=30]=`RUN_MODE`,e[e.SET_BINARY_BLOCK=31]=`SET_BINARY_BLOCK`,e[e.SET_CYCLECOUNT=32]=`SET_CYCLECOUNT`,e[e.SET_MEMORY=33]=`SET_MEMORY`,e[e.SHOW_DEBUG_TAB=34]=`SHOW_DEBUG_TAB`,e[e.SIRIUS_JOYPORT=35]=`SIRIUS_JOYPORT`,e[e.SOFTSWITCHES=36]=`SOFTSWITCHES`,e[e.SPEED=37]=`SPEED`,e[e.STATE6502=38]=`STATE6502`,e[e.STEP_INTO=39]=`STEP_INTO`,e[e.STEP_OUT=40]=`STEP_OUT`,e[e.STEP_OVER=41]=`STEP_OVER`,e[e.THUMBNAIL_IMAGE=42]=`THUMBNAIL_IMAGE`,e[e.TIME_TRAVEL_INDEX=43]=`TIME_TRAVEL_INDEX`,e[e.TIME_TRAVEL_SNAPSHOT=44]=`TIME_TRAVEL_SNAPSHOT`,e[e.TIME_TRAVEL_STEP=45]=`TIME_TRAVEL_STEP`,e[e.TRACING=46]=`TRACING`,e[e.TRACE_SETTINGS=47]=`TRACE_SETTINGS`,e[e.VERA_SLOT=48]=`VERA_SLOT`,e[e.VERA_FM_ENABLED=49]=`VERA_FM_ENABLED`,e[e.AUDIO_CLOCK=50]=`AUDIO_CLOCK`,e[e.VIDEO7_OVERRIDE=51]=`VIDEO7_OVERRIDE`,e[e.SLOT_CONFIG=52]=`SLOT_CONFIG`,e[e.RUN_BINARY=53]=`RUN_BINARY`,e[e.LOAD_BINARY=54]=`LOAD_BINARY`,e[e.GET_MEMORY_VIEW=55]=`GET_MEMORY_VIEW`,e[e.WRITE_MEMORY=56]=`WRITE_MEMORY`,e[e.FIND_MEMORY=57]=`FIND_MEMORY`,e[e.SET_MEMORY_WRITE_WATCHPOINT=58]=`SET_MEMORY_WRITE_WATCHPOINT`,e[e.CLEAR_MEMORY_WRITE_WATCHPOINT=59]=`CLEAR_MEMORY_WRITE_WATCHPOINT`,e[e.CREATE_SESSION_SNAPSHOT=60]=`CREATE_SESSION_SNAPSHOT`,e[e.RESTORE_SESSION_SNAPSHOT=61]=`RESTORE_SESSION_SNAPSHOT`,e[e.COMPARE_SESSION_MEMORY=62]=`COMPARE_SESSION_MEMORY`,e[e.CONDITIONAL_KEY_SEQUENCE=63]=`CONDITIONAL_KEY_SEQUENCE`,e[e.CANCEL_CONDITIONAL_KEY_SEQUENCE=64]=`CANCEL_CONDITIONAL_KEY_SEQUENCE`,e[e.VERA_SD_IMAGE=65]=`VERA_SD_IMAGE`,e[e.VERA_SD_GET_IMAGE=66]=`VERA_SD_GET_IMAGE`,e[e.VERA_SD_WRITE_PROTECT=67]=`VERA_SD_WRITE_PROTECT`,e[e.VERA_SD_CLEAR_CHANGES=68]=`VERA_SD_CLEAR_CHANGES`,e}({}),o={1:`ssc`,2:`none`,3:`aux`,4:`mockingboard`,5:`mouse`,6:`disk2`,7:`smartport`},s=/* @__PURE__ */ function(e){return e[e.AUTO_OFF=0]=`AUTO_OFF`,e[e.AUTO_100K=1]=`AUTO_100K`,e[e.AUTO_1M=2]=`AUTO_1M`,e}({}),c=/* @__PURE__ */ function(e){return e[e.INFO=0]=`INFO`,e[e.WARNING=1]=`WARNING`,e[e.ERROR=2]=`ERROR`,e[e.QUESTION=3]=`QUESTION`,e}({}),l=/* @__PURE__ */ function(e){return e[e.CURRENT=0]=`CURRENT`,e[e.MAIN=1]=`MAIN`,e[e.AUX=2]=`AUX`,e[e.HGR1=3]=`HGR1`,e[e.HGR2=4]=`HGR2`,e[e.NONE=5]=`NONE`,e}({}),u=/* @__PURE__ */ function(e){return e[e.MOTOR_OFF=0]=`MOTOR_OFF`,e[e.MOTOR_ON=1]=`MOTOR_ON`,e[e.TRACK_END=2]=`TRACK_END`,e[e.TRACK_SEEK=3]=`TRACK_SEEK`,e}({}),d=/* @__PURE__ */ function(e){return e[e.IMPLIED=0]=`IMPLIED`,e[e.IMM=1]=`IMM`,e[e.ZP_REL=2]=`ZP_REL`,e[e.ZP_X=3]=`ZP_X`,e[e.ZP_Y=4]=`ZP_Y`,e[e.ABS=5]=`ABS`,e[e.ABS_X=6]=`ABS_X`,e[e.ABS_Y=7]=`ABS_Y`,e[e.IND_X=8]=`IND_X`,e[e.IND_Y=9]=`IND_Y`,e[e.IND=10]=`IND`,e}({}),f=()=>({cycleCount:0,PStatus:0,PC:0,prevPC:0,Accum:0,XReg:0,YReg:0,StackPtr:0,flagIRQ:0,flagNMI:!1}),p=e=>e.startsWith(`B`)&&e!==`BIT`&&e!==`BRK`,m=(e,t=2)=>(e>255&&(t=4),(`0000`+e.toString(16).toUpperCase()).slice(-t));(/* @__PURE__ */ new Uint8Array(256)).fill(0);let ee=e=>e.split(``).map(e=>e.charCodeAt(0)),te=e=>[e&255,e>>>8&255],ne=e=>[e&255,e>>>8&255,e>>>16&255,e>>>24&255],re=(/* @__PURE__ */ new Uint32Array(256)).fill(0),ie=()=>{let e;for(let t=0;t<256;t++){e=t;for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;re[t]=e}},ae=(e,t=0)=>{re[255]===0&&ie();let n=-1;for(let r=t;r<e.length;r++)n=n>>>8^re[(n^e[r])&255];return(n^-1)>>>0},oe=e=>!!(e&&e.length>=4&&e[0]===87&&e[1]===79&&e[2]===90),se=e=>{if(e&&oe(e)&&e.length>=12){let t=ae(e,12);e.set(ne(t),8)}return e??void 0},ce=(e,t)=>e+40*Math.trunc(t/64)+t%8*1024+128*(Math.trunc(t/8)&7),le=e=>{let t=e&8191,n=Math.trunc(Math.min(t&127,119)/40),r=Math.trunc((t&1023)/128),i=Math.trunc(t/1024);return 64*n+8*r+i},ue=(e,t)=>{let n=e.toLowerCase();return/\.(?:woz|dsk|do)(?:$|[^a-z0-9])/.test(n)?!1:/\.(?:hdv|2mg|2meg)(?:$|[^a-z0-9])/.test(n)?!0:/\.(?:po|img)(?:$|[^a-z0-9])/.test(n)?t>=23e4&&t<=275e3?!1:t>143360:!1},de=!1,fe=()=>de,pe=e=>{de=e},me=!1,he=!1,ge=!1,_e=!1,ve=!1,ye=!1,be=!1,xe=!1,h=!1,Se=!1,Ce=e=>{let t=E.AN0.isSet,n=E.AN1.isSet;if(P.PC>=49408&&P.PC<=51199&&E.INTCXROM.isSet){N(e,0);return}let r=!1;switch(e){case E.PB0.isSetAddr:E.PB0.isSet=!t&&me||t&&he,r=E.PB0.isSet;break;case E.PB1.isSetAddr:E.PB1.isSet=!t&&n&&ve||t&&n&&ye||!t&&!n&&be||t&&!n&&xe,r=E.PB1.isSet;break;case E.PB2.isSetAddr:E.PB2.isSet=!t&&n&&ge||t&&n&&_e||!t&&!n&&h||t&&!n&&Se,r=E.PB2.isSet}N(e,r?0:128)},we=(e,t,n)=>{let r=!n;switch(t||(r=!0,n=!0),e){case-1:r&&(me=!1,ge=!1,ve=!1,be=!1,h=!1),n&&(he=!1,_e=!1,ye=!1,xe=!1,Se=!1);break;case 0:r&&(me=!0),n&&(he=!0);break;case 1:r&&(me=!0),n&&(he=!0);break;case 12:r&&(ve=!0),n&&(ye=!0);break;case 13:r&&(ge=!0),n&&(_e=!0);break;case 14:r&&(be=!0),n&&(xe=!0);break;case 15:r&&(h=!0),n&&(Se=!0)}},Te,Ee=2836,De=Ee/2,Oe=Ee/2,ke=Ee/2,Ae=Ee/2,je=0,Me=!1,Ne=!1,Pe=!1,Fe=!1,Ie=!1,Le=!1,Re=!1,ze=!1,Be=()=>{Pe=!0},Ve=()=>{Fe=!0},He=(e,t=!1)=>(e=Math.min(Math.max(e,-1),1),t&&ze&&(e=-e),(e+1)*Ee/2),Ue=(e,t)=>{switch(e){case 0:De=He(t);break;case 1:Oe=He(t,!0);break;case 2:ke=He(t);break;case 3:Ae=He(t)}},We=()=>{Le=Me||Pe,Re=Ne||Fe,E.PB0.isSet=Le,E.PB1.isSet=Re,E.PB2.isSet=Ie},Ge=(e,t)=>{t?Me=e:Ne=e,We()},Ke=e=>{ze=e},qe=()=>({countStart:je}),Je=e=>{e&&(je=e.countStart)},Ye=e=>{N(49252,128),N(49253,128),N(49254,128),N(49255,128),je=e},Xe=(e,t)=>{let n=e-je;N(49252,n<De?t|128:t&127),N(49253,n<Oe?t|128:t&127),N(49254,n<ke?t|128:t&127),N(49255,n<Ae?t|128:t&127)},Ze=(e,t)=>{if(fe())Ce(e);else{let n=!1;switch(e){case E.PB0.isSetAddr:n=E.PB0.isSet;break;case E.PB1.isSetAddr:n=E.PB1.isSet;break;case E.PB2.isSetAddr:n=E.PB2.isSet}N(e,n?t|128:t&127)}},Qe,$e,et=!1,tt=e=>{Te=e,et=!Te.length||!Te[0].buttons.length,Qe=Uc(),$e=Qe.gamepad?Qe.gamepad:fe()?we:zc},nt=e=>e>-.01&&e<.01,rt=(e,t)=>{nt(e)&&(e=0),nt(t)&&(t=0);let n=Math.sqrt(e*e+t*t),r=.95*(n===0?1:Math.max(Math.abs(e),Math.abs(t))/n);return e=Math.min(Math.max(-r,e),r),t=Math.min(Math.max(-r,t),r),e=(e+r)/(2*r),t=(t+r)/(2*r),[e,t]},it=(e,t)=>([e,t]=rt(e,t),e=Math.trunc(Ee*e),t=Math.trunc(Ee*t),[e,t]),at=e=>{ze&&(e=e.map((e,t)=>t%2==1?-e:e));let[t,n]=it(e[0],e[1]),r=e.length>=6?e[5]:e[3],[i,a]=e.length>=4?it(e[2],r):[0,0];return[t,n,i,a]},ot=e=>{let t=Qe.joystick?Qe.joystick(Te[e].axes,et):Te[e].axes,n=at(t);e===0?(De=n[0],Oe=n[1]):(ke=n[0],Ae=n[1]);let r=Te[e].buttons;t.length>=10&&t[9]!==0&&t[9]<2&&(t[9]<-.4&&t[9]>-.5?r[15]=!0:t[9]>.7&&t[9]<.8?r[14]=!0:t[9]>.1&&t[9]<.2?r[13]=!0:t[9]<-.95&&(r[12]=!0)),$e(-1,Te.length>1,e===1),r.forEach((t,n)=>{t&&$e(n,Te.length>1,e===1)}),Qe.rumble&&Qe.rumble(),We()},st=()=>{Pe=!1,Fe=!1,Ie=!1,Te&&Te.length>0&&(ot(0),Te.length>1&&ot(1))},ct=e=>{switch(e){case 0:w(`JL`);break;case 1:w(`G`,200);break;case 2:C(`M`),w(`O`);break;case 3:w(`L`);break;case 4:w(`F`);break;case 5:C(`P`),w(`T`);break;case 6:break;case 7:break;case 8:w(`Z`);break;case 9:{let e=Wu();e.includes(`'N'`)?C(`N`):e.includes(`'S'`)?C(`S`):e.includes(`NUMERIC KEY`)?C(`1`):C(`N`);break}case 10:break;case 11:break;case 12:w(`L`);break;case 13:w(`M`);break;case 14:w(`A`);break;case 15:w(`D`);break;case-1:return}},lt=0,ut=0,dt=!1,ft=.5,pt={address:24835,data:[173,198,9],keymap:{},joystick:e=>e[0]<-.5?(ut=0,lt===0||lt>2?(lt=0,C(`A`)):lt===1&&dt?w(`W`):lt===2&&dt&&w(`R`),lt++,dt=!1,e):e[0]>ft?(lt=0,ut===0||ut>2?(ut=0,C(`D`)):ut===1&&dt?w(`W`):ut===2&&dt&&w(`R`),ut++,dt=!1,e):e[1]<-.5?(w(`C`),e):e[1]>ft?(w(`S`),e):(dt=!0,e),gamepad:ct,rumble:null,setup:null,helptext:`AZTEC
Paul Stephenson, Datamost 1982
<a href="https://gamefaqs.gamespot.com/appleii/581004-aztec/faqs/10557" target="_blank">FAQ</a>

W: walk
R: run
J (A button): jump
S (Thumb down): stop
C (Thumb up): climb
A (Thumb left): turn left
D (Thumb right): turn right
G (B button): crawl (G to move)
P (RB button): place and light explosive
T (RB button): take item
O (X button): opens box or dig in trash
L (Y button): look in box
Z: inventory

F (LB button): goes to fight mode:
   S (Thumb down): spin around
   A (Dpad left): move one to left
   D (Dpad right): move one to right
   L: lunge with machete
   M (Dpad down): strike down with machete
   G (B button): draw gun
   L (A button): shoot gun

Thumbwheel
              Climb
  Walk/run left   Walk/run right
            Stop/spin

D-pad
        Lunge/shoot
  Move left    Move right
        Strike down

A:  jump/lunge/shoot
B:  crawl/switch to gun
X:  open box/dig in trash
Y:  look in box
RB: place explosive (crawling) or take item (box/trash)
LB: fight mode
Select: inventory
Start:  start the game
`},mt={address:25200,data:[141,16,192],keymap:{A:`J`,S:`K`,D:`L`,W:`I`,"\b":`U`,"":`O`},gamepad:null,joystick:null,rumble:null,setup:null,helptext:`Championship Lode Runner by Doug Smith
(c) 1984 Brøderbund Software
_____________________________________________
Joystick (Ctrl+J):   move
Button 0:   dig left
Button 1:   dig right

Keyboard (Ctrl+K):
   W
A     D
   S
Left arrow    dig left
Right arrow   dig right

Keyboard original controls:
   I
J     L
   K
U       dig left
O       dig right
ESC     pause game
_____________________________________________
Other Controls:
Ctrl+A        abort man
Ctrl+J        joystick mode
Ctrl+K        keyboard mode
Ctrl+R        reset game
Ctrl+S        toggle sound
Ctrl+X        flip joystick x-axis
Ctrl+Y        flip joystick y-axis
`},ht={address:24583,data:[173,0,192],keymap:{"\v":`A`,"\n":`Z`},joystick:null,gamepad:e=>{switch(e){case 0:C(` `);break;case 12:C(`A`);break;case 13:C(`Z`);break;case 14:C(`\b`);break;case 15:C(``);break;case-1:return}},rumble:null,setup:null,helptext:`Drol
Benny Aik Beng Ngo, Brøderbund 1983

KEYBOARD:
Arrow keys for left/right
Arrow keys or A/Z for up/down
Spacebar: Fire

GAMEPAD:
D-pad: Up/Down/Left/Right
A button: Fire
`},gt={address:17706,data:[173,0,192],keymap:{"\b":`A`,"":`D`,"\v":`W`,"\n":`X`,P:`\r`,M:` `},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`FIREBUG
Silas Warner, Muse Software, 1982

KEYBOARD
W ↑    up
X ↓    down
A ←    left
D →    right
S      stop

P or Return   pick up gas can
M or Space    drop gas can

JOYSTICK
Button 0: drop gas can
Button 1: pick up gas can
`};var _t=class{constructor(){this.deadline=0,this.advancing=!1}reset(e){this.deadline=e}advance(e,t,n,r){if(this.advancing||e<this.deadline)return!1;this.advancing=!0,this.deadline+=t;try{n()}finally{this.deadline=Math.max(this.deadline,r()),this.advancing=!1}return!0}delay(e){return Math.max(1,Math.ceil(this.deadline-e))}},vt=/* @__PURE__ */ e((e=>{e.byteLength=c,e.toByteArray=u,e.fromByteArray=p;for(var t=[],n=[],r=typeof Uint8Array<`u`?Uint8Array:Array,i=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,a=0,o=i.length;a<o;++a)t[a]=i[a],n[i.charCodeAt(a)]=a;n[45]=62,n[95]=63;function s(e){var t=e.length;if(t%4>0)throw Error(`Invalid string. Length must be a multiple of 4`);var n=e.indexOf(`=`);n===-1&&(n=t);var r=n===t?0:4-n%4;return[n,r]}function c(e){var t=s(e),n=t[0],r=t[1];return(n+r)*3/4-r}function l(e,t,n){return(t+n)*3/4-n}function u(e){for(var t,i=s(e),a=i[0],o=i[1],c=new r(l(e,a,o)),u=0,d=o>0?a-4:a,f=0;f<d;f+=4)t=n[e.charCodeAt(f)]<<18|n[e.charCodeAt(f+1)]<<12|n[e.charCodeAt(f+2)]<<6|n[e.charCodeAt(f+3)],c[u++]=t>>16&255,c[u++]=t>>8&255,c[u++]=t&255;return o===2&&(t=n[e.charCodeAt(f)]<<2|n[e.charCodeAt(f+1)]>>4,c[u++]=t&255),o===1&&(t=n[e.charCodeAt(f)]<<10|n[e.charCodeAt(f+1)]<<4|n[e.charCodeAt(f+2)]>>2,c[u++]=t>>8&255,c[u++]=t&255),c}function d(e){return t[e>>18&63]+t[e>>12&63]+t[e>>6&63]+t[e&63]}function f(e,t,n){for(var r,i=[],a=t;a<n;a+=3)r=(e[a]<<16&16711680)+(e[a+1]<<8&65280)+(e[a+2]&255),i.push(d(r));return i.join(``)}function p(e){for(var n,r=e.length,i=r%3,a=[],o=16383,s=0,c=r-i;s<c;s+=o)a.push(f(e,s,s+o>c?c:s+o));return i===1?(n=e[r-1],a.push(t[n>>2]+t[n<<4&63]+`==`)):i===2&&(n=(e[r-2]<<8)+e[r-1],a.push(t[n>>10]+t[n>>4&63]+t[n<<2&63]+`=`)),a.join(``)}})),yt=/* @__PURE__ */ e((e=>{
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
e.read=function(e,t,n,r,i){var a,o,s=i*8-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,p=e[t+d];for(d+=f,a=p&(1<<-u)-1,p>>=-u,u+=s;u>0;a=a*256+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;u>0;o=o*256+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else if(a===c)return o?NaN:(p?-1:1)*(1/0);else o+=2**r,a-=l;return(p?-1:1)*o*2**(a-r)},e.write=function(e,t,n,r,i,a){var o,s,c,l=a*8-i-1,u=(1<<l)-1,d=u>>1,f=i===23?2**-24-2**-77:0,p=r?0:a-1,m=r?1:-1,ee=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=u):(o=Math.floor(Math.log(t)/Math.LN2),t*(c=2**-o)<1&&(o--,c*=2),o+d>=1?t+=f/c:t+=f*2**(1-d),t*c>=2&&(o++,c/=2),o+d>=u?(s=0,o=u):o+d>=1?(s=(t*c-1)*2**i,o+=d):(s=t*2**(d-1)*2**i,o=0));i>=8;e[n+p]=s&255,p+=m,s/=256,i-=8);for(o=o<<i|s,l+=i;l>0;e[n+p]=o&255,p+=m,o/=256,l-=8);e[n+p-m]|=ee*128}})),bt=(/* @__PURE__ */ e((e=>{
/*!
* The buffer module from node.js, for the browser.
*
* @author   Feross Aboukhadijeh <https://feross.org>
* @license  MIT
*/
let t=vt(),n=yt(),r=typeof Symbol==`function`&&typeof Symbol.for==`function`?Symbol.for(`nodejs.util.inspect.custom`):null;e.Buffer=s,e.SlowBuffer=re,e.INSPECT_MAX_BYTES=50;let i=2147483647;e.kMaxLength=i,s.TYPED_ARRAY_SUPPORT=a(),!s.TYPED_ARRAY_SUPPORT&&typeof console<`u`&&typeof console.error==`function`&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function a(){try{let e=/* @__PURE__ */ new Uint8Array(1),t={foo:function(){return 42}};return Object.setPrototypeOf(t,Uint8Array.prototype),Object.setPrototypeOf(e,t),e.foo()===42}catch{return!1}}Object.defineProperty(s.prototype,"parent",{enumerable:!0,get:function(){if(s.isBuffer(this))return this.buffer}}),Object.defineProperty(s.prototype,"offset",{enumerable:!0,get:function(){if(s.isBuffer(this))return this.byteOffset}});function o(e){if(e>i)throw RangeError(`The value "`+e+`" is invalid for option "size"`);let t=new Uint8Array(e);return Object.setPrototypeOf(t,s.prototype),t}function s(e,t,n){if(typeof e==`number`){if(typeof t==`string`)throw TypeError(`The "string" argument must be of type string. Received type number`);return d(e)}return c(e,t,n)}s.poolSize=8192;function c(e,t,n){if(typeof e==`string`)return f(e,t);if(ArrayBuffer.isView(e))return m(e);if(e==null)throw TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type `+typeof e);if(He(e,ArrayBuffer)||e&&He(e.buffer,ArrayBuffer)||typeof SharedArrayBuffer<`u`&&(He(e,SharedArrayBuffer)||e&&He(e.buffer,SharedArrayBuffer)))return ee(e,t,n);if(typeof e==`number`)throw TypeError(`The "value" argument must not be of type number. Received type number`);let r=e.valueOf&&e.valueOf();if(r!=null&&r!==e)return s.from(r,t,n);let i=te(e);if(i)return i;if(typeof Symbol<`u`&&Symbol.toPrimitive!=null&&typeof e[Symbol.toPrimitive]==`function`)return s.from(e[Symbol.toPrimitive](`string`),t,n);throw TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type `+typeof e)}s.from=function(e,t,n){return c(e,t,n)},Object.setPrototypeOf(s.prototype,Uint8Array.prototype),Object.setPrototypeOf(s,Uint8Array);function l(e){if(typeof e!=`number`)throw TypeError(`"size" argument must be of type number`);if(e<0)throw RangeError(`The value "`+e+`" is invalid for option "size"`)}function u(e,t,n){return l(e),e<=0||t===void 0?o(e):typeof n==`string`?o(e).fill(t,n):o(e).fill(t)}s.alloc=function(e,t,n){return u(e,t,n)};function d(e){return l(e),o(e<0?0:ne(e)|0)}s.allocUnsafe=function(e){return d(e)},s.allocUnsafeSlow=function(e){return d(e)};function f(e,t){if((typeof t!=`string`||t===``)&&(t=`utf8`),!s.isEncoding(t))throw TypeError(`Unknown encoding: `+t);let n=ie(e,t)|0,r=o(n),i=r.write(e,t);return i!==n&&(r=r.slice(0,i)),r}function p(e){let t=e.length<0?0:ne(e.length)|0,n=o(t);for(let r=0;r<t;r+=1)n[r]=e[r]&255;return n}function m(e){if(He(e,Uint8Array)){let t=new Uint8Array(e);return ee(t.buffer,t.byteOffset,t.byteLength)}return p(e)}function ee(e,t,n){if(t<0||e.byteLength<t)throw RangeError(`"offset" is outside of buffer bounds`);if(e.byteLength<t+(n||0))throw RangeError(`"length" is outside of buffer bounds`);let r;return r=t===void 0&&n===void 0?new Uint8Array(e):n===void 0?new Uint8Array(e,t):new Uint8Array(e,t,n),Object.setPrototypeOf(r,s.prototype),r}function te(e){if(s.isBuffer(e)){let t=ne(e.length)|0,n=o(t);return n.length===0||e.copy(n,0,0,t),n}if(e.length!==void 0)return typeof e.length!=`number`||Ue(e.length)?o(0):p(e);if(e.type===`Buffer`&&Array.isArray(e.data))return p(e.data)}function ne(e){if(e>=i)throw RangeError(`Attempt to allocate Buffer larger than maximum size: 0x`+i.toString(16)+` bytes`);return e|0}function re(e){return+e!=e&&(e=0),s.alloc(+e)}s.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==s.prototype},s.compare=function(e,t){if(He(e,Uint8Array)&&(e=s.from(e,e.offset,e.byteLength)),He(t,Uint8Array)&&(t=s.from(t,t.offset,t.byteLength)),!s.isBuffer(e)||!s.isBuffer(t))throw TypeError(`The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array`);if(e===t)return 0;let n=e.length,r=t.length;for(let i=0,a=Math.min(n,r);i<a;++i)if(e[i]!==t[i]){n=e[i],r=t[i];break}return n<r?-1:+(r<n)},s.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`latin1`:case`binary`:case`base64`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},s.concat=function(e,t){if(!Array.isArray(e))throw TypeError(`"list" argument must be an Array of Buffers`);if(e.length===0)return s.alloc(0);let n;if(t===void 0)for(t=0,n=0;n<e.length;++n)t+=e[n].length;let r=s.allocUnsafe(t),i=0;for(n=0;n<e.length;++n){let t=e[n];if(He(t,Uint8Array))i+t.length>r.length?(s.isBuffer(t)||(t=s.from(t)),t.copy(r,i)):Uint8Array.prototype.set.call(r,t,i);else if(s.isBuffer(t))t.copy(r,i);else throw TypeError(`"list" argument must be an Array of Buffers`);i+=t.length}return r};function ie(e,t){if(s.isBuffer(e))return e.length;if(ArrayBuffer.isView(e)||He(e,ArrayBuffer))return e.byteLength;if(typeof e!=`string`)throw TypeError(`The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type `+typeof e);let n=e.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let i=!1;for(;;)switch(t){case`ascii`:case`latin1`:case`binary`:return n;case`utf8`:case`utf-8`:return Le(e).length;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return n*2;case`hex`:return n>>>1;case`base64`:return Be(e).length;default:if(i)return r?-1:Le(e).length;t=(``+t).toLowerCase(),i=!0}}s.byteLength=ie;function ae(e,t,n){let r=!1;if((t===void 0||t<0)&&(t=0),t>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,t>>>=0,n<=t))return``;for(e||=`utf8`;;)switch(e){case`hex`:return be(this,t,n);case`utf8`:case`utf-8`:return he(this,t,n);case`ascii`:return ve(this,t,n);case`latin1`:case`binary`:return ye(this,t,n);case`base64`:return me(this,t,n);case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return xe(this,t,n);default:if(r)throw TypeError(`Unknown encoding: `+e);e=(e+``).toLowerCase(),r=!0}}s.prototype._isBuffer=!0;function oe(e,t,n){let r=e[t];e[t]=e[n],e[n]=r}s.prototype.swap16=function(){let e=this.length;if(e%2!=0)throw RangeError(`Buffer size must be a multiple of 16-bits`);for(let t=0;t<e;t+=2)oe(this,t,t+1);return this},s.prototype.swap32=function(){let e=this.length;if(e%4!=0)throw RangeError(`Buffer size must be a multiple of 32-bits`);for(let t=0;t<e;t+=4)oe(this,t,t+3),oe(this,t+1,t+2);return this},s.prototype.swap64=function(){let e=this.length;if(e%8!=0)throw RangeError(`Buffer size must be a multiple of 64-bits`);for(let t=0;t<e;t+=8)oe(this,t,t+7),oe(this,t+1,t+6),oe(this,t+2,t+5),oe(this,t+3,t+4);return this},s.prototype.toString=function(){let e=this.length;return e===0?``:arguments.length===0?he(this,0,e):ae.apply(this,arguments)},s.prototype.toLocaleString=s.prototype.toString,s.prototype.equals=function(e){if(!s.isBuffer(e))throw TypeError(`Argument must be a Buffer`);return this===e||s.compare(this,e)===0},s.prototype.inspect=function(){let t=``,n=e.INSPECT_MAX_BYTES;return t=this.toString(`hex`,0,n).replace(/(.{2})/g,`$1 `).trim(),this.length>n&&(t+=` ... `),`<Buffer `+t+`>`},r&&(s.prototype[r]=s.prototype.inspect),s.prototype.compare=function(e,t,n,r,i){if(He(e,Uint8Array)&&(e=s.from(e,e.offset,e.byteLength)),!s.isBuffer(e))throw TypeError(`The "target" argument must be one of type Buffer or Uint8Array. Received type `+typeof e);if(t===void 0&&(t=0),n===void 0&&(n=e?e.length:0),r===void 0&&(r=0),i===void 0&&(i=this.length),t<0||n>e.length||r<0||i>this.length)throw RangeError(`out of range index`);if(r>=i&&t>=n)return 0;if(r>=i)return-1;if(t>=n)return 1;if(t>>>=0,n>>>=0,r>>>=0,i>>>=0,this===e)return 0;let a=i-r,o=n-t,c=Math.min(a,o),l=this.slice(r,i),u=e.slice(t,n);for(let e=0;e<c;++e)if(l[e]!==u[e]){a=l[e],o=u[e];break}return a<o?-1:+(o<a)};function se(e,t,n,r,i){if(e.length===0)return-1;if(typeof n==`string`?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Ue(n)&&(n=i?0:e.length-1),n<0&&(n=e.length+n),n>=e.length){if(i)return-1;n=e.length-1}else if(n<0){if(i)n=0;else return-1}if(typeof t==`string`&&(t=s.from(t,r)),s.isBuffer(t))return t.length===0?-1:ce(e,t,n,r,i);if(typeof t==`number`)return t&=255,typeof Uint8Array.prototype.indexOf==`function`?i?Uint8Array.prototype.indexOf.call(e,t,n):Uint8Array.prototype.lastIndexOf.call(e,t,n):ce(e,[t],n,r,i);throw TypeError(`val must be string, number or Buffer`)}function ce(e,t,n,r,i){let a=1,o=e.length,s=t.length;if(r!==void 0&&(r=String(r).toLowerCase(),r===`ucs2`||r===`ucs-2`||r===`utf16le`||r===`utf-16le`)){if(e.length<2||t.length<2)return-1;a=2,o/=2,s/=2,n/=2}function c(e,t){return a===1?e[t]:e.readUInt16BE(t*a)}let l;if(i){let r=-1;for(l=n;l<o;l++)if(c(e,l)===c(t,r===-1?0:l-r)){if(r===-1&&(r=l),l-r+1===s)return r*a}else r!==-1&&(l-=l-r),r=-1}else for(n+s>o&&(n=o-s),l=n;l>=0;l--){let n=!0;for(let r=0;r<s;r++)if(c(e,l+r)!==c(t,r)){n=!1;break}if(n)return l}return-1}s.prototype.includes=function(e,t,n){return this.indexOf(e,t,n)!==-1},s.prototype.indexOf=function(e,t,n){return se(this,e,t,n,!0)},s.prototype.lastIndexOf=function(e,t,n){return se(this,e,t,n,!1)};function le(e,t,n,r){n=Number(n)||0;let i=e.length-n;r?(r=Number(r),r>i&&(r=i)):r=i;let a=t.length;r>a/2&&(r=a/2);let o=0;for(;o<r;++o){let r=parseInt(t.substr(o*2,2),16);if(Ue(r))return o;e[n+o]=r}return o}function ue(e,t,n,r){return Ve(Le(t,e.length-n),e,n,r)}function de(e,t,n,r){return Ve(Re(t),e,n,r)}function fe(e,t,n,r){return Ve(Be(t),e,n,r)}function pe(e,t,n,r){return Ve(ze(t,e.length-n),e,n,r)}s.prototype.write=function(e,t,n,r){if(t===void 0)r=`utf8`,n=this.length,t=0;else if(n===void 0&&typeof t==`string`)r=t,n=this.length,t=0;else if(isFinite(t))t>>>=0,isFinite(n)?(n>>>=0,r===void 0&&(r=`utf8`)):(r=n,n=void 0);else throw Error(`Buffer.write(string, encoding, offset[, length]) is no longer supported`);let i=this.length-t;if((n===void 0||n>i)&&(n=i),e.length>0&&(n<0||t<0)||t>this.length)throw RangeError(`Attempt to write outside buffer bounds`);r||=`utf8`;let a=!1;for(;;)switch(r){case`hex`:return le(this,e,t,n);case`utf8`:case`utf-8`:return ue(this,e,t,n);case`ascii`:case`latin1`:case`binary`:return de(this,e,t,n);case`base64`:return fe(this,e,t,n);case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return pe(this,e,t,n);default:if(a)throw TypeError(`Unknown encoding: `+r);r=(``+r).toLowerCase(),a=!0}},s.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}};function me(e,n,r){return n===0&&r===e.length?t.fromByteArray(e):t.fromByteArray(e.slice(n,r))}function he(e,t,n){n=Math.min(e.length,n);let r=[],i=t;for(;i<n;){let t=e[i],a=null,o=t>239?4:t>223?3:t>191?2:1;if(i+o<=n){let n,r,s,c;switch(o){case 1:t<128&&(a=t);break;case 2:n=e[i+1],(n&192)==128&&(c=(t&31)<<6|n&63,c>127&&(a=c));break;case 3:n=e[i+1],r=e[i+2],(n&192)==128&&(r&192)==128&&(c=(t&15)<<12|(n&63)<<6|r&63,c>2047&&(c<55296||c>57343)&&(a=c));break;case 4:n=e[i+1],r=e[i+2],s=e[i+3],(n&192)==128&&(r&192)==128&&(s&192)==128&&(c=(t&15)<<18|(n&63)<<12|(r&63)<<6|s&63,c>65535&&c<1114112&&(a=c))}}a===null?(a=65533,o=1):a>65535&&(a-=65536,r.push(a>>>10&1023|55296),a=56320|a&1023),r.push(a),i+=o}return _e(r)}let ge=4096;function _e(e){let t=e.length;if(t<=ge)return String.fromCharCode.apply(String,e);let n=``,r=0;for(;r<t;)n+=String.fromCharCode.apply(String,e.slice(r,r+=ge));return n}function ve(e,t,n){let r=``;n=Math.min(e.length,n);for(let i=t;i<n;++i)r+=String.fromCharCode(e[i]&127);return r}function ye(e,t,n){let r=``;n=Math.min(e.length,n);for(let i=t;i<n;++i)r+=String.fromCharCode(e[i]);return r}function be(e,t,n){let r=e.length;(!t||t<0)&&(t=0),(!n||n<0||n>r)&&(n=r);let i=``;for(let r=t;r<n;++r)i+=We[e[r]];return i}function xe(e,t,n){let r=e.slice(t,n),i=``;for(let e=0;e<r.length-1;e+=2)i+=String.fromCharCode(r[e]+r[e+1]*256);return i}s.prototype.slice=function(e,t){let n=this.length;e=~~e,t=t===void 0?n:~~t,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),t<0?(t+=n,t<0&&(t=0)):t>n&&(t=n),t<e&&(t=e);let r=this.subarray(e,t);return Object.setPrototypeOf(r,s.prototype),r};function h(e,t,n){if(e%1!=0||e<0)throw RangeError(`offset is not uint`);if(e+t>n)throw RangeError(`Trying to access beyond buffer length`)}s.prototype.readUintLE=s.prototype.readUIntLE=function(e,t,n){e>>>=0,t>>>=0,n||h(e,t,this.length);let r=this[e],i=1,a=0;for(;++a<t&&(i*=256);)r+=this[e+a]*i;return r},s.prototype.readUintBE=s.prototype.readUIntBE=function(e,t,n){e>>>=0,t>>>=0,n||h(e,t,this.length);let r=this[e+--t],i=1;for(;t>0&&(i*=256);)r+=this[e+--t]*i;return r},s.prototype.readUint8=s.prototype.readUInt8=function(e,t){return e>>>=0,t||h(e,1,this.length),this[e]},s.prototype.readUint16LE=s.prototype.readUInt16LE=function(e,t){return e>>>=0,t||h(e,2,this.length),this[e]|this[e+1]<<8},s.prototype.readUint16BE=s.prototype.readUInt16BE=function(e,t){return e>>>=0,t||h(e,2,this.length),this[e]<<8|this[e+1]},s.prototype.readUint32LE=s.prototype.readUInt32LE=function(e,t){return e>>>=0,t||h(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216},s.prototype.readUint32BE=s.prototype.readUInt32BE=function(e,t){return e>>>=0,t||h(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])},s.prototype.readBigUInt64LE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=t+this[++e]*256+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*256+this[++e]*2**16+n*2**24;return BigInt(r)+(BigInt(i)<<BigInt(32))}),s.prototype.readBigUInt64BE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=t*2**24+this[++e]*2**16+this[++e]*256+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*256+n;return(BigInt(r)<<BigInt(32))+BigInt(i)}),s.prototype.readIntLE=function(e,t,n){e>>>=0,t>>>=0,n||h(e,t,this.length);let r=this[e],i=1,a=0;for(;++a<t&&(i*=256);)r+=this[e+a]*i;return i*=128,r>=i&&(r-=2**(8*t)),r},s.prototype.readIntBE=function(e,t,n){e>>>=0,t>>>=0,n||h(e,t,this.length);let r=t,i=1,a=this[e+--r];for(;r>0&&(i*=256);)a+=this[e+--r]*i;return i*=128,a>=i&&(a-=2**(8*t)),a},s.prototype.readInt8=function(e,t){return e>>>=0,t||h(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]},s.prototype.readInt16LE=function(e,t){e>>>=0,t||h(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n},s.prototype.readInt16BE=function(e,t){e>>>=0,t||h(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n},s.prototype.readInt32LE=function(e,t){return e>>>=0,t||h(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},s.prototype.readInt32BE=function(e,t){return e>>>=0,t||h(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},s.prototype.readBigInt64LE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=this[e+4]+this[e+5]*256+this[e+6]*2**16+(n<<24);return(BigInt(r)<<BigInt(32))+BigInt(t+this[++e]*256+this[++e]*2**16+this[++e]*2**24)}),s.prototype.readBigInt64BE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=(t<<24)+this[++e]*2**16+this[++e]*256+this[++e];return(BigInt(r)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*256+n)}),s.prototype.readFloatLE=function(e,t){return e>>>=0,t||h(e,4,this.length),n.read(this,e,!0,23,4)},s.prototype.readFloatBE=function(e,t){return e>>>=0,t||h(e,4,this.length),n.read(this,e,!1,23,4)},s.prototype.readDoubleLE=function(e,t){return e>>>=0,t||h(e,8,this.length),n.read(this,e,!0,52,8)},s.prototype.readDoubleBE=function(e,t){return e>>>=0,t||h(e,8,this.length),n.read(this,e,!1,52,8)};function Se(e,t,n,r,i,a){if(!s.isBuffer(e))throw TypeError(`"buffer" argument must be a Buffer instance`);if(t>i||t<a)throw RangeError(`"value" argument is out of bounds`);if(n+r>e.length)throw RangeError(`Index out of range`)}s.prototype.writeUintLE=s.prototype.writeUIntLE=function(e,t,n,r){if(e=+e,t>>>=0,n>>>=0,!r){let r=2**(8*n)-1;Se(this,e,t,n,r,0)}let i=1,a=0;for(this[t]=e&255;++a<n&&(i*=256);)this[t+a]=e/i&255;return t+n},s.prototype.writeUintBE=s.prototype.writeUIntBE=function(e,t,n,r){if(e=+e,t>>>=0,n>>>=0,!r){let r=2**(8*n)-1;Se(this,e,t,n,r,0)}let i=n-1,a=1;for(this[t+i]=e&255;--i>=0&&(a*=256);)this[t+i]=e/a&255;return t+n},s.prototype.writeUint8=s.prototype.writeUInt8=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,1,255,0),this[t]=e&255,t+1},s.prototype.writeUint16LE=s.prototype.writeUInt16LE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2},s.prototype.writeUint16BE=s.prototype.writeUInt16BE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2},s.prototype.writeUint32LE=s.prototype.writeUInt32LE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4},s.prototype.writeUint32BE=s.prototype.writeUInt32BE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function Ce(e,t,n,r,i){Me(t,r,i,e,n,7);let a=Number(t&BigInt(4294967295));e[n++]=a,a>>=8,e[n++]=a,a>>=8,e[n++]=a,a>>=8,e[n++]=a;let o=Number(t>>BigInt(32)&BigInt(4294967295));return e[n++]=o,o>>=8,e[n++]=o,o>>=8,e[n++]=o,o>>=8,e[n++]=o,n}function we(e,t,n,r,i){Me(t,r,i,e,n,7);let a=Number(t&BigInt(4294967295));e[n+7]=a,a>>=8,e[n+6]=a,a>>=8,e[n+5]=a,a>>=8,e[n+4]=a;let o=Number(t>>BigInt(32)&BigInt(4294967295));return e[n+3]=o,o>>=8,e[n+2]=o,o>>=8,e[n+1]=o,o>>=8,e[n]=o,n+8}s.prototype.writeBigUInt64LE=Ge(function(e,t=0){return Ce(this,e,t,BigInt(0),BigInt(`0xffffffffffffffff`))}),s.prototype.writeBigUInt64BE=Ge(function(e,t=0){return we(this,e,t,BigInt(0),BigInt(`0xffffffffffffffff`))}),s.prototype.writeIntLE=function(e,t,n,r){if(e=+e,t>>>=0,!r){let r=2**(8*n-1);Se(this,e,t,n,r-1,-r)}let i=0,a=1,o=0;for(this[t]=e&255;++i<n&&(a*=256);)e<0&&o===0&&this[t+i-1]!==0&&(o=1),this[t+i]=(e/a|0)-o&255;return t+n},s.prototype.writeIntBE=function(e,t,n,r){if(e=+e,t>>>=0,!r){let r=2**(8*n-1);Se(this,e,t,n,r-1,-r)}let i=n-1,a=1,o=0;for(this[t+i]=e&255;--i>=0&&(a*=256);)e<0&&o===0&&this[t+i+1]!==0&&(o=1),this[t+i]=(e/a|0)-o&255;return t+n},s.prototype.writeInt8=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1},s.prototype.writeInt16LE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2},s.prototype.writeInt16BE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2},s.prototype.writeInt32LE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4},s.prototype.writeInt32BE=function(e,t,n){return e=+e,t>>>=0,n||Se(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4},s.prototype.writeBigInt64LE=Ge(function(e,t=0){return Ce(this,e,t,-BigInt(`0x8000000000000000`),BigInt(`0x7fffffffffffffff`))}),s.prototype.writeBigInt64BE=Ge(function(e,t=0){return we(this,e,t,-BigInt(`0x8000000000000000`),BigInt(`0x7fffffffffffffff`))});function Te(e,t,n,r,i,a){if(n+r>e.length||n<0)throw RangeError(`Index out of range`)}function Ee(e,t,r,i,a){return t=+t,r>>>=0,a||Te(e,t,r,4,34028234663852886e22,-34028234663852886e22),n.write(e,t,r,i,23,4),r+4}s.prototype.writeFloatLE=function(e,t,n){return Ee(this,e,t,!0,n)},s.prototype.writeFloatBE=function(e,t,n){return Ee(this,e,t,!1,n)};function De(e,t,r,i,a){return t=+t,r>>>=0,a||Te(e,t,r,8,17976931348623157e292,-17976931348623157e292),n.write(e,t,r,i,52,8),r+8}s.prototype.writeDoubleLE=function(e,t,n){return De(this,e,t,!0,n)},s.prototype.writeDoubleBE=function(e,t,n){return De(this,e,t,!1,n)},s.prototype.copy=function(e,t,n,r){if(!s.isBuffer(e))throw TypeError(`argument should be a Buffer`);if(n||=0,!r&&r!==0&&(r=this.length),t>=e.length&&(t=e.length),t||=0,r>0&&r<n&&(r=n),r===n||e.length===0||this.length===0)return 0;if(t<0)throw RangeError(`targetStart out of bounds`);if(n<0||n>=this.length)throw RangeError(`Index out of range`);if(r<0)throw RangeError(`sourceEnd out of bounds`);r>this.length&&(r=this.length),e.length-t<r-n&&(r=e.length-t+n);let i=r-n;return this===e&&typeof Uint8Array.prototype.copyWithin==`function`?this.copyWithin(t,n,r):Uint8Array.prototype.set.call(e,this.subarray(n,r),t),i},s.prototype.fill=function(e,t,n,r){if(typeof e==`string`){if(typeof t==`string`?(r=t,t=0,n=this.length):typeof n==`string`&&(r=n,n=this.length),r!==void 0&&typeof r!=`string`)throw TypeError(`encoding must be a string`);if(typeof r==`string`&&!s.isEncoding(r))throw TypeError(`Unknown encoding: `+r);if(e.length===1){let t=e.charCodeAt(0);(r===`utf8`&&t<128||r===`latin1`)&&(e=t)}}else typeof e==`number`?e&=255:typeof e==`boolean`&&(e=Number(e));if(t<0||this.length<t||this.length<n)throw RangeError(`Out of range index`);if(n<=t)return this;t>>>=0,n=n===void 0?this.length:n>>>0,e||=0;let i;if(typeof e==`number`)for(i=t;i<n;++i)this[i]=e;else{let a=s.isBuffer(e)?e:s.from(e,r),o=a.length;if(o===0)throw TypeError(`The value "`+e+`" is invalid for argument "value"`);for(i=0;i<n-t;++i)this[i+t]=a[i%o]}return this};let Oe={};function ke(e,t,n){Oe[e]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:t.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${e}]`,this.stack,delete this.name}get code(){return e}set code(e){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:e,writable:!0})}toString(){return`${this.name} [${e}]: ${this.message}`}}}ke(`ERR_BUFFER_OUT_OF_BOUNDS`,function(e){return e?`${e} is outside of buffer bounds`:`Attempt to access memory outside buffer bounds`},RangeError),ke(`ERR_INVALID_ARG_TYPE`,function(e,t){return`The "${e}" argument must be of type number. Received type ${typeof t}`},TypeError),ke(`ERR_OUT_OF_RANGE`,function(e,t,n){let r=`The value of "${e}" is out of range.`,i=n;return Number.isInteger(n)&&Math.abs(n)>2**32?i=Ae(String(n)):typeof n==`bigint`&&(i=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(i=Ae(i)),i+=`n`),r+=` It must be ${t}. Received ${i}`,r},RangeError);function Ae(e){let t=``,n=e.length,r=+(e[0]===`-`);for(;n>=r+4;n-=3)t=`_${e.slice(n-3,n)}${t}`;return`${e.slice(0,n)}${t}`}function je(e,t,n){Ne(t,`offset`),(e[t]===void 0||e[t+n]===void 0)&&Pe(t,e.length-(n+1))}function Me(e,t,n,r,i,a){if(e>n||e<t){let r=typeof t==`bigint`?`n`:``,i;throw i=a>3?t===0||t===BigInt(0)?`>= 0${r} and < 2${r} ** ${(a+1)*8}${r}`:`>= -(2${r} ** ${(a+1)*8-1}${r}) and < 2 ** ${(a+1)*8-1}${r}`:`>= ${t}${r} and <= ${n}${r}`,new Oe.ERR_OUT_OF_RANGE(`value`,i,e)}je(r,i,a)}function Ne(e,t){if(typeof e!=`number`)throw new Oe.ERR_INVALID_ARG_TYPE(t,`number`,e)}function Pe(e,t,n){throw Math.floor(e)===e?t<0?new Oe.ERR_BUFFER_OUT_OF_BOUNDS:new Oe.ERR_OUT_OF_RANGE(n||`offset`,`>= ${+!!n} and <= ${t}`,e):(Ne(e,n),new Oe.ERR_OUT_OF_RANGE(n||`offset`,`an integer`,e))}let Fe=/[^+/0-9A-Za-z-_]/g;function Ie(e){if(e=e.split(`=`)[0],e=e.trim().replace(Fe,``),e.length<2)return``;for(;e.length%4!=0;)e+=`=`;return e}function Le(e,t){t||=1/0;let n,r=e.length,i=null,a=[];for(let o=0;o<r;++o){if(n=e.charCodeAt(o),n>55295&&n<57344){if(!i){if(n>56319||o+1===r){(t-=3)>-1&&a.push(239,191,189);continue}i=n;continue}if(n<56320){(t-=3)>-1&&a.push(239,191,189),i=n;continue}n=(i-55296<<10|n-56320)+65536}else i&&(t-=3)>-1&&a.push(239,191,189);if(i=null,n<128){if(--t<0)break;a.push(n)}else if(n<2048){if((t-=2)<0)break;a.push(n>>6|192,n&63|128)}else if(n<65536){if((t-=3)<0)break;a.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((t-=4)<0)break;a.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw Error(`Invalid code point`)}return a}function Re(e){let t=[];for(let n=0;n<e.length;++n)t.push(e.charCodeAt(n)&255);return t}function ze(e,t){let n,r,i,a=[];for(let o=0;o<e.length&&!((t-=2)<0);++o)n=e.charCodeAt(o),r=n>>8,i=n%256,a.push(i),a.push(r);return a}function Be(e){return t.toByteArray(Ie(e))}function Ve(e,t,n,r){let i=0;for(;i<r&&!(i+n>=t.length||i>=e.length);++i)t[i+n]=e[i];return i}function He(e,t){return e instanceof t||e!=null&&e.constructor!=null&&e.constructor.name!=null&&e.constructor.name===t.name}function Ue(e){return e!==e}let We=(function(){let e=`0123456789abcdef`,t=Array(256);for(let n=0;n<16;++n){let r=n*16;for(let i=0;i<16;++i)t[r+i]=e[n]+e[i]}return t})();function Ge(e){return typeof BigInt>`u`?Ke:e}function Ke(){throw Error(`BigInt not supported`)}})))();let xt=(e,t,n)=>{let r=t&7,i=t>>>3;return e[i]|=n>>>r,r&&(e[i+1]|=n<<8-r),t+8},St=(e,t,n)=>(t=xt(e,t,n>>>1|170),t=xt(e,t,n|170),t),Ct=(e,t)=>(t=xt(e,t,255),t+2),wt=e=>{
/*!
Converts a 256-byte source woz into the 343 byte values that
contain the Apple 6-and-2 encoding of that woz.
@param dest The at-least-343 byte woz to which the encoded sector is written.
@param src The 256-byte source data.
*/
let t=[150,151,154,155,157,158,159,166,167,171,172,173,174,175,178,179,180,181,182,183,185,186,187,188,189,190,191,203,205,206,207,211,214,215,217,218,219,220,221,222,223,229,230,231,233,234,235,236,237,238,239,242,243,244,245,246,247,249,250,251,252,253,254,255],n=/* @__PURE__ */ new Uint8Array(343),r=[0,2,1,3];for(let t=0;t<84;t++)n[t]=r[e[t]&3]|r[e[t+86]&3]<<2|r[e[t+172]&3]<<4;n[84]=r[e[84]&3]|0|r[e[170]&3]<<2,n[85]=r[e[85]&3]|0|r[e[171]&3]<<2;for(let t=0;t<256;t++)n[86+t]=e[t]>>>2;n[342]=n[341];let i=342;for(;i>1;)i--,n[i]^=n[i-1];for(let e=0;e<343;e++)n[e]=t[n[e]];return n},Tt=(e,t,n)=>{
/*!
Converts a DSK-style track to a WOZ-style track.
@param dest The 6646-byte woz that will contain the WOZ track. Both track contents and the
proper suffix will be written.
@param src The 4096-byte woz that contains the DSK track — 16 instances of 256 bytes, each
a fully-decoded sector.
@param track_number The track number to encode into this track.
@param is_prodos @c true if the DSK image is in Pro-DOS order; @c false if it is in DOS 3.3 order.
*/
let r=0,i=(/* @__PURE__ */ new Uint8Array(6646)).fill(0);for(let e=0;e<16;e++)r=Ct(i,r);for(let a=0;a<16;a++){r=xt(i,r,213),r=xt(i,r,170),r=xt(i,r,150),r=St(i,r,254),r=St(i,r,t),r=St(i,r,a),r=St(i,r,254^t^a),r=xt(i,r,222),r=xt(i,r,170),r=xt(i,r,235);for(let e=0;e<7;e++)r=Ct(i,r);r=xt(i,r,213),r=xt(i,r,170),r=xt(i,r,173);let o=a===15?15:a*(n?8:7)%15,s=wt(e.slice(o*256,o*256+256));for(let e=0;e<s.length;e++)r=xt(i,r,s[e]);r=xt(i,r,222),r=xt(i,r,170),r=xt(i,r,235);for(let e=0;e<16;e++)r=Ct(i,r)}return i},Et=(e,t)=>{let n=e.length/4096;if(n<34||n>40)return/* @__PURE__ */ new Uint8Array;let r=new Uint8Array(1536+n*13*512).fill(0);r.set(ee(`WOZ2ÿ
\r
`),0),r.set(ee(`INFO`),12),r[16]=60,r[20]=2,r[21]=1,r[22]=0,r[23]=0,r[24]=1,r.fill(32,25,57),r.set(ee(`Apple2TS (CT6502)`),25),r[57]=1,r[58]=0,r[59]=32,r[60]=0,r[62]=0,r[64]=13,r.set(ee(`TMAP`),80),r[84]=160,r.fill(255,88,248);let i=0;for(let e=0;e<n;e++)i=88+(e<<2),e>0&&(r[i-1]=e),r[i]=r[i+1]=e;r.set(ee(`TRKS`),248),r.set(ne(1280+n*13*512),252);for(let a=0;a<n;a++){i=256+(a<<3),r.set(te(3+a*13),i),r[i+2]=13,r.set(ne(50304),i+4);let n=e.slice(a*16*256,(a+1)*16*256),o=Tt(n,a,t);i=1536+a*13*512,r.set(o,i)}let a=ae(r,12);return r.set(ne(a),8),r},Dt=null,Ot=(e,t)=>{if([87,79,90,50,255,10,13,10].find((e,n)=>e!==t[n])!==void 0)return!1;e.isWriteProtected=t[22]===1,e.isSynchronized=t[23]===1,e.optimalTiming=t[59]>0?t[59]:32;let n=(t[67]<<8)+t[66],r=(t[69]<<8)+t[68];if(n>0&&r>0)return Dt={message:`Unable to load: ${e.filename} contains a FLUX chunk`,code:c.ERROR},!1;let i=t.slice(8,12),a=i[0]+(i[1]<<8)+(i[2]<<16)+i[3]*2**24,o=ae(t,12);if(a!==0&&a!==o)return Dt={message:`CRC checksum error: ${e.filename}`,code:c.ERROR},!1;for(let n=0;n<160;n++){let r=t[88+n];if(r<255){let i=256+8*r,a=t.slice(i,i+8);e.trackStart[n]=512*((a[1]<<8)+a[0]),e.trackNbits[n]=a[4]+(a[5]<<8)+(a[6]<<16)+a[7]*2**24,e.maxQuarterTrack=n}}return!0},kt=(e,t)=>{if([87,79,90,49,255,10,13,10].find((e,n)=>e!==t[n])!==void 0)return!1;e.isWriteProtected=t[22]===1;for(let n=0;n<160;n++){let r=t[88+n];if(r<255){e.trackStart[n]=256+r*6656;let i=t.slice(e.trackStart[n]+6646,e.trackStart[n]+6656);e.trackNbits[n]=i[2]+(i[3]<<8),e.maxQuarterTrack=n}}return!0},At=(e,t)=>{let n=e.filename.toLowerCase().endsWith(`.po`),r=Et(t,n);return r.length===0?/* @__PURE__ */ new Uint8Array:r},jt=(e,t,n=!1)=>{e.diskHasChanges=!1,Dt=null;let r=e.filename.toLowerCase(),i=t.length>=4&&t[0]===87&&t[1]===79&&t[2]===90;if(t.length>1e4){if(!i&&ue(r,t?.length))return n&&!e.hardDrive?/* @__PURE__ */ new Uint8Array:(e.hardDrive=!0,e.status=``,t);if(n&&e.hardDrive&&(i||r.endsWith(`.woz`)||r.endsWith(`.dsk`)||r.endsWith(`.do`)||r.endsWith(`.po`)))return/* @__PURE__ */ new Uint8Array;if(t.length===143360&&(t=At(e,t)),Ot(e,t)||kt(e,t))return t}return r!==``&&(Dt===null&&(Dt={message:`Unknown format or unable to decode: ${e.filename}`,code:c.ERROR}),g_(Dt)),/* @__PURE__ */ new Uint8Array},Mt=[162,32,160,0,162,3,134,60,138,10,36,60,240,16,5,60,73,255,41,126,176,8,74,208,251,152,157,86,3,200,232,16,229,32,88,255,186,189,0,1,10,10,10,10,133,43,170,189,142,192,189,140,192,189,138,192,189,137,192,160,80,189,128,192,152,41,3,10,5,43,170,189,129,192,169,86,32,168,252,136,16,235,133,38,133,61,133,65,169,8,133,39,24,8,189,140,192,16,251,73,213,208,247,189,140,192,16,251,201,170,208,243,234,189,140,192,16,251,201,150,240,9,40,144,223,73,173,240,37,208,217,160,3,133,64,189,140,192,16,251,42,133,60,189,140,192,16,251,37,60,136,208,236,40,197,61,208,190,165,64,197,65,208,184,176,183,160,86,132,60,188,140,192,16,251,89,214,2,164,60,136,153,0,3,208,238,132,60,188,140,192,16,251,89,214,2,164,60,145,38,200,208,239,188,140,192,16,251,89,214,2,208,135,160,0,162,86,202,48,251,177,38,94,0,3,42,94,0,3,42,145,38,200,208,238,230,39,230,61,165,61,205,0,8,166,43,144,219,76,1,8,0,0,0,0,0],Nt=/* @__PURE__ */ new Map,Pt=()=>Nt.clear(),Ft=(e,t,n,r)=>Nt.set(e,{card:t,save:n,restore:r}),It=()=>Array.from(Nt,([e,t])=>({slot:e,card:t.card,state:t.save()})),Lt=e=>{for(let t of e??[]){let e=Nt.get(t.slot);e?.card===t.card&&e.restore(t.state)}},Rt=0,zt=0,Bt=!1,Vt=0,Ht=!1,Ut=!1,Wt=[-1,0,2,1,4,-1,3,-1,6,7,-1,-1,5,-1,-1,-1],Gt=[[0,1,2,3,0,-3,-2,-1],[-1,0,1,2,3,0,-3,-2],[-2,-1,0,1,2,3,0,-3],[-3,-2,-1,0,1,2,3,0],[0,-3,-2,-1,0,1,2,3],[3,0,-3,-2,-1,0,1,2],[2,3,0,-3,-2,-1,0,1],[1,2,3,0,-3,-2,-1,0]],Kt=e=>{Ht=!1,ln(e),e.quarterTrack=e.maxQuarterTrack,e.prevQuarterTrack=e.maxQuarterTrack},qt=(e=!1)=>{if(e){let e=Jn();e.motorRunning&&un(e)}else E_(u.MOTOR_OFF)},Jt=0,Yt=(e,t,n)=>{Jt=0,e.prevQuarterTrack=e.quarterTrack,e.quarterTrack+=t,e.quarterTrack<0||e.quarterTrack>e.maxQuarterTrack?(E_(u.TRACK_END),e.quarterTrack=Math.max(0,Math.min(e.quarterTrack,e.maxQuarterTrack))):E_(u.TRACK_SEEK),e.status=` Trk ${e.quarterTrack/4}`,er(),Vt+=n,e.trackLocation+=Math.floor(Vt/4),Vt%=4,e.quarterTrack!=e.prevQuarterTrack&&(e.trackLocation=Math.floor(e.trackLocation*(e.trackNbits[e.quarterTrack]/e.trackNbits[e.prevQuarterTrack])))},Xt=0,Zt=[0,1,1,0,1,0,0,0,1,0,0,1,0,0,0,1,0,1,0,1,0,0,0,1,0,0,0,0,0,0,0,1],Qt=()=>(Xt++,Zt[Xt&31]),$t=0,en=e=>($t<<=1,$t|=e,$t&=15,$t===0?Qt():e),tn=[128,64,32,16,8,4,2,1],nn=[127,191,223,239,247,251,253,254],rn=(e,t)=>{let n=e.trackLocation;e.trackLocation%=e.trackNbits[e.quarterTrack],n!==e.trackLocation&&(Jt>=9?(Jt=0,e.trackLocation+=4):Jt++);let r;if(e.trackStart[e.quarterTrack]>0){let n=t[e.trackStart[e.quarterTrack]+(e.trackLocation>>3)],i=e.trackLocation&7;r=(n&tn[i])>>7-i,r=en(r)}else r=Qt();return e.trackLocation++,r},an=(e,t,n)=>{if(t.length===0)return 128;let r=0;for(Vt+=n;Vt>=e.optimalTiming/8;){let n=rn(e,t);Bt?Bt=!n:zt&128?zt=2|n:(zt=zt<<1|n,zt&128&&(Bt=!0)),Vt-=e.optimalTiming/8,e.quarterTrack===0&&(Vt=Math.max(Vt-1e-4,0))}return Vt<0&&(Vt=0),zt&=255,r=zt,r},on=0,sn=(e,t,n)=>{if(e.trackLocation%=e.trackNbits[e.quarterTrack],e.trackStart[e.quarterTrack]>0){let r=e.trackStart[e.quarterTrack]+(e.trackLocation>>3),i=t[r],a=e.trackLocation&7;n?i|=tn[a]:i&=nn[a],t[r]=i}e.trackLocation++},cn=(e,t,n)=>{if(t.length!==0&&e.trackStart[e.quarterTrack]!==0&&zt>0){if(n>=16)for(let n=7;n>=0;n--)sn(e,t,zt&2**n?1:0);n>=36&&sn(e,t,0),n>=40&&sn(e,t,0),fn.push(n>=40?2:n>=36?1:zt),e.diskHasChanges=!0,e.lastAppleWriteTime=Date.now(),zt=0}},ln=e=>{Rt=0,Ht||(e.motorRunning=!1),er(),E_(u.MOTOR_OFF)},un=e=>{Rt?(clearTimeout(Rt),Rt=0):Vt=0,e.motorRunning=!0,er(),E_(u.MOTOR_ON)},dn=e=>{Rt===0&&(Rt=setTimeout(()=>ln(e),1e3))},fn=[],pn=e=>{fn.length>0&&e.quarterTrack===0&&(fn=[])},mn=(e,t)=>{if(e>=49408)return-1;let n=Jn(),r=Yn();if(n.hardDrive)return 0;let i=0,a=P.cycleCount-on;switch(e&=15,e){case 9:Ht=!0,un(n),pn(n);break;case 8:n.motorRunning&&!n.writeMode&&(i=an(n,r,a),on=P.cycleCount),Ht=!1,dn(n),pn(n);break;case 10:case 11:{let t=e===10?2:3,r=Jn();qn(t),n=Jn(),n!==r&&r.motorRunning&&(r.motorRunning=!1,n.motorRunning=!0,er());break}case 12:Ut=!1,n.motorRunning&&!n.writeMode&&(i=an(n,r,a),on=P.cycleCount);break;case 13:Ut=!0,n.motorRunning&&(n.writeMode?(cn(n,r,a),on=P.cycleCount,t>=0&&(zt=t)):(zt=0,Vt+=a,n.trackLocation+=Math.floor(Vt/4),Vt%=4,on=P.cycleCount));break;case 14:n.motorRunning&&n.writeMode&&(cn(n,r,a),n.lastAppleWriteTime=Date.now(),on=P.cycleCount),n.writeMode=!1,Ut&&(i=n.isWriteProtected?255:0),pn(n);break;case 15:n.writeMode=!0,on=P.cycleCount,t>=0&&(zt=t);break;default:{if(e<0||e>7)break;let t=e/2;e%2?n.currentPhase|=1<<t:n.currentPhase&=~(1<<t);let r=Wt[n.currentPhase];if(n.motorRunning&&r>=0){let e=n.quarterTrack&7,t=Gt[e][r];Yt(n,t,a),on=P.cycleCount}pn(n);break}}return i},hn=()=>({dataRegister:zt,dataRegHold:Bt,cycleRemainder:Vt,prevCycleCount:on,MOTOR_RUNNING:Ht,DATA_LATCH:Ut,fullRevolutionCount:Jt,randPos:Xt,headWindow:$t,motorOffPending:Rt!==0}),gn=e=>{zt=e.dataRegister,Bt=e.dataRegHold,Vt=e.cycleRemainder,on=e.prevCycleCount,Ht=e.MOTOR_RUNNING,Ut=e.DATA_LATCH,Jt=e.fullRevolutionCount,Xt=e.randPos,$t=e.headWindow,Rt&&=(clearTimeout(Rt),0),e.motorOffPending&&(Rt=setTimeout(()=>ln(Jn()),1e3))},_n=()=>{Nu(6,Uint8Array.from(Mt)),ju(6,mn),Ft(6,`disk2`,hn,e=>gn(e))},vn=!1,yn=e=>{let t=e.split(`,`),n=t[0].split(/([+-])/);return{labelUsed:n[0]?n[0].toUpperCase():``,operation:n[1]?n[1]:``,value:n[2]?parseInt(n[2].replace(`#`,``).replace(`$`,`0x`)):0,idx:t[1]?t[1]:``}},bn=``,xn=e=>{console.error(e),bn&&console.error(bn)},Sn=e=>{let t=d.IMPLIED,n=-1;if(e.length>0){e.startsWith(`#`)?(t=d.IMM,e=e.substring(1)):e.startsWith(`(`)?(t=e.endsWith(`,Y`)?d.IND_Y:e.endsWith(`,X)`)?d.IND_X:d.IND,e=e.substring(1)):t=e.endsWith(`,X`)?e.length>5?d.ABS_X:d.ZP_X:e.endsWith(`,Y`)?e.length>5?d.ABS_Y:d.ZP_Y:e.length>3?d.ABS:d.ZP_REL,e.startsWith(`$`)&&(e=`0x`+e.substring(1)),n=parseInt(e);let r=yn(e);if(r.operation&&r.value){switch(r.operation){case`+`:n+=r.value;break;case`-`:n-=r.value;break;default:console.error(`Unknown operation in operand: `+e)}n=(n%65536+65536)%65536}}return[t,n]},Cn={},wn=(e,t,n,r)=>{let i=d.IMPLIED,a=-1;if(n.match(/^[#]?[$0-9()]+/))return Object.entries(Cn).forEach(([e,t])=>{n=n.replace(RegExp(`\\b${e}\\b`,`g`),`$`+m(t))}),Sn(n);let o=yn(n);if(o.labelUsed){let s=o.labelUsed.startsWith(`<`),c=o.labelUsed.startsWith(`>`),l=o.labelUsed.startsWith(`#`)||c||s;if(l&&(o.labelUsed=o.labelUsed.substring(1)),o.labelUsed in Cn?(a=Cn[o.labelUsed],c?a=a>>8&255:s&&(a&=255)):r===2&&xn(`Missing label: `+o.labelUsed),o.operation&&o.value){switch(o.operation){case`+`:a+=o.value;break;case`-`:a-=o.value;break;default:console.error(`Unknown operation in operand: `+n)}a=(a%65536+65536)%65536}p(t)?(i=d.ZP_REL,a=a-e+254,a>255&&(a-=256)):l?i=d.IMM:(i=a>=0&&a<=255?d.ZP_REL:d.ABS,i=o.idx===`X`?i===d.ABS?d.ABS_X:d.ZP_X:i,i=o.idx===`Y`?i===d.ABS?d.ABS_Y:d.ZP_Y:i)}return[i,a]},Tn=(e,t)=>{e=e.replace(/\s+/g,` `);let n=e.split(` `);return{labelDefine:n[0]?n[0].replace(`:`,``).toUpperCase():t,instr:n[1]?n[1]:``,operand:n[2]?n[2]:``}},En=(e,t)=>{if(e.labelDefine in Cn&&console.error(`Redefined label: `+e.labelDefine),e.instr===`EQU`||e.instr===`=`){let[n,r]=wn(t,e.instr,e.operand,2);n!==d.ABS&&n!==d.ZP_REL&&console.error(`Illegal EQU value: `+e.operand),Cn[e.labelDefine]=r}else Cn[e.labelDefine]=t},Dn=e=>{let t=[];switch(e.instr){case`ASC`:case`DA`:{let n=e.operand,r=0;n.startsWith(`"`)&&n.endsWith(`"`)?r=128:n.startsWith(`'`)&&n.endsWith(`'`)?r=0:console.error(`Invalid string: `+n),n=n.substring(1,n.length-1);for(let e=0;e<n.length;e++)t.push(n.charCodeAt(e)|r);t.push(0);break}case`HEX`:(e.operand.replace(/,/g,``).match(/.{1,2}/g)||[]).forEach(n=>{let r=parseInt(n,16);isNaN(r)&&console.error(`Invalid HEX value: ${n} in ${e.operand}`),t.push(r)});break;default:console.error(`Unknown pseudo ops: `+e.instr)}return t},On=(e,t)=>{let n=[],r=V[e];return n.push(e),t>=0&&(n.push(t%256),r.bytes===3&&n.push(Math.trunc(t/256))),n},kn=0,An=(e,t)=>{let n=kn,r=[],i=``;if(e.forEach((e,a)=>{if(bn=`Line ${a}: ${e}`,e=e.split(`;`)[0].trimEnd().toUpperCase(),!e)return;let o=(e+`                   `).slice(0,30)+m(n,4)+`- `,s=Tn(e,i);if(i=``,!s.instr){i=s.labelDefine;return}if(s.instr===`ORG`){if(t===1){let[e,t]=Sn(s.operand);e===d.ABS&&(kn=t,n=t)}vn&&t===2&&console.log(o);return}if(t===1&&s.labelDefine&&En(s,n),s.instr===`EQU`||s.instr===`=`)return;let c=[],l,u;if([`ASC`,`DA`,`HEX`].includes(s.instr))c=Dn(s),n+=c.length;else if([l,u]=wn(n,s.instr,s.operand,t),t===2&&isNaN(u)&&console.error(`Unknown/illegal value: ${e}`),s.instr===`DB`)c.push(u&255),n++;else if(s.instr===`DW`)c.push(u&255),c.push(u>>8&255),n+=2;else if(s.instr===`DS`)for(let e=0;e<u;e++)c.push(0),n++;else{t===2&&p(s.instr)&&(u<0||u>255)&&console.error(`Branch instruction out of range: ${e} value: ${u} pass: ${t}`);let r=V.findIndex(e=>e&&e.name===s.instr&&e.mode===l);r<0&&console.error(`Unknown instruction: "${e}" mode=${l} pass=${t}`),c=On(r,u),n+=V[r].bytes}vn&&t===2&&(c.forEach(e=>{o+=` ${m(e)}`}),console.log(o)),r.push(...c)}),vn&&t===2){let e=``;r.forEach(t=>{e+=` ${m(t)}`}),console.log(e)}return r},jn=(e,t,n=!1)=>{Cn={},vn=n;try{return kn=e,An(t,1),An(t,2)}catch(e){return console.error(e),[]}},Mn=0,Nn=`
         LDX   #$20    ; Apple IIe looks for magic bytes $20, $00, $03.
         LDA   #$00    ; These indicate a disk drive or SmartPort device.
         LDX   #$03
         LDA   #$00    ; $3C=disk drive, $00=SmartPort
         BIT   $CFFF   ; Trigger all peripheral cards to turn off expansion ROMs
         LDA   #$01    ; ProDOS command code = READ
         STA   $42     ; Store ProDOS command code
         LDA   #$4C    ; JMP
         STA   $07FD
         LDA   #$${m(192)}   ; jump address
         STA   $07FE
         LDA   #$60    ; Fake RTS to determine our slot
         STA   $07FF
         JSR   $07FF
         TSX
         LDA   $100,X  ; High byte of slot adddress
         STA   $07FF   ; Store this for the high byte of our JMP command
         ASL           ; Shift $Cs up to $s0 (e.g. $C7 -> $70)
         ASL           ; We need this for the ProDOS unit number (below).
         ASL           ; Format = bits DSSS0000
         ASL           ; D = drive number (0), SSS = slot number (1-7)
         STA   $43     ; Store ProDOS unit number here
         LDA   #$08    ; Store block (512 bytes) at address $0800
         STA   $45     ; Address high byte
         LDA   #$00
         STA   $44     ; Address low byte
         STA   $46     ; Block 0 low byte
         STA   $47     ; Block 0 high byte
         JSR   $07FD   ; Read the block (will JMP to our driver and trigger it)
         BCS   ERROR
         LDA   #$0A    ; Store block (512 bytes) at address $0A00
         STA   $45     ; Address high byte
         LDA   #$01
         STA   $46     ; Block 1 low byte
         JSR   $07FD   ; Read
         BCS   ERROR
         LDA   $0801   ; Should be nonzero
         BEQ   ERROR
         LDA   #$01    ; Should always be 1
         CMP   $0800
         BNE   ERROR
         LDX   $43     ; ProDOS block 0 code wants ProDOS unit number in X
         JMP   $801    ; Continue reading the disk
ERROR    JMP   $E000   ; Out to BASIC on error
`,Pn=()=>{let e=(/* @__PURE__ */ new Uint8Array(256)).fill(0),t=jn(0,Nn.split(`
`));e.set(t,0);let n=jn(0,`
         NOP           ; Hard drive driver address
         BRA   DONE
         TSX           ; SmartPort driver address
         INX
         INC   $100,X
         INC   $100,X
         INC   $100,X
DONE     BCS   ERR
         LDA   #$00
         RTS
ERR      LDA   #$27
         RTS
`.split(`
`));return e.set(n,192),e[254]=23,e[255]=192,e},Fn=/* @__PURE__ */ new Uint8Array,In=(e=!0)=>{Fn.length===0&&(Fn=Pn()),Fn[1]=e?32:0,Nu(7,Fn,51136,Vn),Nu(7,Fn,51139,Bn)},Ln=(e,t)=>{if(e===0)M(t,2);else if(e<=2){M(t,240);let[,,n]=Zn(e),r=n/512;M(t+1,r&255),M(t+2,r>>>8),M(t+3,0),dd(4),fd(0)}else ud(40),dd(0),fd(0),F()},Rn=(e,t)=>{let[,,n]=Zn(e),r=n/512,i=r>1600?2:1,a=i==2?32:64;M(t,240),M(t+1,r&255),M(t+2,r>>>8),M(t+3,0);let o=`Apple2TS SP`;M(t+4,11);let s=0;for(;s<11;s++)M(t+5+s,o.charCodeAt(s));for(;s<16;s++)M(t+5+s,o.charCodeAt(8));M(t+21,i),M(t+22,a),M(t+23,1),M(t+24,0),dd(25),fd(0)},zn=(e,t,n)=>{if(j(e,!1)!==3){console.error(`Incorrect SmartPort parameter count at address ${e}`),ud(4),F();return}let r=j(e+4);switch(r){case 0:Ln(t,n);break;case 1:case 2:ud(33),F();break;case 3:case 4:Rn(t,n);break;default:console.error(`SmartPort statusCode ${r} not implemented`)}},Bn=()=>{ud(0),F(!1);let e=256+P.StackPtr,t=j(e+1)+256*j(e+2),n=j(t+1),r=j(t+2)+256*j(t+3),i=j(r+1),a=j(r+2)+256*j(r+3);switch(n){case 0:zn(r,i,a);return;case 1:{if(j(r,!1)!==3){console.error(`Incorrect SmartPort parameter count at address ${r}`),F();return}let e=512*(j(r+4)+256*j(r+5)+65536*j(r+6)),[t,n,o]=Zn(i);if(o===0||e+512>o){ud(39),F(!0);return}let s=t.slice(e+n,e+512+n);Qu(a,s);break}default:console.error(`SmartPort command ${n} not implemented`),F();return}let o=Xn(i);o.motorRunning=!0,Mn||=setTimeout(()=>{Mn=0,o&&(o.motorRunning=!1),er()},500),er()},Vn=()=>{ud(0),F(!1);let e=j(66),t=Math.max(Math.min(j(67)>>6,2),0),n=Xn(t);if(!n.hardDrive)return;let[r,i,a]=Zn(t),o=j(70)+256*j(71),s=512*o,c=j(68)+256*j(69);switch(n.status=` ${m(o,4)}`,e){case 0:{if(n.filename.length===0||a===0){dd(0),fd(0),F();return}let e=a/512;dd(e&255),fd(e>>>8);break}case 1:{if(s+512>a){r.length>0&&console.warn(`[HD READ] block=${o} OUT OF RANGE (blockStart=${s}, dataLen=${a})`),F();return}let e=r.slice(s+i,s+512+i);Qu(c,e);break}case 2:{if(s+512>a||n.isWriteProtected){F();return}let e=Zu(c);r.set(e,s+i),n.diskHasChanges=!0,n.lastAppleWriteTime=Date.now();break}case 3:console.error(`Hard drive format not implemented yet`),F();return;default:console.error(`unknown hard drive command`),F();return}F(!1),n.motorRunning=!0,Mn||=setTimeout(()=>{Mn=0,n&&(n.motorRunning=!1),er()},500),er()},Hn=(e,t,n)=>({index:e,hardDrive:n,drive:t,status:``,filename:``,diskHasChanges:!1,motorRunning:!1,isWriteProtected:!1,isSynchronized:!1,quarterTrack:0,prevQuarterTrack:0,writeMode:!1,currentPhase:0,trackStart:n?[]:Array(160).fill(0),trackNbits:n?[]:Array(160).fill(51024),trackLocation:0,maxQuarterTrack:0,lastLocalFileWriteTime:-1,cloudData:null,writableFileHandle:null,lastAppleWriteTime:-1,optimalTiming:32}),Un=()=>{g[0]=Hn(0,1,!0),g[1]=Hn(1,2,!0),g[2]=Hn(2,1,!1),g[3]=Hn(3,2,!1);for(let e=0;e<g.length;e++)Wn[e]=/* @__PURE__ */ new Uint8Array},g=[],Wn=[],Gn=32e6;Un();let Kn=2,qn=e=>{Kn=e},Jn=()=>g[Kn],Yn=()=>Wn[Kn],Xn=e=>g[+(e==2)],Zn=e=>{let t=Wn[+(e==2)],n=``;for(let e=0;e<4;e++)n+=String.fromCharCode(t[e]);let r=n===`2IMG`?64:0;return[t,r,t.length-r]},Qn=[],$n=(e,t)=>(g[e].diskHasChanges&&Wn[e]?.length>0&&se(Wn[e]),{index:e,hardDrive:g[e].hardDrive,drive:g[e].drive,filename:g[e].filename,status:g[e].status,motorRunning:g[e].motorRunning,diskHasChanges:g[e].diskHasChanges,isWriteProtected:g[e].isWriteProtected,diskData:g[e].diskHasChanges&&!g[e].motorRunning||t?Wn[e]:/* @__PURE__ */ new Uint8Array,lastAppleWriteTime:g[e].lastAppleWriteTime,lastLocalFileWriteTime:g[e].lastLocalFileWriteTime,cloudData:g[e].cloudData,writableFileHandle:g[e].writableFileHandle}),er=(e=-1,t=!1)=>{for(let n=0;n<g.length;n++){if(g[n].diskHasChanges&&Wn[n]?.length>0&&se(Wn[n]),g[n].filename===``&&!g[n].cloudData&&Qn[n]&&Qn[n].diskHasChanges===g[n].diskHasChanges&&Qn[n].motorRunning===g[n].motorRunning&&Qn[n].status===g[n].status&&n!==e)continue;let r=$n(n,t);T_(r,n===e||t),Qn[n]={diskHasChanges:r.diskHasChanges,motorRunning:r.motorRunning,status:r.status}}},tr=e=>{let t=Array(g.length).fill(``);for(let n=0;n<g.length;n++)(e||Wn[n].length<Gn)&&(t[n]=bt.Buffer.from(Wn[n]).toString(`base64`));let n={currentDrive:Kn,driveState:[],driveData:t};for(let e=0;e<g.length;e++)n.driveState[e]=g[e].filename===``?{}:{...g[e]};return n},nr=()=>{for(let e=0;e<g.length;e++)if(Wn[e].length>=Gn)return null;return tr(!1)},rr=e=>{let t=g.map(e=>({...e})),n=[...Wn];E_(u.MOTOR_OFF),Kn=e.currentDrive,e.driveState.length===3&&Kn>0&&Kn++,Un();let r=0;for(let i=0;i<e.driveState.length;i++)Object.keys(e.driveState[i]).length>0&&(e.driveData[i]===``?n[r].length>=Gn&&(g[r]=t[r],Wn[r]=n[r]):(g[r]={...e.driveState[i]},Wn[r]=new Uint8Array(bt.Buffer.from(e.driveData[i],`base64`)))),e.driveState.length===3&&i===0&&(r=1),r++;er(-1,!0)},ir=()=>{for(let e=0;e<g.length;e++)g[e].hardDrive||Kt(g[e]);er()},ar=(e=!1)=>{qt(e),er()},or=(e,t=!1)=>{let n=e.filename!==``||e.diskData.length!==0,r=e.index,i=e.drive,a=e.hardDrive;t||e.filename!==``&&(ue(e.filename,e.diskData?.length)?(a=!0,r=e.drive<=1?0:1,i=r+1):(a=!1,r=e.drive<=1?2:3,i=r-1)),a||(Kn=r);let o=g[r],s=!a&&!(!o||o.hardDrive),c=s?o.quarterTrack:0,l=s?o.prevQuarterTrack:0,u=s?o.currentPhase:0;return g[r]=Hn(r,i,a),s&&(g[r].quarterTrack=c,g[r].prevQuarterTrack=l,g[r].currentPhase=u),g[r].filename=e.filename,Wn[r]=jt(g[r],e.diskData,t),Wn[r].length===0?(g[r].filename=``,er(r),!n):(a&&In(!0),g[r].motorRunning=e.motorRunning,g[r].cloudData=e.cloudData,g[r].writableFileHandle=e.writableFileHandle,g[r].lastLocalFileWriteTime=e.lastLocalFileWriteTime,er(-1,!0),!0)},sr=e=>{let t=e.index;g[t].filename=e.filename,g[t].motorRunning=e.motorRunning,g[t].isWriteProtected=e.isWriteProtected,g[t].diskHasChanges=e.diskHasChanges,g[t].lastAppleWriteTime=e.lastAppleWriteTime,g[t].lastLocalFileWriteTime=e.lastLocalFileWriteTime,g[t].cloudData=e.cloudData,g[t].writableFileHandle=e.writableFileHandle,er()},cr=()=>Wn[0].length>0||Wn[1].length>0,lr={PE:1,FE:2,OVRN:4,RX_FULL:8,TX_EMPTY:16,NDCD:32,NDSR:64,IRQ:128,HW_RESET:16},ur={BAUD_RATE:15,INT_CLOCK:16,WORD_LENGTH:96,STOP_BITS:128,HW_RESET:0},dr={DTR_ENABLE:1,RX_INT_DIS:2,TX_INT_EN:4,RTS_TX_INT_EN:12,RX_ECHO:16,PARITY_EN:32,PARITY_CNF:192,HW_RESET:0,HW_RESET_MOS:2};var fr=class{buffer(e){for(let t=0;t<e.length;t++)this._receiveBuffer.push(e[t]);let t=this._receiveBuffer.length-16;t=t<0?0:t;for(let e=0;e<t;e++)this._receiveBuffer.shift(),this._status|=lr.OVRN;this._status|=lr.RX_FULL,(this._control&dr.RX_INT_DIS)==0&&this.irq(!0)}set data(e){let t=(/* @__PURE__ */ new Uint8Array(1)).fill(e);this._extFuncs.sendData(t),this._command&dr.TX_INT_EN&&this.irq(!0)}get data(){return this._receiveBuffer.length&&(this._lastRead=this._receiveBuffer.shift()),this._status&=~(lr.PE|lr.FE|lr.OVRN),this._receiveBuffer.length?(this._status|=lr.RX_FULL,(this._control&dr.RX_INT_DIS)==0&&this.irq(!0)):this._status&=~lr.RX_FULL,this._lastRead}set control(e){this._control=e,this.serialConfigChange(this.buildConfigChange())}get control(){return this._control}set command(e){this._command=e,this.serialConfigChange(this.buildConfigChange())}get command(){return this._command}get status(){let e=this._status;return this._status&lr.IRQ&&this.irq(!1),this._status&=~lr.IRQ,e}set status(e){this.reset()}irq(e){e?this._status|=lr.IRQ:this._status&=~lr.IRQ,this._extFuncs.interrupt(e)}buildConfigChange(){let e={};switch(this._control&ur.BAUD_RATE){case 0:e.baud=0;break;case 1:e.baud=50;break;case 2:e.baud=75;break;case 3:e.baud=109;break;case 4:e.baud=134;break;case 5:e.baud=150;break;case 6:e.baud=300;break;case 7:e.baud=600;break;case 8:e.baud=1200;break;case 9:e.baud=1800;break;case 10:e.baud=2400;break;case 11:e.baud=3600;break;case 12:e.baud=4800;break;case 13:e.baud=7200;break;case 14:e.baud=9600;break;case 15:e.baud=19200}switch(this._control&ur.WORD_LENGTH){case 0:e.bits=8;break;case 32:e.bits=7;break;case 64:e.bits=6;break;case 96:e.bits=5}if(e.stop=this._control&ur.STOP_BITS?2:1,e.parity=`none`,this._command&dr.PARITY_EN)switch(this._command&dr.PARITY_CNF){case 0:e.parity=`odd`;break;case 64:e.parity=`even`;break;case 128:e.parity=`mark`;break;case 192:e.parity=`space`}return e}serialConfigChange(e){let t=!1;(e.baud!=this._lastConfig.baud||e.baud>0)&&(t=!0),e.bits!=this._lastConfig.bits&&(t=!0),e.stop!=this._lastConfig.stop&&(t=!0),e.parity!=this._lastConfig.parity&&(t=!0),t&&(this._lastConfig=e,this._extFuncs.serialConfig(this._lastConfig))}reset(){this._control=ur.HW_RESET,this._command=dr.HW_RESET,this._status=lr.HW_RESET,this.irq(!1),this._receiveBuffer=[]}constructor(e){this._extFuncs=e,this._control=ur.HW_RESET,this._command=dr.HW_RESET,this._status=lr.HW_RESET,this._lastConfig=this.buildConfigChange(),this._lastRead=0,this._receiveBuffer=[],this.reset()}};let pr=new Uint8Array([32,155,201,169,22,72,169,0,157,184,4,157,184,3,157,56,4,157,184,5,157,56,6,157,184,6,185,130,192,133,43,74,74,144,4,104,41,254,72,184,185,129,192,74,176,7,74,176,14,169,1,208,61,74,169,3,176,2,169,128,157,184,4,44,88,255,165,43,41,32,73,32,157,184,3,112,10,32,155,200,174,248,7,157,184,5,96,165,43,74,74,41,3,168,240,4,104,41,127,72,185,166,201,157,56,6,164,38,104,41,149,72,169,9,157,56,5,104,157,56,7,165,43,72,41,160,80,2,41,128,32,161,205,32,129,205,104,41,12,80,2,169,0,10,10,10,9,11,153,138,192,185,136,192,96,32,155,201,32,170,200,41,127,172,248,7,190,184,5,96,32,255,202,176,5,32,44,204,144,246,96,32,30,202,104,168,104,170,165,39,96,240,41,189,184,6,16,5,94,184,6,208,36,32,62,204,144,26,189,184,3,41,192,240,14,165,39,201,224,144,8,189,184,4,9,64,157,184,4,40,240,208,208,203,32,255,202,144,220,32,17,204,40,8,240,218,32,209,201,76,208,200,32,26,203,176,183,165,39,72,189,56,7,41,192,208,22,165,36,240,66,201,8,240,4,201,16,208,10,9,240,61,184,6,24,101,36,133,36,189,184,6,197,36,240,41,169,160,144,8,189,56,7,10,16,31,169,136,133,39,44,88,255,8,112,12,234,44,88,255,80,184,174,248,7,76,239,201,32,181,201,32,107,203,76,104,201,104,184,8,133,39,72,32,104,203,32,181,201,104,73,141,10,208,5,157,184,6,133,36,189,184,4,16,13,189,56,6,240,8,24,253,184,6,169,141,144,218,40,112,164,189,56,7,48,22,188,184,6,10,48,14,152,160,0,56,253,56,6,201,248,144,3,105,39,168,132,36,76,184,200,142,248,7,132,38,169,0,157,184,5,96,41,72,80,132,133,39,32,155,201,32,99,203,76,163,200,165,39,73,8,10,240,4,73,238,208,9,222,184,6,16,3,157,184,6,96,201,192,176,251,254,184,6,96,189,56,7,41,8,240,22,189,184,4,164,39,192,148,208,4,9,128,208,6,192,146,208,5,41,127,157,184,4,96,138,10,10,10,10,133,38,169,0,157,184,5,112,15,160,0,177,60,133,39,32,2,204,32,186,252,144,242,96,32,210,202,144,251,185,136,192,160,0,145,60,32,186,252,144,239,96,189,184,4,16,49,169,2,72,169,127,32,226,205,164,36,177,40,133,39,169,7,37,79,208,16,164,36,169,223,209,40,208,2,165,39,145,40,230,79,230,79,189,184,4,48,9,32,17,204,104,169,141,133,39,96,32,255,202,144,12,32,17,204,32,209,201,32,163,204,76,43,202,32,62,204,144,198,112,190,189,56,7,10,16,34,104,168,165,39,192,1,240,32,176,52,201,155,208,6,200,152,72,76,43,202,201,193,144,8,201,219,176,4,9,32,133,39,152,72,32,104,203,76,43,202,201,155,240,226,201,176,144,10,201,187,176,6,168,185,9,202,133,39,160,0,240,226,201,155,208,222,160,0,240,201,155,156,159,219,220,223,251,252,253,254,255,162,202,202,208,253,56,233,1,208,246,174,248,7,96,164,38,185,137,192,72,41,32,74,74,133,53,104,41,15,201,8,144,4,41,7,176,2,165,53,5,53,240,5,9,32,157,184,5,96,164,38,185,137,192,41,112,201,16,96,32,210,202,144,21,185,136,192,9,128,201,138,208,9,168,189,56,7,41,32,208,3,152,56,96,24,96,164,38,185,129,192,74,176,54,189,184,4,41,7,240,5,32,252,205,56,96,165,39,41,127,221,56,5,208,5,254,184,4,56,96,189,56,7,41,8,240,21,32,255,202,144,16,201,147,240,14,72,189,56,7,74,74,104,144,4,157,184,6,24,96,32,170,200,201,145,208,249,24,96,32,26,203,176,241,32,158,204,164,38,185,129,192,74,144,78,74,144,75,165,39,72,189,56,4,201,103,144,16,201,108,176,34,201,107,104,72,73,155,41,127,208,24,176,25,189,184,4,41,31,9,128,133,39,32,2,204,32,170,200,73,134,208,237,157,56,4,222,56,4,104,133,39,73,141,10,208,10,189,184,3,41,48,240,3,157,56,4,32,2,204,76,234,203,32,2,204,10,168,189,184,3,192,24,240,12,74,74,192,20,240,6,74,74,192,26,208,37,41,3,240,13,168,185,254,203,168,169,32,32,196,202,136,208,248,165,39,10,201,26,208,13,189,56,7,106,144,7,169,138,133,39,76,107,203,96,1,8,64,32,245,202,208,251,152,9,137,168,165,39,153,255,191,96,72,164,36,165,39,145,40,104,201,149,208,12,165,39,201,32,176,6,32,223,204,89,219,204,133,39,96,24,189,56,7,41,4,240,9,173,0,192,16,4,141,16,192,56,96,230,78,208,2,230,79,32,44,204,184,144,243,32,17,204,41,127,221,56,5,208,61,164,38,185,129,192,74,176,53,160,10,185,147,204,133,39,152,72,32,163,204,104,168,136,16,241,169,1,32,123,206,32,52,204,16,251,201,136,240,225,133,39,32,163,204,32,26,203,189,184,4,41,7,208,232,169,141,133,39,44,88,255,56,96,186,195,211,211,160,197,204,208,208,193,141,189,56,7,16,19,189,56,7,41,2,240,13,189,184,4,41,56,240,6,138,72,169,175,72,96,32,223,204,9,128,201,224,144,6,89,211,204,76,246,253,201,193,144,249,201,219,176,245,89,215,204,144,240,32,0,224,32,0,0,0,192,0,0,224,192,189,184,3,42,42,42,41,3,168,165,39,96,66,103,192,84,71,166,67,135,166,81,71,184,82,199,172,90,231,243,73,144,211,75,144,223,69,67,128,70,227,4,76,227,1,88,227,8,84,131,64,83,67,64,77,227,32,0,66,246,124,80,246,154,68,246,155,70,246,70,76,246,64,67,246,58,84,214,52,78,144,232,83,86,96,0,169,63,160,7,208,16,169,207,160,5,208,10,169,243,160,3,208,4,169,252,160,1,61,184,3,133,42,189,56,4,41,3,24,106,42,136,208,252,5,42,157,184,3,96,41,7,10,10,10,133,42,10,197,38,240,15,189,184,4,41,199,5,42,157,184,4,169,0,157,56,6,96,41,15,208,7,185,129,192,74,74,74,74,9,16,133,42,169,224,133,43,185,139,192,37,43,5,42,153,139,192,96,136,10,10,10,10,10,133,42,169,31,208,231,30,184,4,56,176,16,153,137,192,32,147,254,32,137,254,174,248,7,30,184,4,24,126,184,4,96,185,138,192,72,9,12,153,138,192,169,233,32,196,202,104,153,138,192,96,169,40,157,56,6,169,128,29,56,7,208,5,169,254,61,56,7,157,56,7,96,201,40,144,14,157,56,6,169,63,208,238,30,56,5,56,126,56,5,96,168,165,39,41,127,201,32,208,9,192,3,240,1,96,169,4,208,109,201,13,208,18,32,121,206,192,7,240,1,96,169,205,72,189,56,4,72,164,38,96,133,53,169,206,72,185,48,206,72,165,53,96,167,55,97,137,138,167,137,137,221,56,5,208,6,222,184,4,76,2,204,201,48,144,13,201,58,176,9,41,15,157,56,4,169,2,208,39,201,32,176,6,157,56,5,76,121,206,160,0,240,77,73,48,201,10,176,13,160,10,125,56,4,136,208,250,157,56,4,240,21,160,46,208,54,169,0,133,42,174,248,7,189,184,4,41,248,5,42,157,184,4,96,168,189,56,4,192,68,240,9,192,69,208,17,29,56,7,208,5,73,255,61,56,7,157,56,7,169,6,208,211,169,32,157,184,5,208,245,185,235,204,240,244,197,53,240,5,200,200,200,208,242,200,185,235,204,133,42,41,32,208,7,189,56,7,41,16,208,235,189,56,7,74,74,36,42,176,4,16,224,48,2,80,220,165,42,72,41,7,32,123,206,200,104,41,16,208,7,185,235,204,157,56,4,96,169,205,72,185,235,204,72,164,38,189,56,4,96,194,44,88,255,112,12,56,144,24,184,80,6,1,49,142,148,151,154,133,39,134,53,138,72,152,72,8,120,141,255,207,32,88,255,186,189,0,1,141,248,7,170,10,10,10,10,133,38,168,40,80,41,30,56,5,94,56,5,185,138,192,41,31,208,5,169,239,32,5,200,228,55,208,11,169,7,197,54,240,5,133,54,24,144,8,228,57,208,249,169,5,133,56,189,56,7,41,2,8,144,3,76,191,200,189,184,4,72,10,16,14,166,53,165,39,9,32,157,0,2,133,39,174,248,7,104,41,191,157,184,4,40,240,6,32,99,203,76,181,200,76,252,200,32,0,200,162,0,96,76,155,200,76,170,201,74,32,155,201,176,8,32,245,202,240,6,24,144,3,32,210,202,189,184,5,170,96,162,3,181,54,72,202,16,250,174,248,7,189,56,6,133,54,189,184,4,41,56,74,74,74,9,192,133,55,138,72,165,39,72,9,128,32,237,253,104,133,39,104,141,248,7,170,10,10,10,10,133,38,141,255,207,165,54,157,56,6,162,0,104,149,54,232,224,4,144,248,174,248,7,96,193,208,208,204,197,8]),mr=1,hr,gr=e=>{Zf(mr,e)},_r=e=>{console.log(`SerialConfig: `,e),B_(e)},vr=e=>{hr&&hr.buffer(e)},yr=()=>{hr&&hr.reset()},br=(e=!0,t=1)=>{if(!e)return;mr=t,hr=new fr({sendData:F_,interrupt:gr,serialConfig:_r});let n=new Uint8Array(pr.length+256);n.set(pr.slice(1792,2048)),n.set(pr,256),Nu(mr,n),ju(mr,xr)},xr=(e,t=-1)=>{if(e>=49408)return-1;let n={DIPSW1:1,DIPSW2:2,IOREG:8,STATUS:9,COMMAND:10,CONTROL:11};switch(e&15){case n.DIPSW1:return 226;case n.DIPSW2:return 40;case n.IOREG:if(t>=0)hr.data=t;else return hr.data;break;case n.STATUS:if(t>=0)hr.status=t;else return hr.status;break;case n.COMMAND:if(t>=0)hr.command=t;else return hr.command;break;case n.CONTROL:if(t>=0)hr.control=t;else return hr.control;break;default:console.log(`SSC unknown softswitch`,(e&15).toString(16))}return-1},Sr=(e,t)=>String(e).padStart(t,`0`);(()=>{let e=(/* @__PURE__ */ new Uint8Array(256)).fill(96);return e[0]=8,e[2]=40,e[4]=88,e[6]=112,e})();let Cr=()=>{let e=/* @__PURE__ */ new Date,t=Sr(e.getMonth()+1,2)+`,`+Sr(e.getDay(),2)+`,`+Sr(e.getDate(),2)+`,`+Sr(e.getHours(),2)+`,`+Sr(e.getMinutes(),2);for(let e=0;e<t.length;e++)M(512+e,t.charCodeAt(e)|128)},wr=49286,Tr=49289,Er=49291,Dr=49292,Or=49293,kr=49294,Ar=49295,jr=(e,t,n,r,i)=>{let a=e&255,o=e>>8&3,s=t&255,c=t>>8&3;N(n,a),N(r,o<<4|c),N(i,s)},Mr=(e,t,n)=>{let r=zu(e),i=zu(t),a=zu(n),o=i>>4&3,s=i&3;return[r|o<<8,a|s<<8]},Nr=()=>Mr(Tr,Er,Dr),Pr=()=>Mr(Or,kr,Ar),Fr=(e,t)=>{jr(e,t,Tr,Er,Dr)},Ir=(e,t)=>{jr(e,t,Or,kr,Ar)},Lr=e=>{N(wr,e),N_(!!e)},Rr=()=>{zr=0,Br=0,Fr(0,1023),Ir(0,1023),Lr(0),Hr=0,Ur=0,Wr=0,Gr=0,Kr=0,qr=0,Jr=0,Yr=0,Vr=0},zr=0,Br=0,Vr=0,Hr=0,Ur=0,Wr=0,Gr=0,Kr=0,qr=0,Jr=0,Yr=0,Xr=0,Zr=5,Qr=()=>{let e=(/* @__PURE__ */ new Uint8Array(256)).fill(0),t=jn(0,`
Cx00	php	        ; BASIC entry (handled in JS)  This will only work for mouse
Cx01	sei         ; Clock bytes required as above.
Cx02	plp
Cx03	rts
Cx04	db $00      ; $58 = Clock, disabled because it breaks A2osX https://github.com/ct6502/apple2ts/issues/67
Cx05	db $38      ; Pascal ID Byte
Cx06	db $70      ; Clock
Cx07	db $18      ; Pascal ID Byte
Cx08	rts         ; Clock Read Method - handled by JS
Cx09	db $00
Cx0a	db $00
Cx0b	db $01      ; Pascal Generic Signature  / Clock Write (method & value ignored)
Cx0c	db $20      ; $2x = Pascal XY Pointing Device, ID=x0 apple mouse
Cx0d	rts         ; init pascal (for clock need an RTS here)  could move methods to offset 60
Cx0e	db <PASCAL  ; read
Cx0f	db <PASCAL  ; write
Cx10	db <PASCAL  ; status
Cx11	db $00      ; Pascal optional routines follow
;
Cx12    db <SETMOUSE          ; $39
Cx13    db <SERVEMOUSE        ; $47
Cx14    db <READMOUSE         ; $C7
Cx15    db <CLEARMOUSE        ; $D7
Cx16    db <POSMOUSE          ; $BB
Cx17    db <CLAMPMOUSE        ; $A3
Cx18    db <HOMEMOUSE         ; $DF
Cx19    db <INITMOUSE         ; $E6
Cx1a    db <GETCLAMP          ; $26
Cx1b    db <UNDOCUMENTED      ; $22 applemouse has methods here
Cx1c    db <TIMEDATA          ; $24
Cx1d    db <UNDOCUMENTED      ; $22 not sure if some will call them 
Cx1e    db <UNDOCUMENTED      ; $22
Cx1f    db <UNDOCUMENTED      ; $22
;
; All methods (except SERVEMOUSE) entered with X = Cn, Y = n0
; 
; The interrupt status byte is defined as follows:
; 
; Bit 7 6 5 4 3 2 1 0
;     | | | | | | | |
;     | | | | | | | +---  Previously, button 1 was up (0) or down (1)
;     | | | | | | +-----  Movement interrupt
;     | | | | | +-------  Button 0/1 interrupt
;     | | | | +---------  VBL interrupt
;     | | | +-----------  Currently, button 1 is up (0) or down (1)
;     | | +-------------  X/Y moved since last READMOUSE
;     | +---------------  Previously, button 0 was up (0) or down (1)
;     +-----------------  Currently, button 0 is up (0) or down (1)
; 
; (Button 1 is not physically present on the mouse, and is probably only
; supported for an ADB mouse on the IIgs.)
; 
; The mode byte is defined as follows.
; 
; Bit 7 6 5 4 3 2 1 0
;     | | | | | | | |
;     | | | | | | | +---  Mouse off (0) or on (1)
;     | | | | | | +-----  Interrupt if mouse is moved
;     | | | | | +-------  Interrupt if button is pressed
;     | | | | +---------  Interrupt on VBL
;     | | | +-----------  Reserved
;     | | +-------------  Reserved
;     | +---------------  Reserved
;     +-----------------  Reserved
; 

SLOWX   EQU $0478-$c0 ; + Cs        Low byte of absolute X position
SLOWY   EQU $04F8-$c0 ; + Cs        Low byte of absolute Y position
SHIGHX  EQU $0578-$c0 ; + Cs        High byte of absolute X position
SHIGHY  EQU $05F8-$c0 ; + Cs        High byte of absolute Y position
STEMPA  EQU $0678-$c0 ; + Cs        Reserved and used by the firmware
STEMPB  EQU $06F8-$c0 ; + Cs        Reserved and used by the firmware
SBUTTON EQU $0778-$c0 ; + Cs        Button 0/1 interrupt status byte
SMODE   EQU $07F8-$c0 ; + Cs        Mode byte

LOWX   EQU $C081 ; + $s0        Low byte of absolute X position
HIGHX  EQU $C082 ; + $s0        High byte of absolute X position
LOWY   EQU $C083 ; + $s0        Low byte of absolute Y position
HIGHY  EQU $C084 ; + $s0        High byte of absolute Y position
BUTTON EQU $C085 ; + $s0        Button 0/1 interrupt status byte
MODE   EQU $C086 ; + $s0        Mode byte
CLAMP  EQU $C087 ; + $s0        Clamp value

CMD    EQU $C08A ; + $s0         Command reg
INIT   EQU $0    ;               initialize
READ   EQU $1    ;               read mouse and update regs, clear ints
CLEAR  EQU $2    ;               clear mouse and update regs, clear ints
GCLAMP EQU $3    ;               get mouse clamping
SERVE  EQU $4    ;               check/serve mouse int
HOME   EQU $5    ;               set to clamping window upper left
CLAMPX EQU $6    ;               clamp x values to x -> y
CLAMPY EQU $7    ;               clamp y values to x -> y
POS    EQU $8    ;               set positions
UNDOC  EQU $9    ;               calling an undocumented entry

PASCAL
    ldx #$03        ; return error for pascal

UNDOCUMENTED        ; $Cn22
    sec
    rts
                    ; Technote #2
TIMEDATA            ; $Cn24, A bit 0: 1 - 50hz, 0 = 60hz VBL
    clc
    rts
                    ; Technote #7
                    ; Return 8 clamping bytes one at a time to $578
GETCLAMP            ; $Cn26
    lda $478        ; index byte, starting at $4E according to technote
    sta CLAMP,y     ; indicates which byte in the order we want
    lda #GCLAMP
    sta CMD,y
    lda CLAMP,y
    sta $578
    clc             ; In this order: minXH, minYH, minXL, minYL
    rts             ;                maxXH, maxYH, maxXL, maxYL

SETMOUSE            ; $C039
    cmp #$10
    bcs return      ; invalid
    sta MODE,y      ; set mode
    lda MODE,y      ; reread to ensure valid
    sta SMODE,x
return 
    rts

SERVEMOUSE          ; $Cn47
    ldy $06
    lda #$60
    sta $06
    jsr $0006       ; start by finding our slot - not entered with X,Y set
    sty $06
    tsx
    lda $100,x
    tax             ; X = Cs
    asl
    asl
    asl
    asl
    tay             ; Y = s0

    lda #SERVE
    sta CMD,y

    lda BUTTON,y 
    and #$0e
    sec
    beq return      ; exit without changing anything

    ora SBUTTON,x
    sta SBUTTON,x
    clc             ; claim it
    rts

copyin 
    lda SLOWX,x
    sta LOWX,y
    lda SLOWY,x
    sta LOWY,y
    lda SHIGHX,x
    sta HIGHX,y
    lda SHIGHY,x
    sta HIGHY,y
    rts

copyout 
    lda LOWX,y
    sta SLOWX,x
    lda LOWY,y
    sta SLOWY,x
    lda HIGHX,y
    sta SHIGHX,x
    lda HIGHY,y
    sta SHIGHY,x
    rts

CLAMPMOUSE          ; $CnA3
    and #$1
    sta STEMPA,x
    phx
    phx
    ldx #$c0        ; note load from screen hole 0, not slot

    lda <cmcont-1
    pha
    bra copyin

cmcont 
    plx
    lda #CLAMPX     ; A = 1 for Y
    ora STEMPA,x
    sta CMD,y
    rts

POSMOUSE            ; $CnBB
    phx
    lda <pmcont-1
    pha
    bra copyin

pmcont 
    lda #POS
    sta CMD,y
    rts

READMOUSE           ; $CnC7
    lda #READ
    sta CMD,y

    lda BUTTON,y
    and #$F1        ; mask off interrupts
    sta SBUTTON,x
    clc
    bra copyout

CLEARMOUSE          ; $CnD7
    lda #CLEAR
    sta CMD,y
    clc
    bra copyout

HOMEMOUSE           ; $CnDF
    lda #HOME
    sta CMD,y
    clc
    rts

INITMOUSE           ; $CnE6
    lda #INIT
    sta CMD,y
    lda MODE,y
    sta SMODE,x
    bra READMOUSE   ; Ends at $CnF2

    ; should leave about 13 bytes
`.split(`
`));return e.set(t,0),e[251]=214,e[255]=1,e},$r=(e=!0,t=5)=>{if(!e)return;Zr=t;let n=49152+Zr*256,r=49152+Zr*256+8;Nu(Zr,Qr(),n,ci),Nu(Zr,Qr(),r,Cr),ju(Zr,di),wr=49280+(wr&15)+Zr*16,Tr=49280+(Tr&15)+Zr*16,Er=49280+(Er&15)+Zr*16,Dr=49280+(Dr&15)+Zr*16,Or=49280+(Or&15)+Zr*16,kr=49280+(kr&15)+Zr*16,Ar=49280+(Ar&15)+Zr*16;let[i,a]=Nr();i===0&&a===0&&(Fr(0,1023),Ir(0,1023)),zu(wr)!==0&&N_(!0),Ft(Zr,`mouse`,oi,e=>si(e))},ei=()=>{let e=zu(wr);if(e&1){let t=!1;e&8&&(Yr|=8,t=!0),e&Ur&4&&(Yr|=4,t=!0),e&Ur&2&&(Yr|=2,t=!0),t&&Zf(Zr,!0)}},ti=e=>{if(zu(wr)&1){if(e.buttons>=0){switch(e.buttons){case 0:Hr&=-129;break;case 16:Hr|=128;break;case 1:Hr&=-17;break;case 17:Hr|=16}Ur|=Hr&128?4:0}else{if(e.x>=0&&e.x<=1){let[t,n]=Nr();zr=Math.round((n-t)*e.x+t),Ur|=2}if(e.y>=0&&e.y<=1){let[t,n]=Pr();Br=Math.round((n-t)*e.y+t),Ur|=2}}}},ni=0,ri=``,ii=0,ai=0,oi=()=>({mousex:zr,mousey:Br,clampidx:Vr,bstatus:Hr,istatus:Ur,lastbstatus:Wr,lastmousex:Gr,lastmousey:Kr,tmpmousex:qr,tmpmousey:Jr,servestatus:Yr,command:Xr,basicPos:ni,basicString:ri,CSWHSave:ii,CSWLSave:ai}),si=e=>{({mousex:zr,mousey:Br,clampidx:Vr,bstatus:Hr,istatus:Ur,lastbstatus:Wr,lastmousex:Gr,lastmousey:Kr,tmpmousex:qr,tmpmousey:Jr,servestatus:Yr,command:Xr,basicPos:ni,basicString:ri,CSWHSave:ii,CSWLSave:ai}=e),N_(zu(wr)!==0),Zf(Zr,Yr!==0)},ci=()=>{let e=192+Zr;j(55,!1)===e&&j(54,!1)===0?ui():j(57,!1)===e&&j(56,!1)===0&&li()},li=()=>{if(ni===0){let e=192+Zr;ii=j(55,!1),ai=j(54,!1),M(55,e),M(54,3);let t=(Hr&128)!=(Wr&128),n=0;n=Hr&128?t?2:1:t?3:4,j(49152)&128&&(n=-n),Wr=Hr,ri=zr.toString()+`,`+Br.toString()+`,`+n.toString()}ni>=ri.length?(P.Accum=141,ni=0,M(55,ii),M(54,ai)):(P.Accum=ri.charCodeAt(ni)|128,ni++)},ui=()=>{switch(P.Accum){case 128:console.log(`mouse off`),Lr(0);break;case 129:console.log(`mouse on`),Lr(1)}},di=(e,t)=>{if(e>=49408)return-1;let n=t<0,r={CLOCK:0,LOWX:1,HIGHX:2,LOWY:3,HIGHY:4,STATUS:5,MODE:6,CLAMP:7,CLOCKMAGIC:8,COMMAND:10},i={INIT:0,READ:1,CLEAR:2,GCLAMP:3,SERVE:4,HOME:5,CLAMPX:6,CLAMPY:7,POS:8};switch(e&15){case r.LOWX:if(n)return zr&255;qr=qr&65280|t,qr&=65535;break;case r.HIGHX:if(n)return zr>>8&255;qr=t<<8|qr&255,qr&=65535;break;case r.LOWY:if(n)return Br&255;Jr=Jr&65280|t,Jr&=65535;break;case r.HIGHY:if(n)return Br>>8&255;Jr=t<<8|Jr&255,Jr&=65535;break;case r.STATUS:return Hr;case r.MODE:if(n)return zu(wr);Lr(t);break;case r.CLAMP:if(n){let[e,t]=Nr(),[n,r]=Pr();switch(Vr){case 0:return e>>8&255;case 1:return n>>8&255;case 2:return e&255;case 3:return n&255;case 4:return t>>8&255;case 5:return r>>8&255;case 6:return t&255;case 7:return r&255;default:return console.log(`AppleMouse: invalid clamp index: `+Vr),0}}Vr=78-t;break;case r.CLOCK:case r.CLOCKMAGIC:return console.log(`clock registers not implemented: C080, C088`),0;case r.COMMAND:if(n)return Xr;switch(Xr=t,t){case i.INIT:zr=0,Br=0,Gr=0,Kr=0,Fr(0,1023),Ir(0,1023),Hr=0,Ur=0;break;case i.READ:Ur=0,Hr&=-112,Hr|=Wr>>1&64,Hr|=Wr>>4&1,Wr=Hr,(Gr!==zr||Kr!==Br)&&(Hr|=32,Gr=zr,Kr=Br);break;case i.CLEAR:console.log(`cmd.clear`),zr=0,Br=0,Gr=0,Kr=0;break;case i.SERVE:Hr&=-15,Hr|=Yr,Yr=0,Zf(Zr,!1);break;case i.HOME:{let[e]=Nr(),[t]=Pr();zr=e,Br=t}break;case i.CLAMPX:{let e=qr>32767?qr-65536:qr,t=Jr;Fr(e,t),console.log(e+` -> `+t)}break;case i.CLAMPY:{let e=qr>32767?qr-65536:qr,t=Jr;Ir(e,t),console.log(e+` -> `+t)}break;case i.GCLAMP:console.log(`cmd.getclamp`);break;case i.POS:zr=qr,Br=Jr}break;default:console.log(`AppleMouse unknown IO addr`,e.toString(16))}return t},fi={RX_FULL:1,TX_EMPTY:2,DCD:4,CTS:8,FE:16,OVRN:32,PE:64,IRQ:128},pi={COUNTER_DIV:3,WORD_SEL:28,TX_RTS:96,RX_INT_ENABLE:128},mi={DIV01:0,DIV16:1,DIV64:2,RESET:3},hi={RTS_NO_INT:0,RTS_TX_INT:32,RTS_CLEAR:64,RTS_BREAK:96};var gi=class{update(e){(this._status&fi.TX_EMPTY)===0&&(this._outDelay+=e,this._outDelay>320&&(this._outDelay=0,this._status|=fi.TX_EMPTY,(this._control&pi.TX_RTS)===hi.RTS_TX_INT&&this.irq(!0)))}buffer(e){for(let t=0;t<e.length;t++)this._receiveBuffer.push(e[t]);let t=this._receiveBuffer.length-16;t=t<0?0:t;for(let e=0;e<t;e++)this._receiveBuffer.shift(),this._status|=fi.OVRN;this._status|=fi.RX_FULL,this._control&pi.RX_INT_ENABLE&&this.irq(!0)}set data(e){let t=(/* @__PURE__ */ new Uint8Array(1)).fill(e);this._extFuncs.sendData(t),this._status&=~fi.TX_EMPTY,this._outCount++}get data(){return this._receiveBuffer.length&&(this._lastRead=this._receiveBuffer.shift()),this._status&=~(fi.DCD|fi.FE|fi.OVRN|fi.PE),this._receiveBuffer.length?(this._status|=fi.RX_FULL,this._control&pi.RX_INT_ENABLE&&this.irq(!0)):(this._status&=~fi.RX_FULL,this.irq(!1)),this._lastRead}set control(e){this._control,this._control=e,(this._control&pi.COUNTER_DIV)===mi.RESET?this.reset():(this._control&pi.TX_RTS)==hi.RTS_TX_INT&&(this._status&=~fi.TX_EMPTY),this._status&fi.RX_FULL&&this._control&pi.RX_INT_ENABLE&&this.irq(!0)}get status(){let e=this._status;return this._status&fi.IRQ&&this.irq(!1),e}irq(e){e?this._status|=fi.IRQ:this._status&=~fi.IRQ,this._extFuncs.interrupt(e)}reset(){this._control=0,this._status=fi.TX_EMPTY|fi.DCD,this.irq(!1),this._receiveBuffer=[],this._outCount=0,this._outDelay=0}constructor(e){this._extFuncs=e,this._lastRead=0,this._control=0,this._status=0,this._receiveBuffer=[],this._outCount=0,this._outDelay=0,this.reset()}};let _i={OUTPUT_ENABLE:128,IRQ_ENABLE:64,COUNTER_MODE:56,BIT8_MODE:4,INTERNAL_CLOCK:2,SPECIAL:1},vi={TIMER1_IRQ:1,TIMER2_IRQ:2,TIMER3_IRQ:4,ANY_IRQ:128},yi=(e,t)=>{let n=``;if(t&_i.OUTPUT_ENABLE?n+=`OE   `:n+=`/OE  `,t&_i.IRQ_ENABLE?n+=`IRQ  `:n+=`/IRQ `,t&_i.BIT8_MODE?n+=`D8BIT `:n+=`16BIT `,t&_i.INTERNAL_CLOCK?n+=`ICLK `:n+=`ECLK `,t&_i.SPECIAL)switch(e){case 0:n+=`RST  `;break;case 1:n+=`WR0  `;break;case 2:n+=`DIV8 `}else switch(e){case 0:n+=`RUN  `;break;case 1:n+=`WR2  `;break;case 2:n+=`DIV1 `}switch(n+=`-> `,t&_i.COUNTER_MODE){case 0:n+=`CONTINUOUS0`;break;case 8:n+=`FREQUENCY_CMP0`;break;case 16:n+=`CONTINUOUS1`;break;case 24:n+=`PULSE_WIDTH_CMP0`;break;case 32:n+=`SINGLE_SHOT0`;break;case 40:n+=`FREQUENCY_CMP1`;break;case 48:n+=`SINGLE_SHOT1`;break;case 56:n+=`PULSE_WIDTH_CMP1`}return n};var bi=class{decrement(e){return this._enabled?(this._count-=e,this._count<0&&(this._count=65535,this._enabled=!1,!0)):!1}get count(){return this._count}set control(e){this._control=e}get control(){return this._control}set latch(e){switch(this._latch=e,this._control&_i.COUNTER_MODE){case 0:case 32:this.reload()}}get latch(){return this._latch}reload(){this._count=this._latch,this._enabled=!0}reset(){this._latch=65535,this._control=0,this._enabled=!0,this.reload()}constructor(){this._latch=65535,this._count=65535,this._control=0,this._enabled=!0}},xi=class{status(){return this._statusRead=this._status&7,this._status}timerControl(e,t){e===0&&(e=this._timer[1].control&_i.SPECIAL?0:2);let n=this._timer[e].control;if(this._timer[e].control=t,n!=t&&(t&_i.IRQ_ENABLE?this._irqMask|=1<<e:this._irqMask&=~(1<<e),e==0))switch((n&_i.SPECIAL)<<1|t&_i.SPECIAL){case 0:case 3:break;case 1:case 2:this._timer[0].reload(),this._timer[1].reload(),this._timer[2].reload(),this.irq(0,!1),this.irq(1,!1),this.irq(2,!1)}}timerLSBw(e,t){let n=this._timer[0].control&_i.SPECIAL,r=!1;switch(this._timer[e].control&_i.COUNTER_MODE){case 16:case 48:r=!0}let i=this._msb*256+t;this._timer[e].latch=i,(n||r)&&this._timer[e].reload(),this.irq(e,!1)}timerLSBr(e){return this._lsb}timerMSBw(e,t){this._msb=t}timerMSBr(e){let t=this._timer[0].control&_i.SPECIAL?this._timer[e].latch:this._timer[e].count;return this._lsb=t&255,this._statusRead&1<<e&&(this._statusRead&=~(1<<e),this.irq(e,!1)),t>>8&255}update(e){let t=this._timer[0].control&_i.SPECIAL;if(this._debugStatus&&(this._debugStatusCount++,this._debugStatusCount>1020300&&(this._debugStatusCount=0,this.printStatus())),!t){this._div8+=e;let t=!1;for(let n=0;n<3;n++){let r=e;if(n==2&&this._timer[2].control&_i.SPECIAL){if(this._div8>8)r=Math.floor(this._div8/8),this._div8%=8;else continue}if(t=this._timer[n].decrement(r),t)switch(this.irq(n,!0),this._timer[n].control&_i.COUNTER_MODE){case 0:case 16:this._timer[n].reload()}}}}irq(e,t){let n=1<<e;t?this._status|=n:this._status&=~n,this._status&this._irqMask?(this._status|=vi.ANY_IRQ,this._statusRead&=~n,this._interrupt(!0)):(this._status&=~vi.ANY_IRQ,this._interrupt(!1))}printStatus(){console.log(`Status : `+this._status.toString(16)),console.log(`IRQMask: `+this._irqMask.toString(16));for(let e=0;e<3;e++)console.log(`[`+e+`]: `+yi(e,this._timer[e].control)+` : `+this._timer[e].latch+` : `+this._timer[e].count)}reset(){this._timer.forEach(e=>{e.reset()}),this._status=0,this._irqMask=0,this.irq(0,!1),this.irq(1,!1),this.irq(2,!1),this._timer[0].control=_i.SPECIAL}constructor(e){this._interrupt=e,this._status=0,this._irqMask=0,this._statusRead=0,this._timer=[new bi,new bi,new bi],this._msb=this._lsb=0,this._div8=0,this._debugStatus=!1,this._debugStatusCount=0,this.reset()}};let Si=2,Ci,wi,Ti=0,Ei=e=>{if(Ti){let e=P.cycleCount-Ti;Ci.update(e),wi.update(e)}Ti=P.cycleCount},Di=e=>{Zf(Si,e)},Oi=e=>{wi&&wi.buffer(e)},ki=(e=!0,t=2)=>{e&&(Si=t,Ci=new xi(Di),wi=new gi({sendData:I_,interrupt:Di}),ju(Si,ji),tp(Ei,Si))},Ai=()=>{Ci&&(Ci.reset(),wi.reset())},ji=(e,t=-1)=>{if(e>=49408)return-1;let n={TCONTROL1:0,TCONTROL2:1,T1MSB:2,T1LSB:3,T2MSB:4,T2LSB:5,T3MSB:6,T3LSB:7,ACIASTATCTRL:8,ACIADATA:9,SDMIDICTRL:12,SDMIDIDATA:13,DRUMSET:14,DRUMCLEAR:15},r=-1;switch(e&15){case n.SDMIDIDATA:case n.ACIADATA:t>=0?wi.data=t:r=wi.data;break;case n.SDMIDICTRL:case n.ACIASTATCTRL:t>=0?wi.control=t:r=wi.status;break;case n.TCONTROL1:t>=0?Ci.timerControl(0,t):r=0;break;case n.TCONTROL2:t>=0?Ci.timerControl(1,t):r=Ci.status();break;case n.T1MSB:t>=0?Ci.timerMSBw(0,t):r=Ci.timerMSBr(0);break;case n.T1LSB:t>=0?Ci.timerLSBw(0,t):r=Ci.timerLSBr(0);break;case n.T2MSB:t>=0?Ci.timerMSBw(1,t):r=Ci.timerMSBr(1);break;case n.T2LSB:t>=0?Ci.timerLSBw(1,t):r=Ci.timerLSBr(1);break;case n.T3MSB:t>=0?Ci.timerMSBw(2,t):r=Ci.timerMSBr(2);break;case n.T3LSB:t>=0?Ci.timerLSBw(2,t):r=Ci.timerLSBr(2);break;case n.DRUMSET:case n.DRUMCLEAR:break;default:console.log(`PASSPORT unknown IO`,(e&15).toString(16))}return r},Mi=new Uint8Array([173,123,7,41,248,201,48,240,33,169,48,141,123,7,141,251,7,169,0,141,251,6,32,97,201,162,0,138,141,176,192,189,161,200,141,177,192,232,224,16,208,241,141,89,192,96,173,251,7,41,8,240,9,32,147,254,32,34,252,32,137,254,104,168,104,170,104,96,32,209,200,230,78,208,2,230,79,173,0,192,16,245,32,92,200,144,240,44,16,192,24,96,201,139,208,2,169,219,201,129,208,10,173,251,7,73,64,141,251,7,176,231,72,173,251,7,10,10,104,144,31,201,176,144,27,44,99,192,48,20,201,176,240,14,201,192,208,2,169,208,201,219,144,8,41,207,208,4,169,221,9,32,72,41,127,141,123,6,104,56,96,123,80,94,41,27,8,24,25,0,8,224,8,0,0,0,0,141,123,6,165,37,205,251,5,240,6,141,251,5,32,4,202,165,36,205,123,5,144,3,141,123,5,173,123,6,32,137,202,169,15,141,176,192,173,123,5,201,80,176,19,109,123,4,141,177,192,169,14,141,176,192,169,0,109,251,4,141,177,192,96,73,192,201,8,176,29,168,169,201,72,185,242,203,72,96,234,172,123,5,169,160,32,113,202,200,192,80,144,248,96,169,52,141,123,7,96,169,50,208,248,160,192,162,128,202,208,253,173,48,192,136,208,245,96,172,123,5,192,80,144,5,72,32,176,201,104,172,123,5,32,113,202,238,123,5,44,120,4,16,7,173,123,5,201,80,176,104,96,172,123,5,173,251,5,72,32,7,202,32,4,201,160,0,104,105,0,201,24,144,240,176,35,32,103,201,152,240,232,169,0,141,123,5,141,251,5,168,240,18,206,123,5,16,157,169,79,141,123,5,173,251,5,240,147,206,251,5,76,4,202,169,48,141,123,7,104,9,128,201,177,208,103,169,8,141,88,192,208,91,201,178,208,81,169,254,45,251,7,141,251,7,96,141,123,6,78,120,4,76,203,200,32,39,202,238,251,5,173,251,5,201,24,144,74,206,251,5,173,251,6,105,4,41,127,141,251,6,32,18,202,169,13,141,176,192,173,123,4,141,177,192,169,12,141,176,192,173,251,4,141,177,192,169,23,32,7,202,160,0,32,4,201,176,149,201,179,208,14,169,1,13,251,7,208,169,201,176,208,156,76,9,200,76,39,201,173,251,5,141,248,4,10,10,109,248,4,109,251,6,72,74,74,74,74,141,251,4,104,10,10,10,10,141,123,4,96,201,13,208,6,169,0,141,123,5,96,9,128,201,160,176,206,201,135,144,8,168,169,201,72,185,185,201,72,96,24,113,19,178,72,96,175,157,242,19,19,19,19,19,19,19,19,19,102,14,19,56,0,20,123,24,152,109,123,4,72,169,0,109,251,4,72,10,41,12,170,189,176,192,104,74,104,170,96,10,72,173,251,7,74,104,106,72,32,89,202,104,176,5,157,0,204,144,3,157,0,205,96,72,169,247,32,160,201,141,89,192,173,123,7,41,7,208,4,104,76,35,202,41,4,240,3,76,135,201,104,56,233,32,41,127,72,206,123,7,173,123,7,41,3,208,21,104,201,24,176,3,141,251,5,173,248,5,201,80,176,3,141,123,5,76,4,202,104,141,248,5,96,173,0,192,201,147,208,15,44,16,192,173,0,192,16,251,201,131,240,3,44,16,192,96,168,185,49,203,32,241,200,32,68,200,201,206,176,8,201,201,144,4,201,204,208,234,76,241,200,234,44,203,255,112,49,56,144,24,184,80,43,1,130,17,20,28,34,76,0,200,32,68,200,41,127,162,0,96,32,167,201,162,0,96,201,0,240,9,173,0,192,10,144,3,32,92,200,162,0,96,145,40,56,184,141,255,207,72,133,53,138,72,152,72,165,53,134,53,162,195,142,120,4,72,80,16,169,50,133,56,134,57,169,7,133,54,134,55,32,0,200,24,144,111,104,164,53,240,31,136,173,120,6,201,136,240,23,217,0,2,240,18,73,32,217,0,2,208,59,173,120,6,153,0,2,176,3,32,237,202,169,128,32,245,201,32,68,200,201,155,240,241,201,141,208,5,72,32,1,201,104,201,149,208,18,172,123,5,32,89,202,176,5,189,0,204,144,3,189,0,205,9,128,141,120,6,208,8,32,68,200,160,0,140,120,6,186,232,232,232,157,0,1,169,0,133,36,173,251,5,133,37,76,46,200,104,172,251,7,16,8,172,120,6,192,224,144,1,152,32,177,200,32,207,202,169,127,32,160,201,173,123,5,233,71,144,212,105,31,24,144,209,96,56,113,178,123,0,72,102,196,194,193,255,195,234]),_=new class{constructor(e=3){this.enabled=!1,this.slot=3,this.active=!1,this.vram=/* @__PURE__ */ new Uint8Array(2048),this.vramBank=0,this.crtcAddress=0,this.crtcRegs=/* @__PURE__ */ new Uint8Array(18),this.cursorCol=0,this.cursorRow=0,this.inverse=!1,this.rom=/* @__PURE__ */ new Uint8Array(2048),this.slot=e,this.initRom(),this.reset()}reset(){this.active=!1,this.vram.fill(160),this.vramBank=0,this.crtcAddress=0,this.crtcRegs.fill(0),this.crtcRegs[0]=123,this.crtcRegs[1]=80,this.crtcRegs[2]=98,this.crtcRegs[3]=41,this.crtcRegs[4]=27,this.crtcRegs[5]=8,this.crtcRegs[6]=24,this.crtcRegs[7]=25,this.crtcRegs[9]=8,this.crtcRegs[10]=192,this.crtcRegs[11]=8,this.crtcRegs[14]=0,this.crtcRegs[15]=0,this.cursorCol=0,this.cursorRow=0,this.inverse=!1}initRom(){this.rom.fill(234),this.rom.set(Mi)}getDriver(){let e=/* @__PURE__ */ new Uint8Array(256);return e.set(this.rom.subarray(768,1024)),e}readIO(e){if(e<49328||e>49343)return 0;let t=e&15;return this.vramBank=t>>2&3,t===0?this.crtcAddress:t===1&&this.crtcRegs[this.crtcAddress]||0}writeIO(e,t){let n=e&15;if(this.active=!0,this.vramBank=n>>2&3,n===0)this.crtcAddress=t&31;else if(n===1){if(this.crtcAddress<18&&(this.crtcRegs[this.crtcAddress]=t),this.crtcAddress===14){let e=this.crtcRegs[15],n=(t&7)<<8|e;this.cursorRow=Math.min(23,Math.floor(n/80)),this.cursorCol=Math.min(79,n%80)}else if(this.crtcAddress===15){let e=(this.crtcRegs[14]&7)<<8|t;this.cursorRow=Math.min(23,Math.floor(e/80)),this.cursorCol=Math.min(79,e%80)}}else n===2&&this.handleCharOutput(t)}readMemory(e){if(e>=49920&&e<=50175)return this.rom[e-49152];if(e>=51200&&e<=52223)return this.rom[e-51200];if(e>=52224&&e<=52735){let t=this.vramBank*512+(e-52224);return this.vram[t&2047]}return 0}writeMemory(e,t){if(e>=52224&&e<=52735){this.active=!0;let n=this.vramBank*512+(e-52224);this.vram[n&2047]=t&255}}handleCharOutput(e){this.active=!0;let t=e&127;if(t===13||t===141)this.cursorCol=0,this.cursorRow++,this.cursorRow>=24&&(this.scrollUp(),this.cursorRow=23);else if(t===10||t===138)this.cursorRow++,this.cursorRow>=24&&(this.scrollUp(),this.cursorRow=23);else if(t===8||t===136)this.cursorCol>0&&this.cursorCol--;else if(t===12||t===140||t===26||t===154)this.clearScreen();else if(t>=32&&t<=126){let e=this.cursorRow*80+this.cursorCol;e<1920&&(this.vram[e]=this.inverse?t&63:t|128),this.cursorCol++,this.cursorCol>=80&&(this.cursorCol=0,this.cursorRow++,this.cursorRow>=24&&(this.scrollUp(),this.cursorRow=23))}let n=this.cursorRow*80+this.cursorCol;this.crtcRegs[14]=n>>8&7,this.crtcRegs[15]=n&255}clearScreen(){this.vram.fill(160),this.cursorCol=0,this.cursorRow=0,this.crtcRegs[14]=0,this.crtcRegs[15]=0}scrollUp(){this.vram.copyWithin(0,80,1920),this.vram.fill(160,1840,1920)}getTextPage(){let e=/* @__PURE__ */ new Uint8Array(1920),t=((this.crtcRegs[12]&7)<<8|this.crtcRegs[13])%2048,n=((this.crtcRegs[14]&7)<<8|this.crtcRegs[15])%2048;for(let r=0;r<24;r++){let i=(t+r*80)%2048;for(let t=0;t<80;t++){let a=(i+t)%2048,o=this.vram[a],s=r*80+t,c=o&127;e[s]=a===n?c:c>=32?c|128:160}}return e}}(3),Ni=()=>{_.enabled=!0,Nu(3,_.getDriver()),ju(3,(e,t=-1)=>e<49328||e>49343?-1:t>=0?(_.writeIO(e,t),-1):_.readIO(e))},Pi=()=>{_.enabled=!1},v=new class{constructor(e=3){this.enabled=!1,this.slot=3,this.newVideo=0,this.rom=/* @__PURE__ */ new Uint8Array(256),this.slot=e,this.initRom(),this.reset()}reset(){this.newVideo=0}get active(){return this.enabled&&!!(this.newVideo&128)}get isMonochrome(){return!!(this.newVideo&32)}get isLinear(){return!!(this.newVideo&64)}initRom(){this.rom.fill(96),this.rom[0]=36,this.rom[1]=234,this.rom[2]=76,this.rom[3]=88,this.rom[4]=255}readMemory(e){let t=e&255;return this.rom[t]}readIO(e){let t=e&15;return this.rom[t]}readSoftSwitch(){return this.newVideo}writeSoftSwitch(e){this.newVideo=e&255}extractShrBuffer(e,t){let n=t+8192;return e.slice(n,n+32768)}decodeShrTo560x384(e,t){if(t.fill(0),e.length<32768)return;let n=/* @__PURE__ */ new Uint8Array(256),r=/* @__PURE__ */ new Uint8Array(256),i=/* @__PURE__ */ new Uint8Array(256);for(let t=0;t<16;t++){let a=32256+t*32;for(let o=0;o<16;o++){let s=t<<4|o,c=e[a+o*2]|e[a+o*2+1]<<8;n[s]=(c>>8&15)*17,r[s]=(c>>4&15)*17,i[s]=(c&15)*17}}for(let a=0;a<384;a++){let o=Math.min(199,Math.floor(a*200/384)),s=o*160,c=e[32e3+o],l=(c&15)<<4,u=!!(c&128),d=a*560*4;if(u)for(let a=0;a<560;a++){let o=Math.min(639,Math.floor(a*640/560)),c=e[s+(o>>2)]>>(3-(o&3))*2&3,u=l|o%4*4+c,f=d+a*4;t[f]=n[u],t[f+1]=r[u],t[f+2]=i[u],t[f+3]=255}else for(let a=0;a<560;a++){let o=Math.min(319,Math.floor(a*320/560)),c=e[s+(o>>1)],u=l|(o&1?c&15:c>>4&15),f=d+a*4;t[f]=n[u],t[f+1]=r[u],t[f+2]=i[u],t[f+3]=255}}}}(3),Fi=(e=!0,t=4)=>{e&&(ju(t,wa),tp(ha,t),Ft(t,`mockingboard`,()=>({data:Array.from({length:256},(e,n)=>k(t,n)),prevCycleCount:pa[t]}),e=>ma(t,e)))},Ii=[0,128],Li=[1,129],Ri=[2,130],zi=[3,131],Bi=[4,132],Vi=[5,133],Hi=[6,134],Ui=[7,135],Wi=[8,136],Gi=[9,137],Ki=[10,138],qi=[11,139],Ji=[12,140],Yi=[13,141],Xi=[14,142],Zi=[16,144],Qi=[17,145],$i=[18,146],ea=[19,147],ta=[32,160],na=(e=4)=>{for(let t=0;t<=255;t++)A(e,t,0);for(let t=0;t<=1;t++)ya(e,t)},ra=(e,t)=>!!(k(e,Xi[t])&64),ia=(e,t)=>!!(k(e,$i[t])&64),aa=(e,t)=>!!(k(e,ea[t])&64),oa=(e,t)=>!!(k(e,qi[t])&64),sa=(e,t)=>{A(e,Bi[t],k(e,Hi[t])),A(e,Vi[t],k(e,Ui[t]));let n=k(e,$i[t]);A(e,$i[t],n&-65)},ca=(e,t,n)=>{let r=k(e,Bi[t])-n;if(A(e,Bi[t],r),r<0){r=r%256+256,A(e,Bi[t],r);let n=k(e,Vi[t]);if(n--,A(e,Vi[t],n),n<0&&(n+=256,A(e,Vi[t],n),aa(e,t)&&(!ia(e,t)||oa(e,t)))){let n=k(e,$i[t]);A(e,$i[t],n|64);let r=k(e,Yi[t]);A(e,Yi[t],r|64),ra(e,t)&&xa(e,t,-1),oa(e,t)&&sa(e,t)}}},la=(e,t)=>!!(k(e,Xi[t])&32),ua=(e,t)=>!!(k(e,$i[t])&32),da=(e,t)=>!!(k(e,ea[t])&32),fa=(e,t,n)=>{if(k(e,qi[t])&32)return;let r=k(e,Wi[t])-n;if(A(e,Wi[t],r),r<0){r=r%256+256,A(e,Wi[t],r);let n=k(e,Gi[t]);if(n--,A(e,Gi[t],n),n<0&&(n+=256,A(e,Gi[t],n),da(e,t)&&!ua(e,t))){let n=k(e,$i[t]);A(e,$i[t],n|32);let r=k(e,Yi[t]);A(e,Yi[t],r|32),la(e,t)&&xa(e,t,-1)}}},pa=Array(8).fill(0),ma=(e,t)=>{pa[e]=t.prevCycleCount,t.data.forEach((t,n)=>A(e,n,t));for(let t=0;t<=1;t++)xa(e,t,-1),ya(e,t);let n=[0,1].some(t=>!!(k(e,Yi[t])&k(e,Xi[t])&127));Zf(e,n)},ha=e=>{let t=P.cycleCount-pa[e];for(let n=0;n<=1;n++)ca(e,n,t),fa(e,n,t);pa[e]=P.cycleCount},ga=(e,t)=>{let n=[];for(let r=0;r<=15;r++)n[r]=k(e,ta[t]+r);return n},_a=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),va=/* @__PURE__ */ new Map,ya=(e,t)=>{let n=ga(e,t),r=`${e}:${t}`,i=va.get(r);i&&_a(n,i)||(va.set(r,n),P_({slot:e,chip:t,params:n}))},ba=(e,t)=>{switch(k(e,Ii[t])&7){case 0:for(let n=0;n<=15;n++)A(e,ta[t]+n,0);ya(e,t);break;case 7:A(e,Qi[t],k(e,Li[t]));break;case 6:{let n=k(e,Qi[t]),r=k(e,Li[t]);n>=0&&n<=15&&(A(e,ta[t]+n,r),ya(e,t));break}}},xa=(e,t,n)=>{let r=k(e,Yi[t]);n>=0&&(r&=127-(n&127));let i=k(e,Xi[t]),a=!!(r&i&127);a?r|=128:r&=127,A(e,Yi[t],r),Zf(e,a)},Sa=(e,t,n)=>{let r=k(e,Xi[t]);n>=0&&(n&=255,n&128?r|=n:r&=255-n),r|=128,A(e,Xi[t],r),xa(e,t,-1)},Ca=1e3,wa=(e,t=-1)=>{if(e<49408)return-1;let n=(e&3840)>>8,r=e&255;if(Ca<500){Ca++;let i=k(n,r);Iu(n,e,i,t)}let i=r&128?1:0;switch(r){case Ii[i]:t>=0&&(A(n,Ii[i],t),ba(n,i));break;case Li[i]:case Ri[i]:case zi[i]:case Ki[i]:case qi[i]:case Ji[i]:A(n,r,t);break;case Bi[i]:t>=0&&A(n,Hi[i],t),xa(n,i,64);break;case Vi[i]:if(t>=0){A(n,Ui[i],t),sa(n,i);let e=k(n,ea[i]);A(n,ea[i],e|64),xa(n,i,64)}break;case Hi[i]:t>=0&&(A(n,r,t),xa(n,i,64));break;case Ui[i]:t>=0&&A(n,r,t);break;case Wi[i]:t>=0&&A(n,Zi[i],t),xa(n,i,32);break;case Gi[i]:if(t>=0){A(n,Gi[i],t),A(n,Wi[i],k(n,Zi[i]));let e=k(n,$i[i]);A(n,$i[i],e&-33);let r=k(n,ea[i]);A(n,ea[i],r|32),xa(n,i,32)}break;case Yi[i]:t>=0&&xa(n,i,t);break;case Xi[i]:Sa(n,i,t)}return-1},Ta=e=>{if(e>=49152)return{space:`system`};let t=O[e>>>8]+(e&255);return t<65536?{space:`main`}:t>=98048&&t<98048+(Bl+1)*65536?{space:`aux`,auxBank:Math.floor((t-n)/65536)}:{space:`system`}},Ea=(e,t,n,r)=>{let i=[];for(let a=e;a<e+t;a++){let e=n===`active`?Ta(a):n===`aux`?{space:n,auxBank:r}:{space:n},t=i.at(-1);t&&t.address+t.length===a&&t.space===e.space&&t.auxBank===e.auxBank?t.length++:i.push({address:a,length:1,...e})}return i},Da=e=>{let{address:t,length:n,space:r}=e;if(!Number.isInteger(t)||t<0||t>65535)throw Error(`Memory address must be between $0000 and $FFFF`);if(!Number.isInteger(n)||n<1||t+n>65536)throw Error(`Memory range must fit within $0000-$FFFF`);if(![`active`,`main`,`aux`].includes(r))throw Error(`Unknown memory space`);if(e.auxBank!==void 0&&r!==`aux`)throw Error(`Auxiliary bank is valid only for auxiliary memory`);if(r!==`active`&&t+n>49152)throw Error(`Physical memory range must fit within $0000-$BFFF`);let i=ql(),a=e.auxBank??i;if(r===`aux`){if(!vu())throw Error(`Auxiliary memory is not configured`);if(!Number.isInteger(a)||a<0||a>Bl)throw Error(`Auxiliary bank must be between 0 and ${Bl}`)}return{address:t,length:n,space:r,requestedAuxBank:e.auxBank??null,auxBank:a}},Oa=e=>{let{address:t,length:r,space:i,requestedAuxBank:a,auxBank:o}=Da(e),s;if(i===`active`){s=new Uint8Array(r);for(let e=0;e<r;e++){let n=t+e,r=O[n>>>8]+(n&255);s[e]=D[r]}}else{let e=i===`main`?t:n+o*65536+t;s=D.slice(e,e+r)}let c=Ea(t,r,i,o);return{address:t,length:r,requestedSpace:i,requestedAuxBank:a,effectiveAuxBank:c.some(e=>e.space===`aux`)?o:null,effectiveSegments:c,mapping:{RAMRD:E.AUXRAMREAD.isSet,RAMWRT:E.AUXRAMWRITE.isSet,ALTZP:E.ALTZP.isSet,"80STORE":E.STORE80.isSet,PAGE2:E.PAGE2.isSet,HIRES:E.HIRES.isSet},bytes:s}},ka=e=>{let t=e?.bytes;if(!Array.isArray(t)||t.length<1||t.length>32||t.some(e=>!Number.isInteger(e)||e<0||e>255))throw Error(`Memory predicate must contain 1 to 32 byte values`);let r=e.mask??t.map(()=>255);if(!Array.isArray(r)||r.length!==t.length||r.some(e=>!Number.isInteger(e)||e<0||e>255))throw Error(`Memory predicate mask must match the byte pattern`);let i=Da({address:e.address,length:t.length,space:e.space,auxBank:e.auxBank}),a=t.flatMap((e,t)=>r[t]===0?[]:[{index:t,mask:r[t],expected:e&r[t]}]),o=i.space===`main`?i.address:i.space===`aux`?n+i.auxBank*65536+i.address:null,s=e=>{let t=i.address+e;return D[o===null?O[t>>>8]+(t&255):o+e]};return Object.assign(()=>{for(let e of a)if((s(e.index)&e.mask)!==e.expected)return!1;return!0},{read:()=>t.map((e,t)=>s(t))})},Aa=e=>{let{bytes:t,maxMatches:n=32}=e;if(!Array.isArray(t)||t.length<1||t.length>32||t.some(e=>!Number.isInteger(e)||e<0||e>255))throw Error(`Memory pattern must contain 1 to 32 byte values`);if(!Number.isInteger(n)||n<1||n>64)throw Error(`Maximum matches must be between 1 and 64`);let{bytes:r,...i}=Oa(e),a=[],o=0;for(let i=0;i+t.length<=r.length;i++)t.every((e,t)=>r[i+t]===e)&&(o++,a.length<n&&a.push(e.address+i));return{...i,matches:a,totalMatchCount:o,truncated:o>a.length}},ja=e=>{let t=e&&`all`in e?e.all:[e];if(!Array.isArray(t)||t.length<1||t.length>8||t.some(e=>!e||`all`in e)||e&&`all`in e&&Object.keys(e).length!==1)throw Error(`Memory condition all must contain 1 to 8 non-nested predicates`);let n=t.map(ka);return{matches:()=>n.every(e=>e()),read:()=>n.map(e=>e.read())}},Ma=null,Na=null,Pa=(e,t,n)=>({outcome:t,completedPhases:e.phase,failurePhase:t===`completed`?null:e.phase,keyDeliveries:e.keyDeliveries,cyclesElapsed:Math.max(0,n-e.startCycles),...t===`timeout`?{timeout:e.timeout}:{},...t===`condition_triggered`?{stopCondition:e.stopCondition}:{},...e.stopConditions.length?{stopConditionsArmed:e.stopConditions.length}:{}}),Fa=e=>{if(e.startExecution!==void 0&&typeof e.startExecution!=`boolean`)throw Error(`Conditional input startExecution must be boolean`);if(!Array.isArray(e.phases)||e.phases.length<1||e.phases.length>16)throw Error(`Conditional input sequence must contain 1 to 16 phases`);if(!Number.isInteger(e.timeoutMs)||e.timeoutMs<1||e.timeoutMs>12e4)throw Error(`Conditional input timeout must be between 1 and 120000 milliseconds`);let t=0,n=e.phases.map(e=>{if(typeof e?.keys!=`string`||Array.from(e.keys).some(e=>{let t=e.charCodeAt(0);return e.length!==1||t<1||t>255}))throw Error(`Each phase must contain valid Apple II keys`);let n=Array.from(e.keys).length;if(n<1||n>32)throw Error(`Each phase must contain 1 to 32 keys`);return t+=n,{condition:e.when===void 0?null:ja(e.when),keys:e.keys}});if(t>64)throw Error(`Conditional input sequence cannot contain more than 64 keys`);let r=e.stopConditions===void 0?[]:e.stopConditions;if(!Array.isArray(r)||r.length>8||r.some(e=>typeof e?.name!=`string`||!/^[A-Za-z0-9_-]{1,64}$/.test(e.name))||new Set(r.map(e=>e.name)).size!==r.length)throw Error(`stopConditions must contain at most 8 uniquely named conditions (1 to 64 letters, digits, _ or -)`);let i=r.map(e=>({name:e.name,condition:ja(e.when)}));return{phases:n,finalCondition:ja(e.final),stopConditions:i}},Ia=()=>Ma!==null,La=(e,t)=>{let n=Fa(e);return Ma||Zc()?Promise.resolve({outcome:`input_busy`,completedPhases:0,failurePhase:0,keyDeliveries:[],cyclesElapsed:0}):new Promise(r=>{Ma={...n,phase:0,keyInFlight:!1,keyDeliveries:[],deadline:performance.now()+e.timeoutMs,startCycles:t,resolve:r}})},Ra=()=>{let e=Ma;if(!e||Na)return Na;let t=e.stopConditions.find(e=>e.condition.matches());return t&&(e.stopCondition={name:t.name,matchedBytes:t.condition.read()},Na=`condition_triggered`),Na},za=()=>{let e=Ma;if(!e||Na||e.keyInFlight)return Na;if(performance.now()>=e.deadline)return e.timeout={waitingFor:`condition`,actualBytes:(e.phase<e.phases.length?e.phases[e.phase].condition:e.finalCondition)?.read()??[]},Na=`timeout`,Na;if(e.phase===e.phases.length)return e.finalCondition.matches()&&(Na=`completed`),Na;let t=e.phases[e.phase];if(t.condition&&!t.condition.matches())return null;let n=t.condition?P.cycleCount:null,r=t.condition?.read()??[],i=[];e.keyInFlight=!0;let a=Math.max(1,Math.ceil(e.deadline-performance.now()));return el({keys:t.keys,timeoutMs:a},a=>{Ma===e&&(e.keyInFlight=!1,e.keyDeliveries.push({...a,phase:e.phase,predicateMatchCycle:n,matchedBytes:r,keyConsumptionCycles:i}),a.outcome===`timeout`&&(e.timeout={waitingFor:`key_consumption`,actualBytes:t.condition?.read()??[]}),a.outcome===`completed`?e.phase++:Na||=a.outcome===`timeout`?`timeout`:`cancelled`)},()=>i.push(P.cycleCount)).catch(()=>{Ma===e&&(e.keyInFlight=!1,Na??=`cancelled`)}),null},Ba=e=>!Ma||Na?!1:(Na=e,!0),Va=e=>{let t=Ma,n=Na;return!t||!n?!1:(Ma=null,Na=null,t.resolve(Pa(t,n,e)),!0)},Ha=(e,t)=>e+2+(t>127?t-256:t),Ua=(e,t)=>{if(t<0)return!1;let n=!1;switch(e){case`BCS`:n=!!(t&1);break;case`BCC`:n=!(t&1);break;case`BEQ`:n=!!(t&2);break;case`BNE`:n=!(t&2);break;case`BMI`:n=!!(t&128);break;case`BPL`:n=!(t&128);break;case`BVS`:n=!!(t&64);break;case`BVC`:n=!(t&64);break;case`BRA`:n=!0}return n},Wa=(e,t,n,r,i)=>{if(!t)return`${m(e,4)}: ???`;if(e>>8==192){let n=`---`;return e>=49168&&e<=49183&&(n=t.pcode>=128?`ON`:`OFF`),`${m(e,4)}: ${m(t.pcode)}        ${n}`}let a=``,o=`${m(t.pcode)}`,s=``,c=``;switch(t.bytes){case 1:o+=`      `;break;case 2:s=m(n),o+=` ${s}   `;break;case 3:s=m(n),c=m(r),o+=` ${s} ${c}`}let l=``;i>=0&&p(t.name)&&(l=Ua(t.name,i)?`  ✓`:`  ✗`);let u=p(t.name)?m(Ha(e,n),4):s;switch(t.mode){case d.IMPLIED:break;case d.IMM:a=` #$${s}`;break;case d.ZP_REL:a=` $${u}`;break;case d.ZP_X:a=` $${s},X`;break;case d.ZP_Y:a=` $${s},Y`;break;case d.ABS:a=` $${c}${s}`;break;case d.ABS_X:a=` $${c}${s},X`;break;case d.ABS_Y:a=` $${c}${s},Y`;break;case d.IND_X:a=` ($${c.trim()}${s},X)`;break;case d.IND_Y:a=` ($${s}),Y`;break;case d.IND:a=` ($${c.trim()}${s})`}return`${m(e,4)}: ${o}  ${t.name}${a}${l}`},Ga={numLines:1e4,collapseLoops:!0,ignoreRegisters:!1},Ka={numLines:Ga.numLines,collapseLoops:Ga.collapseLoops,ignoreRegisters:Ga.ignoreRegisters},qa=e=>{Ka.numLines=e.numLines,Ka.collapseLoops=e.collapseLoops,Ka.ignoreRegisters=e.ignoreRegisters},y=[],Ja=()=>{if(y.length<50)return;let e=Ka.ignoreRegisters?24:99,t=y[y.length-1].slice(10,e),n=y.length-2,r=Math.max(y.length-20,0),i=-1;for(;n>=r;){if(y[n].slice(10,e)===t){i=n;break}n--}let a=y.length-i-1;if(i===-1||y.length-2*a<0)return;for(let t=i-1;t>=i-a+1;t--)if(y[t].slice(10,e)!==y[t+a].slice(10,e))return;let o=y[i-a].indexOf(`repeated`),s=`******** ${a===1?`1 line repeated`:`${a} lines repeated`}`;if(Ka.ignoreRegisters)for(let t=i-a+1;t<i;t++){let n=y[t],r=y[t+a];y[t+a]=r.slice(0,e)+r.slice(e).split(``).map((t,r)=>t===n[e+r]?t:`*`).join(``)}if(i>=a&&o>0){y.splice(i-a+1,a);let e=parseInt(y[i-a].slice(o+9))+1;y[i-a]=`${s} ${e} times`}else y[i]=`${s} 1 time`,y.splice(i-a+1,a-1);for(let e=i-a+1;e<y.length;e++)y[e].startsWith(`    `)?y[e]=`      ..`+y[e].slice(8):y[e].startsWith(`  `)?y[e]=`    ....`+y[e].slice(8):y[e].startsWith(`..`)?y[e]=`  ......`+y[e].slice(8):y[e]=`........`+y[e].slice(8)},Ya=e=>{y.length>Ka.numLines&&(y=y.slice(y.length-Ka.numLines)),y.push(e),Ka.collapseLoops&&Ja()},Xa=()=>{y=[]},Za=()=>y,Qa=0,b=[],$a=null,eo=()=>Qa,to=()=>{let e=JSON.parse(JSON.stringify(P)),r=0,i=Array(256+256*(Bl+1)).fill(0);for(let e=0;e<256;e++){let t=e*256;D.subarray(t,t+256).some(e=>e!==255)&&(i[e]=1,r++)}for(let e=0;e<256*(Bl+1);e++){let t=n+e*256;D.subarray(t,t+256).some(e=>e!==255)&&(i[256+e]=1,r++)}let a=new Uint8Array(r*256);r=0;let o=0;i.forEach((e,t)=>{if(e){let e=(t<256?0:32512)+t*256,n=D.subarray(e,e+256);a.set(n,256*r),r++,o=t}});let s=D.subarray(t,65792);return{s6502:e,extraRamSize:64*(Bl+1),machineName:ls(),cardStates:It(),joystick:qe(),softSwitches:cs(),stackDump:Sd(),memvalid:i.slice(0,o+1).join(``),memC000:bt.Buffer.from(s).toString(`base64`),memory:bt.Buffer.from(a).toString(`base64`)}},no=(e,r,i=!0)=>{let a=JSON.parse(JSON.stringify(e.s6502));Pu();let o=e.machineName||`APPLE2EE`;Ns(o,!1,i),vs(),md(a);let s=e.softSwitches;for(let e in s){let t=e;try{E[t].isSet=s[e]}catch{}}v.enabled&&E.NEWVIDEO&&v.writeSoftSwitch(E.NEWVIDEO.isSet?128:0),`WRITEBSR1`in s&&(E.BSR_PREWRITE.isSet=!1,E.BSR_WRITE.isSet=s.WRITEBSR1||s.WRITEBSR2||s.RDWRBSR1||s.RDWRBSR2);let c=new Uint8Array(bt.Buffer.from(e.memory,`base64`));if(r<1){D.set(c.slice(0,65536)),D.set(c.slice(131072,163584),65536),D.set(c.slice(65536,131072),n);let e=(c.length-163584)/1024;e>0&&(hu(e+64),D.set(c.slice(163584),163584))}else if(r<2)hu(e.extraRamSize),D.set(c);else{let r=0;(typeof e.memvalid==`string`?e.memvalid.split(``).map(e=>+(e===`1`)):e.memvalid).forEach((e,t)=>{if(e){let e=c.subarray(r*256,r*256+256);t<256?D.set(e,t*256):D.set(e,n+(t-256)*256),r++}}),D.set(bt.Buffer.from(e.memC000,`base64`),t)}e.stackDump&&Cd(e.stackDump),Lt(e.cardStates),Je(e.joystick),Eu(),Gc(!0)},ro=e=>({emulator:null,state6502:to(),driveState:tr(e),thumbnail:``,snapshots:null}),io=()=>{let e=ro(!0);return e.snapshots=b,e},ao=()=>{let e=nr();return e?{emulator:null,state6502:to(),driveState:e,thumbnail:``,snapshots:null}:{}},oo=(e,t=!1,n=!0,r=e.emulator?.version||(e.state6502.memvalid?2:.9))=>{Cs(),no(e.state6502,r,n),rr(e.driveState),t&&(b.length=0,Qa=0),e.snapshots&&(b.length=0,b.push(...e.snapshots),Qa=b.length),n&&nc()},so=e=>{if(!e)throw Error(`Invalid session snapshot id`);let t=ro(!1);return $a={id:e,state:t,auxCardEnabled:vu(),auxCard:gs()[3]},{snapshotId:e,cycleCount:t.state6502.s6502.cycleCount}},co=e=>{if(!$a||$a.id!==e)throw Error(`Session snapshot not found`);let t=$a.state;return oo(t,!1,!1,2),{snapshotId:e,cycleCount:t.state6502.s6502.cycleCount}},lo=e=>{if(!$a||$a.id!==e.snapshotId)throw Error(`Session snapshot not found`);if(e.space!==`main`&&e.space!==`aux`)throw Error(`Session memory comparison requires physical main or auxiliary RAM`);let t=e.maxChanges??32;if(!Number.isInteger(t)||t<1||t>64)throw Error(`Maximum changes must be between 1 and 64`);let n=$a.state.state6502;if(n.machineName!==ls())throw Error(`Session snapshot machine configuration has changed`);let{bytes:r,mapping:i,...a}=Oa(e),o=a.effectiveAuxBank;if(e.space===`aux`&&(!$a.auxCardEnabled||$a.auxCard!==gs()[3]||o===null||o>=n.extraRamSize/64))throw Error(`Auxiliary bank is unavailable in the session snapshot`);let s=n.memvalid,c=(o===null?0:256+o*256)+(e.address>>>8),l=c+((e.address&255)+e.length-1>>>8),u=new Uint8Array(e.length).fill(255),d=0;for(let t=0;t<=l;t++)if(s[t]===`1`){if(t>=c){let r=d*256,i=Math.floor(r/3)*3,a=n.memory.slice(i/3*4,Math.ceil((r+256)/3)*4),o=bt.Buffer.from(a,`base64`).subarray(r-i,r-i+256),s=(t-c)*256-(e.address&255),l=Math.max(0,-s),f=Math.min(256,e.length-s);u.set(o.subarray(l,f),s+l)}d++}let f=[],p=0;for(let n=0;n<r.length;n++)u[n]!==r[n]&&(p++,f.length<t&&f.push({address:e.address+n,before:u[n],after:r[n]}));return{...a,snapshotId:e.snapshotId,baselineCycleCount:n.s6502.cycleCount,currentCycleCount:P.cycleCount,currentMapping:i,changes:f,totalChangeCount:p,truncated:p>f.length}},uo=()=>{let e=Qa-1;return e<0||!b[e]?-1:e},fo=()=>{let e=Qa+1;return e>=b.length||!b[e]?-1:e},po=()=>{b.length===30&&b.shift(),b.push(ro(!1)),Qa=b.length,L_(b[b.length-1].state6502.s6502.PC)},mo=()=>{let e=uo();e<0||(Ws(r.PAUSED),setTimeout(()=>{Qa===b.length&&(po(),e=Math.max(Qa-2,0)),Qa=e,oo(b[Qa])},50))},ho=()=>{let e=fo();e<0||(Ws(r.PAUSED),setTimeout(()=>{Qa=e,oo(b[e])},50))},go=e=>{e<0||e>=b.length||(Ws(r.PAUSED),setTimeout(()=>{Qa=e,oo(b[e])},50))},_o=()=>{for(;b.length>0&&Qa<b.length-1;)b.pop();Qa=b.length},vo=()=>{let e=[];for(let t=0;t<b.length;t++)e[t]={s6502:b[t].state6502.s6502,thumbnail:b[t].thumbnail};return e},yo=e=>{b.length>0&&(b[b.length-1].thumbnail=e)};var bo=class e{static{this.FLAG_S=128}static{this.FLAG_Z=64}static{this.FLAG_Y=32}static{this.FLAG_H=16}static{this.FLAG_X=8}static{this.FLAG_PV=4}static{this.FLAG_N=2}static{this.FLAG_C=1}constructor(e){this.a=0,this.f=0,this.b=0,this.c=0,this.d=0,this.e=0,this.h=0,this.l=0,this.aPrime=0,this.fPrime=0,this.bPrime=0,this.cPrime=0,this.dPrime=0,this.ePrime=0,this.hPrime=0,this.lPrime=0,this.ix=0,this.iy=0,this.sp=65535,this.pc=0,this.i=0,this.r=0,this.iff1=!1,this.iff2=!1,this.im=1,this.halted=!1,this.parityTable=Array(256),this.bus=e,this.initParityTable(),this.reset()}initParityTable(){for(let e=0;e<256;e++){let t=0;for(let n=0;n<8;n++)e&1<<n&&t++;this.parityTable[e]=t%2==0}}reset(){this.a=255,this.f=255,this.b=0,this.c=0,this.d=0,this.e=0,this.h=0,this.l=0,this.aPrime=0,this.fPrime=0,this.bPrime=0,this.cPrime=0,this.dPrime=0,this.ePrime=0,this.hPrime=0,this.lPrime=0,this.ix=65535,this.iy=65535,this.sp=65535,this.pc=0,this.i=0,this.r=0,this.iff1=!1,this.iff2=!1,this.im=1,this.halted=!1}get bc(){return(this.b<<8|this.c)&65535}set bc(e){this.b=e>>8&255,this.c=e&255}get de(){return(this.d<<8|this.e)&65535}set de(e){this.d=e>>8&255,this.e=e&255}get hl(){return(this.h<<8|this.l)&65535}set hl(e){this.h=e>>8&255,this.l=e&255}get af(){return(this.a<<8|this.f)&65535}set af(e){this.a=e>>8&255,this.f=e&255}read8(e){return this.bus.readByte(e&65535)&255}write8(e,t){this.bus.writeByte(e&65535,t&255)}read16(e){let t=this.read8(e);return(this.read8(e+1)<<8|t)&65535}write16(e,t){this.write8(e,t&255),this.write8(e+1,t>>8&255)}push16(e){this.sp=this.sp-2&65535,this.write16(this.sp,e)}pop16(){let e=this.read16(this.sp);return this.sp=this.sp+2&65535,e}fetch8(){let e=this.read8(this.pc);return this.pc=this.pc+1&65535,this.r=this.r&128|this.r+1&127,e}fetch16(){let e=this.fetch8();return(this.fetch8()<<8|e)&65535}fetchSigned8(){let e=this.fetch8();return e>=128?e-256:e}step(){if(this.halted)return this.r=this.r&128|this.r+1&127,4;let e=this.fetch8();return this.executeOpcode(e)}executeOpcode(t){switch(t){case 0:return 4;case 1:return this.bc=this.fetch16(),10;case 2:return this.write8(this.bc,this.a),7;case 3:return this.bc=this.bc+1&65535,6;case 4:return this.b=this.inc8(this.b),4;case 5:return this.b=this.dec8(this.b),4;case 6:return this.b=this.fetch8(),7;case 7:{let t=!!(this.a&128);return this.a=(this.a<<1|!!t)&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(t?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 8:{let e=this.a;this.a=this.aPrime,this.aPrime=e;let t=this.f;return this.f=this.fPrime,this.fPrime=t,4}case 9:return this.addHL(this.bc),11;case 10:return this.a=this.read8(this.bc),7;case 11:return this.bc=this.bc-1&65535,6;case 12:return this.c=this.inc8(this.c),4;case 13:return this.c=this.dec8(this.c),4;case 14:return this.c=this.fetch8(),7;case 15:{let t=!!(this.a&1);return this.a=(this.a>>1|(t?128:0))&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(t?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 16:{let e=this.fetchSigned8();return this.b=this.b-1&255,this.b===0?8:(this.pc=this.pc+e&65535,13)}case 17:return this.de=this.fetch16(),10;case 18:return this.write8(this.de,this.a),7;case 19:return this.de=this.de+1&65535,6;case 20:return this.d=this.inc8(this.d),4;case 21:return this.d=this.dec8(this.d),4;case 22:return this.d=this.fetch8(),7;case 23:{let t=(this.f&e.FLAG_C)!==0,n=!!(this.a&128);return this.a=(this.a<<1|!!t)&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(n?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 24:{let e=this.fetchSigned8();return this.pc=this.pc+e&65535,12}case 25:return this.addHL(this.de),11;case 26:return this.a=this.read8(this.de),7;case 27:return this.de=this.de-1&65535,6;case 28:return this.e=this.inc8(this.e),4;case 29:return this.e=this.dec8(this.e),4;case 30:return this.e=this.fetch8(),7;case 31:{let t=(this.f&e.FLAG_C)!==0,n=!!(this.a&1);return this.a=(this.a>>1|(t?128:0))&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(n?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 32:{let t=this.fetchSigned8();return(this.f&e.FLAG_Z)===0?(this.pc=this.pc+t&65535,12):7}case 33:return this.hl=this.fetch16(),10;case 34:{let e=this.fetch16();return this.write16(e,this.hl),16}case 35:return this.hl=this.hl+1&65535,6;case 36:return this.h=this.inc8(this.h),4;case 37:return this.h=this.dec8(this.h),4;case 38:return this.h=this.fetch8(),7;case 39:return this.daa(),4;case 40:{let t=this.fetchSigned8();return(this.f&e.FLAG_Z)===0?7:(this.pc=this.pc+t&65535,12)}case 41:return this.addHL(this.hl),11;case 42:{let e=this.fetch16();return this.hl=this.read16(e),16}case 43:return this.hl=this.hl-1&65535,6;case 44:return this.l=this.inc8(this.l),4;case 45:return this.l=this.dec8(this.l),4;case 46:return this.l=this.fetch8(),7;case 47:return this.a=~this.a&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV|e.FLAG_C)|e.FLAG_H|e.FLAG_N|this.a&(e.FLAG_Y|e.FLAG_X),4;case 48:{let t=this.fetchSigned8();return(this.f&e.FLAG_C)===0?(this.pc=this.pc+t&65535,12):7}case 49:return this.sp=this.fetch16(),10;case 50:{let e=this.fetch16();return this.write8(e,this.a),13}case 51:return this.sp=this.sp+1&65535,6;case 52:{let e=this.read8(this.hl);return this.write8(this.hl,this.inc8(e)),11}case 53:{let e=this.read8(this.hl);return this.write8(this.hl,this.dec8(e)),11}case 54:return this.write8(this.hl,this.fetch8()),10;case 55:return this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|e.FLAG_C|this.a&(e.FLAG_Y|e.FLAG_X),4;case 56:{let t=this.fetchSigned8();return(this.f&e.FLAG_C)===0?7:(this.pc=this.pc+t&65535,12)}case 57:return this.addHL(this.sp),11;case 58:{let e=this.fetch16();return this.a=this.read8(e),13}case 59:return this.sp=this.sp-1&65535,6;case 60:return this.a=this.inc8(this.a),4;case 61:return this.a=this.dec8(this.a),4;case 62:return this.a=this.fetch8(),7;case 63:{let t=(this.f&e.FLAG_C)!==0;return this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(t?e.FLAG_H:0)|(t?0:e.FLAG_C)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 64:return 4;case 65:return this.b=this.c,4;case 66:return this.b=this.d,4;case 67:return this.b=this.e,4;case 68:return this.b=this.h,4;case 69:return this.b=this.l,4;case 70:return this.b=this.read8(this.hl),7;case 71:return this.b=this.a,4;case 72:return this.c=this.b,4;case 73:return 4;case 74:return this.c=this.d,4;case 75:return this.c=this.e,4;case 76:return this.c=this.h,4;case 77:return this.c=this.l,4;case 78:return this.c=this.read8(this.hl),7;case 79:return this.c=this.a,4;case 80:return this.d=this.b,4;case 81:return this.d=this.c,4;case 82:return 4;case 83:return this.d=this.e,4;case 84:return this.d=this.h,4;case 85:return this.d=this.l,4;case 86:return this.d=this.read8(this.hl),7;case 87:return this.d=this.a,4;case 88:return this.e=this.b,4;case 89:return this.e=this.c,4;case 90:return this.e=this.d,4;case 91:return 4;case 92:return this.e=this.h,4;case 93:return this.e=this.l,4;case 94:return this.e=this.read8(this.hl),7;case 95:return this.e=this.a,4;case 96:return this.h=this.b,4;case 97:return this.h=this.c,4;case 98:return this.h=this.d,4;case 99:return this.h=this.e,4;case 100:return 4;case 101:return this.h=this.l,4;case 102:return this.h=this.read8(this.hl),7;case 103:return this.h=this.a,4;case 104:return this.l=this.b,4;case 105:return this.l=this.c,4;case 106:return this.l=this.d,4;case 107:return this.l=this.e,4;case 108:return this.l=this.h,4;case 109:return 4;case 110:return this.l=this.read8(this.hl),7;case 111:return this.l=this.a,4;case 112:return this.write8(this.hl,this.b),7;case 113:return this.write8(this.hl,this.c),7;case 114:return this.write8(this.hl,this.d),7;case 115:return this.write8(this.hl,this.e),7;case 116:return this.write8(this.hl,this.h),7;case 117:return this.write8(this.hl,this.l),7;case 118:return this.halted=!0,4;case 119:return this.write8(this.hl,this.a),7;case 120:return this.a=this.b,4;case 121:return this.a=this.c,4;case 122:return this.a=this.d,4;case 123:return this.a=this.e,4;case 124:return this.a=this.h,4;case 125:return this.a=this.l,4;case 126:return this.a=this.read8(this.hl),7;case 127:return 4;case 128:return this.add8(this.b),4;case 129:return this.add8(this.c),4;case 130:return this.add8(this.d),4;case 131:return this.add8(this.e),4;case 132:return this.add8(this.h),4;case 133:return this.add8(this.l),4;case 134:return this.add8(this.read8(this.hl)),7;case 135:return this.add8(this.a),4;case 136:return this.adc8(this.b),4;case 137:return this.adc8(this.c),4;case 138:return this.adc8(this.d),4;case 139:return this.adc8(this.e),4;case 140:return this.adc8(this.h),4;case 141:return this.adc8(this.l),4;case 142:return this.adc8(this.read8(this.hl)),7;case 143:return this.adc8(this.a),4;case 144:return this.sub8(this.b),4;case 145:return this.sub8(this.c),4;case 146:return this.sub8(this.d),4;case 147:return this.sub8(this.e),4;case 148:return this.sub8(this.h),4;case 149:return this.sub8(this.l),4;case 150:return this.sub8(this.read8(this.hl)),7;case 151:return this.sub8(this.a),4;case 152:return this.sbc8(this.b),4;case 153:return this.sbc8(this.c),4;case 154:return this.sbc8(this.d),4;case 155:return this.sbc8(this.e),4;case 156:return this.sbc8(this.h),4;case 157:return this.sbc8(this.l),4;case 158:return this.sbc8(this.read8(this.hl)),7;case 159:return this.sbc8(this.a),4;case 160:return this.and8(this.b),4;case 161:return this.and8(this.c),4;case 162:return this.and8(this.d),4;case 163:return this.and8(this.e),4;case 164:return this.and8(this.h),4;case 165:return this.and8(this.l),4;case 166:return this.and8(this.read8(this.hl)),7;case 167:return this.and8(this.a),4;case 168:return this.xor8(this.b),4;case 169:return this.xor8(this.c),4;case 170:return this.xor8(this.d),4;case 171:return this.xor8(this.e),4;case 172:return this.xor8(this.h),4;case 173:return this.xor8(this.l),4;case 174:return this.xor8(this.read8(this.hl)),7;case 175:return this.xor8(this.a),4;case 176:return this.or8(this.b),4;case 177:return this.or8(this.c),4;case 178:return this.or8(this.d),4;case 179:return this.or8(this.e),4;case 180:return this.or8(this.h),4;case 181:return this.or8(this.l),4;case 182:return this.or8(this.read8(this.hl)),7;case 183:return this.or8(this.a),4;case 184:return this.cp8(this.b),4;case 185:return this.cp8(this.c),4;case 186:return this.cp8(this.d),4;case 187:return this.cp8(this.e),4;case 188:return this.cp8(this.h),4;case 189:return this.cp8(this.l),4;case 190:return this.cp8(this.read8(this.hl)),7;case 191:return this.cp8(this.a),4;case 192:return(this.f&e.FLAG_Z)===0?(this.pc=this.pop16(),11):5;case 193:return this.bc=this.pop16(),10;case 194:{let t=this.fetch16();return(this.f&e.FLAG_Z)===0&&(this.pc=t),10}case 195:return this.pc=this.fetch16(),10;case 196:{let t=this.fetch16();return(this.f&e.FLAG_Z)===0?(this.push16(this.pc),this.pc=t,17):10}case 197:return this.push16(this.bc),11;case 198:return this.add8(this.fetch8()),7;case 199:return this.push16(this.pc),this.pc=0,11;case 200:return(this.f&e.FLAG_Z)===0?5:(this.pc=this.pop16(),11);case 201:return this.pc=this.pop16(),10;case 202:{let t=this.fetch16();return(this.f&e.FLAG_Z)!==0&&(this.pc=t),10}case 203:return this.executeCBPrefix();case 204:{let t=this.fetch16();return(this.f&e.FLAG_Z)===0?10:(this.push16(this.pc),this.pc=t,17)}case 205:{let e=this.fetch16();return this.push16(this.pc),this.pc=e,17}case 206:return this.adc8(this.fetch8()),7;case 207:return this.push16(this.pc),this.pc=8,11;case 208:return(this.f&e.FLAG_C)===0?(this.pc=this.pop16(),11):5;case 209:return this.de=this.pop16(),10;case 210:{let t=this.fetch16();return(this.f&e.FLAG_C)===0&&(this.pc=t),10}case 211:{let e=this.fetch8();return this.bus.writeIO&&this.bus.writeIO(this.a<<8|e,this.a),11}case 212:{let t=this.fetch16();return(this.f&e.FLAG_C)===0?(this.push16(this.pc),this.pc=t,17):10}case 213:return this.push16(this.de),11;case 214:return this.sub8(this.fetch8()),7;case 215:return this.push16(this.pc),this.pc=16,11;case 216:return(this.f&e.FLAG_C)===0?5:(this.pc=this.pop16(),11);case 217:{let e=this.b;return this.b=this.bPrime,this.bPrime=e,e=this.c,this.c=this.cPrime,this.cPrime=e,e=this.d,this.d=this.dPrime,this.dPrime=e,e=this.e,this.e=this.ePrime,this.ePrime=e,e=this.h,this.h=this.hPrime,this.hPrime=e,e=this.l,this.l=this.lPrime,this.lPrime=e,4}case 218:{let t=this.fetch16();return(this.f&e.FLAG_C)!==0&&(this.pc=t),10}case 219:{let e=this.fetch8();return this.bus.readIO&&(this.a=this.bus.readIO(this.a<<8|e)&255),11}case 220:{let t=this.fetch16();return(this.f&e.FLAG_C)===0?10:(this.push16(this.pc),this.pc=t,17)}case 221:return this.executeIXIYPrefix(!0);case 222:return this.sbc8(this.fetch8()),7;case 223:return this.push16(this.pc),this.pc=24,11;case 224:return(this.f&e.FLAG_PV)===0?(this.pc=this.pop16(),11):5;case 225:return this.hl=this.pop16(),10;case 226:{let t=this.fetch16();return(this.f&e.FLAG_PV)===0&&(this.pc=t),10}case 227:{let e=this.read16(this.sp);return this.write16(this.sp,this.hl),this.hl=e,19}case 228:{let t=this.fetch16();return(this.f&e.FLAG_PV)===0?(this.push16(this.pc),this.pc=t,17):10}case 229:return this.push16(this.hl),11;case 230:return this.and8(this.fetch8()),7;case 231:return this.push16(this.pc),this.pc=32,11;case 232:return(this.f&e.FLAG_PV)===0?5:(this.pc=this.pop16(),11);case 233:return this.pc=this.hl,4;case 234:{let t=this.fetch16();return(this.f&e.FLAG_PV)!==0&&(this.pc=t),10}case 235:{let e=this.de;return this.de=this.hl,this.hl=e,4}case 236:{let t=this.fetch16();return(this.f&e.FLAG_PV)===0?10:(this.push16(this.pc),this.pc=t,17)}case 237:return this.executeEDPrefix();case 238:return this.xor8(this.fetch8()),7;case 239:return this.push16(this.pc),this.pc=40,11;case 240:return(this.f&e.FLAG_S)===0?(this.pc=this.pop16(),11):5;case 241:return this.af=this.pop16(),10;case 242:{let t=this.fetch16();return(this.f&e.FLAG_S)===0&&(this.pc=t),10}case 243:return this.iff1=!1,this.iff2=!1,4;case 244:{let t=this.fetch16();return(this.f&e.FLAG_S)===0?(this.push16(this.pc),this.pc=t,17):10}case 245:return this.push16(this.af),11;case 246:return this.or8(this.fetch8()),7;case 247:return this.push16(this.pc),this.pc=48,11;case 248:return(this.f&e.FLAG_S)===0?5:(this.pc=this.pop16(),11);case 249:return this.sp=this.hl,6;case 250:{let t=this.fetch16();return(this.f&e.FLAG_S)!==0&&(this.pc=t),10}case 251:return this.iff1=!0,this.iff2=!0,4;case 252:{let t=this.fetch16();return(this.f&e.FLAG_S)===0?10:(this.push16(this.pc),this.pc=t,17)}case 253:return this.executeIXIYPrefix(!1);case 254:return this.cp8(this.fetch8()),7;case 255:return this.push16(this.pc),this.pc=56,11;default:return 4}}inc8(t){let n=t+1&255;return this.f=this.f&e.FLAG_C|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(n&15?0:e.FLAG_H)|(t===127?e.FLAG_PV:0)|n&(e.FLAG_Y|e.FLAG_X),n}dec8(t){let n=t-1&255;return this.f=this.f&e.FLAG_C|e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(t&15?0:e.FLAG_H)|(t===128?e.FLAG_PV:0)|n&(e.FLAG_Y|e.FLAG_X),n}add8(t){let n=this.a+t,r=n&255,i=this.a^t^r;this.f=(r===0?e.FLAG_Z:0)|r&e.FLAG_S|(i&16?e.FLAG_H:0)|(i&128?e.FLAG_PV:0)|(n>255?e.FLAG_C:0)|r&(e.FLAG_Y|e.FLAG_X),this.a=r}adc8(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.a+t+n,i=r&255,a=this.a^t^i;this.f=(i===0?e.FLAG_Z:0)|i&e.FLAG_S|(a&16?e.FLAG_H:0)|(a&128?e.FLAG_PV:0)|(r>255?e.FLAG_C:0)|i&(e.FLAG_Y|e.FLAG_X),this.a=i}sub8(t){let n=this.a-t,r=n&255,i=this.a^t^r;this.f=e.FLAG_N|(r===0?e.FLAG_Z:0)|r&e.FLAG_S|(i&16?e.FLAG_H:0)|(i&128?e.FLAG_PV:0)|(n<0?e.FLAG_C:0)|r&(e.FLAG_Y|e.FLAG_X),this.a=r}sbc8(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.a-t-n,i=r&255,a=this.a^t^i;this.f=e.FLAG_N|(i===0?e.FLAG_Z:0)|i&e.FLAG_S|(a&16?e.FLAG_H:0)|(a&128?e.FLAG_PV:0)|(r<0?e.FLAG_C:0)|i&(e.FLAG_Y|e.FLAG_X),this.a=i}and8(t){this.a=this.a&t&255,this.f=e.FLAG_H|(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.parityTable[this.a]?e.FLAG_PV:0)|this.a&(e.FLAG_Y|e.FLAG_X)}xor8(t){this.a=(this.a^t)&255,this.f=(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.parityTable[this.a]?e.FLAG_PV:0)|this.a&(e.FLAG_Y|e.FLAG_X)}or8(t){this.a=(this.a|t)&255,this.f=(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.parityTable[this.a]?e.FLAG_PV:0)|this.a&(e.FLAG_Y|e.FLAG_X)}cp8(t){let n=this.a-t,r=n&255,i=this.a^t^r;this.f=e.FLAG_N|(r===0?e.FLAG_Z:0)|r&e.FLAG_S|(i&16?e.FLAG_H:0)|(i&128?e.FLAG_PV:0)|(n<0?e.FLAG_C:0)|t&(e.FLAG_Y|e.FLAG_X)}addHL(t){let n=this.hl,r=n+t,i=n^t^r;this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(i&4096?e.FLAG_H:0)|(r>65535?e.FLAG_C:0)|r>>8&255&(e.FLAG_Y|e.FLAG_X),this.hl=r&65535}daa(){let t=this.a,n=this.f,r=0,i=!1;((n&e.FLAG_H)!==0||(t&15)>9)&&(r|=6),((n&e.FLAG_C)!==0||t>153)&&(r|=96,i=!0),t=(n&e.FLAG_N)===0?t+r&255:t-r&255,n=n&e.FLAG_N|(t===0?e.FLAG_Z:0)|t&e.FLAG_S|(this.parityTable[t]?e.FLAG_PV:0)|(i?e.FLAG_C:0)|t&(e.FLAG_Y|e.FLAG_X),this.a=t,this.f=n}executeCBPrefix(){let t=this.fetch8(),n=t&7,r=t>>3&7,i=t>>6&3,a=this.getRegByIdx(n);if(i===0){switch(r){case 0:{let t=!!(a&128);a=(a<<1|!!t)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 1:{let t=!!(a&1);a=(a>>1|(t?128:0))&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 2:{let t=(this.f&e.FLAG_C)!==0,n=!!(a&128);a=(a<<1|!!t)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(n?e.FLAG_C:0);break}case 3:{let t=(this.f&e.FLAG_C)!==0,n=!!(a&1);a=(a>>1|(t?128:0))&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(n?e.FLAG_C:0);break}case 4:{let t=!!(a&128);a=a<<1&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 5:{let t=!!(a&1);a=(a>>1|a&128)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 6:{let t=!!(a&128);a=(a<<1|1)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 7:{let t=!!(a&1);a=a>>1&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}}return this.setRegByIdx(n,a),n===6?15:8}if(i===1){let t=!!(a&1<<r);return this.f=this.f&e.FLAG_C|e.FLAG_H|(t?0:e.FLAG_Z|e.FLAG_PV)|a&(e.FLAG_Y|e.FLAG_X),n===6?12:8}return i===2?(a&=~(1<<r),this.setRegByIdx(n,a&255),n===6?15:8):(a|=1<<r,this.setRegByIdx(n,a&255),n===6?15:8)}sbcHL(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.hl,i=r-t-n,a=i&65535,o=r^t^a;this.f=e.FLAG_N|(a===0?e.FLAG_Z:0)|a>>8&e.FLAG_S|(o&4096?e.FLAG_H:0)|(o&32768?e.FLAG_PV:0)|(i<0?e.FLAG_C:0),this.hl=a}adcHL(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.hl,i=r+t+n,a=i&65535,o=r^t^a;this.f=(a===0?e.FLAG_Z:0)|a>>8&e.FLAG_S|(o&4096?e.FLAG_H:0)|(o&32768?e.FLAG_PV:0)|(i>65535?e.FLAG_C:0),this.hl=a}executeEDPrefix(){switch(this.fetch8()){case 71:return this.i=this.a,9;case 79:return this.r=this.a,9;case 87:return this.a=this.i,this.f=this.f&e.FLAG_C|(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.iff2?e.FLAG_PV:0),9;case 95:return this.a=this.r,this.f=this.f&e.FLAG_C|(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.iff2?e.FLAG_PV:0),9;case 67:{let e=this.fetch16();return this.write16(e,this.bc),20}case 83:{let e=this.fetch16();return this.write16(e,this.de),20}case 99:{let e=this.fetch16();return this.write16(e,this.hl),20}case 115:{let e=this.fetch16();return this.write16(e,this.sp),20}case 75:{let e=this.fetch16();return this.bc=this.read16(e),20}case 91:{let e=this.fetch16();return this.de=this.read16(e),20}case 107:{let e=this.fetch16();return this.hl=this.read16(e),20}case 123:{let e=this.fetch16();return this.sp=this.read16(e),20}case 66:return this.sbcHL(this.bc),15;case 82:return this.sbcHL(this.de),15;case 98:return this.sbcHL(this.hl),15;case 114:return this.sbcHL(this.sp),15;case 74:return this.adcHL(this.bc),15;case 90:return this.adcHL(this.de),15;case 106:return this.adcHL(this.hl),15;case 122:return this.adcHL(this.sp),15;case 68:case 84:case 100:case 116:case 76:case 92:case 108:case 124:{let e=this.a;return this.a=0,this.sub8(e),8}case 69:case 85:case 101:case 117:case 77:case 93:case 109:case 125:return this.pc=this.pop16(),this.iff1=this.iff2,14;case 160:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl+1&65535,this.de=this.de+1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),16}case 176:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl+1&65535,this.de=this.de+1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),this.bc===0?16:(this.pc=this.pc-2&65535,21)}case 168:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl-1&65535,this.de=this.de-1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),16}case 184:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl-1&65535,this.de=this.de-1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),this.bc===0?16:(this.pc=this.pc-2&65535,21)}case 161:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl+1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,16}case 177:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl+1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,this.bc!==0&&n!==0?(this.pc=this.pc-2&65535,21):16}case 169:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl-1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,16}case 185:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl-1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,this.bc!==0&&n!==0?(this.pc=this.pc-2&65535,21):16}case 70:case 102:return this.im=0,8;case 86:case 118:return this.im=1,8;case 94:case 126:return this.im=2,8;default:return 8}}executeIXIYPrefix(t){let n=this.fetch8(),r=()=>t?this.ix:this.iy,i=e=>{t?this.ix=e&65535:this.iy=e&65535};if(n===33)return i(this.fetch16()),14;if(n===34)return this.write16(this.fetch16(),r()),20;if(n===42)return i(this.read16(this.fetch16())),20;if(n===35)return i(r()+1),10;if(n===43)return i(r()-1),10;if(n===225)return i(this.pop16()),14;if(n===229)return this.push16(r()),15;if(n===249)return this.sp=r(),10;if(n===227){let e=this.read16(this.sp);return this.write16(this.sp,r()),i(e),23}if(n===233)return this.pc=r(),8;if(n===9||n===25||n===41||n===57){let t=n===9?this.bc:n===25?this.de:n===41?r():this.sp,a=r(),o=a+t,s=a^t^o;return this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(s&4096?e.FLAG_H:0)|(o>65535?e.FLAG_C:0),i(o),15}if(n===52){let e=this.fetchSigned8(),t=r()+e&65535,n=this.inc8(this.read8(t));return this.write8(t,n),23}if(n===53){let e=this.fetchSigned8(),t=r()+e&65535,n=this.dec8(this.read8(t));return this.write8(t,n),23}if(n===54){let e=this.fetchSigned8(),t=this.fetch8();return this.write8(r()+e&65535,t),19}if([70,78,86,94,102,110,126].includes(n)){let e=this.fetchSigned8(),t=this.read8(r()+e&65535),i=n-64>>3;return this.setRegByIdx(i,t),19}if([112,113,114,115,116,117,119].includes(n)){let e=this.fetchSigned8(),t=n&7;return this.write8(r()+e&65535,this.getRegByIdx(t)),19}if([134,142,150,158,166,174,182,190].includes(n)){let e=this.fetchSigned8(),t=this.read8(r()+e&65535);switch(n){case 134:this.add8(t);break;case 142:this.adc8(t);break;case 150:this.sub8(t);break;case 158:this.sbc8(t);break;case 166:this.and8(t);break;case 174:this.xor8(t);break;case 182:this.or8(t);break;case 190:this.cp8(t)}return 19}return this.executeOpcode(n)}getRegByIdx(e){switch(e){case 0:return this.b;case 1:return this.c;case 2:return this.d;case 3:return this.e;case 4:return this.h;case 5:return this.l;case 6:return this.read8(this.hl);case 7:return this.a;default:return 0}}setRegByIdx(e,t){switch(t&=255,e){case 0:this.b=t;break;case 1:this.c=t;break;case 2:this.d=t;break;case 3:this.e=t;break;case 4:this.h=t;break;case 5:this.l=t;break;case 6:this.write8(this.hl,t);break;case 7:this.a=t}}};let xo=[1,2,3,4,5,6,7,8,9,10,11,13,14,15,12,0];var So=class{constructor(e=2){this.enabled=!0,this.slot=2,this.activeCpu=`6502`,this.z80Initialized=!1,this.memoryBus=null,this.slot=e,this.z80=new bo(this)}reset(){this.activeCpu=`6502`,this.z80Initialized=!1,this.z80.reset()}setMemoryBus(e){this.memoryBus=e}translateZ80Address(e){let t=e>>12&15,n=e&4095;return xo[t]<<12|n}readByte(e){let t=this.translateZ80Address(e);return this.memoryBus?this.memoryBus.read(t)&255:255}writeByte(e,t){let n=this.translateZ80Address(e);n===(49152|this.slot<<8)?this.deactivateZ80():this.memoryBus&&this.memoryBus.write(n,t&255)}activateZ80(){this.activeCpu=`Z80`,this.z80Initialized||=(this.z80.reset(),!0)}deactivateZ80(){this.activeCpu=`6502`}stepZ80(){return this.activeCpu===`Z80`?this.z80.step():0}};let Co=0,wo=0,To=!1,Eo=`default`,Do=!1,Oo=16.6881,ko=17030,Ao=()=>ko,x=r.IDLE,jo=()=>x,Mo,No=0,Po=-1,Fo=0,Io=`paused`,Lo=`idle`,Ro=null,zo=null,Bo=l.NONE,Vo=new _t,Ho=`APPLE2EE`,Uo=0,Wo=s.AUTO_OFF,Go=1e5,Ko=0,qo=!1,Jo=0,Yo=!1,Xo=[],Zo=e=>{Bo=e,nc()},Qo=e=>{if(x!==r.PAUSED)throw Error(`Memory is available only while the emulator is paused`);return Oa(e)},$o=e=>{if(x!==r.PAUSED)throw Error(`Memory is available only while the emulator is paused`);return Aa(e)},es=e=>{if(x!==r.PAUSED)throw Error(`Session snapshots can be created only while the emulator is paused`);return so(e)},ts=e=>{if(x!==r.PAUSED)throw Error(`Memory is available only while the emulator is paused`);return lo(e)},ns=e=>{if(x!==r.PAUSED)throw Error(`Session snapshots can be restored only while the emulator is paused`);let t=co(e);return Ws(r.PAUSED,!1,void 0,{reason:`explicit`}),t},rs=e=>{if(x!==r.PAUSED)throw Error(`Memory write watchpoints can be changed only while the emulator is paused`);let t=Da(e);if(t.length>4096)throw Error(`Memory write watchpoint length must be between 1 and 4096`);let n=t.space===`aux`?t.auxBank:null,i={watchpointId:`mwp:${t.space}:${n??`-`}:${t.address}:${t.length}`,address:t.address,length:t.length,space:t.space,auxBank:n};return Gf(i),{...i,executionSequence:Fo}},is=()=>{if(x!==r.PAUSED)throw Error(`Memory write watchpoints can be changed only while the emulator is paused`);return{cleared:Gf(null)}},as=e=>{Yo=e},os=()=>{E.VBLINV.isSet=!1,ei()},ss=()=>{E.VBLINV.isSet=!0},cs=()=>{let e={};for(let t in E)e[t]=E[t].isSet;return e},ls=()=>Ho,us=(e,t)=>{md(e),nc(),t!==void 0&&$(t)},ds=()=>{vp(),du(),fu()},fs=e=>{pd(e),ds(),Ko=P.cycleCount,nc()},ps=e=>{Do=e,nc()},ms=new So(2),S={...o},hs=e=>{S={...e},_s=!1,vs(),nc()},gs=()=>S,_s=!1,vs=()=>{if(_s)return;_s=!0,np(),Pt();for(let e=1;e<=7;e++)Mu(e);Ho===`APPLE2P`?S[3]!==`none`&&S[3]!==`videoterm`&&S[3]!==`vidhd`&&(S[3]=`videoterm`):S[3]!==`none`&&S[3]!==`aux`&&S[3]!==`vidhd`&&(S[3]=`aux`),ms.enabled=!1,Uo=0;let e=e=>{Mu(e),ms.slot=e,ms.enabled=!0,ms.setMemoryBus({read:e=>j(e,!1),write:(e,t)=>M(e,t)}),ju(e,(t,n=-1)=>(t>>8===192+e&&n>=0&&ms.activateZ80(),-1))};S[1]===`ssc`&&br(),S[2]===`softcard`?e(2):S[2]===`passport`?ki(!0,2):S[2]===`vera`&&(d_(!0,2),Uo=2),S[3]===`videoterm`?Ni():Pi(),S[3]===`vidhd`?ys(3):bs(),_u(S[3]===`aux`||S[3]===`vidhd`),S[4]===`mockingboard`?Fi(!0,4):S[4]===`mouse`?$r(!0,4):S[4]===`vera`?(d_(!0,4),Uo=4):S[4]===`softcard`&&e(4),S[5]===`mouse`?$r(!0,5):S[5]===`mockingboard`?Fi(!0,5):S[5]===`softcard`&&e(5),S[6]===`disk2`&&_n(),S[7]===`smartport`&&(!ms.enabled||cr())&&In(),bf()},ys=(e=3)=>{v.enabled=!0,v.slot=e,v.reset(),Nu(e,v.rom)},bs=()=>{v.enabled=!1,v.reset()},xs=()=>{ms.reset(),_.reset(),v.enabled&&v.reset(),ir(),We(),Rr(),Ai(),Uo!==0&&u_(),yr(),S[4]===`mockingboard`&&na(4),S[5]===`mockingboard`&&na(5)},Ss=()=>{pd(0),Pu(),mu(Ho),vs();{let e=jn(768,`
        ORG   $300
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
        NOP
OVER    LDA   #$00
LOOPA   LDX   #$00
LOOPX   LDY   #$00
LOOPY   INY
        BNE   LOOPY
        INX
        BNE   LOOPX  ; do inner Y loop again, 256 times
        INC
        STA   $315
        BNE   LOOPA  ; do inner X loop again, 256 times
        JMP   OVER   ; do outer loop forever
        RTS
`.split(`
`));D.set(e,768)}(!ms.enabled||cr())&&In(),Cs(),Xn(1).filename===``&&(In(!1),(!ms.enabled||cr())&&setTimeout(()=>{In()},200))},Cs=()=>{Qf(),Ol(),j(49282,!1),hd(),xs(),ds(),Ko=P.cycleCount,Gc(!0)},ws=(e,t)=>{Co=e,Oo=Co===4?0:16.6881,ko=17030*[.1,.5,1,2,3,4,24][Co+2],Us(),nc(),t!==void 0&&$(t)},Ts=e=>{Eo=e},Es=()=>Eo===`game`||Eo===`embed`,Ds=e=>{To=e,nc()},Os=e=>{switch(Wo=e,Ko=P.cycleCount,Wo){case s.AUTO_OFF:case s.AUTO_100K:Go=1e5;break;case s.AUTO_1M:Go=1e6;break;default:console.error(`Unknown auto snapshot mode: ${Wo}`),Go=1e5}},ks=(e,t)=>{e>>8==192?M(e,t):D[e]=t,e>=8192&&e<=24575&&x===r.PAUSED&&Yu(le(e)),nc()},As=(e,t,n)=>{let r=0;try{for(let n of t)M(e+r,n),r+=1;js(e,t.length),n!==void 0&&$(n)}catch(e){if(n===void 0)throw e;$(n,`Memory write processed ${r} of ${t.length} bytes; the next byte and earlier writes may have taken effect. ${e instanceof Error?e.message:String(e)}`)}},js=(e,t)=>{if(x===r.PAUSED){let n=/* @__PURE__ */ new Set;for(let r=0;r<t;r++){let t=e+r;t>=8192&&t<=24575&&n.add(le(t))}n.forEach(Yu)}nc()},Ms=(e,t,n)=>{try{vs(),$u(e,t),js(e,t.length),n!==void 0&&$(n)}catch(e){if(n===void 0)throw e;$(n,e instanceof Error?e.message:String(e))}},Ns=(e,t=!0,n=!0)=>{Ho=e,e===`APPLE2P`?S[3]!==`none`&&S[3]!==`videoterm`&&S[3]!==`vidhd`&&(S[3]=`videoterm`):S[3]!==`none`&&S[3]!==`aux`&&S[3]!==`vidhd`&&(S[3]=`aux`),_s=!1,mu(Ho),vs(),t&&Cs(),n&&nc()},Ps=e=>{(e===0||e===2||e===4)&&Uo!==e&&(Uo=e,e===2?(S[2]=`vera`,S[4]===`vera`&&(S[4]=`none`)):e===4?(S[4]=`vera`,S[2]===`vera`&&(S[2]=`none`)):(S[2]===`vera`&&(S[2]=`none`),S[4]===`vera`&&(S[4]=`none`)),_s=!1,vs(),nc())},Fs=e=>{let t={...P},n=Zu(256),r=jn(256,`
       JSR   $D82A
LOOP   JMP   LOOP
`.split(`
`));for(let t=0;t<e.length;t++)D[512+t]=e.charCodeAt(t);D[512+e.length]=0,D.set(r,256),D[184]=0,D[185]=2,P.Accum=e.charCodeAt(0),P.PC=256,setTimeout(()=>{Qu(256,n),md(t)},30)},Is=e=>{hu(e),nc()},Ls=null,Rs=null,zs=()=>{Ls&&=(clearTimeout(Ls),null);let e=performance.now();Rs===null&&(Rs=e),e-Rs>=200?(Rs=null,qo=!0):Ls=setTimeout(()=>{qo=!0,Ls=null,Rs=null},90)},Bs=()=>{Bf(),x===r.IDLE&&(Ss(),x=r.PAUSED),Yo||Xa(),yp(Yo?Ya:null)!==-1&&Ws(r.PAUSED,!0,void 0,{reason:`step`})},Vs=()=>{Bf(),x===r.IDLE&&(Ss(),x=r.PAUSED),j(P.PC,!1)===32?(Yo||Xa(),yp(Yo?Ya:null)!==-1&&Hs()):Bs()},Hs=()=>{Bf(),x===r.IDLE&&(Ss(),x=r.PAUSED),Hf(),Ws(r.RUNNING)},Us=()=>{Xo=[{time:performance.now(),cycles:P.cycleCount}],Vo.reset(performance.now())},Ws=(e,t=!0,n,i)=>{e!==r.RUNNING&&(Ba(`unexpected_stop`),$c()),Mo!==void 0&&Mo!==n&&$(Mo,`Worker operation was superseded`);let a=e===r.NEED_BOOT||e===r.NEED_RESET;Mo=a?n:void 0,vs(),t&&x===r.RUNNING&&e===r.PAUSED&&(Do=!0),x=e,x===r.RUNNING&&Io!==`running`?(Fo++,Io=`running`,Lo=null,Ro=null,zo=null,No>0&&(Po=P.cycleCount)):x===r.PAUSED&&(Io!==`paused`||i!==void 0)?(Fo++,Io=`paused`,Lo=i?.reason??`explicit`,Ro=i?.breakpointAddress??null,zo=i?.memoryWrite??null):x===r.IDLE&&(Io!==`paused`||Lo!==`idle`)&&(Fo++,Io=`paused`,Lo=`idle`,Ro=null,zo=null),x===r.PAUSED?(Pl(),Jo&&=(clearInterval(Jo),0),ar()):x===r.RUNNING&&(ar(!0),Bf(),_o(),Jo||=setInterval(Gc,1e3)),Yo||Xa(),nc(),e!==r.RUNNING&&!a&&Va(P.cycleCount),Us(),wo===0&&(wo=1,lc()),n!==void 0&&!a&&$(n)},Gs=e=>{No=isNaN(e)||e<1?0:e},Ks=e=>{x===r.IDLE?(Ws(r.NEED_BOOT),setTimeout(()=>{Ws(r.NEED_RESET),setTimeout(()=>{e()},200)},200)):e()},qs=(e,t,n)=>{Ks(()=>{Qu(e,t),n&&_d(e)})},Js=(e,t,n=e)=>{vs(),Cs(),Qu(e,t),_d(n),Ws(r.RUNNING,!1)},Ys=e=>{Ks(()=>{pl(e)})},Xs=()=>{if(x===r.IDLE||!To)return/* @__PURE__ */ new Uint8Array;switch(Bo){case l.CURRENT:return nd();case l.MAIN:return rd();case l.AUX:return id();case l.HGR1:return ad();case l.HGR2:return od();case l.NONE:default:return/* @__PURE__ */ new Uint8Array}},Zs=()=>x===r.IDLE||!To||Bo===l.CURRENT?/* @__PURE__ */ new Uint8Array:nd(),Qs=()=>{let e=td(),t=e[105]|e[106]<<8,n=e[107]|e[108]<<8,r=D.slice(t,n+1),i=r.length-1;r[i]=0;for(let e=0;e<i;e+=7){let t=r.slice(e,e+7),n=t[0];if(n===0)break;let i=t[1];if(!(n&128)&&i&128){let n=t[3]|t[4]<<8,i=t[2],a=D.slice(n,n+i);r[e+3]=r.length&255,r[e+4]=r.length>>8&255,r=new Uint8Array([...r,...a])}}return r},$s=()=>x===r.IDLE?``:wd(),ec=!1,tc=()=>(j(E.PB0.isSetAddr,!1),j(E.PB1.isSetAddr,!1),{addressGetTable:O,altChar:E.ALTCHARSET.isSet,basicMemory:Qs(),breakpoints:Rf,button0:E.PB0.isSet,button1:E.PB1.isSet,canGoBackward:uo()>=0,canGoForward:fo()>=0,c800Slot:Gl(),cout:j(57,!1)<<8|j(56,!1),cpuSpeed:wo,currentMemory:Zs(),extraRamSize:64*(Bl+1),execution:{executionSequence:Fo,state:Io,pauseReason:Lo,breakpoint:Ro===null?null:{breakpointId:`bp:${Ro}`,address:Ro},memoryWrite:zo,PC:P.PC,A:P.Accum,X:P.XReg,Y:P.YReg,S:P.StackPtr,PStatus:P.PStatus,machineName:Ho,memoryConfiguration:{slot3Card:S[3],ramWorksKb:64*(Bl+1)}},heatMapCPU:gp(),heatMapCPUMax:_p(),heatMapGetMem:su(),heatMapGetMemMax:lu(),heatMapSetMem:cu(),heatMapSetMemMax:uu(),hires:Xu(),iTempState:eo(),isDebugging:To,isTracing:Yo,lores:Uu(!0),machineName:Ho,memoryDump:Xs(),noDelayMode:!E.COLUMN80.isSet&&E.DHIRES.isSet&&Ho!==`APPLE2P`,ramWorksBank:ql(),runMode:x,s6502:P,showDebugTab:Do,shr:sd(),slotConfig:S,softSwitches:cs(),speedMode:Co,stackString:$s(),textPage:Uu(),timeTravelThumbnails:vo(),tracelog:x===r.PAUSED?Za():[],veraSlot:Uo,vidhdActive:v.active,zeroPage:td()}),nc=()=>{let e=tc();C_(e),ec||(ec=!0,R_(Nl()))},rc=e=>{if(e)for(let t=0;t<e.length;t++)Al(e[t]);else jl();e&&(e[0]<=49167||e[0]>=49232)&&Eu(),nc()},ic=e=>{wl(e.mode,e.enabled),Eu(),nc()},ac=()=>{if(x===r.IDLE||x===r.PAUSED)return;if(x===r.NEED_BOOT){let e=Mo;Mo=void 0,Ss(),Ws(r.RUNNING),e!==void 0&&$(e)}else if(x===r.NEED_RESET){let e=Mo;Mo=void 0,Cs(),Ws(r.RUNNING),e!==void 0&&$(e)}let e=0,t=-1;for(;;){let n=0;if(ms.activeCpu===`Z80`){let e=ms.stepZ80()||4;n=Math.max(1,Math.round(e/2)),P.cycleCount+=n}else n=yp(Yo?Ya:null);if(Ra()||tl(),za()){Ws(r.PAUSED,!1,void 0,{reason:`input-sequence`});break}if(n<0)break;e+=n;let i=P.cycleCount%17030;if(i<4550)E.VBLINV.isSet&&os();else{ss();let e=Math.floor((i-4550)/65);e!==t&&e<192&&(t=e,Yu(e))}if(No>0&&P.cycleCount-Po>=No){No=0,Ws(r.PAUSED,!0,void 0,{reason:`cycle-limit`});break}if(e>=ko)break}Xo.length>120&&Xo.shift(),Xo.push({time:performance.now(),cycles:P.cycleCount});let n=Xo.length>1?(Xo[Xo.length-1].cycles-Xo[0].cycles)/(Xo[Xo.length-1].time-Xo[0].time):0;wo=n<1e4?Math.round(n/10)/100:Math.round(n/100)/10,st(),rl(),nc(),Wo!==s.AUTO_OFF&&P.cycleCount-Ko>=Go&&(Ko=P.cycleCount,zs()),qo&&(qo=!1,po())},oc=null,sc=()=>Vo.advance(performance.now(),Oo,ac,()=>performance.now()),cc=e=>{oc?.close(),oc=e,e.onmessage=()=>{try{sc()}finally{e.postMessage({type:`ack`})}}},lc=()=>{sc();let e=x===r.PAUSED?20:Vo.delay(performance.now());setTimeout(lc,e)},uc={address:1037,data:[201,206,202,213,210],keymap:{},joystick:null,gamepad:null,rumble:null,setup:()=>{Ns(`APPLE2EU`,!1)},helptext:`Injured Engine
(c) 1984 Imagic, Inc.
Concept: Dave Johnson
Program: Tom McWilliams
Graphics: Karen Elliott
Tech Support: Dave Boisvert

Keyboard Controls:
T         Select, look at text
I         Inspect part(s)
R         Repair/replace part(s)
P         Price list
E, <ESC>  Main screen
A, S      Scroll text back
Z, X      Scroll text forward
Y         Yes
N         No
O         Open throttle
C         Close throttle`},dc=14,fc=14,pc={address:28268,data:[173,0,192],keymap:{N:`\b`,M:``,",":`\b`,".":``},joystick:null,gamepad:null,rumble:()=>{let e=j(182,!1);dc<40&&e<dc&&A_({startDelay:220,duration:300,weakMagnitude:1,strongMagnitude:0}),dc=e,e=j(183,!1),fc<40&&e<fc&&A_({startDelay:220,duration:300,weakMagnitude:0,strongMagnitude:1}),fc=e},setup:null,helptext:`KARATEKA
Jordan Mechner, Brøderbund 1984
Press K for Keyboard control
Press J for Joystick control

KEYBOARD
Fighting stance:
Q A Z     punch high, middle, low
W S X     kick high, middle, low
M . →     advance
N , ←     retreat
Space     stand up

Standing up:
B         bow
M . →     run forward
N , ←     stop
Space     fighting stance

JOYSTICK
Push the joystick up to stand up, and release it to get into a fighting stance.

Fighting stance:
Button 1: punch
Button 0: kick
Move the joystick up and down to control the height of your punches  and kicks. Move it right to advance and left to retreat.

To run forward, start from a standing position. Then move the joystick to the upper right. Press button 1 to bow.
`},mc={address:25078,data:[141,16,192],keymap:{A:`J`,S:`K`,D:`L`,W:`I`,"\b":`U`,"":`O`},gamepad:null,joystick:null,rumble:null,setup:()=>{M(46793,234),M(46794,234)},helptext:`Lode Runner by Doug Smith
(c) 1983 Brøderbund Software
_____________________________________________
Joystick (Ctrl+J):   move
Button 0:   dig left
Button 1:   dig right

Keyboard (Ctrl+K):
   W
A     D
   S
Left arrow    dig left
Right arrow   dig right

Keyboard original controls:
   I
J     L
   K
U       dig left
O       dig right
ESC     pause game
_____________________________________________
Other Controls:
Ctrl+A        abort man
Ctrl+J        joystick mode
Ctrl+K        keyboard mode
Ctrl+R        reset game
Ctrl+S        toggle sound
Ctrl+X        flip joystick x-axis
Ctrl+Y        flip joystick y-axis
Ctrl+Shift+6  next level (no high score)
Ctrl+Shift+2  add life (no high score)
_____________________________________________
Editor:
From demo mode, press Ctrl+E
E        edit
P        play
I        initialize
C        clear level
M        move (copy level)
S        clear high scores
I/J/K/M  move cursor
0-9      make shapes
Ctrl+S   save level
Ctrl+Q   quit editor
`},hc=e=>{switch(e){case 0:w(`A`);break;case 1:w(`C`,50);break;case 2:w(`O`);break;case 3:w(`T`);break;case 4:w(`\x1B`);break;case 5:w(`\r`);break;case 6:break;case 7:break;case 8:C(`N`),w(`'`);break;case 9:C(`Y`),w(`1`);break;case 10:break;case 11:break;case 12:break;case 13:w(` `);break;case 14:break;case 15:w(`	`);break;case-1:return}},gc=.5,_c={address:768,data:[141,74,3,132],keymap:{},gamepad:hc,joystick:(e,t)=>{if(t)return e;let n=(e[0]<-.5?`\b`:e[0]>gc?``:``)+(e[1]<-.5?`\v`:e[1]>gc?`
`:``);return n||(n=e[2]<-.5?`L\b`:e[2]>gc?`L`:``,n||=e[3]<-.5?`L\v`:e[3]>gc?`L
`:``),n&&w(n,200),[0,0,0,0]},rumble:null,setup:null,helptext:`Nox Archaist, Mark Lemmert
6502 Workshop, 2021
_____________________________________________
Arrows (Left thumb)  movement
A (A button)         attack
C (B button)         cast spell
O (X button)         open or operate object
T (Y button)         talk
L (Right thumb)      look
SPACE (Dpad down)    pass turn
RETURN (RB button)   ready item
TAB  (Dpad right)    inventory
ESC  (LB button)     flee from battle

_____ ADVENTURING _____
B  board transport or mount
D  dig (ruins only)
G  get current location
H  hide and camp
I  ignite torch
J  jump with your horse
N  new character order
Q  quick save game
S  search
W  wait for a number of hours
X  exit transport or mount
Y  yell, go fast on horse/mount
/  quest log
V  volume/sound toggle
=  toggle character icon

_____ COMBAT _____
F  fire cannon (ships only)
SHIFT+8   toggle combat math
+/−  fast/slow scroll speed
8    pause text scroll

_____ INVENTORY & SHOPPING _____
TAB     switch to next menu (or press 1-7)
ARROWS  scroll through items or pages
SPACE   next character
RETURN  ready/unready item
I/U/D   Info/Use/Discard item
B/S  switch to buy/sell (shop)
RETURN buy or sell item (shop)
ESC    exit inventory/shop

_____ NPC DIALOG _____
Keywords NAME, JOB, JOIN
TAB  toggle voice mode
ESC  exit conversation`},vc={address:41642,data:[67,82,79],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`Julius Erving and Larry Bird Go One-on-One
Electronic Arts, Eric Hammond, 1983

To Leave Demo: Press the joystick button or the space bar.

To Choose Game Options:
1. Move the joystick up and down (or press SPACE) to move the highlight from option group to option group; press RETURN to enter the highlighted group.

2. Move the joystick right and left (or press SPACE) to move from option to option within a group after that group has been entered; press RETURN to select the highlighted option.

To Return to the Options Screen: Press CtrlR. (This command should also be used to recover if the program ever begins to behave erratically.)

T       Time Out
Ctrl+S  Turn Sound On/Off
!       Turn Slow Motion On/Off
ESC     Pause game; pressing ESC repeatedly single steps the action, any key restarts.

PLAYING DEFENSE FROM THE KEYBOARD
A     Move Up
Z     Move Down
←     Move Left
→     Move Right
SPACE Go For the Steal or the Block
Other keys (except T or ESC): Stop Moving

To change these, select CHANGE KEYBOARD and enter new choices.

Note: When defense is played from the keyboard, play will freeze after every turnover (whether caused by a score, a steal or a defensive rebound). To resume play after the offensive and defensive players have traded joystick and keyboard, press any key.
`},yc={address:55645,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`Prince of Persia
Jordan Mechner, Brøderbund 1989

Running, jumping, climbing:
Run: move joystick in desired direction, release to stop
Take careful steps: hold button while moving the joystick
Jump/climb up: move joystick up
Jump forward: move joystick up diagonally
Running jump: run, then move joystick up diagonally
Hang from ledge: hold button, to drop release button, to pull up onto ledge, move joystick up
Climb down: step to edge, turn around, move joystick down
If you fall within reach of a ledge, grab onto it by pressing a button
Duck: move joystick down, release to stand up
Pick up object: stand in front of object, press button

Fighting:
Release joystick, you will automatically draw your sword
Strike: press button
Advance/retreat: move joystick
Block a strike: move joystick up as opponent strikes
Stop fighting: move joystick down, press button to draw sword again

ESC: Freeze frame, single frame advance
Ctrl+J: joystick control
Ctrl+K: keyboard control
Ctrl+R: ends game
Ctrl+A: restart level
Ctrl+S: sound on/off
Ctrl+N: music on/off
Ctrl+G: save game
Ctrl+L: load game (during title screen)
Ctrl+X: flip vertical joystick axis
Ctrl+Y: flip horizontal joystick axis
Space:  see remaining time

KEYBOARD
Movement:
U I O
J K L
Button: Option/Alt key
`},bc={address:30110,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`The Print Shop

Total Reprint is a port of The Print Shop Color (1986) to ProDOS. Some notable features:

* All Broderbund graphic libraries
* Additional openly licensed 3rd party graphics and fonts
* Unified UI for selecting 3rd party graphics and borders
* All libraries available from hard drive (no swapping floppies!)

Total Reprint is © 2025 by 4am and licensed under the MIT open source license.
All original code is available on <a href="https://github.com/a2-4am/4print" target="_blank" rel="noopener noreferrer">GitHub</a>.

Program and graphic libraries are © their respective authors.`},xc={address:16962,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:()=>{j(14799,!1)===255&&A_({startDelay:0,duration:1e3,weakMagnitude:1,strongMagnitude:0})},setup:()=>{M(3178,99)},helptext:`Robotron: 2084
(c) 1982 Williams Electronics, Inc.
(c) 1983 Atari, Inc.
Written by Steve Hays

This "Robotron4Joy" patch by Nick Westgate

Press <Space> to start game
1) One joystick
2) Gamepad with two joysticks

ESC       Pause (Space to resume)
Ctrl+Q    Quit current game
Ctrl+R+## Jump to level ##
Ctrl+S    Turn Sound On/Off`},Sc=`SNOGGLE
Jun Wada and Ken Iba
Star Craft (Brøderbund) 1981

KEYBOARD
A      up
Z      down
N ← ,  left
M → .  right
`,Cc=e=>{switch(e){case 1:M(109,255);break;case 12:C(`A`);break;case 13:C(`Z`);break;case 14:C(`\b`);break;case 15:C(``)}},wc=.75,Tc=[{address:34918,data:[32,0,96],keymap:{},joystick:null,gamepad:null,rumble:null,setup:()=>{M(25025,173),M(25036,64)},helptext:Sc},{address:7291,data:[173,0,192],keymap:{N:`\b`,M:``,",":`\b`,".":``},joystick:e=>{let t=e[0]<-.75?`\b`:e[0]>wc?``:e[1]<-.75?`A`:e[1]>wc?`Z`:``;return t&&C(t),e},gamepad:Cc,rumble:null,setup:null,helptext:Sc}],Ec={address:24907,data:[44,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`<b>Tass Times in Tonetown</b>
Activision 1986
Designed by Michael Berlyn and Muffy McClung Berlyn
Apple ][ version by B. Heineman, Interplay Productions
Artwork by Todd Camasta
Advent code by Brian Fargo and Steve Neilsen

In Tass Times in Tonetown, you explore a bizarre city filled with eccentric characters and strange locations. Your goal is to solve puzzles, interact with the townspeople, and ultimately uncover the secrets of Tonetown.

<img src="disks/tasstimes_cover.jpg"/>

<a href="https://archive.org/details/Tass_Times_in_Tonetown_Manual_HQ/" target="_blank">Full Manual</a>

<a href="https://archive.org/details/Tass_Times-Newspaper/" target="_blank">Game Newspaper</a>

<a href="https://archive.org/details/tass-times-in-tone-town-source-code" target="_blank">Source Code</a>
`},Dc={address:28948,data:[213,204,212],keymap:{},gamepad:null,joystick:null,rumble:null,setup:null,helptext:`Ultima IV: Quest of the Avatar
by Lord British
(c) 1985 Origin Systems
_____________________________________________
Arrows movement
A      attack, plus direction
B      board transport or mount horse
C      cast spell, plus player and spell first letter
D      down ladder to next level
E      enter towne, castle, or structure
F      fire cannon, plus direction
G      get chest
H      hole up and camp
I      ignite torch
J      jimmy a lock, plus direction
K      climb up
L      locate position (requires special item)
M      mix reagents
N      new character order
O      open door, plus direction
P      peer at gem
Q      quit and save game
R      ready weapon
S      search
T      talk, plus direction
U      use item
V      volume, toggle sound
W      wear armour
X      exit transport or mount
Y      yell, speed up or slow down horse
Z      display stats/attributes
---
* Special Note: Talking with the people found in the game is one of the most important features of Ultima IV to master. It is virtually impossible to solve thy quests without talking to virtually all people in each towne. Each person with whom thou dost Talk is capable of a full conversation. They can be asked about their “Name,” “Job,” and “Health.” You may “Look” again at their visual description. From this information thou shouldst be able to discern what else they might know, hinted at directly by use of the precise words in the conversation. E.g., if thou were to ask Dupré about his “Job” and he were to respond “I am hunting Gremlins,” thou might think to ask him about “Hunting” or “Gremlins” - about either of which he might offer some insight.

Each of these people might ask of thee a question as well; be sure to answer the question honestly, for dishonesty will be remembered and not reflect well upon thee for the rest of the game. Often thou shalt not know what to ask a townsperson until thou hast been told by another: E.g., Iolo the Bard might tell thee to ask Shamino the Ranger about swords. Even if thou hadst met Shamino earlier thou wouldst not have known to ask him about swords, and thus thou wouldst have to seek him out again if thou dost wish that knowledge.

Some of the people that thou shalt meet may be willing to become thy travelling companions. If thou dost wish for a character to become a player in thy party, thou must ask them to “Join” thee. Tis most wise to strengthen thy party as rapidly as possible, up to the seven companions thou shalt need to complete the game. When thou art through with a conversation, then speak the word “Bye” as an accepted means of politely ending thy conversation.

Be sure to keep a journal of thy travels! Many of the clues to solving the quests of Ultima IV are contained in the various and diverse conversations thou might have with the various townsfolk. It would be next to impossible to solve this game without some means of referring back to prior conversa- tions held during play.

Be sure to thoroughly explore the cities and townes! Many of the quests within Ultima IV are contained entirely within individual cities. Tis wisest to spend a great deal of time seeking out the answers that lie hidden in each one of the various townes of Britannia, before moving on to another.

NOTE: During thy conversations with people in Ultima IV, thou may feel the impulse to show thy generosity to less fortunate fellows. Thou may do so by saying: “Give”.
`},Oc={address:514,data:[85,76,84,73,77,65,53],keymap:{},gamepad:null,joystick:null,rumble:null,setup:()=>{M_(1)},helptext:`Ultima V: Warriors of Destiny
by Lord British
(c) 1987 Origin Systems
_____________________________________________
Arrows    movement
A         attack
B         board transport or mount
C         cast spell
E         enter towne, castle, or structure
F         fire cannon
G         get gold, food, or items
H         hole up and camp
I         ignite torch
J         jimmy a lock
K         climb up or down
L         look
M         mix reagents
N         new character order
O         open door or chest
P         push object
Q         quit and save game
R         ready equipment
S         search
T         talk
U         use item
V         view area
X         exit transport or mount
Y         yell, go fast on ship
Z         display stats/attributes
1-6       set active character
0         clear active character
SPACE     pass turn
ESC       abort command, exit combat
Ctrl+S    toggle sound
Ctrl+T    toggle speed
Ctrl+V    set music volume 0-9
---
For Dual Mockingboard Support:
1) Open Settings (gear icon) and assign Mockingboard to both Slot 4 & Slot 5.
2) In Ultima V, go to Activate Music -> Change Music Configuration, add Mockingboard A to Slot 4 and Slot 5, and press Enter.
3) A total of 12 voices will be initialized. Press the initial letter of any song title to play music (e.g., Ultima Theme & Stones use 7–8 polyphonic voices).

For MIDI Support:
1) Open Settings (gear icon) and assign Passport MIDI Card to Slot 2.
2) In Audio Configuration (music icon), select Apple2TS Built-in MIDI Synthesizer. If using External MIDI, launch a WebMIDI-supported player/synthesizer (such as https://signalmidi.app/ or Munt MT-32 emulator) in a separate tab or app and grant WebMIDI access.
3) In Ultima V, navigate to Activate Music -> Change Music Configuration, add Passport to Slot 2, and press Enter.
4) In the MIDI Information screen, select Channel 1 (default) and 16 voices, then enter numbers 1–15 for "MIDI Number" for each song (where Ultima Theme is '1' and Rule Britannia is '15'). Press Enter on each song title to test playback.

`},kc={address:46999,data:[173,0,192],keymap:{},gamepad:null,joystick:null,rumble:null,setup:null,helptext:`Wizardry
Andrew Greenberg and Robert Woodhead
Sir-Tech Software, 1981

____ Adventuring ____
W  forward
A  left
D  right
K  kick through a door
S  update status area
C  camp
T  combat message delay time (ms)
Q  quick plotting - see the LOMILWA spell
I  inspect for dead bodies

____ Combat ____
F  fight (# for group)
P  parry
S  cast spell
U  use an item
R  run!
D  dispell undead
`},Ac=`<b>Castle Wolfenstein</b>
Silas Warner, Muse Software 1981

World War II is raging across Europe, and Castle Wolfenstein has been occupied by the Nazis and converted into their HQ. You have just been captured behind enemy lines and await interrogation and torture by the dreaded SS in the dungeons of Castle Wolfenstein. A dying cellmate bequeaths you your only hope - a gun and ten bullets.

Your Mission: Find the war plans and escape from Castle Wolfenstein ALIVE!

<a href="https://archive.org/details/muse-castle-wolfenstein-a2-ph/" target="_blank">Detailed instructions</a>

<b>KEYBOARD</b>
<b>Q W E</b>
<b>A S D</b>    Movement (<b>S</b> = Stop)
<b>Z X C</b>

<b>I O P</b>
<b>K L ;</b>    Aim gun (<b>L</b> = Fire)
<b>, . /</b>

<b>Space</b>  Search guards, unlock doors & chests
<b>T</b>      Throw grenade
<b>U</b>      Use contents of chest
<b>RETURN</b> Inventory

<b>JOYSTICK</b>
Left button (0):  Hold down and move joystick to aim, or press button to holster
Right button (1): Shoot
X button:  Search/unlock
Y button:  Use chest contents
RB button: Throw grenade
LB button: Inventory`,jc=e=>{switch(e){case 0:Be();break;case 1:Ve();break;case 2:w(` `);break;case 3:w(`U`);break;case 4:w(`\r`);break;case 5:w(`T`);break;case 9:{let e=Wu();e.includes(`'N'`)?C(`N`):e.includes(`'S'`)?C(`S`):e.includes(`NUMERIC KEY`)?C(`1`):C(`N`);break}case 10:Be()}},Mc=()=>{M(5128,0),M(5130,4);let e=5210;M(e,234),M(e+1,234),M(e+2,234),e=5224,M(e,234),M(e+1,234),M(e+2,234)},Nc=()=>{j(49178,!1)<128&&j(49181,!1)<128&&A_({startDelay:0,duration:200,weakMagnitude:1,strongMagnitude:0})},Pc={address:3205,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:Ac},Fc={address:4745,data:[173,0,192],keymap:{},joystick:null,gamepad:jc,rumble:Nc,setup:Mc,helptext:Ac},Ic={address:2926,data:[169,0,133],keymap:{},joystick:null,gamepad:e=>{switch(e){case 0:Be();break;case 1:Ve();break;case 2:w(` `);break;case 3:w(`U`);break;case 4:w(`\r`);break;case 5:w(`:`);break;case 9:{let e=Wu();e.includes(`'N'`)?C(`N`):e.includes(`'S'`)?C(`S`):e.includes(`NUMERIC KEY`)?C(`1`):C(`N`);break}case 10:Be()}},rumble:null,setup:null,helptext:`<b>Beyond Castle Wolfenstein</b>
Silas Warner, Muse Software 1981

<a href="https://archive.org/details/beyondcastlewolfensteinmusesoftware/" target="_blank">Detailed instructions</a>

Find the bomb, locate the private conference room, and leave the bomb, timed to detonate! Then return to the courtyard from which you entered the bunker. Good luck!

<b>KEYBOARD</b>
<b>Q W E</b>
<b>A S D</b>    Movement (<b>S</b> = Stop)
<b>Z X C</b>

<b>I O P</b>
<b>K L ;</b>    Aim gun (<b>L</b> = Fire)
<b>, . /</b>

<b>:</b>    Switch weapons (gun or dagger)
<b>B</b>    Bomb drop or pick up
<b>F</b>    Use first aid kit
<b>H</b>    Holster gun
<b>M</b>    Give money to bribe guard
<b>R</b>    Reset bomb
<b>U</b>    Use contents of open closet
<b>1-5</b>  Use pass
<b>Ctrl+T</b>  Use tool kit
<b>Ctrl+K</b>  Use key
<b>SPACE</b>   Search guards, unlock closets
<b>ESC</b>     Save game and exit
<b>RETURN</b>  Inventory

Open Closet: Aim gun and press SPACE
Unlock Closet: Aim gun then use number keys for 3-digit combo
Search Dead Guards: Stand over body and press SPACE
Drag Dead Guards: Stand next to body, aim gun at body and press SPACE

<b>JOYSTICK</b>
Left button (0):  Hold down and move joystick to aim, or press button to holster
Right button (1): Shoot
X button:  Search guards or open closet
Y button:  Use contents of open closet
RB button: Switch weapons
LB button: Inventory`},Lc=[],Rc=e=>{Array.isArray(e)?Lc.push(...e):Lc.push(e)};Rc(pt),Rc(mt),Rc(ht),Rc(gt),Rc(uc),Rc(pc),Rc(mc),Rc(_c),Rc(vc),Rc(yc),Rc(bc),Rc(xc),Rc(Tc),Rc(Ec),Rc(Dc),Rc(Oc),Rc(kc),Rc(Fc),Rc(Pc),Rc(Ic);let zc=(e,t,n)=>{let r=!n;switch(e){case 0:r&&Be();break;case 1:r&&Ve();break;case 12:Ue(n?3:1,-1);break;case 13:Ue(n?3:1,1);break;case 14:Ue(n?2:0,-1);break;case 15:Ue(n?2:0,1)}},Bc={address:0,data:[],keymap:{},gamepad:null,joystick:e=>e,rumble:null,setup:null,helptext:` `},Vc=!0,Hc=e=>{Vc=e},Uc=()=>{if(Vc){for(let e of Lc)if(ed(e.address,e.data))return e}return Bc},Wc=e=>{let t=Uc();return t===Bc?e:e.toUpperCase()in t.keymap?t.keymap[e.toUpperCase()]:e},Gc=(e=!1)=>{if(e){j_(` `),M_(0);return}let t=Uc();t!==Bc&&(j_(t.helptext?t.helptext:` `),t.setup&&t.setup())},Kc=e=>{N(49152,e|128,16),N(49168,e&255|128,16)},qc=0,Jc=!1,Yc=0,Xc=null,Zc=()=>!!(Xc||ol!==``||Jc||zu(49152)>=128),Qc=(e,t)=>{let n=Xc;if(!n)return;Xc=null,clearTimeout(n.timeout),qc=0,il(),al();let r={outcome:e,keysDelivered:n.currentIndex,keyMayHaveBeenObserved:t};n.onFinish?.(r),n.resolve(r)},$c=()=>{Qc(`interrupted`,!0)},el=async({keys:e,timeoutMs:t},n,r)=>{if(e.length<1||e.length>32||Array.from(e).some(e=>{let t=e.charCodeAt(0);return e.length!==1||t<1||t>255})||!Number.isInteger(t)||t<1||t>12e4)throw Error(`Invalid key sequence`);if(Zc()){let e={outcome:`input_busy`,keysDelivered:0,keyMayHaveBeenObserved:!1};return n?.(e),e}let i=Array.from(e,e=>Wc(e).charCodeAt(0));return qc=0,new Promise(e=>{Xc={keys:i,currentIndex:0,strobeCleared:!1,timeout:setTimeout(()=>Qc(`timeout`,!0),t),onFinish:n,onConsumed:r,resolve:e},Kc(i[0])})},tl=()=>{let e=Xc;e?.strobeCleared&&(al(),e.currentIndex+=1,e.onConsumed?.(),e.currentIndex===e.keys.length?Qc(`completed`,!1):(e.strobeCleared=!1,Kc(e.keys[e.currentIndex])))},nl=e=>{$c(),!e.isDown||e.key<0?(Jc=!1,qc=0,al()):(Jc=!0,qc=Wc(String.fromCharCode(e.key)).charCodeAt(0),Kc(qc),e.saveSnapShot&&zs(),e.repeat?Yc=performance.now()+600:qc=0)},rl=()=>{if(!qc)return;let e=performance.now();e<Yc||(Kc(qc),Yc=e+75)},il=()=>{let e=zu(49152),t=e&127;N(49152,t,16),Xc&&e>=128&&(Xc.strobeCleared=!0)},al=()=>{let e=zu(49168)&127;N(49168,e,16)},ol=``,sl=1e9,cl=0,ll=()=>{let e=performance.now();if(cl++,ol!==``&&cl>2&&(zu(49152)<128||e-sl>3800)){cl=0,sl=e;let t=ol.charCodeAt(0);Kc(t),ol=ol.slice(1)}},ul=``,C=e=>{e===ul&&ol.length>0||(ul=e,ol+=e)},dl=0,w=(e,t=300)=>{let n=performance.now();n-dl<t||(dl=n,C(e))},fl=e=>{$c();let t=String.fromCharCode(e);t=Wc(t),C(t),ll()},pl=e=>{$c(),e.length===1&&(e=Wc(e)),C(e)},ml=[],hl=/* @__PURE__ */ new Set,T=(e,t,n,r=!1,i=null)=>{let a={offAddr:e,onAddr:t,isSetAddr:n,writeOnly:r,isSet:!1,setFunc:i};return e>=49152&&(ml[e-49152]=a),t>=49152&&(ml[t-49152]=a),n>=49152&&(ml[n-49152]=a),a},gl=()=>Math.floor(180*Math.random()),_l=()=>Math.floor(256*Math.random()),vl=e=>{let t=zu(e&65527);N(e,t&128|gl()&127)},yl=(e,t)=>{e&=11,t?(E.BSR_PREWRITE.isSet=!1,e&1||(E.BSR_WRITE.isSet=!1)):e&1?E.BSR_PREWRITE.isSet?E.BSR_WRITE.isSet=!0:E.BSR_PREWRITE.isSet=!0:(E.BSR_PREWRITE.isSet=!1,E.BSR_WRITE.isSet=!1),E.BSRBANK2.isSet=e<=3,E.BSRREADRAM.isSet=[0,3,8,11].includes(e)},E={STORE80:T(49152,49153,49176,!0),AUXRAMREAD:T(49154,49155,49171,!0),AUXRAMWRITE:T(49156,49157,49172,!0),INTCXROM:T(49158,49159,49173,!0),INTC8ROM:T(49194,0,0),ALTZP:T(49160,49161,49174,!0),SLOTC3ROM:T(49162,49163,49175,!0),COLUMN80:T(49164,49165,49183,!0),ALTCHARSET:T(49166,49167,49182,!0),KBRDSTROBE:T(49168,0,0,!1),BSRBANK2:T(0,0,49169),BSRREADRAM:T(0,0,49170),VBLINV:T(0,0,49177),CASSOUT:T(49184,0,0),NEWVIDEO:T(0,0,49193),SPEAKER:T(49200,0,0,!1,(e,t)=>{N(49200,gl()),w_(t)}),GCSTROBE:T(49216,0,0),EMUBYTE:T(0,0,49231,!1,()=>{N(49231,205)}),TEXT:T(49232,49233,49178),MIXED:T(49234,49235,49179),PAGE2:T(49236,49237,49180),HIRES:T(49238,49239,49181),AN0:T(49240,49241,0),AN1:T(49242,49243,0),AN2:T(49244,49245,0),DHIRES:T(49247,49246,0),CASSIN1:T(0,0,49248,!1,()=>{N(49248,gl())}),PB0:T(0,0,49249,!1,e=>{Ze(e,gl())}),PB1:T(0,0,49250,!1,e=>{Ze(e,gl())}),PB2:T(0,0,49251,!1,e=>{Ze(e,gl())}),JOYSTICK0:T(0,0,49252,!1,(e,t)=>{Xe(t,gl())}),JOYSTICK1:T(0,0,49253,!1,(e,t)=>{Xe(t,gl())}),JOYSTICK2:T(0,0,49254,!1,(e,t)=>{Xe(t,gl())}),JOYSTICK3:T(0,0,49255,!1,(e,t)=>{Xe(t,gl())}),CASSIN2:T(0,0,49256,!1,e=>{vl(e)}),PB0_MIRROR:T(0,0,49257,!1,e=>{vl(e)}),PB1_MIRROR:T(49258,0,0,!1,e=>{vl(e)}),PB2_MIRROR:T(49259,0,0,!1,e=>{vl(e)}),JOYSTICK0_MIRROR:T(0,0,49260,!1,e=>{vl(e)}),JOYSTICK1_MIRROR:T(49261,0,0,!1,e=>{vl(e)}),JOYSTICK2_MIRROR:T(0,0,49262,!1,e=>{vl(e)}),JOYSTICK3_MIRROR:T(0,0,49263,!1,e=>{vl(e)}),BANKSEL:T(49267,0,0),ACCELCTRL:T(49268,0,0),VIDEO7_160:T(0,0,0),VIDEO7_MONO:T(0,0,0),VIDEO7_MIXED:T(0,0,0),BSR_PREWRITE:T(49280,0,0),BSR_WRITE:T(49288,0,0)};E.TEXT.isSet=!0;let bl=!0,xl=0,Sl=e=>{if(bl!==e){if(e)switch(E.VIDEO7_160.isSet=!1,E.VIDEO7_MONO.isSet=!1,E.VIDEO7_MIXED.isSet=!1,xl=xl<<1&2,xl|=+!E.COLUMN80.isSet,xl){case 0:break;case 1:E.VIDEO7_160.isSet=!0;break;case 2:E.VIDEO7_MIXED.isSet=!0;break;case 3:E.VIDEO7_MONO.isSet=!0}bl=e}},Cl={"160x192":E.VIDEO7_160,monochrome:E.VIDEO7_MONO,mixed:E.VIDEO7_MIXED},wl=(e,t)=>{Cl[e].isSet=t},Tl=[49152,49153,49165,49167,49168,49200,49236,49237,49183],El=(e,t)=>8192+e%8*1024+128*(Math.trunc(e/8)&7)+40*Math.trunc(e/64)+t,Dl=(e,t,n)=>{if(e>1048575&&!Tl.includes(e)){let r=+(zu(e)>128);console.log(`${n} $${m(P.PC)}: $${m(e)} [${r}] ${t?`write`:``}`)}if(e<=49183&&pu()===`APPLE2P`){!t&&e<=49167&&ll(),e>=49168&&il(),e!==49152&&e!==49168&&N(e,gl());return}if(e>=49280&&e<=49295){yl(e&-5,t);return}let r=ml[e-49152];if(e<=49167)t||ll();else if(e===49168||e<=49183&&t)il();else if(e>=49264&&e<=49279){if(Ye(n),N(e,gl()),!r)return}else if(!r){hl.has(e)||(console.error(`Unknown softswitch `+m(e)),hl.add(e)),N(e,gl());return}if(r.setFunc)(e===r.offAddr||e===r.onAddr)&&(r.isSet=e===r.onAddr),r.setFunc(e,n);else if(e===E.DHIRES.offAddr?Sl(!0):e===E.DHIRES.onAddr&&Sl(!1),e===r.offAddr||e===r.onAddr){if((!r.writeOnly||t)&&(kl[r.offAddr-49152]===void 0?r.isSet=e===r.onAddr:kl[r.offAddr-49152]=e===r.onAddr),r.isSetAddr){let e=zu(r.isSetAddr);N(r.isSetAddr,r.isSet?e|128:e&127)}if(e>=49184){let t;if(e>=49232&&e<=49247){let e=n%17030-4550;if(e>=0){let r=Math.floor(e/65),i=n%65,a=El(r,i);t=j(a,!1)}else t=_l()}else t=gl();N(e,t)}}else if(e===r.isSetAddr){let t=zu(e);N(e,r.isSet?t|128:t&127)}},Ol=()=>{for(let e in E){let t=e;kl[E[t].offAddr-49152]===void 0?E[t].isSet=!1:kl[E[t].offAddr-49152]=!1}kl[E.TEXT.offAddr-49152]===void 0?E.TEXT.isSet=!0:kl[E.TEXT.offAddr-49152]=!0,xl=0,bl=!0},kl=[],Al=e=>{if(e>=49280&&e<=49295){yl(e&-5,!1);return}let t=ml[e-49152];t?(kl[t.offAddr-49152]===void 0&&(kl[t.offAddr-49152]=t.isSet),t.isSet=e===t.onAddr):console.error(`overrideSoftSwitch: Unknown softswitch `+m(e))},jl=()=>{kl.forEach((e,t)=>{e!==void 0&&(ml[t].isSet=e)}),kl.length=0},Ml=[],Nl=()=>{if(Ml.length===0)for(let e in E){let t=E[e],n=t.onAddr>0,r=t.writeOnly?` (write)`:``;if(t.offAddr>0){let i=m(t.offAddr)+` `+e;Ml[t.offAddr]=i+(n?`-OFF`:``)+r}if(t.onAddr>0){let n=m(t.onAddr)+` `+e;Ml[t.onAddr]=n+`-ON`+r}if(t.isSetAddr>0){let n=m(t.isSetAddr)+` `+e;Ml[t.isSetAddr]=n+`-STATUS`+r}}return Ml[49152]=`C000 KBRD/STORE80-OFF`,Ml},Pl=()=>{for(let e in E){let t=E[e];if(t.isSetAddr){let e=zu(t.isSetAddr);N(t.isSetAddr,t.isSet?e|128:e&127)}}},Fl=()=>`${E.ALTZP.isSet?`0`:`-`}${E.AUXRAMREAD.isSet?`R`:`-`}${E.AUXRAMWRITE.isSet?`W`:`-`}  ${E.BSRREADRAM.isSet?`R`:`-`}${E.BSR_WRITE.isSet?`W`:`-`}${E.BSRBANK2.isSet?`2`:`1`}${E.STORE80.isSet?`  ✓`:``}`,Il=[197,58,163,92,197,58,163,92],Ll=new class{constructor(){this.bits=[],this.pattern=Array(64),this.patternIdx=0,this.reset=()=>{this.patternIdx=0},this.checkPattern=e=>e===(Il[Math.floor(this.patternIdx/8)]>>this.patternIdx%8&1),this.calcBits=()=>{let e=e=>{this.bits.push(e&8?1:0),this.bits.push(e&4?1:0),this.bits.push(e&2?1:0),this.bits.push(e&1?1:0)},t=t=>{e(Math.floor(t/10)),e(Math.floor(t%10))},n=/* @__PURE__ */ new Date,r=n.getFullYear()%100,i=n.getDate(),a=n.getDay()+1,o=n.getMonth()+1,s=n.getHours(),c=n.getMinutes(),l=n.getSeconds(),u=n.getMilliseconds()/10;this.bits=[],t(r),t(o),t(i),t(a),t(s),t(c),t(l),t(u)},this.access=e=>{e&4?this.reset():this.checkPattern(e&1)?(this.patternIdx++,this.patternIdx===64&&this.calcBits()):this.reset()},this.read=e=>{let t=-1;return this.bits.length>0?e&4&&(t=this.bits.pop()):this.access(e),t}}},Rl=81920,zl=83712,Bl=0,Vl=n,Hl=()=>Vl+(Bl+1)*65536+256,Ul=()=>Hl()/256-1,D=new Uint8Array(Hl()).fill(0),Wl=(/* @__PURE__ */ new Uint8Array(8)).fill(0),Gl=()=>zu(49194),Kl=e=>{N(49194,e)},ql=()=>zu(49267),Jl=e=>{N(49267,e)},O=/* @__PURE__ */ new Uint32Array(257),Yl=/* @__PURE__ */ new Uint32Array(257),Xl=16777215,Zl=()=>ql()<=Bl,Ql=e=>Zl()?383+ql()*256+e:Ul(),$l=e=>Zl()?383+ql()*256+e:Xl,eu=`APPLE2EE`,tu=/* @__PURE__ */ new Float64Array(65536),nu=/* @__PURE__ */ new Float64Array(65536),ru=0,iu=0,au=0,ou=0,su=()=>To?tu:/* @__PURE__ */ new Float64Array,cu=()=>To?nu:/* @__PURE__ */ new Float64Array,lu=()=>({value:ru,index:iu}),uu=()=>({value:au,index:ou}),du=()=>{tu.fill(0),ru=0,iu=0},fu=()=>{nu.fill(0),au=0,ou=0},pu=()=>eu,mu=e=>{eu=e;let n=``;switch(e){case`APPLE2P`:n=`AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
LFj/cBg4kBi4UBIBgBEUFxpMFstMHMtMyslMIstIikiYSAiGNa3/z3ggWP+6aGho
aKjKmmiqjvgHmI17BooKCgoKqIz4BihMQMgIeI17BqUASKUBSCy0wK17BYUArfsF
hQGtewaiACyywDD7LLLAEPuBACy2wGiFAWiFAChgCHilAEilAUgstMCtewWFAK37
BYUBogAsssAw+yyywBD7oQCqLLbAaIUBaIUAKGAIeKUASKUBSCy0wKIArXsFhQCt
+wWFAakgLLLAMPssssAQ+4EArXsHyU+wE+57B+YA0OTmAaUBydCQ3KnI0NYstsBo
hQFohQAoYP///////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
oiCgAKIDhjyKCiQ88BAFPEn/KX6wCErQ+5idVgPI6BDlIFj/ur0AAQoKCgqFK6q9
jsC9jMC9isC9icCgUL2AwJgpAwoFK6q9gcCpViCo/IgQ64UmhT2FQakIhScYCL2M
wBD7SdXQ972MwBD7yarQ8+q9jMAQ+8mW8AkokN9JrfAl0NmgA4VAvYzAEPsqhTy9
jMAQ+yU8iNDsKMU90L6lQMVB0Liwt6BWhDy8jMAQ+1nWAqQ8iJkAA9DuhDy8jMAQ
+1nWAqQ8kSbI0O+8jMAQ+1nWAtCHoACiVsow+7EmXgADKl4AAyqRJsjQ7uYn5j2l
Pc0ACKYrkNtMAQgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
AAAAAAAAAAAAAAAAAAAAAG/YZdf43JTZsdsw89jf4duP85jz5PHd8dTxJPIx8kDy
1/Ph8+j2/fZo92735vdX/CD3Jvd092zybvJy8nbyf/JO8mrZVfKF8qXyyvIX87vz
nvNh8kXaPdkR2cjZSNj0AyDZatnb2W3Y69mD58jYr9gS43rn1NqV2KTWadaf20jW
kOsj7K/rCgDe4hLUzd//4o3uru9B6Qnv6u/x7zrwnvBk59bmxeMH5+XmRuZa5obm
keZ5wOd5qed7gel7aOp9lu5QVN9GTt9/z+5/l95kZN9FTsRGT9JORVjUREFUwUlO
UFXUREXMREnNUkVBxEfSVEVY1FBSo0lOo0NBTMxQTE/USExJzlZMSc5IR1KySEfS
SENPTE9SvUhQTE/URFJB11hEUkHXSFRBwkhPTcVST1S9U0NBTEW9U0hMT0HEVFJB
Q8VOT1RSQUPFTk9STUHMSU5WRVJTxUZMQVPIQ09MT1K9UE/QVlRBwkhJTUVNukxP
TUVNuk9ORVLSUkVTVU3FUkVDQUzMU1RPUsVTUEVFRL1MRdRHT1TPUlXOScZSRVNU
T1LFpkdPU1XCUkVUVVLOUkXNU1RP0E/OV0FJ1ExPQcRTQVbFREXGUE9LxVBSSU7U
Q09O1ExJU9RDTEVB0kdF1E5F11RBQqhUz0bOU1BDqFRIRc5B1E5P1FNURdCrraqv
3kFOxE/Svr28U0fOSU7UQULTVVPSRlLFU0NSTqhQRMxQT9NTUdJSTsRMT8dFWNBD
T9NTSc5UQc5BVM5QRUXLTEXOU1RSpFZBzEFTw0NIUqRMRUZUpFJJR0hUpE1JRKQA
TkVYVCBXSVRIT1VUIEZP0lNZTlRB2FJFVFVSTiBXSVRIT1VUIEdPU1XCT1VUIE9G
IERBVMFJTExFR0FMIFFVQU5USVTZT1ZFUkZMT9dPVVQgT0YgTUVNT1LZVU5ERUYn
RCBTVEFURU1FTtRCQUQgU1VCU0NSSVDUUkVESU0nRCBBUlJB2URJVklTSU9OIEJZ
IFpFUs9JTExFR0FMIERJUkVD1FRZUEUgTUlTTUFUQ8hTVFJJTkcgVE9PIExPTsdG
T1JNVUxBIFRPTyBDT01QTEXYQ0FOJ1QgQ09OVElOVcVVTkRFRidEIEZVTkNUSU/O
IEVSUk9SBwAgSU4gAA1CUkVBSwcAuujo6Oi9AQHJgdAhpYbQCr0CAYWFvQMBhYbd
AwHQB6WF3QIB8AeKGGkSqtDYYCDj04VthG44pZblm4VeqKWX5Zyq6JjwI6WWOOVe
hZawA8aXOKWU5V6FlLAIxpWQBLGWkZSI0PmxlpGUxpfGlcrQ8mAKaTawNYVeuuRe
kC5gxHCQKNAExW+QIkiiCZhItZPKEPoghOSi92iVnegw+mioaMRwkAbQBcVvsAFg
ok0k2BADTOnyIPvaIFrbvWDSSCBc2+hoEPUgg9apUKDTIDrbpHbI8AMgGe0g+9qi
3SAu1Ya4hLlG2CCxAKrw7KL/hnaQBiBZ1UwF2KavhmmmsIZqIAzaIFnVhA8gGtaQ
RKABsZuFX6VphV6lnIVhpZuI8ZsYZWmFaYVgpWpp/4Vq5ZyqOKWb5WmosAPoxmEY
ZV6QA8ZfGLFekWDI0PnmX+ZhytDyrQAC8Dilc6R0hW+EcKVphZZlD4WUpGqEl5AB
yISVIJPTpVCkUY3+AYz/AaVtpG6FaYRqpA+5+wGIkZvQ+CBl1qVnpGiFXoRfGKAB
sV7QC6Vpha+laoWwTDzUoATIsV7Q+8iYZV6qoACRXqVfaQDIkV6GXoVfkNKigIYz
IGr94O+QAqLvqQCdAAKK8Au9/wEpf53/AcrQ9akAov+gAWAgDP0pf2CmuMqgBIQT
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
5opMi/4g+OaKTJX+IPjm4DCwE4bwqSwgwN4g+ObgMLAFhiyGLWBMmeEg7PHk8LAI
pfCFLIUthvCpxSDA3iD45uAwsOJgIOzxiqTwwCiw10wA+CAJ8oqkLMAosMqk8EwZ
+CAJ8oqowCiwvKXwTCj4IPjmikxk+CD45sqKyRiwp0xb+yD45opJ/6rohvFgOJAY
ZvJgqf/QAqk/ogCFMobzYKl/okDQ9SBn3SBS56VQxW2lUeVusANMENSlUIVzhW+l
UYV0hXBgIGfdIFLnpVDFc6VR5XSw4KVQxWmlUeVqkNalUIVppVGFakxs1qmrIMDe
pbiF9KW5hfU4ZtildYX2pXaF9yCm2UyY2YbepviG36V1hdqldoXbpXmF3KV6hd2l
9IW4pfWFuaX2hXWl94V2ILcAID7ZTNLXpdqFdaXbhXal3IW4pd2FuabfmkzS10zJ
3rD7pq+GaaawhmogDNogGtalm4VgpZyFYaksIMDeIAza5lDQAuZRIBrWpZvFYKWc
5WGwAWCgALGbkWDmm9AC5pzmYNAC5mGlacWbpWrlnLDmpmGkYNAByoiGaoRpTPLU
rVbArVPATED7rVTATDn7INn3oAOxm6qIsZvpAbAByoVQhlEgzf4gvPdMzf4g2fcg
/f6gArGbxVDIsZvlUbADTBDUILz3TP3+LFXALFLAqUDQCKkgLFTALFPAheatV8Ct
UMCpAIUcpeaFG6AAhBqlHJEaIH70yND25hulGykf0O5gheKG4IThSCnAhSZKSgUm
hSZohScKCgomJwomJwpmJqUnKR8F5oUnisAA8AWgI2kEyOkHsPuE5aq9ufSFMJhK
peSFHLAoYCAR9KUcUSYlMFEmkSZgECOlMEqwBUnAhTBgiBACoCepwIUwhOWlHArJ
wBAGpRxJf4UcYKUwCkmAMN2pgcjAKJDgoACw3Bil0SkE8CWpfyUwMSbQGebqqX8l
MBARGKXRKQTwDrEmRRwlMNAC5upRJpEmpdFl0ykDyQJqsJIwMBilJyy59dAiBiaw
GizN9PAFaR84sBJpI0ilJmmwsAJp8IUmaLACaR9mJmn8hSdgGKUnaQQsufXQ8wYm
kBhp4BgsCPXwEqUmaVBJ8PACSfCFJqXmkAJp4GYmkNFIqQCF4IXhheJoSDjl4EiK
5eGF07AKaEn/aQFIqQDl04XRhdVohdCF1GiF4IbhmBjl4pAESf9p/oXShOJm0zjl
0Kqp/+XRhR2k5bAFCiBl9Dil1GXShdSl1ekAhdWxJkUcJTBRJpEm6NAE5h3wYqXT
sNog0/QYpdRl0IXUpdVl0VDZgYKEiJCgwBz//vr07OHUxbShjXhhSTEY/6UmCqUn
KQMqBSYKCgqF4qUnSkopBwXiheKl5Qpl5QqqyqUwKX/oStD8heGKGGXlkALm4YXg
YIYahBuqSkpKSoXTiikPqry69YTQSQ+qvLv1yITSpOWiAIbqoRqF0aKAhtSG1abn
pdQ4ZdCF1JAEILP0GKXVZdKF1ZADILT0ytDlpdFKSkrQ1OYa0ALmG6Ea0MpghhqE
G6pKSkpKhdOKKQ+qvLr1hNBJD6q8u/XIhNKk5aIAhuqhGoXRooCG1IbVpuel1Dhl
0IXUkAQgnPQYpdVl0oXVkAMgnfTK0OWl0UpKStDU5hrQAuYboRrQymAgZ90gUuek
UaZQwAGQBtAd4BiwGYpImEipLCDA3iD45uDAsAmGnWioaKqlnWBMBvIg+ObgCLD2
vfb2heRgACpVf4Cq1f/JwfANILn2IFf0ILcAycHQ5iDA3iC59oSdqIqmnSA69UwI
9yD45ob5YCD45obnYCD45qXohRql6YUbiqIAwRrwArClCpAD5hsYqLEaZRqqyLEa
ZemFG4YaILcAycXQCSDA3iC59iAR9KX5YCAt90wF9iAt90xh9qkAhT2FP6BQhDzI
hD4g/f4YpXOqyoY+5VBIpXSo6NABiIQ/5VHFbpAC0ANMENSFdIVwhT2F6WiF6IVz
hW+FPCD6/KkDTAL/GKWbZVCFPqWcZVGFP6AEsZsg7+CllIU8pZWFPWCpQIUUIOPf
qQCFFEzw2CD45sqKySiQCukoSCD72mhM7PeFJGDL0tdKCCBH+CipD5ACaeCFLrEm
RTAlLlEmkSZgIAD4xCywEcggDviQ9mkBSCAA+GjFLZD1YKAv0AKgJ4QtoCepAIUw
ICj4iBD2YEhKKQMJBIUnaCkYkAJpf4UmCgoFJoUmYKUwGGkDKQ+FMAoKCgoFMIUw
YEoIIEf4sSYokARKSkpKKQ9gpjqkOyCW/SBI+aE6qEqQCWqwEMmi8Awph0qqvWL5
IHn40ASggKkAqr2m+YUuKQOFL5gpj6qYoAPgivALSpAISkoJIIjQ+siI0PJg////
IIL4SLE6INr9ogEgSvnEL8iQ8aIDwASQ8mioucD5hSy5APqFLakAoAUGLSYsKojQ
+Gm/IO39ytDsIEj5pC+iBuAD8BwGLpAOvbP5IO39vbn58AMg7f3K0OdgiDDnINr9
pS7J6LE6kPIgVvmq6NAByJgg2v2KTNr9ogOpoCDt/crQ+GA4pS+kO6oQAYhlOpAB
yGAEIFQwDYAEkAMiVDMNgASQBCBUMw2ABJAEIFQ7DYAEkAAiRDMNyEQAESJEMw3I
RKkBIkQzDYAEkAEiRDMNgASQJjGHmgAhgYIAAFlNkZKGSoWdrKmso6ik2QDYpKQA
HIocI12LG6Gdih0jnYsdoQApGa5pqBkjJFMbIyRTGaEAGltbpWkkJK6uqK0pAHwA
FZxtnKVpKVOEEzQRpWkjoNhiWkgmYpSIVETIVGhE6JQAtAiEdLQobnT0zEpy8qSK
AKqionR0dHJEaLIysgAiABoaJiZycojIxMomSEREosiFRWhICgoKMANs/gMoIEz/
aIU6aIU7bPADIIL4INr6TGX/2CCE/iAv+yCT/iCJ/q1YwK1awK1dwK1fwK3/zywQ
wNggOv+t8wNJpc30A9AXrfID0A+p4M3zA9AIoAOM8gNMAOBs8gMgYPuiBb38+p3v
A8rQ96nIhgCFAaAHxgGlAcnA8NeN+AexANkB+9DsiIgQ9WwAAOrqII79qUWFQKkA
hUGi+6mgIO39vR76IO39qb0g7f21SiDa/egw6GBZ+gDgRSD/AP8D/zzB0NDMxaDd
28TCwf/D////wdjZ0NOtcMCgAOrqvWTAEATI0PiIYKkAhUitVsCtVMCtUcCpAPAL
rVDArVPAIDb4qRSFIqkAhSCpKIUhqRiFI6kXhSVMIvwgWPygCLkI+5kOBIjQ92Ct
8wNJpY30A2DJjdAYrADAEBPAk9APLBDArADAEPvAg/ADLBDATP37OEws/Ki5SPog
l/sgDP3JzrDuycmQ6snM8ObQ6Orq6urq6urq6urq6urqSEopAwkEhSloKRiQAml/
hSgKCgUohShgyYfQEqlAIKj8oMCpDCCo/K0wwIjQ9WCkJJEo5iSlJMUhsGZgyaCw
76gQ7MmN8FrJivBayYjQycYkEOilIYUkxiSlIsUlsAvGJaUlIMH7ZSCFKGBJwPAo
af2QwPDaaf2QLPDeaf2QXNDppCSlJUggJPwgnvygAGhpAMUjkPCwyqUihSWgAIQk
8OSpAIUk5iWlJcUjkLbGJaUiSCAk/KUohSqlKYUrpCGIaGkBxSOwDUggJPyxKJEq
iBD5MOGgACCe/LCGpCSpoJEoyMQhkPlgOEjpAdD8aOkB0PZg5kLQAuZDpTzFPqU9
5T/mPNAC5j1goEsg2/zQ+Wn+sPWgISDb/MjIiND9kAWgMojQ/awgwKAsymCiCEgg
+vxoKqA6ytD1YCD9/IitYMBFLxD4RS+FL8CAYKQksShIKT8JQJEoaGw4AOZO0ALm
TywAwBD1kSitAMAsEMBgIAz9IKX7IAz9yZvw82ClMkip/4UyvQACIO39aIUyvQAC
yYjwHcmY8Arg+JADIDr/6NATqdwg7f0gjv2lMyDt/aIBivDzyiA1/cmV0AKxKMng
kAIp350AAsmN0LIgnPypjdBbpD2mPCCO/SBA+aAAqa1M7f2lPAkHhT6lPYU/pTwp
B9ADIJL9qaAg7f2xPCDa/SC6/JDoYEqQ6kpKpT6QAkn/ZTxIqb0g7f1oSEpKSkog
5f1oKQ8JsMm6kAJpBmw2AMmgkAIlMoQ1SCB4+2ikNWDGNPCfytAWybrQu4UxpT6R
QOZA0ALmQWCkNLn/AYUxYKIBtT6VQpVEyhD3YLE8kUIgtPyQ92CxPNFC8Bwgkv2x
PCDa/amgIO39qagg7f2xQiDa/ampIO39ILT8kNlgIHX+qRRIIND4IFP5hTqEO2g4
6QHQ72CK8Ae1PJU6yhD5YKA/0AKg/4QyYKkAhT6iOKAb0AipAIU+ojag8KU+KQ/w
BgnAoADwAqn9lACVAWDq6kwA4EwD4CB1/iA//2w6AEzX+mDqYOrq6urqTPgDqUAg
yfygJ6IAQTxIoTwg7f4guvygHWiQ7qAiIO3+8E2iEAog1vzQ+mAgAP5oaNBsIPr8
qRYgyfyFLiD6/KAkIP38sPkg/fygOyDs/IE8RS6FLiC6/KA1kPAg7PzFLvANqcUg
7f2p0iDt/SDt/amHTO39pUhIpUWmRqRHKGCFRYZGhEcIaIVIuoZJ2GAghP4gL/sg
k/4gif7YIDr/qaqFMyBn/SDH/yCn/4Q0oBeIMOjZzP/Q+CC+/6Q0THP/ogMKCgoK
CiY+Jj/KEPilMdAGtT+VPZVB6PDz0AaiAIY+hj+5AALISbDJCpDTaYjJ+rDNYKn+
SLnj/0ilMaAAhDFgvLK+su/Esqm7pqQGlQcCBfAA65Onxpmyyb7BNYzElq8XFysf
g39dzLX8Fxf1A/sDYvpA+g==`;break;case`APPLE2EU`:n=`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
IFTLIGPOxiowCywawDDvpSrJFLDpjQ3AaI17BWiN+wVMUcsIeKAAhCuMAcAsVMCx
KCxVwCCjzixUwLEoIKPOwCiQ7CCRzixVwCCRzixUwChgoBSpoCQyMAIpf5EoyMAo
0PlgSJhKqGiRKOYrpCtgjXsFhSSNewQsH8AQHakAhSSNewSlITjtewXJCLAMhSSp
KDjlJIUkjXsErXsFYEiYSKx7BSABz0mALADPIAbPaKhoYEgkMjACSYAsAM8gBs9o
YLggBs9ghB9IrR/AEDKlH0qocBYIeK1VwJADrVTAsSiorVTAKGiYSFAkaEgIeEit
VcCQA61UwGiRKK1UwChwDqQfcAZosShIUARoSJEoaKQfYEiYSKx7BSABz417BimA
SatMbs9ImEisewWtewYsAM8gBs9oqGhgSAh4rRHASK4SwK2BwK2BwKAAqfiFN6U2
SKkAhTaxNpE2yND55jfQ9WiFNqnDhTdoEA+KEAatgMBMxc+tgcBMxc+KEAatiMBM
xc+ticAoaGCt+wQpAdADIJvNqf+FMq37BCkE8AJGMq17B4UorfsHhSlgKEJMfJvp
/wGJ4OzM0tjpIyLmAAAAAG/YZdf43JTZsdsw89jf4duP85jz5PHd8dTxJPIx8kDy
1/Ph8+j2/fZo92735vdX/CD3Jvd092zybvJy8nbyf/JO8mrZVfKF8qXyyvIX87vz
nvNh8kXaPdkR2cjZSNj0AyDZatnb2W3Y69mD58jYr9gS43rn1NqV2KTWadaf20jW
kOsj7K/rCgDe4hLUzd//4o3uru9B6Qnv6u/x7zrwnvBk59bmxeMH5+XmRuZa5obm
keZ5wOd5qed7gel7aOp9lu5QVN9GTt9/z+5/l95kZN9FTsRGT9JORVjUREFUwUlO
UFXUREXMREnNUkVBxEfSVEVY1FBSo0lOo0NBTMxQTE/USExJzlZMSc5IR1KySEfS
SENPTE9SvUhQTE/URFJB11hEUkHXSFRBwkhPTcVST1S9U0NBTEW9U0hMT0HEVFJB
Q8VOT1RSQUPFTk9STUHMSU5WRVJTxUZMQVPIQ09MT1K9UE/QVlRBwkhJTUVNukxP
TUVNuk9ORVLSUkVTVU3FUkVDQUzMU1RPUsVTUEVFRL1MRdRHT1TPUlXOScZSRVNU
T1LFpkdPU1XCUkVUVVLOUkXNU1RP0E/OV0FJ1ExPQcRTQVbFREXGUE9LxVBSSU7U
Q09O1ExJU9RDTEVB0kdF1E5F11RBQqhUz0bOU1BDqFRIRc5B1E5P1FNURdCrraqv
3kFOxE/Svr28U0fOSU7UQULTVVPSRlLFU0NSTqhQRMxQT9NTUdJSTsRMT8dFWNBD
T9NTSc5UQc5BVM5QRUXLTEXOU1RSpFZBzEFTw0NIUqRMRUZUpFJJR0hUpE1JRKQA
TkVYVCBXSVRIT1VUIEZP0lNZTlRB2FJFVFVSTiBXSVRIT1VUIEdPU1XCT1VUIE9G
IERBVMFJTExFR0FMIFFVQU5USVTZT1ZFUkZMT9dPVVQgT0YgTUVNT1LZVU5ERUYn
RCBTVEFURU1FTtRCQUQgU1VCU0NSSVDUUkVESU0nRCBBUlJB2URJVklTSU9OIEJZ
IFpFUs9JTExFR0FMIERJUkVD1FRZUEUgTUlTTUFUQ8hTVFJJTkcgVE9PIExPTsdG
T1JNVUxBIFRPTyBDT01QTEXYQ0FOJ1QgQ09OVElOVcVVTkRFRidEIEZVTkNUSU/O
IEVSUk9SBwAgSU4gAA1CUkVBSwcAuujo6Oi9AQHJgdAhpYbQCr0CAYWFvQMBhYbd
AwHQB6WF3QIB8AeKGGkSqtDYYCDj04VthG44pZblm4VeqKWX5Zyq6JjwI6WWOOVe
hZawA8aXOKWU5V6FlLAIxpWQBLGWkZSI0PmxlpGUxpfGlcrQ8mAKaTawNYVeuuRe
kC5gxHCQKNAExW+QIkiiCZhItZPKEPoghOSi92iVnegw+mioaMRwkAbQBcVvsAFg
ok0k2BADTOnyIPvaIFrbvWDSSCBc2+hoEPUgg9apUKDTIDrbpHbI8AMgGe0g+9qi
3SAu1Ya4hLlG2CCxAKrw7KL/hnaQBiBZ1UwF2KavhmmmsIZqIAzaIFnVhA8gGtaQ
RKABsZuFX6VphV6lnIVhpZuI8ZsYZWmFaYVgpWpp/4Vq5ZyqOKWb5WmosAPoxmEY
ZV6QA8ZfGLFekWDI0PnmX+ZhytDyrQAC8Dilc6R0hW+EcKVphZZlD4WUpGqEl5AB
yISVIJPTpVCkUY3+AYz/AaVtpG6FaYRqpA+5+wGIkZvQ+CBl1qVnpGiFXoRfGKAB
sV7QC6Vpha+laoWwTDzUoATIsV7Q+8iYZV6qoACRXqVfaQDIkV6GXoVfkNKigIYz
IGr94O+QAqLvqQCdAAKK8Au9/wEpf53/AcrQ9akAov+gAWAgDP0pf2CmuMqgBIQT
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
5opMi/4g+OaKTJX+IPjm4DCwE4bwqSwgwN4g+ObgMLAFhiyGLWBMmeEg7PHk8LAI
pfCFLIUthvCpxSDA3iD45uAwsOJgIOzxiqTwwCiw10wA+CAJ8oqkLMAosMqk8EwZ
+CAJ8oqowCiwvKXwTCj4IPjmikxk+CD45sqKyRiwp0xb+yD45opJ/6rohvFgOJAY
ZvJgqf/QAqk/ogCFMobzYKl/okDQ9SBn3SBS56VQxW2lUeVusANMENSlUIVzhW+l
UYV0hXBgIGfdIFLnpVDFc6VR5XSw4KVQxWmlUeVqkNalUIVppVGFakxs1qmrIMDe
pbiF9KW5hfU4ZtildYX2pXaF9yCm2UyY2YbepviG36V1hdqldoXbpXmF3KV6hd2l
9IW4pfWFuaX2hXWl94V2ILcAID7ZTNLXpdqFdaXbhXal3IW4pd2FuabfmkzS10zJ
3rD7pq+GaaawhmogDNogGtalm4VgpZyFYaksIMDeIAza5lDQAuZRIBrWpZvFYKWc
5WGwAWCgALGbkWDmm9AC5pzmYNAC5mGlacWbpWrlnLDmpmGkYNAByoiGaoRpTPLU
rVbArVPATED7rVTATDn7INn3oAOxm6qIsZvpAbAByoVQhlEgzf4gvPdMzf4g2fcg
/f6gArGbxVDIsZvlUbADTBDUILz3TP3+LFXALFLAqUDQCKkgLFTALFPAheatV8Ct
UMCpAIUcpeaFG6AAhBqlHJEaIH70yND25hulGykf0O5gheKG4IThSCnAhSZKSgUm
hSZohScKCgomJwomJwpmJqUnKR8F5oUnisAA8AWgI2kEyOkHsPuE5aq9ufSFMJhK
peSFHLAoYCAR9KUcUSYlMFEmkSZgECOlMEqwBUnAhTBgiBACoCepwIUwhOWlHArJ
wBAGpRxJf4UcYKUwCkmAMN2pgcjAKJDgoACw3Bil0SkE8CWpfyUwMSbQGebqqX8l
MBARGKXRKQTwDrEmRRwlMNAC5upRJpEmpdFl0ykDyQJqsJIwMBilJyy59dAiBiaw
GizN9PAFaR84sBJpI0ilJmmwsAJp8IUmaLACaR9mJmn8hSdgGKUnaQQsufXQ8wYm
kBhp4BgsCPXwEqUmaVBJ8PACSfCFJqXmkAJp4GYmkNFIqQCF4IXhheJoSDjl4EiK
5eGF07AKaEn/aQFIqQDl04XRhdVohdCF1GiF4IbhmBjl4pAESf9p/oXShOJm0zjl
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
g39dzLX8Fxf1A/sDYvpA+g==`;break;case`APPLE2EE`:n=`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
cM5oYLEoLB/AEBmNAcCEKphFIGqwBK1VwMiYSqixKCxUwKQqLB7AEAbJILACCUBg
SCn/MBat+wRqaEiQDiwewBAJSUAsrM7wAklALB/AEB2NAcBIhCqYRSBKsAStVcDI
mEqoaJEorVTApCpoYJEoaGBImEisewUgRM6NewYpgEmrTM3OSJhIrHsFrXsGIHDO
aKhoYCBxzan/hTKt+wQpBPACRjKteweFKK37B4UprfsFhSVgLBLAED2pBs2z+/A2
ogMsEcAwAqILjbP7LIDArbP7yQbwAegsgcAsgcCgAKn4hTeENrE2kTbI0PnmN9D1
vYDAvYDAYAAAAOmBStAUpD+mPtABiMqKGOU6hT4QAciY5TvQQKQvuT0AkTqIEPgg
SPkgGvwgGvxM4/ylPSCO+Kq9APrFQtATvcD5xUPQDKVEpC7AnfCzxS7wysY90Nzm
RMY18NakNJiqTNL8IMf/rQACyaDwEsmN0AFgIKf/yZPQ5Yrw4iB4/qkDhT0gE/8K
6b7JwpDRCgqiBAomQiZDyhD4xj3w9BDkogUgyMSlRAoKBTXJILAGpjXwAgmAhUSE
NLkAAsm78ATJjdC0TGvP32/YZdf43JTZsdsw89jf4duP85jz5PHd8dTxJPIx8kDy
1/Ph8+j2/fZo92735vdX/CD3Jvd092zybvJy8nbyf/JO8mrZVfKF8qXyyvIX87vz
nvNh8kXaPdkR2cjZSNj0AyDZatnb2W3Y69mD58jYr9gS43rn1NqV2KTWadaf20jW
kOsj7K/rCgDe4hLUzd//4o3uru9B6Qnv6u/x7zrwnvBk59bmxeMH5+XmRuZa5obm
keZ5wOd5qed7gel7aOp9lu5QVN9GTt9/z+5/l95kZN9FTsRGT9JORVjUREFUwUlO
UFXUREXMREnNUkVBxEfSVEVY1FBSo0lOo0NBTMxQTE/USExJzlZMSc5IR1KySEfS
SENPTE9SvUhQTE/URFJB11hEUkHXSFRBwkhPTcVST1S9U0NBTEW9U0hMT0HEVFJB
Q8VOT1RSQUPFTk9STUHMSU5WRVJTxUZMQVPIQ09MT1K9UE/QVlRBwkhJTUVNukxP
TUVNuk9ORVLSUkVTVU3FUkVDQUzMU1RPUsVTUEVFRL1MRdRHT1TPUlXOScZSRVNU
T1LFpkdPU1XCUkVUVVLOUkXNU1RP0E/OV0FJ1ExPQcRTQVbFREXGUE9LxVBSSU7U
Q09O1ExJU9RDTEVB0kdF1E5F11RBQqhUz0bOU1BDqFRIRc5B1E5P1FNURdCrraqv
3kFOxE/Svr28U0fOSU7UQULTVVPSRlLFU0NSTqhQRMxQT9NTUdJSTsRMT8dFWNBD
T9NTSc5UQc5BVM5QRUXLTEXOU1RSpFZBzEFTw0NIUqRMRUZUpFJJR0hUpE1JRKQA
TkVYVCBXSVRIT1VUIEZP0lNZTlRB2FJFVFVSTiBXSVRIT1VUIEdPU1XCT1VUIE9G
IERBVMFJTExFR0FMIFFVQU5USVTZT1ZFUkZMT9dPVVQgT0YgTUVNT1LZVU5ERUYn
RCBTVEFURU1FTtRCQUQgU1VCU0NSSVDUUkVESU0nRCBBUlJB2URJVklTSU9OIEJZ
IFpFUs9JTExFR0FMIERJUkVD1FRZUEUgTUlTTUFUQ8hTVFJJTkcgVE9PIExPTsdG
T1JNVUxBIFRPTyBDT01QTEXYQ0FOJ1QgQ09OVElOVcVVTkRFRidEIEZVTkNUSU/O
IEVSUk9SBwAgSU4gAA1CUkVBSwcAuujo6Oi9AQHJgdAhpYbQCr0CAYWFvQMBhYbd
AwHQB6WF3QIB8AeKGGkSqtDYYCDj04VthG44pZblm4VeqKWX5Zyq6JjwI6WWOOVe
hZawA8aXOKWU5V6FlLAIxpWQBLGWkZSI0PmxlpGUxpfGlcrQ8mAKaTawNYVeuuRe
kC5gxHCQKNAExW+QIkiiCZhItZPKEPoghOSi92iVnegw+mioaMRwkAbQBcVvsAFg
ok0k2BADTOnyIPvaIFrbvWDSSCBc2+hoEPUgg9apUKDTIDrbpHbI8AMgGe0g+9qi
3SAu1Ya4hLlG2CCxAKrw7KL/hnaQBiBZ1UwF2KavhmmmsIZqIAzaIFnVhA8gGtaQ
RKABsZuFX6VphV6lnIVhpZuI8ZsYZWmFaYVgpWpp/4Vq5ZyqOKWb5WmosAPoxmEY
ZV6QA8ZfGLFekWDI0PnmX+ZhytDyrQAC8Dilc6R0hW+EcKVphZZlD4WUpGqEl5AB
yISVIJPTpVCkUY3+AYz/AaVtpG6FaYRqpA+5+wGIkZvQ+CBl1qVnpGiFXoRfGKAB
sV7QC6Vpha+laoWwTDzUoATIsV7Q+8iYZV6qoACRXqVfaQDIkV6GXoVfkNKigIYz
IGr94O+QAqLvqQCdAAKK8Au9/wEpf53/AcrQ9akAov+gAWAgDP0pf2CmuMqgBIQT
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
5opMi/4g+OaKTJX+IPjm4DCwE4bwqSwgwN4g+ObgMLAFhiyGLWBMmeEg7PHk8LAI
pfCFLIUthvCpxSDA3iD45uAwsOJgIOzxiqTwwCiw10wA+CAJ8oqkLMAosMqk8EwZ
+CAJ8oqowCiwvKXwTCj4IPjmikxk+CD45sqKyRiwp0xb+yD45opJ/6rohvFgOJAY
ZvJgqf/QAqk/ogCFMobzYKl/okDQ9SBn3SBS56VQxW2lUeVusANMENSlUIVzhW+l
UYV0hXBgIGfdIFLnpVDFc6VR5XSw4KVQxWmlUeVqkNalUIVppVGFakxs1qmrIMDe
pbiF9KW5hfU4ZtildYX2pXaF9yCm2UyY2YbepviG36V1hdqldoXbpXmF3KV6hd2l
9IW4pfWFuaX2hXWl94V2ILcAID7ZTNLXpdqFdaXbhXal3IW4pd2FuabfmkzS10zJ
3rD7pq+GaaawhmogDNogGtalm4VgpZyFYaksIMDeIAza5lDQAuZRIBrWpZvFYKWc
5WGwAWCgALGbkWDmm9AC5pzmYNAC5mGlacWbpWrlnLDmpmGkYNAByoiGaoRpTPLU
rVbArVPATED7rVTATDn7INn3oAOxm6qIsZvpAbAByoVQhlEgzf4gd/dMzf4g2fcg
/f6gArGbxVDIsZvlUbADTBDUIHf3TP3+LFXALFLAqUDQCKkgLFTALFPAheatV8Ct
UMCpAIUcpeaFG6AAhBqlHJEaIH70yND25hulGykf0O5gheKG4IThSCnAhSZKSgUm
hSZohScKCgomJwomJwpmJqUnKR8F5oUnisAA8AWgI2kEyOkHsPuE5aq9ufSFMJhK
peSFHLAoYCAR9KUcUSYlMFEmkSZgECOlMEqwBUnAhTBgiBACoCepwIUwhOWlHArJ
wBAGpRxJf4UcYKUwCkmAMN2pgcjAKJDgoACw3Bil0SkE8CWpfyUwMSbQGebqqX8l
MBARGKXRKQTwDrEmRRwlMNAC5upRJpEmpdFl0ykDyQJqsJIwMBilJyy59dAiBiaw
GizN9PAFaR84sBJpI0ilJmmwsAJp8IUmaLACaR9mJmn8hSdgGKUnaQQsufXQ8wYm
kBhp4BgsCPXwEqUmaVBJ8PACSfCFJqXmkAJp4GYmkNFIqQCF4IXhheJoSDjl4EiK
5eGF07AKaEn/aQFIqQDl04XRhdVohdCF1GiF4IbhmBjl4pAESf9p/oXShOJm0zjl
0Kqp/+XRhR2k5bAFCiBl9Dil1GXShdSl1ekAhdWxJkUcJTBRJpEm6NAE5h3wYqXT
sNog0/QYpdRl0IXUpdVl0VDZgYKEiJCgwBz//vr07OHUxbShjXhhSTEY/6UmCqUn
KQMqBSYKCgqF4qUnSkopBwXiheKl5Qpl5QqqyqUwKX/oStD8heGKGGXlkALm4YXg
YIYahBuqSkpKSoXTiikPqry69YTQSQ+qvLv1yITSpOWiAIbqoRqF0aKAhtSG1abn
pdQ4ZdCF1JAEILP0GKXVZdKF1ZADILT0ytDlpdFKSkrQ1OYa0ALmG6Ea0MpghhqE
G6pKSkpKhdOKKQ+qvLr1hNBJD6q8u/XIhNKk5aIAhuqhGoXRooCG1IbVpuel1Dhl
0IXUkAQgnPQYpdVl0oXVkAMgnfTK0OWl0UpKStDU5hrQAuYboRrQymAgZ90gUuek
UaZQwAGQBtAd4BiwGYpImEipLCDA3iD45uDAsAmGnWioaKqlnWBMBvIg+ObgCLD2
vfb2heRgACpVf4Cq1f/JwfANILn2IFf0ILcAycHQ5iDA3iC59oSdqIqmnSA69UwI
9yD45ob5YCD45obnYCD45qXohRql6YUbiqIAwRrwArClCpAD5hsYqLEaZRqqyLEa
ZemFG4YaILcAycXQCSDA3iC59iAR9KX5YCAt90wF9iAt90xh9jiQGI0HwCAAxY0G
wLABYEwQ1L0BAhARpQ7wFski8BKlE8lJ8Ay9AAIIyWGQAilfKGC9AAJgSKkgIFzb
aEwk7aUkySEsH8AQBa17BclJYIosH8AwCCyFJDiK5SRg7XsFYAAAAACpQIUUIOPf
qQCFFEzw2CD45sqpKMUhsAKlISDK94YkkNaqIPva0OtKCCBH+CipD5ACaeCFLrEm
RTAlLlEmkSZgIAD4xCywEcggDviQ9mkBSCAA+GjFLZD1YKAv0AKgJ4QtoCepAIUw
ICj4iBD2YEhKKQMJBIUnaCkYkAJpf4UmCgoFJoUmYKUwGGkDKQ+FMAoKCgoFMIUw
YEoIIEf4sSYokARKSkpKKQ9gpjqkOyCW/SBI+aE6qEqQCWqwEMmi8Awph0qqvWL5
IHn40ASggKkAqr2m+YUuqoQqoBBMtPuNBsCiAr0Fw92c/NAHysoQ9IjQ740HwGAA
IIL4SLE6INr9ogEgSvnEL8iQ8aIDwASQ8mioucD5hSy5APqFLakAoAUGLSYsKojQ
+Gm/IO39ytDsIEj5pC+iBuAD8BwGLpAOvbP5IO39vbn58AMg7f3K0OdgiDDnINr9
pS7J6LE6kPIgVvmq6NAByJgg2v2KTNr9ogOpoCDt/crQ+GA4pS+kO6oQAYhlOpAB
yGAEIFQwDYAEkAMiVDMNgASQBCBUMw2ABJAEIFQ7DYAEkAAiRDMNyEQAESJEMw3I
RKkBIkQzDYAEkAEiRDMNgASQJjGHmgAhgYIAAFlNkZKGSoWdrKmso6ik2QDYpKQA
HIocI12LG6Gdih0jnYsdoQApGa5pqBkjJFMbIyRTGaEAGltbpWkkJK6uqK0pAHwA
FZxtnKVpKVOEEzQRpWkjoNhiWkgmYpSIVETIVGhE6JQAtAiEdLQobnT0zEpy8qSK
AKqionR0dHJEaLIysgAiABoaJiZycojIxMomSEREosiFRaVFTPrDjQbAhUUoIEz/
aIU6aIU7bPADIIL4INr6TGX/2CCE/iAv+yCT/iCJ/q1YwK1awKAJILT76q3/zywQ
wNggOv+t8wNJpc30A9AXrfID0A+p4M3zA9AIoAOM8gNMAOBs8gMgYPuiBb38+p3v
A8rQ96nIhgCFAaAFxgGlAcnA8NeN+AexANkB+9DsiIgQ9WwAAAAAII79qUWFQKkA
hUGi+6mgIO39vR76IO39qb0g7f21SiDa/egw6GBZ+gDgRSD/AP8D/zzB8PDs5aDd
28TCwf/D////wdjZ0NOtcMCgAOrqvWTAEATI0PiIYKkAhUitVsCtVMCtUcCpAPAL
rVDArVPAIDb4qRSFIqkAhSCgDNBfqRiFI6kXhSVMIvwgWPygCbkJ/5kOBIjQ92Ct
8wNJpY30A2DJjdAYrADAEBPAk9APLBDArADAEPvAg/ADLBDATP37OEws/Ki5SPog
l/sgIf3JzrDuycmQ6snM8ObQ6AYsFcAIjQfATADBAADgSEopAwkEhSloKRiQAml/
hSgKCgUohShgyYfQEqlAIKj8oMCpDCCo/K0wwIjQ9WCkJJEo5iSlJMUhsGZgyaCw
76gQ7MmN8FrJivBayYjQycYkEOilIYUkxiSlIsUlsNzGJaUlhSiYoATQiQBJwPAo
af2QwPDaaf2QLPDeaf2QXNC6oArQ4ywfwBAEoADwC5hIIHj7aKQ1YKAFTLT7U1xc
AACpAIUk5iWlJcUjkLbGJaAG0LWNBsBs/gNojfgHycGQDY3/z6AApgGFAbEAhgGN
B8BMfMSQAiUyTPf9OJAYhCqgB7B4yNB1OEjpAdD8aOkB0PZg5kLQAuZDpTzFPqU9
5T/mPNAC5j1gjQfAIGfFTMX+jQbAIEr5qd4g7f0gOv9M8PyNBsAg0PggU/mEO4U6
qaGFMyBn/Y0HwEycz7kAAsjJ4ZAGyfuwAinfYKAL0ANMGP0gtPvq6mw4AKADTLT7
6iAM/aAB0PVO+AdMDP3qICH9IKX7ICj9yZvw82CgDyC0+6QknQACIO396urqvQAC
yYjwHcmY8Arg+JADIDr/6NATqdwg7f0gjv2lMyDt/aIBivDzyiA1/cmV0AixKCwf
wDC66p0AAsmN0LwgnPypjdBbpD2mPCCO/SBA+aAAqa1M7f2lPAkHhT6lPYU/pTwp
B9ADIJL9qaAg7f2xPCDa/SC6/JDoYEqQ6kpKpT6QAkn/ZTxIqb0g7f1oSEpKSkog
5f1oKQ8JsMm6kAJpBmw2AEjJoEyV/EiENahoTEb86urGNPCfytAWybrQu4UxpT6R
QOZA0ALmQWCkNLn/AYUxYKIBtT6VQpVEyhD3YLE8kUIgtPyQ92CxPNFC8Bwgkv2x
PCDa/amgIO39qagg7f2xQiDa/ampIO39ILT8kNlgIHX+qRRIIND4IFP5hTqEO2g4
6QHQ72CK8Ae1PJU6yhD5YKA/0AKg/4QyYKkAhT6iOKAb0AipAIU+ojag8KU+KQ/w
BAnAoACUAJUBoA5MtPvqAEwA4EwD4CB1/iA//2w6AEzX+mDqYI0GwGDqTPgDqUCN
B8AgqsXwLKABpUPwBNE80AqIpULRPNADIJL9ILr8kOdgoA0gtPsgAP5oaNBsjQfA
INHFjQbA8DLQI8Hw8OzloK+v5SD9/Mmg8PlgsG3JoNAouQACogfJjfB9yNBjqcUg
7f2p0iDt/SDt/amHTO39pUhIpUWmRqRHKGCFRYZGhEcIaIVIuoZJ2GAghP4gL/sg
k/4gif7YIDr/qaqFMyBn/SDH/yCn/4Q0oBeIMOjZzP/Q+CC+/6Q0THP/ogMKCgoK
CiY+Jj/KEPilMdAGtT+VPZVB6PDz0AaiAIY+hj8g/fzqSbDJCpDTaYjJ+kwb/6n+
SLnj/0ilMaAAhDFgvLK+mu/E7Km7pqQGlQcCBfAA65Onxpmyyb7wNYzWlq8XFysf
g39dzLX8Fxf1A/sDYvr6ww==`}let r=n.replace(/\n/g,``),i=new Uint8Array(bt.Buffer.from(r,`base64`));i[15035]=5,D.set(i,t)},hu=e=>{e=Math.max(64,Math.min(8192,e));let t=Bl;if(Bl=Math.floor(e/64)-1,Bl===t)return;ql()>Bl&&(Jl(0),Eu());let n=Hl();if(Bl<t)D=D.slice(0,n);else{let e=D;D=new Uint8Array(n).fill(255),D.set(e.subarray(0,e.length-256))}D.fill(255,n-256)},gu=!0,_u=e=>{gu=e,Eu()},vu=()=>gu,yu=()=>{let e=gu&&E.AUXRAMREAD.isSet,t=gu&&E.AUXRAMWRITE.isSet,n=gu&&E.PAGE2.isSet,r=gu&&E.STORE80.isSet?n:e,i=gu&&E.STORE80.isSet?n:t,a=gu&&E.STORE80.isSet&&E.HIRES.isSet?n:e,o=gu&&E.STORE80.isSet&&E.HIRES.isSet?n:t;for(let n=2;n<256;n++)O[n]=e?Ql(n):n,Yl[n]=t?$l(n):n;for(let e=4;e<=7;e++)O[e]=r?Ql(e):e,Yl[e]=i?$l(e):e;for(let e=32;e<=63;e++)O[e]=a?Ql(e):e,Yl[e]=o?$l(e):e},bu=()=>{let e=gu&&E.ALTZP.isSet;if(O[0]=e?Ql(0):0,O[1]=e?Ql(1):1,Yl[0]=e?$l(0):0,Yl[1]=e?$l(1):1,E.BSRREADRAM.isSet){for(let t=208;t<=255;t++)O[t]=e?Ql(t):t;if(!E.BSRBANK2.isSet)for(let t=208;t<=223;t++)O[t]=e?Ql(t-16):t-16}else for(let e=208;e<=255;e++)O[e]=256+e-192},xu=()=>{let e=gu&&E.ALTZP.isSet,t=E.BSR_WRITE.isSet;for(let e=192;e<=255;e++)Yl[e]=Xl;if(t){for(let t=208;t<=255;t++)Yl[t]=e?$l(t):t;if(!E.BSRBANK2.isSet)for(let t=208;t<=223;t++)Yl[t]=e?$l(t-16):t-16}},Su=e=>E.INTCXROM.isSet?!1:e!==3||E.SLOTC3ROM.isSet,Cu=()=>!!(E.INTCXROM.isSet||E.INTC8ROM.isSet),wu=e=>{if(e<=7){if(E.INTCXROM.isSet)return;e!==3||E.SLOTC3ROM.isSet||E.INTC8ROM.isSet||(E.INTC8ROM.isSet=!0,Kl(255),Eu()),Gl()===0&&ku[e]&&(Kl(e),Eu())}else E.INTC8ROM.isSet=!1,Kl(0),Eu()},Tu=()=>{O[192]=256;for(let e=1;e<=7;e++){let t=192+e;O[t]=e+(Su(e)?319:256)}if(Cu())for(let e=200;e<=207;e++)O[e]=256+e-192;else{let e=327+8*(Gl()-1);for(let t=0;t<=7;t++){let n=200+t;O[n]=e+t}}},Eu=()=>{yu(),bu(),xu(),Tu();for(let e=0;e<256;e++)O[e]=256*O[e],Yl[e]=256*Yl[e]},Du=/* @__PURE__ */ new Map,Ou=Array(8),ku=/* @__PURE__ */ new Uint8Array(8),Au=(e,n=-1)=>{let r=e>>8==192?e-49280>>4:(e>>8)-192;if(e>=49408&&(wu(r),!Su(r)))return;let i=Ou[r];if(i!==void 0){let r=i(e,n);if(r>=0){let n=e>=49408?81664:t;D[e-49152+n]=r}}},ju=(e,t)=>{Wl[e]=1,Ou[e]=t},Mu=e=>{e<1||e>7||(D.fill(0,Rl+(e-1)*256,Rl+e*256),D.fill(0,zl+(e-1)*2048,zl+e*2048),Wl[e]=0,ku[e]=0,Ou[e]=void 0)},Nu=(e,t,n=0,r=()=>{})=>{if(D.set(t.slice(0,256),Rl+(e-1)*256),Wl[e]=+!!t.some(e=>e!==0),t.length>256){let n=t.length>2304?2304:t.length,r=zl+(e-1)*2048;D.set(t.slice(256,n),r),ku[e]=255}n&&Du.set(n,r)},Pu=()=>{D.fill(255,0,65536),D.fill(255,Vl),D[158]=0,D[159]=0,Kl(0),Jl(0),Eu()},Fu=e=>e===49193&&v.enabled?v.readSoftSwitch():v.enabled&&e>>4===3080+v.slot?v.readIO(e):(e===49240&&_.enabled?_.active=!1:e===49241&&_.enabled&&(_.active=!0),e>=49296?Au(e):Dl(e,!1,P.cycleCount),e>=49232&&Eu(),D[t+e-49152]),k=(e,t)=>{let n=Rl+(e-1)*256+(t&255);return D[n]},A=(e,t,n)=>{if(n>=0){let r=Rl+(e-1)*256+(t&255);D[r]=n&255}},Iu=(e,t,n,r=-1)=>{if(Su(e)&&(t-49280>>4===e||(t>>8)-192===e)){let e=`$${P.PC.toString(16)}: $${t.toString(16)} (${n})`;r>=0&&(e+=` = $${r.toString(16)}`),console.log(e)}},j=(e,t=!0)=>{let n=0,r=e>>>8;if(To&&t){let t=tu[e]+1;tu[e]=t,t>ru&&(ru=t,iu=e)}if(r===192)n=Fu(e);else{if(n=-1,r>=193&&r<=199){if(r===195&&_.enabled){let t=Ll.read(e);n=t>=0?t:_.readMemory(e)}else if(r===195&&v.enabled){if(E.SLOTC3ROM.isSet&&!E.INTCXROM.isSet)n=v.readMemory(e);else{let t=Ll.read(e);n=t>=0?t:-1,Au(e)}}else r==195&&(E.INTCXROM.isSet||!E.SLOTC3ROM.isSet)?(n=Ll.read(e),Au(e)):(Su(r-192)&&!Wl[r-192]&&(n=Math.floor(256*Math.random())),Au(e))}else r>=200&&r<=205&&_.enabled?n=_.readMemory(e):e===53247&&wu(255);if(_.enabled&&_.active&&(e===65008||e===65161||e===64303)&&(_.active=!1),n<0){let t=O[r];n=D[t+(e&255)]}}return t&&Xf(e,n,!1)&&op(e),n},Lu=e=>{let t=e>>>8,n=O[t];return D[n+(e&255)]},Ru=(e,t)=>{e===49193&&v.enabled?(v.writeSoftSwitch(t),E.NEWVIDEO.isSet=!!(t&128)):(e===49240&&_.enabled?_.active=!1:e===49241&&_.enabled&&(_.active=!0),e===49265||e===49267?Jl(t):e>=49296?Au(e,t):Dl(e,!0,P.cycleCount),(e<=49167||e>=49232)&&Eu())},M=(e,t)=>{let r=e>>>8;if(To){let t=nu[e]+1;nu[e]=t,t>au&&(au=t,ou=e)}if(r===192)Kf(e,t,`system`,null),Ru(e,t);else{e===55&&_.enabled&&(t===253?_.active=!1:t===195&&(_.active=!0)),r>=193&&r<=199?(Kf(e,t,`system`,null),Au(e,t)):r>=204&&r<=205&&_.enabled?(Kf(e,t,`system`,null),_.writeMemory(e,t)):e===53247&&(Kf(e,t,`system`,null),wu(255));let i=Yl[r];if(i>=Xl)return;let a=i+(e&255),o=a<65536?`main`:a>=98048?`aux`:`system`,s=o===`aux`?Math.floor((a-n)/65536):null;Kf(e,t,o,s),D[a]=t}Xf(e,t,!0)&&op(e)},zu=e=>D[t+e-49152],N=(e,n,r=1)=>{let i=t+e-49152;D.fill(n,i,i+r)},Bu=1024,Vu=2048,Hu=[0,128,256,384,512,640,768,896,40,168,296,424,552,680,808,936,80,208,336,464,592,720,848,976],Uu=(e=!1)=>{if(_.enabled&&_.active&&!e){if(!E.TEXT.isSet&&!E.MIXED.isSet)return/* @__PURE__ */ new Uint8Array;if(E.TEXT.isSet||!E.MIXED.isSet)return _.getTextPage()}let t=0,r=24,i=!1;if(e){if(E.TEXT.isSet||E.HIRES.isSet)return/* @__PURE__ */ new Uint8Array;r=E.MIXED.isSet?20:24,i=gu&&E.COLUMN80.isSet&&E.DHIRES.isSet}else{if(!E.TEXT.isSet&&!E.MIXED.isSet)return/* @__PURE__ */ new Uint8Array;!E.TEXT.isSet&&E.MIXED.isSet&&(t=20),i=gu&&E.COLUMN80.isSet}if(i){let e=E.PAGE2.isSet&&!E.STORE80.isSet?Vu:Bu,i=new Uint8Array(80*(r-t)).fill(160);for(let a=t;a<r;a++){let r=80*(a-t);for(let t=0;t<40;t++)i[r+2*t+1]=D[e+Hu[a]+t],i[r+2*t]=D[n+e+Hu[a]+t]}return i}if(E.DHIRES.isSet&&!E.COLUMN80.isSet&&E.STORE80.isSet){let e=new Uint8Array(80*(r-t));for(let i=t;i<r;i++){let r=80*(i-t),a=Bu+Hu[i];e.set(D.slice(a,a+40),r),a+=n,e.set(D.slice(a,a+40),r+40)}return e}let a=E.PAGE2.isSet&&!E.STORE80.isSet?Vu:Bu,o=new Uint8Array(40*(r-t));for(let e=t;e<r;e++){let n=40*(e-t),r=a+Hu[e];o.set(D.slice(r,r+40),n)}return o},Wu=()=>bt.Buffer.from(Uu().map(e=>e&=127)).toString(),Gu=/* @__PURE__ */ new Uint8Array(7680),Ku=/* @__PURE__ */ new Uint8Array(15360),qu=Gu,Ju=192,Yu=e=>{let t=E.DHIRES.isSet&&E.COLUMN80.isSet,r=E.DHIRES.isSet&&!E.COLUMN80.isSet&&E.STORE80.isSet,i=E.DHIRES.isSet&&!E.COLUMN80.isSet&&E.VIDEO7_160.isSet,a=E.DHIRES.isSet&&E.COLUMN80.isSet&&E.VIDEO7_MONO.isSet;if(t||i||a||r){e===0&&(qu=Ku,Ju=E.MIXED.isSet?160:192);let t=E.PAGE2.isSet&&!E.STORE80.isSet?16384:8192,r=ce(t,e);for(let t=0;t<40;t++)Ku[e*80+2*t+1]=D[r+t],Ku[e*80+2*t]=D[n+r+t]}else{e===0&&(qu=Gu,Ju=E.MIXED.isSet?160:192);let t=(E.PAGE2.isSet?16384:8192)+40*Math.trunc(e/64)+e%8*1024+128*(Math.trunc(e/8)&7);Gu.set(D.slice(t,t+40),e*40)}},Xu=()=>E.TEXT.isSet||!E.HIRES.isSet?/* @__PURE__ */ new Uint8Array:Ju===192?qu:qu===Gu?qu.slice(0,40*Ju):qu.slice(0,80*Ju),Zu=(e,t=512)=>{let n=new Uint8Array(t),r=0;for(;r<t;){let i=e+r&65535,a=i&255,o=Math.min(256-a,t-r),s=O[i>>>8]+a;n.set(D.subarray(s,s+o),r),r+=o}return n},Qu=(e,t)=>{let n=0;for(;n<t.length;){let r=e+n&65535,i=r&255,a=Math.min(256-i,t.length-n),o=Yl[r>>>8];o<Xl&&D.set(t.subarray(n,n+a),o+i),n+=a}},$u=(e,t)=>{if(!Number.isInteger(e)||e<0||e+t.length>49152)throw Error(`Binary block must fit within main RAM at $0000-$BFFF`);D.set(t,e)},ed=(e,t)=>{for(let n=0;n<t.length;n++)if(j(e+n,!1)!==t[n])return!1;return!0},td=()=>{let e=O[0];return D.slice(e,e+256)},nd=()=>{let e=/* @__PURE__ */ new Uint8Array(65536);for(let t=0;t<256;t++){let n=O[t];e.set(D.slice(n,n+256),t*256)}return e},rd=()=>D.slice(0,65536),id=()=>D.slice(n,163584),ad=()=>D.slice(8192,16384),od=()=>D.slice(16384,24576),sd=()=>!v.enabled||!v.active?/* @__PURE__ */ new Uint8Array:v.extractShrBuffer(D,n),P=f(),cd=!1,ld=()=>{cd=!1},ud=e=>{P.Accum=e},dd=e=>{P.XReg=e},fd=e=>{P.YReg=e},pd=e=>{P.cycleCount=e},md=e=>{hd(),Object.assign(P,e)},hd=()=>{P.Accum=0,P.XReg=0,P.YReg=0,P.PStatus=36,P.StackPtr=255,_d(j(65533,!1)*256+j(65532,!1)),P.flagIRQ=0,P.flagNMI=!1,ld()},gd=e=>{_d((P.PC+e+65536)%65536)},_d=e=>{P.PC=e},vd=e=>{P.PStatus=e|48},yd=e=>(e&128?`N`:`.`)+(e&64?`V`:`.`)+(e&16?`B`:`.`)+(e&8?`D`:`.`)+(e&4?`I`:`.`)+(e&2?`Z`:`.`)+(e&1?`C`:`.`),bd=()=>`${m(P.Accum)}  ${m(P.XReg)}  ${m(P.YReg)}  ${m(P.StackPtr)}  ${m(P.PStatus)}  ${yd(P.PStatus)}`,xd=Array(256).fill(``),Sd=()=>{let e=0;for(;e<256&&xd[e]===``;)e++;return xd.slice(e,256)},Cd=e=>{xd.splice(256-e.length,e.length,...e)},wd=()=>{let e=Zu(256).slice(0,256),t=[];for(let n=255;n>P.StackPtr;n--){let r=`$`+m(e[n]),i=xd[n];xd[n].length>3&&n-1>P.StackPtr&&(xd[n-1]===`JSR`||xd[n-1]===`BRK`||xd[n-1]===`IRQ`?(n--,r+=m(e[n])):i=``),r=(r+`   `).substring(0,6),t.push(m(256+n,4)+`: `+r+i)}return t.join(`
`)},Td=()=>{let e=Zu(256).slice(0,256);for(let t=P.StackPtr-2;t<=255;t++){let n=e[t];if(xd[t].startsWith(`JSR`)&&t-1>P.StackPtr&&xd[t-1]===`JSR`){let r=e[t-1]+1;return(n<<8)+r}}return-1},Ed=(e,t)=>{xd[P.StackPtr]=e,M(256+P.StackPtr,t),P.StackPtr=(P.StackPtr+255)%256},Dd=()=>{P.StackPtr=(P.StackPtr+1)%256;let e=j(256+P.StackPtr);if(isNaN(e))throw Error(`illegal stack value`);return e},Od=()=>!!(P.PStatus&1),F=(e=!0)=>P.PStatus=e?P.PStatus|1:P.PStatus&254,kd=()=>!!(P.PStatus&2),Ad=(e=!0)=>P.PStatus=e?P.PStatus|2:P.PStatus&253,jd=()=>!!(P.PStatus&4),Md=(e=!0)=>P.PStatus=e?P.PStatus|4:P.PStatus&251,Nd=()=>!!(P.PStatus&8),Pd=()=>+!!Nd(),Fd=(e=!0)=>P.PStatus=e?P.PStatus|8:P.PStatus&247,Id=(e=!0)=>P.PStatus=e?P.PStatus|16:P.PStatus&239,Ld=()=>!!(P.PStatus&64),Rd=(e=!0)=>P.PStatus=e?P.PStatus|64:P.PStatus&191,zd=()=>!!(P.PStatus&128),Bd=(e=!0)=>P.PStatus=e?P.PStatus|128:P.PStatus&127,I=e=>{Ad(e===0),Bd(e>=128)},L=(e,t)=>(e+t+256)%256,R=(e,t)=>t*256+e,z=(e,t,n)=>(t*256+e+n+65536)%65536,B=(e,t)=>e>>8==t>>8?0:1,Vd=(e,t)=>{if(e){let e=P.PC;return gd(t>127?t-256:t),3+B(e+2,P.PC+2)}return 2},V=Array(256),H=(e,t,n,r,i,a=!1)=>{console.assert(!V[n],`Duplicate instruction: `+e+` mode=`+t),V[n]={name:e,pcode:n,mode:t,bytes:r,execute:i,is6502:!a}},Hd=(e,t,n)=>{let r=j(e),i=j((e+1)%256),a=z(r,i,P.YReg);t(a);let o=5+B(a,R(r,i));return n&&(o+=Pd()),o},Ud=(e,t,n)=>{let r=j(e),i=j((e+1)%256);t(R(r,i));let a=5;return n&&(a+=Pd()),a},Wd=e=>{let t=+!!Od(),n=P.Accum+e+t&255,r=(P.Accum&15)+(e&15)+t,i=0;r>=10&&(r=r+6&15,i=16);let a=(P.Accum&240)+(e&240)+i+r,o=a,s=P.Accum<=127&&e<=127,c=P.Accum>=128&&e>=128;Rd((a&255)>=128?s:c),F(a>=160),Od()&&(a+=96),P.Accum=a&255,pu()===`APPLE2EE`?I(P.Accum):(Ad(n===0),Bd(!!(o&128)))},Gd=e=>{let t=P.Accum+e+ +!!Od();F(t>=256),t%=256;let n=P.Accum<=127&&e<=127,r=P.Accum>=128&&e>=128;Rd(t>=128?n:r),P.Accum=t,I(P.Accum)},Kd=e=>{Nd()?Wd(j(e)):Gd(j(e))};H(`ADC`,d.IMM,105,2,e=>(Pd()?Wd(e):Gd(e),2+Pd())),H(`ADC`,d.ZP_REL,101,2,e=>(Kd(e),3+Pd())),H(`ADC`,d.ZP_X,117,2,e=>(Kd(L(e,P.XReg)),4+Pd())),H(`ADC`,d.ABS,109,3,(e,t)=>(Kd(R(e,t)),4+Pd())),H(`ADC`,d.ABS_X,125,3,(e,t)=>{let n=z(e,t,P.XReg);return Kd(n),4+Pd()+B(n,R(e,t))}),H(`ADC`,d.ABS_Y,121,3,(e,t)=>{let n=z(e,t,P.YReg);return Kd(n),4+Pd()+B(n,R(e,t))}),H(`ADC`,d.IND_X,97,2,e=>{let t=L(e,P.XReg);return Kd(R(j(t),j(t+1))),6+Pd()}),H(`ADC`,d.IND_Y,113,2,e=>Hd(e,Kd,!0)),H(`ADC`,d.IND,114,2,e=>Ud(e,Kd,!0),!0);let qd=e=>{P.Accum&=j(e),I(P.Accum)};H(`AND`,d.IMM,41,2,e=>(P.Accum&=e,I(P.Accum),2)),H(`AND`,d.ZP_REL,37,2,e=>(qd(e),3)),H(`AND`,d.ZP_X,53,2,e=>(qd(L(e,P.XReg)),4)),H(`AND`,d.ABS,45,3,(e,t)=>(qd(R(e,t)),4)),H(`AND`,d.ABS_X,61,3,(e,t)=>{let n=z(e,t,P.XReg);return qd(n),4+B(n,R(e,t))}),H(`AND`,d.ABS_Y,57,3,(e,t)=>{let n=z(e,t,P.YReg);return qd(n),4+B(n,R(e,t))}),H(`AND`,d.IND_X,33,2,e=>{let t=L(e,P.XReg);return qd(R(j(t),j(t+1))),6}),H(`AND`,d.IND_Y,49,2,e=>Hd(e,qd,!1)),H(`AND`,d.IND,50,2,e=>Ud(e,qd,!1),!0);let Jd=e=>{let t=j(e);j(e),F((t&128)==128),t=(t<<1)%256,M(e,t),I(t)};H(`ASL`,d.IMPLIED,10,1,()=>(F((P.Accum&128)==128),P.Accum=(P.Accum<<1)%256,I(P.Accum),2)),H(`ASL`,d.ZP_REL,6,2,e=>(Jd(e),5)),H(`ASL`,d.ZP_X,22,2,e=>(Jd(L(e,P.XReg)),6)),H(`ASL`,d.ABS,14,3,(e,t)=>(Jd(R(e,t)),6)),H(`ASL`,d.ABS_X,30,3,(e,t)=>{let n=z(e,t,P.XReg);return Jd(n),6+B(n,R(e,t))}),H(`BCC`,d.ZP_REL,144,2,e=>Vd(!Od(),e)),H(`BCS`,d.ZP_REL,176,2,e=>Vd(Od(),e)),H(`BEQ`,d.ZP_REL,240,2,e=>Vd(kd(),e)),H(`BMI`,d.ZP_REL,48,2,e=>Vd(zd(),e)),H(`BNE`,d.ZP_REL,208,2,e=>Vd(!kd(),e)),H(`BPL`,d.ZP_REL,16,2,e=>Vd(!zd(),e)),H(`BVC`,d.ZP_REL,80,2,e=>Vd(!Ld(),e)),H(`BVS`,d.ZP_REL,112,2,e=>Vd(Ld(),e)),H(`BRA`,d.ZP_REL,128,2,e=>Vd(!0,e),!0);let Yd=e=>{Ad((P.Accum&e)===0),Bd(!!(e&128)),Rd(!!(e&64))};H(`BIT`,d.ZP_REL,36,2,e=>(Yd(j(e)),3)),H(`BIT`,d.ABS,44,3,(e,t)=>(Yd(j(R(e,t))),4)),H(`BIT`,d.IMM,137,2,e=>(Ad((P.Accum&e)===0),2),!0),H(`BIT`,d.ZP_X,52,2,e=>(Yd(j(L(e,P.XReg))),4),!0),H(`BIT`,d.ABS_X,60,3,(e,t)=>{let n=z(e,t,P.XReg);return Yd(j(n)),4+B(n,R(e,t))},!0);let Xd=(e,t,n=0)=>{cd=!0;let r=(P.PC+n)%65536,i=j(t),a=j(t+1);Ed(`${e} $`+m(a)+m(i),Math.trunc(r/256)),Ed(e,r%256),Id(e===`BRK`),Ed(`P`,P.PStatus),pu()===`APPLE2EE`&&Fd(!1),Md();let o=z(i,a,e===`BRK`?-1:0);_d(o)},Zd=()=>(Id(),Xd(`BRK`,65534,2),7);H(`BRK`,d.IMPLIED,0,1,Zd);let Qd=e=>e||cd?0:(Id(!1),Xd(`IRQ`,65534),7),$d=()=>(Xd(`NMI`,65530),7);H(`CLC`,d.IMPLIED,24,1,()=>(F(!1),2)),H(`CLD`,d.IMPLIED,216,1,()=>(Fd(!1),2)),H(`CLI`,d.IMPLIED,88,1,()=>(Md(!1),2)),H(`CLV`,d.IMPLIED,184,1,()=>(Rd(!1),2));let ef=e=>{let t=j(e);F(P.Accum>=t),I((P.Accum-t+256)%256)},tf=e=>{let t=j(e);F(P.Accum>=t),I((P.Accum-t+256)%256)};H(`CMP`,d.IMM,201,2,e=>(F(P.Accum>=e),I((P.Accum-e+256)%256),2)),H(`CMP`,d.ZP_REL,197,2,e=>(ef(e),3)),H(`CMP`,d.ZP_X,213,2,e=>(ef(L(e,P.XReg)),4)),H(`CMP`,d.ABS,205,3,(e,t)=>(ef(R(e,t)),4)),H(`CMP`,d.ABS_X,221,3,(e,t)=>{let n=z(e,t,P.XReg);return tf(n),4+B(n,R(e,t))}),H(`CMP`,d.ABS_Y,217,3,(e,t)=>{let n=z(e,t,P.YReg);return ef(n),4+B(n,R(e,t))}),H(`CMP`,d.IND_X,193,2,e=>{let t=L(e,P.XReg);return ef(R(j(t),j(t+1))),6}),H(`CMP`,d.IND_Y,209,2,e=>Hd(e,ef,!1)),H(`CMP`,d.IND,210,2,e=>Ud(e,ef,!1),!0);let nf=e=>{let t=j(e);F(P.XReg>=t),I((P.XReg-t+256)%256)};H(`CPX`,d.IMM,224,2,e=>(F(P.XReg>=e),I((P.XReg-e+256)%256),2)),H(`CPX`,d.ZP_REL,228,2,e=>(nf(e),3)),H(`CPX`,d.ABS,236,3,(e,t)=>(nf(R(e,t)),4));let rf=e=>{let t=j(e);F(P.YReg>=t),I((P.YReg-t+256)%256)};H(`CPY`,d.IMM,192,2,e=>(F(P.YReg>=e),I((P.YReg-e+256)%256),2)),H(`CPY`,d.ZP_REL,196,2,e=>(rf(e),3)),H(`CPY`,d.ABS,204,3,(e,t)=>(rf(R(e,t)),4));let af=e=>{let t=L(j(e),-1);M(e,t),I(t)};H(`DEC`,d.IMPLIED,58,1,()=>(P.Accum=L(P.Accum,-1),I(P.Accum),2),!0),H(`DEC`,d.ZP_REL,198,2,e=>(af(e),5)),H(`DEC`,d.ZP_X,214,2,e=>(af(L(e,P.XReg)),6)),H(`DEC`,d.ABS,206,3,(e,t)=>(af(R(e,t)),6)),H(`DEC`,d.ABS_X,222,3,(e,t)=>{let n=z(e,t,P.XReg);return j(n),af(n),7}),H(`DEX`,d.IMPLIED,202,1,()=>(P.XReg=L(P.XReg,-1),I(P.XReg),2)),H(`DEY`,d.IMPLIED,136,1,()=>(P.YReg=L(P.YReg,-1),I(P.YReg),2));let of=e=>{P.Accum^=j(e),I(P.Accum)};H(`EOR`,d.IMM,73,2,e=>(P.Accum^=e,I(P.Accum),2)),H(`EOR`,d.ZP_REL,69,2,e=>(of(e),3)),H(`EOR`,d.ZP_X,85,2,e=>(of(L(e,P.XReg)),4)),H(`EOR`,d.ABS,77,3,(e,t)=>(of(R(e,t)),4)),H(`EOR`,d.ABS_X,93,3,(e,t)=>{let n=z(e,t,P.XReg);return of(n),4+B(n,R(e,t))}),H(`EOR`,d.ABS_Y,89,3,(e,t)=>{let n=z(e,t,P.YReg);return of(n),4+B(n,R(e,t))}),H(`EOR`,d.IND_X,65,2,e=>{let t=L(e,P.XReg);return of(R(j(t),j(t+1))),6}),H(`EOR`,d.IND_Y,81,2,e=>Hd(e,of,!1)),H(`EOR`,d.IND,82,2,e=>Ud(e,of,!1),!0);let sf=e=>{let t=L(j(e),1);M(e,t),I(t)};H(`INC`,d.IMPLIED,26,1,()=>(P.Accum=L(P.Accum,1),I(P.Accum),2),!0),H(`INC`,d.ZP_REL,230,2,e=>(sf(e),5)),H(`INC`,d.ZP_X,246,2,e=>(sf(L(e,P.XReg)),6)),H(`INC`,d.ABS,238,3,(e,t)=>(sf(R(e,t)),6)),H(`INC`,d.ABS_X,254,3,(e,t)=>{let n=z(e,t,P.XReg);return j(n),sf(n),7}),H(`INX`,d.IMPLIED,232,1,()=>(P.XReg=L(P.XReg,1),I(P.XReg),2)),H(`INY`,d.IMPLIED,200,1,()=>(P.YReg=L(P.YReg,1),I(P.YReg),2)),H(`JMP`,d.ABS,76,3,(e,t)=>(_d(z(e,t,-3)),3)),H(`JMP`,d.IND,108,3,(e,t)=>{let n=R(e,t);return e=j(n),t=j((n+1)%65536),_d(z(e,t,-3)),6}),H(`JMP`,d.IND_X,124,3,(e,t)=>{let n=z(e,t,P.XReg);return e=j(n),t=j((n+1)%65536),_d(z(e,t,-3)),6},!0),H(`JSR`,d.ABS,32,3,(e,t)=>{let n=(P.PC+2)%65536;return Ed(`JSR $`+m(t)+m(e),Math.trunc(n/256)),Ed(`JSR`,n%256),_d(z(e,t,-3)),6});let cf=e=>{P.Accum=j(e),I(P.Accum)};H(`LDA`,d.IMM,169,2,e=>(P.Accum=e,I(P.Accum),2)),H(`LDA`,d.ZP_REL,165,2,e=>(cf(e),3)),H(`LDA`,d.ZP_X,181,2,e=>(cf(L(e,P.XReg)),4)),H(`LDA`,d.ABS,173,3,(e,t)=>(cf(R(e,t)),4)),H(`LDA`,d.ABS_X,189,3,(e,t)=>{let n=z(e,t,P.XReg);return cf(n),4+B(n,R(e,t))}),H(`LDA`,d.ABS_Y,185,3,(e,t)=>{let n=z(e,t,P.YReg);return cf(n),4+B(n,R(e,t))}),H(`LDA`,d.IND_X,161,2,e=>{let t=L(e,P.XReg);return cf(R(j(t),j((t+1)%256))),6}),H(`LDA`,d.IND_Y,177,2,e=>Hd(e,cf,!1)),H(`LDA`,d.IND,178,2,e=>Ud(e,cf,!1),!0);let lf=e=>{P.XReg=j(e),I(P.XReg)};H(`LDX`,d.IMM,162,2,e=>(P.XReg=e,I(P.XReg),2)),H(`LDX`,d.ZP_REL,166,2,e=>(lf(e),3)),H(`LDX`,d.ZP_Y,182,2,e=>(lf(L(e,P.YReg)),4)),H(`LDX`,d.ABS,174,3,(e,t)=>(lf(R(e,t)),4)),H(`LDX`,d.ABS_Y,190,3,(e,t)=>{let n=z(e,t,P.YReg);return lf(n),4+B(n,R(e,t))});let uf=e=>{P.YReg=j(e),I(P.YReg)};H(`LDY`,d.IMM,160,2,e=>(P.YReg=e,I(P.YReg),2)),H(`LDY`,d.ZP_REL,164,2,e=>(uf(e),3)),H(`LDY`,d.ZP_X,180,2,e=>(uf(L(e,P.XReg)),4)),H(`LDY`,d.ABS,172,3,(e,t)=>(uf(R(e,t)),4)),H(`LDY`,d.ABS_X,188,3,(e,t)=>{let n=z(e,t,P.XReg);return uf(n),4+B(n,R(e,t))});let df=e=>{let t=j(e);j(e),F((t&1)==1),t>>=1,M(e,t),I(t)};H(`LSR`,d.IMPLIED,74,1,()=>(F((P.Accum&1)==1),P.Accum>>=1,I(P.Accum),2)),H(`LSR`,d.ZP_REL,70,2,e=>(df(e),5)),H(`LSR`,d.ZP_X,86,2,e=>(df(L(e,P.XReg)),6)),H(`LSR`,d.ABS,78,3,(e,t)=>(df(R(e,t)),6)),H(`LSR`,d.ABS_X,94,3,(e,t)=>{let n=z(e,t,P.XReg);return df(n),6+B(n,R(e,t))}),H(`NOP`,d.IMPLIED,234,1,()=>2);let ff=e=>{P.Accum|=j(e),I(P.Accum)};H(`ORA`,d.IMM,9,2,e=>(P.Accum|=e,I(P.Accum),2)),H(`ORA`,d.ZP_REL,5,2,e=>(ff(e),3)),H(`ORA`,d.ZP_X,21,2,e=>(ff(L(e,P.XReg)),4)),H(`ORA`,d.ABS,13,3,(e,t)=>(ff(R(e,t)),4)),H(`ORA`,d.ABS_X,29,3,(e,t)=>{let n=z(e,t,P.XReg);return ff(n),4+B(n,R(e,t))}),H(`ORA`,d.ABS_Y,25,3,(e,t)=>{let n=z(e,t,P.YReg);return ff(n),4+B(n,R(e,t))}),H(`ORA`,d.IND_X,1,2,e=>{let t=L(e,P.XReg);return ff(R(j(t),j(t+1))),6}),H(`ORA`,d.IND_Y,17,2,e=>Hd(e,ff,!1)),H(`ORA`,d.IND,18,2,e=>Ud(e,ff,!1),!0),H(`PHA`,d.IMPLIED,72,1,()=>(Ed(`PHA`,P.Accum),3)),H(`PHP`,d.IMPLIED,8,1,()=>(Ed(`PHP`,P.PStatus|16),3)),H(`PHX`,d.IMPLIED,218,1,()=>(Ed(`PHX`,P.XReg),3),!0),H(`PHY`,d.IMPLIED,90,1,()=>(Ed(`PHY`,P.YReg),3),!0),H(`PLA`,d.IMPLIED,104,1,()=>(P.Accum=Dd(),I(P.Accum),4)),H(`PLP`,d.IMPLIED,40,1,()=>(vd(Dd()),4)),H(`PLX`,d.IMPLIED,250,1,()=>(P.XReg=Dd(),I(P.XReg),4),!0),H(`PLY`,d.IMPLIED,122,1,()=>(P.YReg=Dd(),I(P.YReg),4),!0);let pf=e=>{let t=j(e);j(e);let n=+!!Od();F((t&128)==128),t=(t<<1)%256|n,M(e,t),I(t)};H(`ROL`,d.IMPLIED,42,1,()=>{let e=+!!Od();return F((P.Accum&128)==128),P.Accum=(P.Accum<<1)%256|e,I(P.Accum),2}),H(`ROL`,d.ZP_REL,38,2,e=>(pf(e),5)),H(`ROL`,d.ZP_X,54,2,e=>(pf(L(e,P.XReg)),6)),H(`ROL`,d.ABS,46,3,(e,t)=>(pf(R(e,t)),6)),H(`ROL`,d.ABS_X,62,3,(e,t)=>{let n=z(e,t,P.XReg);return pf(n),6+B(n,R(e,t))});let mf=e=>{let t=j(e);j(e);let n=Od()?128:0;F((t&1)==1),t=t>>1|n,M(e,t),I(t)};H(`ROR`,d.IMPLIED,106,1,()=>{let e=Od()?128:0;return F((P.Accum&1)==1),P.Accum=P.Accum>>1|e,I(P.Accum),2}),H(`ROR`,d.ZP_REL,102,2,e=>(mf(e),5)),H(`ROR`,d.ZP_X,118,2,e=>(mf(L(e,P.XReg)),6)),H(`ROR`,d.ABS,110,3,(e,t)=>(mf(R(e,t)),6)),H(`ROR`,d.ABS_X,126,3,(e,t)=>{let n=z(e,t,P.XReg);return mf(n),6+B(n,R(e,t))}),H(`RTI`,d.IMPLIED,64,1,()=>(vd(Dd()),Id(!1),_d(R(Dd(),Dd())-1),6)),H(`RTS`,d.IMPLIED,96,1,()=>(_d(R(Dd(),Dd())),6));let hf=e=>{let t=pu()===`APPLE2EE`,n=+!Od(),r=255-e,i=P.Accum+r+(1-n),a=i&255,o=i>=256,s=P.Accum<=127&&r<=127,c=P.Accum>=128&&r>=128;Rd(i%256>=128?s:c);let l=(P.Accum&15)-(e&15)-n;if(i=P.Accum-e-n,t)i<0&&(i-=96),l<0&&(i-=6);else{let t=(P.Accum&240)-(e&240);l<0&&(l=l-6&15,t-=16),t<0&&(t-=96),i=t+l}P.Accum=i&255,I(t?P.Accum:a),F(o)},gf=e=>{Pd()?hf(j(e)):Gd(255-j(e))};H(`SBC`,d.IMM,233,2,e=>(Pd()?hf(e):Gd(255-e),2+Pd())),H(`SBC`,d.ZP_REL,229,2,e=>(gf(e),3+Pd())),H(`SBC`,d.ZP_X,245,2,e=>(gf(L(e,P.XReg)),4+Pd())),H(`SBC`,d.ABS,237,3,(e,t)=>(gf(R(e,t)),4+Pd())),H(`SBC`,d.ABS_X,253,3,(e,t)=>{let n=z(e,t,P.XReg);return gf(n),4+Pd()+B(n,R(e,t))}),H(`SBC`,d.ABS_Y,249,3,(e,t)=>{let n=z(e,t,P.YReg);return gf(n),4+Pd()+B(n,R(e,t))}),H(`SBC`,d.IND_X,225,2,e=>{let t=L(e,P.XReg);return gf(R(j(t),j(t+1))),6+Pd()}),H(`SBC`,d.IND_Y,241,2,e=>Hd(e,gf,!0)),H(`SBC`,d.IND,242,2,e=>Ud(e,gf,!0),!0),H(`SEC`,d.IMPLIED,56,1,()=>(F(),2)),H(`SED`,d.IMPLIED,248,1,()=>(Fd(),2)),H(`SEI`,d.IMPLIED,120,1,()=>(Md(),2)),H(`STA`,d.ZP_REL,133,2,e=>(M(e,P.Accum),3)),H(`STA`,d.ZP_X,149,2,e=>(M(L(e,P.XReg),P.Accum),4)),H(`STA`,d.ABS,141,3,(e,t)=>(M(R(e,t),P.Accum),4)),H(`STA`,d.ABS_X,157,3,(e,t)=>{let n=z(e,t,P.XReg);return j(n),M(n,P.Accum),5}),H(`STA`,d.ABS_Y,153,3,(e,t)=>(M(z(e,t,P.YReg),P.Accum),5)),H(`STA`,d.IND_X,129,2,e=>{let t=L(e,P.XReg);return M(R(j(t),j(t+1)),P.Accum),6});let _f=e=>{M(e,P.Accum)};H(`STA`,d.IND_Y,145,2,e=>(Hd(e,_f,!1),6)),H(`STA`,d.IND,146,2,e=>Ud(e,_f,!1),!0),H(`STX`,d.ZP_REL,134,2,e=>(M(e,P.XReg),3)),H(`STX`,d.ZP_Y,150,2,e=>(M(L(e,P.YReg),P.XReg),4)),H(`STX`,d.ABS,142,3,(e,t)=>(M(R(e,t),P.XReg),4)),H(`STY`,d.ZP_REL,132,2,e=>(M(e,P.YReg),3)),H(`STY`,d.ZP_X,148,2,e=>(M(L(e,P.XReg),P.YReg),4)),H(`STY`,d.ABS,140,3,(e,t)=>(M(R(e,t),P.YReg),4)),H(`STZ`,d.ZP_REL,100,2,e=>(M(e,0),3),!0),H(`STZ`,d.ZP_X,116,2,e=>(M(L(e,P.XReg),0),4),!0),H(`STZ`,d.ABS,156,3,(e,t)=>(M(R(e,t),0),4),!0),H(`STZ`,d.ABS_X,158,3,(e,t)=>{let n=z(e,t,P.XReg);return j(n),M(n,0),5},!0),H(`TAX`,d.IMPLIED,170,1,()=>(P.XReg=P.Accum,I(P.XReg),2)),H(`TAY`,d.IMPLIED,168,1,()=>(P.YReg=P.Accum,I(P.YReg),2)),H(`TSX`,d.IMPLIED,186,1,()=>(P.XReg=P.StackPtr,I(P.XReg),2)),H(`TXA`,d.IMPLIED,138,1,()=>(P.Accum=P.XReg,I(P.Accum),2)),H(`TXS`,d.IMPLIED,154,1,()=>(P.StackPtr=P.XReg,2)),H(`TYA`,d.IMPLIED,152,1,()=>(P.Accum=P.YReg,I(P.Accum),2));let vf=e=>{let t=j(e);Ad((P.Accum&t)===0),M(e,t&~P.Accum)};H(`TRB`,d.ZP_REL,20,2,e=>(vf(e),5),!0),H(`TRB`,d.ABS,28,3,(e,t)=>(vf(R(e,t)),6),!0);let yf=e=>{let t=j(e);Ad((P.Accum&t)===0),M(e,t|P.Accum)};H(`TSB`,d.ZP_REL,4,2,e=>(yf(e),5),!0),H(`TSB`,d.ABS,12,3,(e,t)=>(yf(R(e,t)),6),!0),[2,34,66,98,130,194,226].forEach(e=>{H(`???`,d.IMPLIED,e,2,()=>2),V[e].is6502=!1});for(let e=0;e<=15;e++)H(`???`,d.IMPLIED,3+16*e,1,()=>1),V[3+16*e].is6502=!1,H(`???`,d.IMPLIED,7+16*e,1,()=>1),V[7+16*e].is6502=!1,H(`???`,d.IMPLIED,11+16*e,1,()=>1),V[11+16*e].is6502=!1,H(`???`,d.IMPLIED,15+16*e,1,()=>1),V[15+16*e].is6502=!1;H(`???`,d.IMPLIED,68,2,()=>3),V[68].is6502=!1,H(`???`,d.IMPLIED,84,2,()=>4),V[84].is6502=!1,H(`???`,d.IMPLIED,212,2,()=>4),V[212].is6502=!1,H(`???`,d.IMPLIED,244,2,()=>4),V[244].is6502=!1,H(`???`,d.IMPLIED,92,3,()=>8),V[92].is6502=!1,H(`???`,d.IMPLIED,220,3,()=>4),V[220].is6502=!1,H(`???`,d.IMPLIED,252,3,()=>4),V[252].is6502=!1;for(let e=0;e<256;e++)V[e]||(console.error(`ERROR: OPCODE `+e.toString(16)+` should be implemented`),H(`BRK`,d.IMPLIED,e,1,Zd));let bf=()=>{let e=Array(256);for(let t=0;t<256;t++)e[t]={name:V[t].name,mode:V[t].mode,pcode:V[t].pcode,bytes:V[t].bytes,is6502:V[t].is6502};z_(e)},xf=Array(256),Sf={},U=(e,t,n,r)=>{console.assert(!xf[n],`Duplicate instruction: `+e+` mode=`+t),xf[n]={name:e,mode:t,bytes:r},Sf[e]||(Sf[e]=[]),Sf[e][t]=n};U(`ADC`,d.IMM,105,2),U(`ADC`,d.ZP_REL,101,2),U(`ADC`,d.ZP_X,117,2),U(`ADC`,d.ABS,109,3),U(`ADC`,d.ABS_X,125,3),U(`ADC`,d.ABS_Y,121,3),U(`ADC`,d.IND_X,97,2),U(`ADC`,d.IND_Y,113,2),U(`ADC`,d.IND,114,2),U(`AND`,d.IMM,41,2),U(`AND`,d.ZP_REL,37,2),U(`AND`,d.ZP_X,53,2),U(`AND`,d.ABS,45,3),U(`AND`,d.ABS_X,61,3),U(`AND`,d.ABS_Y,57,3),U(`AND`,d.IND_X,33,2),U(`AND`,d.IND_Y,49,2),U(`AND`,d.IND,50,2),U(`ASL`,d.IMPLIED,10,1),U(`ASL`,d.ZP_REL,6,2),U(`ASL`,d.ZP_X,22,2),U(`ASL`,d.ABS,14,3),U(`ASL`,d.ABS_X,30,3),U(`BCC`,d.ZP_REL,144,2),U(`BCS`,d.ZP_REL,176,2),U(`BEQ`,d.ZP_REL,240,2),U(`BIT`,d.ZP_REL,36,2),U(`BIT`,d.ABS,44,3),U(`BIT`,d.IMM,137,2),U(`BIT`,d.ZP_X,52,2),U(`BIT`,d.ABS_X,60,3),U(`BMI`,d.ZP_REL,48,2),U(`BNE`,d.ZP_REL,208,2),U(`BPL`,d.ZP_REL,16,2),U(`BVC`,d.ZP_REL,80,2),U(`BVS`,d.ZP_REL,112,2),U(`BRA`,d.ZP_REL,128,2),U(`BRK`,d.IMPLIED,0,1),U(`CLC`,d.IMPLIED,24,1),U(`CLD`,d.IMPLIED,216,1),U(`CLI`,d.IMPLIED,88,1),U(`CLV`,d.IMPLIED,184,1),U(`CMP`,d.IMM,201,2),U(`CMP`,d.ZP_REL,197,2),U(`CMP`,d.ZP_X,213,2),U(`CMP`,d.ABS,205,3),U(`CMP`,d.ABS_X,221,3),U(`CMP`,d.ABS_Y,217,3),U(`CMP`,d.IND_X,193,2),U(`CMP`,d.IND_Y,209,2),U(`CMP`,d.IND,210,2),U(`CPX`,d.IMM,224,2),U(`CPX`,d.ZP_REL,228,2),U(`CPX`,d.ABS,236,3),U(`CPY`,d.IMM,192,2),U(`CPY`,d.ZP_REL,196,2),U(`CPY`,d.ABS,204,3),U(`DEC`,d.IMPLIED,58,1),U(`DEC`,d.ZP_REL,198,2),U(`DEC`,d.ZP_X,214,2),U(`DEC`,d.ABS,206,3),U(`DEC`,d.ABS_X,222,3),U(`DEX`,d.IMPLIED,202,1),U(`DEY`,d.IMPLIED,136,1),U(`EOR`,d.IMM,73,2),U(`EOR`,d.ZP_REL,69,2),U(`EOR`,d.ZP_X,85,2),U(`EOR`,d.ABS,77,3),U(`EOR`,d.ABS_X,93,3),U(`EOR`,d.ABS_Y,89,3),U(`EOR`,d.IND_X,65,2),U(`EOR`,d.IND_Y,81,2),U(`EOR`,d.IND,82,2),U(`INC`,d.IMPLIED,26,1),U(`INC`,d.ZP_REL,230,2),U(`INC`,d.ZP_X,246,2),U(`INC`,d.ABS,238,3),U(`INC`,d.ABS_X,254,3),U(`INX`,d.IMPLIED,232,1),U(`INY`,d.IMPLIED,200,1),U(`JMP`,d.ABS,76,3),U(`JMP`,d.IND,108,3),U(`JMP`,d.IND_X,124,3),U(`JSR`,d.ABS,32,3),U(`LDA`,d.IMM,169,2),U(`LDA`,d.ZP_REL,165,2),U(`LDA`,d.ZP_X,181,2),U(`LDA`,d.ABS,173,3),U(`LDA`,d.ABS_X,189,3),U(`LDA`,d.ABS_Y,185,3),U(`LDA`,d.IND_X,161,2),U(`LDA`,d.IND_Y,177,2),U(`LDA`,d.IND,178,2),U(`LDX`,d.IMM,162,2),U(`LDX`,d.ZP_REL,166,2),U(`LDX`,d.ZP_Y,182,2),U(`LDX`,d.ABS,174,3),U(`LDX`,d.ABS_Y,190,3),U(`LDY`,d.IMM,160,2),U(`LDY`,d.ZP_REL,164,2),U(`LDY`,d.ZP_X,180,2),U(`LDY`,d.ABS,172,3),U(`LDY`,d.ABS_X,188,3),U(`LSR`,d.IMPLIED,74,1),U(`LSR`,d.ZP_REL,70,2),U(`LSR`,d.ZP_X,86,2),U(`LSR`,d.ABS,78,3),U(`LSR`,d.ABS_X,94,3),U(`NOP`,d.IMPLIED,234,1),U(`ORA`,d.IMM,9,2),U(`ORA`,d.ZP_REL,5,2),U(`ORA`,d.ZP_X,21,2),U(`ORA`,d.ABS,13,3),U(`ORA`,d.ABS_X,29,3),U(`ORA`,d.ABS_Y,25,3),U(`ORA`,d.IND_X,1,2),U(`ORA`,d.IND_Y,17,2),U(`ORA`,d.IND,18,2),U(`PHA`,d.IMPLIED,72,1),U(`PHP`,d.IMPLIED,8,1),U(`PHX`,d.IMPLIED,218,1),U(`PHY`,d.IMPLIED,90,1),U(`PLA`,d.IMPLIED,104,1),U(`PLP`,d.IMPLIED,40,1),U(`PLX`,d.IMPLIED,250,1),U(`PLY`,d.IMPLIED,122,1),U(`ROL`,d.IMPLIED,42,1),U(`ROL`,d.ZP_REL,38,2),U(`ROL`,d.ZP_X,54,2),U(`ROL`,d.ABS,46,3),U(`ROL`,d.ABS_X,62,3),U(`ROR`,d.IMPLIED,106,1),U(`ROR`,d.ZP_REL,102,2),U(`ROR`,d.ZP_X,118,2),U(`ROR`,d.ABS,110,3),U(`ROR`,d.ABS_X,126,3),U(`RTI`,d.IMPLIED,64,1),U(`RTS`,d.IMPLIED,96,1),U(`SBC`,d.IMM,233,2),U(`SBC`,d.ZP_REL,229,2),U(`SBC`,d.ZP_X,245,2),U(`SBC`,d.ABS,237,3),U(`SBC`,d.ABS_X,253,3),U(`SBC`,d.ABS_Y,249,3),U(`SBC`,d.IND_X,225,2),U(`SBC`,d.IND_Y,241,2),U(`SBC`,d.IND,242,2),U(`SEC`,d.IMPLIED,56,1),U(`SED`,d.IMPLIED,248,1),U(`SEI`,d.IMPLIED,120,1),U(`STA`,d.ZP_REL,133,2),U(`STA`,d.ZP_X,149,2),U(`STA`,d.ABS,141,3),U(`STA`,d.ABS_X,157,3),U(`STA`,d.ABS_Y,153,3),U(`STA`,d.IND_X,129,2),U(`STA`,d.IND_Y,145,2),U(`STA`,d.IND,146,2),U(`STX`,d.ZP_REL,134,2),U(`STX`,d.ZP_Y,150,2),U(`STX`,d.ABS,142,3),U(`STY`,d.ZP_REL,132,2),U(`STY`,d.ZP_X,148,2),U(`STY`,d.ABS,140,3),U(`STZ`,d.ZP_REL,100,2),U(`STZ`,d.ZP_X,116,2),U(`STZ`,d.ABS,156,3),U(`STZ`,d.ABS_X,158,3),U(`TAX`,d.IMPLIED,170,1),U(`TAY`,d.IMPLIED,168,1),U(`TSX`,d.IMPLIED,186,1),U(`TXA`,d.IMPLIED,138,1),U(`TXS`,d.IMPLIED,154,1),U(`TYA`,d.IMPLIED,152,1),U(`TRB`,d.ZP_REL,20,2),U(`TRB`,d.ABS,28,3),U(`TSB`,d.ZP_REL,4,2),U(`TSB`,d.ABS,12,3),Object.keys(Sf);let Cf={"":``,$:`Address`,A:`Accum`,X:`X Reg`,Y:`Y Reg`,S:`Stack`,P:`PStatus`,C:`PCounter`,"@":`Cycles`},wf=e=>Cf[e]||`???`,Tf=e=>{let t=e.register===`$`?` $`+m(e.address,4):``,n=e.register===`@`?e.value.toString():`$`+m(e.value);return`(${wf(e.register)||``}${t}${e.operator}${n})`},Ef=e=>{let t=``;if(e.instruction){let n=xf[e.address&255];t=e.address===65792?`Any illegal 65C02`:e.address===66048?`Any illegal 6502`:n.name;let r=e.hexvalue>=0?m(e.hexvalue,4):`zzzz`,i=e.hexvalue>=0?m(e.hexvalue,2):`zz`;switch(n.mode){case d.IMPLIED:break;case d.IMM:t+=` #$`+i;break;case d.ZP_REL:t+=` $`+i;break;case d.ZP_X:t+=` $`+i+`,X`;break;case d.ZP_Y:t+=` $`+i+`,Y`;break;case d.ABS:t+=` $`+r;break;case d.ABS_X:t+=` $`+r+`,X`;break;case d.ABS_Y:t+=` $`+r+`,Y`;break;case d.IND_X:t+=` ($`+(n.name===`JMP`?r:i)+`,X)`;break;case d.IND_Y:t+=` ($`+i+`),Y`;break;case d.IND:t+=` ($`+(n.name===`JMP`?r:i)+`)`}}else t=e.address>=0&&e.address<131072?e.basic?e.address.toString():`$${m(e.address,4)}`:``;return e.watchpoint?(e.memget&&(t+=` read`),e.memset&&(t+=` write`),e.hexvalue>=0&&(t+=` $`+m(e.hexvalue,2))):e.basic?t+=` BASIC`:(e.hitcount>1&&(t+=` hit=${e.hitcount}`),e.expression1.register!==``&&(t+=(t?` `:``)+Tf(e.expression1),e.expression2.register!==``&&(t+=` ${e.expressionOperator} ${Tf(e.expression2)}`))),(e.action1.action!==``||e.action2.action!==``)&&(t+=` + actions`),t},Df=()=>{let e={register:``,address:768,operator:`==`,value:128},t={action:``,register:`A`,address:768,value:0};return{address:-1,watchpoint:!1,instruction:!1,disabled:!1,hidden:!1,once:!1,memget:!1,memset:!0,expression1:{...e},expression2:{...e},expressionOperator:``,hexvalue:-1,hitcount:1,nhits:0,memoryBank:``,action1:{...t},action2:{...t},halt:!1,basic:!1}},Of=e=>{if(e.address>=0&&e.address<131072)return e.address;let t=0,n=Ef(e).replace(/\s+/g,``);for(let e=0;e<n.length;e++)t=(t<<5)-t+n.charCodeAt(e)&65535;return t|131072};var kf=class extends Map{set(e,t){let n=[...this.entries()];(e<0||e&131072)&&(e=Of(t),t.address=e),n.push([e,t]),n.sort((e,t)=>e[0]-t[0]),super.clear();for(let[e,t]of n)super.set(e,t);return this}};let Af=e=>{let t=[];for(let n of e.values())n.address&131072&&t.push(n);return t},W={};W[``]={name:`Any`,min:0,max:65535},W.MAIN={name:`Main RAM ($0 - $FFFF)`,min:0,max:65535},W.AUX={name:`Auxiliary RAM ($0 - $FFFF)`,min:0,max:65535},W.ROM={name:`ROM ($D000 - $FFFF)`,min:53248,max:65535},W[`MAIN-DXXX-1`]={name:`Main D000 Bank 1 ($D000 - $DFFF)`,min:53248,max:57343},W[`MAIN-DXXX-2`]={name:`Main D000 Bank 2 ($D000 - $DFFF)`,min:53248,max:57343},W[`AUX-DXXX-1`]={name:`Aux D000 Bank 1 ($D000 - $DFFF)`,min:53248,max:57343},W[`AUX-DXXX-2`]={name:`Aux D000 Bank 2 ($D000 - $DFFF)`,min:53248,max:57343},W[`CXXX-ROM`]={name:`Internal ROM ($C100 - $CFFF)`,min:49408,max:53247},W[`CXXX-CARD`]={name:`Peripheral Card ROM ($C100 - $CFFF)`,min:49408,max:53247},Object.keys(W),Object.values(W).map(e=>e.name);let jf=!1,Mf=null,Nf=null,Pf=`breakpoint`,Ff=null,If=null,Lf=null,Rf=new kf,zf=!1,Bf=()=>{jf=!0},Vf=()=>{new kf(Rf).forEach((e,t)=>{e.once&&e.hidden&&Rf.delete(t)})},Hf=()=>{Vf();let e=Td();if(e<0||Rf.get(e))return;let t=Df();t.address=e,t.once=!0,t.hidden=!0,Rf.set(e,t)},Uf=()=>{Vf();let e=55301;if(Rf.get(e))return;let t=Df();t.address=e,t.once=!0,t.hidden=!0,Rf.set(e,t)},Wf=e=>{Rf=e},Gf=e=>{let t=If!==null;return If=e,!e&&Mf?.memoryWrite&&(Mf=null),t},Kf=(e,t,n,r)=>{let i=If;Lf!==null&&i&&(e<i.address||e>=i.address+i.length||i.space!==`active`&&i.space!==n||i.space===`aux`&&i.auxBank!==r||op(e,{watchpointId:i.watchpointId,writerPC:Lf,address:e,value:t,watchpointSpace:i.space,watchpointAuxBank:i.auxBank,effectiveSpace:n,effectiveAuxBank:r,mapping:{RAMRD:E.AUXRAMREAD.isSet,RAMWRT:E.AUXRAMWRITE.isSet,ALTZP:E.ALTZP.isSet,"80STORE":E.STORE80.isSet,PAGE2:E.PAGE2.isSet,HIRES:E.HIRES.isSet}}))},qf=!1,Jf=()=>{qf=!0,W.MAIN.enabled=(e=0)=>e>=53248?!E.ALTZP.isSet&&E.BSRREADRAM.isSet:e>=512?!E.AUXRAMREAD.isSet:!E.ALTZP.isSet,W.AUX.enabled=(e=0)=>e>=53248?E.ALTZP.isSet&&E.BSRREADRAM.isSet:e>=512?E.AUXRAMREAD.isSet:E.ALTZP.isSet,W.ROM.enabled=()=>!E.BSRREADRAM.isSet,W[`MAIN-DXXX-1`].enabled=()=>!E.ALTZP.isSet&&E.BSRREADRAM.isSet&&!E.BSRBANK2.isSet,W[`MAIN-DXXX-2`].enabled=()=>!E.ALTZP.isSet&&E.BSRREADRAM.isSet&&E.BSRBANK2.isSet,W[`AUX-DXXX-1`].enabled=()=>E.ALTZP.isSet&&E.BSRREADRAM.isSet&&!E.BSRBANK2.isSet,W[`AUX-DXXX-2`].enabled=()=>E.ALTZP.isSet&&E.BSRREADRAM.isSet&&E.BSRBANK2.isSet,W[`CXXX-ROM`].enabled=(e=0)=>e>=49920&&e<=50175?E.INTCXROM.isSet||!E.SLOTC3ROM.isSet:e>=51200?E.INTCXROM.isSet||E.INTC8ROM.isSet:E.INTCXROM.isSet,W[`CXXX-CARD`].enabled=(e=0)=>e>=49920&&e<=50175?!E.INTCXROM.isSet&&E.SLOTC3ROM.isSet:e>=51200?!E.INTCXROM.isSet&&!E.INTC8ROM.isSet:!E.INTCXROM.isSet},Yf=(e,t)=>{qf||Jf();let n=W[e];return!(t<n.min||t>n.max||n.enabled&&!n?.enabled(t))},Xf=(e,t,n)=>{let r=Rf.get(e);if(!r||!r.watchpoint||r.disabled||r.hexvalue>=0&&r.hexvalue!==t||r.memoryBank&&!Yf(r.memoryBank,e))return!1;let i=n?r.memset:r.memget;return i&&r.once&&Rf.delete(e),i},Zf=(e=0,t=!0)=>{t?P.flagIRQ|=1<<e:P.flagIRQ&=~(1<<e),P.flagIRQ&=255},Qf=()=>{P.flagIRQ=0,P.flagNMI=!1},$f=[],ep=[],tp=(e,t)=>{$f.push(e),ep.push(t)},np=()=>{$f.length=0,ep.length=0},rp=()=>{for(let e=0;e<$f.length;e++)$f[e](ep[e])},ip=e=>{let t=0;switch(e.register){case`$`:t=Lu(e.address);break;case`A`:t=P.Accum;break;case`X`:t=P.XReg;break;case`Y`:t=P.YReg;break;case`S`:t=P.StackPtr;break;case`P`:t=P.PStatus;break;case`C`:t=P.PC;break;case`@`:t=P.cycleCount}switch(e.operator){case`==`:return t===e.value;case`!=`:return t!==e.value;case`<`:return t<e.value;case`<=`:return t<=e.value;case`>`:return t>e.value;case`>=`:return t>=e.value}},ap=e=>{let t=ip(e.expression1);return e.expressionOperator===``?t:e.expressionOperator===`&&`&&!t?!1:e.expressionOperator===`||`&&t?!0:ip(e.expression2)},op=(e,t=null)=>{(!Mf||t&&!Mf.memoryWrite)&&(Mf={address:e,memoryWrite:t})},sp=(e,t,n)=>{let r=Wa(P.PC,{...n},e,t,P.PStatus)+`          `,i=`${(`0000000000`+P.cycleCount.toString()).slice(-10)}  ${r.slice(0,29)}  ${bd()}`;console.log(i)},cp=(e,t,n,r)=>{if(e.action===``)return!1;let i=e.value&255,a=e.address&65535;switch(e.action){case`set`:switch(e.register){case`A`:P.Accum=i;break;case`X`:P.XReg=i;break;case`Y`:P.YReg=i;break;case`S`:P.StackPtr=i;break;case`P`:P.PStatus=i;break;case`C`:P.PC=e.value&65535}break;case`jump`:P.PC=a;break;case`print`:sp(t,n,r);break;case`snapshot`:zs()}return!0},lp=(e,t,n,r)=>{let i=cp(e.action1,t,n,r),a=cp(e.action2,t,n,r);return i||a?e.halt?1:2:e.hidden?3:1},up=(e=-1,t=0,n=0,r=null)=>{if(Nf=null,Pf=`breakpoint`,Ff=null,Mf)return Nf=Mf.address,Pf=`watchpoint`,Ff=Mf.memoryWrite,Mf=null,1;if(Rf.size===0||jf)return 0;if(P.PC===55301){let e=j(117,!1)+(j(118,!1)<<8),t=Rf.get(e);if(t?.basic&&!t.disabled)return t.once&&Rf.delete(e),Pf=`step`,3}let i=P.PC,a=Rf.get(i);if(a||=(i=e|65536,Rf.get(i)),!a&&e>=0&&(i=65792,a=Rf.get(i)),!a&&e>=0&&(i=66048,a=Rf.get(i)),!a){let e=Af(Rf);for(let t of e)if(t.expression1.register!==``&&ap(t)){a=t,i=Of(a);break}}if(!a||a.disabled||a.watchpoint)return 0;if(a.instruction){let r=(n<<8)+t;if(a.address===65792){if(V[e].name!==`???`)return 0}else if(a.address===66048){if(V[e].is6502)return 0}else if(r>=0&&a.hexvalue>=0&&a.hexvalue!==r)return 0}if(a.expression1.register!==``&&!ap(a))return 0;if(a.hitcount>1){if(a.nhits++,a.nhits<a.hitcount)return 0;a.nhits=0}if(a.memoryBank&&!Yf(a.memoryBank,P.PC))return 0;a.once&&Rf.delete(i);let o=lp(a,t,n,r);return o===1?Nf=a.address:o===3&&(Pf=`step`,Nf=null),o},dp=e=>e!==1&&e!==3?!1:(Ws(r.PAUSED,e!==3,void 0,{reason:Pf,breakpointAddress:Ff?void 0:Nf??void 0,memoryWrite:Ff??void 0}),!0),fp=/* @__PURE__ */ new Float64Array(65536),pp=0,mp=0,hp=e=>{let t=fp[e]+1;fp[e]=t,t>pp&&(pp=t,mp=e)},gp=()=>To?fp:/* @__PURE__ */ new Float64Array,_p=()=>({value:pp,index:mp}),vp=()=>{fp.fill(0),pp=0,mp=0},yp=(e=null)=>{let t=0,n=P.PC,i=j(n,!1),a=V[i],o=a.bytes>1?j(n+1,!1):-1,s=a.bytes>2?j(n+2,!1):0;if(!Es()){let e=up(i,o,s,a);if(dp(e))return-1;if(e===2)return P.PC===n&&(jf=!0),0;jf=!1}let c=Du.get(n);c&&(!E.INTCXROM.isSet||(n&61440)!=49152)&&c();let l=jd();ld(),Lf=n;try{t=a.execute(o,s)}finally{Lf=null}if(a.pcode===64&&(l=jd()),To&&(hp(n),a.bytes>1&&hp(n+1),a.bytes>2&&hp(n+2)),e&&(n<64680||n>64691)){let t=Wa(n,a,o,s,P.PStatus)+`          `,r=`${(`0000000000`+P.cycleCount.toString()).slice(-10)}  ${t.slice(0,29)}  ${bd()}  ${Fl()}`,i=r.indexOf(`JMP`);if(i===-1&&(i=r.indexOf(`RTS`)),i!==-1){let e=r.slice(i,i+15);e=e.replaceAll(` `,`_`),r=r.slice(0,i)+e+r.slice(i+15)}e(r)}if(P.prevPC=n,gd(a.bytes),pd(P.cycleCount+t),rp(),P.flagNMI&&(P.flagNMI=!1,t=$d(),pd(P.cycleCount+t)),P.flagIRQ){let e=Qd(l);e>0&&(pd(P.cycleCount+e),t=e)}return Mf?.memoryWrite&&dp(up())?-1:zf&&a.pcode===96?(zf=!1,Ws(r.PAUSED),-1):t},bp=!1,xp=!1,Sp=!1,Cp=255,wp=255,Tp=0,Ep=!1,Dp=!1,Op=!0,kp=!1,Ap=!1,jp=null,Mp=``,G=/* @__PURE__ */ new Uint8Array(515),Np=0,Pp=0,Fp=0,Ip=/* @__PURE__ */ new Uint8Array(1),Lp=0,Rp=0,zp=!1,Bp,Vp=!1,Hp=!1,Up=0,Wp=null,Gp=0,Kp=()=>{Gp=Date.now(),Wp&&Wp(Xp())},qp=()=>{Date.now()-Gp>=100&&Kp()},Jp=e=>{Wp=e},Yp=()=>Up,Xp=()=>({attached:Ep&&jp!==null,name:Mp,size:jp?jp.length:0,lba:Bp,writeProtected:Vp,hasChanges:Hp}),Zp=e=>{Vp=e,Kp()},Qp=e=>{(e===void 0||e===Up)&&(Hp=!1,Kp())},$p=()=>jp,em=()=>{Np=0,Fp=0,Ip=null,Lp=0,Rp=0,Ap=!1,Dp=!1,xp=!1,Cp=255,wp=255,Op=!0,kp=!1,zp=!1,bp=!1,Sp=!1,Tp=0},tm=(e,t=`sd.img`)=>{um(),e&&e.length>0&&(jp=e,Mp=t,Ep=!0,Hp=!1,Vp=!1,Bp=void 0,Up=0,console.log(`[VERA SD] Attached image '${t}' (${e.length} bytes, ${Math.floor(e.length/512)} sectors)`),Kp())},nm=()=>{um()},rm=()=>{em()},im=e=>{xp&&(Tp+=e*12,Tp>=10&&(xp=!1,wp=Ep&&jp?vm(Cp):255))},am=e=>{switch(e){case 0:return Sp&&bp&&!xp&&(Cp=255,xp=!0,Tp=0),wp;case 1:return!!xp<<7|!!Sp<<2|!!bp}return 0},om=(e,t)=>{switch(e){case 0:bp&&!xp&&(Cp=t,xp=!0,Tp=0);break;case 1:+!!bp!=(t&1)&&(bp=!!(t&1),bp&&dm(bp)),Sp=!!(t&4)}},sm=()=>jp?jp.length:0,cm=(e,t)=>{if(!jp)return!1;let n=e*512;return n+512>jp.length?!1:(t.set(jp.subarray(n,n+512)),!0)},lm=(e,t)=>{if(!jp||Vp)return!1;let n=e*512;return n+512>jp.length?!1:(jp.set(t.subarray(0,512),n),Up++,Hp||(Hp=!0,Kp()),!0)},um=()=>{em(),(Ep||jp)&&(jp=null,Mp=``,Ep=!1,Hp=!1,Vp=!1,Bp=void 0,console.log(`[VERA SD] Detached image`),Kp())},dm=e=>{zp=e,Np=0},fm=()=>{let e=new Uint8Array([255,255,0,255,254,64,14,0,50,91,89,0,0,0,0,127,128,10,64,0,1]),t=(sm()>>19)-1;e[12]|=t>>16&63,e[13]=t>>8&255,e[14]=t&255,Ip=e,Lp=21},pm=()=>{Ip=new Uint8Array([+!!Op]),Lp=1},mm=()=>{if(kp){let e=new Uint8Array([0,0]);Ip=e,Lp=e.length}else{let e=new Uint8Array([31,255]);Ip=e,Lp=e.length}},hm=()=>{let e=new Uint8Array([+!!Op,192,255,128,0]);Ip=e,Lp=e.length},gm=()=>{let e=new Uint8Array([1,0,0,1,170]);Ip=e,Lp=e.length},_m=e=>(e[0]=254,Pp*512>=sm()?(e[0]=8,1):(cm(Pp,e.subarray(1,513)),e[513]=255,e[514]=255,515)),vm=e=>{if(!zp||!Ep||!jp)return 255;let t=255;if(Np==0&&e==255){if(Ip&&(t=Ip[Rp++],Rp==Lp)){if(Ap){let e=/* @__PURE__ */ new Uint8Array(515);Pp++,Bp=Pp,qp(),Lp=_m(e),Lp==1&&(Ap=!1,Kp()),Ip=e,Rp=0}else Ip=null,Ap=!1,Kp()}}else if(G[Np++]=e,(G[0]&192)==64&&Np==6){if(Np=0,(G[0]&192)!=64)return Ip=null,255;switch(G[0]&=63,Dp&&=(G[0]|=128,!1),Fp=G[0],G[0]){case 0:Op=!0,pm();break;case 8:gm();break;case 9:fm();break;case 169:Op=!1,kp=!0,pm();break;case 12:Ap=!1,Kp(),pm();break;case 13:mm();break;case 16:pm();break;case 18:{Ap=!0,Pp=(G[1]<<24|G[2]<<16|G[3]<<8|G[4])>>>0,Bp=Pp,Kp();let e=/* @__PURE__ */ new Uint8Array(516);e[0]=0,Lp=1+_m(e.subarray(1)),Lp==2&&(Ap=!1),Ip=e;break}case 17:{Pp=(G[1]<<24|G[2]<<16|G[3]<<8|G[4])>>>0,Bp=Pp,Kp();let e=/* @__PURE__ */ new Uint8Array(516);e[0]=0,Lp=1+_m(e.subarray(1)),Lp==2&&(Ap=!1),Ip=e;break}case 24:Pp=(G[1]<<24|G[2]<<16|G[3]<<8|G[4])>>>0,Bp=Pp,Kp(),Np>4&&Pp*512>=sm()?(Ip=new Uint8Array([0,8]),Lp=2):pm();break;case 55:Dp=!0,pm();break;case 58:hm();break;default:pm()}Rp=0}else if(Np==515&&(Np=0,Fp==24&&G[0]==254&&Pp*512<sm())){let e=lm(Pp,G.subarray(1,513));Ip=new Uint8Array([e?5:13]),Lp=1,Rp=0}return t},ym=/* @__PURE__ */ new Uint8Array(4096),bm=0,xm=0,Sm=0,Cm=0,wm=0,Tm=!1,Em=new Uint8Array([0,1,2,3,4,5,6,8,11,14,18,23,30,38,49,64]),Dm=0,Om=0,km=0,Am=()=>{bm=0,xm=0,Sm=0},jm=()=>{xm=0,Sm=bm},Mm=()=>{Am(),Cm=0,wm=0,Dm=0,Om=0,km=0},Nm=e=>{(e&192)==192?Tm=!0:(Tm=!1,e&128&&Am()),e&64&&jm(),Cm=e&63},Pm=()=>{let e=Cm;return Sm==4095&&(e|=128),Sm==0&&(e|=64),e},Fm=e=>{wm=e>128?256-e:e},Im=()=>wm,Lm=e=>{Sm<4095&&(ym[bm++]=e,bm==4096&&(bm=0),Sm++)},Rm=()=>{let e=0;return Sm==0?0:(e=ym[xm++],xm==4096&&(xm=0),Sm--,e)},zm=()=>Sm<1024,Bm=(e,t)=>{let n=0;for(;t--;){let t=km;if(km+=wm,km&=255,(t&128)!=(km&128)){if(Sm==0)Dm=0,Om=0;else{switch(Cm>>4&3){case 0:Dm=Rm()<<8<<16>>16,Om=Dm;break;case 1:Sm<2?(Sm=0,xm=bm):(Dm=Rm()<<8<<16>>16,Om=Rm()<<8<<16>>16);break;case 2:Sm<2?(Sm=0,xm=bm):(Dm=(Rm()|Rm()<<8)<<16>>16,Om=Dm);break;case 3:Sm<4?(Sm=0,xm=bm):(Dm=(Rm()|Rm()<<8)<<16>>16,Om=(Rm()|Rm()<<8)<<16>>16)}Tm&&Sm==0&&jm()}}e[n++]=Math.trunc(Dm*Em[Cm&15]/64),e[n++]=Math.trunc(Om*Em[Cm&15]/64)}},Vm=console.log,Hm=2**53-1,Um=-(2**53-1),Wm=(e,t)=>e>t?e:t,Gm=1024,Km=0,qm=0,Jm=new Int16Array(Gm*2),Ym=()=>{let e=P.cycleCount-Km;if(e<=0){Km=P.cycleCount;return}let t=qm+e*48828.125/1020487.6528783983,n=Math.trunc(t);for(qm=t-n,Km=P.cycleCount;n>0;){let e=Math.min(n,Gm);Bm(Jm,e),n-=e}},K=/* @__PURE__ */ new Uint8Array(131072),Xm=/* @__PURE__ */ new Uint8Array(512),Zm=Array(128).fill(null).map(()=>/* @__PURE__ */ new Uint8Array(8)),q=/* @__PURE__ */ new Uint32Array(2),Qm=/* @__PURE__ */ new Uint8Array(2),$m=/* @__PURE__ */ new Uint8Array(2),J=0,eh=0,th=0,nh=0,rh=0,ih=[,,].fill(null).map(()=>/* @__PURE__ */ new Uint8Array(7)),Y=/* @__PURE__ */ new Uint8Array(256),ah=[,,].fill(null).map(()=>/* @__PURE__ */ new Uint8Array(256)),oh=[,,].fill(null).map(()=>/* @__PURE__ */ new Uint8Array(640)),sh=/* @__PURE__ */ new Uint8Array(640),ch=/* @__PURE__ */ new Uint8Array(640),lh=/* @__PURE__ */ new Uint8Array(640),uh=0,dh=/* @__PURE__ */ new Uint8Array(2),fh=/* @__PURE__ */ new Uint8Array(2),ph=!1,mh=!1,hh,gh,_h,X,vh,yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh=/* @__PURE__ */ new Uint8Array(2),zh=/* @__PURE__ */ new Uint8Array(2),Z=/* @__PURE__ */ new Uint8Array(4),Bh,Vh=new Uint8Array([86,47,0,2]),Hh=/* @__PURE__ */ new Uint8Array(640),Uh=/* @__PURE__ */ new Uint8Array(64),Wh=0,Gh=0,Kh=0,qh=0,Jh=0,Yh=/* @__PURE__ */ new Uint8ClampedArray(1228800),Xh=new Uint32Array(Yh.buffer),Zh=/* @__PURE__ */ new Uint8Array(512),Qh=/* @__PURE__ */ new Uint8Array(4),$h=/* @__PURE__ */ new Uint8Array(4),eg=/* @__PURE__ */ new Uint8Array(4),tg=[],ng=new Uint16Array([0,4095,2048,2814,3148,197,10,3815,3461,1600,3959,819,1911,2806,143,3003,0,273,546,819,1092,1365,1638,1911,2184,2457,2730,3003,3276,3549,3822,4095,529,1075,1604,2150,2696,3225,4027,529,1058,1587,2116,2645,3174,3959,512,1041,1553,2082,2594,3123,3891,512,1024,1536,2048,2560,3072,3840,545,1091,1636,2182,2728,3273,4075,529,1074,1619,2164,2709,3254,4055,528,1073,1617,2146,2690,3235,4035,528,1072,1600,2144,2688,3216,4016,289,835,1380,1926,2472,3017,3579,289,834,1123,1668,2213,2502,3063,288,577,1121,1410,1698,2243,2547,288,576,864,1152,1440,1728,2032,289,835,1125,1670,2216,2506,3068,289,578,868,1157,1446,1736,2041,32,321,354,643,676,965,1014,32,65,97,130,162,195,243,290,836,1126,1672,2218,2508,3071,290,580,870,1160,1450,1740,2047,34,324,358,648,682,972,1023,34,68,102,136,170,204,255,274,820,1110,1640,2186,2476,3023,274,548,838,1112,1386,1676,1951,2,276,294,568,586,860,879,2,20,22,40,42,60,63,274,820,1350,1896,2442,2972,3519,274,804,1078,1608,2138,2412,2943,258,532,1046,1320,1578,2108,2367,258,516,774,1032,1290,1548,1807,530,1076,1606,2152,2698,3228,4030,529,1059,1589,2119,2649,3179,3965,513,1043,1557,2086,2600,3130,3900,513,1027,1540,2054,2568,3081,3851]),rg=()=>{q.fill(0),$m.fill(0),J=0,eh=0,Qm.fill(0),th=0,nh=0,rh=0,tg.length=0,ih.forEach(e=>e.fill(0)),cg[0].fill(4294967295),cg[1].fill(4294967295),fg(0),fg(1),Y.fill(0),Y[1]=128,Y[2]=128,Y[5]=160,Y[7]=240,hh=0,X=32768,vh=32768,gh=0,_h=0,Dh=!1,Eh=!1,Ch=!1,wh=!1,Fh=!1,Th=!1,Oh=!1,Ph=!1,Bh=0,kh=!1,Ah=!1,Mh=0,Nh=0,jh=0,Z[0]=0,Z[1]=0,Z[2]=0,Z[3]=0,Lh=0,Rh[0]=0,Rh[1]=0,zh[0]=0,zh[1]=0,yh=0,bh=0,xh=0,Sh=2,Ih=!1,Zm.forEach(e=>e.fill(0));for(let e=0;e<256;e++)Xm[e*2+0]=ng[e]&255,Xm[e*2+1]=ng[e]>>8;yg();for(let e=0;e<131072;e++)K[e]=Math.floor(Math.random()*256);uh=0,Wh=0,Gh=0,Kh=0,qh=0,gg=-1,Mm(),Km=P.cycleCount,qm=0},ig=()=>(rg(),!0),ag=[,,].fill(null).map(()=>({})),og=[,,].fill(null).map(()=>[,,].fill(null).map(()=>({}))),sg=/* @__PURE__ */ new Uint32Array(2),cg=[,,].fill(null).map(()=>/* @__PURE__ */ new Uint32Array(2)),lg=(e,t)=>t+e.hscroll&e.layerw_max,ug=(e,t)=>t+e.vscroll&e.layerh_max,dg=(e,t,n)=>e.map_base+((n>>e.tileh_log2<<e.mapw_log2)+(t>>e.tilew_log2)<<1),fg=e=>{let t=ag[e],n=t.layerw_max,r=t.hscroll;t.color_depth=ih[e][0]&3,t.map_base=ih[e][1]<<9,t.tile_base=(ih[e][2]&252)<<9,t.bitmap_mode=!!(ih[e][0]&4),t.text_mode=t.color_depth==0&&!t.bitmap_mode,t.text_mode_256c=!!(ih[e][0]&8),t.tile_mode=!t.bitmap_mode&&!t.text_mode,t.bitmap_mode?(t.hscroll=0,t.vscroll=0):(t.hscroll=ih[e][3]|(ih[e][4]&15)<<8,t.vscroll=ih[e][5]|(ih[e][6]&15)<<8);let i=0,a=0;if(t.tilew=0,t.tileh=0,t.tile_mode||t.text_mode?(t.mapw_log2=5+(ih[e][0]>>4&3),t.maph_log2=5+(ih[e][0]>>6&3),i=1<<t.mapw_log2,a=1<<t.maph_log2,t.tilew_log2=3+(ih[e][2]&1),t.tileh_log2=3+(ih[e][2]>>1&1),t.tilew=1<<t.tilew_log2,t.tileh=1<<t.tileh_log2):t.bitmap_mode&&(t.tilew=ih[e][2]&1?640:320,t.tileh=480),t.mapw_max=i-1,t.maph_max=a-1,t.tilew_max=t.tilew-1,t.tileh_max=t.tileh-1,t.layerw_max=i*t.tilew-1,t.layerh_max=a*t.tileh-1,n!=t.layerw_max||r!=t.hscroll){let e=Hm,n=Um;for(let r=0;r<640;++r){let i=lg(t,r);i<e&&(e=i),i>n&&(n=i)}t.min_eff_x=e,t.max_eff_x=n}t.bits_per_pixel=1<<t.color_depth,t.tile_size_log2=t.tilew_log2+t.tileh_log2+t.color_depth-3,t.first_color_pos=8-t.bits_per_pixel,t.color_mask=(1<<t.bits_per_pixel)-1,t.color_fields_max=(8>>t.color_depth)-1,sg[e]++},pg=(e,t)=>{e.color_depth=t.color_depth,e.map_base=t.map_base,e.tile_base=t.tile_base,e.text_mode=t.text_mode,e.text_mode_256c=t.text_mode_256c,e.tile_mode=t.tile_mode,e.bitmap_mode=t.bitmap_mode,e.hscroll=t.hscroll,e.vscroll=t.vscroll,e.mapw_log2=t.mapw_log2,e.maph_log2=t.maph_log2,e.tilew=t.tilew,e.tileh=t.tileh,e.tilew_log2=t.tilew_log2,e.tileh_log2=t.tileh_log2,e.mapw_max=t.mapw_max,e.maph_max=t.maph_max,e.tilew_max=t.tilew_max,e.tileh_max=t.tileh_max,e.layerw_max=t.layerw_max,e.layerh_max=t.layerh_max,e.tile_size_log2=t.tile_size_log2,e.min_eff_x=t.min_eff_x,e.max_eff_x=t.max_eff_x,e.bits_per_pixel=t.bits_per_pixel,e.first_color_pos=t.first_color_pos,e.color_mask=t.color_mask,e.color_fields_max=t.color_fields_max},mg=Array(128).fill(null).map(()=>({})),hg=e=>{let t=mg[e];t.sprite_zdepth=Zm[e][6]>>2&3,t.sprite_collision_mask=Zm[e][6]&240,t.sprite_x=Zm[e][2]|(Zm[e][3]&3)<<8,t.sprite_y=Zm[e][4]|(Zm[e][5]&3)<<8,t.sprite_width_log2=(Zm[e][7]>>4&3)+3,t.sprite_height_log2=(Zm[e][7]>>6)+3,t.sprite_width=1<<t.sprite_width_log2,t.sprite_height=1<<t.sprite_height_log2,t.sprite_x>=1024-t.sprite_width&&(t.sprite_x-=1024),t.sprite_y>=1024-t.sprite_height&&(t.sprite_y-=1024),t.hflip=Zm[e][6]&1,t.vflip=Zm[e][6]>>1&1,t.color_mode=Zm[e][1]>>7&1,t.sprite_address=Zm[e][0]<<5|(Zm[e][1]&15)<<13,t.palette_offset=(Zm[e][7]&15)<<4,_g(e)},gg=-1,_g=e=>{if(mg[e].sprite_zdepth>0)e>gg&&(gg=e);else if(e===gg){let t=-1;for(let n=e-1;n>=0;n--)if(mg[n].sprite_zdepth>0){t=n;break}gg=t}},vg={entries:/* @__PURE__ */ new Uint32Array(256),dirty:!1},yg=()=>{let e=Y[0]&3,t=(Y[0]&7)==6;for(let n=0;n<256;++n){let r=0,i=0,a=0;if(e==0)r=0,i=0,a=255;else{let e=Xm[n*2]|Xm[n*2+1]<<8;r=(e>>8&15)<<4|e>>8&15,i=(e>>4&15)<<4|e>>4&15,a=(e&15)<<4|e&15,t&&(r=i=a=(r+a+i)/3)}vg.entries[n]=(4278190080|(a&255)<<16|(i&255)<<8|r&255)>>>0}vg.dirty=!1},bg=(e,t,n)=>{let r=0,i=t;for(;n>=2;){let t=K[i++];e[r++]=t>>4,e[r++]=t&15,n-=2}},xg=e=>{if(Zg(sh,0,640),Zg(ch,0,640),Zg(lh,0,640),gg<0)return;let t=801;for(let n=0;n<=gg&&(t--,t!=0);n++){let r=mg[n];if(r.sprite_zdepth==0||e<r.sprite_y||e>=r.sprite_y+r.sprite_height)continue;let i=r.vflip?r.sprite_height-1-(e-r.sprite_y):e-r.sprite_y,a=r.hflip?r.sprite_width-1:0,o=r.hflip?-1:1,s=r.sprite_address+(i<<r.sprite_width_log2-(1-r.color_mode)),c=r.sprite_width<64?r.sprite_width:64,l=(2-r.color_mode<<2)-1;if(r.color_mode==0)bg(Uh,s,c);else for(let e=0;e<c;e++)Uh[e]=K[s+e];for(let e=0;e<r.sprite_width;++e){let n=r.sprite_x+e;if(n>=640){a+=o;continue}if(!(e&l)&&(t--,t==0)||(t--,t==0))break;let i=Uh[a];a+=o,i>0&&(uh|=lh[n]&r.sprite_collision_mask,lh[n]|=r.sprite_collision_mask,r.sprite_zdepth>ch[n]&&(i<16&&(i+=r.palette_offset),sh[n]=i,ch[n]=r.sprite_zdepth))}}},Sg=(e,t)=>{let n=og[1][e],r=og[0][e],i=(8>>n.color_depth)-1,a=ug(r,t),o=(a&n.tileh_max)<<n.tilew_log2>>3,s=dg(n,n.min_eff_x,a),c=dg(n,n.max_eff_x,a)-s+2,l=Zh;Vg(l,s,c);let u=0,d=0,f=0,p=0,m=0;{let e=lg(n,0),t=e&n.tilew_max,r=dg(n,e,a)-s,c=l[r],ee=l[r+1];n.text_mode_256c?(d=ee,f=0):(d=ee&15,f=ee>>4),u=c<<n.tile_size_log2;let te=t>>3,ne=u+o+te;p=Bg(n.tile_base+ne),m=i-(t&7)}for(let t=0;t<640;t++){let r=lg(n,t),c=r&n.tilew_max;if(!(r&7)){if((r&n.tilew_max)==0){let e=dg(n,r,a)-s,t=l[e],i=l[e+1];n.text_mode_256c?(d=i,f=0):(d=i&15,f=i>>4),u=t<<n.tile_size_log2}let e=c>>3,t=u+o+e;p=Bg(n.tile_base+t),m=i}let ee=p>>m&1;--m,oh[e][t]=ee?d:f}},Cg=(e,t)=>{let n=og[1][e],r=og[0][e],i=(8>>n.color_depth)-1,a=ug(r,t),o=a&n.tileh_max,s=o^n.tileh_max,c=o<<(n.tilew_log2+n.color_depth-3&31),l=s<<(n.tilew_log2+n.color_depth-3&31),u=dg(n,n.min_eff_x,a),d=dg(n,n.max_eff_x,a)-u+2,f=Zh;Vg(f,u,d);let p=oh[e],m=n.hscroll,ee=n.layerw_max,te=n.tilew_max,ne=n.tilew_log2,re=n.tile_base,ie=a>>n.tileh_log2<<n.mapw_log2<<1;if(n.color_depth===2){let e=0,t=0,r=!1,i=c;for(let a=0;a<640;a++){let o=a+m&ee;if(a===0||(o&te)===0){let a=n.map_base+ie+(o>>ne<<1)-u,s=f[a],d=f[a+1];e=(s|(d&3)<<8)<<n.tile_size_log2,t=d&240,r=!!(d&4),i=d&8?l:c}let s=o&te;r&&(s^=te);let d=K[re+e+i+(s>>1)&131071],ae=s&1?d&15:d>>4;t!==0&&ae>0&&(ae+=t),p[a]=ae}return}if(n.color_depth===3){let e=0,t=0,r=!1,i=c;for(let a=0;a<640;a++){let o=a+m&ee;if(a===0||(o&te)===0){let a=n.map_base+ie+(o>>ne<<1)-u,s=f[a],d=f[a+1];e=(s|(d&3)<<8)<<n.tile_size_log2,t=d&240,r=!!(d&4),i=d&8?l:c}let s=o&te;r&&(s^=te);let d=K[re+e+i+s&131071];t!==0&&d>0&&d<16&&(d+=t),p[a]=d}return}let ae=0,oe=!1,se=!1,ce=0,le=0,ue=0,de=0;{let e=lg(n,0),t=dg(n,e,a)-u,r=f[t],i=f[t+1];oe=i>>3&1,se=i>>2&1,ae=i&240,ce=(r|(i&3)<<8)<<n.tile_size_log2,de=se?n.bits_per_pixel:-n.bits_per_pixel;let o=e&n.tilew_max;se?(o^=n.tilew_max,ue=0):ue=n.first_color_pos;let s=o<<n.color_depth>>3,d=ce+(oe?l:c)+s;le=Bg(n.tile_base+d)}for(let t=0;t<640;t++){let r=lg(n,t);if((r&i)==0){if((r&n.tilew_max)==0){let e=dg(n,r,a)-u,t=f[e],i=f[e+1];oe=i>>3&1,se=i>>2&1,ae=i&240,ce=(t|(i&3)<<8)<<n.tile_size_log2,de=se?n.bits_per_pixel:-n.bits_per_pixel}let e=r&n.tilew_max;se?(e^=n.tilew_max,ue=0):ue=n.first_color_pos;let t=e<<n.color_depth>>3,i=ce+(oe?l:c)+t;le=Bg(n.tile_base+i)}let o=le>>ue&n.color_mask;ue+=de,o>0&&o<16&&(o+=ae,n.text_mode_256c&&(o|=128)),oh[e][t]=o}},wg=(e,t)=>{let n=og[1][e],r=t%n.tileh*n.tilew*n.bits_per_pixel>>3;if(n.bits_per_pixel===8&&!(ih[e][4]&15)){let t=oh[e],i=0;for(;i<640;){let e=i%n.tilew,a=n.tile_base+r+e&131071,o=Math.min(640-i,n.tilew-e,131072-a);t.set(K.subarray(a,a+o),i),i+=o}}else for(let t=0;t<640;t++){let i=t%n.tilew,a=ih[e][4]&15,o=r+(i*n.bits_per_pixel>>3),s=Bg(n.tile_base+o)>>n.first_color_pos-((i&n.color_fields_max)<<n.color_depth)&n.color_mask;s>0&&s<16&&(s+=a<<4,n.text_mode_256c&&(s|=128)),oh[e][t]=s}},Tg=(e,t,n,r)=>{let i=0;switch(e){case 3:i=t||r||n;break;case 2:i=r||t||n;break;case 1:i=r||n||t;break;case 0:i=r||n}return i},Eg=-1,Dg=0,Og=0,kg=0,Ag=(e,t)=>{let n=Y[0],r=Y[6]<<1,i=Y[7]<<1;if(e!=Eg){Eg=e,Dg=0,ah[1][2]=ah[0][2],ah[0][2]=Y[2];for(let e=0;e<2;e++)cg[1][e]!==cg[0][e]&&(pg(og[1][e],og[0][e]),cg[1][e]=cg[0][e]),cg[0][e]!==sg[e]&&(pg(og[0][e],ag[e]),cg[0][e]=sg[e]);(n&3)>1?e>>1?(e&65534)>=r&&(e&65534)<i&&(Og+=ah[1][2]<<10):Og=e*(ah[1][2]<<9):e==0?Og=0:e>=r&&e<i&&(Og+=ah[1][2]<<9)}if(n&8&&(n&3)>1&&(e&=65534),vg.dirty&&yg(),e>=480)return;let a=Math.round(t);a>640&&(a=640),Dg==0&&(kg=0);let o=Y[0]&3,s=!1,c=0,l=0,u=Y[3],d=Y[4]<<2,f=Y[5]<<2,p=Og>>16;p>=480&&(p=480-(e&1)),dh[0]=n&16?1:0,dh[1]=n&32?1:0,mh=!!(n&64);for(let e=0;e<2;e++){if(!dh[e]&&fh[e])for(let t=Dg;t<640;t++)oh[e][t]=0;Dg==0&&(fh[e]=dh[e])}if(!mh&&ph)for(let e=Dg;e<640;e++)sh[e]=0,ch[e]=0,lh[e]=0;if(Dg==0&&(ph=mh),mh&&xg(p),dh[0]&&(og[1][0].text_mode?Sg(0,p):og[1][0].bitmap_mode?wg(0,p):Cg(0,p)),dh[1]&&(og[1][1].text_mode?Sg(1,p):og[1][1].bitmap_mode?wg(1,p):Cg(1,p)),o!=0){if(e<r||e>=i){let e=u;e|=e<<8,e|=e<<16,Zg(Hh,e,640)}else{d=d<640?d:640,f=f<640?f:640;for(let e=Dg;e<d&&e<a;++e)Hh[e]=u;let t=Y[1],n=Wm(d,Dg),r=Math.min(f,a);if(!mh&&dh[0]&&!dh[1]){let i=e*640+n;for(let e=n;e<r;e++){let e=kg>>16,n=e<640?oh[0][e]:0;Xh[i++]=vg.entries[n],kg+=t<<9}s=!0}else if(!mh&&!dh[0]&&dh[1]){let i=e*640+n;for(let e=n;e<r;e++){let e=kg>>16,n=e<640?oh[1][e]:0;Xh[i++]=vg.entries[n],kg+=t<<9}s=!0}else if(!mh&&dh[0]&&dh[1])for(let e=n;e<r;e++){let n=kg>>16;Hh[e]=n<640?oh[1][n]||oh[0][n]:0,kg+=t<<9}else if(mh&&dh[0]&&!dh[1]){let i=e*640+n;for(let e=n;e<r;e++){let e=kg>>16,n=0;if(e<640){let t=ch[e],r=sh[e],i=oh[0][e];n=t>=2?r||i:t===1?i||r:i}Xh[i++]=vg.entries[n],kg+=t<<9}s=!0}else for(let e=n;e<r;e++){let n=kg>>16;Hh[e]=n<640?Tg(ch[n],sh[n],oh[0][n],oh[1][n]):0,kg+=t<<9}c=n,l=r;for(let e=f;e<a;++e)Hh[e]=u}}{let t=e*640+Dg;for(let e=Dg;e<(s?c:a);e++)Xh[t++]=vg.entries[Hh[e]];if(s){t=e*640+l;for(let e=l;e<a;e++)Xh[t++]=vg.entries[Hh[e]]}}if(o==2){let t=(e*640+Dg)*4;for(let n=Dg;n<a;n++)(n<42.88||n>597.12||e<24||e>456)&&(Yh[t]>>=2,Yh[t+1]>>=2,Yh[t+2]>>=2),t+=4}Dg=a},jg=(e,t)=>{e==480&&(uh!=0&&(nh|=4),nh=nh&15|uh,uh=0,nh|=1),e==t&&(nh|=2)},Mg=(e,t,n)=>{let r=0,i=Y[0]&2,a=!1;if(Wh+=25*t/e,Wh>=800)for(;Wh>=800;)Wh-=800,i||Ag(Gh-0,800),Gh++,Gh==525&&(Gh=0,i||(a=!0,Jh++)),i||jg(Gh-0,rh);else n&&(i||Ag(Gh-0,Wh));if(Kh+=25*t/e,Kh>=794)for(;Kh>=794;)Kh-=794,i&&(qh<525?(r=qh-42,r&1||Ag(r,794)):(r=qh-568,r&1||Ag(r|1,794))),qh++,qh==525&&(Y[0]|=128,i&&(a=!0,Jh++)),qh==1050&&(Y[0]&=-129,qh=0,i&&(a=!0,Jh++)),i&&jg(qh<525?qh-42:qh-568,rh&-2);else n&&i&&(qh<525?(r=qh-42,r&1||Ag(r,Kh)):(r=qh-568,r&1||Ag(r|1,Kh)));return a},Ng=(e,t,n,r,i)=>{let a=(n-e+r)%r;return a===0&&(a=r),Math.max(1,Math.ceil((a*i-t)/25))},Pg=()=>{let e=!!(Y[0]&2),t;if(e){let e=1050,n=t=>Ng(qh,Kh,t,e,794);if(t=Math.min(n(525),n(0)),th&5&&(t=Math.min(t,n(522),n(1048))),th&2){let r=rh&-2,i=r+42,a=r+568;i<525&&(t=Math.min(t,n(i))),a<e&&(t=Math.min(t,n(a)))}}else{let e=e=>Ng(Gh,Wh,e,525,800);t=e(0),th&2&&(t=Math.min(t,e(rh))),th&5&&(t=Math.min(t,e(480)))}return th&8&&Im()!==0&&!zm()&&(t=Math.min(t,16)),t},Fg=()=>(Im()!==0&&Ym(),!!((nh|(zm()?8:0))&th)),Ig=()=>(tg.length>0&&__(tg.splice(0)),h_(Yh,Y[0]),!0),Lg=new Int16Array([0,0,1,-1,2,-2,4,-4,8,-8,16,-16,32,-32,64,-64,128,-128,256,-256,512,-512,40,-40,80,-80,160,-160,320,-320,640,-640]),Rg=(e,t)=>{let n=q[e],r=Lg[$m[e]];return Ch&&zh[e]&&!r&&(Rh[e]?($m[e]&1||(q[e]+=1),Rh[e]=0):($m[e]&1&&--q[e],Rh[e]=1)),e==1&&wh&&(r==4?r=Lh==(n&3)?1:3:r==320&&(r=Lh==(n&3)?1:319)),q[e]+=r,e==1&&hh==1?(X+=gh,X&65536&&(X&=-65537,Ch&&zh[0]&&(Rh[1]?($m[0]&1||(q[1]+=1),Rh[1]=0):($m[0]&1&&--q[1],Rh[1]=1)),q[1]+=Lg[$m[0]])):hh==2&&t==0?(X+=gh,vh+=_h,yh=(Number(vh)>>16)-(Number(X)>>16),e==0&&Th&&!Eh&&(Nh=Nh+1&3),e==1&&(Ch?(q[1]=q[0]+(X>>17),Rh[1]=X>>16&1):q[1]=q[0]+(X>>16))):e==1&&hh==3&&t==0&&(X+=gh,vh+=_h),n},zg=()=>{if(hh!=3)return;let e=0,t=X>>19&255,n=vh>>19&255,r=X>>16&7,i=vh>>16&7;if(Ih||(t&=Sh-1,n&=Sh-1),t>=Sh||n>=Sh)e=bh+(i<<3-Ch)+(r>>Number(Ch)),Rh[1]=(r&1)>>1-Ch;else{e=xh+n*Sh+t;let a=Bg(e);e=bh+(a<<6-Ch),e+=(i<<3-Ch)+(r>>Number(Ch)),Rh[1]=(r&1)>>1-Ch}q[1]=e,Qm[1]=Bg(e)},Bg=e=>K[e&131071],Vg=(e,t,n)=>{if(t>=0&&t+n<=131072)for(let r=0;r<n;r++)e[r]=K[t+r];else for(let r=0;r<n;++r)e[r]=Bg(t+r)},Hg=(e,t)=>{let n=e&63;Ym(),tg.push({cycle:P.cycleCount,reg:n,value:t})},Ug=(e,t)=>{v_({cycle:P.cycleCount,reg:e,value:t})},Wg=(e,t,n)=>{Ch?t?(!Oh||(n&15)>0)&&(K[e&131071]=K[e&131071]&240|n&15):(!Oh||(n&240)>0)&&(K[e&131071]=K[e&131071]&15|n&240):(!Oh||n>0)&&(K[e&131071]=n),e>=129472&&e<129536?Hg(e,n):e>=129536&&e<130048?(Xm[e&511]=n,vg.dirty=!0):e>=130048&&e<131072&&(Zm[e>>3&127][e&7]=n,hg(e>>3&127))},Gg=(e,t,n)=>{if(!Oh||t>0)switch(n){case 0:K[e&131071]=t;break;case 1:K[e&131071]=K[e&131071]&15|t&240;break;case 2:K[e&131071]=K[e&131071]&240|t&15}},Kg=e=>{switch(e&31){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 9:case 10:case 12:case 13:case 14:case 15:return Y[e];case 11:return Y[e]&63;case 16:return X>>16&255;case 17:return X>>24&7|X&128;case 18:return vh>>16&255;case 19:return vh>>24&7|vh&128;case 20:return X>>8&255;case 21:return vh>>8&255;case 22:return yh>=768?kh&&hh==2?0:128:Ch?kh&&hh==2?(vh&32768)>>8|X>>11&96|X>>14&16|(yh&7)<<1|(X&32768)>>15:!!(yh&65528)<<7|X>>11&96|X>>14&16|(yh&7)<<1:!!(yh&65520)<<7|X>>11&96|(yh&15)<<1;case 23:return(yh&1016)>>2;case 24:return Z[0];case 25:return Z[1];case 26:return Z[2];case 27:return Z[3]}return Vh[e%4]},qg=e=>{let t=!1;switch(eh){case 5:switch(e){case 11:case 12:t=!0}break;case 63:switch(e){case 9:case 10:case 11:case 12:t=!0}}t&&Vm(`Warning: %04X wrote to read-only VERA register at 9F%02X (DCSEL=%d)
`,0,e+32,eh)},Jg=e=>{let t=!1;switch(eh){case 2:switch(e){case 10:case 11:case 12:t=!0}break;case 3:case 4:switch(e){case 9:case 10:case 11:case 12:t=!0}break;case 5:switch(e){case 9:case 10:t=!0}break;case 6:switch(e){case 11:case 12:t=!0}}t&&Vm(`Warning: %04X read from write-only VERA register at 9F%02X (DCSEL=%d)
`,0,e+32,eh)},Yg=(e,t)=>{let n=Y[0]&2?qh%525:Gh;switch(n>=512&&(n=511),Jg(e),e&31){case 0:return q[J]&255;case 1:return q[J]>>8&255;case 2:return q[J]>>16|Rh[J]<<1|zh[J]<<2|$m[J]<<3;case 3:case 4:{if(t)return Qm[e-3];let n=!!Rh[e-3];Rg(e-3,!1);let r=Qm[e-3];if(e==4&&hh==3?zg():Qm[e-3]=Bg(q[e-3]),Eh){if(Ch){let e=n?(r&15)<<4:r&240;Mh?(Z[Nh]=Z[Nh]&240|e>>4,Mh=0,Nh=Nh+1&3):(Z[Nh]=Z[Nh]&15|e,Mh=1)}else Z[Nh]=r,Nh=jh?Nh&2|Nh+1&1:Nh+1&3}return r}case 5:return eh<<1|J;case 6:return(rh&256)>>1|(n&256)>>2|th&15;case 7:return Im()!==0&&Ym(),nh|(zm()?8:0);case 8:return n&255;case 9:case 10:case 11:case 12:{let n=e-9+(eh<<2);if(t)return Kg(n);switch(n){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 22:case 23:return Kg(n);case 24:Bh=0;break;case 25:{let e=((Z[1]<<8|Z[0])<<16>>16)*((Z[3]<<8|Z[2])<<16>>16);Fh?Bh-=e:Bh+=e;break}}return Vh[n%4]}case 13:case 14:case 15:case 16:case 17:case 18:case 19:return ih[0][e-13];case 20:case 21:case 22:case 23:case 24:case 25:case 26:return ih[1][e-20];case 27:return Ym(),Pm();case 28:return Im();case 29:return 0;case 30:case 31:return am(e&1)}return 0},Xg=(e,t)=>{switch(qg(e),e&31){case 0:kh&&Ch&&hh==2&&J==1?(Ah=!0,q[1]=q[1]&131068|t&3):(q[J]=q[J]&130816|t,wh&&J==1&&(Lh=t&3)),Qm[J]=Bg(q[J]);break;case 1:q[J]=q[J]&65791|t<<8,Qm[J]=Bg(q[J]);break;case 2:q[J]=q[J]&65535|(t&1)<<16,Rh[J]=t>>1&1,zh[J]=t>>2&1,$m[J]=t>>3,Qm[J]=Bg(q[J]);break;case 3:case 4:{if(Ah&&hh){switch(Ah=!1,t>>6){case 0:K[q[1]&131071]=Z[Nh]&192|Qm[1]&63;break;case 1:K[q[1]&131071]=Z[Nh]&48|Qm[1]&207;break;case 2:K[q[1]&131071]=Z[Nh]&12|Qm[1]&243;break;case 3:K[q[1]&131071]=Z[Nh]&3|Qm[1]&252}break}let n=!!Rh[e-3],r=Rg(e-3,!0);if(!Dh&&!Ph&&!Th){Wg(r,n,t),Qm[e-3]=Bg(q[e-3]);break}let i=0,a=Qh,o=$h,s=eg;if(Ph){let e=((Z[1]<<8|Z[0])<<16>>16)*((Z[3]<<8|Z[2])<<16>>16);e=Fh?Bh-e:Bh+e,s[0]=e&255,s[1]=e>>8&255,s[2]=e>>16&255,s[3]=e>>24&255}else Qg(s,Z,Z.length);i=Th?Z[Nh]:t,Dh&&!Th?(a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3]):(a[0]=i,a[1]=i,a[2]=i,a[3]=i),Dh?(r&=131068,Oh?Ch?(o[0]=!(a[0]&240)<<1|!(a[0]&15),o[1]=!(a[1]&240)<<1|!(a[1]&15),o[2]=!(a[2]&240)<<1|!(a[2]&15),o[3]=!(a[3]&240)<<1|!(a[3]&15)):(o[0]=a[0]==0?3:0,o[1]=a[1]==0?3:0,o[2]=a[2]==0?3:0,o[3]=a[3]==0?3:0):(o[0]=t&3,o[1]=t>>2&3,o[2]=t>>4&3,o[3]=t>>6&3),Gg(r+0,a[0],o[0]),Gg(r+1,a[1],o[1]),Gg(r+2,a[2],o[2]),Gg(r+3,a[3],o[3])):Wg(r,n,i),Qm[e-3]=Bg(q[e-3]);break}case 5:t&128&&rg(),eh=t>>1&63,J=t&1;break;case 6:rh=rh&255|t>>7<<8,th=t&15;break;case 7:nh&=t^255;break;case 8:rh=rh&256|t;break;case 9:case 10:case 11:case 12:{Mg(1,0,!0);let n=e-9+(eh<<2);switch(n==0?((!(Y[0]&8)&&t&8||(Y[0]&3)==1&&(t&3)>1&&t&8)&&Zg(Yh,0,1228800),Y[0]=Y[0]&-128|t&127,vg.dirty=!0):Y[n]=t,n){case 8:hh=t&3,Ch=(t&4)>>2,wh=(t&8)>>3,Th=(t&16)>>4,Eh=(t&32)>>5,Dh=(t&64)>>6,Oh=(t&128)>>7;break;case 9:bh=(t&252)<<9,Ih=(t&2)>>1,kh=t&1;break;case 10:xh=(t&252)<<9,Sh=2<<((t&3)<<1);break;case 11:if(jh=t&1,Mh=(t&2)>>1,Nh=(t&12)>>2,Ph=(t&16)>>4,Fh=(t&32)>>5,t&64){let e=((Z[1]<<8|Z[0])<<16>>16)*((Z[3]<<8|Z[2])<<16>>16);Fh?Bh-=e:Bh+=e}t&128&&(Bh=0);break;case 12:gh=(((Y[13]&127)<<15)+(Y[12]<<7)|(Y[13]&64?4290772992:0))<<5*!!(Y[13]&128);break;case 13:gh=(((Y[13]&127)<<15)+(Y[12]<<7)|(Y[13]&64?4290772992:0))<<5*!!(Y[13]&128),(hh==1||hh==2)&&(X=X&134152192|32768);break;case 14:_h=(((Y[15]&127)<<15)+(Y[14]<<7)|(Y[15]&64?4290772992:0))<<5*!!(Y[15]&128);break;case 15:_h=(((Y[15]&127)<<15)+(Y[14]<<7)|(Y[15]&64?4290772992:0))<<5*!!(Y[15]&128),(hh==1||hh==2)&&(vh=vh&134152192|32768);break;case 16:X=X&117505920|t<<16,zg();break;case 17:X=X&16776960|(t&7)<<24|t&128,zg();break;case 18:vh=vh&117505920|t<<16,zg();break;case 19:vh=vh&16776960|(t&7)<<24|t&128,zg();break;case 20:X=X&134152320|t<<8;break;case 21:vh=vh&134152320|t<<8;break;case 24:Z[0]=t;break;case 25:Z[1]=t;break;case 26:Z[2]=t;break;case 27:Z[3]=t}break}case 13:case 14:case 15:case 16:case 17:case 18:case 19:Mg(1,0,!0),ih[0][e-13]=t,fg(0);break;case 20:case 21:case 22:case 23:case 24:case 25:case 26:Mg(1,0,!0),ih[1][e-20]=t,fg(1);break;case 27:Ym(),Nm(t),Ug(`ctrl`,t);break;case 28:Ym(),Fm(t),Ug(`rate`,t);break;case 29:Ym(),Lm(t),Ug(`fifo`,t);break;case 30:case 31:om(e&1,t)}},Zg=(e,t,n)=>{e.fill(t,0,n)},Qg=(e,t,n)=>{if(ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){let r=e,i=t;r.set(i.subarray(0,n),0);return}let r=e;for(let e=0;e<n;e++){let n=t[e],i=r[e];ArrayBuffer.isView(i)&&ArrayBuffer.isView(n)?i.set(n):typeof n==`object`&&n?(i||(r[e]=Array.isArray(n)?[]:{}),Object.assign(r[e],n)):r[e]=n}},$g=5,e_=!1,t_=0,n_=0,r_=0,i_=!0,a_=e=>{i_=e,r_=0,x_()},o_=e=>{e!=e_&&(e_=e,Zf($g,e))},s_=()=>{let e=ig();return e||console.log(`video_init fails`),rm(),e},c_=()=>{n_=P.cycleCount+Pg()},l_=()=>{let e=P.cycleCount-t_;if(e<0){t_=P.cycleCount,c_();return}if(e===0)return;let t=Mg(1,e,!1);im(e),t&&Ig(),o_(Fg()),t_=P.cycleCount,c_()},u_=()=>{rg(),o_(!1),t_=P.cycleCount,c_(),r_=0,x_()},d_=(e=!0,t=3)=>{e&&(u_(),s_()&&($g=t,t_=P.cycleCount,c_(),ju($g,p_),tp(f_,$g)))},f_=e=>{P.cycleCount>=t_&&P.cycleCount<n_||l_()},p_=(e,t=-1)=>{let n=49280+$g*16;if(e===n||e===n+1){if(!i_)return 255;let r=e-n;if(t>=0){if(b_({port:r,value:t&255}),r===1){let e=Math.ceil(64*Ao()*60/3579545);r_=P.cycleCount+e}return 0}return e===n+1&&P.cycleCount<r_?128:0}if(e>=49408){if(l_(),t>=0){let n=e&31;return Xg(n,t),(n>=5&&n<=12||n>=27&&n<=29)&&(o_(Fg()),c_()),0}return Yg(e&255,!1)}return 0},Q=(e,t)=>{try{self.postMessage({msg:e,payload:t})}catch(e){console.error(`worker2main: doPostMessage error: ${e}`)}},m_=0,h_=(e,t)=>{let n=++m_;t===0?Q(i.VERA_FRAME,{dcVideo:t,sequence:n}):Q(i.VERA_FRAME,{fb:e,dcVideo:t,sequence:n})},g_=e=>{Q(i.ERRORMSG,e)},__=e=>{Q(i.VERA_PSG_BATCH,e)},v_=e=>{Q(i.VERA_PCM_WRITE,e)},y_=[],b_=e=>{y_.push(e)},x_=()=>{y_=[],Q(i.VERA_FM_RESET,null)},S_=e=>{Q(i.VERA_SD_STATUS,e)};Jp(S_);let C_=e=>{y_.length&&(Q(i.VERA_FM_WRITE,y_),y_=[]),Q(i.MACHINE_STATE,e)},w_=e=>{Q(i.CLICK,e)},T_=(e,t=!1)=>{Q(i.DRIVE_PROPS,t?{props:e,replaceDiskData:t}:e)},E_=e=>{Q(i.DRIVE_SOUND,e)},D_=e=>{Q(i.GET_MEMORY_RESPONSE,e)},O_=e=>{Q(i.SAVE_STATE,e)},k_=e=>{Q(i.SAVE_STATE_LOCAL_STORAGE,e)},A_=e=>{Q(i.RUMBLE,e)},j_=e=>{Q(i.HELP_TEXT,e)},M_=e=>{Q(i.ENHANCED_MIDI,e)},N_=e=>{Q(i.SHOW_APPLE_MOUSE,e)},P_=e=>{Q(i.MBOARD_SOUND,e)},F_=e=>{Q(i.COMM_DATA,e)},I_=e=>{Q(i.MIDI_DATA,e)},L_=e=>{Q(i.REQUEST_THUMBNAIL,e)},R_=e=>{Q(i.SOFTSWITCH_DESCRIPTIONS,e)},z_=e=>{Q(i.INSTRUCTIONS,e)},B_=e=>{Q(i.SERIAL_CONFIG_CHANGE,e)},$=(e,t,n)=>{Q(i.OPERATION_RESULT,n===void 0?{operationId:e,error:t}:{operationId:e,error:t,value:n})};typeof self<`u`&&(self.onmessage=e=>{if(e.data&&typeof e.data==`object`&&`msg`in e.data)switch(e.data.msg){case a.RUN_MODE:Ws(e.data.payload,!0,e.data.operationId);break;case a.CYCLES_TO_RUN:Gs(e.data.payload);break;case a.STATE6502:us(e.data.payload,e.data.operationId);break;case a.DEBUG:Ds(e.data.payload);break;case a.APP_MODE:Ts(e.data.payload);break;case a.SHOW_DEBUG_TAB:ps(e.data.payload);break;case a.BREAKPOINTS:Wf(e.data.payload);break;case a.STEP_INTO:Bs();break;case a.STEP_OVER:Vs();break;case a.STEP_OUT:Hs();break;case a.AUTO_SNAPSHOT:Os(e.data.payload);break;case a.BASIC_STEP:Uf();break;case a.SPEED:ws(e.data.payload,e.data.operationId);break;case a.TIME_TRAVEL_STEP:e.data.payload===`FORWARD`?ho():mo();break;case a.TIME_TRAVEL_INDEX:go(e.data.payload);break;case a.TIME_TRAVEL_SNAPSHOT:zs();break;case a.THUMBNAIL_IMAGE:yo(e.data.payload);break;case a.RESTORE_STATE:oo(e.data.payload,!0);break;case a.KEYBOARD_STATE:Ba(`cancelled`),nl(e.data.payload),e.data.operationId!==void 0&&$(e.data.operationId);break;case a.KEY_SEQUENCE:if(e.data.operationId===void 0)break;if(jo()!==r.RUNNING){$(e.data.operationId,void 0,{outcome:`not_running`,keysDelivered:0,keyMayHaveBeenObserved:!1});break}if(Ia()){$(e.data.operationId,void 0,{outcome:`input_busy`,keysDelivered:0,keyMayHaveBeenObserved:!1});break}el(e.data.payload).then(t=>$(e.data.operationId,void 0,t),t=>$(e.data.operationId,t instanceof Error?t.message:String(t)));break;case a.CONDITIONAL_KEY_SEQUENCE:if(e.data.operationId===void 0)break;try{let t=e.data.payload,n=jo();if(n!==r.RUNNING&&!(n===r.PAUSED&&t.startExecution)){$(e.data.operationId,void 0,{outcome:`not_running`,completedPhases:0,failurePhase:0,keyDeliveries:[],cyclesElapsed:0});break}let i=La(t,P.cycleCount);n===r.PAUSED&&Ia()&&Ws(r.RUNNING,!1),i.then(t=>$(e.data.operationId,void 0,t),t=>$(e.data.operationId,t instanceof Error?t.message:String(t)))}catch(t){$(e.data.operationId,t instanceof Error?t.message:String(t))}break;case a.CANCEL_CONDITIONAL_KEY_SEQUENCE:{let t=Ba(`cancelled`);t&&Ws(r.PAUSED,!1,void 0,{reason:`input-sequence`}),e.data.operationId!==void 0&&$(e.data.operationId,void 0,{cancelled:t});break}case a.KEYPRESS:Ba(`cancelled`),fl(e.data.payload);break;case a.KEYRELEASE:al();break;case a.MOUSEEVENT:ti(e.data.payload);break;case a.PASTE_TEXT:Ba(`cancelled`),Ys(e.data.payload);break;case a.APPLE_PRESS:Ge(!0,e.data.payload);break;case a.APPLE_RELEASE:Ge(!1,e.data.payload);break;case a.GET_MEMORY_REQUEST:D_(nd());break;case a.GET_MEMORY_VIEW:try{$(e.data.operationId,void 0,Qo(e.data.payload))}catch(t){$(e.data.operationId,t instanceof Error?t.message:String(t))}break;case a.COMPARE_SESSION_MEMORY:case a.FIND_MEMORY:try{$(e.data.operationId,void 0,e.data.msg===a.COMPARE_SESSION_MEMORY?ts(e.data.payload):$o(e.data.payload))}catch(t){$(e.data.operationId,t instanceof Error?t.message:String(t))}break;case a.SET_MEMORY_WRITE_WATCHPOINT:try{$(e.data.operationId,void 0,rs(e.data.payload))}catch(t){$(e.data.operationId,t instanceof Error?t.message:String(t))}break;case a.CLEAR_MEMORY_WRITE_WATCHPOINT:try{$(e.data.operationId,void 0,is())}catch(t){$(e.data.operationId,t instanceof Error?t.message:String(t))}break;case a.CREATE_SESSION_SNAPSHOT:case a.RESTORE_SESSION_SNAPSHOT:try{$(e.data.operationId,void 0,e.data.msg===a.CREATE_SESSION_SNAPSHOT?es(String(e.data.payload)):ns(String(e.data.payload)))}catch(t){$(e.data.operationId,t instanceof Error?t.message:String(t))}break;case a.GET_SAVE_STATE:O_(ro(!0));break;case a.GET_SAVE_STATE_SNAPSHOTS:O_(io());break;case a.GET_SAVE_STATE_LOCAL_STORAGE:k_(ao());break;case a.DRIVE_PROPS:{let t=e.data.payload;sr(t);break}case a.DRIVE_NEW_DATA:{let t=e.data.payload;try{let n=`props`in t?or(t.props,t.forceIndex):or(t);if(e.data.operationId!==void 0){if(!n)throw Error(`Worker rejected disk image`);$(e.data.operationId)}}catch(t){if(e.data.operationId===void 0)throw t;$(e.data.operationId,t instanceof Error?t.message:String(t))}break}case a.GAMEPAD:tt(e.data.payload);break;case a.SET_BINARY_BLOCK:{let t=e.data.payload;qs(t.address,t.data,t.run);break}case a.RUN_BINARY:{let t=e.data.payload;Js(t.address,t.data,t.entryAddress);break}case a.LOAD_BINARY:{let t=e.data.payload;Ms(t.address,t.data,e.data.operationId);break}case a.SET_CYCLECOUNT:fs(e.data.payload);break;case a.SET_MEMORY:{let t=e.data.payload;ks(t.address,t.value);break}case a.WRITE_MEMORY:{let t=e.data.payload;As(t.address,t.data,e.data.operationId);break}case a.COMM_DATA:vr(e.data.payload);break;case a.MIDI_DATA:Oi(e.data.payload);break;case a.RAMWORKS:Is(e.data.payload);break;case a.MACHINE_NAME:Ns(e.data.payload);break;case a.AUDIO_CLOCK:e.ports[0]&&cc(e.ports[0]);break;case a.VERA_FM_ENABLED:a_(e.data.payload);break;case a.VERA_SLOT:Ps(e.data.payload);break;case a.SLOT_CONFIG:hs(e.data.payload);break;case a.VERA_SD_IMAGE:{let t=e.data.payload;!t||!t.data?nm():tm(t.data,t.name),S_(Xp());break}case a.VERA_SD_GET_IMAGE:{let e=$p(),t=Xp();Q(i.VERA_SD_IMAGE_DATA,e?{data:e,name:t.name,writeSeq:Yp()}:null);break}case a.VERA_SD_WRITE_PROTECT:Zp(e.data.payload);break;case a.VERA_SD_CLEAR_CHANGES:Qp(typeof e.data.payload==`number`?e.data.payload:void 0);break;case a.REVERSE_YAXIS:Ke(e.data.payload);break;case a.SOFTSWITCHES:rc(e.data.payload);break;case a.VIDEO7_OVERRIDE:ic(e.data.payload);break;case a.SIRIUS_JOYPORT:pe(e.data.payload);break;case a.EXECUTE_BASIC_COMMAND:{let t=e.data.payload;Fs(t);break}case a.TRACING:as(e.data.payload);break;case a.TRACE_SETTINGS:qa(e.data.payload);break;case a.MEMORY_DUMP_STATE:Zo(e.data.payload);break;case a.ENABLE_GAME_PATCHES:Hc(e.data.payload);break;default:console.error(`worker2main: unhandled msg: ${JSON.stringify(e.data)}`)}})})();
//# sourceMappingURL=worker2main-ClxW0izV.js.map