// Carrega produtos e renderiza cards com preço em € e R$.
// Você só precisa editar o arquivo products.json e as imagens na pasta images/.
const grid = document.getElementById('grid');
const cardTpl = document.getElementById('cardTpl');

function formatEUR(v){
  return new Intl.NumberFormat('pt-PT',{style:'currency',currency:'EUR'}).format(v);
}
function formatBRL(v){
  return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v);
}

function getRate(){
  const input = document.getElementById('rateInput');
  const stored = localStorage.getItem('eur_brl_rate');
  if(stored){ input.value = stored; }
  return parseFloat(input.value || '6.00');
}

function setRateHandlers(){
  const input = document.getElementById('rateInput');
  input.addEventListener('input', ()=>{
    const v = parseFloat(input.value || '0');
    localStorage.setItem('eur_brl_rate', isNaN(v) ? '6.00' : String(v));
    render(window.__products || []);
  });
}

function setSearchHandlers(){
  const search = document.getElementById('searchInput');
  search.addEventListener('input', ()=>{
    const term = search.value.toLowerCase();
    const base = window.__products || [];
    const filtered = base.filter(p =>
      (p.name||'').toLowerCase().includes(term) ||
      (p.brand||'').toLowerCase().includes(term)
    );
    render(filtered);
  });
}

function render(products){
  grid.innerHTML = '';
  const rate = getRate();
  products.forEach(p=>{
    const node = cardTpl.content.cloneNode(true);
    const img = node.querySelector('img');
    const name = node.querySelector('.name');
    const brand = node.querySelector('.brand');
    const desc = node.querySelector('.desc');
    const eur = node.querySelector('.eur');
    const brl = node.querySelector('.brl');

    img.src = p.image;
    img.alt = p.name || 'Produto';
    name.textContent = p.name || '';
    brand.textContent = p.brand ? p.brand : '';
    desc.textContent = p.desc || '';
    eur.textContent = formatEUR(p.price_eur || 0);
    brl.textContent = formatBRL((p.price_eur || 0) * rate);

    grid.appendChild(node);
  });
}

async function init(){
  setRateHandlers();
  setSearchHandlers();
  try{
    const res = await fetch('products.json', {cache:'no-store'});
    const data = await res.json();
    window.__products = data;
    render(data);
  }catch(e){
    console.error('Erro ao carregar products.json', e);
    grid.innerHTML = '<p>Não foi possível carregar os produtos. Verifique o arquivo <code>products.json</code>.</p>';
  }
}

init();
