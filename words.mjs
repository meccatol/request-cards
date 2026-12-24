// Everything the screen says, in the 11 supported languages. No Node here: the Claude Code mod uses this file too.
export const NAMES = ["select", "open", "toAnswer", "scroll", "find", "copy", "view", "close", "accept", "again", "clear",
  "working", "done", "running", "thinking", "noAnswer", "requests", "tools", "left", "more", "noMatch", "noRequests", "notFound", "copied", "conversation", "image", "pasted", "next"];
export const WORDS = {
  en: ["select", "open", "go to answer", "scroll answer", "find", "copy answer", "change view", "close", "keep", "find again", "clear",
    "Working", "Done", "running", "Thinking", "No answer", "Requests {n}", "Tools {n}", "{n} left", "{n} more lines", "Nothing matches.", "No requests yet.", "No conversation found here.", "Copied answer {n}", "Conversation", "[image]", "[pasted text]", "next conversation"],
  ko: ["고르기", "펼치기", "답변으로", "답변 넘기기", "찾기", "답변 복사", "모양 바꾸기", "닫기", "고르기", "다시 찾기", "지우기",
    "일하는 중", "다 했음", "하는 중", "생각하는 중", "답변 없음", "요청 {n}", "작업 {n}번", "남은 시간 {n}", "{n}줄 더 있음", "찾는 글이 없습니다.", "아직 보낸 요청이 없습니다.", "여기에서 대화를 찾지 못했습니다.", "{n}번 답변을 복사했습니다", "대화", "[사진]", "[붙여 넣은 글]", "다음 대화"],
  ja: ["選択", "開く", "回答へ", "回答をスクロール", "検索", "回答をコピー", "表示切替", "閉じる", "確定", "再検索", "クリア",
    "作業中", "完了", "実行中", "考え中", "回答なし", "依頼 {n}", "ツール {n}回", "残り {n}", "あと{n}行", "一致するものはありません。", "まだ依頼はありません。", "ここに会話が見つかりません。", "{n}番の回答をコピーしました", "会話", "[画像]", "[貼り付けたテキスト]", "次の会話"],
  "zh-Hans": ["选择", "展开", "转到回答", "滚动回答", "查找", "复制回答", "切换视图", "关闭", "确定", "重新查找", "清除",
    "工作中", "已完成", "进行中", "思考中", "没有回答", "请求 {n}", "工具 {n} 次", "剩余 {n}", "还有 {n} 行", "没有匹配的内容。", "还没有请求。", "这里没有找到对话。", "已复制第 {n} 条回答", "对话", "[图片]", "[粘贴的文本]", "下一个对话"],
  "zh-Hant": ["選擇", "展開", "前往回答", "捲動回答", "尋找", "複製回答", "切換檢視", "關閉", "確定", "重新尋找", "清除",
    "工作中", "已完成", "進行中", "思考中", "沒有回答", "請求 {n}", "工具 {n} 次", "剩餘 {n}", "還有 {n} 行", "沒有符合的內容。", "還沒有請求。", "這裡找不到對話。", "已複製第 {n} 則回答", "對話", "[圖片]", "[貼上的文字]", "下一個對話"],
  de: ["auswählen", "öffnen", "zur Antwort", "Antwort blättern", "suchen", "Antwort kopieren", "Ansicht wechseln", "schließen", "übernehmen", "neu suchen", "löschen",
    "Arbeitet", "Fertig", "läuft", "Denkt nach", "Keine Antwort", "Anfragen {n}", "Werkzeuge {n}", "noch {n}", "{n} weitere Zeilen", "Keine Treffer.", "Noch keine Anfragen.", "Hier wurde keine Unterhaltung gefunden.", "Antwort {n} kopiert", "Unterhaltung", "[Bild]", "[eingefügter Text]", "nächste Unterhaltung"],
  es: ["elegir", "abrir", "ir a la respuesta", "desplazar respuesta", "buscar", "copiar respuesta", "cambiar vista", "cerrar", "aceptar", "buscar de nuevo", "borrar",
    "Trabajando", "Listo", "en curso", "Pensando", "Sin respuesta", "Peticiones {n}", "Herramientas {n}", "quedan {n}", "{n} líneas más", "No hay coincidencias.", "Aún no hay peticiones.", "No se encontró ninguna conversación aquí.", "Respuesta {n} copiada", "Conversación", "[imagen]", "[texto pegado]", "siguiente conversación"],
  fr: ["choisir", "ouvrir", "aller à la réponse", "défiler la réponse", "chercher", "copier la réponse", "changer de vue", "fermer", "valider", "chercher à nouveau", "effacer",
    "En cours", "Terminé", "en cours", "Réflexion", "Pas de réponse", "Demandes {n}", "Outils {n}", "reste {n}", "{n} lignes de plus", "Aucun résultat.", "Aucune demande pour l’instant.", "Aucune conversation trouvée ici.", "Réponse {n} copiée", "Conversation", "[image]", "[texte collé]", "conversation suivante"],
  it: ["seleziona", "apri", "vai alla risposta", "scorri risposta", "cerca", "copia risposta", "cambia vista", "chiudi", "conferma", "cerca di nuovo", "cancella",
    "Al lavoro", "Fatto", "in corso", "Sta pensando", "Nessuna risposta", "Richieste {n}", "Strumenti {n}", "restano {n}", "altre {n} righe", "Nessun risultato.", "Ancora nessuna richiesta.", "Nessuna conversazione trovata qui.", "Risposta {n} copiata", "Conversazione", "[immagine]", "[testo incollato]", "conversazione successiva"],
  "pt-BR": ["selecionar", "abrir", "ir para a resposta", "rolar resposta", "buscar", "copiar resposta", "mudar visualização", "fechar", "confirmar", "buscar de novo", "limpar",
    "Trabalhando", "Concluído", "em andamento", "Pensando", "Sem resposta", "Pedidos {n}", "Ferramentas {n}", "restam {n}", "mais {n} linhas", "Nada encontrado.", "Ainda não há pedidos.", "Nenhuma conversa encontrada aqui.", "Resposta {n} copiada", "Conversa", "[imagem]", "[texto colado]", "próxima conversa"],
  ru: ["выбрать", "открыть", "к ответу", "листать ответ", "найти", "копировать ответ", "сменить вид", "закрыть", "готово", "искать снова", "сбросить",
    "Работает", "Готово", "выполняется", "Думает", "Нет ответа", "Запросы: {n}", "Инструменты: {n}", "осталось {n}", "ещё строк: {n}", "Ничего не найдено.", "Запросов пока нет.", "Здесь не найден разговор.", "Ответ {n} скопирован", "Разговор", "[изображение]", "[вставленный текст]", "следующий разговор"],
};
export const LANGUAGES = Object.keys(WORDS);

/** "ko-KR", "zh_TW.UTF-8", "pt" and the like, to one of LANGUAGES. */
export function match(tag) {
  const t = (tag || "").replace(/_/g, "-").replace(/\..*/, "").toLowerCase();
  if (t.startsWith("zh")) return /hant|tw|hk|mo/.test(t) ? "zh-Hant" : "zh-Hans";
  if (t.startsWith("pt")) return "pt-BR";
  return LANGUAGES.find((l) => l === t.split("-")[0]) || "";
}

export const word = (lang, name, n = "") => WORDS[lang][NAMES.indexOf(name)].replace("{n}", String(n));

const unit = (lang, n, name) => new Intl.NumberFormat(lang, { style: "unit", unit: name, unitDisplay: "narrow" }).format(n);
export function durationIn(lang, ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return unit(lang, s, "second");
  if (s < 3600) return `${unit(lang, Math.floor(s / 60), "minute")} ${unit(lang, s % 60, "second")}`;
  return `${unit(lang, Math.floor(s / 3600), "hour")} ${unit(lang, Math.floor(s % 3600 / 60), "minute")}`;
}
export function agoIn(lang, at, now) {
  const m = Math.floor((now - at) / 60000), f = new Intl.RelativeTimeFormat(lang, { numeric: m < 1 ? "auto" : "always", style: "short" });
  return m < 1 ? f.format(0, "second") : m < 60 ? f.format(-m, "minute") : m < 1440 ? f.format(-Math.floor(m / 60), "hour") : f.format(-Math.floor(m / 1440), "day");
}

/** An answer as plain running text for a card: no headings, tables, code blocks or Markdown marks. */
export const firstWords = (markdown) => markdown.replace(/^\s*```[\s\S]*?(^\s*```|$(?![\s\S]))/gm, "").split("\n").map((l) => l.trim()).filter((l) => l && !/^([|#>]|-{3,})/.test(l))
  .map((l) => l.replace(/^[-*+] /, "")).join(" ").replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
