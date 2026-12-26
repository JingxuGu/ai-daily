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
const form = $('apply');
const endpoint = 'https://ai-daily-api.jingxugu.com/apply';
let sending = false;
for (const link of document.querySelectorAll('[data-action]')) {
  const subscribe = link.dataset.action === 'subscribe';
  if (!modal.showModal) continue;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', e => {
    e.preventDefault();
    $('request-title').textContent = subscribe ? '申请订阅 AI 早报' : '申请退订 AI 早报';
    $('instructions').textContent = subscribe ?
      '提交后，网站将通知维护者审核，无需自己发送邮件。' :
      '请用原订阅邮箱发送这封申请。人工确认后，我们将停止向该地址推送。';
    form.hidden = !subscribe;
    $('cancel-request').hidden = subscribe;
    $('success').hidden = true;
    $('status').textContent = '';
    $('fallback').hidden = true;
    if (!subscribe) {
      $('subject').textContent = '申请退订 AI 早报';
      $('message').textContent = '你好，请将我的发件邮箱从 AI 早报订阅名单中移除，谢谢！';
      $('compose').href = link.href + '&body=' + encodeURIComponent($('message').textContent);
    }
    modal.showModal();
    if (subscribe && !sending) $('email').focus();
  });
}

$('done').onclick = () => modal.close();
form.onsubmit = async event => {
  event.preventDefault();
  if (sending || !form.reportValidity()) return;
  if (location.protocol === 'http:' && location.hostname === 'ai-daily.jingxugu.com') {
    location.replace('https://ai-daily.jingxugu.com/#subscribe');
    return;
  }
  $('fallback').hidden = true;
  const email = $('email').value.trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  sending = true;
  $('email').readOnly = true;
  $('send').disabled = true;
  $('send').textContent = '正在提交…';
  $('status').textContent = '';
  try {
    const response = await fetch(endpoint, {
      method:'POST', credentials:'omit', referrerPolicy:'no-referrer',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({email, consent:$('agree').checked, website:$('website').value}),
      signal:controller.signal
    });
    if (form.hidden) return;
    if (response.status === 429) {
      $('status').textContent = '申请较多，请稍后再试。';
    } else if (response.status === 400) {
      $('status').textContent = '请检查邮箱地址，使用完整的英文邮箱格式。';
    } else if (response.status === 202 && (await response.json()).status === 'received') {
      form.reset();
      form.hidden = true;
      $('request-title').textContent = '申请已提交';
      $('instructions').textContent = '';
      $('success').hidden = false;
      $('done').focus();
    } else throw Error();
  } catch {
    if (!form.hidden) {
      $('status').textContent = '暂时无法确认提交结果，请稍后重试。';
      $('fallback').hidden = false;
    }
  } finally {
    clearTimeout(timer);
    sending = false;
    $('email').readOnly = false;
    $('send').disabled = false;
    $('send').textContent = '提交申请';
  }
};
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
