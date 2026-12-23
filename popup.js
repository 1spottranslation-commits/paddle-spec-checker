function read(id) { const v = parseFloat(document.getElementById(id).value); return v > 0 ? v : null; }
function update() {
  const sw = read('sw'), tw = read('tw'), len = read('len'), wid = read('wid');
  const out = [];
  if (sw) out.push('Swing weight: ' + (sw < 111 ? 'light' : sw < 117 ? 'mid' : 'heavy'));
  if (tw) out.push('Twist weight: ' + (tw < 6 ? 'low' : tw <= 6.8 ? 'typical' : 'high'));
  if (len) out.push(len <= 17 ? 'Length: within the 17 in limit' : 'Length: over the 17 in limit');
  if (len && wid) out.push(len + wid <= 24.0001 ? 'Length plus width: within 24 in' : 'Length plus width: over 24 in');
  const ul = document.getElementById('out');
  ul.replaceChildren(...(out.length ? out : ["Enter any figure from the maker's spec page."]).map(t => {
    const li = document.createElement('li'); li.textContent = t; return li;
  }));
}
document.addEventListener('input', update);
