import { NewsItem, VideoItem, LiveTour, BannerItem, DiscographyItem } from '../types';

export const newsData: NewsItem[] = [
  {
    id: '1',
    artist: 'cwhw',
    date: '2026/08/27',
    category: 'LIVE',
    title: '「LAWSON presents 夏川椎菜 as mona 3rdワンマンライブ motto☆motto愛を歌おうぜ♡」にCHiCOゲスト出演決定！',
    content: '2026年12月に開催される夏川椎菜 as monaの3rdワンマンライブにCHiCOがゲスト出演することが決定いたしました！詳細はLiVEページをご確認ください。'
  },
  {
    id: '2',
    artist: 'cwhw',
    date: '2026/08/27',
    category: 'LIVE',
    title: '韓国の音楽イベント「WONDERLIVET 2026」出演決定！',
    content: '韓国にて開催される大型音楽フェス「WONDERLIVET 2026」への出演が決定いたしました！'
  },
  {
    id: '3',
    artist: 'cwhw',
    date: '2026/08/19',
    category: 'INFO',
    title: '【お知らせ】ライブ参加ルール遵守のお願い',
    content: 'CHiCO with HoneyWorksのライブ・イベントへご来場いただく皆様へ、安全で快適な公演をお楽しみいただくためのルール遵守のお願いです。'
  },
  {
    id: '4',
    artist: 'cwhw',
    date: '2026/08/05',
    category: 'INFO',
    title: 'LAWSON presents CHiCO with HoneyWorks ANNiVERSARY LiVE 2026 -はじまりの場所で- 会場物販のお知らせ',
    content: 'アニバーサリーライブ「はじまりの場所で」の会場グッズ物販の詳細情報をお知らせいたします。'
  },
  {
    id: '5',
    artist: 'chico',
    date: '2026/07/15',
    category: 'INFO',
    title: 'CHiCO 1st Album「PORTRAiT」発売記念リリースイベント＆サイン会開催決定！',
    content: 'ソロ名義初となるフルアルバム「PORTRAiT」の発売を記念して、全国5大都市にてトーク＆サイン会イベントの開催が決定しました。'
  },
  {
    id: '6',
    artist: 'cwhw',
    date: '2026/06/10',
    category: 'RELEASE',
    title: '新曲「君のせいで愛してる」各種音楽配信サービスにて先行配信スタート＆Music Video公開！',
    content: 'TVアニメオープニングテーマ「君のせいで愛してる」のフルサイズ音源配信がスタート。YouTube公式チャンネルにてミュージックビデオもプレミア公開されました。'
  }
];

export const videoData: VideoItem[] = [
  {
    id: '1',
    artist: 'cwhw',
    videoId: 'iYr7CUIeqOE',
    title: '君のせいで愛してる',
    thumbnail: '/assets/img/thumb_kiminoseide.jpg'
  },
  {
    id: '2',
    artist: 'cwhw',
    videoId: 'wM4laths4-Y',
    title: '世界は恋に落ちている'
  },
  {
    id: '3',
    artist: 'cwhw',
    videoId: 'EYiNo2kLAHw',
    title: 'プライド革命'
  },
  {
    id: '4',
    artist: 'cwhw',
    videoId: 'P_At3pIE5BU',
    title: 'アイのシナリオ'
  },
  {
    id: '5',
    artist: 'chico',
    videoId: 'eQ2JEPgtsW4',
    title: '光の射す方へ'
  },
  {
    id: '6',
    artist: 'chico',
    videoId: 'nHR8roWVIkM',
    title: 'エース'
  },
  {
    id: '7',
    artist: 'cwhw',
    videoId: 'ErqUUYWfOBo',
    title: '決戦スピリット'
  }
];

export const liveData: LiveTour[] = [
  {
    id: '1',
    tourName: 'LAWSON presents 夏川椎菜 as mona 3rdワンマンライブ motto☆motto愛を歌おうぜ♡',
    artist: 'cwhw',
    venues: [
      {
        place: '神戸国際会館 こくさいホール',
        area: '兵庫県',
        date: '2026.12.06',
        youbi: '日'
      },
      {
        place: 'Shibuya LOVEZ',
        area: '東京都',
        date: '2026.12.13',
        youbi: '日'
      },
      {
        place: 'Shibuya LOVEZ',
        area: '東京都',
        date: '2026.12.13',
        youbi: '日'
      }
    ]
  },
  {
    id: '2',
    tourName: 'WONDERLIVET 2026',
    artist: 'cwhw',
    venues: [
      {
        place: '韓国・KINTEX HALL 7・8・9・10',
        area: 'その他',
        date: '2026.11.21',
        youbi: '土'
      }
    ]
  },
  {
    id: '3',
    tourName: 'ROCK IN JAPAN FESTIVAL 2026',
    artist: 'cwhw',
    venues: [
      {
        place: '蘇我市スポーツ公園',
        area: '千葉県',
        date: '2026.09.19',
        youbi: '土'
      }
    ]
  },
  {
    id: '4',
    tourName: 'LAWSON presents CHiCO with HoneyWorks ANNiVERSARY LiVE 2026 -はじまりの場所で-',
    artist: 'cwhw',
    venues: [
      {
        place: 'Shibuya WWW',
        area: '東京都',
        date: '2026.08.06',
        youbi: '木'
      }
    ]
  }
];

export const bannerData: BannerItem[] = [
  {
    id: '1',
    title: 'CHiCO with HoneyWorks BEST ALBUM i BEST -Singles Collection-',
    image: '/assets/img/banner_ibest.jpg',
    url: '/discography/'
  },
  {
    id: '2',
    title: 'STAY WITH YOU i BEST tour 2026',
    image: '/assets/img/project_lofi_dev.jpg',
    url: '/live/'
  },
  {
    id: '3',
    title: 'CHiCO Official Fanclub CiPHER',
    image: '/assets/img/banner_ibest.jpg',
    url: 'https://chico-cipher.com/'
  }
];

export const discographyData: DiscographyItem[] = [
  {
    id: '1',
    artist: 'cwhw',
    title: 'i BEST -Singles Collection-',
    releaseDate: '2026.03.25',
    type: 'Album',
    jacketImage: '/assets/img/jacket_ibest.jpg',
    tracklist: [
      '01. 世界は恋に落ちている',
      '02. アイのシナリオ',
      '03. プライド革命',
      '04. 恋色に咲け',
      '05. カヌレ',
      '06. ウルフ',
      '07. 今日もサクラ舞う暁に',
      '08. ツインズ',
      '09. ノスタルジックレインフォール',
      '10. ヒカリ証明論',
      '11. ミスター・ダーリン',
      '12. 乙女どもよ。',
      '13. 決戦スピリット',
      '14. 鬼ノ森',
      '15. 我武者羅',
      '16. ビビっとラブ',
      '17. 君のせいで愛してる'
    ]
  },
  {
    id: '2',
    artist: 'cwhw',
    title: '君のせいで愛してる',
    releaseDate: '2026.06.10',
    type: 'Single',
    jacketImage: '/assets/img/kv/img_kv_cwhw_1.jpg',
    tracklist: [
      '01. 君のせいで愛してる',
      '02. 恋のコード (2026 ver.)',
      '03. 君のせいで愛してる (Instrumental)'
    ]
  },
  {
    id: '3',
    artist: 'chico',
    title: 'PORTRAiT',
    releaseDate: '2025.10.15',
    type: 'Album',
    jacketImage: '/assets/img/kv/img_kv_chico_1.jpg',
    tracklist: [
      '01. 光の射す方へ',
      '02. エース',
      '03. エンヴィー',
      '04. portrait of love',
      '05. prologue'
    ]
  }
];

export const profileInfo = {
  cwhw: {
    name: 'CHiCO with HoneyWorks',
    overview: `ソニーミュージック主催で実施されたアニソンとボカロに特化した全国オーディション第1回「ウタカツ！」でグランプリに選ばれた“CHiCO”と、動画共有サイトで関連動画総再生回数10億回を誇るクリエイターユニット“HoneyWorks”とのコラボユニット。\n\n2014年8月6日にTVアニメ「アオハライド」オープニングテーマ「世界は恋に落ちている」でデビュー。YouTubeの再生回数は8,000万回を突破！\nその後も「まじっく快斗1412」「銀魂」「恋は雨上がりのように」「ハイキュー!! TO THE TOP」「彼女、お借りします」など大人気TVアニメのオープニング・エンディングテーマを担当し、YouTube登録者数は100万人を超えるなど絶大な支持を集めている。`,
    history: [
      { year: '2014', event: '8月6日 シングル「世界は恋に落ちている」(TVアニメ「アオハライド」OP)でメジャーデビュー。' },
      { year: '2015', event: 'シングル「アイのシナリオ」(TVアニメ「まじっく快斗1412」OP)、「プライド革命」(TVアニメ「銀魂゜」OP)リリース。1stアルバム「世界はiに満ちている」発売。' },
      { year: '2017', event: '日本武道館にて初のワンマンライブ開催、即日ソールドアウトを記録。' },
      { year: '2020', event: '3rdアルバム「瞬く世界にiを揺らせ」リリース。中野サンプラザ等を含む全国ホールツアー開催。' },
      { year: '2024-2026', event: 'デビュー10周年イヤー突入。ベストアルバム「i BEST -Singles Collection-」発売＆全国アニバーサリーツアー開催。' }
    ]
  },
  chico: {
    name: 'CHiCO',
    overview: `CHiCO with HoneyWorksのボーカリストとして数々のヒット曲を歌い上げてきたCHiCOが、2023年夏よりソロアーティストとしての活動を本格始動。\n\n圧倒的な歌唱力と表現力、透き通るようなハイトーンボイスを武器に、多彩なクリエイターやコンポーザーとのコラボレーションを展開。アニメタイアップ曲「光の射す方へ」「エース」をはじめ、ジャンルにとらわれない新しいCHiCOの世界を切り拓いている。`,
    history: [
      { year: '2023', event: 'ソロプロジェクト始動。1stシングル「光の射す方へ」配信リリース。' },
      { year: '2024', event: 'シングル「エース」(TVアニメ「シャングリラ・フロンティア」エンディングテーマ)リリース。初のソロZeppツアー開催。' },
      { year: '2025-2026', event: '1stフルアルバム「PORTRAiT」リリース。ホールワンマンライブ開催。' }
    ]
  }
};
