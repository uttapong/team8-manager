
const T = {
  bgBase:'#0D0F1A', bgSurface:'#151827', bgElevated:'#1E2235', bgOverlay:'#252A3D', bgInput:'#181C2E',
  accent:'#108AB1', accentGlow:'#4BAED4', accentAlpha:'rgba(16,138,177,0.15)', accentBorder:'rgba(16,138,177,0.4)',
  sport:'#FFD167', sportAlpha:'rgba(255,209,103,0.12)',
  warm:'#F78C6A', warmAlpha:'rgba(247,140,106,0.12)',
  teal:'#06D7A0', tealAlpha:'rgba(6,215,160,0.12)',
  danger:'#F04770', dangerAlpha:'rgba(240,71,112,0.12)',
  textPrimary:'#F0F4FF', textSecondary:'#8B92A5', textMuted:'#4A5168', textInverse:'#0D0F1A',
  border:'#252A3D', borderStrong:'#353B52',
};

const ICONS = {
  home:<><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  users:<><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
  shuffle:<><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="4" y1="4" x2="9" y2="9"/></>,
  grid:<><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  dollar:<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></>,
  back:<><path d="M19 12H5M12 5l-7 7 7 7"/></>,
  plus:<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
  check:<polyline points="20 6 9 17 4 12"/>,
  bell:<><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
  edit:<><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
  send:<><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  location:<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  clock:<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  line:<><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M12 6C8.69 6 6 8.24 6 11c0 1.7.9 3.2 2.3 4.2l-.3 2.1 2.2-1.2C11 16.4 11.5 16.5 12 16.5c3.31 0 6-2.24 6-5s-2.69-5-6-5z" fill="currentColor" stroke="none"/></>,
  phone:<><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></>,
  chevron:<polyline points="9 18 15 12 9 6"/>,
  zap:<><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
  trophy:<><path d="M6 9H4.5a2.5 2.5 0 010-5H6"/><path d="M18 9h1.5a2.5 2.5 0 000-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0012 0V2z"/></>,
  bar:<><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
  qr:<><rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><path d="M21 16h-3v3"/><path d="M21 21v.01"/><path d="M12 7v3"/><path d="M12 16v5"/><path d="M12 3v.01"/><path d="M7 12h3"/><path d="M16 12h-1"/></>,
  x:<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  alert:<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
  flag:<><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></>,
  award:<><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></>,
  eye:<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
  eyeOff:<><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>,
  refresh:<><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></>,
  settings:<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></>,
};

const Icon = ({ name, size=22, color=T.textSecondary, strokeWidth=1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {ICONS[name]}
  </svg>
);

const StatusBar = () => (
  <div style={{ height:44, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', color:T.textPrimary, flexShrink:0 }}>
    <span style={{ fontSize:13, fontWeight:700, fontFamily:'Space Grotesk' }}>9:41</span>
    <div style={{ width:120, height:12, background:'#000', borderRadius:'0 0 10px 10px', position:'absolute', top:0, left:'50%', transform:'translateX(-50%)' }}></div>
    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
      <svg width="17" height="12" viewBox="0 0 17 12" fill={T.textPrimary}><rect x="0" y="3" width="3" height="9" rx="1"/><rect x="4.5" y="2" width="3" height="10" rx="1"/><rect x="9" y="0" width="3" height="12" rx="1"/><rect x="13.5" y="1" width="3" height="11" rx="1" opacity=".3"/></svg>
      <div style={{ width:25, height:12, border:`1.5px solid ${T.textPrimary}`, borderRadius:3, padding:1.5, display:'flex', alignItems:'center' }}>
        <div style={{ width:'75%', height:'100%', background:T.textPrimary, borderRadius:1.5 }}></div>
      </div>
    </div>
  </div>
);

const Avatar = ({ initials, gradient='135deg,#108AB1,#073A4B', size=40 }) => (
  <div style={{ width:size, height:size, borderRadius:'50%', background:`linear-gradient(${gradient})`,
    display:'flex', alignItems:'center', justifyContent:'center', color:'#fff',
    fontWeight:700, fontSize:size*0.32, fontFamily:'Space Grotesk', flexShrink:0 }}>
    {initials}
  </div>
);

const Badge = ({ label, variant='blue' }) => {
  const s = {
    blue:  { bg:'rgba(16,138,177,0.15)',  color:'#4BAED4', border:'rgba(16,138,177,0.3)' },
    sport: { bg:'rgba(255,209,103,0.15)', color:'#FFD167', border:'rgba(255,209,103,0.3)' },
    amber: { bg:'rgba(247,140,106,0.15)', color:'#F78C6A', border:'rgba(247,140,106,0.3)' },
    teal:  { bg:'rgba(6,215,160,0.12)',   color:'#06D7A0', border:'rgba(6,215,160,0.25)' },
    danger:{ bg:'rgba(240,71,112,0.12)',  color:'#F04770', border:'rgba(240,71,112,0.25)' },
    gray:  { bg:'rgba(74,81,104,0.25)',   color:'#8B92A5', border:'transparent' },
    live:  { bg:'#F04770',               color:'#fff',    border:'transparent' },
  }[variant] || {};
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:4, padding:'3px 8px',
      borderRadius:9999, fontSize:10, fontWeight:700, letterSpacing:'0.04em',
      background:s.bg, color:s.color, border:`1px solid ${s.border}`, whiteSpace:'nowrap' }}>
      {variant==='live' && <span style={{ width:5, height:5, borderRadius:'50%', background:'#fff', animation:'pulse 1s infinite' }}></span>}
      {label}
    </span>
  );
};

const BottomNav = ({ active, onTab }) => {
  const tabs = [
    { id:'dashboard', icon:'home',    label:'วันนี้' },
    { id:'roster',    icon:'users',   label:'ลงชื่อ' },
    { id:'match',     icon:'shuffle', label:'จัดคู่' },
    { id:'courts',    icon:'grid',    label:'สนาม' },
    { id:'payment',   icon:'dollar',  label:'การเงิน' },
  ];
  return (
    <div style={{ position:'absolute', bottom:0, left:0, right:0, height:80,
      background:'rgba(13,15,26,0.97)', backdropFilter:'blur(20px)',
      borderTop:`1px solid ${T.border}`, display:'flex', alignItems:'center',
      justifyContent:'space-around', paddingBottom:12, zIndex:50, flexShrink:0 }}>
      {tabs.map(t => {
        const on = t.id === active;
        return (
          <button key={t.id} onClick={() => onTab(t.id)}
            style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3,
              padding:'6px 10px', background:'none', border:'none', cursor:'pointer', transition:'all 0.15s' }}>
            <Icon name={t.icon} size={21} color={on ? T.sport : T.textMuted} strokeWidth={on?2.2:1.8} />
            <span style={{ fontSize:9, fontWeight:on?700:500, color:on?T.sport:T.textMuted, letterSpacing:'0.02em' }}>{t.label}</span>
            {on && <div style={{ width:16, height:2, borderRadius:1, background:T.sport }}></div>}
          </button>
        );
      })}
    </div>
  );
};

const TopBar = ({ title, onBack, right }) => (
  <div style={{ height:52, display:'flex', alignItems:'center', justifyContent:'space-between',
    padding:'0 16px', position:'relative', flexShrink:0 }}>
    {onBack
      ? <button onClick={onBack} style={{ width:40, height:40, borderRadius:12, background:T.bgElevated,
          border:`1px solid ${T.border}`, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <Icon name="back" size={18} color={T.textSecondary} />
        </button>
      : <div style={{ width:40 }}></div>}
    <span style={{ position:'absolute', left:'50%', transform:'translateX(-50%)', fontFamily:'Space Grotesk', fontSize:16, fontWeight:700, color:T.textPrimary }}>{title}</span>
    <div style={{ width:40, display:'flex', justifyContent:'flex-end' }}>{right}</div>
  </div>
);

const Divider = () => <div style={{ height:1, background:T.border, margin:'0 0' }}></div>;

// Shared player data
const PLAYERS = [
  { id:1,  name:'สมชาย ใจดี',    nick:'สม',  init:'สม',  elo:1842, level:'A', grad:'135deg,#108AB1,#073A4B', status:'checkin',  paid:false, pos:'D' },
  { id:2,  name:'อนันต์ มั่นคง', nick:'อน',  init:'อน',  elo:1780, level:'A', grad:'135deg,#F78C6A,#D4623A', status:'checkin',  paid:true,  pos:'S' },
  { id:3,  name:'พิชัย รักดี',   nick:'พช',  init:'พช',  elo:1650, level:'B', grad:'135deg,#38BDF8,#0284C7', status:'booked',   paid:false, pos:'D' },
  { id:4,  name:'กมล สุขใจ',     nick:'กม',  init:'กม',  elo:1620, level:'B', grad:'135deg,#FFD167,#E8B840', status:'checkin',  paid:true,  pos:'M' },
  { id:5,  name:'วิชัย ชนะเลิศ', nick:'วช',  init:'วช',  elo:1590, level:'B', grad:'135deg,#F59E0B,#D97706', status:'booked',   paid:false, pos:'S' },
  { id:6,  name:'ณัฐพล เก่งกีฬา',nick:'ณพ', init:'ณพ',  elo:1540, level:'C', grad:'135deg,#EC4899,#BE185D', status:'checkin',  paid:false, pos:'D' },
  { id:7,  name:'ประยุทธ์ เร็วดี',nick:'ปย', init:'ปย',  elo:1510, level:'C', grad:'135deg,#8B5CF6,#6D28D9', status:'playing',  paid:true,  pos:'D' },
  { id:8,  name:'สุรศักดิ์ แกร่ง',nick:'สร', init:'สร',  elo:1480, level:'C', grad:'135deg,#06D7A0,#047857', status:'playing',  paid:true,  pos:'S' },
  { id:9,  name:'มานพ ทำดี',     nick:'มน',  init:'มน',  elo:1420, level:'C', grad:'135deg,#EF4444,#B91C1C', status:'booked',   paid:false, pos:'D' },
  { id:10, name:'ธนกร รวยแน่',   nick:'ธก',  init:'ธก',  elo:1380, level:'D', grad:'135deg,#F97316,#C2410C', status:'noshow',   paid:false, pos:'M' },
  { id:11, name:'ชาติชาย เอาชนะ',nick:'ชช', init:'ชช',  elo:1340, level:'D', grad:'135deg,#14B8A6,#0F766E', status:'checkin',  paid:false, pos:'D' },
  { id:12, name:'บุญมา ทนทาน',   nick:'บม',  init:'บม',  elo:1290, level:'D', grad:'135deg,#A78BFA,#7C3AED', status:'playing',  paid:true,  pos:'S' },
];

const COURTS = [
  { id:1, label:'คอร์ท 1', players:[PLAYERS[6], PLAYERS[7], PLAYERS[11], null], startTime:'09:15', elapsed:18 },
  { id:2, label:'คอร์ท 2', players:[PLAYERS[1], PLAYERS[3], PLAYERS[0], PLAYERS[5]], startTime:'09:20', elapsed:13 },
  { id:3, label:'คอร์ท 3', players:[], startTime:null, elapsed:0 },
  { id:4, label:'คอร์ท 4', players:[PLAYERS[4], PLAYERS[8], null, null], startTime:'09:25', elapsed:8 },
];

Object.assign(window, {
  T, Icon, StatusBar, Avatar, Badge, BottomNav, TopBar, Divider, PLAYERS, COURTS,
});
