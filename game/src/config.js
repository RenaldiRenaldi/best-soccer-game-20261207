export const VIEW = { width:1280, height:800 };
export const FIELD = { width:1000, height:480, goalTop:155, goalBottom:325, box:235 };
export const COLORS = { orange:'#FF7A1A', teal:'#32C9C1', sand:'#E8C47A', purple:'#7B2FBE', ink:'#281544', chalk:'#FFF4DA' };
export const RIVALS = [
  { name:'STREET KINGS', style:'BALANCED', speed:102, pressure:0.46, counter:0.9, names:['RAKA','BOMO'], numbers:[9,4] },
  { name:'HARBOUR HAWKS', style:'FAST PRESSERS', speed:123, pressure:0.68, counter:0.8, names:['NURI','TARI'], numbers:[8,3] },
  { name:'MIDNIGHT WOLVES', style:'DEFENCE + LETHAL COUNTERS', speed:110, pressure:0.52, counter:1.2, names:['JATI','SORA'], numbers:[10,6] }
];
export const STEP = 1/60;
export const MATCH_SECONDS = 90;
export const WIN_GOALS = 5;
export const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
export const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
