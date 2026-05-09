
/* ── Roster / Check-in Screen ── */
const RosterScreen = () => {
  const { useState } = React;
  const [filter, setFilter] = useState('all');
  const [players, setPlayers] = useState(PLAYERS);

  const checkIn = (id) => setPlayers(ps => ps.map(p => p.id===id ? {...p, status:'checkin'} : p));

  const statusConfig = {
    booked:  { label:'ลงชื่อแล้ว', color:T.accent,  variant:'blue' },
    checkin: { label:'เช็คอินแล้ว',color:T.teal,    variant:'teal' },
    playing: { label:'กำลังเล่น',  color:T.sport,   variant:'sport' },
    noshow:  { label:'No-show',    color:T.danger,  variant:'danger' },
  };

  const tabs = [
    { id:'all',     label:`ทั้งหมด (${players.length})` },
    { id:'checkin', label:`เช็คอิน (${players.filter(p=>p.status==='checkin').length})` },
    { id:'booked',  label:`รอ (${players.filter(p=>p.status==='booked').length})` },
    { id:'noshow',  label:`ไม่มา (${players.filter(p=>p.status==='noshow').length})` },
  ];

  const filtered = filter==='all' ? players : players.filter(p=>p.status===filter);

  return (
    <div style={{ height:'100%', background:T.bgBase, display:'flex', flexDirection:'column' }}>
      <StatusBar />
      <TopBar title="ลงชื่อ & เช็คอิน" right={
        <button style={{ width:36, height:36, borderRadius:10, background:T.accentAlpha, border:`1px solid ${T.accentBorder}`,
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <Icon name="send" size={16} color={T.accentGlow} />
        </button>
      } />

      {/* Filter tabs */}
      <div style={{ display:'flex', gap:6, padding:'0 16px 12px', overflowX:'auto', flexShrink:0 }}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setFilter(t.id)}
            style={{ padding:'6px 14px', borderRadius:9999, fontSize:11, fontWeight:600, whiteSpace:'nowrap', cursor:'pointer', border:'none',
              background: filter===t.id ? T.accent : T.bgElevated,
              color: filter===t.id ? '#fff' : T.textSecondary }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Summary bar */}
      <div style={{ display:'flex', padding:'0 16px 12px', gap:8, flexShrink:0 }}>
        {[
          [players.filter(p=>p.status==='checkin').length, 'เช็คอิน', T.teal],
          [players.filter(p=>p.status==='playing').length, 'เล่นอยู่', T.sport],
          [players.filter(p=>p.status==='booked').length,  'รอ',       T.accent],
          [players.filter(p=>p.status==='noshow').length,  'ไม่มา',   T.danger],
        ].map(([n,l,c])=>(
          <div key={l} style={{ flex:1, background:T.bgElevated, border:`1px solid ${T.border}`, borderRadius:10, padding:'8px 0', textAlign:'center' }}>
            <div style={{ fontFamily:'Space Grotesk', fontSize:18, fontWeight:700, color:c }}>{n}</div>
            <div style={{ fontSize:9, color:T.textMuted }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Player list */}
      <div style={{ flex:1, overflowY:'auto', padding:'0 16px 16px' }}>
        {filtered.map((p, i) => {
          const cfg = statusConfig[p.status] || {};
          return (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:12, marginBottom:8,
              background:T.bgElevated, border:`1px solid ${p.status==='noshow'?'rgba(240,71,112,0.2)':T.border}`,
              borderRadius:14, padding:'11px 14px', transition:'all 0.15s' }}>
              <div style={{ position:'relative' }}>
                <Avatar initials={p.init} gradient={p.grad} size={42} />
                {p.status==='checkin' && <div style={{ position:'absolute', bottom:1, right:1, width:11, height:11,
                  borderRadius:'50%', background:T.teal, border:`2px solid ${T.bgElevated}` }}></div>}
                {p.status==='playing' && <div style={{ position:'absolute', bottom:1, right:1, width:11, height:11,
                  borderRadius:'50%', background:T.sport, border:`2px solid ${T.bgElevated}` }}></div>}
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:700, color:T.textPrimary, marginBottom:2, display:'flex', alignItems:'center', gap:6 }}>
                  {p.name}
                  <span style={{ fontSize:9, fontWeight:700, padding:'1px 5px', borderRadius:4,
                    background:'rgba(255,209,103,0.15)', color:T.sport }}>{p.level}</span>
                </div>
                <div style={{ fontSize:11, color:T.textSecondary, fontFamily:'JetBrains Mono' }}>ELO {p.elo} · {p.pos==='D'?'Doubles':p.pos==='S'?'Singles':'Mixed'}</div>
              </div>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6 }}>
                <Badge label={cfg.label} variant={cfg.variant} />
                {p.status==='booked' && (
                  <button onClick={()=>checkIn(p.id)}
                    style={{ padding:'4px 10px', borderRadius:8, background:T.accentAlpha, border:`1px solid ${T.accentBorder}`,
                      color:T.accentGlow, fontSize:10, fontWeight:600, cursor:'pointer' }}>
                    เช็คอิน
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {/* Waitlist note */}
        <div style={{ background:'rgba(247,140,106,0.06)', border:`1px solid ${T.warmAlpha}`, borderRadius:12, padding:12, marginTop:8, display:'flex', alignItems:'center', gap:10 }}>
          <Icon name="clock" size={16} color={T.warm} />
          <span style={{ fontSize:12, color:T.textSecondary }}>มี <strong style={{ color:T.warm }}>2 คน</strong> อยู่ใน Waitlist — กดปลดล็อคเมื่อมีที่ว่าง</span>
        </div>
      </div>
    </div>
  );
};

/* ── Matchmaking / Queue Screen ── */
const MatchScreen = () => {
  const { useState } = React;
  const ready = PLAYERS.filter(p=>p.status==='checkin');
  const [confirmed, setConfirmed] = useState([]);
  const [showReason, setShowReason] = useState(null);
  const [tab, setTab] = useState('suggest');

  // AI suggestions
  const suggestions = [
    {
      id:'m1', court:'คอร์ท 3',
      players:[PLAYERS[0],PLAYERS[3],PLAYERS[1],PLAYERS[5]],
      pros:['ELO ใกล้เคียงกัน (±60)','ยังไม่เคยจับคู่กันในรอบนี้','Doubles vs Doubles — จะสนุก'],
      cons:['สมชาย+กมล เคยเล่นคู่กัน 3 ครั้งแล้ว'],
      score:92,
    },
    {
      id:'m2', court:'คอร์ท 1',
      players:[PLAYERS[10],PLAYERS[5],PLAYERS[3],PLAYERS[0]],
      pros:['คู่ผสม Mixed ได้ประสบการณ์ใหม่','ไม่เคยเจอกันเลยในฤดูนี้'],
      cons:['ชาติชาย ELO ต่างกว่าคนอื่น 200+ คะแนน'],
      score:74,
    },
  ];

  const handleConfirm = (id) => {
    setConfirmed(c=>[...c, id]);
  };

  const queue = [
    { round:1, players:[PLAYERS[6],PLAYERS[7],PLAYERS[11],PLAYERS[1]], court:'คอร์ท 2', status:'playing', elapsed:'13 นาที' },
    { round:2, players:suggestions[0].players, court:'คอร์ท 3', status: confirmed.includes('m1')?'confirmed':'pending', elapsed:null },
  ];

  return (
    <div style={{ height:'100%', background:T.bgBase, display:'flex', flexDirection:'column' }}>
      <StatusBar />
      <TopBar title="จัดคู่ AI" right={
        <button style={{ padding:'4px 10px', borderRadius:8, background:'rgba(255,209,103,0.1)',
          border:`1px solid rgba(255,209,103,0.3)`, color:T.sport, fontSize:11, fontWeight:700, cursor:'pointer' }}>
          <Icon name="refresh" size={12} color={T.sport} /> รีเฟรช
        </button>
      } />

      {/* Ready count */}
      <div style={{ padding:'0 16px 12px', flexShrink:0 }}>
        <div style={{ background:T.bgElevated, border:`1px solid ${T.border}`, borderRadius:12, padding:'10px 14px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{ display:'flex' }}>
              {ready.slice(0,5).map((p,i)=>(
                <div key={p.id} style={{ marginLeft:i?-8:0, zIndex:10-i }}>
                  <Avatar initials={p.init} gradient={p.grad} size={28} />
                </div>
              ))}
              {ready.length>5 && <div style={{ marginLeft:-8, width:28, height:28, borderRadius:'50%', background:T.bgOverlay,
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, fontWeight:700, color:T.textSecondary }}>+{ready.length-5}</div>}
            </div>
            <span style={{ fontSize:12, color:T.textSecondary }}><strong style={{ color:T.textPrimary }}>{ready.length} คน</strong> พร้อมลงสนาม</span>
          </div>
          <Badge label={`${COURTS.filter(c=>!c.players.some(p=>p)).length} คอร์ทว่าง`} variant="teal" />
        </div>
      </div>

      {/* Tab switch */}
      <div style={{ display:'flex', gap:0, margin:'0 16px 12px', background:T.bgElevated, borderRadius:10, padding:3, flexShrink:0 }}>
        {[['suggest','AI แนะนำ'],['queue','คิวแข่ง']].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)}
            style={{ flex:1, height:32, borderRadius:8, border:'none', cursor:'pointer', fontSize:12, fontWeight:600, transition:'all 0.15s',
              background: tab===id ? T.accent : 'transparent', color: tab===id ? '#fff' : T.textSecondary }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'0 16px 16px' }}>
        {tab==='suggest' ? (
          <>
            {suggestions.map(sg=>(
              <div key={sg.id} style={{ background:T.bgElevated, border:`1px solid ${confirmed.includes(sg.id)?'rgba(6,215,160,0.4)':T.border}`,
                borderRadius:16, padding:14, marginBottom:12 }}>
                {/* Court + Score */}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <Badge label={sg.court} variant="blue" />
                    {confirmed.includes(sg.id) && <Badge label="ยืนยันแล้ว" variant="teal" />}
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                    <Icon name="zap" size={12} color={T.sport} />
                    <span style={{ fontFamily:'JetBrains Mono', fontSize:13, fontWeight:700, color:T.sport }}>{sg.score}</span>
                    <span style={{ fontSize:10, color:T.textMuted }}>/100</span>
                  </div>
                </div>
                {/* Players 2v2 */}
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
                  <div style={{ flex:1, display:'flex', gap:6 }}>
                    {sg.players.slice(0,2).map(p=>(
                      <div key={p.id} style={{ flex:1, background:T.bgOverlay, borderRadius:10, padding:'8px 6px', textAlign:'center' }}>
                        <Avatar initials={p.init} gradient={p.grad} size={32} />
                        <div style={{ fontSize:10, color:T.textPrimary, marginTop:4, fontWeight:600 }}>{p.nick}</div>
                        <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:T.textMuted }}>{p.elo}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontFamily:'Space Grotesk', fontSize:14, fontWeight:800, color:T.textMuted }}>VS</div>
                  <div style={{ flex:1, display:'flex', gap:6 }}>
                    {sg.players.slice(2,4).map(p=>(
                      <div key={p.id} style={{ flex:1, background:T.bgOverlay, borderRadius:10, padding:'8px 6px', textAlign:'center' }}>
                        <Avatar initials={p.init} gradient={p.grad} size={32} />
                        <div style={{ fontSize:10, color:T.textPrimary, marginTop:4, fontWeight:600 }}>{p.nick}</div>
                        <div style={{ fontFamily:'JetBrains Mono', fontSize:9, color:T.textMuted }}>{p.elo}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Pros/Cons */}
                <button onClick={()=>setShowReason(showReason===sg.id?null:sg.id)}
                  style={{ width:'100%', background:'none', border:'none', cursor:'pointer', textAlign:'left',
                    fontSize:11, color:T.accentGlow, display:'flex', alignItems:'center', gap:4, marginBottom:8 }}>
                  <Icon name="zap" size=11 color={T.accentGlow} />
                  {showReason===sg.id ? 'ซ่อนเหตุผล' : 'ดูเหตุผล AI'}
                  <Icon name="chevron" size={11} color={T.accentGlow} strokeWidth={2} />
                </button>
                {showReason===sg.id && (
                  <div style={{ background:T.bgOverlay, borderRadius:10, padding:10, marginBottom:10 }}>
                    {sg.pros.map((p,i)=>(
                      <div key={i} style={{ display:'flex', gap:6, marginBottom:4, fontSize:11, color:T.teal }}>
                        <span>+</span><span>{p}</span>
                      </div>
                    ))}
                    {sg.cons.map((c,i)=>(
                      <div key={i} style={{ display:'flex', gap:6, marginBottom:4, fontSize:11, color:T.warm }}>
                        <span>−</span><span>{c}</span>
                      </div>
                    ))}
                  </div>
                )}
                {!confirmed.includes(sg.id) && (
                  <div style={{ display:'flex', gap:8 }}>
                    <button style={{ flex:1, height:40, background:T.bgOverlay, border:`1px solid ${T.border}`,
                      borderRadius:10, color:T.textSecondary, fontSize:12, fontWeight:600, cursor:'pointer' }}>
                      สับเปลี่ยน
                    </button>
                    <button onClick={()=>handleConfirm(sg.id)}
                      style={{ flex:2, height:40, background:T.teal, border:'none', borderRadius:10,
                        color:'#0D0F1A', fontSize:13, fontWeight:700, cursor:'pointer', boxShadow:'0 2px 12px rgba(6,215,160,0.3)' }}>
                      ยืนยันลงสนาม
                    </button>
                  </div>
                )}
              </div>
            ))}
          </>
        ) : (
          <>
            {queue.map((q,i)=>(
              <div key={i} style={{ background:T.bgElevated, border:`1px solid ${q.status==='playing'?'rgba(255,209,103,0.25)':q.status==='confirmed'?'rgba(6,215,160,0.25)':T.border}`,
                borderRadius:14, padding:14, marginBottom:10 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <Badge label={q.court} variant={q.status==='playing'?'sport':q.status==='confirmed'?'teal':'gray'} />
                    {q.elapsed && <span style={{ fontSize:11, color:T.textSecondary }}>{q.elapsed}</span>}
                  </div>
                  <Badge label={q.status==='playing'?'กำลังเล่น':q.status==='confirmed'?'พร้อมแล้ว':'รอยืนยัน'}
                    variant={q.status==='playing'?'live':q.status==='confirmed'?'teal':'gray'} />
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                  {q.players.map((p,j)=>(
                    <React.Fragment key={p.id}>
                      {j===2 && <span style={{ fontSize:11, fontWeight:700, color:T.textMuted, flex:0 }}>VS</span>}
                      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
                        <Avatar initials={p.init} gradient={p.grad} size={30} />
                        <span style={{ fontSize:9, color:T.textSecondary }}>{p.nick}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
                {q.status==='playing' && (
                  <button style={{ width:'100%', marginTop:10, height:36, background:'rgba(240,71,112,0.1)',
                    border:'1px solid rgba(240,71,112,0.3)', borderRadius:10,
                    color:T.danger, fontSize:12, fontWeight:700, cursor:'pointer' }}>
                    จบเกม
                  </button>
                )}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { RosterScreen, MatchScreen });
