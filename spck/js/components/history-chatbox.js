import { getDatabaseService } from "../services/db-adapter.js";

const icon = '<i class="fa-solid fa-robot" aria-hidden="true"></i>';

export function initHistoryChatbox() {
  if (document.getElementById("history-chat-widget")) return;

  const root = document.createElement("div");
  root.id = "history-chat-widget";
  root.innerHTML = `
    <button class="history-chat-launcher" type="button" aria-label="Mở trợ lý lịch sử" aria-expanded="false">${icon}</button>
    <section class="history-chat-panel" role="dialog" aria-label="Trợ lý lịch sử" aria-modal="false" hidden>
      <header class="history-chat-header"><div><strong>Trợ lý Sử ký</strong><small>Hỏi về tư liệu lịch sử trong kho</small></div><button class="history-chat-close" type="button" aria-label="Đóng chat">×</button></header>
      <div class="history-chat-messages" aria-live="polite"><div class="history-chat-message assistant">Xin chào! Bạn muốn tìm hiểu tư liệu lịch sử nào?</div></div>
      <form class="history-chat-form"><label class="sr-only" for="history-chat-input">Câu hỏi</label><textarea id="history-chat-input" rows="1" maxlength="1200" placeholder="Nhập câu hỏi của bạn..." required></textarea><button type="submit" aria-label="Gửi câu hỏi"><i class="fa-solid fa-paper-plane"></i></button></form>
      <div class="history-chat-note">Câu trả lời dựa trên tư liệu của website.</div>
    </section>`;
  document.body.append(root);

  const launcher = root.querySelector(".history-chat-launcher");
  const panel = root.querySelector(".history-chat-panel");
  const form = root.querySelector(".history-chat-form");
  const input = root.querySelector("textarea");
  const messages = root.querySelector(".history-chat-messages");
  const close = () => { panel.hidden = true; launcher.setAttribute("aria-expanded", "false"); };
  launcher.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    launcher.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) input.focus();
  });
  root.querySelector(".history-chat-close").addEventListener("click", close);

  const appendMessage = (text, role) => {
    const node = document.createElement("div");
    node.className = `history-chat-message ${role}`;
    node.textContent = text;
    messages.append(node);
    messages.scrollTop = messages.scrollHeight;
    return node;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    appendMessage(question, "user");
    input.value = "";
    input.disabled = true;
    const pending = appendMessage("Đang tra cứu tư liệu...", "assistant");
    try {
      const results = await getDatabaseService().getEntries({ page: 1, limit: 500 });
      const allEntries = results?.data || results?.items || (Array.isArray(results) ? results : []);
      const terms = question.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) || [];
      const rankedEntries = allEntries.map((entry) => {
        const searchable = `${entry.title || ""} ${entry.era || ""} ${entry.summary || ""} ${entry.content || ""} ${(entry.tags || []).join(" ")}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        return { entry, score: terms.reduce((score, term) => score + (searchable.includes(term) ? 1 : 0), 0) };
      }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 6).map(({ entry }) => entry);
      const entries = rankedEntries.map(({ title, era, yearRange, summary, content, historicalSignificance, sources }) => ({
        title, era, yearRange, summary, content: (content || "").slice(0, 1800), historicalSignificance, sources
      }));
      const apiUrl = location.port === "5500" ? "http://localhost:3000/api/history-chat" : "/api/history-chat";
      const response = await fetch(apiUrl, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, entries })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể kết nối trợ lý lúc này.");
      pending.textContent = data.answer;
    } catch (error) {
      pending.textContent = error.message || "Không thể kết nối trợ lý. Hãy thử lại sau.";
    } finally {
      input.disabled = false;
      input.focus();
    }
  });
}

// Cho phép trang tự khởi tạo widget độc lập với navbar dùng chung.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHistoryChatbox, { once: true });
} else {
  initHistoryChatbox();
}
