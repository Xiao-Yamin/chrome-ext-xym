// 内容脚本：监听划词，弹出翻译气泡
let tooltip = null;

function createTooltip() {
  const el = document.createElement('div');
  el.id = 'xym-translate-tooltip';
  el.style.cssText = `
    position: fixed; z-index: 2147483647;
    background: #1e1e1e; color: #e0e0e0;
    border-radius: 10px; padding: 12px 16px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px; max-width: 320px; min-width: 180px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.28);
    pointer-events: none; display: none;
    border: 1px solid rgba(255,255,255,0.08);
    line-height: 1.6;
  `;
  document.body.appendChild(el);
  return el;
}

document.addEventListener('mouseup', async (e) => {
  const selected = window.getSelection().toString().trim();
  if (!selected || selected.length > 500) {
    if (tooltip) tooltip.style.display = 'none';
    return;
  }

  if (!tooltip) tooltip = createTooltip();

  // 定位
  tooltip.style.display = 'block';
  tooltip.style.left = `${e.clientX + 12}px`;
  tooltip.style.top = `${e.clientY + 8}px`;
  tooltip.textContent = '正在翻译…';

  try {
    // 获取存储的 API Key
    const result = await chrome.storage.local.get(['translatorApiKey']);
    const apiKey = result.translatorApiKey;

    if (!apiKey) {
      tooltip.innerHTML = '<span style="color:#ff6b6b">⚠️ 请先在弹窗中配置 API Key</span>';
      return;
    }

    // 调翻译 API（OpenAI兼容格式）
    const resp = await fetch('https://openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: '你是一个简洁准确的翻译器。用户输入一段文字，请翻译成中文（如果原文是中文则翻译成英文）。只输出翻译结果，不要解释。' },
          { role: 'user', content: selected },
        ],
        max_tokens: 500,
        temperature: 0.3,
      }),
    });

    if (!resp.ok) throw new Error(`API 错误: ${resp.status}`);
    const data = await resp.json();
    const translation = data.choices?.[0]?.message?.content?.trim() || '翻译失败';

    tooltip.textContent = translation;
  } catch (err) {
    tooltip.textContent = `错误: ${err.message}`;
  }
});

// 鼠标点击后隐藏气泡
document.addEventListener('mousedown', () => {
  if (tooltip) tooltip.style.display = 'none';
});
