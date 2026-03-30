// popup.js - 设置面板逻辑
(async () => {
  const input = document.getElementById('apiKeyInput');
  const status = document.getElementById('status');
  const btn = document.getElementById('saveBtn');

  // 加载已有 Key
  const { translatorApiKey } = await chrome.storage.local.get(['translatorApiKey']);
  if (translatorApiKey) input.value = translatorApiKey;

  function show(msg, type) {
    status.textContent = msg;
    status.className = `status ${type}`;
    status.style.display = 'block';
  }

  btn.addEventListener('click', async () => {
    const val = input.value.trim();
    if (!val) { show('Key 不能为空', 'err'); return; }
    await chrome.storage.local.set({ translatorApiKey: val });
    show('✅ 已保存，重启插件生效', 'ok');
  });
})();
