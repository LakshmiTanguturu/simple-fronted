const { useState, useEffect, useRef } = React;

function ListApp(){
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('react-local-ui-items');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('react-local-ui-items', JSON.stringify(items));
  }, [items]);

  function addItem(e){
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setItems(prev => [{ id: Date.now(), text: t }, ...prev]);
    setText('');
  }

  return (
    <div className="app">
      <header>
        <h1>Local React UI</h1>
        <p className="subtitle">Simple CRUD list stored in localStorage</p>
      </header>

      <form onSubmit={addItem} className="input-row">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Add item..." />
        <button type="submit">Add</button>
      </form>

      <div className="summary">
        <strong>{items.length}</strong> items
        <button className="clear" onClick={() => setItems([])}>Clear</button>
      </div>

      <ul className="list">
        {items.map(it => (
          <li key={it.id}>
            <span>{it.text}</span>
            <button onClick={() => setItems(prev => prev.filter(i => i.id !== it.id))}>Delete</button>
          </li>
        ))}
        {items.length === 0 && <li className="empty">No items yet.</li>}
      </ul>
    </div>
  );
}

function Calculator(){
  const [expr, setExpr] = useState('');
  const displayRef = useRef(null);

  function update(v){ setExpr(v); }
  function append(v){
    if (expr === '0' && v === '0') return;
    setExpr(prev => prev + v);
  }
  function backspace(){ setExpr(prev => prev.slice(0,-1)); }
  function clearAll(){ setExpr(''); }
  function percent(){
    try{ const val = Function('return (' + (expr||'0') + ')')(); setExpr(String(val/100)); }
    catch(e){ setExpr('Error'); setTimeout(()=>setExpr(''),500); }
  }
  function evaluate(){
    try{ const val = Function('return (' + (expr||'0') + ')')(); setExpr(String(val)); }
    catch(e){ setExpr('Error'); setTimeout(()=>setExpr(''),500); }
  }

  useEffect(()=>{ const onKey = (e)=>{
    if ((/\d/).test(e.key)) return append(e.key);
    if (['+','-','*','/','.'].includes(e.key)) { append(e.key); return; }
    if (e.key === 'Enter') { e.preventDefault(); return evaluate(); }
    if (e.key === 'Backspace') { e.preventDefault(); return backspace(); }
    if (e.key === '%') { e.preventDefault(); return percent(); }
    if (e.key.toLowerCase() === 'c') { clearAll(); }
  }; window.addEventListener('keydown', onKey); return ()=>window.removeEventListener('keydown', onKey); }, [expr]);

  const keys = [
    {label:'C', action:clearAll, cls:'func'}, {label:'←', action:backspace, cls:'func'}, {label:'%', action:percent, cls:'func'}, {label:'÷', value:'/' , cls:'op'},
    {label:'7', value:'7'}, {label:'8', value:'8'}, {label:'9', value:'9'}, {label:'×', value:'*', cls:'op'},
    {label:'4', value:'4'}, {label:'5', value:'5'}, {label:'6', value:'6'}, {label:'−', value:'-', cls:'op'},
    {label:'1', value:'1'}, {label:'2', value:'2'}, {label:'3', value:'3'}, {label:'+', value:'+', cls:'op'},
    {label:'0', value:'0', cls:'zero'}, {label:'.', value:'.'}, {label:'=', action:evaluate, cls:'equal'}
  ];

  return (
    <div className="calc-app">
      <h1 className="calc-title">Calculator</h1>
      <div className="calculator">
        <input ref={displayRef} className="display" readOnly value={expr||'0'} aria-label="Calculator display" />
        <div className="keys">
          {keys.map((k,i)=> (
            <button key={i} className={`key ${k.cls||''}`} onClick={() => k.action ? k.action() : append(k.value)}>{k.label}</button>
          ))}
        </div>
      </div>
      <p className="note">Keyboard supported: digits, + - * / . Enter for =, Backspace for ←</p>
    </div>
  );
}

function App(){
  const [tab, setTab] = useState('list');
  return (
    <div style={{padding:'20px'}}>
      <div style={{display:'flex',gap:8,justifyContent:'center',marginBottom:16}}>
        <button onClick={()=>setTab('list')} style={{padding:8,background:tab==='list'?'#2563eb':'#f1f5f9',color:tab==='list'?'#fff':'#0f1724',borderRadius:6}}>List</button>
        <button onClick={()=>setTab('calc')} style={{padding:8,background:tab==='calc'?'#2563eb':'#f1f5f9',color:tab==='calc'?'#fff':'#0f1724',borderRadius:6}}>Calculator</button>
      </div>
      {tab==='list' ? <ListApp /> : <Calculator />}
    </div>
  );
}

const root = document.getElementById('root');
ReactDOM.createRoot(root).render(<App />);















































