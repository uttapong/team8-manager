
/* ── Login Screen ── */
const LoginScreen = ({ onLogin }) => (
  <div style={{ height:'100%', background:T.bgBase, display:'flex', flexDirection:'column' }}>
    <StatusBar />
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 32px', textAlign:'center' }}>
      <div style={{ width:84, height:84, background:'linear-gradient(135deg,#FFD167,#E8B840)',
        borderRadius:28, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:24,
        boxShadow:'0 0 40px rgba(255,209,103,0.4)' }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="17" stroke="#0D0F1A" strokeWidth="2.5"/>
          <path d="M15 30 L24 11 L33 30" stroke="#0D0F1A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="17.5" y1="23" x2="30.5" y2="23" stroke="#0D0F1A" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M19 38 L29 38 M24 38 L24 43" stroke="#0D0F1A" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </div>
      <div style={{ fontFamily:'Space Grotesk', fontSize:11, fontWeight:700, color:T.sport,
        letterSpacing:'0.18em', textTransform:'uppercase', marginBottom:4 }}>TEAM8 FOR</div>
      <div style={{ fontFamily:'Space Grotesk', fontSize:40, fontWeight:800, color:T.textPrimary,
        letterSpacing:'-0.04em', marginBottom:10 }}>Manager</div>
      <div style={{ fontSize:14, color:T.textSecondary, lineHeight:1.7, maxWidth:240 }}>
        จัดก๊วนแบด · จัดคู่ด้วย AI<br/>ติดตามผล · แจ้งเตือนผ่าน LINE OA
      </div>
    </div>
    <div style={{ padding:'0 24px 48px', display:'flex', flexDirection:'column', gap:12 }}>
      <button onClick={onLogin}
        style={{ height:54, background:'#06C755', border:'none', borderRadius:14,
          display:'flex', alignItems:'center', justifyContent:'center', gap:10, cursor:'pointer',
          fontFamily:'Plus Jakarta Sans', fontSize:16, fontWeight:700, color:'#fff',
          boxShadow:'0 4px 20px rgba(6,199,85,0.35)' }}>
        <Icon name="line" size={22} color="#fff" />เข้าสู่ระบบด้วย LINE
      </button>
      <button onClick={onLogin}
        style={{ height:54, background:T.bgElevated, border:`1px solid ${T.border}`,
          borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', gap:10, cursor:'pointer',
          fontFamily:'Plus Jakarta Sans', fontSize:16, fontWeight:600, color:T.textPrimary }}>
        <Icon name="phone" size={20} color={T.textSecondary} />เข้าสู่ระบบด้วยเบอร์โทร
      </button>
      <div style={{ textAlign:'center', fontSize:11, color:T.textMuted, marginTop:4 }}>
        สำหรับผู้จัดก๊วน (Manager) เท่านั้น
      </div>
    </div>
  </div>
);

/* ── Create Session Modal ── */
const CreateSessionModal = ({ onClose, onCreated }) => {
  const { useState } = React;
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ date:'27/04/2568', time:'09:00', endTime:'12:00', venue:'สนามกีฬาลาดพร้าว', courts:4, cap:16, courtCost:800, shuttleCost:20 });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const InputRow = ({ label, value, onChange, type='text', unit }) => (
    <div style={{ marginBottom:12 }}>
      <div style={{ fontSize:11, fontWeight:600, color:T.textSecondary, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:6 }}>{label}</div>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <input type={type} value={value} onChange={e=>onChange(e.target.value)}
          style={{ flex:1, height:44, background:T.bgInput, border:`1px solid ${T.border}`, borderRadius:10,
            padding:'0 14px', color:T.textPrimary, fontFamily:'Plus Jakarta Sans', fontSize:14, outline:'none' }} />
        {unit && <span style={{ fontSize:13, color:T.textSecondary, whiteSpace:'nowrap' }}>{unit}</span>}
      </div>
    </div>
  );

  const steps = [
    { title:'เวลา & สถานที่', content: (
      <div>
        <InputRow label="วันที่" value={form.date} onChange={v=>set('date',v)} />
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
          <InputRow label="เวลาเริ่ม" value={form.time} onChange={v=>set('time',v)} />
          <InputRow label="เวลาสิ้นสุด" value={form.endTime} onChange={v=>set('endTime',v)} />
        </div>
        <InputRow label="สถานที่" value={form.venue} onChange={v=>set('venue',v)} />
        <div style={{ marginBottom:12 }}>
          <div style={{ fontSize:11, fontWeight:600, color:T.textSecondary, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>จำนวนคอร์ท</div>
          <div style={{ display:'flex', gap:8 }}>
            {[2,3,4,5,6].map(n=>(
              <button key={n} onClick={()=>set('courts',n)}
                style={{ flex:1, height:40, borderRadius:10, border:`1px solid ${form.courts===n?T.sport:T.border}`,
                  background:form.courts===n?T.sportAlpha:'transparent', color:form.courts===n?T.sport:T.textSecondary,
                  fontWeight:700, fontSize:14, cursor:'pointer' }}>{n}</button>
            ))}
          </div>
        </div>
      </div>
    )},
    { title:'ผู้เล่น & ค่าใช้จ่าย', content: (
      <div>
        <div style={{ marginBottom:12 }}>
          <div style={{ fontSize:11, fontWeight:600, color:T.textSecondary, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>จำนวนผู้เล่นสูงสุด</div>
          <div style={{ display:'flex', gap:8 }}>
            {[8,12,16,20,24].map(n=>(
              <button key={n} onClick={()=>set('cap',n)}
                style={{ flex:1, height:40, borderRadius:10, border:`1px solid ${form.cap===n?T.sport:T.border}`,
                  background:form.cap===n?T.sportAlpha:'transparent', color:form.cap===n?T.sport:T.textSecondary,
                  fontWeight:700, fontSize:13, cursor:'pointer' }}>{n}</button>
            ))}
          </div>
        </div>
        <InputRow label="ค่าสนาม (บาท/วัน)" value={form.courtCost} onChange={v=>set('courtCost',v)} type="number" />
        <InputRow label="ค่าลูกขนไก่ (บาท/ลูก)" value={form.shuttleCost} onChange={v=>set('shuttleCost',v)} type="number" />
        {/* Summary */}
        <div style={{ background:T.bgOverlay, borderRadius:12, padding:14, marginTop:4 }}>
          <div style={{ fontSize:12, fontWeight:600, color:T.textSecondary, marginBottom:10 }}>สรุปประมาณการ</div>
          {[
            [`คอร์ท ${form.courts} สนาม`, `${form.courts} × ฿${Math.round(form.courtCost/form.courts)}/สนาม`],
            [`ลูกขนไก่`, `≈ ${form.courts*3} ลูก × ฿${form.shuttleCost}`],
            [`ต้นทุนรวม`, `฿${parseInt(form.courtCost)+form.courts*3*parseInt(form.shuttleCost)}`],
            [`ต่อหัว (${form.cap} คน)`, `฿${Math.round((parseInt(form.courtCost)+form.courts*3*parseInt(form.shuttleCost))/form.cap)}/คน`],
          ].map(([l,v])=>(
            <div key={l} style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
              <span style={{ fontSize:12, color:T.textSecondary }}>{l}</span>
              <span style={{ fontSize:12, fontWeight:600, color:T.textPrimary, fontFamily:'JetBrains Mono' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    )},
    { title:'เผยแพร่', content: (
      <div style={{ textAlign:'center' }}>
        <div style={{ width:72, height:72, borderRadius:20, background:'rgba(6,215,160,0.12)',
          border:'2px solid #06D7A0', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', boxShadow:'0 0 30px rgba(6,215,160,0.2)' }}>
          <Icon name="check" size={36} color="#06D7A0" strokeWidth={2.5} />
        </div>
        <div style={{ fontFamily:'Space Grotesk', fontSize:20, fontWeight:800, color:T.textPrimary, marginBottom:8 }}>พร้อมเผยแพร่!</div>
        <div style={{ fontSize:13, color:T.textSecondary, lineHeight:1.7, marginBottom:20 }}>
          {form.venue}<br/>{form.date} · {form.time} – {form.endTime}<br/>
          {form.courts} คอร์ท · รับ {form.cap} คน
        </div>
        <div style={{ background:T.bgOverlay, borderRadius:12, padding:14, textAlign:'left', marginBottom:16 }}>
          <div style={{ fontSize:12, fontWeight:600, color:T.textSecondary, marginBottom:8 }}>แจ้งเตือนผ่าน</div>
          <label style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer', marginBottom:8 }}>
            <input type="checkbox" defaultChecked style={{ accentColor:'#06C755' }} />
            <span style={{ fontSize:13, color:T.textPrimary }}>LINE OA Broadcast</span>
          </label>
          <label style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}>
            <input type="checkbox" defaultChecked style={{ accentColor:T.accent }} />
            <span style={{ fontSize:13, color:T.textPrimary }}>แชร์ลิงก์ + QR Code</span>
          </label>
        </div>
      </div>
    )},
  ];

  return (
    <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.7)', zIndex:200, display:'flex', alignItems:'flex-end' }}>
      <div style={{ width:'100%', background:T.bgSurface, borderRadius:'20px 20px 0 0', maxHeight:'90%', overflow:'auto' }}>
        <div style={{ height:4, width:40, background:T.border, borderRadius:2, margin:'12px auto' }}></div>
        <div style={{ padding:'0 20px 20px' }}>
          {/* Steps */}
          <div style={{ display:'flex', gap:6, marginBottom:20 }}>
            {steps.map((s,i)=>(
              <div key={i} style={{ flex:1, height:3, borderRadius:9999, background:i<=step?T.sport:T.border, transition:'all 0.3s' }}></div>
            ))}
          </div>
          <div style={{ fontFamily:'Space Grotesk', fontSize:18, fontWeight:700, color:T.textPrimary, marginBottom:16 }}>
            {steps[step].title}
          </div>
          {steps[step].content}
          <div style={{ display:'flex', gap:10, marginTop:8 }}>
            {step > 0 && <button onClick={()=>setStep(s=>s-1)}
              style={{ flex:1, height:48, background:T.bgElevated, border:`1px solid ${T.border}`, borderRadius:12,
                color:T.textSecondary, fontWeight:600, cursor:'pointer', fontSize:14 }}>ย้อนกลับ</button>}
            <button onClick={()=>{ if(step<steps.length-1) setStep(s=>s+1); else onCreated(); }}
              style={{ flex:2, height:48, background: step===steps.length-1?'#06D7A0':T.accent, border:'none', borderRadius:12,
                color:'#fff', fontWeight:700, cursor:'pointer', fontSize:14,
                boxShadow:`0 4px 16px ${step===steps.length-1?'rgba(6,215,160,0.3)':'rgba(16,138,177,0.3)'}` }}>
              {step===steps.length-1?'เผยแพร่เซสชัน':'ถัดไป'}
            </button>
          </div>
          <button onClick={onClose} style={{ width:'100%', marginTop:8, height:40, background:'none', border:'none',
            color:T.textMuted, cursor:'pointer', fontSize:13 }}>ยกเลิก</button>
        </div>
      </div>
    </div>
  );
};

/* ── Dashboard Screen ── */
const DashboardScreen = ({ onCreateSession }) => {
  const { useState } = React;
  const [showCreate, setShowCreate] = useState(false);
  const [created, setCreated] = useState(false);

  const checkedIn = PLAYERS.filter(p=>p.status==='checkin').length;
  const playing   = PLAYERS.filter(p=>p.status==='playing').length;
  const booked    = PLAYERS.filter(p=>p.status==='booked').length;
  const total     = PLAYERS.length;

  return (
    <div style={{ height:'100%', background:T.bgBase, display:'flex', flexDirection:'column' }}>
      <StatusBar />
      {/* Header */}
      <div style={{ padding:'4px 20px 12px', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0 }}>
        <div>
          <div style={{ fontSize:11, color:T.textSecondary, marginBottom:2 }}>อาทิตย์ 27 เมษายน 2568</div>
          <div style={{ fontFamily:'Space Grotesk', fontSize:20, fontWeight:700, color:T.textPrimary, letterSpacing:'-0.02em' }}>
            ก๊วนแบด Thunder Shuttle
          </div>
        </div>
        <button style={{ width:40, height:40, borderRadius:12, background:T.bgElevated, border:`1px solid ${T.border}`,
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative' }}>
          <Icon name="bell" size={19} color={T.textSecondary} />
          <div style={{ position:'absolute', top:8, right:8, width:8, height:8, borderRadius:'50%', background:T.warm, border:`2px solid ${T.bgBase}` }}></div>
        </button>
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'0 20px 16px' }}>
        {/* Session card */}
        <div style={{ background:'linear-gradient(135deg,#131526,#1A1E35)', border:`1px solid rgba(255,209,103,0.2)`,
          borderRadius:20, padding:18, marginBottom:16, boxShadow:'0 0 30px rgba(255,209,103,0.08)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                <Badge label="LIVE" variant="live" />
                <span style={{ fontSize:11, color:T.textMuted }}>เซสชันกำลังดำเนิน</span>
              </div>
              <div style={{ fontFamily:'Space Grotesk', fontSize:22, fontWeight:700, color:T.textPrimary }}>09:00 – 12:00</div>
              <div style={{ fontSize:12, color:T.textSecondary, marginTop:2, display:'flex', alignItems:'center', gap:4 }}>
                <Icon name="location" size={11} color={T.textMuted} />สนามกีฬาลาดพร้าว · 4 คอร์ท
              </div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontFamily:'Space Grotesk', fontSize:28, fontWeight:800, color:T.sport }}>{total}</div>
              <div style={{ fontSize:10, color:T.textMuted }}>/ 16 คน</div>
            </div>
          </div>
          {/* Progress */}
          <div style={{ height:6, background:'rgba(255,255,255,0.08)', borderRadius:9999, marginBottom:12, overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${(total/16)*100}%`, background:`linear-gradient(90deg,${T.accent},${T.sport})`, borderRadius:9999 }}></div>
          </div>
          {/* Stats row */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
            {[
              ['ลงทะเบียน', booked, T.textSecondary],
              ['เช็คอิน', checkedIn, T.accent],
              ['กำลังเล่น', playing, T.sport],
              ['เต็มที่', '0', T.textMuted],
            ].map(([l,n,c])=>(
              <div key={l} style={{ background:'rgba(0,0,0,0.25)', borderRadius:10, padding:'8px 0', textAlign:'center' }}>
                <div style={{ fontFamily:'Space Grotesk', fontSize:20, fontWeight:700, color:c }}>{n}</div>
                <div style={{ fontSize:9, color:T.textMuted, marginTop:1 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
          {[
            { icon:'shuffle', label:'จัดคู่ AI', color:T.sport, tab:'match' },
            { icon:'send',    label:'แจ้ง LINE OA', color:'#06C755', tab:null },
            { icon:'grid',    label:'สถานะสนาม', color:T.accent, tab:'courts' },
            { icon:'dollar',  label:'ติดตามชำระ', color:T.warm, tab:'payment' },
          ].map(({icon,label,color,tab})=>(
            <button key={label} onClick={()=>tab&&onCreateSession(tab)}
              style={{ height:54, background:`rgba(${color==='#06C755'?'6,199,85':color===T.sport?'255,209,103':color===T.accent?'16,138,177':'247,140,106'},0.1)`,
                border:`1px solid rgba(${color==='#06C755'?'6,199,85':color===T.sport?'255,209,103':color===T.accent?'16,138,177':'247,140,106'},0.25)`,
                borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', gap:8, cursor:'pointer',
                color:color, fontFamily:'Plus Jakarta Sans', fontSize:13, fontWeight:600 }}>
              <Icon name={icon} size={18} color={color} />{label}
            </button>
          ))}
        </div>

        {/* AI Insights */}
        <div style={{ background:T.bgElevated, border:`1px solid ${T.border}`, borderRadius:16, padding:14, marginBottom:16 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
            <Icon name="zap" size={16} color={T.sport} />
            <span style={{ fontSize:13, fontWeight:700, color:T.textPrimary }}>AI Insights วันนี้</span>
          </div>
          {[
            { icon:'alert', color:T.warm,   text:'คอร์ท 3 ว่างมา 12 นาที — แนะนำจัดคู่ถัดไปได้เลย' },
            { icon:'flag',  color:T.danger,  text:'ธนกร รวยแน่ ไม่มาโดยไม่แจ้ง (no-show ครั้งที่ 2)' },
            { icon:'check', color:T.teal,   text:'จำนวนลูกขนไก่ใช้ไป 9/12 ลูก — ยังอยู่ในงบ' },
          ].map(({icon,color,text},i)=>(
            <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, marginBottom:i<2?10:0 }}>
              <div style={{ width:28, height:28, borderRadius:8, background:`rgba(${color===T.warm?'247,140,106':color===T.danger?'240,71,112':'6,215,160'},0.12)`,
                display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <Icon name={icon} size={14} color={color} />
              </div>
              <span style={{ fontSize:12, color:T.textSecondary, lineHeight:1.6, paddingTop:4 }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Recent activity */}
        <div style={{ fontFamily:'Space Grotesk', fontSize:14, fontWeight:700, color:T.textPrimary, marginBottom:10 }}>กิจกรรมล่าสุด</div>
        {[
          { name:'สมชาย ใจดี',    action:'เช็คอินแล้ว', time:'09:38', color:T.teal },
          { name:'ชาติชาย เอาชนะ',action:'เช็คอินแล้ว', time:'09:35', color:T.teal },
          { name:'ธนกร รวยแน่',   action:'No-show', time:'09:00', color:T.danger },
        ].map((a,i)=>(
          <div key={i} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:8,
            background:T.bgElevated, border:`1px solid ${T.border}`, borderRadius:12, padding:'10px 14px' }}>
            <Avatar initials={a.name.slice(0,2)} size={36} gradient={i===0?'135deg,#108AB1,#073A4B':i===1?'135deg,#14B8A6,#0F766E':'135deg,#F97316,#C2410C'} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:T.textPrimary }}>{a.name}</div>
              <div style={{ fontSize:11, color:a.color }}>{a.action}</div>
            </div>
            <span style={{ fontSize:11, color:T.textMuted, fontFamily:'JetBrains Mono' }}>{a.time}</span>
          </div>
        ))}
      </div>

      {/* FAB */}
      <div style={{ position:'absolute', bottom:92, right:20 }}>
        <button onClick={()=>setShowCreate(true)}
          style={{ width:52, height:52, borderRadius:'50%', background:T.sport, border:'none', cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 20px rgba(255,209,103,0.4)' }}>
          <Icon name="plus" size={22} color={T.textInverse} strokeWidth={2.5} />
        </button>
      </div>

      {showCreate && <CreateSessionModal onClose={()=>setShowCreate(false)} onCreated={()=>{ setShowCreate(false); setCreated(true); setTimeout(()=>setCreated(false),3000); }} />}
      {created && (
        <div style={{ position:'absolute', top:60, left:20, right:20, background:'rgba(6,215,160,0.15)', border:'1px solid rgba(6,215,160,0.4)',
          borderRadius:12, padding:'12px 16px', display:'flex', alignItems:'center', gap:10, zIndex:300 }}>
          <Icon name="check" size={18} color={T.teal} />
          <span style={{ fontSize:13, color:T.teal, fontWeight:600 }}>เผยแพร่เซสชันสำเร็จ — ส่ง LINE OA แล้ว</span>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { LoginScreen, DashboardScreen });
