(function(){var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);let t=65536,n=98048,r=function(e){return e[e.IDLE=0]=`IDLE`,e[e.RUNNING=-1]=`RUNNING`,e[e.PAUSED=-2]=`PAUSED`,e[e.NEED_BOOT=-3]=`NEED_BOOT`,e[e.NEED_RESET=-4]=`NEED_RESET`,e}({}),i=function(e){return e[e.MACHINE_STATE=0]=`MACHINE_STATE`,e[e.CLICK=1]=`CLICK`,e[e.DRIVE_PROPS=2]=`DRIVE_PROPS`,e[e.DRIVE_SOUND=3]=`DRIVE_SOUND`,e[e.GET_MEMORY_RESPONSE=4]=`GET_MEMORY_RESPONSE`,e[e.SAVE_STATE=5]=`SAVE_STATE`,e[e.RUMBLE=6]=`RUMBLE`,e[e.HELP_TEXT=7]=`HELP_TEXT`,e[e.SHOW_APPLE_MOUSE=8]=`SHOW_APPLE_MOUSE`,e[e.MBOARD_SOUND=9]=`MBOARD_SOUND`,e[e.COMM_DATA=10]=`COMM_DATA`,e[e.MIDI_DATA=11]=`MIDI_DATA`,e[e.ENHANCED_MIDI=12]=`ENHANCED_MIDI`,e[e.REQUEST_THUMBNAIL=13]=`REQUEST_THUMBNAIL`,e[e.SOFTSWITCH_DESCRIPTIONS=14]=`SOFTSWITCH_DESCRIPTIONS`,e[e.INSTRUCTIONS=15]=`INSTRUCTIONS`,e[e.SERIAL_CONFIG_CHANGE=16]=`SERIAL_CONFIG_CHANGE`,e[e.CAPTURE_BOOT_STATE_RESPONSE=17]=`CAPTURE_BOOT_STATE_RESPONSE`,e[e.VERA_FRAME=18]=`VERA_FRAME`,e[e.VERA_PCM_WRITE=19]=`VERA_PCM_WRITE`,e[e.VERA_PSG_WRITE=20]=`VERA_PSG_WRITE`,e}({}),a=function(e){return e[e.APPLE_PRESS=0]=`APPLE_PRESS`,e[e.APPLE_RELEASE=1]=`APPLE_RELEASE`,e[e.APP_MODE=2]=`APP_MODE`,e[e.BASIC_STEP=3]=`BASIC_STEP`,e[e.BREAKPOINTS=4]=`BREAKPOINTS`,e[e.COMM_DATA=5]=`COMM_DATA`,e[e.CYCLES_TO_RUN=6]=`CYCLES_TO_RUN`,e[e.DEBUG=7]=`DEBUG`,e[e.DRIVE_NEW_DATA=8]=`DRIVE_NEW_DATA`,e[e.DRIVE_PROPS=9]=`DRIVE_PROPS`,e[e.EXECUTE_BASIC_COMMAND=10]=`EXECUTE_BASIC_COMMAND`,e[e.GAMEPAD=11]=`GAMEPAD`,e[e.GET_MEMORY=12]=`GET_MEMORY`,e[e.GET_SAVE_STATE=13]=`GET_SAVE_STATE`,e[e.GET_SAVE_STATE_SNAPSHOTS=14]=`GET_SAVE_STATE_SNAPSHOTS`,e[e.KEYBOARD_STATE=15]=`KEYBOARD_STATE`,e[e.KEYPRESS=16]=`KEYPRESS`,e[e.KEYRELEASE=17]=`KEYRELEASE`,e[e.MACHINE_NAME=18]=`MACHINE_NAME`,e[e.MIDI_DATA=19]=`MIDI_DATA`,e[e.MOUSEEVENT=20]=`MOUSEEVENT`,e[e.PASTE_TEXT=21]=`PASTE_TEXT`,e[e.PRODOS_FLOPPY=22]=`PRODOS_FLOPPY`,e[e.RAMWORKS=23]=`RAMWORKS`,e[e.RESTORE_STATE=24]=`RESTORE_STATE`,e[e.REVERSE_YAXIS=25]=`REVERSE_YAXIS`,e[e.RUN_MODE=26]=`RUN_MODE`,e[e.SET_BINARY_BLOCK=27]=`SET_BINARY_BLOCK`,e[e.SET_CYCLECOUNT=28]=`SET_CYCLECOUNT`,e[e.SET_MEMORY=29]=`SET_MEMORY`,e[e.SHOW_DEBUG_TAB=30]=`SHOW_DEBUG_TAB`,e[e.SIRIUS_JOYPORT=31]=`SIRIUS_JOYPORT`,e[e.SOFTSWITCHES=32]=`SOFTSWITCHES`,e[e.SPEED=33]=`SPEED`,e[e.STATE6502=34]=`STATE6502`,e[e.STEP_INTO=35]=`STEP_INTO`,e[e.STEP_OUT=36]=`STEP_OUT`,e[e.STEP_OVER=37]=`STEP_OVER`,e[e.THUMBNAIL_IMAGE=38]=`THUMBNAIL_IMAGE`,e[e.TIME_TRAVEL_INDEX=39]=`TIME_TRAVEL_INDEX`,e[e.TIME_TRAVEL_SNAPSHOT=40]=`TIME_TRAVEL_SNAPSHOT`,e[e.TIME_TRAVEL_STEP=41]=`TIME_TRAVEL_STEP`,e[e.TRACING=42]=`TRACING`,e[e.TRACE_SETTINGS=43]=`TRACE_SETTINGS`,e[e.CAPTURE_BOOT_STATE=44]=`CAPTURE_BOOT_STATE`,e[e.VERA_SLOT=45]=`VERA_SLOT`,e[e.VIDEO7_OVERRIDE=46]=`VIDEO7_OVERRIDE`,e[e.SLOT_CONFIG=47]=`SLOT_CONFIG`,e[e.RUN_BINARY=48]=`RUN_BINARY`,e[e.LOAD_BINARY=49]=`LOAD_BINARY`,e}({}),o={1:`ssc`,2:`softcard`,3:`aux`,4:`mockingboard`,5:`mouse`,6:`disk2`,7:`smartport`},s=function(e){return e[e.MOTOR_OFF=0]=`MOTOR_OFF`,e[e.MOTOR_ON=1]=`MOTOR_ON`,e[e.TRACK_END=2]=`TRACK_END`,e[e.TRACK_SEEK=3]=`TRACK_SEEK`,e}({}),c=function(e){return e[e.IMPLIED=0]=`IMPLIED`,e[e.IMM=1]=`IMM`,e[e.ZP_REL=2]=`ZP_REL`,e[e.ZP_X=3]=`ZP_X`,e[e.ZP_Y=4]=`ZP_Y`,e[e.ABS=5]=`ABS`,e[e.ABS_X=6]=`ABS_X`,e[e.ABS_Y=7]=`ABS_Y`,e[e.IND_X=8]=`IND_X`,e[e.IND_Y=9]=`IND_Y`,e[e.IND=10]=`IND`,e}({}),l=()=>({cycleCount:0,PStatus:0,PC:0,Accum:0,XReg:0,YReg:0,StackPtr:0,flagIRQ:0,flagNMI:!1}),u=e=>e.startsWith(`B`)&&e!==`BIT`&&e!==`BRK`,d=(e,t=2)=>(e>255&&(t=4),(`0000`+e.toString(16).toUpperCase()).slice(-t));new Uint8Array(256).fill(0);let f=e=>e.split(``).map(e=>e.charCodeAt(0)),p=e=>[e&255,e>>>8&255],ee=e=>[e&255,e>>>8&255,e>>>16&255,e>>>24&255],te=(e,t)=>{let n=e.lastIndexOf(`.`)+1;return e.substring(0,n)+t},ne=new Uint32Array(256).fill(0),re=()=>{let e;for(let t=0;t<256;t++){e=t;for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;ne[t]=e}},ie=(e,t=0)=>{ne[255]===0&&re();let n=-1;for(let r=t;r<e.length;r++)n=n>>>8^ne[(n^e[r])&255];return(n^-1)>>>0},ae=(e,t)=>e+40*Math.trunc(t/64)+t%8*1024+128*(Math.trunc(t/8)&7),oe=e=>{let t=e&8191,n=Math.trunc(Math.min(t&127,119)/40),r=Math.trunc((t&1023)/128),i=Math.trunc(t/1024);return 64*n+8*r+i},se=(e,t,n)=>{let r=e.toLowerCase();return r.endsWith(`.hdv`)||r.endsWith(`.2mg`)||r.endsWith(`.2meg`)?!0:r.endsWith(`.po`)?!n||t===void 0||t>143360:!1},ce=!1,le=()=>ce,ue=e=>{ce=e},de=!1,fe=!1,pe=!1,me=!1,he=!1,ge=!1,_e=!1,ve=!1,ye=!1,be=!1,xe=e=>{let t=b.AN0.isSet,n=b.AN1.isSet,r=!1;switch(e){case b.PB0.isSetAddr:b.PB0.isSet=!t&&de||t&&fe,r=b.PB0.isSet;break;case b.PB1.isSetAddr:b.PB1.isSet=!t&&n&&he||t&&n&&ge||!t&&!n&&_e||t&&!n&&ve,r=b.PB1.isSet;break;case b.PB2.isSetAddr:b.PB2.isSet=!t&&n&&pe||t&&n&&me||!t&&!n&&ye||t&&!n&&be,r=b.PB2.isSet}j(e,r?0:128)},Se=(e,t,n)=>{let r=!n;switch(t||(r=!0,n=!0),e){case-1:r&&(de=!1,pe=!1,he=!1,_e=!1,ye=!1),n&&(fe=!1,me=!1,ge=!1,ve=!1,be=!1);break;case 0:r&&(de=!0),n&&(fe=!0);break;case 1:break;case 12:r&&(he=!0),n&&(ge=!0);break;case 13:r&&(pe=!0),n&&(me=!0);break;case 14:r&&(_e=!0),n&&(ve=!0);break;case 15:r&&(ye=!0),n&&(be=!0)}},m,h=2836,Ce=h/2,we=h/2,Te=h/2,Ee=h/2,De=0,Oe=!1,ke=!1,Ae=!1,je=!1,Me=!1,Ne=!1,Pe=!1,Fe=!1,Ie=()=>{Ae=!0},Le=()=>{je=!0},Re=(e,t=!1)=>(e=Math.min(Math.max(e,-1),1),t&&Fe&&(e=-e),(e+1)*h/2),ze=(e,t)=>{switch(e){case 0:Ce=Re(t);break;case 1:we=Re(t,!0);break;case 2:Te=Re(t);break;case 3:Ee=Re(t)}},Be=()=>{Ne=Oe||Ae,Pe=ke||je,b.PB0.isSet=Ne,b.PB1.isSet=Pe,b.PB2.isSet=Me},Ve=(e,t)=>{t?Oe=e:ke=e,Be()},He=e=>{Fe=e},Ue=e=>{j(49252,128),j(49253,128),j(49254,128),j(49255,128),De=e},We=(e,t)=>{let n=e-De;j(49252,n<Ce?t|128:t&127),j(49253,n<we?t|128:t&127),j(49254,n<Te?t|128:t&127),j(49255,n<Ee?t|128:t&127)},Ge=(e,t)=>{if(le())xe(e);else{let n=!1;switch(e){case b.PB0.isSetAddr:n=b.PB0.isSet;break;case b.PB1.isSetAddr:n=b.PB1.isSet;break;case b.PB2.isSetAddr:n=b.PB2.isSet}j(e,n?t|128:t&127)}},Ke,qe,Je=!1,Ye=e=>{m=e,Je=!m.length||!m[0].buttons.length,Ke=Ht(),qe=Ke.gamepad?Ke.gamepad:le()?Se:zt},Xe=e=>e>-.01&&e<.01,Ze=(e,t)=>{Xe(e)&&(e=0),Xe(t)&&(t=0);let n=Math.sqrt(e*e+t*t),r=.95*(n===0?1:Math.max(Math.abs(e),Math.abs(t))/n);return e=Math.min(Math.max(-r,e),r),t=Math.min(Math.max(-r,t),r),e=(e+r)/(2*r),t=(t+r)/(2*r),[e,t]},Qe=(e,t)=>([e,t]=Ze(e,t),e=Math.trunc(h*e),t=Math.trunc(h*t),[e,t]),$e=e=>{Fe&&(e=e.map((e,t)=>t%2==1?-e:e));let[t,n]=Qe(e[0],e[1]),r=e.length>=6?e[5]:e[3],[i,a]=e.length>=4?Qe(e[2],r):[0,0];return[t,n,i,a]},et=e=>{let t=Ke.joystick?Ke.joystick(m[e].axes,Je):m[e].axes,n=$e(t);e===0?(Ce=n[0],we=n[1]):(Te=n[0],Ee=n[1]);let r=m[e].buttons;t.length>=10&&t[9]!==0&&t[9]<2&&(t[9]<-.4&&t[9]>-.5?r[15]=!0:t[9]>.7&&t[9]<.8?r[14]=!0:t[9]>.1&&t[9]<.2?r[13]=!0:t[9]<-.95&&(r[12]=!0)),qe(-1,m.length>1,e===1),r.forEach((t,n)=>{t&&qe(n,m.length>1,e===1)}),Ke.rumble&&Ke.rumble(),Be()},tt=()=>{Ae=!1,je=!1,Me=!1,m&&m.length>0&&(et(0),m.length>1&&et(1))},nt=e=>{switch(e){case 0:v(`JL`);break;case 1:v(`G`,200);break;case 2:_(`M`),v(`O`);break;case 3:v(`L`);break;case 4:v(`F`);break;case 5:_(`P`),v(`T`);break;case 6:break;case 7:break;case 8:v(`Z`);break;case 9:{let e=ii();e.includes(`'N'`)?_(`N`):e.includes(`'S'`)?_(`S`):e.includes(`NUMERIC KEY`)?_(`1`):_(`N`);break}case 10:break;case 11:break;case 12:v(`L`);break;case 13:v(`M`);break;case 14:v(`A`);break;case 15:v(`D`);break;case-1:return}},rt=0,it=0,at=!1,ot=.5,st={address:24835,data:[173,198,9],keymap:{},joystick:e=>e[0]<-.5?(it=0,rt===0||rt>2?(rt=0,_(`A`)):rt===1&&at?v(`W`):rt===2&&at&&v(`R`),rt++,at=!1,e):e[0]>ot?(rt=0,it===0||it>2?(it=0,_(`D`)):it===1&&at?v(`W`):it===2&&at&&v(`R`),it++,at=!1,e):e[1]<-.5?(v(`C`),e):e[1]>ot?(v(`S`),e):(at=!0,e),gamepad:nt,rumble:null,setup:null,helptext:`AZTEC
Paul Stephenson, Datamost 1982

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
`},ct={address:25200,data:[141,16,192],keymap:{A:`J`,S:`K`,D:`L`,W:`I`,"\b":`U`,"":`O`},gamepad:null,joystick:null,rumble:null,setup:null,helptext:`Championship Lode Runner by Doug Smith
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
`},lt={address:24583,data:[173,0,192],keymap:{"\v":`A`,"\n":`Z`},joystick:null,gamepad:e=>{switch(e){case 0:_(` `);break;case 12:_(`A`);break;case 13:_(`Z`);break;case 14:_(`\b`);break;case 15:_(``);break;case-1:return}},rumble:null,setup:null,helptext:`Drol
Benny Aik Beng Ngo, Brøderbund 1983

KEYBOARD:
Arrow keys for left/right
Arrow keys or A/Z for up/down
Spacebar: Fire

GAMEPAD:
D-pad: Up/Down/Left/Right
A button: Fire
`},ut={address:17706,data:[173,0,192],keymap:{"\b":`A`,"":`D`,"\v":`W`,"\n":`X`,P:`\r`,M:` `},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`FIREBUG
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
`},dt={address:1037,data:[201,206,202,213,210],keymap:{},joystick:null,gamepad:null,rumble:null,setup:()=>{Op(`APPLE2EU`,!1)},helptext:`Injured Engine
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
C         Close throttle`},ft=14,pt=14,mt={address:28268,data:[173,0,192],keymap:{N:`\b`,M:``,",":`\b`,".":``},joystick:null,gamepad:null,rumble:()=>{let e=k(182,!1);ft<40&&e<ft&&dm({startDelay:220,duration:300,weakMagnitude:1,strongMagnitude:0}),ft=e,e=k(183,!1),pt<40&&e<pt&&dm({startDelay:220,duration:300,weakMagnitude:0,strongMagnitude:1}),pt=e},setup:null,helptext:`KARATEKA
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
`},ht={address:25078,data:[141,16,192],keymap:{A:`J`,S:`K`,D:`L`,W:`I`,"\b":`U`,"":`O`},gamepad:null,joystick:null,rumble:null,setup:()=>{A(46793,234),A(46794,234)},helptext:`Lode Runner by Doug Smith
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
`},gt=e=>{switch(e){case 0:v(`A`);break;case 1:v(`C`,50);break;case 2:v(`O`);break;case 3:v(`T`);break;case 4:v(`\x1B`);break;case 5:v(`\r`);break;case 6:break;case 7:break;case 8:_(`N`),v(`'`);break;case 9:_(`Y`),v(`1`);break;case 10:break;case 11:break;case 12:break;case 13:v(` `);break;case 14:break;case 15:v(`	`);break;case-1:return}},_t=.5,vt={address:768,data:[141,74,3,132],keymap:{},gamepad:gt,joystick:(e,t)=>{if(t)return e;let n=(e[0]<-.5?`\b`:e[0]>_t?``:``)+(e[1]<-.5?`\v`:e[1]>_t?`
`:``);return n||(n=e[2]<-.5?`L\b`:e[2]>_t?`L`:``,n||=e[3]<-.5?`L\v`:e[3]>_t?`L
`:``),n&&v(n,200),[0,0,0,0]},rumble:null,setup:null,helptext:`Nox Archaist, Mark Lemmert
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
ESC  exit conversation`},yt={address:41642,data:[67,82,79],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`Julius Erving and Larry Bird Go One-on-One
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
`},bt={address:55645,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`Prince of Persia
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
`},xt={address:30110,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`The Print Shop

Total Reprint is a port of The Print Shop Color (1986) to ProDOS. Some notable features:

* All Broderbund graphic libraries
* Additional openly licensed 3rd party graphics and fonts
* Unified UI for selecting 3rd party graphics and borders
* All libraries available from hard drive (no swapping floppies!)

Total Reprint is © 2025 by 4am and licensed under the MIT open source license.
All original code is available on <a href="https://github.com/a2-4am/4print" target="_blank" rel="noopener noreferrer">GitHub</a>.

Program and graphic libraries are © their respective authors.`},St={address:16962,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:()=>{k(14799,!1)===255&&dm({startDelay:0,duration:1e3,weakMagnitude:1,strongMagnitude:0})},setup:()=>{A(3178,99)},helptext:`Robotron: 2084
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
Ctrl+S    Turn Sound On/Off`},Ct=`SNOGGLE
Jun Wada and Ken Iba
Star Craft (Brøderbund) 1981

KEYBOARD
A      up
Z      down
N ← ,  left
M → .  right
`,wt=e=>{switch(e){case 1:A(109,255);break;case 12:_(`A`);break;case 13:_(`Z`);break;case 14:_(`\b`);break;case 15:_(``)}},Tt=.75,Et=[{address:34918,data:[32,0,96],keymap:{},joystick:null,gamepad:null,rumble:null,setup:()=>{A(25025,173),A(25036,64)},helptext:Ct},{address:7291,data:[173,0,192],keymap:{N:`\b`,M:``,",":`\b`,".":``},joystick:e=>{let t=e[0]<-.75?`\b`:e[0]>Tt?``:e[1]<-.75?`A`:e[1]>Tt?`Z`:``;return t&&_(t),e},gamepad:wt,rumble:null,setup:null,helptext:Ct}],Dt={address:24907,data:[44,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:`<b>Tass Times in Tonetown</b>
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
`},Ot={address:28948,data:[213,204,212],keymap:{},gamepad:null,joystick:null,rumble:null,setup:null,helptext:`Ultima IV: Quest of the Avatar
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
`},kt={address:514,data:[85,76,84,73,77,65,53],keymap:{},gamepad:null,joystick:null,rumble:null,setup:()=>{pm(1)},helptext:`Ultima V: Warriors of Destiny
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
2) In Audio Configuration (music icon), select Apple2TS Built-in Synthesizer. If using External MIDI, launch a WebMIDI-supported player/synthesizer (such as https://signalmidi.app/ or Munt MT-32 emulator) in a separate tab or app and grant WebMIDI access.
3) In Ultima V, navigate to Activate Music -> Change Music Configuration, add Passport to Slot 2, and press Enter.
4) In the MIDI Information screen, select Channel 1 (default) and 16 voices, then enter numbers 1–15 for "MIDI Number" for each song (where Ultima Theme is '1' and Rule Britannia is '15'). Press Enter on each song title to test playback.

`},At={address:46999,data:[173,0,192],keymap:{},gamepad:null,joystick:null,rumble:null,setup:null,helptext:`Wizardry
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
`},jt=`<b>Castle Wolfenstein</b>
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
LB button: Inventory`,Mt=e=>{switch(e){case 0:Ie();break;case 1:Le();break;case 2:v(` `);break;case 3:v(`U`);break;case 4:v(`\r`);break;case 5:v(`T`);break;case 9:{let e=ii();e.includes(`'N'`)?_(`N`):e.includes(`'S'`)?_(`S`):e.includes(`NUMERIC KEY`)?_(`1`):_(`N`);break}case 10:Ie()}},Nt=()=>{A(5128,0),A(5130,4);let e=5210;A(e,234),A(e+1,234),A(e+2,234),e=5224,A(e,234),A(e+1,234),A(e+2,234)},Pt=()=>{k(49178,!1)<128&&k(49181,!1)<128&&dm({startDelay:0,duration:200,weakMagnitude:1,strongMagnitude:0})},Ft={address:3205,data:[173,0,192],keymap:{},joystick:null,gamepad:null,rumble:null,setup:null,helptext:jt},It={address:4745,data:[173,0,192],keymap:{},joystick:null,gamepad:Mt,rumble:Pt,setup:Nt,helptext:jt},Lt={address:2926,data:[169,0,133],keymap:{},joystick:null,gamepad:e=>{switch(e){case 0:Ie();break;case 1:Le();break;case 2:v(` `);break;case 3:v(`U`);break;case 4:v(`\r`);break;case 5:v(`:`);break;case 9:{let e=ii();e.includes(`'N'`)?_(`N`):e.includes(`'S'`)?_(`S`):e.includes(`NUMERIC KEY`)?_(`1`):_(`N`);break}case 10:Ie()}},rumble:null,setup:null,helptext:`<b>Beyond Castle Wolfenstein</b>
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
LB button: Inventory`},Rt=[],g=e=>{Array.isArray(e)?Rt.push(...e):Rt.push(e)};g(st),g(ct),g(lt),g(ut),g(dt),g(mt),g(ht),g(vt),g(yt),g(bt),g(xt),g(St),g(Et),g(Dt),g(Ot),g(kt),g(At),g(It),g(Ft),g(Lt);let zt=(e,t,n)=>{let r=!n;switch(e){case 0:r&&Ie();break;case 1:r&&Le();break;case 12:ze(n?3:1,-1);break;case 13:ze(n?3:1,1);break;case 14:ze(n?2:0,-1);break;case 15:ze(n?2:0,1)}},Bt={address:0,data:[],keymap:{},gamepad:null,joystick:e=>e,rumble:null,setup:null,helptext:``},Vt=e=>{for(let t of Rt)if(mi(t.address,t.data))return e.toUpperCase()in t.keymap?t.keymap[e.toUpperCase()]:e;return e},Ht=()=>{for(let e of Rt)if(mi(e.address,e.data))return e;return Bt},Ut=(e=!1)=>{for(let e of Rt)if(mi(e.address,e.data)){fm(e.helptext?e.helptext:` `),e.setup&&e.setup();return}e&&(fm(` `),pm(0))},Wt=e=>{j(49152,e|128,16),j(49168,e&255|128,16)},Gt=0,Kt=0,qt=e=>{if(!e.isDown||e.key<=0){Gt=0,Xt();return}if(Gt=Vt(String.fromCharCode(e.key)).charCodeAt(0),Wt(Gt),!e.repeat){Gt=0;return}Kt=performance.now()+600},Jt=()=>{if(!Gt)return;let e=performance.now();e<Kt||(Wt(Gt),Kt=e+75)},Yt=()=>{let e=$r(49152)&127;j(49152,e,16)},Xt=()=>{let e=$r(49168)&127;j(49168,e,16)},Zt=``,Qt=1e9,$t=0,en=0,tn=()=>{let e=performance.now();if(en++,Zt!==``&&en>2&&($r(49152)<128||e-Qt>3800)){en=0,Qt=e;let t=Zt.charCodeAt(0);Wt(t),Zt=Zt.slice(1),Zt.length===0&&e-$t>500&&($t=e,Np(!0))}},nn=``,_=e=>{e===nn&&Zt.length>0||(nn=e,Zt+=e)},rn=0,v=(e,t=300)=>{let n=performance.now();n-rn<t||(rn=n,_(e))},an=e=>{let t=String.fromCharCode(e);t=Vt(t),_(t),tn()},on=e=>{e.length===1&&(e=Vt(e)),_(e)},sn=[],cn=new Set,y=(e,t,n,r=!1,i=null)=>{let a={offAddr:e,onAddr:t,isSetAddr:n,writeOnly:r,isSet:!1,setFunc:i};return e>=49152&&(sn[e-49152]=a),t>=49152&&(sn[t-49152]=a),n>=49152&&(sn[n-49152]=a),a},ln=()=>Math.floor(180*Math.random()),un=()=>Math.floor(256*Math.random()),dn=e=>{let t=$r(e&65527);j(e,t&128|ln()&127)},fn=(e,t)=>{e&=11,t?b.BSR_PREWRITE.isSet=!1:e&1?b.BSR_PREWRITE.isSet?b.BSR_WRITE.isSet=!0:b.BSR_PREWRITE.isSet=!0:(b.BSR_PREWRITE.isSet=!1,b.BSR_WRITE.isSet=!1),b.BSRBANK2.isSet=e<=3,b.BSRREADRAM.isSet=[0,3,8,11].includes(e)},b={STORE80:y(49152,49153,49176,!0),RAMRD:y(49154,49155,49171,!0),RAMWRT:y(49156,49157,49172,!0),INTCXROM:y(49158,49159,49173,!0),INTC8ROM:y(49194,0,0),ALTZP:y(49160,49161,49174,!0),SLOTC3ROM:y(49162,49163,49175,!0),COLUMN80:y(49164,49165,49183,!0),ALTCHARSET:y(49166,49167,49182,!0),KBRDSTROBE:y(49168,0,0,!1),BSRBANK2:y(0,0,49169),BSRREADRAM:y(0,0,49170),VBLINV:y(0,0,49177),CASSOUT:y(49184,0,0),SPEAKER:y(49200,0,0,!1,(e,t)=>{j(49200,ln()),om(t)}),GCSTROBE:y(49216,0,0),EMUBYTE:y(0,0,49231,!1,()=>{j(49231,205)}),TEXT:y(49232,49233,49178),MIXED:y(49234,49235,49179),PAGE2:y(49236,49237,49180),HIRES:y(49238,49239,49181),AN0:y(49240,49241,0),AN1:y(49242,49243,0),AN2:y(49244,49245,0),DHIRES:y(49247,49246,0),CASSIN1:y(0,0,49248,!1,()=>{j(49248,ln())}),PB0:y(0,0,49249,!1,e=>{Ge(e,ln())}),PB1:y(0,0,49250,!1,e=>{Ge(e,ln())}),PB2:y(0,0,49251,!1,e=>{Ge(e,ln())}),JOYSTICK0:y(0,0,49252,!1,(e,t)=>{We(t,ln())}),JOYSTICK1:y(0,0,49253,!1,(e,t)=>{We(t,ln())}),JOYSTICK2:y(0,0,49254,!1,(e,t)=>{We(t,ln())}),JOYSTICK3:y(0,0,49255,!1,(e,t)=>{We(t,ln())}),CASSIN2:y(0,0,49256,!1,e=>{dn(e)}),C069:y(0,0,49257,!1,e=>{dn(e)}),FASTCHIP_LOCK:y(49258,0,0,!1,e=>{dn(e)}),FASTCHIP_ENABLE:y(49259,0,0,!1,e=>{dn(e)}),C06C:y(0,0,49260,!1,e=>{dn(e)}),FASTCHIP_SPEED:y(49261,0,0,!1,e=>{dn(e)}),C06E:y(0,0,49262,!1,e=>{dn(e)}),C06F:y(0,0,49263,!1,e=>{dn(e)}),BANKSEL:y(49267,0,0),LASER128EX:y(49268,0,0),VIDEO7_160:y(0,0,0),VIDEO7_MONO:y(0,0,0),VIDEO7_MIXED:y(0,0,0),BSR_PREWRITE:y(49280,0,0),BSR_WRITE:y(49288,0,0)};b.TEXT.isSet=!0;let pn=!0,mn=0,hn=e=>{if(pn!==e&&b.STORE80.isSet){if(e)switch(b.VIDEO7_160.isSet=!1,b.VIDEO7_MONO.isSet=!1,b.VIDEO7_MIXED.isSet=!1,mn=mn<<1&2,mn|=+!b.COLUMN80.isSet,mn){case 0:break;case 1:b.VIDEO7_160.isSet=!0;break;case 2:b.VIDEO7_MIXED.isSet=!0;break;case 3:b.VIDEO7_MONO.isSet=!0}pn=e}},gn={"160x192":b.VIDEO7_160,monochrome:b.VIDEO7_MONO,mixed:b.VIDEO7_MIXED},_n=(e,t)=>{gn[e].isSet=t},vn=[49152,49153,49165,49167,49168,49200,49236,49237,49183],yn=(e,t)=>8192+e%8*1024+128*(Math.trunc(e/8)&7)+40*Math.trunc(e/64)+t,bn=(e,t,n)=>{if(e>1048575&&!vn.includes(e)){let r=+($r(e)>128);console.log(`${n} $${d(M.PC)}: $${d(e)} [${r}] ${t?`write`:``}`)}if(e<=49183&&Or()===`APPLE2P`){!t&&e<=49167&&tn(),e>=49168&&Yt(),e!==49152&&e!==49168&&j(e,ln());return}if(e>=49280&&e<=49295){fn(e&-5,t);return}let r=sn[e-49152];if(e<=49167)t||tn();else if(e===49168||e<=49183&&t)Yt();else if(e>=49264&&e<=49279){if(Ue(n),j(e,ln()),!r)return}else if(!r){cn.has(e)||(console.error(`Unknown softswitch `+d(e)),cn.add(e)),j(e,ln());return}if(r.setFunc){(e===r.offAddr||e===r.onAddr)&&(r.isSet=e===r.onAddr),r.setFunc(e,n);return}if(e===b.DHIRES.offAddr?hn(!0):e===b.DHIRES.onAddr&&hn(!1),e===r.offAddr||e===r.onAddr){if((!r.writeOnly||t)&&(Sn[r.offAddr-49152]===void 0?r.isSet=e===r.onAddr:Sn[r.offAddr-49152]=e===r.onAddr),r.isSetAddr){let e=$r(r.isSetAddr);j(r.isSetAddr,r.isSet?e|128:e&127)}if(e>=49184){let t;if(e>=49232&&e<=49247){let e=n%17030-4550;if(e>=0){let r=Math.floor(e/65),i=n%65,a=yn(r,i);t=k(a)}else t=un()}else t=ln();j(e,t)}}else if(e===r.isSetAddr){let t=$r(e);j(e,r.isSet?t|128:t&127)}},xn=()=>{for(let e in b){let t=e;Sn[b[t].offAddr-49152]===void 0?b[t].isSet=!1:Sn[b[t].offAddr-49152]=!1}Sn[b.TEXT.offAddr-49152]===void 0?b.TEXT.isSet=!0:Sn[b.TEXT.offAddr-49152]=!0},Sn=[],Cn=e=>{if(e>=49280&&e<=49295){fn(e&-5,!1);return}let t=sn[e-49152];if(!t){console.error(`overrideSoftSwitch: Unknown softswitch `+d(e));return}Sn[t.offAddr-49152]===void 0&&(Sn[t.offAddr-49152]=t.isSet),t.isSet=e===t.onAddr},wn=()=>{Sn.forEach((e,t)=>{e!==void 0&&(sn[t].isSet=e)}),Sn.length=0},Tn=[],En=()=>{if(Tn.length===0)for(let e in b){let t=b[e],n=t.onAddr>0,r=t.writeOnly?` (write)`:``;if(t.offAddr>0){let i=d(t.offAddr)+` `+e;Tn[t.offAddr]=i+(n?`-OFF`:``)+r}if(t.onAddr>0){let n=d(t.onAddr)+` `+e;Tn[t.onAddr]=n+`-ON`+r}if(t.isSetAddr>0){let n=d(t.isSetAddr)+` `+e;Tn[t.isSetAddr]=n+`-STATUS`+r}}return Tn[49152]=`C000 KBRD/STORE80-OFF`,Tn},Dn=()=>{for(let e in b){let t=b[e];if(t.isSetAddr){let e=$r(t.isSetAddr);j(t.isSetAddr,t.isSet?e|128:e&127)}}};var On=e((e=>{e.byteLength=c,e.toByteArray=u,e.fromByteArray=p;for(var t=[],n=[],r=typeof Uint8Array<`u`?Uint8Array:Array,i=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,a=0,o=i.length;a<o;++a)t[a]=i[a],n[i.charCodeAt(a)]=a;n[45]=62,n[95]=63;function s(e){var t=e.length;if(t%4>0)throw Error(`Invalid string. Length must be a multiple of 4`);var n=e.indexOf(`=`);n===-1&&(n=t);var r=n===t?0:4-n%4;return[n,r]}function c(e){var t=s(e),n=t[0],r=t[1];return(n+r)*3/4-r}function l(e,t,n){return(t+n)*3/4-n}function u(e){var t,i=s(e),a=i[0],o=i[1],c=new r(l(e,a,o)),u=0,d=o>0?a-4:a,f;for(f=0;f<d;f+=4)t=n[e.charCodeAt(f)]<<18|n[e.charCodeAt(f+1)]<<12|n[e.charCodeAt(f+2)]<<6|n[e.charCodeAt(f+3)],c[u++]=t>>16&255,c[u++]=t>>8&255,c[u++]=t&255;return o===2&&(t=n[e.charCodeAt(f)]<<2|n[e.charCodeAt(f+1)]>>4,c[u++]=t&255),o===1&&(t=n[e.charCodeAt(f)]<<10|n[e.charCodeAt(f+1)]<<4|n[e.charCodeAt(f+2)]>>2,c[u++]=t>>8&255,c[u++]=t&255),c}function d(e){return t[e>>18&63]+t[e>>12&63]+t[e>>6&63]+t[e&63]}function f(e,t,n){for(var r,i=[],a=t;a<n;a+=3)r=(e[a]<<16&16711680)+(e[a+1]<<8&65280)+(e[a+2]&255),i.push(d(r));return i.join(``)}function p(e){for(var n,r=e.length,i=r%3,a=[],o=16383,s=0,c=r-i;s<c;s+=o)a.push(f(e,s,s+o>c?c:s+o));return i===1?(n=e[r-1],a.push(t[n>>2]+t[n<<4&63]+`==`)):i===2&&(n=(e[r-2]<<8)+e[r-1],a.push(t[n>>10]+t[n>>4&63]+t[n<<2&63]+`=`)),a.join(``)}})),kn=e((e=>{
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
e.read=function(e,t,n,r,i){var a,o,s=i*8-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,p=e[t+d];for(d+=f,a=p&(1<<-u)-1,p>>=-u,u+=s;u>0;a=a*256+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;u>0;o=o*256+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else if(a===c)return o?NaN:(p?-1:1)*(1/0);else o+=2**r,a-=l;return(p?-1:1)*o*2**(a-r)},e.write=function(e,t,n,r,i,a){var o,s,c,l=a*8-i-1,u=(1<<l)-1,d=u>>1,f=i===23?2**-24-2**-77:0,p=r?0:a-1,ee=r?1:-1,te=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=u):(o=Math.floor(Math.log(t)/Math.LN2),t*(c=2**-o)<1&&(o--,c*=2),o+d>=1?t+=f/c:t+=f*2**(1-d),t*c>=2&&(o++,c/=2),o+d>=u?(s=0,o=u):o+d>=1?(s=(t*c-1)*2**i,o+=d):(s=t*2**(d-1)*2**i,o=0));i>=8;e[n+p]=s&255,p+=ee,s/=256,i-=8);for(o=o<<i|s,l+=i;l>0;e[n+p]=o&255,p+=ee,o/=256,l-=8);e[n+p-ee]|=te*128}})),An=e((e=>{
/*!
* The buffer module from node.js, for the browser.
*
* @author   Feross Aboukhadijeh <https://feross.org>
* @license  MIT
*/
let t=On(),n=kn(),r=typeof Symbol==`function`&&typeof Symbol.for==`function`?Symbol.for(`nodejs.util.inspect.custom`):null;e.Buffer=s,e.SlowBuffer=ie,e.INSPECT_MAX_BYTES=50;let i=2147483647;e.kMaxLength=i,s.TYPED_ARRAY_SUPPORT=a(),!s.TYPED_ARRAY_SUPPORT&&typeof console<`u`&&typeof console.error==`function`&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function a(){try{let e=new Uint8Array(1),t={foo:function(){return 42}};return Object.setPrototypeOf(t,Uint8Array.prototype),Object.setPrototypeOf(e,t),e.foo()===42}catch{return!1}}Object.defineProperty(s.prototype,"parent",{enumerable:!0,get:function(){if(s.isBuffer(this))return this.buffer}}),Object.defineProperty(s.prototype,"offset",{enumerable:!0,get:function(){if(s.isBuffer(this))return this.byteOffset}});function o(e){if(e>i)throw RangeError(`The value "`+e+`" is invalid for option "size"`);let t=new Uint8Array(e);return Object.setPrototypeOf(t,s.prototype),t}function s(e,t,n){if(typeof e==`number`){if(typeof t==`string`)throw TypeError(`The "string" argument must be of type string. Received type number`);return d(e)}return c(e,t,n)}s.poolSize=8192;function c(e,t,n){if(typeof e==`string`)return f(e,t);if(ArrayBuffer.isView(e))return ee(e);if(e==null)throw TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type `+typeof e);if(He(e,ArrayBuffer)||e&&He(e.buffer,ArrayBuffer)||typeof SharedArrayBuffer<`u`&&(He(e,SharedArrayBuffer)||e&&He(e.buffer,SharedArrayBuffer)))return te(e,t,n);if(typeof e==`number`)throw TypeError(`The "value" argument must not be of type number. Received type number`);let r=e.valueOf&&e.valueOf();if(r!=null&&r!==e)return s.from(r,t,n);let i=ne(e);if(i)return i;if(typeof Symbol<`u`&&Symbol.toPrimitive!=null&&typeof e[Symbol.toPrimitive]==`function`)return s.from(e[Symbol.toPrimitive](`string`),t,n);throw TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type `+typeof e)}s.from=function(e,t,n){return c(e,t,n)},Object.setPrototypeOf(s.prototype,Uint8Array.prototype),Object.setPrototypeOf(s,Uint8Array);function l(e){if(typeof e!=`number`)throw TypeError(`"size" argument must be of type number`);if(e<0)throw RangeError(`The value "`+e+`" is invalid for option "size"`)}function u(e,t,n){return l(e),e<=0||t===void 0?o(e):typeof n==`string`?o(e).fill(t,n):o(e).fill(t)}s.alloc=function(e,t,n){return u(e,t,n)};function d(e){return l(e),o(e<0?0:re(e)|0)}s.allocUnsafe=function(e){return d(e)},s.allocUnsafeSlow=function(e){return d(e)};function f(e,t){if((typeof t!=`string`||t===``)&&(t=`utf8`),!s.isEncoding(t))throw TypeError(`Unknown encoding: `+t);let n=ae(e,t)|0,r=o(n),i=r.write(e,t);return i!==n&&(r=r.slice(0,i)),r}function p(e){let t=e.length<0?0:re(e.length)|0,n=o(t);for(let r=0;r<t;r+=1)n[r]=e[r]&255;return n}function ee(e){if(He(e,Uint8Array)){let t=new Uint8Array(e);return te(t.buffer,t.byteOffset,t.byteLength)}return p(e)}function te(e,t,n){if(t<0||e.byteLength<t)throw RangeError(`"offset" is outside of buffer bounds`);if(e.byteLength<t+(n||0))throw RangeError(`"length" is outside of buffer bounds`);let r;return r=t===void 0&&n===void 0?new Uint8Array(e):n===void 0?new Uint8Array(e,t):new Uint8Array(e,t,n),Object.setPrototypeOf(r,s.prototype),r}function ne(e){if(s.isBuffer(e)){let t=re(e.length)|0,n=o(t);return n.length===0||e.copy(n,0,0,t),n}if(e.length!==void 0)return typeof e.length!=`number`||Ue(e.length)?o(0):p(e);if(e.type===`Buffer`&&Array.isArray(e.data))return p(e.data)}function re(e){if(e>=i)throw RangeError(`Attempt to allocate Buffer larger than maximum size: 0x`+i.toString(16)+` bytes`);return e|0}function ie(e){return+e!=e&&(e=0),s.alloc(+e)}s.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==s.prototype},s.compare=function(e,t){if(He(e,Uint8Array)&&(e=s.from(e,e.offset,e.byteLength)),He(t,Uint8Array)&&(t=s.from(t,t.offset,t.byteLength)),!s.isBuffer(e)||!s.isBuffer(t))throw TypeError(`The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array`);if(e===t)return 0;let n=e.length,r=t.length;for(let i=0,a=Math.min(n,r);i<a;++i)if(e[i]!==t[i]){n=e[i],r=t[i];break}return n<r?-1:+(r<n)},s.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`latin1`:case`binary`:case`base64`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},s.concat=function(e,t){if(!Array.isArray(e))throw TypeError(`"list" argument must be an Array of Buffers`);if(e.length===0)return s.alloc(0);let n;if(t===void 0)for(t=0,n=0;n<e.length;++n)t+=e[n].length;let r=s.allocUnsafe(t),i=0;for(n=0;n<e.length;++n){let t=e[n];if(He(t,Uint8Array))i+t.length>r.length?(s.isBuffer(t)||(t=s.from(t)),t.copy(r,i)):Uint8Array.prototype.set.call(r,t,i);else if(s.isBuffer(t))t.copy(r,i);else throw TypeError(`"list" argument must be an Array of Buffers`);i+=t.length}return r};function ae(e,t){if(s.isBuffer(e))return e.length;if(ArrayBuffer.isView(e)||He(e,ArrayBuffer))return e.byteLength;if(typeof e!=`string`)throw TypeError(`The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type `+typeof e);let n=e.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let i=!1;for(;;)switch(t){case`ascii`:case`latin1`:case`binary`:return n;case`utf8`:case`utf-8`:return Le(e).length;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return n*2;case`hex`:return n>>>1;case`base64`:return Be(e).length;default:if(i)return r?-1:Le(e).length;t=(``+t).toLowerCase(),i=!0}}s.byteLength=ae;function oe(e,t,n){let r=!1;if((t===void 0||t<0)&&(t=0),t>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,t>>>=0,n<=t))return``;for(e||=`utf8`;;)switch(e){case`hex`:return xe(this,t,n);case`utf8`:case`utf-8`:return ge(this,t,n);case`ascii`:return ye(this,t,n);case`latin1`:case`binary`:return be(this,t,n);case`base64`:return he(this,t,n);case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return Se(this,t,n);default:if(r)throw TypeError(`Unknown encoding: `+e);e=(e+``).toLowerCase(),r=!0}}s.prototype._isBuffer=!0;function se(e,t,n){let r=e[t];e[t]=e[n],e[n]=r}s.prototype.swap16=function(){let e=this.length;if(e%2!=0)throw RangeError(`Buffer size must be a multiple of 16-bits`);for(let t=0;t<e;t+=2)se(this,t,t+1);return this},s.prototype.swap32=function(){let e=this.length;if(e%4!=0)throw RangeError(`Buffer size must be a multiple of 32-bits`);for(let t=0;t<e;t+=4)se(this,t,t+3),se(this,t+1,t+2);return this},s.prototype.swap64=function(){let e=this.length;if(e%8!=0)throw RangeError(`Buffer size must be a multiple of 64-bits`);for(let t=0;t<e;t+=8)se(this,t,t+7),se(this,t+1,t+6),se(this,t+2,t+5),se(this,t+3,t+4);return this},s.prototype.toString=function(){let e=this.length;return e===0?``:arguments.length===0?ge(this,0,e):oe.apply(this,arguments)},s.prototype.toLocaleString=s.prototype.toString,s.prototype.equals=function(e){if(!s.isBuffer(e))throw TypeError(`Argument must be a Buffer`);return this===e||s.compare(this,e)===0},s.prototype.inspect=function(){let t=``,n=e.INSPECT_MAX_BYTES;return t=this.toString(`hex`,0,n).replace(/(.{2})/g,`$1 `).trim(),this.length>n&&(t+=` ... `),`<Buffer `+t+`>`},r&&(s.prototype[r]=s.prototype.inspect),s.prototype.compare=function(e,t,n,r,i){if(He(e,Uint8Array)&&(e=s.from(e,e.offset,e.byteLength)),!s.isBuffer(e))throw TypeError(`The "target" argument must be one of type Buffer or Uint8Array. Received type `+typeof e);if(t===void 0&&(t=0),n===void 0&&(n=e?e.length:0),r===void 0&&(r=0),i===void 0&&(i=this.length),t<0||n>e.length||r<0||i>this.length)throw RangeError(`out of range index`);if(r>=i&&t>=n)return 0;if(r>=i)return-1;if(t>=n)return 1;if(t>>>=0,n>>>=0,r>>>=0,i>>>=0,this===e)return 0;let a=i-r,o=n-t,c=Math.min(a,o),l=this.slice(r,i),u=e.slice(t,n);for(let e=0;e<c;++e)if(l[e]!==u[e]){a=l[e],o=u[e];break}return a<o?-1:+(o<a)};function ce(e,t,n,r,i){if(e.length===0)return-1;if(typeof n==`string`?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,Ue(n)&&(n=i?0:e.length-1),n<0&&(n=e.length+n),n>=e.length){if(i)return-1;n=e.length-1}else if(n<0)if(i)n=0;else return-1;if(typeof t==`string`&&(t=s.from(t,r)),s.isBuffer(t))return t.length===0?-1:le(e,t,n,r,i);if(typeof t==`number`)return t&=255,typeof Uint8Array.prototype.indexOf==`function`?i?Uint8Array.prototype.indexOf.call(e,t,n):Uint8Array.prototype.lastIndexOf.call(e,t,n):le(e,[t],n,r,i);throw TypeError(`val must be string, number or Buffer`)}function le(e,t,n,r,i){let a=1,o=e.length,s=t.length;if(r!==void 0&&(r=String(r).toLowerCase(),r===`ucs2`||r===`ucs-2`||r===`utf16le`||r===`utf-16le`)){if(e.length<2||t.length<2)return-1;a=2,o/=2,s/=2,n/=2}function c(e,t){return a===1?e[t]:e.readUInt16BE(t*a)}let l;if(i){let r=-1;for(l=n;l<o;l++)if(c(e,l)===c(t,r===-1?0:l-r)){if(r===-1&&(r=l),l-r+1===s)return r*a}else r!==-1&&(l-=l-r),r=-1}else for(n+s>o&&(n=o-s),l=n;l>=0;l--){let n=!0;for(let r=0;r<s;r++)if(c(e,l+r)!==c(t,r)){n=!1;break}if(n)return l}return-1}s.prototype.includes=function(e,t,n){return this.indexOf(e,t,n)!==-1},s.prototype.indexOf=function(e,t,n){return ce(this,e,t,n,!0)},s.prototype.lastIndexOf=function(e,t,n){return ce(this,e,t,n,!1)};function ue(e,t,n,r){n=Number(n)||0;let i=e.length-n;r?(r=Number(r),r>i&&(r=i)):r=i;let a=t.length;r>a/2&&(r=a/2);let o;for(o=0;o<r;++o){let r=parseInt(t.substr(o*2,2),16);if(Ue(r))return o;e[n+o]=r}return o}function de(e,t,n,r){return Ve(Le(t,e.length-n),e,n,r)}function fe(e,t,n,r){return Ve(Re(t),e,n,r)}function pe(e,t,n,r){return Ve(Be(t),e,n,r)}function me(e,t,n,r){return Ve(ze(t,e.length-n),e,n,r)}s.prototype.write=function(e,t,n,r){if(t===void 0)r=`utf8`,n=this.length,t=0;else if(n===void 0&&typeof t==`string`)r=t,n=this.length,t=0;else if(isFinite(t))t>>>=0,isFinite(n)?(n>>>=0,r===void 0&&(r=`utf8`)):(r=n,n=void 0);else throw Error(`Buffer.write(string, encoding, offset[, length]) is no longer supported`);let i=this.length-t;if((n===void 0||n>i)&&(n=i),e.length>0&&(n<0||t<0)||t>this.length)throw RangeError(`Attempt to write outside buffer bounds`);r||=`utf8`;let a=!1;for(;;)switch(r){case`hex`:return ue(this,e,t,n);case`utf8`:case`utf-8`:return de(this,e,t,n);case`ascii`:case`latin1`:case`binary`:return fe(this,e,t,n);case`base64`:return pe(this,e,t,n);case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return me(this,e,t,n);default:if(a)throw TypeError(`Unknown encoding: `+r);r=(``+r).toLowerCase(),a=!0}},s.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}};function he(e,n,r){return n===0&&r===e.length?t.fromByteArray(e):t.fromByteArray(e.slice(n,r))}function ge(e,t,n){n=Math.min(e.length,n);let r=[],i=t;for(;i<n;){let t=e[i],a=null,o=t>239?4:t>223?3:t>191?2:1;if(i+o<=n){let n,r,s,c;switch(o){case 1:t<128&&(a=t);break;case 2:n=e[i+1],(n&192)==128&&(c=(t&31)<<6|n&63,c>127&&(a=c));break;case 3:n=e[i+1],r=e[i+2],(n&192)==128&&(r&192)==128&&(c=(t&15)<<12|(n&63)<<6|r&63,c>2047&&(c<55296||c>57343)&&(a=c));break;case 4:n=e[i+1],r=e[i+2],s=e[i+3],(n&192)==128&&(r&192)==128&&(s&192)==128&&(c=(t&15)<<18|(n&63)<<12|(r&63)<<6|s&63,c>65535&&c<1114112&&(a=c))}}a===null?(a=65533,o=1):a>65535&&(a-=65536,r.push(a>>>10&1023|55296),a=56320|a&1023),r.push(a),i+=o}return ve(r)}let _e=4096;function ve(e){let t=e.length;if(t<=_e)return String.fromCharCode.apply(String,e);let n=``,r=0;for(;r<t;)n+=String.fromCharCode.apply(String,e.slice(r,r+=_e));return n}function ye(e,t,n){let r=``;n=Math.min(e.length,n);for(let i=t;i<n;++i)r+=String.fromCharCode(e[i]&127);return r}function be(e,t,n){let r=``;n=Math.min(e.length,n);for(let i=t;i<n;++i)r+=String.fromCharCode(e[i]);return r}function xe(e,t,n){let r=e.length;(!t||t<0)&&(t=0),(!n||n<0||n>r)&&(n=r);let i=``;for(let r=t;r<n;++r)i+=We[e[r]];return i}function Se(e,t,n){let r=e.slice(t,n),i=``;for(let e=0;e<r.length-1;e+=2)i+=String.fromCharCode(r[e]+r[e+1]*256);return i}s.prototype.slice=function(e,t){let n=this.length;e=~~e,t=t===void 0?n:~~t,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),t<0?(t+=n,t<0&&(t=0)):t>n&&(t=n),t<e&&(t=e);let r=this.subarray(e,t);return Object.setPrototypeOf(r,s.prototype),r};function m(e,t,n){if(e%1!=0||e<0)throw RangeError(`offset is not uint`);if(e+t>n)throw RangeError(`Trying to access beyond buffer length`)}s.prototype.readUintLE=s.prototype.readUIntLE=function(e,t,n){e>>>=0,t>>>=0,n||m(e,t,this.length);let r=this[e],i=1,a=0;for(;++a<t&&(i*=256);)r+=this[e+a]*i;return r},s.prototype.readUintBE=s.prototype.readUIntBE=function(e,t,n){e>>>=0,t>>>=0,n||m(e,t,this.length);let r=this[e+--t],i=1;for(;t>0&&(i*=256);)r+=this[e+--t]*i;return r},s.prototype.readUint8=s.prototype.readUInt8=function(e,t){return e>>>=0,t||m(e,1,this.length),this[e]},s.prototype.readUint16LE=s.prototype.readUInt16LE=function(e,t){return e>>>=0,t||m(e,2,this.length),this[e]|this[e+1]<<8},s.prototype.readUint16BE=s.prototype.readUInt16BE=function(e,t){return e>>>=0,t||m(e,2,this.length),this[e]<<8|this[e+1]},s.prototype.readUint32LE=s.prototype.readUInt32LE=function(e,t){return e>>>=0,t||m(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216},s.prototype.readUint32BE=s.prototype.readUInt32BE=function(e,t){return e>>>=0,t||m(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])},s.prototype.readBigUInt64LE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(r)+(BigInt(i)<<BigInt(32))}),s.prototype.readBigUInt64BE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=t*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(r)<<BigInt(32))+BigInt(i)}),s.prototype.readIntLE=function(e,t,n){e>>>=0,t>>>=0,n||m(e,t,this.length);let r=this[e],i=1,a=0;for(;++a<t&&(i*=256);)r+=this[e+a]*i;return i*=128,r>=i&&(r-=2**(8*t)),r},s.prototype.readIntBE=function(e,t,n){e>>>=0,t>>>=0,n||m(e,t,this.length);let r=t,i=1,a=this[e+--r];for(;r>0&&(i*=256);)a+=this[e+--r]*i;return i*=128,a>=i&&(a-=2**(8*t)),a},s.prototype.readInt8=function(e,t){return e>>>=0,t||m(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]},s.prototype.readInt16LE=function(e,t){e>>>=0,t||m(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n},s.prototype.readInt16BE=function(e,t){e>>>=0,t||m(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n},s.prototype.readInt32LE=function(e,t){return e>>>=0,t||m(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},s.prototype.readInt32BE=function(e,t){return e>>>=0,t||m(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},s.prototype.readBigInt64LE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(r)<<BigInt(32))+BigInt(t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)}),s.prototype.readBigInt64BE=Ge(function(e){e>>>=0,Ne(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&Pe(e,this.length-8);let r=(t<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(r)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)}),s.prototype.readFloatLE=function(e,t){return e>>>=0,t||m(e,4,this.length),n.read(this,e,!0,23,4)},s.prototype.readFloatBE=function(e,t){return e>>>=0,t||m(e,4,this.length),n.read(this,e,!1,23,4)},s.prototype.readDoubleLE=function(e,t){return e>>>=0,t||m(e,8,this.length),n.read(this,e,!0,52,8)},s.prototype.readDoubleBE=function(e,t){return e>>>=0,t||m(e,8,this.length),n.read(this,e,!1,52,8)};function h(e,t,n,r,i,a){if(!s.isBuffer(e))throw TypeError(`"buffer" argument must be a Buffer instance`);if(t>i||t<a)throw RangeError(`"value" argument is out of bounds`);if(n+r>e.length)throw RangeError(`Index out of range`)}s.prototype.writeUintLE=s.prototype.writeUIntLE=function(e,t,n,r){if(e=+e,t>>>=0,n>>>=0,!r){let r=2**(8*n)-1;h(this,e,t,n,r,0)}let i=1,a=0;for(this[t]=e&255;++a<n&&(i*=256);)this[t+a]=e/i&255;return t+n},s.prototype.writeUintBE=s.prototype.writeUIntBE=function(e,t,n,r){if(e=+e,t>>>=0,n>>>=0,!r){let r=2**(8*n)-1;h(this,e,t,n,r,0)}let i=n-1,a=1;for(this[t+i]=e&255;--i>=0&&(a*=256);)this[t+i]=e/a&255;return t+n},s.prototype.writeUint8=s.prototype.writeUInt8=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,1,255,0),this[t]=e&255,t+1},s.prototype.writeUint16LE=s.prototype.writeUInt16LE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2},s.prototype.writeUint16BE=s.prototype.writeUInt16BE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2},s.prototype.writeUint32LE=s.prototype.writeUInt32LE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4},s.prototype.writeUint32BE=s.prototype.writeUInt32BE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function Ce(e,t,n,r,i){Me(t,r,i,e,n,7);let a=Number(t&BigInt(4294967295));e[n++]=a,a>>=8,e[n++]=a,a>>=8,e[n++]=a,a>>=8,e[n++]=a;let o=Number(t>>BigInt(32)&BigInt(4294967295));return e[n++]=o,o>>=8,e[n++]=o,o>>=8,e[n++]=o,o>>=8,e[n++]=o,n}function we(e,t,n,r,i){Me(t,r,i,e,n,7);let a=Number(t&BigInt(4294967295));e[n+7]=a,a>>=8,e[n+6]=a,a>>=8,e[n+5]=a,a>>=8,e[n+4]=a;let o=Number(t>>BigInt(32)&BigInt(4294967295));return e[n+3]=o,o>>=8,e[n+2]=o,o>>=8,e[n+1]=o,o>>=8,e[n]=o,n+8}s.prototype.writeBigUInt64LE=Ge(function(e,t=0){return Ce(this,e,t,BigInt(0),BigInt(`0xffffffffffffffff`))}),s.prototype.writeBigUInt64BE=Ge(function(e,t=0){return we(this,e,t,BigInt(0),BigInt(`0xffffffffffffffff`))}),s.prototype.writeIntLE=function(e,t,n,r){if(e=+e,t>>>=0,!r){let r=2**(8*n-1);h(this,e,t,n,r-1,-r)}let i=0,a=1,o=0;for(this[t]=e&255;++i<n&&(a*=256);)e<0&&o===0&&this[t+i-1]!==0&&(o=1),this[t+i]=(e/a>>0)-o&255;return t+n},s.prototype.writeIntBE=function(e,t,n,r){if(e=+e,t>>>=0,!r){let r=2**(8*n-1);h(this,e,t,n,r-1,-r)}let i=n-1,a=1,o=0;for(this[t+i]=e&255;--i>=0&&(a*=256);)e<0&&o===0&&this[t+i+1]!==0&&(o=1),this[t+i]=(e/a>>0)-o&255;return t+n},s.prototype.writeInt8=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1},s.prototype.writeInt16LE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2},s.prototype.writeInt16BE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2},s.prototype.writeInt32LE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4},s.prototype.writeInt32BE=function(e,t,n){return e=+e,t>>>=0,n||h(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4},s.prototype.writeBigInt64LE=Ge(function(e,t=0){return Ce(this,e,t,-BigInt(`0x8000000000000000`),BigInt(`0x7fffffffffffffff`))}),s.prototype.writeBigInt64BE=Ge(function(e,t=0){return we(this,e,t,-BigInt(`0x8000000000000000`),BigInt(`0x7fffffffffffffff`))});function Te(e,t,n,r,i,a){if(n+r>e.length||n<0)throw RangeError(`Index out of range`)}function Ee(e,t,r,i,a){return t=+t,r>>>=0,a||Te(e,t,r,4,34028234663852886e22,-34028234663852886e22),n.write(e,t,r,i,23,4),r+4}s.prototype.writeFloatLE=function(e,t,n){return Ee(this,e,t,!0,n)},s.prototype.writeFloatBE=function(e,t,n){return Ee(this,e,t,!1,n)};function De(e,t,r,i,a){return t=+t,r>>>=0,a||Te(e,t,r,8,17976931348623157e292,-17976931348623157e292),n.write(e,t,r,i,52,8),r+8}s.prototype.writeDoubleLE=function(e,t,n){return De(this,e,t,!0,n)},s.prototype.writeDoubleBE=function(e,t,n){return De(this,e,t,!1,n)},s.prototype.copy=function(e,t,n,r){if(!s.isBuffer(e))throw TypeError(`argument should be a Buffer`);if(n||=0,!r&&r!==0&&(r=this.length),t>=e.length&&(t=e.length),t||=0,r>0&&r<n&&(r=n),r===n||e.length===0||this.length===0)return 0;if(t<0)throw RangeError(`targetStart out of bounds`);if(n<0||n>=this.length)throw RangeError(`Index out of range`);if(r<0)throw RangeError(`sourceEnd out of bounds`);r>this.length&&(r=this.length),e.length-t<r-n&&(r=e.length-t+n);let i=r-n;return this===e&&typeof Uint8Array.prototype.copyWithin==`function`?this.copyWithin(t,n,r):Uint8Array.prototype.set.call(e,this.subarray(n,r),t),i},s.prototype.fill=function(e,t,n,r){if(typeof e==`string`){if(typeof t==`string`?(r=t,t=0,n=this.length):typeof n==`string`&&(r=n,n=this.length),r!==void 0&&typeof r!=`string`)throw TypeError(`encoding must be a string`);if(typeof r==`string`&&!s.isEncoding(r))throw TypeError(`Unknown encoding: `+r);if(e.length===1){let t=e.charCodeAt(0);(r===`utf8`&&t<128||r===`latin1`)&&(e=t)}}else typeof e==`number`?e&=255:typeof e==`boolean`&&(e=Number(e));if(t<0||this.length<t||this.length<n)throw RangeError(`Out of range index`);if(n<=t)return this;t>>>=0,n=n===void 0?this.length:n>>>0,e||=0;let i;if(typeof e==`number`)for(i=t;i<n;++i)this[i]=e;else{let a=s.isBuffer(e)?e:s.from(e,r),o=a.length;if(o===0)throw TypeError(`The value "`+e+`" is invalid for argument "value"`);for(i=0;i<n-t;++i)this[i+t]=a[i%o]}return this};let Oe={};function ke(e,t,n){Oe[e]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:t.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${e}]`,this.stack,delete this.name}get code(){return e}set code(e){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:e,writable:!0})}toString(){return`${this.name} [${e}]: ${this.message}`}}}ke(`ERR_BUFFER_OUT_OF_BOUNDS`,function(e){return e?`${e} is outside of buffer bounds`:`Attempt to access memory outside buffer bounds`},RangeError),ke(`ERR_INVALID_ARG_TYPE`,function(e,t){return`The "${e}" argument must be of type number. Received type ${typeof t}`},TypeError),ke(`ERR_OUT_OF_RANGE`,function(e,t,n){let r=`The value of "${e}" is out of range.`,i=n;return Number.isInteger(n)&&Math.abs(n)>2**32?i=Ae(String(n)):typeof n==`bigint`&&(i=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(i=Ae(i)),i+=`n`),r+=` It must be ${t}. Received ${i}`,r},RangeError);function Ae(e){let t=``,n=e.length,r=+(e[0]===`-`);for(;n>=r+4;n-=3)t=`_${e.slice(n-3,n)}${t}`;return`${e.slice(0,n)}${t}`}function je(e,t,n){Ne(t,`offset`),(e[t]===void 0||e[t+n]===void 0)&&Pe(t,e.length-(n+1))}function Me(e,t,n,r,i,a){if(e>n||e<t){let r=typeof t==`bigint`?`n`:``,i;throw i=a>3?t===0||t===BigInt(0)?`>= 0${r} and < 2${r} ** ${(a+1)*8}${r}`:`>= -(2${r} ** ${(a+1)*8-1}${r}) and < 2 ** ${(a+1)*8-1}${r}`:`>= ${t}${r} and <= ${n}${r}`,new Oe.ERR_OUT_OF_RANGE(`value`,i,e)}je(r,i,a)}function Ne(e,t){if(typeof e!=`number`)throw new Oe.ERR_INVALID_ARG_TYPE(t,`number`,e)}function Pe(e,t,n){throw Math.floor(e)===e?t<0?new Oe.ERR_BUFFER_OUT_OF_BOUNDS:new Oe.ERR_OUT_OF_RANGE(n||`offset`,`>= ${+!!n} and <= ${t}`,e):(Ne(e,n),new Oe.ERR_OUT_OF_RANGE(n||`offset`,`an integer`,e))}let Fe=/[^+/0-9A-Za-z-_]/g;function Ie(e){if(e=e.split(`=`)[0],e=e.trim().replace(Fe,``),e.length<2)return``;for(;e.length%4!=0;)e+=`=`;return e}function Le(e,t){t||=1/0;let n,r=e.length,i=null,a=[];for(let o=0;o<r;++o){if(n=e.charCodeAt(o),n>55295&&n<57344){if(!i){if(n>56319){(t-=3)>-1&&a.push(239,191,189);continue}if(o+1===r){(t-=3)>-1&&a.push(239,191,189);continue}i=n;continue}if(n<56320){(t-=3)>-1&&a.push(239,191,189),i=n;continue}n=(i-55296<<10|n-56320)+65536}else i&&(t-=3)>-1&&a.push(239,191,189);if(i=null,n<128){if(--t<0)break;a.push(n)}else if(n<2048){if((t-=2)<0)break;a.push(n>>6|192,n&63|128)}else if(n<65536){if((t-=3)<0)break;a.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((t-=4)<0)break;a.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw Error(`Invalid code point`)}return a}function Re(e){let t=[];for(let n=0;n<e.length;++n)t.push(e.charCodeAt(n)&255);return t}function ze(e,t){let n,r,i,a=[];for(let o=0;o<e.length&&!((t-=2)<0);++o)n=e.charCodeAt(o),r=n>>8,i=n%256,a.push(i),a.push(r);return a}function Be(e){return t.toByteArray(Ie(e))}function Ve(e,t,n,r){let i;for(i=0;i<r&&!(i+n>=t.length||i>=e.length);++i)t[i+n]=e[i];return i}function He(e,t){return e instanceof t||e!=null&&e.constructor!=null&&e.constructor.name!=null&&e.constructor.name===t.name}function Ue(e){return e!==e}let We=(function(){let e=`0123456789abcdef`,t=Array(256);for(let n=0;n<16;++n){let r=n*16;for(let i=0;i<16;++i)t[r+i]=e[n]+e[i]}return t})();function Ge(e){return typeof BigInt>`u`?Ke:e}function Ke(){throw Error(`BigInt not supported`)}}))();let jn=Array(256),Mn={},x=(e,t,n,r)=>{console.assert(!jn[n],`Duplicate instruction: `+e+` mode=`+t),jn[n]={name:e,mode:t,bytes:r},Mn[e]||(Mn[e]=[]),Mn[e][t]=n};x(`ADC`,c.IMM,105,2),x(`ADC`,c.ZP_REL,101,2),x(`ADC`,c.ZP_X,117,2),x(`ADC`,c.ABS,109,3),x(`ADC`,c.ABS_X,125,3),x(`ADC`,c.ABS_Y,121,3),x(`ADC`,c.IND_X,97,2),x(`ADC`,c.IND_Y,113,2),x(`ADC`,c.IND,114,2),x(`AND`,c.IMM,41,2),x(`AND`,c.ZP_REL,37,2),x(`AND`,c.ZP_X,53,2),x(`AND`,c.ABS,45,3),x(`AND`,c.ABS_X,61,3),x(`AND`,c.ABS_Y,57,3),x(`AND`,c.IND_X,33,2),x(`AND`,c.IND_Y,49,2),x(`AND`,c.IND,50,2),x(`ASL`,c.IMPLIED,10,1),x(`ASL`,c.ZP_REL,6,2),x(`ASL`,c.ZP_X,22,2),x(`ASL`,c.ABS,14,3),x(`ASL`,c.ABS_X,30,3),x(`BCC`,c.ZP_REL,144,2),x(`BCS`,c.ZP_REL,176,2),x(`BEQ`,c.ZP_REL,240,2),x(`BIT`,c.ZP_REL,36,2),x(`BIT`,c.ABS,44,3),x(`BIT`,c.IMM,137,2),x(`BIT`,c.ZP_X,52,2),x(`BIT`,c.ABS_X,60,3),x(`BMI`,c.ZP_REL,48,2),x(`BNE`,c.ZP_REL,208,2),x(`BPL`,c.ZP_REL,16,2),x(`BVC`,c.ZP_REL,80,2),x(`BVS`,c.ZP_REL,112,2),x(`BRA`,c.ZP_REL,128,2),x(`BRK`,c.IMPLIED,0,1),x(`CLC`,c.IMPLIED,24,1),x(`CLD`,c.IMPLIED,216,1),x(`CLI`,c.IMPLIED,88,1),x(`CLV`,c.IMPLIED,184,1),x(`CMP`,c.IMM,201,2),x(`CMP`,c.ZP_REL,197,2),x(`CMP`,c.ZP_X,213,2),x(`CMP`,c.ABS,205,3),x(`CMP`,c.ABS_X,221,3),x(`CMP`,c.ABS_Y,217,3),x(`CMP`,c.IND_X,193,2),x(`CMP`,c.IND_Y,209,2),x(`CMP`,c.IND,210,2),x(`CPX`,c.IMM,224,2),x(`CPX`,c.ZP_REL,228,2),x(`CPX`,c.ABS,236,3),x(`CPY`,c.IMM,192,2),x(`CPY`,c.ZP_REL,196,2),x(`CPY`,c.ABS,204,3),x(`DEC`,c.IMPLIED,58,1),x(`DEC`,c.ZP_REL,198,2),x(`DEC`,c.ZP_X,214,2),x(`DEC`,c.ABS,206,3),x(`DEC`,c.ABS_X,222,3),x(`DEX`,c.IMPLIED,202,1),x(`DEY`,c.IMPLIED,136,1),x(`EOR`,c.IMM,73,2),x(`EOR`,c.ZP_REL,69,2),x(`EOR`,c.ZP_X,85,2),x(`EOR`,c.ABS,77,3),x(`EOR`,c.ABS_X,93,3),x(`EOR`,c.ABS_Y,89,3),x(`EOR`,c.IND_X,65,2),x(`EOR`,c.IND_Y,81,2),x(`EOR`,c.IND,82,2),x(`INC`,c.IMPLIED,26,1),x(`INC`,c.ZP_REL,230,2),x(`INC`,c.ZP_X,246,2),x(`INC`,c.ABS,238,3),x(`INC`,c.ABS_X,254,3),x(`INX`,c.IMPLIED,232,1),x(`INY`,c.IMPLIED,200,1),x(`JMP`,c.ABS,76,3),x(`JMP`,c.IND,108,3),x(`JMP`,c.IND_X,124,3),x(`JSR`,c.ABS,32,3),x(`LDA`,c.IMM,169,2),x(`LDA`,c.ZP_REL,165,2),x(`LDA`,c.ZP_X,181,2),x(`LDA`,c.ABS,173,3),x(`LDA`,c.ABS_X,189,3),x(`LDA`,c.ABS_Y,185,3),x(`LDA`,c.IND_X,161,2),x(`LDA`,c.IND_Y,177,2),x(`LDA`,c.IND,178,2),x(`LDX`,c.IMM,162,2),x(`LDX`,c.ZP_REL,166,2),x(`LDX`,c.ZP_Y,182,2),x(`LDX`,c.ABS,174,3),x(`LDX`,c.ABS_Y,190,3),x(`LDY`,c.IMM,160,2),x(`LDY`,c.ZP_REL,164,2),x(`LDY`,c.ZP_X,180,2),x(`LDY`,c.ABS,172,3),x(`LDY`,c.ABS_X,188,3),x(`LSR`,c.IMPLIED,74,1),x(`LSR`,c.ZP_REL,70,2),x(`LSR`,c.ZP_X,86,2),x(`LSR`,c.ABS,78,3),x(`LSR`,c.ABS_X,94,3),x(`NOP`,c.IMPLIED,234,1),x(`ORA`,c.IMM,9,2),x(`ORA`,c.ZP_REL,5,2),x(`ORA`,c.ZP_X,21,2),x(`ORA`,c.ABS,13,3),x(`ORA`,c.ABS_X,29,3),x(`ORA`,c.ABS_Y,25,3),x(`ORA`,c.IND_X,1,2),x(`ORA`,c.IND_Y,17,2),x(`ORA`,c.IND,18,2),x(`PHA`,c.IMPLIED,72,1),x(`PHP`,c.IMPLIED,8,1),x(`PHX`,c.IMPLIED,218,1),x(`PHY`,c.IMPLIED,90,1),x(`PLA`,c.IMPLIED,104,1),x(`PLP`,c.IMPLIED,40,1),x(`PLX`,c.IMPLIED,250,1),x(`PLY`,c.IMPLIED,122,1),x(`ROL`,c.IMPLIED,42,1),x(`ROL`,c.ZP_REL,38,2),x(`ROL`,c.ZP_X,54,2),x(`ROL`,c.ABS,46,3),x(`ROL`,c.ABS_X,62,3),x(`ROR`,c.IMPLIED,106,1),x(`ROR`,c.ZP_REL,102,2),x(`ROR`,c.ZP_X,118,2),x(`ROR`,c.ABS,110,3),x(`ROR`,c.ABS_X,126,3),x(`RTI`,c.IMPLIED,64,1),x(`RTS`,c.IMPLIED,96,1),x(`SBC`,c.IMM,233,2),x(`SBC`,c.ZP_REL,229,2),x(`SBC`,c.ZP_X,245,2),x(`SBC`,c.ABS,237,3),x(`SBC`,c.ABS_X,253,3),x(`SBC`,c.ABS_Y,249,3),x(`SBC`,c.IND_X,225,2),x(`SBC`,c.IND_Y,241,2),x(`SBC`,c.IND,242,2),x(`SEC`,c.IMPLIED,56,1),x(`SED`,c.IMPLIED,248,1),x(`SEI`,c.IMPLIED,120,1),x(`STA`,c.ZP_REL,133,2),x(`STA`,c.ZP_X,149,2),x(`STA`,c.ABS,141,3),x(`STA`,c.ABS_X,157,3),x(`STA`,c.ABS_Y,153,3),x(`STA`,c.IND_X,129,2),x(`STA`,c.IND_Y,145,2),x(`STA`,c.IND,146,2),x(`STX`,c.ZP_REL,134,2),x(`STX`,c.ZP_Y,150,2),x(`STX`,c.ABS,142,3),x(`STY`,c.ZP_REL,132,2),x(`STY`,c.ZP_X,148,2),x(`STY`,c.ABS,140,3),x(`STZ`,c.ZP_REL,100,2),x(`STZ`,c.ZP_X,116,2),x(`STZ`,c.ABS,156,3),x(`STZ`,c.ABS_X,158,3),x(`TAX`,c.IMPLIED,170,1),x(`TAY`,c.IMPLIED,168,1),x(`TSX`,c.IMPLIED,186,1),x(`TXA`,c.IMPLIED,138,1),x(`TXS`,c.IMPLIED,154,1),x(`TYA`,c.IMPLIED,152,1),x(`TRB`,c.ZP_REL,20,2),x(`TRB`,c.ABS,28,3),x(`TSB`,c.ZP_REL,4,2),x(`TSB`,c.ABS,12,3),Object.keys(Mn);let Nn=()=>{let e={register:``,address:768,operator:`==`,value:128},t={action:``,register:`A`,address:768,value:0};return{address:-1,watchpoint:!1,instruction:!1,disabled:!1,hidden:!1,once:!1,memget:!1,memset:!0,expression1:{...e},expression2:{...e},expressionOperator:``,hexvalue:-1,hitcount:1,nhits:0,memoryBank:``,action1:{...t},action2:{...t},halt:!1,basic:!1}};var Pn=class extends Map{set(e,t){let n=[...this.entries()];n.push([e,t]),n.sort((e,t)=>e[0]-t[0]),super.clear();for(let[e,t]of n)super.set(e,t);return this}};let S={};S[``]={name:`Any`,min:0,max:65535},S.MAIN={name:`Main RAM ($0 - $FFFF)`,min:0,max:65535},S.AUX={name:`Auxiliary RAM ($0 - $FFFF)`,min:0,max:65535},S.ROM={name:`ROM ($D000 - $FFFF)`,min:53248,max:65535},S[`MAIN-DXXX-1`]={name:`Main D000 Bank 1 ($D000 - $DFFF)`,min:53248,max:57343},S[`MAIN-DXXX-2`]={name:`Main D000 Bank 2 ($D000 - $DFFF)`,min:53248,max:57343},S[`AUX-DXXX-1`]={name:`Aux D000 Bank 1 ($D000 - $DFFF)`,min:53248,max:57343},S[`AUX-DXXX-2`]={name:`Aux D000 Bank 2 ($D000 - $DFFF)`,min:53248,max:57343},S[`CXXX-ROM`]={name:`Internal ROM ($C100 - $CFFF)`,min:49408,max:53247},S[`CXXX-CARD`]={name:`Peripheral Card ROM ($C100 - $CFFF)`,min:49408,max:53247},Object.keys(S),Object.values(S).map(e=>e.name);let Fn=(e,t)=>e+2+(t>127?t-256:t),In=(e,t)=>{if(t<0)return!1;let n=!1;switch(e){case`BCS`:n=!!(t&1);break;case`BCC`:n=!(t&1);break;case`BEQ`:n=!!(t&2);break;case`BNE`:n=!(t&2);break;case`BMI`:n=!!(t&128);break;case`BPL`:n=!(t&128);break;case`BVS`:n=!!(t&64);break;case`BVC`:n=!(t&64);break;case`BRA`:n=!0}return n},Ln=(e,t,n,r,i)=>{if(!t)return`${d(e,4)}: ???`;if(e>>8==192){let n=`---`;return e>=49168&&e<=49183&&(n=t.pcode>=128?`ON`:`OFF`),`${d(e,4)}: ${d(t.pcode)}        ${n}`}let a=``,o=`${d(t.pcode)}`,s=``,l=``;switch(t.bytes){case 1:o+=`      `;break;case 2:s=d(n),o+=` ${s}   `;break;case 3:s=d(n),l=d(r),o+=` ${s} ${l}`}let f=``;i>=0&&u(t.name)&&(f=In(t.name,i)?`  ✓`:`  ✗`);let p=u(t.name)?d(Fn(e,n),4):s;switch(t.mode){case c.IMPLIED:break;case c.IMM:a=` #$${s}`;break;case c.ZP_REL:a=` $${p}`;break;case c.ZP_X:a=` $${s},X`;break;case c.ZP_Y:a=` $${s},Y`;break;case c.ABS:a=` $${l}${s}`;break;case c.ABS_X:a=` $${l}${s},X`;break;case c.ABS_Y:a=` $${l}${s},Y`;break;case c.IND_X:a=` ($${l.trim()}${s},X)`;break;case c.IND_Y:a=` ($${s}),Y`;break;case c.IND:a=` ($${l.trim()}${s})`}return`${d(e,4)}: ${o}  ${t.name}${a}${f}`},Rn={numLines:1e4,collapseLoops:!0,ignoreRegisters:!1},zn=!1,Bn=!1,C=new Pn,Vn=!1,Hn=()=>{zn=!0},Un=()=>{new Pn(C).forEach((e,t)=>{e.once&&e.hidden&&C.delete(t)})},Wn=()=>{Un();let e=Ni();if(e<0||C.get(e))return;let t=Nn();t.address=e,t.once=!0,t.hidden=!0,C.set(e,t)},Gn=()=>{Un();let e=55301;if(C.get(e))return;let t=Nn();t.address=e,t.once=!0,t.hidden=!0,C.set(e,t)},Kn=e=>{C=e},qn=!1,Jn=()=>{qn=!0,S.MAIN.enabled=(e=0)=>e>=53248?!b.ALTZP.isSet&&b.BSRREADRAM.isSet:e>=512?!b.RAMRD.isSet:!b.ALTZP.isSet,S.AUX.enabled=(e=0)=>e>=53248?b.ALTZP.isSet&&b.BSRREADRAM.isSet:e>=512?b.RAMRD.isSet:b.ALTZP.isSet,S.ROM.enabled=()=>!b.BSRREADRAM.isSet,S[`MAIN-DXXX-1`].enabled=()=>!b.ALTZP.isSet&&b.BSRREADRAM.isSet&&!b.BSRBANK2.isSet,S[`MAIN-DXXX-2`].enabled=()=>!b.ALTZP.isSet&&b.BSRREADRAM.isSet&&b.BSRBANK2.isSet,S[`AUX-DXXX-1`].enabled=()=>b.ALTZP.isSet&&b.BSRREADRAM.isSet&&!b.BSRBANK2.isSet,S[`AUX-DXXX-2`].enabled=()=>b.ALTZP.isSet&&b.BSRREADRAM.isSet&&b.BSRBANK2.isSet,S[`CXXX-ROM`].enabled=(e=0)=>e>=49920&&e<=50175?b.INTCXROM.isSet||!b.SLOTC3ROM.isSet:e>=51200?b.INTCXROM.isSet||b.INTC8ROM.isSet:b.INTCXROM.isSet,S[`CXXX-CARD`].enabled=(e=0)=>e>=49920&&e<=50175?!b.INTCXROM.isSet&&b.SLOTC3ROM.isSet:e>=51200?!b.INTCXROM.isSet&&!b.INTC8ROM.isSet:!b.INTCXROM.isSet},Yn=(e,t)=>{qn||Jn();let n=S[e];return!(t<n.min||t>n.max||n.enabled&&!n?.enabled(t))},Xn=(e,t,n)=>{let r=C.get(e);if(!r||!r.watchpoint||r.disabled||r.hexvalue>=0&&r.hexvalue!==t||r.memoryBank&&!Yn(r.memoryBank,e))return!1;let i=n?r.memset:r.memget;return i&&r.once&&C.delete(e),i},Zn=(e=0,t=!0)=>{t?M.flagIRQ|=1<<e:M.flagIRQ&=~(1<<e),M.flagIRQ&=255},Qn=()=>{M.flagIRQ=0,M.flagNMI=!1},$n=[],er=[],tr=(e,t)=>{$n.push(e),er.push(t)},nr=()=>{$n.length=0,er.length=0},rr=()=>{for(let e=0;e<$n.length;e++)$n[e](er[e])},ir=e=>{let t=0;switch(e.register){case`$`:t=Zr(e.address);break;case`A`:t=M.Accum;break;case`X`:t=M.XReg;break;case`Y`:t=M.YReg;break;case`S`:t=M.StackPtr;break;case`P`:t=M.PStatus;break;case`C`:t=M.PC}switch(e.operator){case`==`:return t===e.value;case`!=`:return t!==e.value;case`<`:return t<e.value;case`<=`:return t<=e.value;case`>`:return t>e.value;case`>=`:return t>=e.value}},ar=e=>{let t=ir(e.expression1);return e.expressionOperator===``?t:e.expressionOperator===`&&`&&!t?!1:e.expressionOperator===`||`&&t?!0:ir(e.expression2)},or=()=>{Bn=!0},sr=(e,t,n)=>{let r=Ln(M.PC,{...n},e,t,M.PStatus)+`          `,i=`${(`0000000000`+M.cycleCount.toString()).slice(-10)}  ${r.slice(0,29)}  ${Oi()}`;console.log(i)},cr=(e,t,n,r)=>{if(e.action===``)return!1;let i=e.value&255,a=e.address&65535;switch(e.action){case`set`:switch(e.register){case`A`:M.Accum=i;break;case`X`:M.XReg=i;break;case`Y`:M.YReg=i;break;case`S`:M.StackPtr=i;break;case`P`:M.PStatus=i;break;case`C`:M.PC=e.value&65535}break;case`jump`:M.PC=a;break;case`print`:sr(t,n,r);break;case`snapshot`:Np()}return!0},lr=(e,t,n,r)=>{let i=cr(e.action1,t,n,r),a=cr(e.action2,t,n,r);return i||a?e.halt?1:2:e.hidden?3:1},ur=(e=-1,t=0,n=0,r=null)=>{if(Bn)return Bn=!1,1;if(C.size===0||zn)return 0;if(M.PC===55301){let e=k(117)+(k(118)<<8),t=C.get(e);if(t?.basic&&!t.disabled)return t.once&&C.delete(e),3}let i=M.PC,a=C.get(i);if(a||=(i=-1,C.get(i)),a||=(i=e|65536,C.get(i)),!a&&e>=0&&(i=65792,a=C.get(i)),!a&&e>=0&&(i=66048,a=C.get(i)),!a||a.disabled||a.watchpoint)return 0;if(a.instruction){let r=(n<<8)+t;if(a.address===65792){if(z[e].name!==`???`)return 0}else if(a.address===66048){if(z[e].is6502)return 0}else if(r>=0&&a.hexvalue>=0&&a.hexvalue!==r)return 0}if(a.expression1.register!==``&&!ar(a))return 0;if(a.hitcount>1){if(a.nhits++,a.nhits<a.hitcount)return 0;a.nhits=0}return a.memoryBank&&!Yn(a.memoryBank,M.PC)?0:(a.once&&C.delete(i),lr(a,t,n,r))},dr=(e=null)=>{let t=0,n=M.PC,i=k(M.PC,!1),a=z[i],o=a.bytes>1?k(M.PC+1,!1):-1,s=a.bytes>2?k(M.PC+2,!1):0;if(!Tp()){let e=ur(i,o,s,a);if(e===1||e===3)return Rp(r.PAUSED,e!==3),-1;if(e===2)return M.PC===n&&(zn=!0),0;zn=!1}let c=Vr.get(n);if(c&&(!b.INTCXROM.isSet||(n&61440)!=49152)&&c(),t=a.execute(o,s),e&&(n<64680||n>64691)){let t=Ln(n,a,o,s,M.PStatus)+`          `,r=`${(`00000000`+M.cycleCount.toString()).slice(-8)}  ${t.slice(0,29)}  ${Oi()}`,i=r.indexOf(`JMP`);if(i===-1&&(i=r.indexOf(`RTS`)),i!==-1){let e=r.slice(i,i+15);e=e.replaceAll(` `,`_`),r=r.slice(0,i)+e+r.slice(i+15)}e(r)}if(wi(a.bytes),xi(M.cycleCount+t),rr(),M.flagNMI&&(M.flagNMI=!1,t=sa(),xi(M.cycleCount+t)),M.flagIRQ){let e=oa();e>0&&(xi(M.cycleCount+e),t=e)}return Vn&&a.pcode===96?(Vn=!1,Rp(r.PAUSED),-1):t},fr=[197,58,163,92,197,58,163,92],pr=new class{constructor(){this.bits=[],this.pattern=Array(64),this.patternIdx=0,this.reset=()=>{this.patternIdx=0},this.checkPattern=e=>e===(fr[Math.floor(this.patternIdx/8)]>>this.patternIdx%8&1),this.calcBits=()=>{let e=e=>{this.bits.push(e&8?1:0),this.bits.push(e&4?1:0),this.bits.push(e&2?1:0),this.bits.push(e&1?1:0)},t=t=>{e(Math.floor(t/10)),e(Math.floor(t%10))},n=new Date,r=n.getFullYear()%100,i=n.getDate(),a=n.getDay()+1,o=n.getMonth()+1,s=n.getHours(),c=n.getMinutes(),l=n.getSeconds(),u=n.getMilliseconds()/10;this.bits=[],t(r),t(o),t(i),t(a),t(s),t(c),t(l),t(u)},this.access=e=>{e&4?this.reset():this.checkPattern(e&1)?(this.patternIdx++,this.patternIdx===64&&this.calcBits()):this.reset()},this.read=e=>{let t=-1;return this.bits.length>0?e&4&&(t=this.bits.pop()):this.access(e),t}}},mr=new Uint8Array([173,123,7,41,248,201,48,240,33,169,48,141,123,7,141,251,7,169,0,141,251,6,32,97,201,162,0,138,141,176,192,189,161,200,141,177,192,232,224,16,208,241,141,89,192,96,173,251,7,41,8,240,9,32,147,254,32,34,252,32,137,254,104,168,104,170,104,96,32,209,200,230,78,208,2,230,79,173,0,192,16,245,32,92,200,144,240,44,16,192,24,96,201,139,208,2,169,219,201,129,208,10,173,251,7,73,64,141,251,7,176,231,72,173,251,7,10,10,104,144,31,201,176,144,27,44,99,192,48,20,201,176,240,14,201,192,208,2,169,208,201,219,144,8,41,207,208,4,169,221,9,32,72,41,127,141,123,6,104,56,96,123,80,94,41,27,8,24,25,0,8,224,8,0,0,0,0,141,123,6,165,37,205,251,5,240,6,141,251,5,32,4,202,165,36,205,123,5,144,3,141,123,5,173,123,6,32,137,202,169,15,141,176,192,173,123,5,201,80,176,19,109,123,4,141,177,192,169,14,141,176,192,169,0,109,251,4,141,177,192,96,73,192,201,8,176,29,168,169,201,72,185,242,203,72,96,234,172,123,5,169,160,32,113,202,200,192,80,144,248,96,169,52,141,123,7,96,169,50,208,248,160,192,162,128,202,208,253,173,48,192,136,208,245,96,172,123,5,192,80,144,5,72,32,176,201,104,172,123,5,32,113,202,238,123,5,44,120,4,16,7,173,123,5,201,80,176,104,96,172,123,5,173,251,5,72,32,7,202,32,4,201,160,0,104,105,0,201,24,144,240,176,35,32,103,201,152,240,232,169,0,141,123,5,141,251,5,168,240,18,206,123,5,16,157,169,79,141,123,5,173,251,5,240,147,206,251,5,76,4,202,169,48,141,123,7,104,9,128,201,177,208,103,169,8,141,88,192,208,91,201,178,208,81,169,254,45,251,7,141,251,7,96,141,123,6,78,120,4,76,203,200,32,39,202,238,251,5,173,251,5,201,24,144,74,206,251,5,173,251,6,105,4,41,127,141,251,6,32,18,202,169,13,141,176,192,173,123,4,141,177,192,169,12,141,176,192,173,251,4,141,177,192,169,23,32,7,202,160,0,32,4,201,176,149,201,179,208,14,169,1,13,251,7,208,169,201,176,208,156,76,9,200,76,39,201,173,251,5,141,248,4,10,10,109,248,4,109,251,6,72,74,74,74,74,141,251,4,104,10,10,10,10,141,123,4,96,201,13,208,6,169,0,141,123,5,96,9,128,201,160,176,206,201,135,144,8,168,169,201,72,185,185,201,72,96,24,113,19,178,72,96,175,157,242,19,19,19,19,19,19,19,19,19,102,14,19,56,0,20,123,24,152,109,123,4,72,169,0,109,251,4,72,10,41,12,170,189,176,192,104,74,104,170,96,10,72,173,251,7,74,104,106,72,32,89,202,104,176,5,157,0,204,144,3,157,0,205,96,72,169,247,32,160,201,141,89,192,173,123,7,41,7,208,4,104,76,35,202,41,4,240,3,76,135,201,104,56,233,32,41,127,72,206,123,7,173,123,7,41,3,208,21,104,201,24,176,3,141,251,5,173,248,5,201,80,176,3,141,123,5,76,4,202,104,141,248,5,96,173,0,192,201,147,208,15,44,16,192,173,0,192,16,251,201,131,240,3,44,16,192,96,168,185,49,203,32,241,200,32,68,200,201,206,176,8,201,201,144,4,201,204,208,234,76,241,200,234,44,203,255,112,49,56,144,24,184,80,43,1,130,17,20,28,34,76,0,200,32,68,200,41,127,162,0,96,32,167,201,162,0,96,201,0,240,9,173,0,192,10,144,3,32,92,200,162,0,96,145,40,56,184,141,255,207,72,133,53,138,72,152,72,165,53,134,53,162,195,142,120,4,72,80,16,169,50,133,56,134,57,169,7,133,54,134,55,32,0,200,24,144,111,104,164,53,240,31,136,173,120,6,201,136,240,23,217,0,2,240,18,73,32,217,0,2,208,59,173,120,6,153,0,2,176,3,32,237,202,169,128,32,245,201,32,68,200,201,155,240,241,201,141,208,5,72,32,1,201,104,201,149,208,18,172,123,5,32,89,202,176,5,189,0,204,144,3,189,0,205,9,128,141,120,6,208,8,32,68,200,160,0,140,120,6,186,232,232,232,157,0,1,169,0,133,36,173,251,5,133,37,76,46,200,104,172,251,7,16,8,172,120,6,192,224,144,1,152,32,177,200,32,207,202,169,127,32,160,201,173,123,5,233,71,144,212,105,31,24,144,209,96,56,113,178,123,0,72,102,196,194,193,255,195,234]),w=new class{constructor(e=3){this.enabled=!1,this.slot=3,this.active=!1,this.vram=new Uint8Array(2048),this.vramBank=0,this.crtcAddress=0,this.crtcRegs=new Uint8Array(18),this.cursorCol=0,this.cursorRow=0,this.inverse=!1,this.rom=new Uint8Array(2048),this.slot=e,this.initRom(),this.reset()}reset(){this.active=!1,this.vram.fill(160),this.vramBank=0,this.crtcAddress=0,this.crtcRegs.fill(0),this.crtcRegs[0]=123,this.crtcRegs[1]=80,this.crtcRegs[2]=98,this.crtcRegs[3]=41,this.crtcRegs[4]=27,this.crtcRegs[5]=8,this.crtcRegs[6]=24,this.crtcRegs[7]=25,this.crtcRegs[9]=8,this.crtcRegs[10]=192,this.crtcRegs[11]=8,this.crtcRegs[14]=0,this.crtcRegs[15]=0,this.cursorCol=0,this.cursorRow=0,this.inverse=!1}initRom(){this.rom.fill(234),this.rom.set(mr)}getDriver(){let e=new Uint8Array(256);return e.set(this.rom.subarray(768,1024)),e}readIO(e){if(e<49328||e>49343)return 0;let t=e&15;return this.vramBank=t>>2&3,t===0?this.crtcAddress:t===1&&this.crtcRegs[this.crtcAddress]||0}writeIO(e,t){let n=e&15;if(this.active=!0,this.vramBank=n>>2&3,n===0)this.crtcAddress=t&31;else if(n===1){if(this.crtcAddress<18&&(this.crtcRegs[this.crtcAddress]=t),this.crtcAddress===14){let e=this.crtcRegs[15],n=(t&7)<<8|e;this.cursorRow=Math.min(23,Math.floor(n/80)),this.cursorCol=Math.min(79,n%80)}else if(this.crtcAddress===15){let e=(this.crtcRegs[14]&7)<<8|t;this.cursorRow=Math.min(23,Math.floor(e/80)),this.cursorCol=Math.min(79,e%80)}}else n===2&&this.handleCharOutput(t)}readMemory(e){if(e>=49920&&e<=50175)return this.rom[e-49152];if(e>=51200&&e<=52223)return this.rom[e-51200];if(e>=52224&&e<=52735){let t=this.vramBank*512+(e-52224);return this.vram[t&2047]}return 0}writeMemory(e,t){if(e>=52224&&e<=52735){this.active=!0;let n=this.vramBank*512+(e-52224);this.vram[n&2047]=t&255}}handleCharOutput(e){this.active=!0;let t=e&127;if(t===13||t===141)this.cursorCol=0,this.cursorRow++,this.cursorRow>=24&&(this.scrollUp(),this.cursorRow=23);else if(t===10||t===138)this.cursorRow++,this.cursorRow>=24&&(this.scrollUp(),this.cursorRow=23);else if(t===8||t===136)this.cursorCol>0&&this.cursorCol--;else if(t===12||t===140||t===26||t===154)this.clearScreen();else if(t>=32&&t<=126){let e=this.cursorRow*80+this.cursorCol;e<1920&&(this.vram[e]=this.inverse?t&63:t|128),this.cursorCol++,this.cursorCol>=80&&(this.cursorCol=0,this.cursorRow++,this.cursorRow>=24&&(this.scrollUp(),this.cursorRow=23))}let n=this.cursorRow*80+this.cursorCol;this.crtcRegs[14]=n>>8&7,this.crtcRegs[15]=n&255}clearScreen(){this.vram.fill(160),this.cursorCol=0,this.cursorRow=0,this.crtcRegs[14]=0,this.crtcRegs[15]=0}scrollUp(){this.vram.copyWithin(0,80,1920),this.vram.fill(160,1840,1920)}getTextPage(){let e=new Uint8Array(1920),t=((this.crtcRegs[12]&7)<<8|this.crtcRegs[13])%2048,n=((this.crtcRegs[14]&7)<<8|this.crtcRegs[15])%2048;for(let r=0;r<24;r++){let i=(t+r*80)%2048;for(let t=0;t<80;t++){let a=(i+t)%2048,o=this.vram[a],s=r*80+t,c=o&127;e[s]=a===n?c:c>=32?c|128:160}}return e}}(3),hr=()=>{w.enabled=!0,qr(3,w.getDriver()),Gr(3,(e,t=-1)=>e<49328||e>49343?-1:t>=0?(w.writeIO(e,t),-1):w.readIO(e))},gr=()=>{w.enabled=!1},_r=81920,vr=83712,yr=0,br=n,T=new Uint8Array(br+(yr+1)*65536).fill(0),xr=new Uint8Array(8).fill(0),Sr=()=>$r(49194),Cr=e=>{j(49194,e)},wr=()=>$r(49267),Tr=e=>{j(49267,e)},E=Array(257).fill(0),Er=Array(257).fill(0),Dr=`APPLE2EE`,Or=()=>Dr,kr=e=>{Dr=e;let n=``;switch(e){case`APPLE2P`:n=`AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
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
g39dzLX8Fxf1A/sDYvr6ww==`}let r=n.replace(/\n/g,``),i=new Uint8Array(An.Buffer.from(r,`base64`));i[15035]=5,T.set(i,t)},Ar=e=>{e=Math.max(64,Math.min(8192,e));let t=yr;if(yr=Math.floor(e/64)-1,yr===t)return;wr()>yr&&(Tr(0),Br());let n=br+(yr+1)*65536;if(yr<t)T=T.slice(0,n);else{let e=T;T=new Uint8Array(n).fill(255),T.set(e)}},jr=!0,Mr=e=>{jr=e,Br()},Nr=()=>{let e=jr&&b.RAMRD.isSet?383+wr()*256:0,t=jr&&b.RAMWRT.isSet?383+wr()*256:0,n=jr&&b.PAGE2.isSet?383+wr()*256:0,r=jr&&b.STORE80.isSet?n:e,i=jr&&b.STORE80.isSet?n:t,a=jr&&b.STORE80.isSet&&b.HIRES.isSet?n:e,o=jr&&b.STORE80.isSet&&b.HIRES.isSet?n:t;for(let n=2;n<256;n++)E[n]=n+e,Er[n]=n+t;for(let e=4;e<=7;e++)E[e]=e+r,Er[e]=e+i;for(let e=32;e<=63;e++)E[e]=e+a,Er[e]=e+o},Pr=()=>{let e=jr&&b.ALTZP.isSet?383+wr()*256:0;if(E[0]=e,E[1]=1+e,Er[0]=e,Er[1]=1+e,b.BSRREADRAM.isSet){for(let t=208;t<=255;t++)E[t]=t+e;if(!b.BSRBANK2.isSet)for(let t=208;t<=223;t++)E[t]=t-16+e}else for(let e=208;e<=255;e++)E[e]=256+e-192},Fr=()=>{let e=jr&&b.ALTZP.isSet?383+wr()*256:0,t=b.BSR_WRITE.isSet;for(let e=192;e<=255;e++)Er[e]=-1;if(t){for(let t=208;t<=255;t++)Er[t]=t+e;if(!b.BSRBANK2.isSet)for(let t=208;t<=223;t++)Er[t]=t-16+e}},Ir=e=>b.INTCXROM.isSet?!1:e!==3||b.SLOTC3ROM.isSet,Lr=()=>!!(b.INTCXROM.isSet||b.INTC8ROM.isSet),Rr=e=>{if(e<=7){if(b.INTCXROM.isSet)return;e===3&&!b.SLOTC3ROM.isSet&&(b.INTC8ROM.isSet||(b.INTC8ROM.isSet=!0,Cr(255),Br())),Sr()===0&&Ur[e]&&(Cr(e),Br())}else b.INTC8ROM.isSet=!1,Cr(0),Br()},zr=()=>{E[192]=64;for(let e=1;e<=7;e++){let t=192+e;E[t]=e+(Ir(e)?319:256)}if(Lr())for(let e=200;e<=207;e++)E[e]=256+e-192;else{let e=327+8*(Sr()-1);for(let t=0;t<=7;t++){let n=200+t;E[n]=e+t}}},Br=()=>{Nr(),Pr(),Fr(),zr();for(let e=0;e<256;e++)E[e]=256*E[e],Er[e]=256*Er[e]},Vr=new Map,Hr=Array(8),Ur=new Uint8Array(8),Wr=(e,n=-1)=>{let r=e>>8==192?e-49280>>4:(e>>8)-192;if(e>=49408&&(Rr(r),!Ir(r)))return;let i=Hr[r];if(i!==void 0){let r=i(e,n);if(r>=0){let n=e>=49408?81664:t;T[e-49152+n]=r}}},Gr=(e,t)=>{xr[e]=1,Hr[e]=t},Kr=e=>{e<1||e>7||(T.fill(0,_r+(e-1)*256,_r+e*256),T.fill(0,vr+(e-1)*2048,vr+e*2048),xr[e]=0,Ur[e]=0,Hr[e]=void 0)},qr=(e,t,n=0,r=()=>{})=>{if(T.set(t.slice(0,256),_r+(e-1)*256),xr[e]=+!!t.some(e=>e!==0),t.length>256){let n=t.length>2304?2304:t.length,r=vr+(e-1)*2048;T.set(t.slice(256,n),r),Ur[e]=255}n&&Vr.set(n,r)},Jr=()=>{T.fill(255,0,65536),T.fill(255,br),Cr(0),Tr(0),Br()},Yr=e=>(e===49240&&w.enabled?w.active=!1:e===49241&&w.enabled&&(w.active=!0),e>=49296?Wr(e):bn(e,!1,M.cycleCount),e>=49232&&Br(),T[t+e-49152]),D=(e,t)=>{let n=_r+(e-1)*256+(t&255);return T[n]},O=(e,t,n)=>{if(n>=0){let r=_r+(e-1)*256+(t&255);T[r]=n&255}},Xr=(e,t,n,r=-1)=>{if(Ir(e)&&(t-49280>>4===e||(t>>8)-192===e)){let e=`$${M.PC.toString(16)}: $${t.toString(16)} (${n})`;r>=0&&(e+=` = $${r.toString(16)}`),console.log(e)}},k=(e,t=!0)=>{let n=0,r=e>>>8;if(r===192)n=Yr(e);else{if(n=-1,r>=193&&r<=199)if(r===195&&w.enabled){let t=pr.read(e);n=t>=0?t:w.readMemory(e)}else r==195&&(b.INTCXROM.isSet||!b.SLOTC3ROM.isSet)?(n=pr.read(e),Wr(e)):(Ir(r-192)&&!xr[r-192]&&(n=Math.floor(256*Math.random())),Wr(e));else r>=200&&r<=205&&w.enabled?n=w.readMemory(e):e===53247&&Rr(255);if(w.enabled&&w.active&&(e===65008||e===65161||e===64303)&&(w.active=!1),n<0){let t=E[r];n=T[t+(e&255)]}}return t&&Xn(e,n,!1)&&or(),n},Zr=e=>{let t=e>>>8,n=E[t];return T[n+(e&255)]},Qr=(e,t)=>{if(e===49240&&w.enabled?w.active=!1:e===49241&&w.enabled&&(w.active=!0),e===49265||e===49267){if(t>yr)return;Tr(t)}else e>=49296?Wr(e,t):bn(e,!0,M.cycleCount);(e<=49167||e>=49232)&&Br()},A=(e,t)=>{let n=e>>>8;if(n===192)Qr(e,t);else{e===55&&w.enabled&&(t===253?w.active=!1:t===195&&(w.active=!0)),n>=193&&n<=199?Wr(e,t):n>=204&&n<=205&&w.enabled?w.writeMemory(e,t):e===53247&&Rr(255);let r=Er[n];if(r<0)return;T[r+(e&255)]=t}Xn(e,t,!0)&&or()},$r=e=>T[t+e-49152],j=(e,n,r=1)=>{let i=t+e-49152;T.fill(n,i,i+r)},ei=1024,ti=2048,ni=[0,128,256,384,512,640,768,896,40,168,296,424,552,680,808,936,80,208,336,464,592,720,848,976],ri=(e=!1)=>{if(w.enabled&&w.active&&!e){if(!b.TEXT.isSet&&!b.MIXED.isSet)return new Uint8Array;if(!(!b.TEXT.isSet&&b.MIXED.isSet))return w.getTextPage()}let t=0,r=24,i=!1;if(e){if(b.TEXT.isSet||b.HIRES.isSet)return new Uint8Array;r=b.MIXED.isSet?20:24,i=jr&&b.COLUMN80.isSet&&b.DHIRES.isSet}else{if(!b.TEXT.isSet&&!b.MIXED.isSet)return new Uint8Array;!b.TEXT.isSet&&b.MIXED.isSet&&(t=20),i=jr&&b.COLUMN80.isSet}if(i){let e=b.PAGE2.isSet&&!b.STORE80.isSet?ti:ei,i=new Uint8Array(80*(r-t)).fill(160);for(let a=t;a<r;a++){let r=80*(a-t);for(let t=0;t<40;t++)i[r+2*t+1]=T[e+ni[a]+t],i[r+2*t]=T[n+e+ni[a]+t]}return i}if(b.DHIRES.isSet&&!b.COLUMN80.isSet&&b.STORE80.isSet){let e=new Uint8Array(80*(r-t));for(let i=t;i<r;i++){let r=80*(i-t),a=ei+ni[i];e.set(T.slice(a,a+40),r),a+=n,e.set(T.slice(a,a+40),r+40)}return e}let a=b.PAGE2.isSet&&!b.STORE80.isSet?ti:ei,o=new Uint8Array(40*(r-t));for(let e=t;e<r;e++){let n=40*(e-t),r=a+ni[e];o.set(T.slice(r,r+40),n)}return o},ii=()=>An.Buffer.from(ri().map(e=>e&=127)).toString(),ai=new Uint8Array(7680),oi=new Uint8Array(15360),si=ai,ci=192,li=e=>{let t=b.DHIRES.isSet&&b.COLUMN80.isSet,r=b.DHIRES.isSet&&!b.COLUMN80.isSet&&b.STORE80.isSet;if(t||b.VIDEO7_MONO.isSet||b.VIDEO7_160.isSet||r){e===0&&(si=oi,ci=b.MIXED.isSet?160:192);let t=b.PAGE2.isSet&&!b.STORE80.isSet?16384:8192,r=ae(t,e);for(let t=0;t<40;t++)oi[e*80+2*t+1]=T[r+t],oi[e*80+2*t]=T[n+r+t]}else{e===0&&(si=ai,ci=b.MIXED.isSet?160:192);let t=(b.PAGE2.isSet?16384:8192)+40*Math.trunc(e/64)+e%8*1024+128*(Math.trunc(e/8)&7);ai.set(T.slice(t,t+40),e*40)}},ui=()=>b.TEXT.isSet||!b.HIRES.isSet?new Uint8Array:ci===192?si:si===ai?si.slice(0,40*ci):si.slice(0,80*ci),di=e=>{let t=E[e>>>8]+(e&255);return T.slice(t,t+512)},fi=(e,t)=>{let n=Er[e>>>8]+(e&255);T.set(t,n)},pi=(e,t)=>{let n=0;for(;n<t.length;){let r=e+n,i=r&255,a=Math.min(256-i,t.length-n),o=Er[r>>>8]+i;T.set(t.subarray(n,n+a),o),n+=a}},mi=(e,t)=>{for(let n=0;n<t.length;n++)if(k(e+n,!1)!==t[n])return!1;return!0},hi=()=>{let e=E[0];return T.slice(e,e+256)},gi=()=>T.slice(0,163584),_i=()=>{let e=new Uint8Array(65536);for(let t=0;t<256;t++){let n=E[t];e.set(T.slice(n,n+256),t*256)}return e},M=l(),vi=e=>{M.Accum=e},yi=e=>{M.XReg=e},bi=e=>{M.YReg=e},xi=e=>{M.cycleCount=e},Si=e=>{Ci(),Object.assign(M,e)},Ci=()=>{M.Accum=0,M.XReg=0,M.YReg=0,M.PStatus=36,M.StackPtr=255,Ti(k(65533,!1)*256+k(65532,!1)),M.flagIRQ=0,M.flagNMI=!1},wi=e=>{Ti((M.PC+e+65536)%65536)},Ti=e=>{M.PC=e},Ei=e=>{M.PStatus=e|48},Di=e=>(e&128?`N`:`.`)+(e&64?`V`:`.`)+(e&16?`B`:`.`)+(e&8?`D`:`.`)+(e&4?`I`:`.`)+(e&2?`Z`:`.`)+(e&1?`C`:`.`),Oi=()=>`${d(M.Accum)}  ${d(M.XReg)}  ${d(M.YReg)}  ${d(M.StackPtr)}  ${d(M.PStatus)}  ${Di(M.PStatus)}`,ki=Array(256).fill(``),Ai=()=>{let e=0;for(;e<256&&ki[e]===``;)e++;return ki.slice(e,256)},ji=e=>{ki.splice(256-e.length,e.length,...e)},Mi=()=>{let e=di(256).slice(0,256),t=[];for(let n=255;n>M.StackPtr;n--){let r=`$`+d(e[n]),i=ki[n];ki[n].length>3&&n-1>M.StackPtr&&(ki[n-1]===`JSR`||ki[n-1]===`BRK`||ki[n-1]===`IRQ`?(n--,r+=d(e[n])):i=``),r=(r+`   `).substring(0,6),t.push(d(256+n,4)+`: `+r+i)}return t.join(`
`)},Ni=()=>{let e=di(256).slice(0,256);for(let t=M.StackPtr-2;t<=255;t++){let n=e[t];if(ki[t].startsWith(`JSR`)&&t-1>M.StackPtr&&ki[t-1]===`JSR`){let r=e[t-1]+1;return(n<<8)+r}}return-1},Pi=(e,t)=>{ki[M.StackPtr]=e,A(256+M.StackPtr,t),M.StackPtr=(M.StackPtr+255)%256},Fi=()=>{M.StackPtr=(M.StackPtr+1)%256;let e=k(256+M.StackPtr);if(isNaN(e))throw Error(`illegal stack value`);return e},Ii=()=>!!(M.PStatus&1),N=(e=!0)=>M.PStatus=e?M.PStatus|1:M.PStatus&254,Li=()=>!!(M.PStatus&2),Ri=(e=!0)=>M.PStatus=e?M.PStatus|2:M.PStatus&253,zi=()=>!!(M.PStatus&4),Bi=(e=!0)=>M.PStatus=e?M.PStatus|4:M.PStatus&251,Vi=()=>!!(M.PStatus&8),Hi=()=>+!!Vi(),Ui=(e=!0)=>M.PStatus=e?M.PStatus|8:M.PStatus&247,Wi=(e=!0)=>M.PStatus=e?M.PStatus|16:M.PStatus&239,Gi=()=>!!(M.PStatus&64),Ki=(e=!0)=>M.PStatus=e?M.PStatus|64:M.PStatus&191,qi=()=>!!(M.PStatus&128),Ji=(e=!0)=>M.PStatus=e?M.PStatus|128:M.PStatus&127,P=e=>{Ri(e===0),Ji(e>=128)},F=(e,t)=>(e+t+256)%256,I=(e,t)=>t*256+e,L=(e,t,n)=>(t*256+e+n+65536)%65536,R=(e,t)=>e>>8==t>>8?0:1,Yi=(e,t)=>{if(e){let e=M.PC;return wi(t>127?t-256:t),3+R(e+2,M.PC+2)}return 2},z=Array(256),B=(e,t,n,r,i,a=!1)=>{console.assert(!z[n],`Duplicate instruction: `+e+` mode=`+t),z[n]={name:e,pcode:n,mode:t,bytes:r,execute:i,is6502:!a}},Xi=(e,t,n)=>{let r=k(e),i=k((e+1)%256),a=L(r,i,M.YReg);t(a);let o=5+R(a,I(r,i));return n&&(o+=Hi()),o},Zi=(e,t,n)=>{let r=k(e),i=k((e+1)%256);t(I(r,i));let a=5;return n&&(a+=Hi()),a},Qi=e=>{let t=(M.Accum&15)+(e&15)+ +!!Ii();t>=10&&(t+=6);let n=(M.Accum&240)+(e&240)+t,r=M.Accum<=127&&e<=127,i=M.Accum>=128&&e>=128;Ki((n&255)>=128?r:i),N(n>=160),Ii()&&(n+=96),M.Accum=n&255,P(M.Accum)},$i=e=>{let t=M.Accum+e+ +!!Ii();N(t>=256),t%=256;let n=M.Accum<=127&&e<=127,r=M.Accum>=128&&e>=128;Ki(t>=128?n:r),M.Accum=t,P(M.Accum)},ea=e=>{Vi()?Qi(k(e)):$i(k(e))};B(`ADC`,c.IMM,105,2,e=>(Hi()?Qi(e):$i(e),2+Hi())),B(`ADC`,c.ZP_REL,101,2,e=>(ea(e),3+Hi())),B(`ADC`,c.ZP_X,117,2,e=>(ea(F(e,M.XReg)),4+Hi())),B(`ADC`,c.ABS,109,3,(e,t)=>(ea(I(e,t)),4+Hi())),B(`ADC`,c.ABS_X,125,3,(e,t)=>{let n=L(e,t,M.XReg);return ea(n),4+Hi()+R(n,I(e,t))}),B(`ADC`,c.ABS_Y,121,3,(e,t)=>{let n=L(e,t,M.YReg);return ea(n),4+Hi()+R(n,I(e,t))}),B(`ADC`,c.IND_X,97,2,e=>{let t=F(e,M.XReg);return ea(I(k(t),k(t+1))),6+Hi()}),B(`ADC`,c.IND_Y,113,2,e=>Xi(e,ea,!0)),B(`ADC`,c.IND,114,2,e=>Zi(e,ea,!0),!0);let ta=e=>{M.Accum&=k(e),P(M.Accum)};B(`AND`,c.IMM,41,2,e=>(M.Accum&=e,P(M.Accum),2)),B(`AND`,c.ZP_REL,37,2,e=>(ta(e),3)),B(`AND`,c.ZP_X,53,2,e=>(ta(F(e,M.XReg)),4)),B(`AND`,c.ABS,45,3,(e,t)=>(ta(I(e,t)),4)),B(`AND`,c.ABS_X,61,3,(e,t)=>{let n=L(e,t,M.XReg);return ta(n),4+R(n,I(e,t))}),B(`AND`,c.ABS_Y,57,3,(e,t)=>{let n=L(e,t,M.YReg);return ta(n),4+R(n,I(e,t))}),B(`AND`,c.IND_X,33,2,e=>{let t=F(e,M.XReg);return ta(I(k(t),k(t+1))),6}),B(`AND`,c.IND_Y,49,2,e=>Xi(e,ta,!1)),B(`AND`,c.IND,50,2,e=>Zi(e,ta,!1),!0);let na=e=>{let t=k(e);k(e),N((t&128)==128),t=(t<<1)%256,A(e,t),P(t)};B(`ASL`,c.IMPLIED,10,1,()=>(N((M.Accum&128)==128),M.Accum=(M.Accum<<1)%256,P(M.Accum),2)),B(`ASL`,c.ZP_REL,6,2,e=>(na(e),5)),B(`ASL`,c.ZP_X,22,2,e=>(na(F(e,M.XReg)),6)),B(`ASL`,c.ABS,14,3,(e,t)=>(na(I(e,t)),6)),B(`ASL`,c.ABS_X,30,3,(e,t)=>{let n=L(e,t,M.XReg);return na(n),6+R(n,I(e,t))}),B(`BCC`,c.ZP_REL,144,2,e=>Yi(!Ii(),e)),B(`BCS`,c.ZP_REL,176,2,e=>Yi(Ii(),e)),B(`BEQ`,c.ZP_REL,240,2,e=>Yi(Li(),e)),B(`BMI`,c.ZP_REL,48,2,e=>Yi(qi(),e)),B(`BNE`,c.ZP_REL,208,2,e=>Yi(!Li(),e)),B(`BPL`,c.ZP_REL,16,2,e=>Yi(!qi(),e)),B(`BVC`,c.ZP_REL,80,2,e=>Yi(!Gi(),e)),B(`BVS`,c.ZP_REL,112,2,e=>Yi(Gi(),e)),B(`BRA`,c.ZP_REL,128,2,e=>Yi(!0,e),!0);let ra=e=>{Ri((M.Accum&e)===0),Ji(!!(e&128)),Ki(!!(e&64))};B(`BIT`,c.ZP_REL,36,2,e=>(ra(k(e)),3)),B(`BIT`,c.ABS,44,3,(e,t)=>(ra(k(I(e,t))),4)),B(`BIT`,c.IMM,137,2,e=>(Ri((M.Accum&e)===0),2),!0),B(`BIT`,c.ZP_X,52,2,e=>(ra(k(F(e,M.XReg))),4),!0),B(`BIT`,c.ABS_X,60,3,(e,t)=>{let n=L(e,t,M.XReg);return ra(k(n)),4+R(n,I(e,t))},!0);let ia=(e,t,n=0)=>{let r=(M.PC+n)%65536,i=k(t),a=k(t+1);Pi(`${e} $`+d(a)+d(i),Math.trunc(r/256)),Pi(e,r%256),Pi(`P`,M.PStatus),Ui(!1),Bi();let o=L(i,a,e===`BRK`?-1:0);Ti(o)},aa=()=>(Wi(),ia(`BRK`,65534,2),7);B(`BRK`,c.IMPLIED,0,1,aa);let oa=()=>zi()?0:(Wi(!1),ia(`IRQ`,65534),7),sa=()=>(ia(`NMI`,65530),7);B(`CLC`,c.IMPLIED,24,1,()=>(N(!1),2)),B(`CLD`,c.IMPLIED,216,1,()=>(Ui(!1),2)),B(`CLI`,c.IMPLIED,88,1,()=>(Bi(!1),2)),B(`CLV`,c.IMPLIED,184,1,()=>(Ki(!1),2));let ca=e=>{let t=k(e);N(M.Accum>=t),P((M.Accum-t+256)%256)},la=e=>{let t=k(e);N(M.Accum>=t),P((M.Accum-t+256)%256)};B(`CMP`,c.IMM,201,2,e=>(N(M.Accum>=e),P((M.Accum-e+256)%256),2)),B(`CMP`,c.ZP_REL,197,2,e=>(ca(e),3)),B(`CMP`,c.ZP_X,213,2,e=>(ca(F(e,M.XReg)),4)),B(`CMP`,c.ABS,205,3,(e,t)=>(ca(I(e,t)),4)),B(`CMP`,c.ABS_X,221,3,(e,t)=>{let n=L(e,t,M.XReg);return la(n),4+R(n,I(e,t))}),B(`CMP`,c.ABS_Y,217,3,(e,t)=>{let n=L(e,t,M.YReg);return ca(n),4+R(n,I(e,t))}),B(`CMP`,c.IND_X,193,2,e=>{let t=F(e,M.XReg);return ca(I(k(t),k(t+1))),6}),B(`CMP`,c.IND_Y,209,2,e=>Xi(e,ca,!1)),B(`CMP`,c.IND,210,2,e=>Zi(e,ca,!1),!0);let ua=e=>{let t=k(e);N(M.XReg>=t),P((M.XReg-t+256)%256)};B(`CPX`,c.IMM,224,2,e=>(N(M.XReg>=e),P((M.XReg-e+256)%256),2)),B(`CPX`,c.ZP_REL,228,2,e=>(ua(e),3)),B(`CPX`,c.ABS,236,3,(e,t)=>(ua(I(e,t)),4));let da=e=>{let t=k(e);N(M.YReg>=t),P((M.YReg-t+256)%256)};B(`CPY`,c.IMM,192,2,e=>(N(M.YReg>=e),P((M.YReg-e+256)%256),2)),B(`CPY`,c.ZP_REL,196,2,e=>(da(e),3)),B(`CPY`,c.ABS,204,3,(e,t)=>(da(I(e,t)),4));let fa=e=>{let t=F(k(e),-1);A(e,t),P(t)};B(`DEC`,c.IMPLIED,58,1,()=>(M.Accum=F(M.Accum,-1),P(M.Accum),2),!0),B(`DEC`,c.ZP_REL,198,2,e=>(fa(e),5)),B(`DEC`,c.ZP_X,214,2,e=>(fa(F(e,M.XReg)),6)),B(`DEC`,c.ABS,206,3,(e,t)=>(fa(I(e,t)),6)),B(`DEC`,c.ABS_X,222,3,(e,t)=>{let n=L(e,t,M.XReg);return k(n),fa(n),7}),B(`DEX`,c.IMPLIED,202,1,()=>(M.XReg=F(M.XReg,-1),P(M.XReg),2)),B(`DEY`,c.IMPLIED,136,1,()=>(M.YReg=F(M.YReg,-1),P(M.YReg),2));let pa=e=>{M.Accum^=k(e),P(M.Accum)};B(`EOR`,c.IMM,73,2,e=>(M.Accum^=e,P(M.Accum),2)),B(`EOR`,c.ZP_REL,69,2,e=>(pa(e),3)),B(`EOR`,c.ZP_X,85,2,e=>(pa(F(e,M.XReg)),4)),B(`EOR`,c.ABS,77,3,(e,t)=>(pa(I(e,t)),4)),B(`EOR`,c.ABS_X,93,3,(e,t)=>{let n=L(e,t,M.XReg);return pa(n),4+R(n,I(e,t))}),B(`EOR`,c.ABS_Y,89,3,(e,t)=>{let n=L(e,t,M.YReg);return pa(n),4+R(n,I(e,t))}),B(`EOR`,c.IND_X,65,2,e=>{let t=F(e,M.XReg);return pa(I(k(t),k(t+1))),6}),B(`EOR`,c.IND_Y,81,2,e=>Xi(e,pa,!1)),B(`EOR`,c.IND,82,2,e=>Zi(e,pa,!1),!0);let ma=e=>{let t=F(k(e),1);A(e,t),P(t)};B(`INC`,c.IMPLIED,26,1,()=>(M.Accum=F(M.Accum,1),P(M.Accum),2),!0),B(`INC`,c.ZP_REL,230,2,e=>(ma(e),5)),B(`INC`,c.ZP_X,246,2,e=>(ma(F(e,M.XReg)),6)),B(`INC`,c.ABS,238,3,(e,t)=>(ma(I(e,t)),6)),B(`INC`,c.ABS_X,254,3,(e,t)=>{let n=L(e,t,M.XReg);return k(n),ma(n),7}),B(`INX`,c.IMPLIED,232,1,()=>(M.XReg=F(M.XReg,1),P(M.XReg),2)),B(`INY`,c.IMPLIED,200,1,()=>(M.YReg=F(M.YReg,1),P(M.YReg),2)),B(`JMP`,c.ABS,76,3,(e,t)=>(Ti(L(e,t,-3)),3)),B(`JMP`,c.IND,108,3,(e,t)=>{let n=I(e,t);return e=k(n),t=k((n+1)%65536),Ti(L(e,t,-3)),6}),B(`JMP`,c.IND_X,124,3,(e,t)=>{let n=L(e,t,M.XReg);return e=k(n),t=k((n+1)%65536),Ti(L(e,t,-3)),6},!0),B(`JSR`,c.ABS,32,3,(e,t)=>{let n=(M.PC+2)%65536;return Pi(`JSR $`+d(t)+d(e),Math.trunc(n/256)),Pi(`JSR`,n%256),Ti(L(e,t,-3)),6});let ha=e=>{M.Accum=k(e),P(M.Accum)};B(`LDA`,c.IMM,169,2,e=>(M.Accum=e,P(M.Accum),2)),B(`LDA`,c.ZP_REL,165,2,e=>(ha(e),3)),B(`LDA`,c.ZP_X,181,2,e=>(ha(F(e,M.XReg)),4)),B(`LDA`,c.ABS,173,3,(e,t)=>(ha(I(e,t)),4)),B(`LDA`,c.ABS_X,189,3,(e,t)=>{let n=L(e,t,M.XReg);return ha(n),4+R(n,I(e,t))}),B(`LDA`,c.ABS_Y,185,3,(e,t)=>{let n=L(e,t,M.YReg);return ha(n),4+R(n,I(e,t))}),B(`LDA`,c.IND_X,161,2,e=>{let t=F(e,M.XReg);return ha(I(k(t),k((t+1)%256))),6}),B(`LDA`,c.IND_Y,177,2,e=>Xi(e,ha,!1)),B(`LDA`,c.IND,178,2,e=>Zi(e,ha,!1),!0);let ga=e=>{M.XReg=k(e),P(M.XReg)};B(`LDX`,c.IMM,162,2,e=>(M.XReg=e,P(M.XReg),2)),B(`LDX`,c.ZP_REL,166,2,e=>(ga(e),3)),B(`LDX`,c.ZP_Y,182,2,e=>(ga(F(e,M.YReg)),4)),B(`LDX`,c.ABS,174,3,(e,t)=>(ga(I(e,t)),4)),B(`LDX`,c.ABS_Y,190,3,(e,t)=>{let n=L(e,t,M.YReg);return ga(n),4+R(n,I(e,t))});let _a=e=>{M.YReg=k(e),P(M.YReg)};B(`LDY`,c.IMM,160,2,e=>(M.YReg=e,P(M.YReg),2)),B(`LDY`,c.ZP_REL,164,2,e=>(_a(e),3)),B(`LDY`,c.ZP_X,180,2,e=>(_a(F(e,M.XReg)),4)),B(`LDY`,c.ABS,172,3,(e,t)=>(_a(I(e,t)),4)),B(`LDY`,c.ABS_X,188,3,(e,t)=>{let n=L(e,t,M.XReg);return _a(n),4+R(n,I(e,t))});let va=e=>{let t=k(e);k(e),N((t&1)==1),t>>=1,A(e,t),P(t)};B(`LSR`,c.IMPLIED,74,1,()=>(N((M.Accum&1)==1),M.Accum>>=1,P(M.Accum),2)),B(`LSR`,c.ZP_REL,70,2,e=>(va(e),5)),B(`LSR`,c.ZP_X,86,2,e=>(va(F(e,M.XReg)),6)),B(`LSR`,c.ABS,78,3,(e,t)=>(va(I(e,t)),6)),B(`LSR`,c.ABS_X,94,3,(e,t)=>{let n=L(e,t,M.XReg);return va(n),6+R(n,I(e,t))}),B(`NOP`,c.IMPLIED,234,1,()=>2);let ya=e=>{M.Accum|=k(e),P(M.Accum)};B(`ORA`,c.IMM,9,2,e=>(M.Accum|=e,P(M.Accum),2)),B(`ORA`,c.ZP_REL,5,2,e=>(ya(e),3)),B(`ORA`,c.ZP_X,21,2,e=>(ya(F(e,M.XReg)),4)),B(`ORA`,c.ABS,13,3,(e,t)=>(ya(I(e,t)),4)),B(`ORA`,c.ABS_X,29,3,(e,t)=>{let n=L(e,t,M.XReg);return ya(n),4+R(n,I(e,t))}),B(`ORA`,c.ABS_Y,25,3,(e,t)=>{let n=L(e,t,M.YReg);return ya(n),4+R(n,I(e,t))}),B(`ORA`,c.IND_X,1,2,e=>{let t=F(e,M.XReg);return ya(I(k(t),k(t+1))),6}),B(`ORA`,c.IND_Y,17,2,e=>Xi(e,ya,!1)),B(`ORA`,c.IND,18,2,e=>Zi(e,ya,!1),!0),B(`PHA`,c.IMPLIED,72,1,()=>(Pi(`PHA`,M.Accum),3)),B(`PHP`,c.IMPLIED,8,1,()=>(Pi(`PHP`,M.PStatus|16),3)),B(`PHX`,c.IMPLIED,218,1,()=>(Pi(`PHX`,M.XReg),3),!0),B(`PHY`,c.IMPLIED,90,1,()=>(Pi(`PHY`,M.YReg),3),!0),B(`PLA`,c.IMPLIED,104,1,()=>(M.Accum=Fi(),P(M.Accum),4)),B(`PLP`,c.IMPLIED,40,1,()=>(Ei(Fi()),4)),B(`PLX`,c.IMPLIED,250,1,()=>(M.XReg=Fi(),P(M.XReg),4),!0),B(`PLY`,c.IMPLIED,122,1,()=>(M.YReg=Fi(),P(M.YReg),4),!0);let ba=e=>{let t=k(e);k(e);let n=+!!Ii();N((t&128)==128),t=(t<<1)%256|n,A(e,t),P(t)};B(`ROL`,c.IMPLIED,42,1,()=>{let e=+!!Ii();return N((M.Accum&128)==128),M.Accum=(M.Accum<<1)%256|e,P(M.Accum),2}),B(`ROL`,c.ZP_REL,38,2,e=>(ba(e),5)),B(`ROL`,c.ZP_X,54,2,e=>(ba(F(e,M.XReg)),6)),B(`ROL`,c.ABS,46,3,(e,t)=>(ba(I(e,t)),6)),B(`ROL`,c.ABS_X,62,3,(e,t)=>{let n=L(e,t,M.XReg);return ba(n),6+R(n,I(e,t))});let xa=e=>{let t=k(e);k(e);let n=Ii()?128:0;N((t&1)==1),t=t>>1|n,A(e,t),P(t)};B(`ROR`,c.IMPLIED,106,1,()=>{let e=Ii()?128:0;return N((M.Accum&1)==1),M.Accum=M.Accum>>1|e,P(M.Accum),2}),B(`ROR`,c.ZP_REL,102,2,e=>(xa(e),5)),B(`ROR`,c.ZP_X,118,2,e=>(xa(F(e,M.XReg)),6)),B(`ROR`,c.ABS,110,3,(e,t)=>(xa(I(e,t)),6)),B(`ROR`,c.ABS_X,126,3,(e,t)=>{let n=L(e,t,M.XReg);return xa(n),6+R(n,I(e,t))}),B(`RTI`,c.IMPLIED,64,1,()=>(Ei(Fi()),Wi(!1),Ti(I(Fi(),Fi())-1),6)),B(`RTS`,c.IMPLIED,96,1,()=>(Ti(I(Fi(),Fi())),6));let Sa=e=>{let t=255-e,n=M.Accum+t+ +!!Ii(),r=n>=256,i=M.Accum<=127&&t<=127,a=M.Accum>=128&&t>=128;Ki(n%256>=128?i:a);let o=(M.Accum&15)-(e&15)+(Ii()?0:-1);n=M.Accum-e+(Ii()?0:-1),n<0&&(n-=96),o<0&&(n-=6),M.Accum=n&255,P(M.Accum),N(r)},Ca=e=>{Hi()?Sa(k(e)):$i(255-k(e))};B(`SBC`,c.IMM,233,2,e=>(Hi()?Sa(e):$i(255-e),2+Hi())),B(`SBC`,c.ZP_REL,229,2,e=>(Ca(e),3+Hi())),B(`SBC`,c.ZP_X,245,2,e=>(Ca(F(e,M.XReg)),4+Hi())),B(`SBC`,c.ABS,237,3,(e,t)=>(Ca(I(e,t)),4+Hi())),B(`SBC`,c.ABS_X,253,3,(e,t)=>{let n=L(e,t,M.XReg);return Ca(n),4+Hi()+R(n,I(e,t))}),B(`SBC`,c.ABS_Y,249,3,(e,t)=>{let n=L(e,t,M.YReg);return Ca(n),4+Hi()+R(n,I(e,t))}),B(`SBC`,c.IND_X,225,2,e=>{let t=F(e,M.XReg);return Ca(I(k(t),k(t+1))),6+Hi()}),B(`SBC`,c.IND_Y,241,2,e=>Xi(e,Ca,!0)),B(`SBC`,c.IND,242,2,e=>Zi(e,Ca,!0),!0),B(`SEC`,c.IMPLIED,56,1,()=>(N(),2)),B(`SED`,c.IMPLIED,248,1,()=>(Ui(),2)),B(`SEI`,c.IMPLIED,120,1,()=>(Bi(),2)),B(`STA`,c.ZP_REL,133,2,e=>(A(e,M.Accum),3)),B(`STA`,c.ZP_X,149,2,e=>(A(F(e,M.XReg),M.Accum),4)),B(`STA`,c.ABS,141,3,(e,t)=>(A(I(e,t),M.Accum),4)),B(`STA`,c.ABS_X,157,3,(e,t)=>{let n=L(e,t,M.XReg);return k(n),A(n,M.Accum),5}),B(`STA`,c.ABS_Y,153,3,(e,t)=>(A(L(e,t,M.YReg),M.Accum),5)),B(`STA`,c.IND_X,129,2,e=>{let t=F(e,M.XReg);return A(I(k(t),k(t+1)),M.Accum),6});let wa=e=>{A(e,M.Accum)};B(`STA`,c.IND_Y,145,2,e=>(Xi(e,wa,!1),6)),B(`STA`,c.IND,146,2,e=>Zi(e,wa,!1),!0),B(`STX`,c.ZP_REL,134,2,e=>(A(e,M.XReg),3)),B(`STX`,c.ZP_Y,150,2,e=>(A(F(e,M.YReg),M.XReg),4)),B(`STX`,c.ABS,142,3,(e,t)=>(A(I(e,t),M.XReg),4)),B(`STY`,c.ZP_REL,132,2,e=>(A(e,M.YReg),3)),B(`STY`,c.ZP_X,148,2,e=>(A(F(e,M.XReg),M.YReg),4)),B(`STY`,c.ABS,140,3,(e,t)=>(A(I(e,t),M.YReg),4)),B(`STZ`,c.ZP_REL,100,2,e=>(A(e,0),3),!0),B(`STZ`,c.ZP_X,116,2,e=>(A(F(e,M.XReg),0),4),!0),B(`STZ`,c.ABS,156,3,(e,t)=>(A(I(e,t),0),4),!0),B(`STZ`,c.ABS_X,158,3,(e,t)=>{let n=L(e,t,M.XReg);return k(n),A(n,0),5},!0),B(`TAX`,c.IMPLIED,170,1,()=>(M.XReg=M.Accum,P(M.XReg),2)),B(`TAY`,c.IMPLIED,168,1,()=>(M.YReg=M.Accum,P(M.YReg),2)),B(`TSX`,c.IMPLIED,186,1,()=>(M.XReg=M.StackPtr,P(M.XReg),2)),B(`TXA`,c.IMPLIED,138,1,()=>(M.Accum=M.XReg,P(M.Accum),2)),B(`TXS`,c.IMPLIED,154,1,()=>(M.StackPtr=M.XReg,2)),B(`TYA`,c.IMPLIED,152,1,()=>(M.Accum=M.YReg,P(M.Accum),2));let Ta=e=>{let t=k(e);Ri((M.Accum&t)===0),A(e,t&~M.Accum)};B(`TRB`,c.ZP_REL,20,2,e=>(Ta(e),5),!0),B(`TRB`,c.ABS,28,3,(e,t)=>(Ta(I(e,t)),6),!0);let Ea=e=>{let t=k(e);Ri((M.Accum&t)===0),A(e,t|M.Accum)};B(`TSB`,c.ZP_REL,4,2,e=>(Ea(e),5),!0),B(`TSB`,c.ABS,12,3,(e,t)=>(Ea(I(e,t)),6),!0),[2,34,66,98,130,194,226].forEach(e=>{B(`???`,c.IMPLIED,e,2,()=>2),z[e].is6502=!1});for(let e=0;e<=15;e++)B(`???`,c.IMPLIED,3+16*e,1,()=>1),z[3+16*e].is6502=!1,B(`???`,c.IMPLIED,7+16*e,1,()=>1),z[7+16*e].is6502=!1,B(`???`,c.IMPLIED,11+16*e,1,()=>1),z[11+16*e].is6502=!1,B(`???`,c.IMPLIED,15+16*e,1,()=>1),z[15+16*e].is6502=!1;B(`???`,c.IMPLIED,68,2,()=>3),z[68].is6502=!1,B(`???`,c.IMPLIED,84,2,()=>4),z[84].is6502=!1,B(`???`,c.IMPLIED,212,2,()=>4),z[212].is6502=!1,B(`???`,c.IMPLIED,244,2,()=>4),z[244].is6502=!1,B(`???`,c.IMPLIED,92,3,()=>8),z[92].is6502=!1,B(`???`,c.IMPLIED,220,3,()=>4),z[220].is6502=!1,B(`???`,c.IMPLIED,252,3,()=>4),z[252].is6502=!1;for(let e=0;e<256;e++)z[e]||(console.error(`ERROR: OPCODE `+e.toString(16)+` should be implemented`),B(`BRK`,c.IMPLIED,e,1,aa));let Da=()=>{let e=Array(256);for(let t=0;t<256;t++)e[t]={name:z[t].name,mode:z[t].mode,pcode:z[t].pcode,bytes:z[t].bytes,is6502:z[t].is6502};bm(e)},Oa=(e,t,n)=>{let r=t&7,i=t>>>3;return e[i]|=n>>>r,r&&(e[i+1]|=n<<8-r),t+8},ka=(e,t,n)=>(t=Oa(e,t,n>>>1|170),t=Oa(e,t,n|170),t),Aa=(e,t)=>(t=Oa(e,t,255),t+2),ja=e=>{
/*!
Converts a 256-byte source woz into the 343 byte values that
contain the Apple 6-and-2 encoding of that woz.
@param dest The at-least-343 byte woz to which the encoded sector is written.
@param src The 256-byte source data.
*/
let t=[150,151,154,155,157,158,159,166,167,171,172,173,174,175,178,179,180,181,182,183,185,186,187,188,189,190,191,203,205,206,207,211,214,215,217,218,219,220,221,222,223,229,230,231,233,234,235,236,237,238,239,242,243,244,245,246,247,249,250,251,252,253,254,255],n=new Uint8Array(343),r=[0,2,1,3];for(let t=0;t<84;t++)n[t]=r[e[t]&3]|r[e[t+86]&3]<<2|r[e[t+172]&3]<<4;n[84]=r[e[84]&3]<<0|r[e[170]&3]<<2,n[85]=r[e[85]&3]<<0|r[e[171]&3]<<2;for(let t=0;t<256;t++)n[86+t]=e[t]>>>2;n[342]=n[341];let i=342;for(;i>1;)i--,n[i]^=n[i-1];for(let e=0;e<343;e++)n[e]=t[n[e]];return n},Ma=(e,t,n)=>{
/*!
Converts a DSK-style track to a WOZ-style track.
@param dest The 6646-byte woz that will contain the WOZ track. Both track contents and the
proper suffix will be written.
@param src The 4096-byte woz that contains the DSK track — 16 instances of 256 bytes, each
a fully-decoded sector.
@param track_number The track number to encode into this track.
@param is_prodos @c true if the DSK image is in Pro-DOS order; @c false if it is in DOS 3.3 order.
*/
let r=0,i=new Uint8Array(6646).fill(0);for(let e=0;e<16;e++)r=Aa(i,r);for(let a=0;a<16;a++){r=Oa(i,r,213),r=Oa(i,r,170),r=Oa(i,r,150),r=ka(i,r,254),r=ka(i,r,t),r=ka(i,r,a),r=ka(i,r,254^t^a),r=Oa(i,r,222),r=Oa(i,r,170),r=Oa(i,r,235);for(let e=0;e<7;e++)r=Aa(i,r);r=Oa(i,r,213),r=Oa(i,r,170),r=Oa(i,r,173);let o=a===15?15:a*(n?8:7)%15,s=ja(e.slice(o*256,o*256+256));for(let e=0;e<s.length;e++)r=Oa(i,r,s[e]);r=Oa(i,r,222),r=Oa(i,r,170),r=Oa(i,r,235);for(let e=0;e<16;e++)r=Aa(i,r)}return i},Na=(e,t)=>{let n=e.length/4096;if(n<34||n>40)return new Uint8Array;let r=new Uint8Array(1536+n*13*512).fill(0);r.set(f(`WOZ2ÿ
\r
`),0),r.set(f(`INFO`),12),r[16]=60,r[20]=2,r[21]=1,r[22]=0,r[23]=0,r[24]=1,r.fill(32,25,57),r.set(f(`Apple2TS (CT6502)`),25),r[57]=1,r[58]=0,r[59]=32,r[60]=0,r[62]=0,r[64]=13,r.set(f(`TMAP`),80),r[84]=160,r.fill(255,88,248);let i=0;for(let e=0;e<n;e++)i=88+(e<<2),e>0&&(r[i-1]=e),r[i]=r[i+1]=e;r.set(f(`TRKS`),248),r.set(ee(1280+n*13*512),252);for(let a=0;a<n;a++){i=256+(a<<3),r.set(p(3+a*13),i),r[i+2]=13,r.set(ee(50304),i+4);let n=e.slice(a*16*256,(a+1)*16*256),o=Ma(n,a,t);i=1536+a*13*512,r.set(o,i)}return r},Pa=(e,t)=>{if([87,79,90,50,255,10,13,10].find((e,n)=>e!==t[n])!==void 0)return!1;e.isWriteProtected=t[22]===1,e.isSynchronized=t[23]===1,e.optimalTiming=t[59]>0?t[59]:32;let n=t.slice(8,12),r=n[0]+(n[1]<<8)+(n[2]<<16)+n[3]*2**24,i=ie(t,12);if(r!==0&&r!==i)return alert(`CRC checksum error: `+e.filename),!1;for(let n=0;n<160;n++){let r=t[88+n];if(r<255){let i=256+8*r,a=t.slice(i,i+8);e.trackStart[n]=512*((a[1]<<8)+a[0]),e.trackNbits[n]=a[4]+(a[5]<<8)+(a[6]<<16)+a[7]*2**24,e.maxQuarterTrack=n}}return!0},Fa=(e,t)=>{if([87,79,90,49,255,10,13,10].find((e,n)=>e!==t[n])!==void 0)return!1;e.isWriteProtected=t[22]===1;for(let n=0;n<160;n++){let r=t[88+n];if(r<255){e.trackStart[n]=256+r*6656;let i=t.slice(e.trackStart[n]+6646,e.trackStart[n]+6656);e.trackNbits[n]=i[2]+(i[3]<<8),e.maxQuarterTrack=n}}return!0},Ia=(e,t)=>{let n=e.filename.toLowerCase().endsWith(`.po`),r=Na(t,n);return r.length===0?new Uint8Array:(e.filename=te(e.filename,`woz`),e.diskHasChanges=!0,e.lastAppleWriteTime=Date.now(),r)},La=(e,t,n)=>{e.diskHasChanges=!1;let r=e.filename.toLowerCase();if(t.length>1e4){if(se(r,t?.length,n))return e.hardDrive=!0,e.status=``,t;if(t.length===143360&&(t=Ia(e,t)),Pa(e,t))return(r.endsWith(`.dsk`)||r.endsWith(`.do`)||r.endsWith(`.po`))&&(e.filename=te(e.filename,`woz`),e.diskHasChanges=!0,e.lastAppleWriteTime=Date.now()),t;if(Fa(e,t))return t}return r!==``&&console.error(`Unknown disk format or unable to decode: ${e.filename} (${t.length} bytes).`),new Uint8Array},Ra=[162,32,160,0,162,3,134,60,138,10,36,60,240,16,5,60,73,255,41,126,176,8,74,208,251,152,157,86,3,200,232,16,229,32,88,255,186,189,0,1,10,10,10,10,133,43,170,189,142,192,189,140,192,189,138,192,189,137,192,160,80,189,128,192,152,41,3,10,5,43,170,189,129,192,169,86,32,168,252,136,16,235,133,38,133,61,133,65,169,8,133,39,24,8,189,140,192,16,251,73,213,208,247,189,140,192,16,251,201,170,208,243,234,189,140,192,16,251,201,150,240,9,40,144,223,73,173,240,37,208,217,160,3,133,64,189,140,192,16,251,42,133,60,189,140,192,16,251,37,60,136,208,236,40,197,61,208,190,165,64,197,65,208,184,176,183,160,86,132,60,188,140,192,16,251,89,214,2,164,60,136,153,0,3,208,238,132,60,188,140,192,16,251,89,214,2,164,60,145,38,200,208,239,188,140,192,16,251,89,214,2,208,135,160,0,162,86,202,48,251,177,38,94,0,3,42,94,0,3,42,145,38,200,208,238,230,39,230,61,165,61,205,0,8,166,43,144,219,76,1,8,0,0,0,0,0],za=0,Ba=0,Va=!1,Ha=0,Ua=!1,Wa=!1,Ga=[-1,0,2,1,4,-1,3,-1,6,7,-1,-1,5,-1,-1,-1],Ka=[[0,1,2,3,0,-3,-2,-1],[-1,0,1,2,3,0,-3,-2],[-2,-1,0,1,2,3,0,-3],[-3,-2,-1,0,1,2,3,0],[0,-3,-2,-1,0,1,2,3],[3,0,-3,-2,-1,0,1,2],[2,3,0,-3,-2,-1,0,1],[1,2,3,0,-3,-2,-1,0]],qa=e=>{Ua=!1,lo(e),e.quarterTrack=e.maxQuarterTrack,e.prevQuarterTrack=e.maxQuarterTrack},Ja=(e=!1)=>{if(e){let e=Xo();e.motorRunning&&uo(e)}else cm(s.MOTOR_OFF)},Ya=0,Xa=(e,t,n)=>{Ya=0,e.prevQuarterTrack=e.quarterTrack,e.quarterTrack+=t,e.quarterTrack<0||e.quarterTrack>e.maxQuarterTrack?(cm(s.TRACK_END),e.quarterTrack=Math.max(0,Math.min(e.quarterTrack,e.maxQuarterTrack))):cm(s.TRACK_SEEK),e.status=` Trk ${e.quarterTrack/4}`,ts(),Ha+=n,e.trackLocation+=Math.floor(Ha/4),Ha%=4,e.quarterTrack!=e.prevQuarterTrack&&(e.trackLocation=Math.floor(e.trackLocation*(e.trackNbits[e.quarterTrack]/e.trackNbits[e.prevQuarterTrack])))},Za=0,Qa=[0,1,1,0,1,0,0,0,1,0,0,1,0,0,0,1,0,1,0,1,0,0,0,1,0,0,0,0,0,0,0,1],$a=()=>(Za++,Qa[Za&31]),eo=0,to=e=>(eo<<=1,eo|=e,eo&=15,eo===0?$a():e),no=[128,64,32,16,8,4,2,1],ro=[127,191,223,239,247,251,253,254],io=(e,t)=>{let n=e.trackLocation;e.trackLocation%=e.trackNbits[e.quarterTrack],n!==e.trackLocation&&(Ya>=9?(Ya=0,e.trackLocation+=4):Ya++);let r;if(e.trackStart[e.quarterTrack]>0){let n=t[e.trackStart[e.quarterTrack]+(e.trackLocation>>3)],i=e.trackLocation&7;r=(n&no[i])>>7-i,r=to(r)}else r=$a();return e.trackLocation++,r},ao=(e,t,n)=>{if(t.length===0)return 128;let r=0;for(Ha+=n;Ha>=e.optimalTiming/8;){let n=io(e,t);Va?Va=!n:Ba&128?Ba=2|n:(Ba=Ba<<1|n,Ba&128&&(Va=!0)),Ha-=e.optimalTiming/8}return Ha<0&&(Ha=0),Ba&=255,r=Ba,r},oo=0,so=(e,t,n)=>{if(e.trackLocation%=e.trackNbits[e.quarterTrack],e.trackStart[e.quarterTrack]>0){let r=e.trackStart[e.quarterTrack]+(e.trackLocation>>3),i=t[r],a=e.trackLocation&7;n?i|=no[a]:i&=ro[a],t[r]=i}e.trackLocation++},co=(e,t,n)=>{if(t.length!==0&&e.trackStart[e.quarterTrack]!==0&&Ba>0){if(n>=16)for(let n=7;n>=0;n--)so(e,t,Ba&2**n?1:0);n>=36&&so(e,t,0),n>=40&&so(e,t,0),po.push(n>=40?2:n>=36?1:Ba),e.diskHasChanges=!0,e.lastAppleWriteTime=Date.now(),Ba=0}},lo=e=>{za=0,Ua||(e.motorRunning=!1),ts(),cm(s.MOTOR_OFF)},uo=e=>{za?(clearTimeout(za),za=0):Ha=0,e.motorRunning=!0,ts(),cm(s.MOTOR_ON)},fo=e=>{za===0&&(za=setTimeout(()=>lo(e),1e3))},po=[],mo=e=>{po.length>0&&e.quarterTrack===0&&(po=[])},ho=(e,t)=>{if(e>=49408)return-1;let n=Xo(),r=Zo();if(n.hardDrive)return 0;let i=0,a=M.cycleCount-oo;switch(e&=15,e){case 9:Ua=!0,uo(n),mo(n);break;case 8:n.motorRunning&&!n.writeMode&&(i=ao(n,r,a),oo=M.cycleCount),Ua=!1,fo(n),mo(n);break;case 10:case 11:{let t=e===10?2:3,r=Xo();Yo(t),n=Xo(),n!==r&&r.motorRunning&&(r.motorRunning=!1,n.motorRunning=!0,ts());break}case 12:Wa=!1,n.motorRunning&&!n.writeMode&&(i=ao(n,r,a),oo=M.cycleCount);break;case 13:Wa=!0,n.motorRunning&&(n.writeMode?(co(n,r,a),oo=M.cycleCount,t>=0&&(Ba=t)):(Ba=0,Ha+=a,n.trackLocation+=Math.floor(Ha/4),Ha%=4,oo=M.cycleCount));break;case 14:n.motorRunning&&n.writeMode&&(co(n,r,a),n.lastAppleWriteTime=Date.now(),oo=M.cycleCount),n.writeMode=!1,Wa&&(i=n.isWriteProtected?255:0),mo(n);break;case 15:n.writeMode=!0,oo=M.cycleCount,t>=0&&(Ba=t);break;default:{if(e<0||e>7)break;let t=e/2;e%2?n.currentPhase|=1<<t:n.currentPhase&=~(1<<t);let r=Ga[n.currentPhase];if(n.motorRunning&&r>=0){let e=n.quarterTrack&7,t=Ka[e][r];Xa(n,t,a),oo=M.cycleCount}mo(n);break}}return i},go=()=>{qr(6,Uint8Array.from(Ra)),Gr(6,ho)},_o=!1,vo=e=>{let t=e.split(`,`),n=t[0].split(/([+-])/);return{labelUsed:n[0]?n[0].toUpperCase():``,operation:n[1]?n[1]:``,value:n[2]?parseInt(n[2].replace(`#`,``).replace(`$`,`0x`)):0,idx:t[1]?t[1]:``}},yo=``,bo=e=>{console.error(e),yo&&console.error(yo)},xo=e=>{let t=c.IMPLIED,n=-1;if(e.length>0){e.startsWith(`#`)?(t=c.IMM,e=e.substring(1)):e.startsWith(`(`)?(t=e.endsWith(`,Y`)?c.IND_Y:e.endsWith(`,X)`)?c.IND_X:c.IND,e=e.substring(1)):t=e.endsWith(`,X`)?e.length>5?c.ABS_X:c.ZP_X:e.endsWith(`,Y`)?e.length>5?c.ABS_Y:c.ZP_Y:e.length>3?c.ABS:c.ZP_REL,e.startsWith(`$`)&&(e=`0x`+e.substring(1)),n=parseInt(e);let r=vo(e);if(r.operation&&r.value){switch(r.operation){case`+`:n+=r.value;break;case`-`:n-=r.value;break;default:console.error(`Unknown operation in operand: `+e)}n=(n%65536+65536)%65536}}return[t,n]},So={},Co=(e,t,n,r)=>{let i=c.IMPLIED,a=-1;if(n.match(/^[#]?[$0-9()]+/))return Object.entries(So).forEach(([e,t])=>{n=n.replace(RegExp(`\\b${e}\\b`,`g`),`$`+d(t))}),xo(n);let o=vo(n);if(o.labelUsed){let s=o.labelUsed.startsWith(`<`),l=o.labelUsed.startsWith(`>`),d=o.labelUsed.startsWith(`#`)||l||s;if(d&&(o.labelUsed=o.labelUsed.substring(1)),o.labelUsed in So?(a=So[o.labelUsed],l?a=a>>8&255:s&&(a&=255)):r===2&&bo(`Missing label: `+o.labelUsed),o.operation&&o.value){switch(o.operation){case`+`:a+=o.value;break;case`-`:a-=o.value;break;default:console.error(`Unknown operation in operand: `+n)}a=(a%65536+65536)%65536}u(t)?(i=c.ZP_REL,a=a-e+254,a>255&&(a-=256)):d?i=c.IMM:(i=a>=0&&a<=255?c.ZP_REL:c.ABS,i=o.idx===`X`?i===c.ABS?c.ABS_X:c.ZP_X:i,i=o.idx===`Y`?i===c.ABS?c.ABS_Y:c.ZP_Y:i)}return[i,a]},wo=(e,t)=>{e=e.replace(/\s+/g,` `);let n=e.split(` `);return{labelDefine:n[0]?n[0].replace(`:`,``).toUpperCase():t,instr:n[1]?n[1]:``,operand:n[2]?n[2]:``}},To=(e,t)=>{if(e.labelDefine in So&&console.error(`Redefined label: `+e.labelDefine),e.instr===`EQU`||e.instr===`=`){let[n,r]=Co(t,e.instr,e.operand,2);n!==c.ABS&&n!==c.ZP_REL&&console.error(`Illegal EQU value: `+e.operand),So[e.labelDefine]=r}else So[e.labelDefine]=t},Eo=e=>{let t=[];switch(e.instr){case`ASC`:case`DA`:{let n=e.operand,r=0;n.startsWith(`"`)&&n.endsWith(`"`)?r=128:n.startsWith(`'`)&&n.endsWith(`'`)?r=0:console.error(`Invalid string: `+n),n=n.substring(1,n.length-1);for(let e=0;e<n.length;e++)t.push(n.charCodeAt(e)|r);t.push(0);break}case`HEX`:(e.operand.replace(/,/g,``).match(/.{1,2}/g)||[]).forEach(n=>{let r=parseInt(n,16);isNaN(r)&&console.error(`Invalid HEX value: ${n} in ${e.operand}`),t.push(r)});break;default:console.error(`Unknown pseudo ops: `+e.instr)}return t},Do=(e,t)=>{let n=[],r=z[e];return n.push(e),t>=0&&(n.push(t%256),r.bytes===3&&n.push(Math.trunc(t/256))),n},Oo=0,ko=(e,t)=>{let n=Oo,r=[],i=``;if(e.forEach((e,a)=>{if(yo=`Line ${a}: ${e}`,e=e.split(`;`)[0].trimEnd().toUpperCase(),!e)return;let o=(e+`                   `).slice(0,30)+d(n,4)+`- `,s=wo(e,i);if(i=``,!s.instr){i=s.labelDefine;return}if(s.instr===`ORG`){if(t===1){let[e,t]=xo(s.operand);e===c.ABS&&(Oo=t,n=t)}_o&&t===2&&console.log(o);return}if(t===1&&s.labelDefine&&To(s,n),s.instr===`EQU`||s.instr===`=`)return;let l=[],f,p;if([`ASC`,`DA`,`HEX`].includes(s.instr))l=Eo(s),n+=l.length;else if([f,p]=Co(n,s.instr,s.operand,t),t===2&&isNaN(p)&&console.error(`Unknown/illegal value: ${e}`),s.instr===`DB`)l.push(p&255),n++;else if(s.instr===`DW`)l.push(p&255),l.push(p>>8&255),n+=2;else if(s.instr===`DS`)for(let e=0;e<p;e++)l.push(0),n++;else{t===2&&u(s.instr)&&(p<0||p>255)&&console.error(`Branch instruction out of range: ${e} value: ${p} pass: ${t}`);let r=z.findIndex(e=>e&&e.name===s.instr&&e.mode===f);r<0&&console.error(`Unknown instruction: "${e}" mode=${f} pass=${t}`),l=Do(r,p),n+=z[r].bytes}_o&&t===2&&(l.forEach(e=>{o+=` ${d(e)}`}),console.log(o)),r.push(...l)}),_o&&t===2){let e=``;r.forEach(t=>{e+=` ${d(t)}`}),console.log(e)}return r},Ao=(e,t,n=!1)=>{So={},_o=n;try{return Oo=e,ko(t,1),ko(t,2)}catch(e){return console.error(e),[]}},jo=0,Mo=`
         LDX   #$20    ; Apple IIe looks for magic bytes $20, $00, $03.
         LDA   #$00    ; These indicate a disk drive or SmartPort device.
         LDX   #$03
         LDA   #$00    ; $3C=disk drive, $00=SmartPort
         BIT   $CFFF   ; Trigger all peripheral cards to turn off expansion ROMs
         LDA   #$01    ; ProDOS command code = READ
         STA   $42     ; Store ProDOS command code
         LDA   #$4C    ; JMP
         STA   $07FD
         LDA   #$${d(192)}   ; jump address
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
`,No=()=>{let e=new Uint8Array(256).fill(0),t=Ao(0,Mo.split(`
`));e.set(t,0);let n=Ao(0,`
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
`));return e.set(n,192),e[254]=23,e[255]=192,e},Po=new Uint8Array,Fo=(e=!0)=>{Po.length===0&&(Po=No()),Po[1]=e?32:0,qr(7,Po,51136,Bo),qr(7,Po,51139,zo)},Io=(e,t)=>{if(e===0)A(t,2);else if(e<=2){A(t,240);let[,,n]=$o(e),r=n/512;A(t+1,r&255),A(t+2,r>>>8),A(t+3,0),yi(4),bi(0)}else vi(40),yi(0),bi(0),N()},Lo=(e,t)=>{let[,,n]=$o(e),r=n/512,i=r>1600?2:1,a=i==2?32:64;A(t,240),A(t+1,r&255),A(t+2,r>>>8),A(t+3,0);let o=`Apple2TS SP`;A(t+4,11);let s=0;for(;s<11;s++)A(t+5+s,o.charCodeAt(s));for(;s<16;s++)A(t+5+s,o.charCodeAt(8));A(t+21,i),A(t+22,a),A(t+23,1),A(t+24,0),yi(25),bi(0)},Ro=(e,t,n)=>{if(k(e)!==3){console.error(`Incorrect SmartPort parameter count at address ${e}`),vi(4),N();return}let r=k(e+4);switch(r){case 0:Io(t,n);break;case 1:case 2:vi(33),N();break;case 3:case 4:Lo(t,n);break;default:console.error(`SmartPort statusCode ${r} not implemented`)}},zo=()=>{vi(0),N(!1);let e=256+M.StackPtr,t=k(e+1)+256*k(e+2),n=k(t+1),r=k(t+2)+256*k(t+3),i=k(r+1),a=k(r+2)+256*k(r+3);switch(n){case 0:Ro(r,i,a);return;case 1:{if(k(r)!==3){console.error(`Incorrect SmartPort parameter count at address ${r}`),N();return}let e=512*(k(r+4)+256*k(r+5)+65536*k(r+6)),[t,n,o]=$o(i);if(o===0||e+512>o){vi(39),N(!0);return}let s=t.slice(e+n,e+512+n);fi(a,s);break}default:console.error(`SmartPort command ${n} not implemented`),N();return}let o=Qo(i);o.motorRunning=!0,jo||=setTimeout(()=>{jo=0,o&&(o.motorRunning=!1),ts()},500),ts()},Bo=()=>{vi(0),N(!1);let e=k(66),t=Math.max(Math.min(k(67)>>6,2),0),n=Qo(t);if(!n.hardDrive)return;let[r,i,a]=$o(t),o=k(70)+256*k(71),s=512*o,c=k(68)+256*k(69);switch(n.status=` ${d(o,4)}`,e){case 0:{if(n.filename.length===0||a===0){yi(0),bi(0),N();return}let e=a/512;yi(e&255),bi(e>>>8);break}case 1:{if(s+512>a){console.warn(`[HD READ] block=${o} OUT OF RANGE (blockStart=${s}, dataLen=${a})`),N();return}let e=r.slice(s+i,s+512+i);fi(c,e);break}case 2:{if(s+512>a){N();return}if(n.isWriteProtected){N();return}let e=di(c);r.set(e,s+i),n.diskHasChanges=!0,n.lastAppleWriteTime=Date.now();break}case 3:console.error(`Hard drive format not implemented yet`),N();return;default:console.error(`unknown hard drive command`),N();return}N(!1),n.motorRunning=!0,jo||=setTimeout(()=>{jo=0,n&&(n.motorRunning=!1),ts()},500),ts()},Vo=(e,t,n)=>({index:e,hardDrive:n,drive:t,status:``,filename:``,diskHasChanges:!1,motorRunning:!1,isWriteProtected:!1,isSynchronized:!1,quarterTrack:0,prevQuarterTrack:0,writeMode:!1,currentPhase:0,trackStart:n?[]:Array(160).fill(0),trackNbits:n?[]:Array(160).fill(51024),trackLocation:0,maxQuarterTrack:0,lastLocalFileWriteTime:-1,cloudData:null,writableFileHandle:null,lastAppleWriteTime:-1,optimalTiming:32}),Ho=()=>{V[0]=Vo(0,1,!0),V[1]=Vo(1,2,!0),V[2]=Vo(2,1,!1),V[3]=Vo(3,2,!1);for(let e=0;e<V.length;e++)Uo[e]=new Uint8Array},V=[],Uo=[],Wo=32e6,Go=!1,Ko=e=>{Go=e},qo=()=>Go;Ho();let Jo=2,Yo=e=>{Jo=e},Xo=()=>V[Jo],Zo=()=>Uo[Jo],Qo=e=>V[+(e==2)],$o=e=>{let t=Uo[+(e==2)],n=``;for(let e=0;e<4;e++)n+=String.fromCharCode(t[e]);let r=n===`2IMG`?64:0;return[t,r,t.length-r]},es=[],ts=()=>{for(let e=0;e<V.length;e++){if(V[e].filename===``&&!V[e].cloudData&&es[e]&&es[e].diskHasChanges===V[e].diskHasChanges&&es[e].motorRunning===V[e].motorRunning&&es[e].status===V[e].status)continue;let t={index:e,hardDrive:V[e].hardDrive,drive:V[e].drive,filename:V[e].filename,status:V[e].status,motorRunning:V[e].motorRunning,diskHasChanges:V[e].diskHasChanges,isWriteProtected:V[e].isWriteProtected,diskData:V[e].diskHasChanges&&!V[e].motorRunning?Uo[e]:new Uint8Array,lastAppleWriteTime:V[e].lastAppleWriteTime,lastLocalFileWriteTime:V[e].lastLocalFileWriteTime,cloudData:V[e].cloudData,writableFileHandle:V[e].writableFileHandle};sm(t),es[e]={diskHasChanges:t.diskHasChanges,motorRunning:t.motorRunning,status:t.status}}},ns=e=>{let t=Array(V.length).fill(``);for(let n=0;n<V.length;n++)(e||Uo[n].length<Wo)&&(t[n]=An.Buffer.from(Uo[n]).toString(`base64`));let n={currentDrive:Jo,driveState:[],driveData:t};for(let e=0;e<V.length;e++)n.driveState[e]=V[e].filename===``?{}:{...V[e]};return n},rs=e=>{let t=V.map(e=>({...e})),n=[...Uo];cm(s.MOTOR_OFF),Jo=e.currentDrive,e.driveState.length===3&&Jo>0&&Jo++,Ho();let r=0;for(let i=0;i<e.driveState.length;i++)Object.keys(e.driveState[i]).length>0&&(e.driveData[i]===``?n[r].length>=Wo&&(V[r]=t[r],Uo[r]=n[r]):(V[r]={...e.driveState[i]},Uo[r]=new Uint8Array(An.Buffer.from(e.driveData[i],`base64`)))),e.driveState.length===3&&i===0&&(r=1),r++;ts()},is=()=>{for(let e=0;e<V.length;e++)V[e].hardDrive||qa(V[e]);ts()},as=(e=!1)=>{Ja(e),ts()},os=(e,t=!1)=>{let n=e.index,r=e.drive,i=e.hardDrive;if(t||e.filename!==``&&(se(e.filename,e.diskData?.length,Go)?(i=!0,n=e.drive<=1?0:1,r=n+1):(i=!1,n=e.drive<=1?2:3,r=n-1)),i||(Jo=n),V[n]=Vo(n,r,i),V[n].filename=e.filename,Uo[n]=La(V[n],e.diskData,Go),Uo[n].length===0){V[n].filename=``,ts();return}i&&Fo(!0),V[n].motorRunning=e.motorRunning,V[n].cloudData=e.cloudData,V[n].writableFileHandle=e.writableFileHandle,V[n].lastLocalFileWriteTime=e.lastLocalFileWriteTime,ts()},ss=e=>{let t=e.index;V[t].filename=e.filename,V[t].motorRunning=e.motorRunning,V[t].isWriteProtected=e.isWriteProtected,V[t].diskHasChanges=e.diskHasChanges,V[t].lastAppleWriteTime=e.lastAppleWriteTime,V[t].lastLocalFileWriteTime=e.lastLocalFileWriteTime,V[t].cloudData=e.cloudData,V[t].writableFileHandle=e.writableFileHandle,ts()},cs=()=>Uo[0].length>0||Uo[1].length>0,ls={PE:1,FE:2,OVRN:4,RX_FULL:8,TX_EMPTY:16,NDCD:32,NDSR:64,IRQ:128,HW_RESET:16},us={BAUD_RATE:15,INT_CLOCK:16,WORD_LENGTH:96,STOP_BITS:128,HW_RESET:0},ds={DTR_ENABLE:1,RX_INT_DIS:2,TX_INT_EN:4,RTS_TX_INT_EN:12,RX_ECHO:16,PARITY_EN:32,PARITY_CNF:192,HW_RESET:0,HW_RESET_MOS:2};var fs=class{buffer(e){for(let t=0;t<e.length;t++)this._receiveBuffer.push(e[t]);let t=this._receiveBuffer.length-16;t=t<0?0:t;for(let e=0;e<t;e++)this._receiveBuffer.shift(),this._status|=ls.OVRN;this._status|=ls.RX_FULL,(this._control&ds.RX_INT_DIS)==0&&this.irq(!0)}set data(e){let t=new Uint8Array(1).fill(e);this._extFuncs.sendData(t),this._command&ds.TX_INT_EN&&this.irq(!0)}get data(){return this._receiveBuffer.length&&(this._lastRead=this._receiveBuffer.shift()),this._status&=~(ls.PE|ls.FE|ls.OVRN),this._receiveBuffer.length?(this._status|=ls.RX_FULL,(this._control&ds.RX_INT_DIS)==0&&this.irq(!0)):this._status&=~ls.RX_FULL,this._lastRead}set control(e){this._control=e,this.serialConfigChange(this.buildConfigChange())}get control(){return this._control}set command(e){this._command=e,this.serialConfigChange(this.buildConfigChange())}get command(){return this._command}get status(){let e=this._status;return this._status&ls.IRQ&&this.irq(!1),this._status&=~ls.IRQ,e}set status(e){this.reset()}irq(e){e?this._status|=ls.IRQ:this._status&=~ls.IRQ,this._extFuncs.interrupt(e)}buildConfigChange(){let e={};switch(this._control&us.BAUD_RATE){case 0:e.baud=0;break;case 1:e.baud=50;break;case 2:e.baud=75;break;case 3:e.baud=109;break;case 4:e.baud=134;break;case 5:e.baud=150;break;case 6:e.baud=300;break;case 7:e.baud=600;break;case 8:e.baud=1200;break;case 9:e.baud=1800;break;case 10:e.baud=2400;break;case 11:e.baud=3600;break;case 12:e.baud=4800;break;case 13:e.baud=7200;break;case 14:e.baud=9600;break;case 15:e.baud=19200}switch(this._control&us.WORD_LENGTH){case 0:e.bits=8;break;case 32:e.bits=7;break;case 64:e.bits=6;break;case 96:e.bits=5}if(e.stop=this._control&us.STOP_BITS?2:1,e.parity=`none`,this._command&ds.PARITY_EN)switch(this._command&ds.PARITY_CNF){case 0:e.parity=`odd`;break;case 64:e.parity=`even`;break;case 128:e.parity=`mark`;break;case 192:e.parity=`space`}return e}serialConfigChange(e){let t=!1;(e.baud!=this._lastConfig.baud||e.baud>0)&&(t=!0),e.bits!=this._lastConfig.bits&&(t=!0),e.stop!=this._lastConfig.stop&&(t=!0),e.parity!=this._lastConfig.parity&&(t=!0),t&&(this._lastConfig=e,this._extFuncs.serialConfig(this._lastConfig))}reset(){this._control=us.HW_RESET,this._command=ds.HW_RESET,this._status=ls.HW_RESET,this.irq(!1),this._receiveBuffer=[]}constructor(e){this._extFuncs=e,this._control=us.HW_RESET,this._command=ds.HW_RESET,this._status=ls.HW_RESET,this._lastConfig=this.buildConfigChange(),this._lastRead=0,this._receiveBuffer=[],this.reset()}};let ps=new Uint8Array([32,155,201,169,22,72,169,0,157,184,4,157,184,3,157,56,4,157,184,5,157,56,6,157,184,6,185,130,192,133,43,74,74,144,4,104,41,254,72,184,185,129,192,74,176,7,74,176,14,169,1,208,61,74,169,3,176,2,169,128,157,184,4,44,88,255,165,43,41,32,73,32,157,184,3,112,10,32,155,200,174,248,7,157,184,5,96,165,43,74,74,41,3,168,240,4,104,41,127,72,185,166,201,157,56,6,164,38,104,41,149,72,169,9,157,56,5,104,157,56,7,165,43,72,41,160,80,2,41,128,32,161,205,32,129,205,104,41,12,80,2,169,0,10,10,10,9,11,153,138,192,185,136,192,96,32,155,201,32,170,200,41,127,172,248,7,190,184,5,96,32,255,202,176,5,32,44,204,144,246,96,32,30,202,104,168,104,170,165,39,96,240,41,189,184,6,16,5,94,184,6,208,36,32,62,204,144,26,189,184,3,41,192,240,14,165,39,201,224,144,8,189,184,4,9,64,157,184,4,40,240,208,208,203,32,255,202,144,220,32,17,204,40,8,240,218,32,209,201,76,208,200,32,26,203,176,183,165,39,72,189,56,7,41,192,208,22,165,36,240,66,201,8,240,4,201,16,208,10,9,240,61,184,6,24,101,36,133,36,189,184,6,197,36,240,41,169,160,144,8,189,56,7,10,16,31,169,136,133,39,44,88,255,8,112,12,234,44,88,255,80,184,174,248,7,76,239,201,32,181,201,32,107,203,76,104,201,104,184,8,133,39,72,32,104,203,32,181,201,104,73,141,10,208,5,157,184,6,133,36,189,184,4,16,13,189,56,6,240,8,24,253,184,6,169,141,144,218,40,112,164,189,56,7,48,22,188,184,6,10,48,14,152,160,0,56,253,56,6,201,248,144,3,105,39,168,132,36,76,184,200,142,248,7,132,38,169,0,157,184,5,96,41,72,80,132,133,39,32,155,201,32,99,203,76,163,200,165,39,73,8,10,240,4,73,238,208,9,222,184,6,16,3,157,184,6,96,201,192,176,251,254,184,6,96,189,56,7,41,8,240,22,189,184,4,164,39,192,148,208,4,9,128,208,6,192,146,208,5,41,127,157,184,4,96,138,10,10,10,10,133,38,169,0,157,184,5,112,15,160,0,177,60,133,39,32,2,204,32,186,252,144,242,96,32,210,202,144,251,185,136,192,160,0,145,60,32,186,252,144,239,96,189,184,4,16,49,169,2,72,169,127,32,226,205,164,36,177,40,133,39,169,7,37,79,208,16,164,36,169,223,209,40,208,2,165,39,145,40,230,79,230,79,189,184,4,48,9,32,17,204,104,169,141,133,39,96,32,255,202,144,12,32,17,204,32,209,201,32,163,204,76,43,202,32,62,204,144,198,112,190,189,56,7,10,16,34,104,168,165,39,192,1,240,32,176,52,201,155,208,6,200,152,72,76,43,202,201,193,144,8,201,219,176,4,9,32,133,39,152,72,32,104,203,76,43,202,201,155,240,226,201,176,144,10,201,187,176,6,168,185,9,202,133,39,160,0,240,226,201,155,208,222,160,0,240,201,155,156,159,219,220,223,251,252,253,254,255,162,202,202,208,253,56,233,1,208,246,174,248,7,96,164,38,185,137,192,72,41,32,74,74,133,53,104,41,15,201,8,144,4,41,7,176,2,165,53,5,53,240,5,9,32,157,184,5,96,164,38,185,137,192,41,112,201,16,96,32,210,202,144,21,185,136,192,9,128,201,138,208,9,168,189,56,7,41,32,208,3,152,56,96,24,96,164,38,185,129,192,74,176,54,189,184,4,41,7,240,5,32,252,205,56,96,165,39,41,127,221,56,5,208,5,254,184,4,56,96,189,56,7,41,8,240,21,32,255,202,144,16,201,147,240,14,72,189,56,7,74,74,104,144,4,157,184,6,24,96,32,170,200,201,145,208,249,24,96,32,26,203,176,241,32,158,204,164,38,185,129,192,74,144,78,74,144,75,165,39,72,189,56,4,201,103,144,16,201,108,176,34,201,107,104,72,73,155,41,127,208,24,176,25,189,184,4,41,31,9,128,133,39,32,2,204,32,170,200,73,134,208,237,157,56,4,222,56,4,104,133,39,73,141,10,208,10,189,184,3,41,48,240,3,157,56,4,32,2,204,76,234,203,32,2,204,10,168,189,184,3,192,24,240,12,74,74,192,20,240,6,74,74,192,26,208,37,41,3,240,13,168,185,254,203,168,169,32,32,196,202,136,208,248,165,39,10,201,26,208,13,189,56,7,106,144,7,169,138,133,39,76,107,203,96,1,8,64,32,245,202,208,251,152,9,137,168,165,39,153,255,191,96,72,164,36,165,39,145,40,104,201,149,208,12,165,39,201,32,176,6,32,223,204,89,219,204,133,39,96,24,189,56,7,41,4,240,9,173,0,192,16,4,141,16,192,56,96,230,78,208,2,230,79,32,44,204,184,144,243,32,17,204,41,127,221,56,5,208,61,164,38,185,129,192,74,176,53,160,10,185,147,204,133,39,152,72,32,163,204,104,168,136,16,241,169,1,32,123,206,32,52,204,16,251,201,136,240,225,133,39,32,163,204,32,26,203,189,184,4,41,7,208,232,169,141,133,39,44,88,255,56,96,186,195,211,211,160,197,204,208,208,193,141,189,56,7,16,19,189,56,7,41,2,240,13,189,184,4,41,56,240,6,138,72,169,175,72,96,32,223,204,9,128,201,224,144,6,89,211,204,76,246,253,201,193,144,249,201,219,176,245,89,215,204,144,240,32,0,224,32,0,0,0,192,0,0,224,192,189,184,3,42,42,42,41,3,168,165,39,96,66,103,192,84,71,166,67,135,166,81,71,184,82,199,172,90,231,243,73,144,211,75,144,223,69,67,128,70,227,4,76,227,1,88,227,8,84,131,64,83,67,64,77,227,32,0,66,246,124,80,246,154,68,246,155,70,246,70,76,246,64,67,246,58,84,214,52,78,144,232,83,86,96,0,169,63,160,7,208,16,169,207,160,5,208,10,169,243,160,3,208,4,169,252,160,1,61,184,3,133,42,189,56,4,41,3,24,106,42,136,208,252,5,42,157,184,3,96,41,7,10,10,10,133,42,10,197,38,240,15,189,184,4,41,199,5,42,157,184,4,169,0,157,56,6,96,41,15,208,7,185,129,192,74,74,74,74,9,16,133,42,169,224,133,43,185,139,192,37,43,5,42,153,139,192,96,136,10,10,10,10,10,133,42,169,31,208,231,30,184,4,56,176,16,153,137,192,32,147,254,32,137,254,174,248,7,30,184,4,24,126,184,4,96,185,138,192,72,9,12,153,138,192,169,233,32,196,202,104,153,138,192,96,169,40,157,56,6,169,128,29,56,7,208,5,169,254,61,56,7,157,56,7,96,201,40,144,14,157,56,6,169,63,208,238,30,56,5,56,126,56,5,96,168,165,39,41,127,201,32,208,9,192,3,240,1,96,169,4,208,109,201,13,208,18,32,121,206,192,7,240,1,96,169,205,72,189,56,4,72,164,38,96,133,53,169,206,72,185,48,206,72,165,53,96,167,55,97,137,138,167,137,137,221,56,5,208,6,222,184,4,76,2,204,201,48,144,13,201,58,176,9,41,15,157,56,4,169,2,208,39,201,32,176,6,157,56,5,76,121,206,160,0,240,77,73,48,201,10,176,13,160,10,125,56,4,136,208,250,157,56,4,240,21,160,46,208,54,169,0,133,42,174,248,7,189,184,4,41,248,5,42,157,184,4,96,168,189,56,4,192,68,240,9,192,69,208,17,29,56,7,208,5,73,255,61,56,7,157,56,7,169,6,208,211,169,32,157,184,5,208,245,185,235,204,240,244,197,53,240,5,200,200,200,208,242,200,185,235,204,133,42,41,32,208,7,189,56,7,41,16,208,235,189,56,7,74,74,36,42,176,4,16,224,48,2,80,220,165,42,72,41,7,32,123,206,200,104,41,16,208,7,185,235,204,157,56,4,96,169,205,72,185,235,204,72,164,38,189,56,4,96,194,44,88,255,112,12,56,144,24,184,80,6,1,49,142,148,151,154,133,39,134,53,138,72,152,72,8,120,141,255,207,32,88,255,186,189,0,1,141,248,7,170,10,10,10,10,133,38,168,40,80,41,30,56,5,94,56,5,185,138,192,41,31,208,5,169,239,32,5,200,228,55,208,11,169,7,197,54,240,5,133,54,24,144,8,228,57,208,249,169,5,133,56,189,56,7,41,2,8,144,3,76,191,200,189,184,4,72,10,16,14,166,53,165,39,9,32,157,0,2,133,39,174,248,7,104,41,191,157,184,4,40,240,6,32,99,203,76,181,200,76,252,200,32,0,200,162,0,96,76,155,200,76,170,201,74,32,155,201,176,8,32,245,202,240,6,24,144,3,32,210,202,189,184,5,170,96,162,3,181,54,72,202,16,250,174,248,7,189,56,6,133,54,189,184,4,41,56,74,74,74,9,192,133,55,138,72,165,39,72,9,128,32,237,253,104,133,39,104,141,248,7,170,10,10,10,10,133,38,141,255,207,165,54,157,56,6,162,0,104,149,54,232,224,4,144,248,174,248,7,96,193,208,208,204,197,8]),ms=1,hs,gs=e=>{Zn(ms,e)},_s=e=>{console.log(`SerialConfig: `,e),xm(e)},vs=e=>{hs&&hs.buffer(e)},ys=()=>{hs&&hs.reset()},bs=(e=!0,t=1)=>{if(!e)return;ms=t,hs=new fs({sendData:gm,interrupt:gs,serialConfig:_s});let n=new Uint8Array(ps.length+256);n.set(ps.slice(1792,2048)),n.set(ps,256),qr(ms,n),Gr(ms,xs)},xs=(e,t=-1)=>{if(e>=49408)return-1;let n={DIPSW1:1,DIPSW2:2,IOREG:8,STATUS:9,COMMAND:10,CONTROL:11};switch(e&15){case n.DIPSW1:return 226;case n.DIPSW2:return 40;case n.IOREG:if(t>=0)hs.data=t;else return hs.data;break;case n.STATUS:if(t>=0)hs.status=t;else return hs.status;break;case n.COMMAND:if(t>=0)hs.command=t;else return hs.command;break;case n.CONTROL:if(t>=0)hs.control=t;else return hs.control;break;default:console.log(`SSC unknown softswitch`,(e&15).toString(16))}return-1},Ss=(e,t)=>String(e).padStart(t,`0`);(()=>{let e=new Uint8Array(256).fill(96);return e[0]=8,e[2]=40,e[4]=88,e[6]=112,e})();let Cs=()=>{let e=new Date,t=Ss(e.getMonth()+1,2)+`,`+Ss(e.getDay(),2)+`,`+Ss(e.getDate(),2)+`,`+Ss(e.getHours(),2)+`,`+Ss(e.getMinutes(),2);for(let e=0;e<t.length;e++)A(512+e,t.charCodeAt(e)|128)},ws=49286,Ts=49289,Es=49291,Ds=49292,Os=49293,ks=49294,As=49295,js=(e,t,n,r,i)=>{let a=e&255,o=e>>8&3,s=t&255,c=t>>8&3;j(n,a),j(r,o<<4|c),j(i,s)},Ms=(e,t,n)=>{let r=$r(e),i=$r(t),a=$r(n),o=i>>4&3,s=i&3;return[r|o<<8,a|s<<8]},Ns=()=>Ms(Ts,Es,Ds),Ps=()=>Ms(Os,ks,As),Fs=(e,t)=>{js(e,t,Ts,Es,Ds)},Is=(e,t)=>{js(e,t,Os,ks,As)},Ls=e=>{j(ws,e),mm(!!e)},Rs=()=>{zs=0,Bs=0,Fs(0,1023),Is(0,1023),Ls(0),Hs=0,Us=0,Ws=0,Gs=0,Ks=0,qs=0,Js=0,Ys=0,Vs=0},zs=0,Bs=0,Vs=0,Hs=0,Us=0,Ws=0,Gs=0,Ks=0,qs=0,Js=0,Ys=0,Xs=0,Zs=5,Qs=()=>{let e=new Uint8Array(256).fill(0),t=Ao(0,`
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
`));return e.set(t,0),e[251]=214,e[255]=1,e},$s=(e=!0,t=5)=>{if(!e)return;Zs=t;let n=49152+Zs*256,r=49152+Zs*256+8;qr(Zs,Qs(),n,oc),qr(Zs,Qs(),r,Cs),Gr(Zs,lc),ws=49280+(ws&15)+Zs*16,Ts=49280+(Ts&15)+Zs*16,Es=49280+(Es&15)+Zs*16,Ds=49280+(Ds&15)+Zs*16,Os=49280+(Os&15)+Zs*16,ks=49280+(ks&15)+Zs*16,As=49280+(As&15)+Zs*16;let[i,a]=Ns();i===0&&a===0&&(Fs(0,1023),Is(0,1023)),$r(ws)!==0&&mm(!0)},ec=()=>{let e=$r(ws);if(e&1){let t=!1;e&8&&(Ys|=8,t=!0),e&Us&4&&(Ys|=4,t=!0),e&Us&2&&(Ys|=2,t=!0),t&&Zn(Zs,!0)}},tc=e=>{if($r(ws)&1)if(e.buttons>=0){switch(e.buttons){case 0:Hs&=-129;break;case 16:Hs|=128;break;case 1:Hs&=-17;break;case 17:Hs|=16}Us|=Hs&128?4:0}else{if(e.x>=0&&e.x<=1){let[t,n]=Ns();zs=Math.round((n-t)*e.x+t),Us|=2}if(e.y>=0&&e.y<=1){let[t,n]=Ps();Bs=Math.round((n-t)*e.y+t),Us|=2}}},nc=0,rc=``,ic=0,ac=0,oc=()=>{let e=192+Zs;k(55)===e&&k(54)===0?cc():k(57)===e&&k(56)===0&&sc()},sc=()=>{if(nc===0){let e=192+Zs;ic=k(55),ac=k(54),A(55,e),A(54,3);let t=(Hs&128)!=(Ws&128),n=0;n=Hs&128?t?2:1:t?3:4,k(49152)&128&&(n=-n),Ws=Hs,rc=zs.toString()+`,`+Bs.toString()+`,`+n.toString()}nc>=rc.length?(M.Accum=141,nc=0,A(55,ic),A(54,ac)):(M.Accum=rc.charCodeAt(nc)|128,nc++)},cc=()=>{switch(M.Accum){case 128:console.log(`mouse off`),Ls(0);break;case 129:console.log(`mouse on`),Ls(1)}},lc=(e,t)=>{if(e>=49408)return-1;let n=t<0,r={CLOCK:0,LOWX:1,HIGHX:2,LOWY:3,HIGHY:4,STATUS:5,MODE:6,CLAMP:7,CLOCKMAGIC:8,COMMAND:10},i={INIT:0,READ:1,CLEAR:2,GCLAMP:3,SERVE:4,HOME:5,CLAMPX:6,CLAMPY:7,POS:8};switch(e&15){case r.LOWX:if(n)return zs&255;qs=qs&65280|t,qs&=65535;break;case r.HIGHX:if(n)return zs>>8&255;qs=t<<8|qs&255,qs&=65535;break;case r.LOWY:if(n)return Bs&255;Js=Js&65280|t,Js&=65535;break;case r.HIGHY:if(n)return Bs>>8&255;Js=t<<8|Js&255,Js&=65535;break;case r.STATUS:return Hs;case r.MODE:if(n)return $r(ws);Ls(t);break;case r.CLAMP:if(n){let[e,t]=Ns(),[n,r]=Ps();switch(Vs){case 0:return e>>8&255;case 1:return n>>8&255;case 2:return e&255;case 3:return n&255;case 4:return t>>8&255;case 5:return r>>8&255;case 6:return t&255;case 7:return r&255;default:return console.log(`AppleMouse: invalid clamp index: `+Vs),0}}Vs=78-t;break;case r.CLOCK:case r.CLOCKMAGIC:return console.log(`clock registers not implemented: C080, C088`),0;case r.COMMAND:if(n)return Xs;switch(Xs=t,t){case i.INIT:zs=0,Bs=0,Gs=0,Ks=0,Fs(0,1023),Is(0,1023),Hs=0,Us=0;break;case i.READ:Us=0,Hs&=-112,Hs|=Ws>>1&64,Hs|=Ws>>4&1,Ws=Hs,(Gs!==zs||Ks!==Bs)&&(Hs|=32,Gs=zs,Ks=Bs);break;case i.CLEAR:console.log(`cmd.clear`),zs=0,Bs=0,Gs=0,Ks=0;break;case i.SERVE:Hs&=-15,Hs|=Ys,Ys=0,Zn(Zs,!1);break;case i.HOME:{let[e]=Ns(),[t]=Ps();zs=e,Bs=t}break;case i.CLAMPX:{let e=qs>32767?qs-65536:qs,t=Js;Fs(e,t),console.log(e+` -> `+t)}break;case i.CLAMPY:{let e=qs>32767?qs-65536:qs,t=Js;Is(e,t),console.log(e+` -> `+t)}break;case i.GCLAMP:console.log(`cmd.getclamp`);break;case i.POS:zs=qs,Bs=Js}break;default:console.log(`AppleMouse unknown IO addr`,e.toString(16))}return t},uc={RX_FULL:1,TX_EMPTY:2,DCD:4,CTS:8,FE:16,OVRN:32,PE:64,IRQ:128},dc={COUNTER_DIV:3,WORD_SEL:28,TX_RTS:96,RX_INT_ENABLE:128},fc={DIV01:0,DIV16:1,DIV64:2,RESET:3},pc={RTS_NO_INT:0,RTS_TX_INT:32,RTS_CLEAR:64,RTS_BREAK:96};var mc=class{update(e){(this._status&uc.TX_EMPTY)===0&&(this._outDelay+=e,this._outDelay>320&&(this._outDelay=0,this._status|=uc.TX_EMPTY,(this._control&dc.TX_RTS)===pc.RTS_TX_INT&&this.irq(!0)))}buffer(e){for(let t=0;t<e.length;t++)this._receiveBuffer.push(e[t]);let t=this._receiveBuffer.length-16;t=t<0?0:t;for(let e=0;e<t;e++)this._receiveBuffer.shift(),this._status|=uc.OVRN;this._status|=uc.RX_FULL,this._control&dc.RX_INT_ENABLE&&this.irq(!0)}set data(e){let t=new Uint8Array(1).fill(e);this._extFuncs.sendData(t),this._status&=~uc.TX_EMPTY,this._outCount++}get data(){return this._receiveBuffer.length&&(this._lastRead=this._receiveBuffer.shift()),this._status&=~(uc.DCD|uc.FE|uc.OVRN|uc.PE),this._receiveBuffer.length?(this._status|=uc.RX_FULL,this._control&dc.RX_INT_ENABLE&&this.irq(!0)):(this._status&=~uc.RX_FULL,this.irq(!1)),this._lastRead}set control(e){this._control,this._control=e,(this._control&dc.COUNTER_DIV)===fc.RESET?this.reset():(this._control&dc.TX_RTS)==pc.RTS_TX_INT&&(this._status&=~uc.TX_EMPTY),this._status&uc.RX_FULL&&this._control&dc.RX_INT_ENABLE&&this.irq(!0)}get status(){let e=this._status;return this._status&uc.IRQ&&this.irq(!1),e}irq(e){e?this._status|=uc.IRQ:this._status&=~uc.IRQ,this._extFuncs.interrupt(e)}reset(){this._control=0,this._status=uc.TX_EMPTY|uc.DCD,this.irq(!1),this._receiveBuffer=[],this._outCount=0,this._outDelay=0}constructor(e){this._extFuncs=e,this._lastRead=0,this._control=0,this._status=0,this._receiveBuffer=[],this._outCount=0,this._outDelay=0,this.reset()}};let hc={OUTPUT_ENABLE:128,IRQ_ENABLE:64,COUNTER_MODE:56,BIT8_MODE:4,INTERNAL_CLOCK:2,SPECIAL:1},gc={TIMER1_IRQ:1,TIMER2_IRQ:2,TIMER3_IRQ:4,ANY_IRQ:128},_c=(e,t)=>{let n=``;if(t&hc.OUTPUT_ENABLE?n+=`OE   `:n+=`/OE  `,t&hc.IRQ_ENABLE?n+=`IRQ  `:n+=`/IRQ `,t&hc.BIT8_MODE?n+=`D8BIT `:n+=`16BIT `,t&hc.INTERNAL_CLOCK?n+=`ICLK `:n+=`ECLK `,t&hc.SPECIAL)switch(e){case 0:n+=`RST  `;break;case 1:n+=`WR0  `;break;case 2:n+=`DIV8 `;break}else switch(e){case 0:n+=`RUN  `;break;case 1:n+=`WR2  `;break;case 2:n+=`DIV1 `;break}switch(n+=`-> `,t&hc.COUNTER_MODE){case 0:n+=`CONTINUOUS0`;break;case 8:n+=`FREQUENCY_CMP0`;break;case 16:n+=`CONTINUOUS1`;break;case 24:n+=`PULSE_WIDTH_CMP0`;break;case 32:n+=`SINGLE_SHOT0`;break;case 40:n+=`FREQUENCY_CMP1`;break;case 48:n+=`SINGLE_SHOT1`;break;case 56:n+=`PULSE_WIDTH_CMP1`}return n};var vc=class{decrement(e){return this._enabled?(this._count-=e,this._count<0&&(this._count=65535,this._enabled=!1,!0)):!1}get count(){return this._count}set control(e){this._control=e}get control(){return this._control}set latch(e){switch(this._latch=e,this._control&hc.COUNTER_MODE){case 0:case 32:this.reload()}}get latch(){return this._latch}reload(){this._count=this._latch,this._enabled=!0}reset(){this._latch=65535,this._control=0,this._enabled=!0,this.reload()}constructor(){this._latch=65535,this._count=65535,this._control=0,this._enabled=!0}},yc=class{status(){return this._statusRead=this._status&7,this._status}timerControl(e,t){e===0&&(e=this._timer[1].control&hc.SPECIAL?0:2);let n=this._timer[e].control;if(this._timer[e].control=t,n!=t&&(t&hc.IRQ_ENABLE?this._irqMask|=1<<e:this._irqMask&=~(1<<e),e==0))switch((n&hc.SPECIAL)<<1|t&hc.SPECIAL){case 0:case 3:break;case 1:case 2:this._timer[0].reload(),this._timer[1].reload(),this._timer[2].reload(),this.irq(0,!1),this.irq(1,!1),this.irq(2,!1)}}timerLSBw(e,t){let n=this._timer[0].control&hc.SPECIAL,r=!1;switch(this._timer[e].control&hc.COUNTER_MODE){case 16:case 48:r=!0}let i=this._msb*256+t;this._timer[e].latch=i,(n||r)&&this._timer[e].reload(),this.irq(e,!1)}timerLSBr(e){return this._lsb}timerMSBw(e,t){this._msb=t}timerMSBr(e){let t=this._timer[0].control&hc.SPECIAL?this._timer[e].latch:this._timer[e].count;return this._lsb=t&255,this._statusRead&1<<e&&(this._statusRead&=~(1<<e),this.irq(e,!1)),t>>8&255}update(e){let t=this._timer[0].control&hc.SPECIAL;if(this._debugStatus&&(this._debugStatusCount++,this._debugStatusCount>1020300&&(this._debugStatusCount=0,this.printStatus())),!t){this._div8+=e;let t=!1;for(let n=0;n<3;n++){let r=e;if(n==2&&this._timer[2].control&hc.SPECIAL)if(this._div8>8)r=Math.floor(this._div8/8),this._div8%=8;else continue;if(t=this._timer[n].decrement(r),t)switch(this.irq(n,!0),this._timer[n].control&hc.COUNTER_MODE){case 0:case 16:this._timer[n].reload()}}}}irq(e,t){let n=1<<e;t?this._status|=n:this._status&=~n,this._status&this._irqMask?(this._status|=gc.ANY_IRQ,this._statusRead&=~n,this._interrupt(!0)):(this._status&=~gc.ANY_IRQ,this._interrupt(!1))}printStatus(){console.log(`Status : `+this._status.toString(16)),console.log(`IRQMask: `+this._irqMask.toString(16));for(let e=0;e<3;e++)console.log(`[`+e+`]: `+_c(e,this._timer[e].control)+` : `+this._timer[e].latch+` : `+this._timer[e].count)}reset(){this._timer.forEach(e=>{e.reset()}),this._status=0,this._irqMask=0,this.irq(0,!1),this.irq(1,!1),this.irq(2,!1),this._timer[0].control=hc.SPECIAL}constructor(e){this._interrupt=e,this._status=0,this._irqMask=0,this._statusRead=0,this._timer=[new vc,new vc,new vc],this._msb=this._lsb=0,this._div8=0,this._debugStatus=!1,this._debugStatusCount=0,this.reset()}};let bc=2,xc,Sc,Cc=0,wc=e=>{if(Cc){let e=M.cycleCount-Cc;xc.update(e),Sc.update(e)}Cc=M.cycleCount},Tc=e=>{Zn(bc,e)},Ec=e=>{Sc&&Sc.buffer(e)},Dc=(e=!0,t=2)=>{e&&(bc=t,xc=new yc(Tc),Sc=new mc({sendData:_m,interrupt:Tc}),Gr(bc,kc),tr(wc,bc))},Oc=()=>{xc&&(xc.reset(),Sc.reset())},kc=(e,t=-1)=>{if(e>=49408)return-1;let n={TCONTROL1:0,TCONTROL2:1,T1MSB:2,T1LSB:3,T2MSB:4,T2LSB:5,T3MSB:6,T3LSB:7,ACIASTATCTRL:8,ACIADATA:9,SDMIDICTRL:12,SDMIDIDATA:13,DRUMSET:14,DRUMCLEAR:15},r=-1;switch(e&15){case n.SDMIDIDATA:case n.ACIADATA:t>=0?Sc.data=t:r=Sc.data;break;case n.SDMIDICTRL:case n.ACIASTATCTRL:t>=0?Sc.control=t:r=Sc.status;break;case n.TCONTROL1:t>=0?xc.timerControl(0,t):r=0;break;case n.TCONTROL2:t>=0?xc.timerControl(1,t):r=xc.status();break;case n.T1MSB:t>=0?xc.timerMSBw(0,t):r=xc.timerMSBr(0);break;case n.T1LSB:t>=0?xc.timerLSBw(0,t):r=xc.timerLSBr(0);break;case n.T2MSB:t>=0?xc.timerMSBw(1,t):r=xc.timerMSBr(1);break;case n.T2LSB:t>=0?xc.timerLSBw(1,t):r=xc.timerLSBr(1);break;case n.T3MSB:t>=0?xc.timerMSBw(2,t):r=xc.timerMSBr(2);break;case n.T3LSB:t>=0?xc.timerLSBw(2,t):r=xc.timerLSBr(2);break;case n.DRUMSET:case n.DRUMCLEAR:break;default:console.log(`PASSPORT unknown IO`,(e&15).toString(16))}return r},Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc=()=>{Ac=!1,jc=!1,Mc=!1,Pc=255,Ic=!1},Rc=e=>{jc&&(Fc+=e*12,Fc>=10&&(jc=!1,Pc=Ic?Hc(Nc):255))},zc=e=>{switch(e){case 0:return Mc&&Ac&&!jc&&(Nc=255,jc=!0,Fc=0),Pc;case 1:return!!jc<<7|!!Mc<<2|!!Ac}return 0},Bc=(e,t)=>{switch(e){case 0:Ac&&!jc&&(Nc=t,jc=!0,Fc=0);break;case 1:+!!Ac!=(t&1)&&(Ac=!!(t&1),Ac&&Vc(Ac)),Mc=!!(t&4)}},Vc=e=>{console.log(`*** SD card select: `+e)},Hc=e=>255;var Uc=class{constructor(){this.freq=0,this.volume=0,this.left=!1,this.right=!1,this.pw=0,this.waveform=0,this.noiseval=0,this.phase=0}};let Wc=Array.from({length:16},()=>new Uc),Gc=new Uint16Array([0,4,8,12,16,17,18,20,21,22,23,25,26,28,30,31,33,35,37,40,42,45,47,50,53,56,60,63,67,71,75,80,85,90,95,101,107,113,120,127,135,143,151,160,170,180,191,202,214,227,241,255,270,286,303,321,341,361,382,405,429,455,482,511]),Kc=()=>{for(let e=0;e<16;e++)Wc[e]=new Uc},qc=(e,t)=>{e&=63;let n=Math.floor(e/4);switch(e&3){case 0:Wc[n].freq=Wc[n].freq&65280|t;break;case 1:Wc[n].freq=Wc[n].freq&255|t<<8;break;case 2:Wc[n].right=!!(t&128),Wc[n].left=!!(t&64),Wc[n].volume=Gc[t&63];break;case 3:Wc[n].pw=t&63,Wc[n].waveform=t>>6}},Jc=new Uint8Array(4096),Yc=0,Xc=0,Zc=0,Qc=0,$c=0,el=!1,tl=new Uint8Array([0,1,2,3,4,5,6,8,11,14,18,23,30,38,49,64]),nl=0,rl=0,il=0,al=()=>{Yc=0,Xc=0,Zc=0},ol=()=>{Xc=0,Zc=Yc},sl=()=>{al(),Qc=0,$c=0,nl=0,rl=0,il=0},cl=e=>{(e&192)==192?el=!0:(el=!1,e&128&&al()),e&64&&ol(),Qc=e&63},ll=()=>{let e=Qc;return Zc==4095&&(e|=128),Zc==0&&(e|=64),e},ul=e=>{$c=e>128?256-e:e},dl=()=>$c,fl=e=>{Zc<4095&&(Jc[Yc++]=e,Yc==4096&&(Yc=0),Zc++)},pl=()=>{let e=0;return Zc==0?0:(e=Jc[Xc++],Xc==4096&&(Xc=0),Zc--,e)},ml=()=>Zc<1024,hl=(e,t)=>{let n=0;for(;t--;){let t=il;if(il+=$c,il&=255,(t&128)!=(il&128))if(Zc==0)nl=0,rl=0;else{switch(Qc>>4&3){case 0:nl=pl()<<8<<16>>16,rl=nl;break;case 1:Zc<2?(Zc=0,Xc=Yc):(nl=pl()<<8<<16>>16,rl=pl()<<8<<16>>16);break;case 2:Zc<2?(Zc=0,Xc=Yc):(nl=(pl()|pl()<<8)<<16>>16,rl=nl);break;case 3:Zc<4?(Zc=0,Xc=Yc):(nl=(pl()|pl()<<8)<<16>>16,rl=(pl()|pl()<<8)<<16>>16)}el&&Zc==0&&ol()}e[n++]=Math.trunc(nl*tl[Qc&15]/64),e[n++]=Math.trunc(rl*tl[Qc&15]/64)}},gl=console.log,_l=2**53-1,vl=-(2**53-1),yl=(e,t)=>e>t?e:t,bl=1024,xl=0,Sl=0,Cl=new Int16Array(bl*2),wl=()=>{let e=M.cycleCount-xl;if(e<=0){xl=M.cycleCount;return}let t=Sl+e*48828.125/1e6,n=Math.trunc(t);for(Sl=t-n,xl=M.cycleCount;n>0;){let e=Math.min(n,bl);hl(Cl,e),n-=e}},Tl=new Uint8Array(131072),El=new Uint8Array(512),Dl=Array(128).fill(null).map(()=>new Uint8Array(8)),H=new Uint32Array(2),Ol=new Uint8Array(2),kl=new Uint8Array(2),U=0,Al=0,jl=0,Ml=0,Nl=0,W=[,,].fill(null).map(()=>new Uint8Array(7)),G=new Uint8Array(256),Pl=[,,].fill(null).map(()=>new Uint8Array(256)),Fl=[,,].fill(null).map(()=>new Uint8Array(640)),Il=new Uint8Array(640),Ll=new Uint8Array(640),Rl=new Uint8Array(640),zl=0,Bl=new Uint8Array(2),Vl=new Uint8Array(2),Hl=!1,Ul=!1,Wl,Gl,Kl,K,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,q,cu,lu,uu,du,fu=new Uint8Array(2),pu=new Uint8Array(2),J=new Uint8Array(4),mu,hu=new Uint8Array([86,47,0,2]),gu=new Uint8Array(640),_u=new Uint8Array(64),vu=0,yu=0,bu=0,xu=0,Su=0,Cu=new Uint8ClampedArray(1228800),wu=new Uint16Array([0,4095,2048,2814,3148,197,10,3815,3461,1600,3959,819,1911,2806,143,3003,0,273,546,819,1092,1365,1638,1911,2184,2457,2730,3003,3276,3549,3822,4095,529,1075,1604,2150,2696,3225,4027,529,1058,1587,2116,2645,3174,3959,512,1041,1553,2082,2594,3123,3891,512,1024,1536,2048,2560,3072,3840,545,1091,1636,2182,2728,3273,4075,529,1074,1619,2164,2709,3254,4055,528,1073,1617,2146,2690,3235,4035,528,1072,1600,2144,2688,3216,4016,289,835,1380,1926,2472,3017,3579,289,834,1123,1668,2213,2502,3063,288,577,1121,1410,1698,2243,2547,288,576,864,1152,1440,1728,2032,289,835,1125,1670,2216,2506,3068,289,578,868,1157,1446,1736,2041,32,321,354,643,676,965,1014,32,65,97,130,162,195,243,290,836,1126,1672,2218,2508,3071,290,580,870,1160,1450,1740,2047,34,324,358,648,682,972,1023,34,68,102,136,170,204,255,274,820,1110,1640,2186,2476,3023,274,548,838,1112,1386,1676,1951,2,276,294,568,586,860,879,2,20,22,40,42,60,63,274,820,1350,1896,2442,2972,3519,274,804,1078,1608,2138,2412,2943,258,532,1046,1320,1578,2108,2367,258,516,774,1032,1290,1548,1807,530,1076,1606,2152,2698,3228,4030,529,1059,1589,2119,2649,3179,3965,513,1043,1557,2086,2600,3130,3900,513,1027,1540,2054,2568,3081,3851]),Tu=()=>{console.log(`[VERA] video_reset`),H.fill(0),kl.fill(0),U=0,Al=0,Ol.fill(0),jl=0,Ml=0,Nl=0,W.forEach(e=>e.fill(0)),G.fill(0),G[1]=128,G[2]=128,G[5]=160,G[7]=240,Wl=0,K=32768,ql=32768,Gl=0,Kl=0,nu=!1,tu=!1,Ql=!1,$l=!1,lu=!1,eu=!1,ru=!1,cu=!1,mu=0,iu=!1,au=!1,su=0,q=0,ou=0,J[0]=0,J[1]=0,J[2]=0,J[3]=0,du=0,fu[0]=0,fu[1]=0,pu[0]=0,pu[1]=0,Jl=0,Yl=0,Xl=0,Zl=2,uu=!1,Dl.forEach(e=>e.fill(0));for(let e=0;e<256;e++)El[e*2+0]=wu[e]&255,El[e*2+1]=wu[e]>>8;Iu();for(let e=0;e<131072;e++)Tl[e]=Math.floor(Math.random()*256);zl=0,vu=0,yu=0,bu=0,xu=0,Kc(),sl(),xl=M.cycleCount,Sl=0},Eu=()=>(Tu(),!0),Du=[,,].fill(null).map(()=>({})),Ou=[,,].fill(null).map(()=>[,,].fill(null).map(()=>({}))),ku=(e,t)=>t+e.hscroll&e.layerw_max,Au=(e,t)=>t+e.vscroll&e.layerh_max,ju=(e,t,n)=>e.map_base+((n>>e.tileh_log2<<e.mapw_log2)+(t>>e.tilew_log2)<<1),Mu=e=>{let t=Du[e],n=t.layerw_max,r=t.hscroll;t.color_depth=W[e][0]&3,t.map_base=W[e][1]<<9,t.tile_base=(W[e][2]&252)<<9,t.bitmap_mode=!!(W[e][0]&4),t.text_mode=t.color_depth==0&&!t.bitmap_mode,t.text_mode_256c=!!(W[e][0]&8),t.tile_mode=!t.bitmap_mode&&!t.text_mode,t.bitmap_mode?(t.hscroll=0,t.vscroll=0):(t.hscroll=W[e][3]|(W[e][4]&15)<<8,t.vscroll=W[e][5]|(W[e][6]&15)<<8);let i=0,a=0;if(t.tilew=0,t.tileh=0,t.tile_mode||t.text_mode?(t.mapw_log2=5+(W[e][0]>>4&3),t.maph_log2=5+(W[e][0]>>6&3),i=1<<t.mapw_log2,a=1<<t.maph_log2,t.tilew_log2=3+(W[e][2]&1),t.tileh_log2=3+(W[e][2]>>1&1),t.tilew=1<<t.tilew_log2,t.tileh=1<<t.tileh_log2):t.bitmap_mode&&(t.tilew=W[e][2]&1?640:320,t.tileh=480),t.mapw_max=i-1,t.maph_max=a-1,t.tilew_max=t.tilew-1,t.tileh_max=t.tileh-1,t.layerw_max=i*t.tilew-1,t.layerh_max=a*t.tileh-1,n!=t.layerw_max||r!=t.hscroll){let e=_l,n=vl;for(let r=0;r<640;++r){let i=ku(t,r);i<e&&(e=i),i>n&&(n=i)}t.min_eff_x=e,t.max_eff_x=n}t.bits_per_pixel=1<<t.color_depth,t.tile_size_log2=t.tilew_log2+t.tileh_log2+t.color_depth-3,t.first_color_pos=8-t.bits_per_pixel,t.color_mask=(1<<t.bits_per_pixel)-1,t.color_fields_max=(8>>t.color_depth)-1},Nu=Array(128).fill(null).map(()=>({})),Pu=e=>{let t=Nu[e];t.sprite_zdepth=Dl[e][6]>>2&3,t.sprite_collision_mask=Dl[e][6]&240,t.sprite_x=Dl[e][2]|(Dl[e][3]&3)<<8,t.sprite_y=Dl[e][4]|(Dl[e][5]&3)<<8,t.sprite_width_log2=(Dl[e][7]>>4&3)+3,t.sprite_height_log2=(Dl[e][7]>>6)+3,t.sprite_width=1<<t.sprite_width_log2,t.sprite_height=1<<t.sprite_height_log2,t.sprite_x>=1024-t.sprite_width&&(t.sprite_x-=1024),t.sprite_y>=1024-t.sprite_height&&(t.sprite_y-=1024),t.hflip=Dl[e][6]&1,t.vflip=Dl[e][6]>>1&1,t.color_mode=Dl[e][1]>>7&1,t.sprite_address=Dl[e][0]<<5|(Dl[e][1]&15)<<13,t.palette_offset=(Dl[e][7]&15)<<4},Fu={entries:new Uint32Array(256),dirty:!1},Iu=()=>{let e=G[0]&3,t=(G[0]&7)==6;for(let n=0;n<256;++n){let r=0,i=0,a=0;if(e==0)r=0,i=0,a=255;else{let e=El[n*2]|El[n*2+1]<<8;r=(e>>8&15)<<4|e>>8&15,i=(e>>4&15)<<4|e>>4&15,a=(e&15)<<4|e&15,t&&(r=i=a=(r+a+i)/3)}Fu.entries[n]=Number(r<<16)|Number(i)<<8|Number(a)}Fu.dirty=!1},Lu=(e,t,n)=>{let r=0,i=t;for(;n>=2;){let t=Tl[i++];e[r++]=t>>4,e[r++]=t&15,n-=2}},Ru=e=>{fd(Il,0,640),fd(Ll,0,640),fd(Rl,0,640);let t=801;for(let n=0;n<128&&(t--,t!=0);n++){let r=Nu[n];if(r.sprite_zdepth==0||e<r.sprite_y||e>=r.sprite_y+r.sprite_height)continue;let i=r.vflip?r.sprite_height-1-(e-r.sprite_y):e-r.sprite_y,a=r.hflip?r.sprite_width-1:0,o=r.hflip?-1:1,s=r.sprite_address+(i<<r.sprite_width_log2-(1-r.color_mode)),c=r.sprite_width<64?r.sprite_width:64,l=(2-r.color_mode<<2)-1;if(r.color_mode==0)Lu(_u,s,c);else for(let e=0;e<c;e++)_u[e]=Tl[s+e];for(let e=0;e<r.sprite_width;++e){let n=r.sprite_x+e;if(n>=640){a+=o;continue}if(!(e&l)&&(t--,t==0)||(t--,t==0))break;let i=_u[a];a+=o,i>0&&(zl|=Rl[n]&r.sprite_collision_mask,Rl[n]|=r.sprite_collision_mask,r.sprite_zdepth>Ll[n]&&(i<16&&(i+=r.palette_offset),Il[n]=i,Ll[n]=r.sprite_zdepth))}}},zu=(e,t)=>{let n=Ou[1][e],r=Ou[0][e],i=(8>>n.color_depth)-1,a=Au(r,t),o=(a&n.tileh_max)<<n.tilew_log2>>3,s=ju(n,n.min_eff_x,a),c=ju(n,n.max_eff_x,a)-s+2,l=new Uint8Array(512);nd(l,s,c);let u=0,d=0,f=0,p=0,ee=0;{let e=ku(n,0),t=e&n.tilew_max,r=ju(n,e,a)-s,c=l[r],te=l[r+1];n.text_mode_256c?(d=te,f=0):(d=te&15,f=te>>4),u=c<<n.tile_size_log2;let ne=t>>3,re=u+o+ne;p=td(n.tile_base+re),ee=i-(t&7)}for(let t=0;t<640;t++){let r=ku(n,t),c=r&n.tilew_max;if(!(r&7)){if((r&n.tilew_max)==0){let e=ju(n,r,a)-s,t=l[e],i=l[e+1];n.text_mode_256c?(d=i,f=0):(d=i&15,f=i>>4),u=t<<n.tile_size_log2}let e=c>>3,t=u+o+e;p=td(n.tile_base+t),ee=i}let te=p>>ee&1;--ee,Fl[e][t]=te?d:f}},Bu=(e,t)=>{let n=Ou[1][e],r=Ou[0][e],i=(8>>n.color_depth)-1,a=Au(r,t),o=a&n.tileh_max,s=o^n.tileh_max,c=o<<(n.tilew_log2+n.color_depth-3&31),l=s<<(n.tilew_log2+n.color_depth-3&31),u=ju(n,n.min_eff_x,a),d=ju(n,n.max_eff_x,a)-u+2,f=new Uint8Array(512);nd(f,u,d);let p=0,ee=!1,te=!1,ne=0,re=0,ie=0,ae=0;{let e=ku(n,0),t=ju(n,e,a)-u,r=f[t],i=f[t+1];ee=i>>3&1,te=i>>2&1,p=i&240,ne=(r|(i&3)<<8)<<n.tile_size_log2,ae=te?n.bits_per_pixel:-n.bits_per_pixel;let o=e&n.tilew_max;te?(o^=n.tilew_max,ie=0):ie=n.first_color_pos;let s=o<<n.color_depth>>3,d=ne+(ee?l:c)+s;re=td(n.tile_base+d)}for(let t=0;t<640;t++){let r=ku(n,t);if((r&i)==0){if((r&n.tilew_max)==0){let e=ju(n,r,a)-u,t=f[e],i=f[e+1];ee=i>>3&1,te=i>>2&1,p=i&240,ne=(t|(i&3)<<8)<<n.tile_size_log2,ae=te?n.bits_per_pixel:-n.bits_per_pixel}let e=r&n.tilew_max;te?(e^=n.tilew_max,ie=0):ie=n.first_color_pos;let t=e<<n.color_depth>>3,i=ne+(ee?l:c)+t;re=td(n.tile_base+i)}let o=re>>ie&n.color_mask;ie+=ae,o>0&&o<16&&(o+=p,n.text_mode_256c&&(o|=128)),Fl[e][t]=o}},Vu=(e,t)=>{let n=Ou[1][e],r=t%n.tileh*n.tilew*n.bits_per_pixel>>3;for(let t=0;t<640;t++){let i=t%n.tilew,a=W[e][4]&15,o=r+(i*n.bits_per_pixel>>3),s=td(n.tile_base+o)>>n.first_color_pos-((i&n.color_fields_max)<<n.color_depth)&n.color_mask;s>0&&s<16&&(s+=a<<4,n.text_mode_256c&&(s|=128)),Fl[e][t]=s}},Hu=(e,t,n,r)=>{let i=0;switch(e){case 3:i=t||r||n;break;case 2:i=r||t||n;break;case 1:i=r||n||t;break;case 0:i=r||n}return i},Uu=-1,Wu=0,Gu=0,Ku=0,qu=(e,t)=>{let n=G[0],r=G[6]<<1,i=G[7]<<1;if(e!=Uu&&(Uu=e,Wu=0,pd(Pl[1],Pl[0],256),pd(Pl[0],G,256),pd(Ou[1],Ou[0],2),pd(Ou[0],Du,2),(n&3)>1?e>>1?(e&65534)>=r&&(e&65534)<i&&(Gu+=Pl[1][2]<<10):Gu=e*(Pl[1][2]<<9):e==0?Gu=0:e>=r&&e<i&&(Gu+=Pl[1][2]<<9)),n&8&&(n&3)>1&&(e&=65534),Fu.dirty&&Iu(),e>=480)return;let a=Math.round(t);a>640&&(a=640),Wu==0&&(Ku=0);let o=G[0]&3,s=G[3],c=G[4]<<2,l=G[5]<<2,u=Gu>>16;u>=480&&(u=480-(e&1)),Bl[0]=n&16?1:0,Bl[1]=n&32?1:0,Ul=!!(n&64);for(let e=0;e<2;e++){if(!Bl[e]&&Vl[e])for(let t=Wu;t<640;t++)Fl[e][t]=0;Wu==0&&(Vl[e]=Bl[e])}if(!Ul&&Hl)for(let e=Wu;e<640;e++)Il[e]=0,Ll[e]=0,Rl[e]=0;if(Wu==0&&(Hl=Ul),Ul&&Ru(u),Bl[0]&&(Ou[1][0].text_mode?zu(0,u):Ou[1][0].bitmap_mode?Vu(0,u):Bu(0,u)),Bl[1]&&(Ou[1][1].text_mode?zu(1,u):Ou[1][1].bitmap_mode?Vu(1,u):Bu(1,u)),o!=0)if(e<r||e>=i){let e=s;e|=e<<8,e|=e<<16,fd(gu,e,640)}else{c=c<640?c:640,l=l<640?l:640;for(let e=Wu;e<c&&e<a;++e)gu[e]=s;let e=G[1];for(let t=yl(c,Wu);t<l&&t<a;++t){let n=Ku>>16;gu[t]=n<640?Hu(Ll[n],Il[n],Fl[0][n],Fl[1][n]):0,Ku+=e<<9}for(let e=l;e<a;++e)gu[e]=s}{let t=(e*640+Wu)*4;for(let e=Wu;e<a;e++){let n=Fu.entries[gu[e]];Cu[t++]=n>>16&255,Cu[t++]=n>>8&255,Cu[t++]=n&255,Cu[t++]=255}}if(o==2){let t=(e*640+Wu)*4;for(let n=Wu;n<a;n++)(n<42.88||n>597.12||e<24||e>456)&&(Cu[t]>>=2,Cu[t+1]>>=2,Cu[t+2]>>=2),t+=4}Wu=a},Ju=(e,t)=>{e==480&&(zl!=0&&(Ml|=4),Ml=Ml&15|zl,zl=0,Ml|=1),e==t&&(Ml|=2)},Yu=(e,t,n)=>{let r=0,i=G[0]&2,a=!1;return vu+=25*t/e,vu>800?(vu-=800,i||qu(yu-0,800),yu++,yu==525&&(yu=0,i||(a=!0,Su++)),i||Ju(yu-0,Nl)):n&&(i||qu(yu-0,vu)),bu+=25*t/e,bu>794?(bu-=794,i&&(xu<525?(r=xu-42,r&1||qu(r,794)):(r=xu-568,r&1||qu(r|1,794))),xu++,xu==525&&(G[0]|=128,i&&(a=!0,Su++)),xu==1050&&(G[0]&=-129,xu=0,i&&(a=!0,Su++)),i&&Ju(xu<525?xu-42:xu-568,Nl&-2)):n&&i&&(xu<525?(r=xu-42,r&1||qu(r,bu)):(r=xu-568,r&1||qu(r|1,bu))),a},Xu=()=>(wl(),!!((Ml|(ml()?8:0))&jl)),Zu=()=>(nm(Cu,G[0]),!0),Qu=new Int16Array([0,0,1,-1,2,-2,4,-4,8,-8,16,-16,32,-32,64,-64,128,-128,256,-256,512,-512,40,-40,80,-80,160,-160,320,-320,640,-640]),$u=(e,t)=>{let n=H[e],r=Qu[kl[e]];return Ql&&pu[e]&&!r&&(fu[e]?(kl[e]&1||(H[e]+=1),fu[e]=0):(kl[e]&1&&--H[e],fu[e]=1)),e==1&&$l&&(r==4?r=du==(n&3)?1:3:r==320&&(r=du==(n&3)?1:319)),H[e]+=r,e==1&&Wl==1?(K+=Gl,K&65536&&(K&=-65537,Ql&&pu[0]&&(fu[1]?(kl[0]&1||(H[1]+=1),fu[1]=0):(kl[0]&1&&--H[1],fu[1]=1)),H[1]+=Qu[kl[0]])):Wl==2&&t==0?(K+=Gl,ql+=Kl,Jl=(Number(ql)>>16)-(Number(K)>>16),e==0&&eu&&!tu&&(q=q+1&3),e==1&&(Ql?(H[1]=H[0]+(K>>17),fu[1]=K>>16&1):H[1]=H[0]+(K>>16))):e==1&&Wl==3&&t==0&&(K+=Gl,ql+=Kl),n},ed=()=>{if(Wl!=3)return;let e=0,t=K>>19&255,n=ql>>19&255,r=K>>16&7,i=ql>>16&7;if(uu||(t&=Zl-1,n&=Zl-1),t>=Zl||n>=Zl)e=Yl+(i<<3-Ql)+(r>>Number(Ql)),fu[1]=(r&1)>>1-Ql;else{e=Xl+n*Zl+t;let a=td(e);e=Yl+(a<<6-Ql),e+=(i<<3-Ql)+(r>>Number(Ql)),fu[1]=(r&1)>>1-Ql}H[1]=e,Ol[1]=td(e)},td=e=>Tl[e&131071],nd=(e,t,n)=>{if(t>=0&&t+n<=131072)for(let r=0;r<n;r++)e[r]=Tl[t+r];else for(let r=0;r<n;++r)e[r]=td(t+r)},rd=(e,t)=>{let n=e&63;wl(),qc(n,t),rm({cycle:M.cycleCount,reg:n,value:t})},id=(e,t)=>{im({cycle:M.cycleCount,reg:e,value:t})},ad=(e,t,n)=>{Ql?t?(!ru||(n&15)>0)&&(Tl[e&131071]=Tl[e&131071]&240|n&15):(!ru||(n&240)>0)&&(Tl[e&131071]=Tl[e&131071]&15|n&240):(!ru||n>0)&&(Tl[e&131071]=n),e>=129472&&e<129536?rd(e,n):e>=129536&&e<130048?(El[e&511]=n,Fu.dirty=!0):e>=130048&&e<131072&&(Dl[e>>3&127][e&7]=n,Pu(e>>3&127))},od=(e,t,n)=>{if(!ru||t>0)switch(n){case 0:Tl[e&131071]=t;break;case 1:Tl[e&131071]=Tl[e&131071]&15|t&240;break;case 2:Tl[e&131071]=Tl[e&131071]&240|t&15}},sd=e=>{switch(e&31){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 9:case 10:case 12:case 13:case 14:case 15:return G[e];case 11:return G[e]&63;case 16:return K>>16&255;case 17:return K>>24&7|K&128;case 18:return ql>>16&255;case 19:return ql>>24&7|ql&128;case 20:return K>>8&255;case 21:return ql>>8&255;case 22:return Jl>=768?iu&&Wl==2?0:128:Ql?iu&&Wl==2?(ql&32768)>>8|K>>11&96|K>>14&16|(Jl&7)<<1|(K&32768)>>15:!!(Jl&65528)<<7|K>>11&96|K>>14&16|(Jl&7)<<1:!!(Jl&65520)<<7|K>>11&96|(Jl&15)<<1;case 23:return(Jl&1016)>>2;case 24:return J[0];case 25:return J[1];case 26:return J[2];case 27:return J[3]}return hu[e%4]},cd=e=>{let t=!1;switch(Al){case 5:switch(e){case 11:case 12:t=!0}break;case 63:switch(e){case 9:case 10:case 11:case 12:t=!0}}t&&gl(`Warning: %04X wrote to read-only VERA register at 9F%02X (DCSEL=%d)
`,0,e+32,Al)},ld=e=>{let t=!1;switch(Al){case 2:switch(e){case 10:case 11:case 12:t=!0}break;case 3:case 4:switch(e){case 9:case 10:case 11:case 12:t=!0}break;case 5:switch(e){case 9:case 10:t=!0}break;case 6:switch(e){case 11:case 12:t=!0}}t&&gl(`Warning: %04X read from write-only VERA register at 9F%02X (DCSEL=%d)
`,0,e+32,Al)},ud=(e,t)=>{let n=G[0]&2?xu%525:yu;switch(n>=512&&(n=511),ld(e),e&31){case 0:return H[U]&255;case 1:return H[U]>>8&255;case 2:return H[U]>>16|fu[U]<<1|pu[U]<<2|kl[U]<<3;case 3:case 4:{if(t)return Ol[e-3];let n=!!fu[e-3];$u(e-3,!1);let r=Ol[e-3];if(e==4&&Wl==3?ed():Ol[e-3]=td(H[e-3]),tu)if(Ql){let e=n?(r&15)<<4:r&240;su?(J[q]=J[q]&240|e>>4,su=0,q=q+1&3):(J[q]=J[q]&15|e,su=1)}else J[q]=r,q=ou?q&2|q+1&1:q+1&3;return r}case 5:return Al<<1|U;case 6:return(Nl&256)>>1|(n&256)>>2|jl&15;case 7:return wl(),Ml|(ml()?8:0);case 8:return n&255;case 9:case 10:case 11:case 12:{let n=e-9+(Al<<2);if(t)return sd(n);switch(n){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 22:case 23:return sd(n);case 24:mu=0;break;case 25:{let e=((J[1]<<8|J[0])<<16>>16)*((J[3]<<8|J[2])<<16>>16);lu?mu-=e:mu+=e;break}}return hu[n%4]}case 13:case 14:case 15:case 16:case 17:case 18:case 19:return W[0][e-13];case 20:case 21:case 22:case 23:case 24:case 25:case 26:return W[1][e-20];case 27:return wl(),ll();case 28:return dl();case 29:return 0;case 30:case 31:return zc(e&1)}return 0},dd=(e,t)=>{switch(cd(e),e&31){case 0:iu&&Ql&&Wl==2&&U==1?(au=!0,H[1]=H[1]&131068|t&3):(H[U]=H[U]&130816|t,$l&&U==1&&(du=t&3)),Ol[U]=td(H[U]);break;case 1:H[U]=H[U]&65791|t<<8,Ol[U]=td(H[U]);break;case 2:H[U]=H[U]&65535|(t&1)<<16,fu[U]=t>>1&1,pu[U]=t>>2&1,kl[U]=t>>3,Ol[U]=td(H[U]);break;case 3:case 4:{if(au&&Wl){switch(au=!1,t>>6){case 0:Tl[H[1]&131071]=J[q]&192|Ol[1]&63;break;case 1:Tl[H[1]&131071]=J[q]&48|Ol[1]&207;break;case 2:Tl[H[1]&131071]=J[q]&12|Ol[1]&243;break;case 3:Tl[H[1]&131071]=J[q]&3|Ol[1]&252}break}let n=!!fu[e-3],r=$u(e-3,!0),i=0,a=new Uint8Array(4),o=new Uint8Array(4),s=new Uint8Array(4);if(cu){let e=((J[1]<<8|J[0])<<16>>16)*((J[3]<<8|J[2])<<16>>16);e=lu?mu-e:mu+e,s[0]=e&255,s[1]=e>>8&255,s[2]=e>>16&255,s[3]=e>>24&255}else pd(s,J,J.length);i=eu?J[q]:t,nu&&!eu?(a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3]):(a[0]=i,a[1]=i,a[2]=i,a[3]=i),nu?(r&=131068,ru?Ql?(o[0]=!(a[0]&240)<<1|!(a[0]&15),o[1]=!(a[1]&240)<<1|!(a[1]&15),o[2]=!(a[2]&240)<<1|!(a[2]&15),o[3]=!(a[3]&240)<<1|!(a[3]&15)):(o[0]=a[0]==0?3:0,o[1]=a[1]==0?3:0,o[2]=a[2]==0?3:0,o[3]=a[3]==0?3:0):(o[0]=t&3,o[1]=t>>2&3,o[2]=t>>4&3,o[3]=t>>6&3),od(r+0,a[0],o[0]),od(r+1,a[1],o[1]),od(r+2,a[2],o[2]),od(r+3,a[3],o[3])):ad(r,n,i),Ol[e-3]=td(H[e-3]);break}case 5:t&128&&Tu(),Al=t>>1&63,U=t&1;break;case 6:Nl=Nl&255|t>>7<<8,jl=t&15;break;case 7:Ml&=t^255;break;case 8:Nl=Nl&256|t;break;case 9:case 10:case 11:case 12:{Yu(1,0,!0);let n=e-9+(Al<<2);switch(n==0?((!(G[0]&8)&&t&8||(G[0]&3)==1&&(t&3)>1&&t&8)&&fd(Cu,0,1228800),G[0]=G[0]&-128|t&127,Fu.dirty=!0):G[n]=t,n){case 8:Wl=t&3,Ql=(t&4)>>2,$l=(t&8)>>3,eu=(t&16)>>4,tu=(t&32)>>5,nu=(t&64)>>6,ru=(t&128)>>7;break;case 9:Yl=(t&252)<<9,uu=(t&2)>>1,iu=t&1;break;case 10:Xl=(t&252)<<9,Zl=2<<((t&3)<<1);break;case 11:if(ou=t&1,su=(t&2)>>1,q=(t&12)>>2,cu=(t&16)>>4,lu=(t&32)>>5,t&64){let e=((J[1]<<8|J[0])<<16>>16)*((J[3]<<8|J[2])<<16>>16);lu?mu-=e:mu+=e}t&128&&(mu=0);break;case 12:Gl=(((G[13]&127)<<15)+(G[12]<<7)|(G[13]&64?4290772992:0))<<5*!!(G[13]&128);break;case 13:Gl=(((G[13]&127)<<15)+(G[12]<<7)|(G[13]&64?4290772992:0))<<5*!!(G[13]&128),(Wl==1||Wl==2)&&(K=K&134152192|32768);break;case 14:Kl=(((G[15]&127)<<15)+(G[14]<<7)|(G[15]&64?4290772992:0))<<5*!!(G[15]&128);break;case 15:Kl=(((G[15]&127)<<15)+(G[14]<<7)|(G[15]&64?4290772992:0))<<5*!!(G[15]&128),(Wl==1||Wl==2)&&(ql=ql&134152192|32768);break;case 16:K=K&117505920|t<<16,ed();break;case 17:K=K&16776960|(t&7)<<24|t&128,ed();break;case 18:ql=ql&117505920|t<<16,ed();break;case 19:ql=ql&16776960|(t&7)<<24|t&128,ed();break;case 20:K=K&134152320|t<<8;break;case 21:ql=ql&134152320|t<<8;break;case 24:J[0]=t;break;case 25:J[1]=t;break;case 26:J[2]=t;break;case 27:J[3]=t}break}case 13:case 14:case 15:case 16:case 17:case 18:case 19:Yu(1,0,!0),W[0][e-13]=t,Mu(0);break;case 20:case 21:case 22:case 23:case 24:case 25:case 26:Yu(1,0,!0),W[1][e-20]=t,Mu(1);break;case 27:wl(),cl(t),id(`ctrl`,t);break;case 28:wl(),ul(t),id(`rate`,t);break;case 29:wl(),fl(t),id(`fifo`,t);break;case 30:case 31:Bc(e&1,t)}},fd=(e,t,n)=>{e.fill(t,0,n)},pd=(e,t,n)=>{if(ArrayBuffer.isView(e)&&ArrayBuffer.isView(t)){let r=e,i=t;r.set(i.subarray(0,n),0);return}let r=e;for(let e=0;e<n;e++){let n=t[e],i=r[e];ArrayBuffer.isView(i)&&ArrayBuffer.isView(n)?i.set(n):typeof n==`object`&&n?(i||(r[e]=Array.isArray(n)?[]:{}),Object.assign(r[e],n)):r[e]=n}},md=5,hd=!1,gd=e=>{e!=hd&&(hd=e,Zn(md,e))},_d=()=>{let e=Eu();return e||console.log(`video_init fails`),Lc(),e},vd=()=>{Tu()},yd=(e=!0,t=3)=>{e&&_d()&&(md=t,Gr(md,Sd),tr(xd,md))},bd=0,xd=e=>{if(bd){let e=M.cycleCount-bd,t=Yu(1,e,!1);Rc(e),t&&Zu(),gd(Xu())}bd=M.cycleCount},Sd=(e,t=-1)=>e>=49408?t>=0?(dd(e&255,t),0):ud(e&255,!1):0,Cd=(e=!0,t=4)=>{e&&(Gr(t,cf),tr(Qd,t))},wd=[0,128],Td=[1,129],Ed=[2,130],Dd=[3,131],Od=[4,132],kd=[5,133],Ad=[6,134],jd=[7,135],Md=[8,136],Nd=[9,137],Pd=[10,138],Fd=[11,139],Id=[12,140],Ld=[13,141],Rd=[14,142],zd=[16,145],Bd=[17,145],Vd=[18,146],Hd=[32,160],Ud=(e=4)=>{for(let t=0;t<=255;t++)O(e,t,0);for(let t=0;t<=1;t++)nf(e,t)},Wd=(e,t)=>!!(D(e,Rd[t])&64),Gd=(e,t)=>!!(D(e,Vd[t])&64),Kd=(e,t)=>!!(D(e,Fd[t])&64),qd=(e,t,n)=>{let r=D(e,Od[t])-n;if(O(e,Od[t],r),r<0){r=r%256+256,O(e,Od[t],r);let n=D(e,kd[t]);if(n--,O(e,kd[t],n),n<0&&(n+=256,O(e,kd[t],n),Wd(e,t)&&(!Gd(e,t)||Kd(e,t)))){let n=D(e,Vd[t]);O(e,Vd[t],n|64);let r=D(e,Ld[t]);if(O(e,Ld[t],r|64),af(e,t,-1),Kd(e,t)){let n=D(e,jd[t]),r=D(e,Ad[t]);O(e,Od[t],r),O(e,kd[t],n)}}}},Jd=(e,t)=>!!(D(e,Rd[t])&32),Yd=(e,t)=>!!(D(e,Vd[t])&32),Xd=(e,t,n)=>{if(D(e,Fd[t])&32)return;let r=D(e,Md[t])-n;if(O(e,Md[t],r),r<0){r=r%256+256,O(e,Md[t],r);let n=D(e,Nd[t]);if(n--,O(e,Nd[t],n),n<0&&(n+=256,O(e,Nd[t],n),Jd(e,t)&&!Yd(e,t))){let n=D(e,Vd[t]);O(e,Vd[t],n|32);let r=D(e,Ld[t]);O(e,Ld[t],r|32),af(e,t,-1)}}},Zd=Array(8).fill(0),Qd=e=>{let t=M.cycleCount-Zd[e];for(let n=0;n<=1;n++)qd(e,n,t),Xd(e,n,t);Zd[e]=M.cycleCount},$d=(e,t)=>{let n=[];for(let r=0;r<=15;r++)n[r]=D(e,Hd[t]+r);return n},ef=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),tf=new Map,nf=(e,t)=>{let n=$d(e,t),r=`${e}:${t}`,i=tf.get(r);i&&ef(n,i)||(tf.set(r,n),hm({slot:e,chip:t,params:n}))},rf=(e,t)=>{switch(D(e,wd[t])&7){case 0:for(let n=0;n<=15;n++)O(e,Hd[t]+n,0);nf(e,t);break;case 7:O(e,Bd[t],D(e,Td[t]));break;case 6:{let n=D(e,Bd[t]),r=D(e,Td[t]);n>=0&&n<=15&&(O(e,Hd[t]+n,r),nf(e,t));break}}},af=(e,t,n)=>{let r=D(e,Ld[t]);n>=0&&(r&=127-(n&127));let i=D(e,Rd[t]),a=!!(r&i&127);a?r|=128:r&=127,O(e,Ld[t],r),Zn(e,a)},of=(e,t,n)=>{let r=D(e,Rd[t]);n>=0&&(n&=255,n&128?r|=n:r&=255-n),r|=128,O(e,Rd[t],r),af(e,t,-1)},sf=1e3,cf=(e,t=-1)=>{if(e<49408)return-1;let n=(e&3840)>>8,r=e&255;if(sf<500){sf++;let i=D(n,r);Xr(n,e,i,t)}let i=r&128?1:0;switch(r){case wd[i]:t>=0&&(O(n,wd[i],t),rf(n,i));break;case Td[i]:case Ed[i]:case Dd[i]:case Pd[i]:case Fd[i]:case Id[i]:O(n,r,t);break;case Od[i]:t>=0&&O(n,Ad[i],t),af(n,i,64);break;case kd[i]:if(t>=0){O(n,jd[i],t),O(n,Od[i],D(n,Ad[i])),O(n,kd[i],t);let e=D(n,Vd[i]);O(n,Vd[i],e&-65),af(n,i,64)}break;case Ad[i]:t>=0&&(O(n,r,t),af(n,i,64));break;case jd[i]:t>=0&&O(n,r,t);break;case Md[i]:t>=0&&O(n,zd[i],t),af(n,i,32);break;case Nd[i]:if(t>=0){O(n,Nd[i],t),O(n,Md[i],D(n,zd[i]));let e=D(n,Vd[i]);O(n,Vd[i],e&-33),af(n,i,32)}break;case Ld[i]:t>=0&&af(n,i,t);break;case Rd[i]:of(n,i,t)}return-1},lf={numLines:Rn.numLines,collapseLoops:Rn.collapseLoops,ignoreRegisters:Rn.ignoreRegisters},uf=e=>{lf.numLines=e.numLines,lf.collapseLoops=e.collapseLoops,lf.ignoreRegisters=e.ignoreRegisters},Y=[],df=()=>{if(Y.length<50)return;let e=lf.ignoreRegisters?24:99,t=Y[Y.length-1].slice(10,e),n=Y.length-2,r=Math.max(Y.length-20,0),i=-1;for(;n>=r;){if(Y[n].slice(10,e)===t){i=n;break}n--}let a=Y.length-i-1;if(i===-1||Y.length-2*a<0)return;for(let t=i-1;t>=i-a+1;t--)if(Y[t].slice(10,e)!==Y[t+a].slice(10,e))return;let o=Y[i-a].indexOf(`repeated`),s=`******** ${a===1?`1 line repeated`:`${a} lines repeated`}`;if(lf.ignoreRegisters)for(let t=i-a+1;t<i;t++){let n=Y[t],r=Y[t+a];Y[t+a]=r.slice(0,e)+r.slice(e).split(``).map((t,r)=>t===n[e+r]?t:`*`).join(``)}if(i>=a&&o>0){Y.splice(i-a+1,a);let e=parseInt(Y[i-a].slice(o+9))+1;Y[i-a]=`${s} ${e} times`}else Y[i]=`${s} 1 time`,Y.splice(i-a+1,a-1);for(let e=i-a+1;e<Y.length;e++)Y[e].startsWith(`    `)?Y[e]=`      ..`+Y[e].slice(8):Y[e].startsWith(`  `)?Y[e]=`    ....`+Y[e].slice(8):Y[e].startsWith(`..`)?Y[e]=`  ......`+Y[e].slice(8):Y[e]=`........`+Y[e].slice(8)},ff=e=>{Y.length>lf.numLines&&(Y=Y.slice(Y.length-lf.numLines)),Y.push(e),lf.collapseLoops&&df()},pf=()=>{Y=[]},mf=()=>Y,hf=0,X=[],gf=()=>hf,_f=()=>{let e=JSON.parse(JSON.stringify(M)),r=0,i=Array(256+256*(yr+1)).fill(0);for(let e=0;e<256;e++){let t=e*256;T.subarray(t,t+256).some(e=>e!==255)&&(i[e]=1,r++)}for(let e=0;e<256*(yr+1);e++){let t=n+e*256;T.subarray(t,t+256).some(e=>e!==255)&&(i[256+e]=1,r++)}let a=new Uint8Array(r*256);r=0;let o=0;i.forEach((e,t)=>{if(e){let e=(t<256?0:32512)+t*256,n=T.subarray(e,e+256);a.set(n,256*r),r++,o=t}});let s=T.subarray(t,65792);return{s6502:e,extraRamSize:64*(yr+1),machineName:up(),softSwitches:lp(),stackDump:Ai(),memvalid:i.slice(0,o+1).join(``),memC000:An.Buffer.from(s).toString(`base64`),memory:An.Buffer.from(a).toString(`base64`)}},vf=(e,r)=>{let i=JSON.parse(JSON.stringify(e.s6502));Jr();let a=e.machineName||`APPLE2EE`;Op(a,!1),_p(),Si(i);let o=e.softSwitches;for(let e in o){let t=e;try{b[t].isSet=o[e]}catch{}}`WRITEBSR1`in o&&(b.BSR_PREWRITE.isSet=!1,b.BSR_WRITE.isSet=o.WRITEBSR1||o.WRITEBSR2||o.RDWRBSR1||o.RDWRBSR2);let s=An.Buffer.from(e.memory,`base64`);if(r<1){T.set(s.slice(0,65536)),T.set(s.slice(131072,163584),65536),T.set(s.slice(65536,131072),n);let e=(s.length-163584)/1024;e>0&&(Ar(e+64),T.set(s.slice(163584),163584))}else if(r<2)Ar(e.extraRamSize),T.set(s);else{let r=0;(typeof e.memvalid==`string`?e.memvalid.split(``).map(e=>+(e===`1`)):e.memvalid).forEach((e,t)=>{if(e){let e=s.subarray(r*256,r*256+256);t<256?T.set(e,t*256):T.set(e,n+(t-256)*256),r++}}),T.set(An.Buffer.from(e.memC000,`base64`),t)}e.stackDump&&ji(e.stackDump),Br(),Ut(!0)},yf=e=>({emulator:null,state6502:_f(),driveState:ns(e),thumbnail:``,snapshots:null}),bf=()=>{let e=yf(!0);return e.snapshots=X,e},xf=(e,t=!1)=>{bp();let n=e.emulator?.version?e.emulator.version:.9;vf(e.state6502,n),rs(e.driveState),t&&(X.length=0,hf=0),e.snapshots&&(X.length=0,X.push(...e.snapshots),hf=X.length),Xp()},Sf=()=>{let e=hf-1;return e<0||!X[e]?-1:e},Cf=()=>{let e=hf+1;return e>=X.length||!X[e]?-1:e},wf=()=>{X.length===30&&X.shift(),X.push(yf(!1)),hf=X.length,vm(X[X.length-1].state6502.s6502.PC)},Tf=()=>{let e=Sf();e<0||(Rp(r.PAUSED),setTimeout(()=>{hf===X.length&&(wf(),e=Math.max(hf-2,0)),hf=e,xf(X[hf])},50))},Ef=()=>{let e=Cf();e<0||(Rp(r.PAUSED),setTimeout(()=>{hf=e,xf(X[e])},50))},Df=e=>{e<0||e>=X.length||(Rp(r.PAUSED),setTimeout(()=>{hf=e,xf(X[e])},50))},Of=()=>{for(;X.length>0&&hf<X.length-1;)X.pop();hf=X.length},kf=()=>{let e=[];for(let t=0;t<X.length;t++)e[t]={s6502:X[t].state6502.s6502,thumbnail:X[t].thumbnail};return e},Af=e=>{X.length>0&&(X[X.length-1].thumbnail=e)};var jf=class e{static{this.FLAG_S=128}static{this.FLAG_Z=64}static{this.FLAG_Y=32}static{this.FLAG_H=16}static{this.FLAG_X=8}static{this.FLAG_PV=4}static{this.FLAG_N=2}static{this.FLAG_C=1}constructor(e){this.a=0,this.f=0,this.b=0,this.c=0,this.d=0,this.e=0,this.h=0,this.l=0,this.aPrime=0,this.fPrime=0,this.bPrime=0,this.cPrime=0,this.dPrime=0,this.ePrime=0,this.hPrime=0,this.lPrime=0,this.ix=0,this.iy=0,this.sp=65535,this.pc=0,this.i=0,this.r=0,this.iff1=!1,this.iff2=!1,this.im=1,this.halted=!1,this.parityTable=Array(256),this.bus=e,this.initParityTable(),this.reset()}initParityTable(){for(let e=0;e<256;e++){let t=0;for(let n=0;n<8;n++)e&1<<n&&t++;this.parityTable[e]=t%2==0}}reset(){this.a=255,this.f=255,this.b=0,this.c=0,this.d=0,this.e=0,this.h=0,this.l=0,this.aPrime=0,this.fPrime=0,this.bPrime=0,this.cPrime=0,this.dPrime=0,this.ePrime=0,this.hPrime=0,this.lPrime=0,this.ix=65535,this.iy=65535,this.sp=65535,this.pc=0,this.i=0,this.r=0,this.iff1=!1,this.iff2=!1,this.im=1,this.halted=!1}get bc(){return(this.b<<8|this.c)&65535}set bc(e){this.b=e>>8&255,this.c=e&255}get de(){return(this.d<<8|this.e)&65535}set de(e){this.d=e>>8&255,this.e=e&255}get hl(){return(this.h<<8|this.l)&65535}set hl(e){this.h=e>>8&255,this.l=e&255}get af(){return(this.a<<8|this.f)&65535}set af(e){this.a=e>>8&255,this.f=e&255}read8(e){return this.bus.readByte(e&65535)&255}write8(e,t){this.bus.writeByte(e&65535,t&255)}read16(e){let t=this.read8(e);return(this.read8(e+1)<<8|t)&65535}write16(e,t){this.write8(e,t&255),this.write8(e+1,t>>8&255)}push16(e){this.sp=this.sp-2&65535,this.write16(this.sp,e)}pop16(){let e=this.read16(this.sp);return this.sp=this.sp+2&65535,e}fetch8(){let e=this.read8(this.pc);return this.pc=this.pc+1&65535,this.r=this.r&128|this.r+1&127,e}fetch16(){let e=this.fetch8();return(this.fetch8()<<8|e)&65535}fetchSigned8(){let e=this.fetch8();return e>=128?e-256:e}step(){if(this.halted)return this.r=this.r&128|this.r+1&127,4;let e=this.fetch8();return this.executeOpcode(e)}executeOpcode(t){switch(t){case 0:return 4;case 1:return this.bc=this.fetch16(),10;case 2:return this.write8(this.bc,this.a),7;case 3:return this.bc=this.bc+1&65535,6;case 4:return this.b=this.inc8(this.b),4;case 5:return this.b=this.dec8(this.b),4;case 6:return this.b=this.fetch8(),7;case 7:{let t=!!(this.a&128);return this.a=(this.a<<1|!!t)&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(t?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 8:{let e=this.a;this.a=this.aPrime,this.aPrime=e;let t=this.f;return this.f=this.fPrime,this.fPrime=t,4}case 9:return this.addHL(this.bc),11;case 10:return this.a=this.read8(this.bc),7;case 11:return this.bc=this.bc-1&65535,6;case 12:return this.c=this.inc8(this.c),4;case 13:return this.c=this.dec8(this.c),4;case 14:return this.c=this.fetch8(),7;case 15:{let t=!!(this.a&1);return this.a=(this.a>>1|(t?128:0))&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(t?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 16:{let e=this.fetchSigned8();return this.b=this.b-1&255,this.b===0?8:(this.pc=this.pc+e&65535,13)}case 17:return this.de=this.fetch16(),10;case 18:return this.write8(this.de,this.a),7;case 19:return this.de=this.de+1&65535,6;case 20:return this.d=this.inc8(this.d),4;case 21:return this.d=this.dec8(this.d),4;case 22:return this.d=this.fetch8(),7;case 23:{let t=(this.f&e.FLAG_C)!==0,n=!!(this.a&128);return this.a=(this.a<<1|!!t)&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(n?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 24:{let e=this.fetchSigned8();return this.pc=this.pc+e&65535,12}case 25:return this.addHL(this.de),11;case 26:return this.a=this.read8(this.de),7;case 27:return this.de=this.de-1&65535,6;case 28:return this.e=this.inc8(this.e),4;case 29:return this.e=this.dec8(this.e),4;case 30:return this.e=this.fetch8(),7;case 31:{let t=(this.f&e.FLAG_C)!==0,n=!!(this.a&1);return this.a=(this.a>>1|(t?128:0))&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(n?e.FLAG_C:0)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 32:{let t=this.fetchSigned8();return(this.f&e.FLAG_Z)===0?(this.pc=this.pc+t&65535,12):7}case 33:return this.hl=this.fetch16(),10;case 34:{let e=this.fetch16();return this.write16(e,this.hl),16}case 35:return this.hl=this.hl+1&65535,6;case 36:return this.h=this.inc8(this.h),4;case 37:return this.h=this.dec8(this.h),4;case 38:return this.h=this.fetch8(),7;case 39:return this.daa(),4;case 40:{let t=this.fetchSigned8();return(this.f&e.FLAG_Z)===0?7:(this.pc=this.pc+t&65535,12)}case 41:return this.addHL(this.hl),11;case 42:{let e=this.fetch16();return this.hl=this.read16(e),16}case 43:return this.hl=this.hl-1&65535,6;case 44:return this.l=this.inc8(this.l),4;case 45:return this.l=this.dec8(this.l),4;case 46:return this.l=this.fetch8(),7;case 47:return this.a=~this.a&255,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV|e.FLAG_C)|e.FLAG_H|e.FLAG_N|this.a&(e.FLAG_Y|e.FLAG_X),4;case 48:{let t=this.fetchSigned8();return(this.f&e.FLAG_C)===0?(this.pc=this.pc+t&65535,12):7}case 49:return this.sp=this.fetch16(),10;case 50:{let e=this.fetch16();return this.write8(e,this.a),13}case 51:return this.sp=this.sp+1&65535,6;case 52:{let e=this.read8(this.hl);return this.write8(this.hl,this.inc8(e)),11}case 53:{let e=this.read8(this.hl);return this.write8(this.hl,this.dec8(e)),11}case 54:return this.write8(this.hl,this.fetch8()),10;case 55:return this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|e.FLAG_C|this.a&(e.FLAG_Y|e.FLAG_X),4;case 56:{let t=this.fetchSigned8();return(this.f&e.FLAG_C)===0?7:(this.pc=this.pc+t&65535,12)}case 57:return this.addHL(this.sp),11;case 58:{let e=this.fetch16();return this.a=this.read8(e),13}case 59:return this.sp=this.sp-1&65535,6;case 60:return this.a=this.inc8(this.a),4;case 61:return this.a=this.dec8(this.a),4;case 62:return this.a=this.fetch8(),7;case 63:{let t=(this.f&e.FLAG_C)!==0;return this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(t?e.FLAG_H:0)|(t?0:e.FLAG_C)|this.a&(e.FLAG_Y|e.FLAG_X),4}case 64:return 4;case 65:return this.b=this.c,4;case 66:return this.b=this.d,4;case 67:return this.b=this.e,4;case 68:return this.b=this.h,4;case 69:return this.b=this.l,4;case 70:return this.b=this.read8(this.hl),7;case 71:return this.b=this.a,4;case 72:return this.c=this.b,4;case 73:return 4;case 74:return this.c=this.d,4;case 75:return this.c=this.e,4;case 76:return this.c=this.h,4;case 77:return this.c=this.l,4;case 78:return this.c=this.read8(this.hl),7;case 79:return this.c=this.a,4;case 80:return this.d=this.b,4;case 81:return this.d=this.c,4;case 82:return 4;case 83:return this.d=this.e,4;case 84:return this.d=this.h,4;case 85:return this.d=this.l,4;case 86:return this.d=this.read8(this.hl),7;case 87:return this.d=this.a,4;case 88:return this.e=this.b,4;case 89:return this.e=this.c,4;case 90:return this.e=this.d,4;case 91:return 4;case 92:return this.e=this.h,4;case 93:return this.e=this.l,4;case 94:return this.e=this.read8(this.hl),7;case 95:return this.e=this.a,4;case 96:return this.h=this.b,4;case 97:return this.h=this.c,4;case 98:return this.h=this.d,4;case 99:return this.h=this.e,4;case 100:return 4;case 101:return this.h=this.l,4;case 102:return this.h=this.read8(this.hl),7;case 103:return this.h=this.a,4;case 104:return this.l=this.b,4;case 105:return this.l=this.c,4;case 106:return this.l=this.d,4;case 107:return this.l=this.e,4;case 108:return this.l=this.h,4;case 109:return 4;case 110:return this.l=this.read8(this.hl),7;case 111:return this.l=this.a,4;case 112:return this.write8(this.hl,this.b),7;case 113:return this.write8(this.hl,this.c),7;case 114:return this.write8(this.hl,this.d),7;case 115:return this.write8(this.hl,this.e),7;case 116:return this.write8(this.hl,this.h),7;case 117:return this.write8(this.hl,this.l),7;case 118:return this.halted=!0,4;case 119:return this.write8(this.hl,this.a),7;case 120:return this.a=this.b,4;case 121:return this.a=this.c,4;case 122:return this.a=this.d,4;case 123:return this.a=this.e,4;case 124:return this.a=this.h,4;case 125:return this.a=this.l,4;case 126:return this.a=this.read8(this.hl),7;case 127:return 4;case 128:return this.add8(this.b),4;case 129:return this.add8(this.c),4;case 130:return this.add8(this.d),4;case 131:return this.add8(this.e),4;case 132:return this.add8(this.h),4;case 133:return this.add8(this.l),4;case 134:return this.add8(this.read8(this.hl)),7;case 135:return this.add8(this.a),4;case 136:return this.adc8(this.b),4;case 137:return this.adc8(this.c),4;case 138:return this.adc8(this.d),4;case 139:return this.adc8(this.e),4;case 140:return this.adc8(this.h),4;case 141:return this.adc8(this.l),4;case 142:return this.adc8(this.read8(this.hl)),7;case 143:return this.adc8(this.a),4;case 144:return this.sub8(this.b),4;case 145:return this.sub8(this.c),4;case 146:return this.sub8(this.d),4;case 147:return this.sub8(this.e),4;case 148:return this.sub8(this.h),4;case 149:return this.sub8(this.l),4;case 150:return this.sub8(this.read8(this.hl)),7;case 151:return this.sub8(this.a),4;case 152:return this.sbc8(this.b),4;case 153:return this.sbc8(this.c),4;case 154:return this.sbc8(this.d),4;case 155:return this.sbc8(this.e),4;case 156:return this.sbc8(this.h),4;case 157:return this.sbc8(this.l),4;case 158:return this.sbc8(this.read8(this.hl)),7;case 159:return this.sbc8(this.a),4;case 160:return this.and8(this.b),4;case 161:return this.and8(this.c),4;case 162:return this.and8(this.d),4;case 163:return this.and8(this.e),4;case 164:return this.and8(this.h),4;case 165:return this.and8(this.l),4;case 166:return this.and8(this.read8(this.hl)),7;case 167:return this.and8(this.a),4;case 168:return this.xor8(this.b),4;case 169:return this.xor8(this.c),4;case 170:return this.xor8(this.d),4;case 171:return this.xor8(this.e),4;case 172:return this.xor8(this.h),4;case 173:return this.xor8(this.l),4;case 174:return this.xor8(this.read8(this.hl)),7;case 175:return this.xor8(this.a),4;case 176:return this.or8(this.b),4;case 177:return this.or8(this.c),4;case 178:return this.or8(this.d),4;case 179:return this.or8(this.e),4;case 180:return this.or8(this.h),4;case 181:return this.or8(this.l),4;case 182:return this.or8(this.read8(this.hl)),7;case 183:return this.or8(this.a),4;case 184:return this.cp8(this.b),4;case 185:return this.cp8(this.c),4;case 186:return this.cp8(this.d),4;case 187:return this.cp8(this.e),4;case 188:return this.cp8(this.h),4;case 189:return this.cp8(this.l),4;case 190:return this.cp8(this.read8(this.hl)),7;case 191:return this.cp8(this.a),4;case 192:return(this.f&e.FLAG_Z)===0?(this.pc=this.pop16(),11):5;case 193:return this.bc=this.pop16(),10;case 194:{let t=this.fetch16();return(this.f&e.FLAG_Z)===0&&(this.pc=t),10}case 195:return this.pc=this.fetch16(),10;case 196:{let t=this.fetch16();return(this.f&e.FLAG_Z)===0?(this.push16(this.pc),this.pc=t,17):10}case 197:return this.push16(this.bc),11;case 198:return this.add8(this.fetch8()),7;case 199:return this.push16(this.pc),this.pc=0,11;case 200:return(this.f&e.FLAG_Z)===0?5:(this.pc=this.pop16(),11);case 201:return this.pc=this.pop16(),10;case 202:{let t=this.fetch16();return(this.f&e.FLAG_Z)!==0&&(this.pc=t),10}case 203:return this.executeCBPrefix();case 204:{let t=this.fetch16();return(this.f&e.FLAG_Z)===0?10:(this.push16(this.pc),this.pc=t,17)}case 205:{let e=this.fetch16();return this.push16(this.pc),this.pc=e,17}case 206:return this.adc8(this.fetch8()),7;case 207:return this.push16(this.pc),this.pc=8,11;case 208:return(this.f&e.FLAG_C)===0?(this.pc=this.pop16(),11):5;case 209:return this.de=this.pop16(),10;case 210:{let t=this.fetch16();return(this.f&e.FLAG_C)===0&&(this.pc=t),10}case 211:{let e=this.fetch8();return this.bus.writeIO&&this.bus.writeIO(this.a<<8|e,this.a),11}case 212:{let t=this.fetch16();return(this.f&e.FLAG_C)===0?(this.push16(this.pc),this.pc=t,17):10}case 213:return this.push16(this.de),11;case 214:return this.sub8(this.fetch8()),7;case 215:return this.push16(this.pc),this.pc=16,11;case 216:return(this.f&e.FLAG_C)===0?5:(this.pc=this.pop16(),11);case 217:{let e=this.b;return this.b=this.bPrime,this.bPrime=e,e=this.c,this.c=this.cPrime,this.cPrime=e,e=this.d,this.d=this.dPrime,this.dPrime=e,e=this.e,this.e=this.ePrime,this.ePrime=e,e=this.h,this.h=this.hPrime,this.hPrime=e,e=this.l,this.l=this.lPrime,this.lPrime=e,4}case 218:{let t=this.fetch16();return(this.f&e.FLAG_C)!==0&&(this.pc=t),10}case 219:{let e=this.fetch8();return this.bus.readIO&&(this.a=this.bus.readIO(this.a<<8|e)&255),11}case 220:{let t=this.fetch16();return(this.f&e.FLAG_C)===0?10:(this.push16(this.pc),this.pc=t,17)}case 221:return this.executeIXIYPrefix(!0);case 222:return this.sbc8(this.fetch8()),7;case 223:return this.push16(this.pc),this.pc=24,11;case 224:return(this.f&e.FLAG_PV)===0?(this.pc=this.pop16(),11):5;case 225:return this.hl=this.pop16(),10;case 226:{let t=this.fetch16();return(this.f&e.FLAG_PV)===0&&(this.pc=t),10}case 227:{let e=this.read16(this.sp);return this.write16(this.sp,this.hl),this.hl=e,19}case 228:{let t=this.fetch16();return(this.f&e.FLAG_PV)===0?(this.push16(this.pc),this.pc=t,17):10}case 229:return this.push16(this.hl),11;case 230:return this.and8(this.fetch8()),7;case 231:return this.push16(this.pc),this.pc=32,11;case 232:return(this.f&e.FLAG_PV)===0?5:(this.pc=this.pop16(),11);case 233:return this.pc=this.hl,4;case 234:{let t=this.fetch16();return(this.f&e.FLAG_PV)!==0&&(this.pc=t),10}case 235:{let e=this.de;return this.de=this.hl,this.hl=e,4}case 236:{let t=this.fetch16();return(this.f&e.FLAG_PV)===0?10:(this.push16(this.pc),this.pc=t,17)}case 237:return this.executeEDPrefix();case 238:return this.xor8(this.fetch8()),7;case 239:return this.push16(this.pc),this.pc=40,11;case 240:return(this.f&e.FLAG_S)===0?(this.pc=this.pop16(),11):5;case 241:return this.af=this.pop16(),10;case 242:{let t=this.fetch16();return(this.f&e.FLAG_S)===0&&(this.pc=t),10}case 243:return this.iff1=!1,this.iff2=!1,4;case 244:{let t=this.fetch16();return(this.f&e.FLAG_S)===0?(this.push16(this.pc),this.pc=t,17):10}case 245:return this.push16(this.af),11;case 246:return this.or8(this.fetch8()),7;case 247:return this.push16(this.pc),this.pc=48,11;case 248:return(this.f&e.FLAG_S)===0?5:(this.pc=this.pop16(),11);case 249:return this.sp=this.hl,6;case 250:{let t=this.fetch16();return(this.f&e.FLAG_S)!==0&&(this.pc=t),10}case 251:return this.iff1=!0,this.iff2=!0,4;case 252:{let t=this.fetch16();return(this.f&e.FLAG_S)===0?10:(this.push16(this.pc),this.pc=t,17)}case 253:return this.executeIXIYPrefix(!1);case 254:return this.cp8(this.fetch8()),7;case 255:return this.push16(this.pc),this.pc=56,11;default:return 4}}inc8(t){let n=t+1&255;return this.f=this.f&e.FLAG_C|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(n&15?0:e.FLAG_H)|(t===127?e.FLAG_PV:0)|n&(e.FLAG_Y|e.FLAG_X),n}dec8(t){let n=t-1&255;return this.f=this.f&e.FLAG_C|e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(t&15?0:e.FLAG_H)|(t===128?e.FLAG_PV:0)|n&(e.FLAG_Y|e.FLAG_X),n}add8(t){let n=this.a+t,r=n&255,i=this.a^t^r;this.f=(r===0?e.FLAG_Z:0)|r&e.FLAG_S|(i&16?e.FLAG_H:0)|(i&128?e.FLAG_PV:0)|(n>255?e.FLAG_C:0)|r&(e.FLAG_Y|e.FLAG_X),this.a=r}adc8(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.a+t+n,i=r&255,a=this.a^t^i;this.f=(i===0?e.FLAG_Z:0)|i&e.FLAG_S|(a&16?e.FLAG_H:0)|(a&128?e.FLAG_PV:0)|(r>255?e.FLAG_C:0)|i&(e.FLAG_Y|e.FLAG_X),this.a=i}sub8(t){let n=this.a-t,r=n&255,i=this.a^t^r;this.f=e.FLAG_N|(r===0?e.FLAG_Z:0)|r&e.FLAG_S|(i&16?e.FLAG_H:0)|(i&128?e.FLAG_PV:0)|(n<0?e.FLAG_C:0)|r&(e.FLAG_Y|e.FLAG_X),this.a=r}sbc8(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.a-t-n,i=r&255,a=this.a^t^i;this.f=e.FLAG_N|(i===0?e.FLAG_Z:0)|i&e.FLAG_S|(a&16?e.FLAG_H:0)|(a&128?e.FLAG_PV:0)|(r<0?e.FLAG_C:0)|i&(e.FLAG_Y|e.FLAG_X),this.a=i}and8(t){this.a=this.a&t&255,this.f=e.FLAG_H|(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.parityTable[this.a]?e.FLAG_PV:0)|this.a&(e.FLAG_Y|e.FLAG_X)}xor8(t){this.a=(this.a^t)&255,this.f=(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.parityTable[this.a]?e.FLAG_PV:0)|this.a&(e.FLAG_Y|e.FLAG_X)}or8(t){this.a=(this.a|t)&255,this.f=(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.parityTable[this.a]?e.FLAG_PV:0)|this.a&(e.FLAG_Y|e.FLAG_X)}cp8(t){let n=this.a-t,r=n&255,i=this.a^t^r;this.f=e.FLAG_N|(r===0?e.FLAG_Z:0)|r&e.FLAG_S|(i&16?e.FLAG_H:0)|(i&128?e.FLAG_PV:0)|(n<0?e.FLAG_C:0)|t&(e.FLAG_Y|e.FLAG_X)}addHL(t){let n=this.hl,r=n+t,i=n^t^r;this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(i&4096?e.FLAG_H:0)|(r>65535?e.FLAG_C:0)|r>>8&255&(e.FLAG_Y|e.FLAG_X),this.hl=r&65535}daa(){let t=this.a,n=this.f,r=0,i=!1;((n&e.FLAG_H)!==0||(t&15)>9)&&(r|=6),((n&e.FLAG_C)!==0||t>153)&&(r|=96,i=!0),t=(n&e.FLAG_N)===0?t+r&255:t-r&255,n=n&e.FLAG_N|(t===0?e.FLAG_Z:0)|t&e.FLAG_S|(this.parityTable[t]?e.FLAG_PV:0)|(i?e.FLAG_C:0)|t&(e.FLAG_Y|e.FLAG_X),this.a=t,this.f=n}executeCBPrefix(){let t=this.fetch8(),n=t&7,r=t>>3&7,i=t>>6&3,a=this.getRegByIdx(n);if(i===0){switch(r){case 0:{let t=!!(a&128);a=(a<<1|!!t)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 1:{let t=!!(a&1);a=(a>>1|(t?128:0))&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 2:{let t=(this.f&e.FLAG_C)!==0,n=!!(a&128);a=(a<<1|!!t)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(n?e.FLAG_C:0);break}case 3:{let t=(this.f&e.FLAG_C)!==0,n=!!(a&1);a=(a>>1|(t?128:0))&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(n?e.FLAG_C:0);break}case 4:{let t=!!(a&128);a=a<<1&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 5:{let t=!!(a&1);a=(a>>1|a&128)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 6:{let t=!!(a&128);a=(a<<1|1)&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}case 7:{let t=!!(a&1);a=a>>1&255,this.f=(a===0?e.FLAG_Z:0)|a&e.FLAG_S|(this.parityTable[a]?e.FLAG_PV:0)|(t?e.FLAG_C:0);break}}return this.setRegByIdx(n,a),n===6?15:8}if(i===1){let t=!!(a&1<<r);return this.f=this.f&e.FLAG_C|e.FLAG_H|(t?0:e.FLAG_Z|e.FLAG_PV)|a&(e.FLAG_Y|e.FLAG_X),n===6?12:8}return i===2?(a&=~(1<<r),this.setRegByIdx(n,a&255),n===6?15:8):(a|=1<<r,this.setRegByIdx(n,a&255),n===6?15:8)}sbcHL(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.hl,i=r-t-n,a=i&65535,o=r^t^a;this.f=e.FLAG_N|(a===0?e.FLAG_Z:0)|a>>8&e.FLAG_S|(o&4096?e.FLAG_H:0)|(o&32768?e.FLAG_PV:0)|(i<0?e.FLAG_C:0),this.hl=a}adcHL(t){let n=(this.f&e.FLAG_C)===0?0:1,r=this.hl,i=r+t+n,a=i&65535,o=r^t^a;this.f=(a===0?e.FLAG_Z:0)|a>>8&e.FLAG_S|(o&4096?e.FLAG_H:0)|(o&32768?e.FLAG_PV:0)|(i>65535?e.FLAG_C:0),this.hl=a}executeEDPrefix(){switch(this.fetch8()){case 71:return this.i=this.a,9;case 79:return this.r=this.a,9;case 87:return this.a=this.i,this.f=this.f&e.FLAG_C|(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.iff2?e.FLAG_PV:0),9;case 95:return this.a=this.r,this.f=this.f&e.FLAG_C|(this.a===0?e.FLAG_Z:0)|this.a&e.FLAG_S|(this.iff2?e.FLAG_PV:0),9;case 67:{let e=this.fetch16();return this.write16(e,this.bc),20}case 83:{let e=this.fetch16();return this.write16(e,this.de),20}case 99:{let e=this.fetch16();return this.write16(e,this.hl),20}case 115:{let e=this.fetch16();return this.write16(e,this.sp),20}case 75:{let e=this.fetch16();return this.bc=this.read16(e),20}case 91:{let e=this.fetch16();return this.de=this.read16(e),20}case 107:{let e=this.fetch16();return this.hl=this.read16(e),20}case 123:{let e=this.fetch16();return this.sp=this.read16(e),20}case 66:return this.sbcHL(this.bc),15;case 82:return this.sbcHL(this.de),15;case 98:return this.sbcHL(this.hl),15;case 114:return this.sbcHL(this.sp),15;case 74:return this.adcHL(this.bc),15;case 90:return this.adcHL(this.de),15;case 106:return this.adcHL(this.hl),15;case 122:return this.adcHL(this.sp),15;case 68:case 84:case 100:case 116:case 76:case 92:case 108:case 124:{let e=this.a;return this.a=0,this.sub8(e),8}case 69:case 85:case 101:case 117:case 77:case 93:case 109:case 125:return this.pc=this.pop16(),this.iff1=this.iff2,14;case 160:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl+1&65535,this.de=this.de+1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),16}case 176:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl+1&65535,this.de=this.de+1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),this.bc===0?16:(this.pc=this.pc-2&65535,21)}case 168:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl-1&65535,this.de=this.de-1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),16}case 184:{let t=this.read8(this.hl);return this.write8(this.de,t),this.hl=this.hl-1&65535,this.de=this.de-1&65535,this.bc=this.bc-1&65535,this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_C)|(this.bc===0?0:e.FLAG_PV),this.bc===0?16:(this.pc=this.pc-2&65535,21)}case 161:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl+1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,16}case 177:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl+1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,this.bc!==0&&n!==0?(this.pc=this.pc-2&65535,21):16}case 169:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl-1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,16}case 185:{let t=this.read8(this.hl),n=this.a-t&255;return this.hl=this.hl-1&65535,this.bc=this.bc-1&65535,this.f=e.FLAG_N|(n===0?e.FLAG_Z:0)|n&e.FLAG_S|(this.bc===0?0:e.FLAG_PV)|this.f&e.FLAG_C,this.bc!==0&&n!==0?(this.pc=this.pc-2&65535,21):16}case 70:case 102:return this.im=0,8;case 86:case 118:return this.im=1,8;case 94:case 126:return this.im=2,8;default:return 8}}executeIXIYPrefix(t){let n=this.fetch8(),r=()=>t?this.ix:this.iy,i=e=>{t?this.ix=e&65535:this.iy=e&65535};if(n===33)return i(this.fetch16()),14;if(n===34)return this.write16(this.fetch16(),r()),20;if(n===42)return i(this.read16(this.fetch16())),20;if(n===35)return i(r()+1),10;if(n===43)return i(r()-1),10;if(n===225)return i(this.pop16()),14;if(n===229)return this.push16(r()),15;if(n===249)return this.sp=r(),10;if(n===227){let e=this.read16(this.sp);return this.write16(this.sp,r()),i(e),23}if(n===233)return this.pc=r(),8;if(n===9||n===25||n===41||n===57){let t=n===9?this.bc:n===25?this.de:n===41?r():this.sp,a=r(),o=a+t,s=a^t^o;return this.f=this.f&(e.FLAG_S|e.FLAG_Z|e.FLAG_PV)|(s&4096?e.FLAG_H:0)|(o>65535?e.FLAG_C:0),i(o),15}if(n===52){let e=this.fetchSigned8(),t=r()+e&65535,n=this.inc8(this.read8(t));return this.write8(t,n),23}if(n===53){let e=this.fetchSigned8(),t=r()+e&65535,n=this.dec8(this.read8(t));return this.write8(t,n),23}if(n===54){let e=this.fetchSigned8(),t=this.fetch8();return this.write8(r()+e&65535,t),19}if([70,78,86,94,102,110,126].includes(n)){let e=this.fetchSigned8(),t=this.read8(r()+e&65535),i=n-64>>3;return this.setRegByIdx(i,t),19}if([112,113,114,115,116,117,119].includes(n)){let e=this.fetchSigned8(),t=n&7;return this.write8(r()+e&65535,this.getRegByIdx(t)),19}if([134,142,150,158,166,174,182,190].includes(n)){let e=this.fetchSigned8(),t=this.read8(r()+e&65535);switch(n){case 134:this.add8(t);break;case 142:this.adc8(t);break;case 150:this.sub8(t);break;case 158:this.sbc8(t);break;case 166:this.and8(t);break;case 174:this.xor8(t);break;case 182:this.or8(t);break;case 190:this.cp8(t)}return 19}return this.executeOpcode(n)}getRegByIdx(e){switch(e){case 0:return this.b;case 1:return this.c;case 2:return this.d;case 3:return this.e;case 4:return this.h;case 5:return this.l;case 6:return this.read8(this.hl);case 7:return this.a;default:return 0}}setRegByIdx(e,t){switch(t&=255,e){case 0:this.b=t;break;case 1:this.c=t;break;case 2:this.d=t;break;case 3:this.e=t;break;case 4:this.h=t;break;case 5:this.l=t;break;case 6:this.write8(this.hl,t);break;case 7:this.a=t}}};let Mf=[1,2,3,4,5,6,7,8,9,10,11,13,14,15,12,0];var Nf=class{constructor(e=2){this.enabled=!0,this.slot=2,this.activeCpu=`6502`,this.z80Initialized=!1,this.memoryBus=null,this.slot=e,this.z80=new jf(this)}reset(){this.activeCpu=`6502`,this.z80Initialized=!1,this.z80.reset()}setMemoryBus(e){this.memoryBus=e}translateZ80Address(e){let t=e>>12&15,n=e&4095;return Mf[t]<<12|n}readByte(e){let t=this.translateZ80Address(e);return this.memoryBus?this.memoryBus.read(t)&255:255}writeByte(e,t){let n=this.translateZ80Address(e);if(n===(49152|this.slot<<8)){this.deactivateZ80();return}this.memoryBus&&this.memoryBus.write(n,t&255)}activateZ80(){this.activeCpu=`Z80`,this.z80Initialized||=(this.z80.reset(),!0)}deactivateZ80(){this.activeCpu=`6502`}stepZ80(){return this.activeCpu===`Z80`?this.z80.step():0}};let Pf=0,Ff=0,If=!1,Lf=`default`,Rf=!1,zf=16.6881,Bf=17030,Z=r.IDLE,Vf=0,Hf=0,Uf=`APPLE2EE`,Wf=0,Gf=!1,Kf=0,qf=!1,Jf=[],Yf=!1,Xf=null,Zf=0,Qf=r.IDLE,$f=null,ep=null,tp=null,np=null,rp=!1,ip=null,ap=null,op=e=>{qf=e},sp=()=>{b.VBLINV.isSet=!1,ec()},cp=()=>{b.VBLINV.isSet=!0},lp=()=>{let e={};for(let t in b)e[t]=b[t].isSet;return e},up=()=>Uf,dp=e=>{Si(e),Xp()},fp=e=>{xi(e),Xp()},pp=e=>{Rf=e,Xp()},mp=new Nf(2),Q={...o},hp=e=>{Q={...e},gp=!1,Xp()},gp=!1,_p=()=>{if(gp)return;gp=!0,nr();for(let e=1;e<=7;e++)Kr(e);Uf===`APPLE2P`?Q[3]!==`none`&&Q[3]!==`videoterm`&&(Q[3]=`videoterm`):Q[3]!==`none`&&Q[3]!==`aux`&&(Q[3]=`aux`),mp.enabled=!1,Wf=0;let e=e=>{Kr(e),mp.slot=e,mp.enabled=!0,mp.setMemoryBus({read:e=>k(e,!1),write:(e,t)=>A(e,t)}),Gr(e,(t,n=-1)=>(t>>8===192+e&&n>=0&&mp.activateZ80(),-1))};Q[1]===`ssc`&&bs(),Q[2]===`softcard`?e(2):Q[2]===`passport`?Dc(!0,2):Q[2]===`vera`&&(yd(!0,2),Wf=2),Q[3]===`videoterm`?hr():gr(),Mr(Q[3]===`aux`),Q[4]===`mockingboard`?Cd(!0,4):Q[4]===`mouse`?$s(!0,4):Q[4]===`vera`?(yd(!0,4),Wf=4):Q[4]===`softcard`&&e(4),Q[5]===`mouse`?$s(!0,5):Q[5]===`mockingboard`?Cd(!0,5):Q[5]===`softcard`&&e(5),Q[6]===`disk2`&&go(),Q[7]===`smartport`&&(!mp.enabled||cs())&&Fo(),Da()},vp=()=>{mp.reset(),w.reset(),is(),Be(),Rs(),Oc(),Wf!==0&&vd(),ys(),Q[4]===`mockingboard`&&Ud(4),Q[5]===`mockingboard`&&Ud(5)},yp=()=>{xi(0),Jr(),kr(Uf),_p();{let e=Ao(768,`
        ORG   $300
OVER    LDA   #$00
LOOPA   LDX   #$00
LOOPX   LDY   #$00
LOOPY   INY
        BNE   LOOPY
        INX
        BNE   LOOPX  ; do inner Y loop again, 256 times
        INC
        BNE   LOOPA  ; do inner X loop again, 256 times
        JMP   OVER   ; do outer loop forever
        RTS
`.split(`
`));T.set(e,768)}(!mp.enabled||cs())&&Fo(),bp(),Qo(1).filename===``&&(Fo(!1),(!mp.enabled||cs())&&setTimeout(()=>{Fo()},200))},bp=()=>{if(Qn(),xn(),k(49282),Ci(),vp(),Ut(!0),le()){ue(!1);let e=M.cycleCount,t=setInterval(()=>{M.cycleCount-e>1e3&&(ue(!0),clearInterval(t))},50)}},xp=e=>{Pf=e,zf=Pf===4?0:16.6881,Bf=17030*[.1,.5,1,2,3,4,24][Pf+2],Lp()},Sp=(e,t)=>{Xf=yf(!0),Zf=Pf,Qf=Z,$f=new Pn(C),tp=t,np=e;let n={index:2,hardDrive:!1,drive:1,filename:e.filename,status:``,motorRunning:!1,diskHasChanges:!1,isWriteProtected:!0,diskData:e.diskImage,lastAppleWriteTime:0,cloudData:null,writableFileHandle:null,lastLocalFileWriteTime:0};os(n,!0),os({index:0,hardDrive:!0,drive:1,filename:``,status:``,motorRunning:!1,diskHasChanges:!1,isWriteProtected:!0,diskData:new Uint8Array,lastAppleWriteTime:0,cloudData:null,writableFileHandle:null,lastLocalFileWriteTime:0},!0);let i=Nn();i.address=e.entryAddress,i.once=!0,i.hidden=!0;let a=new Pn;a.set(e.entryAddress,i),Kn(a),xp(4),Yf=!0,Rp(r.NEED_BOOT);let o=e.timeoutMs??15e3;ep=setTimeout(()=>{Yf&&(console.warn(`[Capture] Timed out after ${o}ms waiting for entry at $${e.entryAddress.toString(16).toUpperCase()}`),Cp(!0))},o)},Cp=(e=!1)=>{let t=null;if(!e){let e=hi();t={zeroPage:e},np?.captureMemory&&(t.memoryDump=_i()),rp?(t.capturedPC=M.PC,t.earlyLowMemory=ap??void 0,console.log(`[Capture] Late capture at PC=$${M.PC.toString(16).toUpperCase().padStart(4,`0`)}, captured ${e.length} bytes of zero page${t.memoryDump?` + ${t.memoryDump.length} bytes memory dump`:``}${t.earlyLowMemory?` + ${t.earlyLowMemory.length} bytes early low memory`:``}`)):console.log(`[Capture] Hit entry point, captured ${e.length} bytes of zero page${t.memoryDump?` + ${t.memoryDump.length} bytes memory dump`:``}`)}ep&&=(clearTimeout(ep),null),ip&&=(clearTimeout(ip),null),rp=!1,ap=null,Yf=!1,Xf&&=(xf(Xf,!1),null),$f&&=(Kn($f),null),xp(Zf),Z=Qf,Xp(),tp&&=(tp(t),null),np=null},wp=e=>{Lf=e},Tp=()=>Lf===`game`||Lf===`embed`,Ep=e=>{If=e,Xp()},Dp=(e,t)=>{e>>8==192?A(e,t):T[e]=t,e>=8192&&e<=24575&&Z===r.PAUSED&&li(oe(e)),Xp()},Op=(e,t=!0)=>{Uf=e,e===`APPLE2P`?Q[3]!==`none`&&Q[3]!==`videoterm`&&(Q[3]=`videoterm`):Q[3]!==`none`&&Q[3]!==`aux`&&(Q[3]=`aux`),gp=!1,kr(Uf),_p(),t&&bp(),Xp()},kp=e=>{(e===0||e===2||e===4)&&Wf!==e&&(Wf=e,gp=!1,Xp())},Ap=e=>{let t={...M},n=di(256),r=Ao(256,`
       JSR   $D82A
LOOP   JMP   LOOP
`.split(`
`));for(let t=0;t<e.length;t++)T[512+t]=e.charCodeAt(t);T[512+e.length]=0,T.set(r,256),T[184]=0,T[185]=2,M.Accum=e.charCodeAt(0),M.PC=256,setTimeout(()=>{fi(256,n),Si(t)},30)},jp=e=>{Ar(e),Xp()},Mp=null,Np=(e=!1)=>{Mp&&clearTimeout(Mp),e?Mp=setTimeout(()=>{Gf=!0,Mp=null},100):Gf=!0},Pp=()=>{Hn(),Z===r.IDLE&&(yp(),Z=r.PAUSED),qf||pf(),dr(qf?ff:null),Rp(r.PAUSED)},Fp=()=>{Hn(),Z===r.IDLE&&(yp(),Z=r.PAUSED),k(M.PC,!1)===32?(qf||pf(),dr(qf?ff:null),Ip()):Pp()},Ip=()=>{Hn(),Z===r.IDLE&&(yp(),Z=r.PAUSED),Wn(),Rp(r.RUNNING)},Lp=()=>{Jf=[{time:performance.now(),cycles:M.cycleCount}],Hf=performance.now()},Rp=(e,t=!0)=>{if(_p(),t&&Z===r.RUNNING&&e===r.PAUSED&&(Rf=!0),Z=e,Z===r.PAUSED){if(Yf){if(np?.waitForDiskIo&&!rp){rp=!0;let e=np.postEntryDelayMs??3e3;console.log(`[Capture] Hit entry $${np.entryAddress.toString(16).toUpperCase()}, resuming for ${e}ms to let disk I/O finish...`),ap=_i(),Kn(new Pn),Z=r.RUNNING,ip=setTimeout(()=>{ip=null,Yf&&(console.log(`[Capture] Post-entry delay elapsed, pausing to capture at PC=$${M.PC.toString(16).toUpperCase().padStart(4,`0`)}`),Rp(r.PAUSED))},e);return}Cp();return}Dn(),Kf&&=(clearInterval(Kf),0),as()}else Z===r.RUNNING&&(as(!0),Hn(),Of(),Kf||=setInterval(Ut,1e3));qf||pf(),Xp(),Lp(),Ff===0&&(Ff=1,tm())},zp=e=>{Vf=isNaN(e)||e<1?0:e},Bp=e=>{Z===r.IDLE?(Rp(r.NEED_BOOT),setTimeout(()=>{Rp(r.NEED_RESET),setTimeout(()=>{e()},200)},200)):e()},Vp=(e,t,n)=>{Bp(()=>{fi(e,t),n&&Ti(e)})},Hp=(e,t,n=e)=>{_p(),bp(),fi(e,t),Ti(n),Rp(r.RUNNING,!1)},Up=(e,t)=>{_p(),Br(),pi(e,t)},Wp=e=>{Bp(()=>{on(e)})},Gp=()=>Z===r.PAUSED?gi():new Uint8Array,Kp=()=>{let e=hi(),t=e[105]|e[106]<<8,n=e[107]|e[108]<<8,r=T.slice(t,n+1),i=r.length-1;r[i]=0;for(let e=0;e<i;e+=7){let t=r.slice(e,e+7),n=t[0];if(n===0)break;let i=t[1];if(!(n&128)&&i&128){let n=t[3]|t[4]<<8,i=t[2],a=T.slice(n,n+i);r[e+3]=r.length&255,r[e+4]=r.length>>8&255,r=new Uint8Array([...r,...a])}}return r},qp=()=>Z===r.IDLE?``:Mi(),Jp=!1,Yp=()=>(k(b.PB0.isSetAddr,!1),k(b.PB1.isSetAddr,!1),{addressGetTable:E,altChar:b.ALTCHARSET.isSet,basicMemory:Kp(),breakpoints:C,button0:b.PB0.isSet,button1:b.PB1.isSet,canGoBackward:Sf()>=0,canGoForward:Cf()>=0,c800Slot:Sr(),cout:k(57,!1)<<8|k(56,!1),cpuSpeed:Ff,extraRamSize:64*(yr+1),hires:ui(),iTempState:gf(),isDebugging:If,isTracing:qf,lores:ri(!0),machineName:Uf,memoryDump:Gp(),noDelayMode:!b.COLUMN80.isSet&&b.DHIRES.isSet&&Uf!==`APPLE2P`,prodosFloppy:qo(),ramWorksBank:wr(),runMode:Z,s6502:M,showDebugTab:Rf,slotConfig:Q,softSwitches:lp(),speedMode:Pf,stackString:qp(),textPage:ri(),timeTravelThumbnails:kf(),tracelog:Z===r.PAUSED?mf():[],veraSlot:Wf,zeroPage:hi()}),Xp=()=>{let e=Yp();am(e),Jp||(Jp=!0,ym(En()))},Zp=e=>{if(e)for(let t=0;t<e.length;t++)Cn(e[t]);else wn();e&&(e[0]<=49167||e[0]>=49232)&&Br(),Xp()},Qp=e=>{_n(e.mode,e.enabled),Br(),Xp()},$p=-1,em=()=>{if(Z===r.IDLE||Z===r.PAUSED)return;Z===r.NEED_BOOT?(yp(),Rp(r.RUNNING)):Z===r.NEED_RESET&&(bp(),Rp(r.RUNNING));let e=0,t=-1;for(Vf>0&&($p=M.cycleCount);;){let n=0;if(mp.activeCpu===`Z80`){let e=mp.stepZ80()||4;n=Math.max(1,Math.round(e/2)),M.cycleCount+=n}else n=dr(qf?ff:null);if(n<0)break;e+=n;let i=M.cycleCount%17030;if(i<4550)b.VBLINV.isSet&&sp();else{cp();let e=Math.floor((i-4550)/65);e!==t&&e<192&&(t=e,li(e))}if(Vf>0&&M.cycleCount-$p>=Vf){Vf=0,Rp(r.PAUSED);break}if(e>=Bf)break}Jf.length>120&&Jf.shift(),Jf.push({time:performance.now(),cycles:M.cycleCount});let n=Jf.length>1?(Jf[Jf.length-1].cycles-Jf[0].cycles)/(Jf[Jf.length-1].time-Jf[0].time):0;Ff=n<1e4?Math.round(n/10)/100:Math.round(n/100)/10,tt(),Jt(),Xp(),Gf&&(Gf=!1,wf())},tm=()=>{em(),Hf+=zf;let e=performance.now(),t=Hf-e;t<0&&(Hf=e,t=0),t=Z===r.PAUSED?20:Math.max(1,t),setTimeout(tm,t)},$=(e,t)=>{try{self.postMessage({msg:e,payload:t})}catch(e){console.error(`worker2main: doPostMessage error: ${e}`)}},nm=(e,t)=>{t===0?$(i.VERA_FRAME,{dcVideo:t}):$(i.VERA_FRAME,{fb:e,dcVideo:t})},rm=e=>{$(i.VERA_PSG_WRITE,e)},im=e=>{$(i.VERA_PCM_WRITE,e)},am=e=>{$(i.MACHINE_STATE,e)},om=e=>{$(i.CLICK,e)},sm=e=>{$(i.DRIVE_PROPS,e)},cm=e=>{$(i.DRIVE_SOUND,e)},lm=e=>{$(i.GET_MEMORY_RESPONSE,e)},um=e=>{$(i.SAVE_STATE,e)},dm=e=>{$(i.RUMBLE,e)},fm=e=>{$(i.HELP_TEXT,e)},pm=e=>{$(i.ENHANCED_MIDI,e)},mm=e=>{$(i.SHOW_APPLE_MOUSE,e)},hm=e=>{$(i.MBOARD_SOUND,e)},gm=e=>{$(i.COMM_DATA,e)},_m=e=>{$(i.MIDI_DATA,e)},vm=e=>{$(i.REQUEST_THUMBNAIL,e)},ym=e=>{$(i.SOFTSWITCH_DESCRIPTIONS,e)},bm=e=>{$(i.INSTRUCTIONS,e)},xm=e=>{$(i.SERIAL_CONFIG_CHANGE,e)},Sm=e=>{$(i.CAPTURE_BOOT_STATE_RESPONSE,e)};typeof self<`u`&&(self.onmessage=e=>{if(!(!e.data||typeof e.data!=`object`)&&`msg`in e.data)switch(e.data.msg){case a.RUN_MODE:Rp(e.data.payload);break;case a.CYCLES_TO_RUN:zp(e.data.payload);break;case a.STATE6502:dp(e.data.payload);break;case a.DEBUG:Ep(e.data.payload);break;case a.APP_MODE:wp(e.data.payload);break;case a.SHOW_DEBUG_TAB:pp(e.data.payload);break;case a.BREAKPOINTS:Kn(e.data.payload);break;case a.STEP_INTO:Pp();break;case a.STEP_OVER:Fp();break;case a.STEP_OUT:Ip();break;case a.BASIC_STEP:Gn();break;case a.SPEED:xp(e.data.payload);break;case a.TIME_TRAVEL_STEP:e.data.payload===`FORWARD`?Ef():Tf();break;case a.TIME_TRAVEL_INDEX:Df(e.data.payload);break;case a.TIME_TRAVEL_SNAPSHOT:Np();break;case a.THUMBNAIL_IMAGE:Af(e.data.payload);break;case a.RESTORE_STATE:xf(e.data.payload,!0);break;case a.KEYBOARD_STATE:qt(e.data.payload);break;case a.KEYPRESS:an(e.data.payload);break;case a.KEYRELEASE:Xt();break;case a.MOUSEEVENT:tc(e.data.payload);break;case a.PASTE_TEXT:Wp(e.data.payload);break;case a.APPLE_PRESS:Ve(!0,e.data.payload);break;case a.APPLE_RELEASE:Ve(!1,e.data.payload);break;case a.GET_MEMORY:lm(_i());break;case a.GET_SAVE_STATE:um(yf(!0));break;case a.GET_SAVE_STATE_SNAPSHOTS:um(bf());break;case a.DRIVE_PROPS:{let t=e.data.payload;ss(t);break}case a.DRIVE_NEW_DATA:{let t=e.data.payload;os(t);break}case a.GAMEPAD:Ye(e.data.payload);break;case a.SET_BINARY_BLOCK:{let t=e.data.payload;Vp(t.address,t.data,t.run);break}case a.RUN_BINARY:{let t=e.data.payload;Hp(t.address,t.data,t.entryAddress);break}case a.LOAD_BINARY:{let t=e.data.payload;Up(t.address,t.data);break}case a.SET_CYCLECOUNT:fp(e.data.payload);break;case a.SET_MEMORY:{let t=e.data.payload;Dp(t.address,t.value);break}case a.COMM_DATA:vs(e.data.payload);break;case a.MIDI_DATA:Ec(e.data.payload);break;case a.RAMWORKS:jp(e.data.payload);break;case a.MACHINE_NAME:Op(e.data.payload);break;case a.VERA_SLOT:kp(e.data.payload);break;case a.SLOT_CONFIG:hp(e.data.payload);break;case a.REVERSE_YAXIS:He(e.data.payload);break;case a.SOFTSWITCHES:Zp(e.data.payload);break;case a.VIDEO7_OVERRIDE:Qp(e.data.payload);break;case a.SIRIUS_JOYPORT:ue(e.data.payload);break;case a.EXECUTE_BASIC_COMMAND:{let t=e.data.payload;Ap(t);break}case a.TRACING:op(e.data.payload);break;case a.TRACE_SETTINGS:uf(e.data.payload);break;case a.CAPTURE_BOOT_STATE:{let t=e.data.payload;Sp(t,e=>{Sm(e)});break}case a.PRODOS_FLOPPY:Ko(e.data.payload);break;default:console.error(`worker2main: unhandled msg: ${JSON.stringify(e.data)}`)}})})();
//# sourceMappingURL=worker2main-DTlPdNjh.js.map