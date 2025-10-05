(function(){
const responses = {
  en: {
    hello: ["Hello! How can I help you today?", "Hi there — how may I assist?"],
    service: ["You can renew ID, check fines, or book appointments. What do you need?"],
    hours: ["Working hours are 08:00–16:00 (Sat-Thu)."],
    default: ["Sorry, I didn't understand. Try asking about 'visa' or 'ID'"]
  },
  ar: {
    hello: ["مرحبا! كيف أستطيع مساعدتك؟","أهلاً! ما الذي تحتاجينه؟"],
    service: ["الخدمات: تجديد الهوية، دفع المخالفات، حجز المواعيد."],
    hours: ["ساعات العمل من 08:00 إلى 16:00 (السبت-الخميس)."],
    default: ["عذراً لم أفهم، هل يمكنك إعادة صياغة السؤال؟"]
  }
};

function rand(a){return a[Math.floor(Math.random()*a.length)];}
function detectLang(text){ if(!text) return 'en'; return /[ء-ي]/.test(text) ? 'ar' : 'en'; }
function classify(msg){
  const t = msg.toLowerCase();
  if(/hello|hi|hey|مرحبا/.test(t)) return 'hello';
  if(/service|services|خدمة|خدمات|خدم/.test(t)) return 'service';
  if(/hour|hours|working|time|ساعات|العمل/.test(t)) return 'hours';
  if(/visa|تأشيرة|هجرة/.test(t)) return 'service';
  return 'default';
}

const messagesEl = document.getElementById('messages');
const inputEl = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const langSelect = document.getElementById('lang-select');

function appendMessage(text, cls){
  const div = document.createElement('div');
  div.className = 'message ' + cls;
  div.textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function botReply(userMsg){
  let lang = langSelect.value === 'auto' ? detectLang(userMsg) : langSelect.value;
  const intent = classify(userMsg);
  const pool = (responses[lang] && responses[lang][intent]) ? responses[lang][intent] : responses[lang].default;
  setTimeout(()=> appendMessage(rand(pool), 'bot'), 500 + Math.random()*700);
}

sendBtn.addEventListener('click', ()=>{
  const val = inputEl.value.trim();
  if(!val) return;
  appendMessage(val, 'user');
  inputEl.value = '';
  botReply(val);
});

inputEl.addEventListener('keypress', e=>{ if(e.key==='Enter'){ e.preventDefault(); sendBtn.click(); } });

appendMessage('Welcome to the U-Ask demo chatbot. Try English or Arabic messages.', 'bot');
})();