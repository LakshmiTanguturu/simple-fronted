(function(){
  const display = document.getElementById('display');
  let expr = '';

  function updateDisplay(v){ display.value = v === '' ? '0' : v; }

  function appendValue(v){
    // prevent multiple leading zeros
    if (expr === '0' && v === '0') return;
    expr += v;
    updateDisplay(expr);
  }

  function backspace(){
    expr = expr.slice(0,-1);
    updateDisplay(expr);
  }

  function clearAll(){ expr=''; updateDisplay(''); }

  function percent(){
    try{
      const val = eval(expr || '0');
      expr = String(val/100);
      updateDisplay(expr);
    }catch(e){ updateDisplay('Error'); expr=''; }
  }

  function evaluate(){
    try{
      // evaluate safely using Function constructor to avoid using eval directly
      const val = Function('return ('+ (expr || '0') +')')();
      expr = String(val);
      updateDisplay(expr);
    }catch(e){ updateDisplay('Error'); expr=''; }
  }

  document.querySelectorAll('.key').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const v = btn.dataset.value;
      const action = btn.dataset.action;
      if (action === 'clear') return clearAll();
      if (action === 'back') return backspace();
      if (action === 'percent') return percent();
      if (action === 'equals') return evaluate();
      if (v) appendValue(v);
    });
  });

  // keyboard support
  window.addEventListener('keydown', e=>{
    if ((/\d/).test(e.key)) return appendValue(e.key);
    if (['+','-','*','/','.'].includes(e.key)) { appendValue(e.key); return; }
    if (e.key === 'Enter') { e.preventDefault(); return evaluate(); }
    if (e.key === 'Backspace') { e.preventDefault(); return backspace(); }
    if (e.key === '%') { e.preventDefault(); return percent(); }
    if (e.key.toLowerCase() === 'c') { clearAll(); }
  });

  // init
  updateDisplay('');
})();