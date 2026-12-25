// Keeps the newsletter sign-up on zerieb.com instead of opening Buttondown.
document.addEventListener('submit', async e => {
  const f = e.target;
  if (!f.action.startsWith('https://buttondown.com/')) return;
  e.preventDefault();
  const ar = document.documentElement.lang === 'ar';
  const msg = f.querySelector('[role=status]') || f.appendChild(Object.assign(document.createElement('p'), { role: 'status' }));
  const btn = f.querySelector('[type=submit]');
  btn.disabled = true; msg.textContent = '…';
  try {
    const r = await fetch(f.action, { method: 'POST', body: new URLSearchParams(new FormData(f)), redirect: 'manual' });
    if (!r.ok && r.type !== 'opaqueredirect') throw new Error(r.status);
    msg.textContent = ar ? 'شكرًا. افتح بريدك لتأكيد الاشتراك.' : 'Thank you. Check your inbox to confirm.';
    f.reset();
  } catch {
    msg.textContent = ar ? 'تعذّر الاشتراك. حاول مرة أخرى لاحقًا.' : 'Sign-up did not work. Please try again later.';
  }
  btn.disabled = false;
});
