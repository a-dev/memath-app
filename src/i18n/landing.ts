import type { Lang } from './ui';

export interface FeatureGroup {
  title: string;
  /** One symbol drawn in the group's tile, in the digits font. */
  mark: string;
  items: [{ icon: string; text: string }, { icon: string; text: string }];
}

export interface Screen {
  /** File name in src/assets/app-screens/{lang}/{light,dark}/, without `.png`. */
  name: string;
  alt: string;
}

export const landing = {
  en: {
    faqTitle: 'FAQ: common questions',
    description:
      'Memath is a speed math game for iPhone. Numbers and operators flash one at a time. Keep a running total and enter it before time runs out.',
    heroTitle: 'Race the Numbers',
    heroPitch:
      'Memath is a speed math game you can play in short sessions. Numbers and operators appear one symbol at a time, each replacing the last. Keep a running total and type your answer before the timer runs out.',
    demoLabel:
      'Demo: the symbols 7, plus, 4, minus, 2, times, 3 appear one at a time. The result screen then shows (7 + 4 − 2) × 3 = 27.',
    demoPause: 'Pause animation',
    demoPlay: 'Play animation',
    ruleTitle: 'One rule: left to right',
    ruleBody1:
      'Every expression is calculated strictly from left to right, with no operator precedence. So 7 + 4 − 2 × 3 means ((7 + 4) − 2) × 3, which is 27, not 5.',
    ruleBody2:
      'It is how a running total works anyway, one symbol at a time. After every round, the result screen shows the expression with brackets, so you always see how the answer was reached.',
    ruleStepsLabel: 'The running total, step by step',
    ruleLink: 'More on the left-to-right rule',
    galleryTitle: 'See it in the app',
    galleryLabel: 'App screenshots',
    galleryPrev: 'Previous screens',
    galleryNext: 'Next screens',
    featuresTitle: 'What’s inside',
    ctaTitle: 'Ready for the first round?',
    ctaBody: 'Memath is coming to iPhone and Android. No account, no ads.',
    ctaHelp: 'Read the Help',
    ctaSupport: 'Contact support',
  },
  es: {
    faqTitle: 'Preguntas frecuentes',
    description:
      'Memath es un juego de cálculo contrarreloj para iPhone. Haz la cuenta de cabeza a medida que aparecen los números y responde antes de que se acabe el tiempo.',
    heroTitle: 'Calcula contrarreloj',
    heroPitch:
      'Memath es un juego de cálculo contrarreloj para jugar en sesiones cortas. Los números y los operadores aparecen de uno en uno, cada uno en lugar del anterior. Lleva la cuenta de cabeza y escribe la respuesta antes de que se acabe el tiempo.',
    demoLabel:
      'Demostración: los símbolos 7, más, 4, menos, 2, por, 3 aparecen de uno en uno. La pantalla de resultado muestra después (7 + 4 − 2) × 3 = 27.',
    demoPause: 'Pausar animación',
    demoPlay: 'Reproducir animación',
    ruleTitle: 'Una regla: de izquierda a derecha',
    ruleBody1:
      'Cada expresión se calcula estrictamente de izquierda a derecha, sin prioridad de operadores. Así, 7 + 4 − 2 × 3 significa ((7 + 4) − 2) × 3, que es 27, no 5.',
    ruleBody2:
      'Vas actualizando el resultado con cada símbolo. Después de cada ronda, la pantalla de resultado muestra la expresión con paréntesis para que veas cómo se llega a la respuesta.',
    ruleStepsLabel: 'El cálculo, paso a paso',
    ruleLink: 'Más sobre la regla de izquierda a derecha',
    galleryTitle: 'Míralo en la app',
    galleryLabel: 'Capturas de la app',
    galleryPrev: 'Capturas anteriores',
    galleryNext: 'Capturas siguientes',
    featuresTitle: 'Qué incluye',
    ctaTitle: '¿Listo para la primera ronda?',
    ctaBody: 'Memath estará disponible para iPhone y Android. Sin cuenta, sin anuncios.',
    ctaHelp: 'Leer la Ayuda',
    ctaSupport: 'Contactar con soporte',
  },
  de: {
    faqTitle: 'FAQ: häufige Fragen',
    description:
      'Memath ist ein Rechenspiel auf Zeit fürs iPhone. Rechne im Kopf mit, wenn Zahlen und Rechenzeichen aufblitzen, und gib das Ergebnis ein, bevor die Zeit abläuft.',
    heroTitle: 'Zahlen blitzen. Du rechnest.',
    heroPitch:
      'Memath ist ein Rechenspiel auf Zeit für kurze Spielrunden. Zahlen und Rechenzeichen erscheinen einzeln auf dem Bildschirm und ersetzen jeweils das vorherige Zeichen. Rechne im Kopf mit und gib deine Antwort ein, bevor die Zeit abläuft.',
    demoLabel:
      'Demo: Die Zeichen 7, plus, 4, minus, 2, mal, 3 erscheinen nacheinander. Der Ergebnisbildschirm zeigt dann (7 + 4 − 2) × 3 = 27.',
    demoPause: 'Animation pausieren',
    demoPlay: 'Animation abspielen',
    ruleTitle: 'Eine Regel: von links nach rechts',
    ruleBody1:
      'Jeder Ausdruck wird strikt von links nach rechts berechnet, ohne Punkt-vor-Strich. 7 + 4 − 2 × 3 bedeutet also ((7 + 4) − 2) × 3, und das ergibt 27, nicht 5.',
    ruleBody2:
      'Mit jedem neuen Zeichen rechnest du mit dem Zwischenergebnis weiter. Nach jeder Runde zeigt der Ergebnisbildschirm den Ausdruck mit Klammern, damit du siehst, wie das Ergebnis zustande kommt.',
    ruleStepsLabel: 'Das Zwischenergebnis, Schritt für Schritt',
    ruleLink: 'Mehr zur Regel von links nach rechts',
    galleryTitle: 'Ein Blick in die App',
    galleryLabel: 'App-Screenshots',
    galleryPrev: 'Vorherige Ansichten',
    galleryNext: 'Nächste Ansichten',
    featuresTitle: 'Was drinsteckt',
    ctaTitle: 'Bereit für die erste Runde?',
    ctaBody: 'Memath kommt für iPhone und Android. Ohne Konto, ohne Werbung.',
    ctaHelp: 'Zur Hilfe',
    ctaSupport: 'Support kontaktieren',
  },
  ja: {
    faqTitle: 'よくある質問',
    description:
      'Memathは、制限時間内に答えを出すiPhone向けのスピード計算ゲームです。数字と記号が一つずつ現れるので、途中の答えを覚えながら計算を続けます。',
    heroTitle: '次々出る数字を、時間内に計算しよう。',
    heroPitch:
      'Memathは、短い時間で遊べるスピード計算ゲームです。数字と演算記号が一つずつ入れ替わります。頭の中で計算を続けて、時間切れになる前に答えを入力しましょう。',
    demoLabel:
      'デモ：7、プラス、4、マイナス、2、かける、3が一つずつ表示され、最後に結果画面で (7 + 4 − 2) × 3 = 27 と表示されます。',
    demoPause: 'アニメーションを一時停止',
    demoPlay: 'アニメーションを再生',
    ruleTitle: 'ルールはひとつ。左から右へ',
    ruleBody1:
      '計算はすべて左から右へ。× や ÷ を優先するルールはありません。7 + 4 − 2 × 3 は ((7 + 4) − 2) × 3 の順に計算するので、答えは5ではなく27です。',
    ruleBody2:
      '次の数字と演算記号が出たら、頭の中の計算結果を更新するだけ。各ラウンドの結果画面にはかっこ付きの式が表示され、答えに至る順番を確認できます。',
    ruleStepsLabel: '計算の流れを一つずつ確認',
    ruleLink: '左から右へ計算するルールを詳しく',
    galleryTitle: 'アプリの画面',
    galleryLabel: 'アプリのスクリーンショット',
    galleryPrev: '前の画面',
    galleryNext: '次の画面',
    featuresTitle: 'できること',
    ctaTitle: '最初のラウンドへ',
    ctaBody: 'MemathはiPhoneとAndroid向けに公開予定です。アカウント不要、広告なし。',
    ctaHelp: 'ヘルプを読む',
    ctaSupport: 'サポートに連絡',
  } as const,
} as const satisfies Record<Lang, Record<string, string>>;

const featuresSymbols = ['∞', '×', '+', '∑', '%', '∉'] as const;
const featureIcons = [
  ['🏆', '❤️'],
  ['🛠️', '🎓'],
  ['🎛️', '🔊'],
  ['🌓', '🌍'],
  ['📊', '🔥'],
  ['🔒', '📴'],
] as const;

type FeatureCopy = {
  title: FeatureGroup['title'];
  items: [string, string];
};
type CopyFor<Shape extends readonly unknown[], Copy> = { [Index in keyof Shape]: Copy };
type FeatureGroupsCopy = CopyFor<typeof featuresSymbols, FeatureCopy>;

const featureCopy = {
  en: [
    {
      title: 'Game modes',
      items: [
        'Play “Campaign” levels in four tiers, from “Easy” to “Expert”, with a boss level at the end of each tier. Every level is ten rounds, and you earn up to three stars.',
        'Take on “Endless” with three lives and expressions that get harder as you go. Beat your best score.',
      ],
    },
    {
      title: 'Guided and custom play',
      items: [
        'Build your own levels. Choose the operators, the number range, the number count, the speed and whether negative totals are allowed.',
        'One slow, guided round teaches the left-to-right rule. Replay it any time.',
      ],
    },
    {
      title: 'Sound and controls',
      items: [
        'Switch the keypad between phone and calculator layouts.',
        'Turn haptics and sound on or off to suit your play.',
      ],
    },
    {
      title: 'Display and language',
      items: [
        'Minimal design with huge numbers, in light or dark mode.',
        'In English, Spanish, German and Japanese.',
      ],
    },
    {
      title: 'Progress and stats',
      items: [
        'See your rounds, overall accuracy and accuracy per operator to find what to practice.',
        'Track your best “Endless” score and daily play streak.',
      ],
    },
    {
      title: 'Privacy and offline play',
      items: [
        'No account, no tracking, no ads.',
        'Everything stays on your device and works offline.',
      ],
    },
  ],
  es: [
    {
      title: 'Modos de juego',
      items: [
        'Juega los niveles de «Campaña» en cuatro categorías, de «Fácil» a «Experto», con un nivel jefe al final de cada una. Cada nivel tiene diez rondas y puedes ganar hasta tres estrellas.',
        'Juega a «Infinito» con tres vidas y expresiones cada vez más difíciles. Supera tu mejor puntuación.',
      ],
    },
    {
      title: 'Juego guiado y personalizado',
      items: [
        'Crea tus propios niveles. Elige los operadores, el rango de números, la cantidad de números, la velocidad y si se permiten totales negativos.',
        'Una ronda lenta y guiada te enseña la regla de izquierda a derecha. Repítela cuando quieras.',
      ],
    },
    {
      title: 'Sonido y controles',
      items: [
        'Elige un teclado con distribución de teléfono o de calculadora.',
        'Activa o desactiva la vibración y el sonido a tu gusto.',
      ],
    },
    {
      title: 'Pantalla e idioma',
      items: [
        'Diseño minimalista con números enormes, en modo claro u oscuro.',
        'En español, inglés, alemán y japonés.',
      ],
    },
    {
      title: 'Progreso y estadísticas',
      items: [
        'Consulta tus rondas, tu precisión general y tu precisión por operador para saber qué practicar.',
        'Consulta tu récord en «Infinito» y cuántos días seguidos llevas jugando.',
      ],
    },
    {
      title: 'Privacidad y juego sin conexión',
      items: [
        'Sin cuenta, sin seguimiento, sin anuncios.',
        'Todo se queda en tu dispositivo y funciona sin conexión.',
      ],
    },
  ],
  de: [
    {
      title: 'Spielmodi',
      items: [
        'Spiele die „Kampagne“ in vier Stufen, von „Leicht“ bis „Experte“, mit einem Boss-Level am Ende jeder Stufe. Jedes Level hat zehn Runden, und du bekommst bis zu drei Sterne.',
        'In „Endlos“ hast du drei Leben, und die Ausdrücke werden immer schwerer. Knack deinen Rekord.',
      ],
    },
    {
      title: 'Anleitung und eigene Level',
      items: [
        'Baue eigene Level. Wähle die Rechenarten, den Zahlenbereich, die Anzahl der Zahlen, das Tempo und ob negative Zwischenstände erlaubt sind.',
        'Eine langsame, geführte Runde erklärt die Regel von links nach rechts. Du kannst sie jederzeit wiederholen.',
      ],
    },
    {
      title: 'Ton und Steuerung',
      items: [
        'Wähle für das Tastenfeld die Anordnung eines Telefons oder eines Taschenrechners.',
        'Schalte Vibration und Ton nach Wunsch ein oder aus.',
      ],
    },
    {
      title: 'Anzeige und Sprache',
      items: [
        'Minimalistisches Design mit riesigen Zahlen, im hellen oder dunklen Modus.',
        'Verfügbar auf Deutsch, Englisch, Spanisch und Japanisch.',
      ],
    },
    {
      title: 'Fortschritt und Statistik',
      items: [
        'Sieh dir deine Runden, deine Gesamttrefferquote und die Trefferquote pro Rechenart an. So weißt du, was du üben solltest.',
        'Behalte deinen „Endlos“-Rekord und deine Serie aufeinanderfolgender Spieltage im Blick.',
      ],
    },
    {
      title: 'Privatsphäre und Offline-Spiel',
      items: [
        'Ohne Konto, ohne Tracking, ohne Werbung.',
        'Alles bleibt auf deinem Gerät und funktioniert offline.',
      ],
    },
  ],
  ja: [
    {
      title: 'ゲームモード',
      items: [
        '「キャンペーン」は「かんたん」から「エキスパート」までの4段階。各段階の最後にはボスレベルが待っています。1レベルは10ラウンドで、星を最大3つ獲得できます。',
        '「エンドレス」はライフ3つで挑戦。式はだんだん難しくなります。ベストスコアを更新しましょう。',
      ],
    },
    {
      title: 'チュートリアルと自作レベル',
      items: [
        '演算記号、数字の範囲と個数、スピードを選んで、自分のレベルを作れます。途中の計算結果をマイナスにするかどうかも設定できます。',
        'ゆっくり進む1ラウンドで、説明を読みながら左から右への計算を練習できます。何度でも試せます。',
      ],
    },
    {
      title: 'サウンドと操作',
      items: [
        'キーパッドは電話型と電卓型から選べます。',
        '振動とサウンドは好みに合わせてオン・オフできます。',
      ],
    },
    {
      title: '表示と言語',
      items: [
        '大きな数字のミニマルなデザイン。ライトモードとダークモードに対応。',
        '日本語、英語、スペイン語、ドイツ語に対応。',
      ],
    },
    {
      title: '進行状況と統計',
      items: [
        'ラウンド数、全体の正解率、演算ごとの正解率を確認して、練習する内容を見つけましょう。',
        '「エンドレス」のベストスコアと、連続プレイ日数を確認できます。',
      ],
    },
    {
      title: 'プライバシーとオフライン',
      items: [
        'アカウント不要、トラッキングなし、広告なし。',
        'データはすべて端末内に保存され、オフラインで遊べます。',
      ],
    },
  ],
} satisfies Record<Lang, FeatureGroupsCopy>;

export const features = Object.fromEntries(
  Object.entries(featureCopy).map(([lang, groups]) => [
    lang,
    groups.map(({ title, items }, index): FeatureGroup => {
      const [firstIcon, secondIcon] = featureIcons[index];
      return {
        title,
        mark: featuresSymbols[index],
        items: [
          { icon: firstIcon, text: items[0] },
          { icon: secondIcon, text: items[1] },
        ],
      };
    }),
  ]),
);

const screenNames = [
  'home',
  'displaying',
  'result-correct',
  'campaign',
  'endless',
  'stats',
] as const;
const screenCopy = {
  en: [
    '“Home”: the Memath wordmark, a Continue button and cards for “Campaign”, “Endless”, “My Levels” and “Stats”.',
    'A round in progress: one huge number on screen, with progress dots below it.',
    'The result screen: Correct!, the expression with brackets and the answer in green.',
    '“Campaign”: the “Easy” tier, with the stars earned on each level and the boss level at the end.',
    'An “Endless” miss: the expression, the right answer, your answer and the lives left as hearts.',
    '“Stats”: rounds played, accuracy, best “Endless” score, streaks and accuracy per operator.',
  ],
  es: [
    '«Inicio»: el logotipo de Memath, un botón Continuar y tarjetas de «Campaña», «Infinito», «Mis niveles» y «Estadísticas».',
    'Una ronda en curso: un número enorme en pantalla, con puntos de progreso debajo.',
    'La pantalla de resultado: ¡Correcto!, la expresión con paréntesis y la respuesta en verde.',
    '«Campaña»: la categoría «Fácil», con las estrellas ganadas en cada nivel y el nivel jefe al final.',
    'Un fallo en «Infinito»: la expresión, la respuesta correcta, tu respuesta y las vidas que te quedan, representadas por corazones.',
    '«Estadísticas»: rondas jugadas, precisión, mejor puntuación en «Infinito», rachas y precisión por operador.',
  ],
  de: [
    'Start: der Memath-Schriftzug, die Schaltfläche Weiter und Karten für „Kampagne“, „Endlos“, „Meine Level“ und „Statistik“.',
    'Eine laufende Runde: eine riesige Zahl auf dem Bildschirm, darunter Fortschrittspunkte.',
    'Der Ergebnisbildschirm: Richtig!, der Ausdruck mit Klammern und die Antwort in Grün.',
    '„Kampagne“: die Stufe „Leicht“, mit den verdienten Sternen bei jedem Level und dem Boss-Level am Ende.',
    'Ein Fehler in „Endlos“: der Ausdruck, die richtige Antwort, deine Antwort und die verbleibenden Leben als Herzen.',
    '„Statistik“: gespielte Runden, Trefferquote, „Endlos“-Rekord, Serien und Trefferquote pro Rechenart.',
  ],
  ja: [
    '「ホーム」：Memathのロゴ、「つづける」ボタン、「キャンペーン」、「エンドレス」、「マイレベル」、「統計」のカード。',
    'プレイ中のラウンド。画面には大きな数字が一つ、その下には進行状況を示す点が並んでいます。',
    '結果画面：「正解！」、かっこ付きの式、緑色で表示された答え。',
    '「キャンペーン」の「かんたん」。各レベルで獲得した星と、最後のボスレベルが表示されています。',
    '「エンドレス」での不正解：式、正しい答え、あなたの答え、ハートで示した残りライフ。',
    '「統計」：プレイしたラウンド、正解率、「エンドレス」のベストスコア、連続日数、演算ごとの正解率。',
  ],
} satisfies Record<Lang, CopyFor<typeof screenNames, Screen['alt']>>;

export const screens = Object.fromEntries(
  Object.entries(screenCopy).map(([lang, descriptions]) => [
    lang,
    descriptions.map((alt, index): Screen => ({ name: screenNames[index], alt })),
  ]),
);

export const pricing = {
  en: {
    title: 'Free to play, one purchase for the rest',
    freeTitle: 'Free',
    free: ['Tutorial', '“Easy” 1–6', 'Warm-up', 'Stats', 'Daily reminder'],
    fullTitle: 'Unlock Memath',
    full: ['“Easy” 7–12', '“Medium”, “Hard” and “Expert” levels', 'Endless', 'Custom levels'],
    note: 'One-time purchase. No ads, no subscription.',
  },
  es: {
    title: 'Empieza gratis y desbloquea el resto con una sola compra',
    freeTitle: 'Gratis',
    free: ['Tutorial', '«Fácil» 1–6', 'Calentamiento', 'Estadísticas', 'Recordatorio diario'],
    fullTitle: 'Desbloquear Memath',
    full: [
      '«Fácil» 7–12',
      'Niveles «Medio», «Difícil» y «Experto»',
      'Infinito',
      'Niveles personalizados',
    ],
    note: 'Compra única. Sin anuncios ni suscripción.',
  },
  de: {
    title: 'Starte kostenlos und schalte den Rest mit einem Kauf frei',
    freeTitle: 'Kostenlos',
    free: ['Tutorial', '„Leicht“ 1–6', 'Aufwärmen', 'Statistik', 'Tägliche Erinnerung'],
    fullTitle: 'Memath freischalten',
    full: ['„Leicht“ 7–12', 'Level in „Mittel“, „Schwer“ und „Experte“', 'Endlos', 'Eigene Level'],
    note: 'Einmaliger Kauf. Keine Werbung, kein Abo.',
  },
  ja: {
    title: '無料で始めて、買い切りですべて遊べる',
    freeTitle: '無料',
    free: ['チュートリアル', 'かんたん1〜6', 'ウォームアップ', '統計', '毎日のリマインダー'],
    fullTitle: 'Memathをアンロック',
    full: ['かんたん7〜12', 'ふつう・むずかしい・エキスパートのレベル', 'エンドレス', '自作レベル'],
    note: '買い切り。広告なし、サブスクリプションなし。',
  },
} satisfies Record<
  Lang,
  {
    title: string;
    freeTitle: string;
    free: string[];
    fullTitle: string;
    full: string[];
    note: string;
  }
>;
