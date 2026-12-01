const source = await window.ZhujiPrivate.url('lighting-page');

export function createLightingWorkspace({state, icon, onNavigate}) {
  const active = () => state.mode === 'lighting';

  function select() {
    state.mode = 'lighting';
    state.space = 'lighting';
    state.category = null;
    state.item = null;
    state.query = '';
    state.mobileView = 'detail';
  }

  function readRoute(params) {
    if (params.get('space') !== 'lighting') return false;
    select();
    return true;
  }

  function writeRoute(url) {
    if (!active()) return;
    for (const key of ['item', 'project', 'view']) url.searchParams.delete(key);
    url.searchParams.set('space', 'lighting');
    url.hash = '';
  }

  function renderSidebar() {
    const count = document.querySelector('#sidebar .nav-label span:last-child');
    count.textContent = String(Number(count.textContent) + 1);
    const html = `<div class="lighting-space"><button class="space-row lighting-entry" data-action="lighting-space" ${active() ? 'aria-current="page"' : ''}>${icon('chevron', 'arrow')}${icon('light', 'space-icon')}<span class="room-name">全屋灯光</span><span class="count">12</span></button></div>`;
    const aluminum = document.querySelector('#sidebar .design-space');
    if (aluminum) aluminum.insertAdjacentHTML('afterend', html);
    else document.querySelector('#sidebar .spaces').insertAdjacentHTML('afterbegin', html);
  }

  function renderList() {
    document.querySelector('#item-list').replaceChildren();
  }

  function renderDetail() {
    document.querySelector('#detail').innerHTML = `<iframe class="lighting-frame" title="全屋灯光面板" src="${source}"></iframe>`;
  }

  function decorateLayout() {
    document.body.classList.toggle('lighting-workspace', active());
    if (!active()) return;
    document.querySelector('.app-shell').dataset.workspace = 'lighting';
    document.querySelector('#detail').setAttribute('aria-label', '全屋灯光');
    document.querySelector('#search-button').hidden = true;
    document.querySelector('#add-button').hidden = true;
    document.querySelector('#page-title').textContent = '全屋灯光';
    document.title = '全屋灯光 · 住记';
  }

  document.addEventListener('click', event => {
    if (!event.target.closest('[data-action="lighting-space"]')) return;
    select();
    onNavigate(true);
  });

  return {active, readRoute, writeRoute, renderSidebar, renderList, renderDetail, decorateLayout};
}
