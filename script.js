// Opens a project's details when its link is in the address bar (#quadruped, #arm, ...),
// so each project can be shared and the Back button closes it.
function currentProject() {
  const id = location.hash.slice(1);
  const el = id && document.getElementById(id);
  return el instanceof HTMLDialogElement ? el : null;
}

function sync() {
  const target = currentProject();
  document.querySelectorAll('dialog[open]').forEach((d) => { if (d !== target) d.close(); });
  if (target && !target.open) {
    target.showModal();
    target.scrollTop = 0;
  }
}

document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState(null, '', card.hash);
    sync();
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('close', () => {
    if (currentProject() === dialog) history.replaceState(null, '', location.pathname + location.search);
  });
  // A click on the dialog itself, rather than its contents, is a click on the backdrop.
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});

window.addEventListener('popstate', sync);
window.addEventListener('hashchange', sync);
sync();
