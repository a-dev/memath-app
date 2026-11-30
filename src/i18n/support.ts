import type { Lang } from './ui';

export const support = {
  en: {
    title: 'Support',
    description: 'Report a bug, suggest an idea or ask a question about Memath. No account needed.',
    heading: 'Support',
    intro:
      'Found a bug, have an idea, or stuck on a level? Write to us below. No account needed, and we read every message.',
    formTitle: 'Send feedback',
    contactTitle: 'Other ways to reach us',
    contactBody: 'Prefer email? Write to',
    helpLink: 'Everything else is in the Help',
  },
  es: {
    title: 'Soporte',
    description:
      'Informa de un error, sugiere una idea o haz una pregunta sobre Memath. No necesitas una cuenta.',
    heading: 'Soporte',
    intro:
      '¿Has encontrado un error, tienes una idea o te has atascado en un nivel? Escríbenos aquí abajo. No necesitas una cuenta y leemos todos los mensajes.',
    formTitle: 'Enviar comentarios',
    contactTitle: 'Otras formas de contactarnos',
    contactBody: '¿Prefieres el correo? Escribe a',
    helpLink: 'Todo lo demás está en la Ayuda',
  },
  de: {
    title: 'Support',
    description:
      'Melde einen Fehler, schlag eine Idee vor oder stell eine Frage zu Memath. Ohne Konto.',
    heading: 'Support',
    intro:
      'Hast du einen Fehler gefunden, eine Idee oder kommst du in einem Level nicht weiter? Schreib uns über das Formular. Du brauchst kein Konto. Wir lesen jede Nachricht.',
    formTitle: 'Feedback senden',
    contactTitle: 'Weitere Kontaktmöglichkeiten',
    contactBody: 'Lieber per E-Mail? Schreib an',
    helpLink: 'Alles Weitere steht in der Hilfe',
  },
  ja: {
    title: 'サポート',
    description: 'Memathの不具合の報告、アイデアの提案、ご質問はこちらから。アカウントは不要です。',
    heading: 'サポート',
    intro:
      '不具合の報告やアイデア、レベルで困ったことなど、下のフォームからお知らせください。アカウントは不要です。届いたメッセージはすべて読んでいます。',
    formTitle: 'フィードバックを送る',
    contactTitle: 'そのほかの連絡方法',
    contactBody: 'メールをご希望の場合は、こちらまで',
    helpLink: '使い方はヘルプをご覧ください',
  } as const,
} as const satisfies Record<Lang, Record<string, string>>;

export const feedbackForm = {
  en: {
    topic: 'Topic',
    topicBug: 'Bug',
    topicIdea: 'Idea',
    topicQuestion: 'Question',
    topicPurchase: 'Purchase',
    topicOther: 'Other',
    message: 'Message',
    messageHint: 'What happened, or what would you like? 10 to 5,000 characters.',
    messageError: 'Write at least 10 characters.',
    email: 'Email (optional)',
    emailHint: 'Only if you want an answer.',
    emailError: 'This does not look like an email address.',
    platform: 'Platform (optional)',
    platformNone: 'Not sure',
    app: 'App version (optional)',
    appHint: 'In the app: “Settings” › About.',
    submit: 'Send feedback',
    sending: 'Sending…',
    note: 'We send your message, topic, email, platform and app version to our form service, Web3Forms, which emails them to us.',
    noteLink: 'How we handle it',
    success: 'Thanks, your message is on its way.',
    error: 'Your message could not be sent. Nothing you typed is lost.',
    errorMail: 'Send it by email instead',
    offline: 'The form is not connected yet, so your message goes by email.',
    offlineReady: 'Your message is ready to send.',
    offlineMail: 'Open it in your email app',
    subject: 'Memath feedback',
  },
  es: {
    topic: 'Tema',
    topicBug: 'Error',
    topicIdea: 'Idea',
    topicQuestion: 'Pregunta',
    topicPurchase: 'Compra',
    topicOther: 'Otro',
    message: 'Mensaje',
    messageHint: '¿Qué pasó o qué te gustaría? Entre 10 y 5000 caracteres.',
    messageError: 'Escribe al menos 10 caracteres.',
    email: 'Correo electrónico (opcional)',
    emailHint: 'Solo si quieres una respuesta.',
    emailError: 'Esto no parece una dirección de correo.',
    platform: 'Plataforma (opcional)',
    platformNone: 'No lo sé',
    app: 'Versión de la app (opcional)',
    appHint: 'En la app: «Ajustes» › Acerca de.',
    submit: 'Enviar comentarios',
    sending: 'Enviando…',
    note: 'Enviamos tu mensaje, tema, correo, plataforma y versión de la app a nuestro servicio de formularios, Web3Forms, que nos los reenvía por correo.',
    noteLink: 'Cómo tratamos estos datos',
    success: 'Gracias, tu mensaje va en camino.',
    error: 'No se pudo enviar tu mensaje. No se ha perdido nada de lo que escribiste.',
    errorMail: 'Envíalo por correo',
    offline: 'El formulario aún no está conectado, así que tu mensaje se envía por correo.',
    offlineReady: 'Tu mensaje está listo para enviar.',
    offlineMail: 'Ábrelo en tu app de correo',
    subject: 'Memath feedback',
  },
  de: {
    topic: 'Thema',
    topicBug: 'Fehler',
    topicIdea: 'Idee',
    topicQuestion: 'Frage',
    topicPurchase: 'Kauf',
    topicOther: 'Sonstiges',
    message: 'Nachricht',
    messageHint: 'Was ist passiert, oder was wünschst du dir? 10 bis 5.000 Zeichen.',
    messageError: 'Schreib mindestens 10 Zeichen.',
    email: 'E-Mail (optional)',
    emailHint: 'Nur wenn du eine Antwort möchtest.',
    emailError: 'Das sieht nicht nach einer E-Mail-Adresse aus.',
    platform: 'Plattform (optional)',
    platformNone: 'Weiß nicht',
    app: 'App-Version (optional)',
    appHint: 'In der App: „Einstellungen“ › Über.',
    submit: 'Feedback senden',
    sending: 'Wird gesendet…',
    note: 'Wir senden deine Nachricht, das Thema, deine E-Mail-Adresse, die Plattform und die App-Version an unseren Formulardienst Web3Forms. Dieser leitet die Angaben per E-Mail an uns weiter.',
    noteLink: 'Wie wir damit umgehen',
    success: 'Danke, deine Nachricht ist unterwegs.',
    error: 'Deine Nachricht konnte nicht gesendet werden. Deine Eingaben bleiben erhalten.',
    errorMail: 'Schick sie stattdessen per E-Mail',
    offline: 'Das Formular ist noch nicht angebunden. Du kannst deine Nachricht per E-Mail senden.',
    offlineReady: 'Deine Nachricht ist bereit zum Senden.',
    offlineMail: 'In deiner E-Mail-App öffnen',
    subject: 'Feedback zu Memath',
  },
  ja: {
    topic: 'お問い合わせ内容',
    topicBug: '不具合',
    topicIdea: 'アイデア',
    topicQuestion: '質問',
    topicPurchase: '購入',
    topicOther: 'その他',
    message: 'メッセージ',
    messageHint: '何が起きたか、またはご希望をお書きください。10〜5,000文字。',
    messageError: '10文字以上で入力してください。',
    email: 'メールアドレス（任意）',
    emailHint: '返信が必要な場合のみ入力してください。',
    emailError: 'メールアドレスの形式が正しくありません。',
    platform: 'プラットフォーム（任意）',
    platformNone: 'わからない',
    app: 'アプリのバージョン（任意）',
    appHint: 'アプリの「設定」 › このアプリについてで確認できます。',
    submit: 'フィードバックを送る',
    sending: '送信中…',
    note: 'メッセージとお問い合わせ内容、入力されたメールアドレス、プラットフォーム、アプリのバージョンをWeb3Formsに送信します。Web3Formsから私たちにメールで届きます。',
    noteLink: 'データの扱いについて',
    success: 'ありがとうございます。メッセージを送信しました。',
    error: 'メッセージを送信できませんでした。入力内容は残っています。',
    errorMail: 'かわりにメールで送る',
    offline: 'フォームでの送信はまだ利用できません。メールでお送りください。',
    offlineReady: 'メッセージを送信する準備ができました。',
    offlineMail: 'メールアプリで開く',
    subject: 'Memath feedback',
  } as const,
} as const satisfies Record<Lang, Record<string, string>>;

export const thanks = {
  en: {
    title: 'Message sent',
    description: 'Your feedback reached us.',
    heading: 'Thanks, your message is on its way.',
    body: 'If you left an email address, we will answer there.',
    back: 'Back to Support',
    home: 'Home',
  },
  es: {
    title: 'Mensaje enviado',
    description: 'Tus comentarios nos han llegado.',
    heading: 'Gracias, tu mensaje va en camino.',
    body: 'Si dejaste una dirección de correo, te responderemos a esa dirección.',
    back: 'Volver a Soporte',
    home: 'Inicio',
  },
  de: {
    title: 'Nachricht gesendet',
    description: 'Dein Feedback ist bei uns angekommen.',
    heading: 'Danke, deine Nachricht ist unterwegs.',
    body: 'Wenn du eine E-Mail-Adresse angegeben hast, antworten wir dir per E-Mail.',
    back: 'Zurück zum Support',
    home: 'Start',
  },
  ja: {
    title: 'メッセージを送信しました',
    description: 'フィードバックが届きました。',
    heading: 'ありがとうございます。メッセージを送信しました。',
    body: 'メールアドレスをご入力いただいた場合は、そちらに返信します。',
    back: 'サポートに戻る',
    home: 'ホーム',
  } as const,
} as const satisfies Record<Lang, Record<string, string>>;

export interface FaqItem {
  question: string;
  answer: string;
  /** Anchor of the full section on /help. */
  anchor: string;
}

export const faq = {
  en: {
    more: 'Read more in the Help',
    items: [
      {
        question: 'How do I restore my purchase on a new phone?',
        answer:
          'Sign in to the same Apple or Google account you bought Memath with, open Memath, then tap Restore purchases in “Settings” or on the Paywall.',
        anchor: 'unlock',
      },
      {
        question: 'How do I reset my progress?',
        answer:
          'Go to “Settings” › Reset progress and confirm. It deletes your stars, stats and “Endless” scores, and it cannot be undone. Your settings, your custom levels and the “Unlock” stay.',
        anchor: 'reset-progress',
      },
      {
        question: 'How do I change the language?',
        answer:
          'Go to “Settings” › Language and pick English, Español, Deutsch or 日本語. System follows your phone’s language.',
        anchor: 'language',
      },
      {
        question: 'Why is 7 + 4 − 2 × 3 = 27 and not 5?',
        answer:
          'Memath calculates strictly left to right, like a running total: 7 + 4 = 11, 11 − 2 = 9, 9 × 3 = 27. × and ÷ do not go first.',
        anchor: 'left-to-right',
      },
      {
        question: 'Does Memath collect my data?',
        answer:
          'No. Memath has no account, no ads and no tracking. Your progress stays on your phone. If you write to us, we get only what you send.',
        anchor: 'privacy',
      },
      {
        question: 'The app does not open or crashes. What should I send you?',
        answer:
          'Tell us what you did just before it happened, your phone model, its OS version and the app version from “Settings” › About.',
        anchor: 'troubleshooting',
      },
    ],
  },
  es: {
    more: 'Leer más en la Ayuda',
    items: [
      {
        question: '¿Cómo restauro mi compra en un teléfono nuevo?',
        answer:
          'Inicia sesión con la misma cuenta de Apple o Google con la que compraste Memath, abre Memath y toca Restaurar compras en «Ajustes» o en la pantalla Desbloquear Memath.',
        anchor: 'unlock',
      },
      {
        question: '¿Cómo borro mi progreso?',
        answer:
          'Ve a «Ajustes» › Borrar progreso y confirma. Borra tus estrellas, estadísticas y puntuaciones de «Infinito», y no se puede deshacer. Se conservan tus ajustes, los niveles que creaste y el «Desbloqueo».',
        anchor: 'reset-progress',
      },
      {
        question: '¿Cómo cambio el idioma?',
        answer:
          'Ve a «Ajustes» › Idioma y elige English, Español, Deutsch o 日本語. La opción Sistema usa el idioma de tu teléfono.',
        anchor: 'language',
      },
      {
        question: '¿Por qué 7 + 4 − 2 × 3 = 27 y no 5?',
        answer:
          'Memath calcula estrictamente de izquierda a derecha, actualizando el resultado en cada paso: 7 + 4 = 11, 11 − 2 = 9, 9 × 3 = 27. × y ÷ no tienen prioridad.',
        anchor: 'left-to-right',
      },
      {
        question: '¿Memath recopila mis datos?',
        answer:
          'No. Memath no requiere una cuenta y no tiene anuncios ni seguimiento. Tu progreso se queda en tu teléfono. Si nos escribes, solo recibimos lo que nos envías.',
        anchor: 'privacy',
      },
      {
        question: 'La app no se abre o se cierra sola. ¿Qué datos debo enviar?',
        answer:
          'Cuéntanos qué hiciste justo antes, el modelo de tu teléfono, la versión de su sistema operativo y la versión de la app en «Ajustes» › Acerca de.',
        anchor: 'troubleshooting',
      },
    ],
  },
  de: {
    more: 'Mehr in der Hilfe',
    items: [
      {
        question: 'Wie stelle ich meinen Kauf auf einem neuen Telefon wieder her?',
        answer:
          'Melde dich mit demselben Apple- oder Google-Konto an, mit dem du Memath gekauft hast, öffne Memath und tippe dann in den „Einstellungen“ oder auf dem Bildschirm Memath freischalten auf Käufe wiederherstellen.',
        anchor: 'unlock',
      },
      {
        question: 'Wie setze ich meinen Fortschritt zurück?',
        answer:
          'Geh zu „Einstellungen“ › Fortschritt zurücksetzen und bestätige. Das löscht deine Sterne, „Statistik“ und „Endlos“-Punkte und lässt sich nicht rückgängig machen. Deine Einstellungen, deine eigenen Level und die „Freischaltung“ bleiben.',
        anchor: 'reset-progress',
      },
      {
        question: 'Wie ändere ich die Sprache?',
        answer:
          'Geh zu „Einstellungen“ › Sprache und wähle English, Español, Deutsch oder 日本語. Mit „System“ übernimmt die App die Sprache deines Telefons.',
        anchor: 'language',
      },
      {
        question: 'Warum ist 7 + 4 − 2 × 3 = 27 und nicht 5?',
        answer:
          'Memath rechnet strikt von links nach rechts, mit dem jeweiligen Zwischenergebnis: 7 + 4 = 11, 11 − 2 = 9, 9 × 3 = 27. × und ÷ kommen nicht zuerst.',
        anchor: 'left-to-right',
      },
      {
        question: 'Sammelt Memath meine Daten?',
        answer:
          'Nein. Memath hat kein Konto, keine Werbung und kein Tracking. Dein Fortschritt bleibt auf deinem Telefon. Schreibst du uns, erhalten wir nur, was du schickst.',
        anchor: 'privacy',
      },
      {
        question: 'Die App lässt sich nicht öffnen oder stürzt ab. Was soll ich euch schicken?',
        answer:
          'Sag uns, was du kurz davor getan hast, dein Telefonmodell, dessen Betriebssystemversion und die App-Version unter „Einstellungen“ › Über.',
        anchor: 'troubleshooting',
      },
    ],
  },
  ja: {
    more: 'ヘルプでさらに詳しく',
    items: [
      {
        question: '新しいスマートフォンで購入を復元するには？',
        answer:
          'Memathを購入したときと同じAppleアカウントまたはGoogleアカウントでサインインし、Memathを開いて、「設定」または「アンロック」画面の「購入を復元」をタップします。',
        anchor: 'unlock',
      },
      {
        question: '進行状況をリセットするには？',
        answer:
          '「設定」 › 「進行状況をリセット」を開き、リセットを確定します。星、統計、「エンドレス」のスコアが削除され、元には戻せません。設定、自作レベル、「アンロック」は残ります。',
        anchor: 'reset-progress',
      },
      {
        question: '言語を変更するには？',
        answer:
          '「設定」 › 言語を開いて、English、Español、Deutsch、日本語から選びます。「システム」を選ぶと、スマートフォンの言語に合わせます。',
        anchor: 'language',
      },
      {
        question: '7 + 4 − 2 × 3 が 5 ではなく 27 になるのはなぜ？',
        answer:
          'Memathでは左から右へ順番に計算します。7 + 4 = 11、11 − 2 = 9、9 × 3 = 27。× や ÷ を優先するルールはありません。',
        anchor: 'left-to-right',
      },
      {
        question: 'Memathはデータを収集しますか？',
        answer:
          'いいえ。Memathにアカウントも広告もトラッキングもありません。進行状況はお使いのスマートフォンの中にだけ保存されます。ご連絡いただいた場合に受け取るのは、お送りいただいた内容だけです。',
        anchor: 'privacy',
      },
      {
        question: 'アプリが開かない、または突然終了します。何を伝えればよいですか？',
        answer:
          '問題が起きる直前の操作、端末の機種、OSのバージョン、アプリのバージョンをお知らせください。アプリのバージョンは「設定」 › 「このアプリについて」で確認できます。',
        anchor: 'troubleshooting',
      },
    ],
  },
} as const satisfies Record<Lang, { more: string; items: readonly FaqItem[] }>;
