
/* ── Courts Status Screen ── */
const CourtsScreen = () => {
  const { useState } = React;
  const [courts, setCourts] = useState(COURTS);
  const [endConfirm, setEndConfirm] = useState(null);
  const [elapsed, setElapsed] = useState({1:18,2:13,3:0,4:8});

  const endGame = (id) => {
    setCourts(cs => cs.map(c => c.id===id ? {...c, players:[], startTime:null, elapsed:0} : c));
    setElapsed(e => ({...e, [id]:0}));
    setEndConfirm(null);
  };

  const statusOf = (c) => {
    if (c.players.filter(Boolean).length === 0) return 'empty';
    if (c.players.filter(Boolean).length < 4) return 'partial';
    return 'active';
  };

  const colorOf = (s) => s==='active' ? T.sport : s==='partial' ? T.warm : T.textMuted;
  const bgOf    = (s) => s==='active' ? 'rgba(255,209,103,0.08)' : s==='partial' ? 'rgba(247,140,106,0.06)' : T.bgElevated;
  const borderOf= (s) => s==='active' ? 'rgba(255,209,103,0.25)' : s==='partial' ? 'rgba(247,140,106,0.2)' : T.border;

  return (
    <div style={{ height:'100%', background:T.bgBase, display:'flex', flexDirection:'column' }}>
      <StatusBar />
      <TopBar title="สถานะสนาม" right={
        <span style={{ fontFamily:'JetBrains Mono', fontSize:11, color:T.textMuted }}>09:33</span>
      } />

      {/* Summary row */}
      <div style={{ display:'flex', gap:8, padding:'0 16px 12px', flexShrink:0 }}>
        {[
          [courts.filter(c=>statusOf(c)==='active').length,  'กำลังเล่น', T.sport],
          [courts.filter(c=>statusOf(c)==='partial').length, 'ไม่ครบ',    T.warm],
          [courts.filter(c=>statusOf(c)==='empty').length,   'ว่าง',      T.teal],
          [courts.length,                                     'คอร์ทรวม',  T.textSecondary],
        ].map(([n,l,c])=>(
          <div key={l} style={{ flex:1, background:T.bgElevated, border:`1px solid ${T.border}`, borderRadius:10, padding:'8px 0', textAlign:'center' }}>
            <div style={{ fontFamily:'Space Grotesk', fontSize:18, fontWeight:700, color:c }}>{n}</div>
            <div style={{ fontSize:9, color:T.textMuted }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'0 16px 16px' }}>
        {courts.map(court => {
          const s = statusOf(court);
          const eMin = elapsed[court.id] || 0;
          const slots = [...court.players];
          while(slots.length < 4) slots.push(null);

          return (
            <div key={court.id} style={{ background:bgOf(s), border:`1px solid ${borderOf(s)}`,
              borderRadius:18, padding:16, marginBottom:12 }}>
              {/* Header */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:40, height:40, borderRadius:12,
                    background:s==='empty'?T.bgOverlay:`rgba(${s==='active'?'255,209,103':'247,140,106'},0.15)`,
                    display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <Icon name="grid" size={18} color={colorOf(s)} />
                  </div>
                  <div>
                    <div style={{ fontFamily:'Space Grotesk', fontSize:16, fontWeight:700, color:T.textPrimary }}>{court.label}</div>
                    {s!=='empty' && <div style={{ fontSize:11, color:T.textSecondary, fontFamily:'JetBrains Mono' }}>
                      เริ่ม {court.startTime} · {eMin} นาที
                    </div>}
                    {s==='empty' && <div style={{ fontSize:11, color:T.teal }}>ว่าง — พร้อมเล่น</div>}
                  </div>
                </div>
                <Badge label={s==='active'?'กำลังเล่น':s==='partial'?'ไม่ครบ':'ว่าง'}
                  variant={s==='active'?'live':s==='partial'?'amber':'teal'} />
              </div>

              {/* Court diagram */}
              <div style={{ background:'rgba(0,0,0,0.2)', borderRadius:12, padding:12, marginBottom:12 }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                  {slots.map((p, idx) => (
                    <div key={idx} style={{ height:52, background: p ? T.bgOverlay : 'rgba(255,255,255,0.03)',
                      border:`1px dashed ${p ? 'transparent' : T.border}`,
                      borderRadius:10, display:'flex', alignItems:'center', gap:8, padding:'0 10px' }}>
                      {p ? (
                        <>
                          <Avatar initials={p.init} gradient={p.grad} size={30} />
                          <div>
                            <div style={{ fontSize:11, fontWeight:700, color:T.textPrimary }}>{p.nick}</div>
                            <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:T.textMuted }}>{p.elo}</div>
                          </div>
                        </>
                      ) : (
                        <div style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
                          <Icon name="plus" size={14} color={T.textMuted} />
                          <span style={{ fontSize:11, color:T.textMuted }}>ว่าง</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {/* Net line */}
                <div style={{ height:2, background:`linear-gradient(90deg,transparent,${colorOf(s)},transparent)`, margin:'8px 0', opacity:0.4, borderRadius:1 }}></div>
              </div>

              {/* Actions */}
              {s!=='empty' && (
                <div style={{ display:'flex', gap:8 }}>
                  <button style={{ flex:1, height:38, background:T.bgOverlay, border:`1px solid ${T.border}`,
                    borderRadius:10, color:T.textSecondary, fontSize:12, fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
                    <Icon name="edit" size={13} color={T.textSecondary} />แก้ไขคู่
                  </button>
                  {endConfirm===court.id ? (
                    <div style={{ flex:2, display:'flex', gap:6 }}>
                      <button onClick={()=>setEndConfirm(null)}
                        style={{ flex:1, height:38, background:T.bgOverlay, border:`1px solid ${T.border}`, borderRadius:10, color:T.textMuted, fontSize:11, cursor:'pointer' }}>ยกเลิก</button>
                      <button onClick={()=>endGame(court.id)}
                        style={{ flex:2, height:38, background:T.danger, border:'none', borderRadius:10, color:'#fff', fontSize:12, fontWeight:700, cursor:'pointer' }}>จบเกมยืนยัน</button>
                    </div>
                  ) : (
                    <button onClick={()=>setEndConfirm(court.id)}
                      style={{ flex:2, height:38, background:'rgba(240,71,112,0.1)', border:'1px solid rgba(240,71,112,0.3)',
                        borderRadius:10, color:T.danger, fontSize:12, fontWeight:700, cursor:'pointer' }}>
                      จบเกม
                    </button>
                  )}
                </div>
              )}
              {s==='empty' && (
                <button style={{ width:'100%', height:38, background:'rgba(6,215,160,0.1)', border:'1px solid rgba(6,215,160,0.3)',
                  borderRadius:10, color:T.teal, fontSize:12, fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
                  <Icon name="plus" size={14} color={T.teal} />เพิ่มผู้เล่น
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ── Payment Screen ── */
const PaymentScreen = () => {
  const { useState } = React;
  const costPerHead = 120;
  const [players, setPlayers] = useState(
    PLAYERS.map(p => ({ ...p, paid: p.paid, shuttles: Math.floor(Math.random()*3) }))
  );
  const [showQR, setShowQR] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sentReminder, setSentReminder] = useState(false);

  const markPaid = (id) => setPlayers(ps => ps.map(p => p.id===id ? {...p,paid:true} : p));

  const totalDue    = players.length * costPerHead;
  const totalPaid   = players.filter(p=>p.paid).length * costPerHead;
  const totalUnpaid = players.filter(p=>!p.paid).length;

  const shown = filter==='all' ? players : filter==='paid' ? players.filter(p=>p.paid) : players.filter(p=>!p.paid);

  return (
    <div style={{ height:'100%', background:T.bgBase, display:'flex', flexDirection:'column' }}>
      <StatusBar />
      <TopBar title="การเงิน" right={
        <button onClick={()=>setShowQR(true)}
          style={{ width:36, height:36, borderRadius:10, background:T.sportAlpha, border:`1px solid rgba(255,209,103,0.3)`,
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <Icon name="qr" size={16} color={T.sport} />
        </button>
      } />

      {/* Finance summary card */}
      <div style={{ margin:'0 16px 14px', background:'linear-gradient(135deg,#131526,#1A1E35)',
        border:'1px solid rgba(255,209,103,0.2)', borderRadius:18, padding:16, flexShrink:0 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
          <div>
            <div style={{ fontSize:11, color:T.textMuted, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:4 }}>ยอดรวม</div>
            <div style={{ fontFamily:'Space Grotesk', fontSize:32, fontWeight:800, color:T.textPrimary }}>
              ฿{totalPaid.toLocaleString()}
              <span style={{ fontSize:16, color:T.textMuted, fontWeight:500 }}> / ฿{totalDue.toLocaleString()}</span>
            </div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:11, color:T.textMuted, marginBottom:2 }}>ค้างชำระ</div>
            <div style={{ fontFamily:'Space Grotesk', fontSize:22, fontWeight:700, color:totalUnpaid>0?T.danger:T.teal }}>
              {totalUnpaid} คน
            </div>
          </div>
        </div>
        <div style={{ height:8, background:'rgba(255,255,255,0.07)', borderRadius:9999, overflow:'hidden', marginBottom:10 }}>
          <div style={{ height:'100%', width:`${(totalPaid/totalDue)*100}%`, borderRadius:9999,
            background:`linear-gradient(90deg,${T.accent},${T.teal})`, transition:'width 0.4s' }}></div>
        </div>
        <div style={{ display:'flex', justifyContent:'space-between' }}>
          <span style={{ fontSize:11, color:T.teal }}>{players.filter(p=>p.paid).length} คน ชำระแล้ว</span>
          <span style={{ fontSize:11, color:T.textMuted }}>฿{costPerHead}/คน</span>
        </div>
      </div>

      {/* Remind button */}
      {totalUnpaid>0 && (
        <div style={{ padding:'0 16px 12px', flexShrink:0 }}>
          <button onClick={()=>setSentReminder(true)}
            style={{ width:'100%', height:42, background: sentReminder?'rgba(6,215,160,0.1)':'rgba(6,199,85,0.1)',
              border:`1px solid ${sentReminder?'rgba(6,215,160,0.3)':'rgba(6,199,85,0.3)'}`,
              borderRadius:12, color: sentReminder?T.teal:'#06C755',
              fontSize:13, fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            {sentReminder
              ? <><Icon name="check" size={15} color={T.teal} />ส่ง LINE แล้ว ({totalUnpaid} คน)</>
              : <><Icon name="send" size={15} color="#06C755" />ทวงผ่าน LINE OA ({totalUnpaid} คน)</>}
          </button>
        </div>
      )}

      {/* Filter tabs */}
      <div style={{ display:'flex', gap:6, padding:'0 16px 10px', flexShrink:0 }}>
        {[['all','ทั้งหมด'],['unpaid','ค้างชำระ'],['paid','ชำระแล้ว']].map(([id,label])=>(
          <button key={id} onClick={()=>setFilter(id)}
            style={{ padding:'5px 14px', borderRadius:9999, fontSize:11, fontWeight:600, cursor:'pointer', border:'none',
              background: filter===id ? (id==='unpaid'?T.danger:id==='paid'?T.teal:T.accent) : T.bgElevated,
              color: filter===id ? (id==='unpaid'||id==='paid'?'#0D0F1A':'#fff') : T.textSecondary }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'0 16px 16px' }}>
        {shown.map((p,i) => (
          <div key={p.id} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:8,
            background:T.bgElevated, border:`1px solid ${p.paid?'rgba(6,215,160,0.15)':T.border}`,
            borderRadius:14, padding:'11px 14px' }}>
            <Avatar initials={p.init} gradient={p.grad} size={38} />
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:700, color:T.textPrimary, marginBottom:2 }}>{p.name}</div>
              <div style={{ fontSize:11, color:T.textSecondary }}>
                ฿{costPerHead} <span style={{ color:T.textMuted }}>· ลูก {p.shuttles} ลูก</span>
              </div>
            </div>
            {p.paid ? (
              <div style={{ display:'flex', alignItems:'center', gap:6, color:T.teal }}>
                <Icon name="check" size={14} color={T.teal} strokeWidth={2.5} />
                <span style={{ fontSize:11, fontWeight:700 }}>จ่ายแล้ว</span>
              </div>
            ) : (
              <button onClick={()=>markPaid(p.id)}
                style={{ padding:'5px 12px', borderRadius:8, background:T.accent, border:'none',
                  color:'#fff', fontSize:11, fontWeight:700, cursor:'pointer', boxShadow:'0 2px 8px rgba(16,138,177,0.3)' }}>
                บันทึกรับเงิน
              </button>
            )}
          </div>
        ))}
      </div>

      {/* QR modal */}
      {showQR && (
        <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.8)', zIndex:200,
          display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
          <div style={{ background:T.bgSurface, borderRadius:24, padding:28, textAlign:'center', width:'100%' }}>
            <div style={{ fontFamily:'Space Grotesk', fontSize:18, fontWeight:700, color:T.textPrimary, marginBottom:4 }}>
              QR รับชำระ
            </div>
            <div style={{ fontSize:12, color:T.textSecondary, marginBottom:20 }}>฿{costPerHead} / คน</div>
            <div style={{ width:160, height:160, background:'#fff', borderRadius:16, margin:'0 auto 20px', padding:12,
              display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg width="136" height="136" viewBox="0 0 136 136">
                {/* Mock QR pattern */}
                {[0,40,96].map(x=>[0,40,96].map(y=>(
                  <rect key={`${x}${y}`} x={x} y={y} width={34} height={34} fill="#0D0F1A" rx="4"/>
                )))}
                {[6,46,102].map(x=>[6,46,102].map(y=>(
                  <rect key={`i${x}${y}`} x={x} y={y} width={22} height={22} fill="#fff" rx="2"/>
                )))}
                {[10,50,106].map(x=>[10,50,106].map(y=>(
                  <rect key={`c${x}${y}`} x={x} y={y} width={14} height={14} fill="#0D0F1A" rx="1"/>
                )))}
                {/* filler dots */}
                {[40,48,56,64,72,80,88,96,104,112].map((x,i)=>
                  [40,48,56,64,72,80,88,96,104,112].map((y,j)=>
                    ((i+j)%3===0||((i*j)%5===0))&&!(x<78&&y<78)&&!(x>88&&y<78)&&!(x<78&&y>88)?
                    <rect key={`d${x}${y}`} x={x} y={y} width={6} height={6} fill="#0D0F1A" rx="1"/>:null
                  )
                )}
              </svg>
            </div>
            <div style={{ fontSize:13, color:T.textSecondary, marginBottom:20 }}>
              Thunder Shuttle · PromptPay
            </div>
            <button onClick={()=>setShowQR(false)}
              style={{ width:'100%', height:48, background:T.bgElevated, border:`1px solid ${T.border}`,
                borderRadius:14, color:T.textSecondary, fontSize:14, fontWeight:600, cursor:'pointer' }}>
              ปิด
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { CourtsScreen, PaymentScreen });
