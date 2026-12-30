/*
 * イベント情報の設定ファイル
 * サイト上の表記はすべてここから読み込まれます。TBD の項目は決まり次第書き換えてください。
 */
window.EVENT_CONFIG = {
  name: "UCHIKAI 2026",
  subtitle: "推し曲ビンゴ忘年会",
  tagline: "あなたの「私といえばこの曲」で、今年を締めくくろう。",

  // 開催日時（カウントダウンに使用）
  start: "2026-12-31T12:00:00+09:00",
  end: "2026-12-31T17:00:00+09:00",
  dateLabel: "2026.12.31 THU",
  timeLabel: "12:00 - 17:00",

  // 料金
  fee: 2800,
  drink: 1200,
  drinkCount: 2,

  // 申込関連
  deadline: "12/31 12:00 ビンゴカード発行開始まで",
  // Googleフォームの共有URL（例: https://forms.gle/xxxx）。空ならボタンは「準備中」表示
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdRNqoUXU_VAaV8xejtRwZplouC-KqU3q8vAoJjlCFrL3eDuw/viewform",
  // Googleフォームの埋め込みURL（…/viewform?embedded=true）。空なら埋め込みは非表示
  formEmbedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdRNqoUXU_VAaV8xejtRwZplouC-KqU3q8vAoJjlCFrL3eDuw/viewform?embedded=true",

  // 主催者連絡先
  contact: { label: "", handle: "せいたろー、とらふぃる", url: "" },

  // 当日のタイムテーブル（仮）
  schedule: [
    { time: "12:00", title: "OPEN / DJ START", note: "受付・ドリンクチケット受け取り。ビンゴカードを発行しよう" },
    { time: "12:15", title: "DJ TIME", note: "DJたちのプレイで年忘れ。ビンゴカードの発行はお早めに" },
    { time: "16:00", title: "BINGO TIME", note: "リクエスト曲を1番のみ、ランダムで15曲以上。ビンゴしたら叫んで、その場で景品受け取り" },
    { time: "16:30", title: "年忘れラストスパート", note: "締めの一曲で2026年を送り出そう" },
    { time: "17:00", title: "CLOSE", note: "良いお年を！" },
  ],

  // 会場
  venue: {
    name: "Entertainment BAR Guild",
    zip: "〒556-0005",
    address: "大阪府大阪市浪速区日本橋5-12-5 KS日本橋ビル 6F",
    note: "※ 階数は過去の情報で4Fと記載されている場合があります。最新情報は公式サイトでご確認ください。",
    site: "https://barguild.com/",
    mapQuery: "Entertainment BAR Guild 大阪市浪速区日本橋5-12-5",
  },

  // 1人あたりの申請曲数（フォームの設問数に合わせる）
  songsPerPerson: 1,

  // ビンゴタイム（リクエスト曲をランダムで流す枠）
  bingoTime: "16:00 - 16:30",

  // ビンゴカードの真ん中に必ず置く共通曲（申請曲と同じ曲でも重複しない）。null なら25マスすべてランダム
  centerSong: { title: "stone cold", artist: "FictionJunction" },

  /*
   * ビンゴ対応曲（2026/12/31 確定、音源を用意できた40曲）。カードはこの中からだけ作る。
   * 曲名・アーティスト名は正式表記。空の配列にすると、申請シートの曲からカードを作る
   */
  bingoSongs: [
    { title: "stone cold", artist: "FictionJunction" },
    { title: "BRAVE BLADE!", artist: "桜川めぐ" },
    { title: "FATE 〜on the way〜", artist: "MAI&AMI" },
    { title: "Errand", artist: "飛蘭" },
    { title: "夢のつぼみ", artist: "水瀬いのり" },
    { title: "純・アモーレ・愛", artist: "紫京院ひびき（CV.斎賀みつき）" },
    { title: "スタージェット!", artist: "せな・りえ・みき・かな from AIKATSU☆STARS!" },
    { title: "Little Match Girl", artist: "如月千早（CV.今井麻美）、萩原雪歩（CV.浅倉杏美）" },
    { title: "追想のディスペア", artist: "いとうかなこ" },
    { title: "Scarlet Ballet", artist: "May'n" },
    { title: "あんりある♡パラダイス", artist: "栗林みな実" },
    { title: "Overdrive", artist: "原田ひとみ" },
    { title: "カラフル", artist: "麻倉もも" },
    { title: "ゆめいろ学院校歌", artist: "every♥ing!" },
    { title: "Wonder Wind", artist: "ELISA" },
    { title: "LIVE for LIFE 〜狼たちの夜〜", artist: "愛美" },
    { title: "STRAIGHT JET", artist: "栗林みな実" },
    { title: "とってもサファリ", artist: "アース・スター ドリーム" },
    { title: "風の声を聴きながら", artist: "三月のパンタシア" },
    { title: "Stella-rium", artist: "鹿乃" },
    { title: "愛され損ない", artist: "マリークラウン" },
    { title: "ハートウェーブ", artist: "響ミソラ（CV.福圓美里）" },
    { title: "ラブリー☆えんじぇる!!", artist: "ave;new" },
    { title: "夢想歌", artist: "Suara" },
    { title: "サウンドスケープ", artist: "TRUE" },
    { title: "ZONE//ALONE", artist: "茅原実里" },
    { title: "輝く世界の魔法", artist: "神崎蘭子、アナスタシア、高垣楓、輿水幸子、渋谷凛" },
    { title: "さぁ", artist: "SURFACE" },
    { title: "僕の太陽", artist: "AKB48" },
    { title: "今日に恋色", artist: "May'n" },
    { title: "silky heart", artist: "堀江由衣" },
    { title: "アルティメット☆MAGIC", artist: "i☆Ris" },
    { title: "拡張プレイス", artist: "Zwei" },
    { title: "courage", artist: "戸松遥" },
    { title: "masterpiece", artist: "川田まみ" },
    { title: "Rat A Tat!!!", artist: "MILLIONSTARS" },
    { title: "ココロノツバサ", artist: "南春香（佐藤利奈）、南夏奈（井上麻里奈）、南千秋（茅原実里）" },
    { title: "やわじゃないDID!!-Catch me! To LOVEる-", artist: "Ray" },
    { title: "Golden Time", artist: "堀江由衣" },
    { title: "ハートの確率", artist: "blue drops（吉田仁美 & イカロス（CV.早見沙織））" },
  ],

  // ビンゴカードの発行開始時刻（対応曲からランダムに選んで発行）。空なら start と同じ
  cardOpenAt: "2026-12-31T12:00:00+09:00",

  // true の間、発行開始前だけカード画面に DEMO / RESET ボタンを出す（発行開始と同時に自動で消える）
  cardDemo: true,

  /*
   * 申請一覧の読み込み元
   * Googleフォームの回答スプレッドシートを「ファイル → 共有 → ウェブに公開 → CSV」で公開したURL。
   * 例: https://docs.google.com/spreadsheets/d/e/XXXX/pub?gid=0&single=true&output=csv
   * ※ 公開したシートの内容は誰でも見られます。メールアドレス等は収集しないでください。
   */
  sheetCsvUrl: [
    // 旧フォーム（会社アカウント）から移した申請 21件（2026/12/16 移行）
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRFcu1JSQyu_ksbzNpCHKaU2Cm2pxTWOKHc29NxhbVGRWukMP_kARNlLgbDELqgbA15wFvGWVOkdkQy/pub?gid=78108031&single=true&output=csv",
    // 個人アカウントの新しいフォームの回答
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRFcu1JSQyu_ksbzNpCHKaU2Cm2pxTWOKHc29NxhbVGRWukMP_kARNlLgbDELqgbA15wFvGWVOkdkQy/pub?gid=1803268787&single=true&output=csv",
  ],

  /*
   * 手動で追加する曲（フォーム外で受け付けた分や、25曲に満たない場合の補充曲など）
   * 例: { title: "曲名", artist: "アーティスト", by: "申請者のハンドルネーム" }
   */
  songs: [],
};
