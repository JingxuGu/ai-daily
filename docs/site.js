'use strict';
const $ = id => document.getElementById(id);
const mode = window.matchMedia('(prefers-color-scheme: dark)');
const theme = $('theme');

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-label', dark ? '切换到浅色模式' : '切换到深色模式');
}

let manual = false;
try {
  const saved = localStorage.getItem('ai-daily-theme');
  if (saved === 'light' || saved === 'dark') {
    setTheme(saved === 'dark');
    manual = true;
  }
} catch {}
if (!manual) setTheme(mode.matches);
theme.hidden = false;
theme.onclick = () => {
  manual = true;
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('ai-daily-theme', document.documentElement.dataset.theme); } catch {}
};
mode.addEventListener?.('change', e => { if (!manual) setTheme(e.matches); });

const modal = $('request');
const address = $('address').textContent;
for (const link of document.querySelectorAll('[data-action]')) {
  const subscribe = link.dataset.action === 'subscribe';
  const subject = subscribe ? '申请订阅 AI 早报' : '申请退订 AI 早报';
  const body = subscribe ? '你好，请将我的发件邮箱加入 AI 早报订阅名单，谢谢！' :
    '你好，请将我的发件邮箱从 AI 早报订阅名单中移除，谢谢！';
  link.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  if (!modal.showModal) continue;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', e => {
    e.preventDefault();
    $('request-title').textContent = $('subject').textContent = subject;
    $('instructions').textContent = subscribe ?
      '请用接收早报的邮箱发送这封申请。人工确认后，你将从下一期开始收到早报。' :
      '请用原订阅邮箱发送这封申请。人工确认后，我们将停止向该地址推送。';
    $('message').textContent = body;
    $('compose').href = link.href;
    $('status').textContent = '';
    modal.showModal();
  });
}
modal.addEventListener('click', event => {
  if (event.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) modal.close();
});

async function copy(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    $('status').textContent = label + '已复制，请在邮箱中发送。';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(label === '邮箱地址' ? $('address') : modal.querySelector('.draft'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('status').textContent = '请长按或使用系统复制快捷键复制选中内容。';
  }
}
$('copy-address').onclick = () => copy(address, '邮箱地址');
$('copy-draft').onclick = () => copy(['收件人　' + address, '主题　' + $('subject').textContent, '', $('message').textContent].join('\n'), '申请内容');

// A shared link may open the application dialog, never the mail client itself.
function openSharedRequest() {
  if (!modal.showModal || modal.open) return;
  const action = location.hash.slice(1);
  if (action === 'subscribe' || action === 'unsubscribe') {
    document.querySelector('[data-action="' + action + '"]').click();
  }
}
window.addEventListener('hashchange', openSharedRequest);
modal.addEventListener('close', () => {
  if (location.hash === '#subscribe' || location.hash === '#unsubscribe') {
    history.replaceState(null, '', location.pathname + location.search);
  }
});
openSharedRequest();
