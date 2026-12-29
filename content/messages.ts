/** Ready WhatsApp messages. {name}, {amount}, {bill}, {date} are filled in by the visitor; the shop name is added as the last line. */
export type Lang = 'en' | 'ta' | 'hi';

export type Blank = 'name' | 'amount' | 'bill' | 'date' | 'shop';

// TODO(client): have the Tamil and Hindi read by a native speaker before launch.
export const LANGS: { id: Lang; name: string; blanks: Record<Blank, string> }[] = [
  {
    id: 'en',
    name: 'English',
    blanks: { name: '[customer]', amount: '[amount]', bill: '[bill no.]', date: '[date]', shop: '[your shop]' },
  },
  {
    id: 'ta',
    name: 'தமிழ்',
    blanks: { name: '[பெயர்]', amount: '[தொகை]', bill: '[பில் எண்]', date: '[தேதி]', shop: '[கடை பெயர்]' },
  },
  {
    id: 'hi',
    name: 'हिन्दी',
    blanks: { name: '[नाम]', amount: '[राशि]', bill: '[बिल नंबर]', date: '[तारीख]', shop: '[दुकान का नाम]' },
  },
];

export interface Message {
  id: string;
  when: string;
  why: string;
  text: Record<Lang, string>;
}

export const MESSAGE_GROUPS: { id: string; title: string; text: string; items: Message[] }[] = [
  {
    id: 'getting-paid',
    title: 'Getting paid',
    text: 'Six messages, from two days before the due date to the thank-you at the end. The tone gets firmer. The manners stay.',
    items: [
      {
        id: 'due-soon',
        when: '2 days before it’s due',
        why: 'Nothing is late yet, so it reads as a service and not a complaint.',
        text: {
          en: 'Hello {name}, a quick note: bill {bill} for {amount} is due on {date}. Shall I send the bill again?',
          ta: 'வணக்கம் {name}, ஒரு சிறு நினைவூட்டல்: பில் {bill}, தொகை {amount}, செலுத்த வேண்டிய தேதி {date}. பில்லை மீண்டும் அனுப்பட்டுமா?',
          hi: 'नमस्ते {name}, एक छोटी सी याद: बिल {bill}, राशि {amount}, भुगतान की तारीख {date} है। क्या बिल दोबारा भेज दें?',
        },
      },
      {
        id: 'day-late',
        when: '1 day late',
        why: 'It assumes they’ve paid. Nobody has to explain anything, so it’s easy to answer.',
        text: {
          en: 'Hello {name}, bill {bill} for {amount} was due on {date}. If you’ve already paid, please send me the payment reference and I’ll mark it. Thank you.',
          ta: 'வணக்கம் {name}, பில் {bill}, தொகை {amount}, {date} அன்று செலுத்த வேண்டியது. நீங்கள் ஏற்கனவே செலுத்தியிருந்தால், பரிவர்த்தனை எண்ணை அனுப்புங்கள். பதிவு செய்து கொள்கிறோம். நன்றி.',
          hi: 'नमस्ते {name}, बिल {bill}, राशि {amount}, का भुगतान {date} को होना था। अगर आप भुगतान कर चुके हैं, तो कृपया रेफ़रेंस नंबर भेज दें। हम दर्ज कर लेंगे। धन्यवाद।',
        },
      },
      {
        id: 'week-late',
        when: '7 days late',
        why: 'It asks for a date, not for money. A date is easy to give, and you can follow it up.',
        text: {
          en: 'Hello {name}, {amount} on bill {bill} is still open. Which day this week can I expect it?',
          ta: 'வணக்கம் {name}, பில் {bill} தொகை {amount} இன்னும் நிலுவையில் உள்ளது. இந்த வாரம் எந்த நாளில் எதிர்பார்க்கலாம்?',
          hi: 'नमस्ते {name}, बिल {bill} की राशि {amount} अभी बाकी है। इस हफ़्ते किस दिन तक भुगतान की उम्मीद रखें?',
        },
      },
      {
        id: 'month-late',
        when: '30 days late',
        why: 'It says what happens next, and it leaves a door open.',
        text: {
          en: 'Hello {name}, bill {bill} for {amount} has been due since {date}. I can’t send new goods on credit until it’s settled. If paying it all at once is difficult, call me today and we’ll agree on parts.',
          ta: 'வணக்கம் {name}, பில் {bill} தொகை {amount} {date} முதல் நிலுவையில் உள்ளது. இதைச் செலுத்தும் வரை புதிய சரக்கைக் கடனில் அனுப்ப இயலாது. ஒரே தடவையில் செலுத்துவது சிரமம் என்றால், இன்று அழையுங்கள். தவணையாகச் செலுத்துவது பற்றிப் பேசிக்கொள்ளலாம்.',
          hi: 'नमस्ते {name}, बिल {bill} की राशि {amount} {date} से बाकी है। भुगतान होने तक हम उधार पर नया माल नहीं भेज पाएँगे। अगर एक साथ देना मुश्किल हो, तो आज फ़ोन करें। किस्तों में तय कर लेंगे।',
        },
      },
      {
        id: 'part-paid',
        when: 'A part payment arrives',
        why: 'It thanks them first, then puts the new balance in writing while you both remember it.',
        text: {
          en: 'Thank you {name}, your part payment for bill {bill} has reached us. The balance is {amount}. Can we expect it by {date}?',
          ta: 'நன்றி {name}, பில் {bill}-க்கு நீங்கள் அனுப்பிய பகுதித் தொகை கிடைத்தது. மீதித் தொகை {amount}. அதை {date}-க்குள் எதிர்பார்க்கலாமா?',
          hi: 'धन्यवाद {name}, बिल {bill} का आंशिक भुगतान मिल गया। अब बाकी राशि {amount} है। क्या {date} तक इसकी उम्मीद रखें?',
        },
      },
      {
        id: 'paid',
        when: 'Paid in full',
        why: 'If they only hear from you about dues, they stop reading. This one gets read.',
        text: {
          en: 'Thank you {name}. We’ve received {amount} for bill {bill}. Nothing is pending now.',
          ta: 'நன்றி {name}. பில் {bill}-க்கான தொகை {amount} கிடைத்தது. இப்போது நிலுவை எதுவும் இல்லை.',
          hi: 'धन्यवाद {name}। बिल {bill} की राशि {amount} मिल गई है। अब कुछ भी बाकी नहीं है।',
        },
      },
    ],
  },
  {
    id: 'winning-the-order',
    title: 'Winning the order',
    text: 'For quotes that go quiet, prices that get pushed and orders that are ready to leave.',
    items: [
      {
        id: 'quiet-quote',
        when: 'No reply to your quote',
        why: '“Leave it for now” is on the list, so people who were avoiding you can answer.',
        text: {
          en: 'Hello {name}, our price of {amount} holds until {date}. Would you like to go ahead, change something, or leave it for now? Any answer is fine.',
          ta: 'வணக்கம் {name}, நாங்கள் சொன்ன விலை {amount}, {date} வரை மாறாது. ஆர்டரை உறுதி செய்யலாமா, ஏதாவது மாற்ற வேண்டுமா, அல்லது இப்போதைக்கு வேண்டாமா? எந்தப் பதிலாக இருந்தாலும் சரி.',
          hi: 'नमस्ते {name}, {amount} का हमारा भाव {date} तक वही रहेगा। क्या ऑर्डर पक्का करें, कुछ बदलना है, या अभी रहने दें? जो भी जवाब हो, ठीक है।',
        },
      },
      {
        id: 'best-price',
        when: 'They want a lower price',
        why: 'A clear no, followed by something they can say yes to.',
        text: {
          en: 'Hello {name}, {amount} is my best price, so I can’t bring it down. What I can do is deliver it by {date} at no extra charge. Shall I go ahead?',
          ta: 'வணக்கம் {name}, {amount} தான் எங்கள் சிறந்த விலை. இதற்கு மேல் குறைக்க இயலாது. ஆனால் கூடுதல் கட்டணம் இல்லாமல் {date}-க்குள் டெலிவரி செய்து தருகிறோம். ஆர்டரை உறுதி செய்யலாமா?',
          hi: 'नमस्ते {name}, {amount} हमारा सबसे अच्छा भाव है, इससे कम नहीं हो पाएगा। हाँ, हम {date} तक बिना अतिरिक्त शुल्क के डिलीवरी कर देंगे। क्या ऑर्डर पक्का करें?',
        },
      },
      {
        id: 'order-ready',
        when: 'The order is ready',
        why: 'Is it ready, how much, and by when? It answers all three before they call.',
        text: {
          en: 'Hello {name}, your order is ready. The balance is {amount}. You can pay and collect it by {date}, or tell us if you’d like it delivered.',
          ta: 'வணக்கம் {name}, உங்கள் ஆர்டர் தயார். மீதித் தொகை {amount}. {date}-க்குள் பணம் செலுத்தி எடுத்துக்கொள்ளலாம். டெலிவரி வேண்டுமென்றால் சொல்லுங்கள்.',
          hi: 'नमस्ते {name}, आपका ऑर्डर तैयार है। बाकी राशि {amount} है। आप {date} तक भुगतान करके ले जा सकते हैं। डिलीवरी चाहिए, तो बता दें।',
        },
      },
    ],
  },
  {
    id: 'when-plans-change',
    title: 'When plans change',
    text: 'Bad news travels better when you’re the one who sends it.',
    items: [
      {
        id: 'delay',
        when: 'You’ll deliver late',
        why: 'You said it before they had to ask. That’s the part people remember.',
        text: {
          en: 'Hello {name}, your order will be late. The new date is {date}. I’m sorry for the trouble. If you need part of it sooner, tell me and I’ll send what I have.',
          ta: 'வணக்கம் {name}, உங்கள் ஆர்டர் வருவதற்குத் தாமதமாகும். புதிய தேதி {date}. சிரமத்திற்கு வருந்துகிறோம். ஒரு பகுதி முன்கூட்டியே வேண்டுமென்றால் சொல்லுங்கள், தயாராக இருப்பதை அனுப்புகிறோம்.',
          hi: 'नमस्ते {name}, आपके ऑर्डर में देरी होगी। नई तारीख {date} है। असुविधा के लिए खेद है। अगर कुछ सामान पहले चाहिए, तो बताएँ। जो तैयार है, वह भेज देंगे।',
        },
      },
      {
        id: 'wrong-item',
        when: 'Wrong or damaged item',
        why: 'It says sorry once, then spends the rest of the message on the fix.',
        text: {
          en: 'Hello {name}, I’m sorry about the item in bill {bill}. Please keep it aside. We’ll collect it and bring the right one by {date}. There’s nothing extra to pay.',
          ta: 'வணக்கம் {name}, பில் {bill}-ல் வந்த தவறான பொருளுக்கு வருந்துகிறோம். அதைத் தனியாக வைத்திருங்கள். {date}-க்குள் அதை எடுத்துக்கொண்டு சரியான பொருளைத் தருகிறோம். கூடுதலாக எதுவும் செலுத்த வேண்டாம்.',
          hi: 'नमस्ते {name}, बिल {bill} में गलत सामान आने के लिए खेद है। कृपया उसे अलग रख दें। हम {date} तक उसे वापस लेकर सही सामान दे देंगे। आपको कुछ अतिरिक्त नहीं देना है।',
        },
      },
      {
        id: 'renewal',
        when: 'A plan is about to end',
        why: 'Renew it or change it. Both answers keep the client.',
        text: {
          en: 'Hello {name}, your plan ends on {date}. Renewal is {amount}. Shall we renew it as it is, or would you like to change something first?',
          ta: 'வணக்கம் {name}, உங்கள் திட்டம் {date} அன்று முடிகிறது. புதுப்பிக்கும் கட்டணம் {amount}. அப்படியே புதுப்பிக்கலாமா, அல்லது ஏதாவது மாற்ற வேண்டுமா?',
          hi: 'नमस्ते {name}, आपका प्लान {date} को खत्म हो रहा है। रिन्यू करने की राशि {amount} है। क्या इसे ऐसे ही रिन्यू कर दें, या पहले कुछ बदलना चाहेंगे?',
        },
      },
    ],
  },
];

export const MESSAGE_FAQS = [
  {
    q: 'What should a payment reminder message say?',
    a: 'Four things: the bill number, the amount, the due date and one easy question, such as “Which day this week can I expect it?”. Leave out the apology and the long story.',
  },
  {
    q: 'When should I send the first payment reminder?',
    a: 'Two days before the due date. At that point nothing is late, so it isn’t a complaint. Follow up the day after the due date, a week later and at thirty days.',
  },
  {
    q: 'Do these messages go through you?',
    a: 'No. The page fills in the words on your device. Copy puts the message on your clipboard, and the WhatsApp button opens WhatsApp with the text ready. You choose who gets it.',
  },
  {
    q: 'Can I send them in Tamil or Hindi?',
    a: 'Yes. Pick the language at the top, and all twelve messages change. The date changes with it. The customer and shop names stay as you typed them.',
  },
  {
    q: 'Can YAA ERP send reminders for me?',
    a: 'Each customer’s page has a Send Reminder button. It opens WhatsApp with the balance already filled in, and you press send. AI Copilot can also prepare email reminders, and it asks you before anything goes out.',
  },
];

/** “Write your own in four lines”. */
export const FOUR_RULES: { title: string; text: string }[] = [
  {
    title: 'Say what it’s about',
    text: 'Put the number, the amount and the date in the first line. Nobody should have to scroll up to find out.',
  },
  { title: 'Assume the best', text: '“If you’ve already paid” costs nothing, and it keeps the reply friendly.' },
  { title: 'Ask one question', text: 'One easy question gets one answer. Three questions get “will check”.' },
  {
    title: 'Stop there',
    text: 'Don’t explain, don’t apologise twice and don’t add “kindly do the needful”. Short messages get answered.',
  },
];

/** Three wordings for each rule, and a likely reply to each question. Made-up names and amounts. */
export const FOUR_LINES: { name: string; lines: [string[], string[], string[], string[]]; replies: string[] }[] = [
  {
    name: 'A late bill',
    lines: [
      [
        'Hello Kumar, bill 42 for ₹12,500 was due on 20 December.',
        'Hello Kumar, this is about bill 42: ₹12,500, due on 20 December.',
        'Hello Kumar, ₹12,500 on bill 42 has been open since 20 December.',
      ],
      [
        'If you’ve already paid, please ignore this.',
        'It may have slipped past in a busy week.',
        'If something is wrong with the bill, tell me and I’ll fix it.',
      ],
      ['Which day this week can I expect it?', 'Shall I send the bill again?', 'Would two parts be easier for you?'],
      ['Thank you.', 'Thanks, Sample Traders', 'Thanks for your help.'],
    ],
    replies: ['Thursday, by UPI.', 'Yes please, I can’t find it.', 'Yes. Half today, half on the 5th.'],
  },
  {
    name: 'A late order',
    lines: [
      [
        'Hello Meena, your 6 chairs will come on Friday, not on Wednesday.',
        'Hello Meena, your order of 6 chairs is two days late. It comes on Friday.',
        'Hello Meena, a change to order 118: the 6 chairs now come on Friday, not on Wednesday.',
      ],
      [
        'I hope that still works for you.',
        'You’ll still have them before the weekend.',
        'I didn’t want you to wait at home for nothing.',
      ],
      [
        'Is Friday before noon all right?',
        'Shall we bring four of them on Wednesday?',
        'Or would you like to collect them on Thursday?',
      ],
      ['Sorry about this.', 'Sorry, and thank you.', 'Thank you, Sample Traders'],
    ],
    replies: ['After 11 is fine.', 'No, all six on Friday.', 'Thursday, around 5.'],
  },
  {
    name: 'A quotation',
    lines: [
      [
        'Hello Arun, 20 LED battens come to ₹5,664 with GST. The price holds until 5 January.',
        'Hello Arun, here’s the price for 20 LED battens: ₹5,664 with GST, until 5 January.',
        'Hello Arun, about the 20 LED battens: ₹5,664 with GST, valid until 5 January.',
      ],
      [
        'I’ve used the sizes you gave me.',
        'All 20 are here, so you won’t have to wait.',
        'If you need fewer, I’ll send a new price.',
      ],
      [
        'Shall I put them aside for you?',
        'Shall we deliver them, or will you collect?',
        'Whose name should the bill be in?',
      ],
      ['Thank you.', 'Thanks for asking us.', 'Thanks, Sample Traders'],
    ],
    replies: ['Yes, keep them for me.', 'Please deliver on Monday.', 'Arun Electricals, please.'],
  },
  {
    name: 'A renewal',
    lines: [
      [
        'Hello Divya, your yearly plan ends on 10 January. Another year is ₹24,000.',
        'Hello Divya, a note before 10 January: that’s when your yearly plan ends. Renewing is ₹24,000.',
        'Hello Divya, your plan runs until 10 January. The next year costs ₹24,000.',
      ],
      [
        'I’m guessing you’d like to keep it.',
        'Nothing changes if you renew before then.',
        'If your needs have changed, we can change the plan.',
      ],
      [
        'Shall I send the invoice today?',
        'Is a yearly plan still right for you?',
        'Do you want to talk it over first?',
      ],
      ['Thank you.', 'Thanks, Sample Studio', 'Thanks for this year.'],
    ],
    replies: ['Yes, send it today.', 'Yes, the same again.', 'Call me tomorrow at 4.'],
  },
];
