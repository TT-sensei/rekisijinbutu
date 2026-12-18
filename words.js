// words.js — 探偵ファイル（ことば図鑑）のデータ
// 時代問題・人物問題に出てくる重要語を集めた図鑑用データです。
// eraId は eras.js の単元ID、people は people.js の人物ID、eras は関連する単元IDです。
const HISTORY_WORDS = [
  // ── 縄文時代 ──
  {id:'jomon-doki', word:'縄文土器', kana:'じょうもんどき', eraId:'jomon', theme:'くらし・社会', desc:'縄（なわ）の目のような文様（もんよう）がある土器。食べ物を煮炊きしたり、木の実などを保存したりするのに使われた。', people:[], eras:['jomon']},
  {id:'tateana-jukyo', word:'竪穴住居', kana:'たてあなじゅうきょ', eraId:'jomon', theme:'くらし・社会', desc:'地面を掘り下げ、柱を立てて屋根をかけた住まい。縄文時代から弥生時代ごろまで、多くのむらで使われた。', people:[], eras:['jomon','yayoi']},
  {id:'kaizuka', word:'貝塚', kana:'かいづか', eraId:'jomon', theme:'遺跡・資料', desc:'貝殻（かいがら）や動物の骨などを捨てた跡が積もった遺跡。当時の人々が何を食べていたかを知る手がかりになる。', people:[], eras:['jomon']},
  {id:'dogu', word:'土偶', kana:'どぐう', eraId:'jomon', theme:'文化・学問', desc:'粘土（ねんど）を焼いて作った人の形の焼き物。豊かな実りなどを祈るために使われたと考えられている。', people:[], eras:['jomon']},
  {id:'sannai-maruyama', word:'三内丸山遺跡', kana:'さんないまるやまいせき', eraId:'jomon', theme:'遺跡・資料', desc:'青森県にある縄文時代の大きな集落の跡。たくさんの住居の跡や、大きな建物の柱の跡が見つかっている。', people:[], eras:['jomon']},

  // ── 弥生時代 ──
  {id:'kome-zukuri', word:'米づくり', kana:'こめづくり', eraId:'yayoi', theme:'産業・交通', desc:'大陸から伝わった米づくりが広がり、水田で米を作るようになった。米をたくわえられるようになり、むらが大きくなった。', people:[], eras:['yayoi']},
  {id:'takayuka-soko', word:'高床倉庫', kana:'たかゆかそうこ', eraId:'yayoi', theme:'くらし・社会', desc:'床を高くした倉庫。湿気（しっき）やねずみから守って、収穫した米を保存するために使われた。', people:[], eras:['yayoi']},
  {id:'dotaku', word:'銅鐸', kana:'どうたく', eraId:'yayoi', theme:'文化・学問', desc:'青銅（せいどう）で作られたつりがねの形の道具。米の豊かな実りを祈る祭りに使われたと考えられている。', people:[], eras:['yayoi']},
  {id:'yoshinogari', word:'吉野ヶ里遺跡', kana:'よしのがりいせき', eraId:'yayoi', theme:'遺跡・資料', desc:'佐賀県にある弥生時代の大規模な集落の跡。堀（ほり）や物見やぐらがあり、むらどうしの争いがあったことも分かる。', people:[], eras:['yayoi']},
  {id:'yamatai-koku', word:'邪馬台国', kana:'やまたいこく', eraId:'yayoi', theme:'人物・出来事', desc:'卑弥呼（ひみこ）が女王として治めたとされる国。中国の書物『魏志（ぎし）』倭人伝（わじんでん）に書かれている。', people:['himiko'], eras:['yayoi']},

  // ── 古墳時代 ──
  {id:'zenpo-koen-fun', word:'前方後円墳', kana:'ぜんぽうこうえんふん', eraId:'kofun', theme:'遺跡・資料', desc:'前が四角く、後ろが丸い形をした大きな古墳。大王や豪族（ごうぞく）の墓として各地に造られた。', people:[], eras:['kofun']},
  {id:'haniwa', word:'埴輪', kana:'はにわ', eraId:'kofun', theme:'文化・学問', desc:'古墳の上や周りに並べられた素焼き（すやき）の焼き物。人や動物、家などの形をしたものがある。', people:[], eras:['kofun']},
  {id:'yamato-chotei', word:'大和朝廷', kana:'やまとちょうてい', eraId:'kofun', theme:'政治・制度', desc:'奈良盆地（ならぼんち）を中心に、豪族を従えて勢力を広げた政治の中心。ヤマト王権とも呼ばれる。', people:[], eras:['kofun','asuka']},
  {id:'gozoku', word:'豪族', kana:'ごうぞく', eraId:'kofun', theme:'政治・制度', desc:'各地で力を持ち、土地や人々を治めた有力者。大きな古墳を造り、大和朝廷に仕える豪族もいた。', people:[], eras:['kofun','asuka']},
  {id:'toraijin', word:'渡来人', kana:'とらいじん', eraId:'kofun', theme:'外交・交流', desc:'朝鮮半島などから日本に移り住んだ人々。漢字や養蚕（ようさん）、機織り（はたおり）、須恵器（すえき）作りなどを伝えた。', people:[], eras:['kofun','asuka']},

  // ── 飛鳥時代 ──
  {id:'jushichijo-kenpo', word:'十七条の憲法', kana:'じゅうしちじょうのけんぽう', eraId:'asuka', theme:'政治・制度', desc:'聖徳太子（厩戸皇子）が定めた、役人の心がけを示したきまり。「和を大切にすること」などが書かれている。', people:['shotoku'], eras:['asuka']},
  {id:'kan-i-junikai', word:'冠位十二階', kana:'かんいじゅうにかい', eraId:'asuka', theme:'政治・制度', desc:'家柄（いえがら）だけでなく、能力や才能のある人を役人に取り立てる制度。冠（かんむり）の色で位を表した。', people:['shotoku'], eras:['asuka']},
  {id:'kenzuishi', word:'遣隋使', kana:'けんずいし', eraId:'asuka', theme:'外交・交流', desc:'隋（ずい）の政治や文化を学ぶため、中国へ送られた使い。小野妹子が聖徳太子の手紙を持って渡った。', people:['shotoku','imoko'], eras:['asuka']},
  {id:'taika-kaishin', word:'大化の改新', kana:'たいかのかいしん', eraId:'asuka', theme:'人物・出来事', desc:'中大兄皇子と中臣鎌足が蘇我氏（そがし）を倒して始めた政治改革。土地と人民を国のものとする公地公民（こうちこうみん）をめざした。', people:['tenchi','kamatari'], eras:['asuka','nara']},
  {id:'horyuji', word:'法隆寺', kana:'ほうりゅうじ', eraId:'asuka', theme:'文化・学問', desc:'奈良県斑鳩（いかるが）にある、聖徳太子にゆかりのある寺。五重塔（ごじゅうのとう）や金堂（こんどう）があり、飛鳥文化を代表する。', people:['shotoku'], eras:['asuka']},

  // ── 奈良時代 ──
  {id:'heijokyo', word:'平城京', kana:'へいじょうきょう', eraId:'nara', theme:'政治・制度', desc:'710年に奈良に造られた都。唐の都・長安（ちょうあん）を参考にし、碁盤（ごばん）の目のように道が整えられた。', people:[], eras:['nara']},
  {id:'ritsuryo-kokka', word:'律令国家', kana:'りつりょうこっか', eraId:'nara', theme:'政治・制度', desc:'律（りつ）という刑罰（けいばつ）のきまりと、令（りょう）という政治のしくみで、全国を治める国の形。', people:[], eras:['nara','asuka']},
  {id:'so-yo-cho', word:'租・庸・調', kana:'そ・よう・ちょう', eraId:'nara', theme:'くらし・社会', desc:'農民が国に納めた税。租は稲、庸は労役（ろうえき）の代わりの布など、調は地方の特産物（とくさんぶつ）だった。', people:[], eras:['nara']},
  {id:'todaiji', word:'東大寺', kana:'とうだいじ', eraId:'nara', theme:'文化・学問', desc:'聖武天皇が仏教の力で国を安定させようと建てた寺。大きな大仏があり、行基（ぎょうき）も建設に協力した。', people:['shomu','gyoki'], eras:['nara']},
  {id:'kentoshi', word:'遣唐使', kana:'けんとうし', eraId:'nara', theme:'外交・交流', desc:'唐の制度や文化を学ぶため、中国へ送られた使い。留学生や僧も渡り、帰国後に日本の政治や文化に役立てた。', people:['ganjin'], eras:['nara','heian']},
  {id:'shosoin', word:'正倉院', kana:'しょうそういん', eraId:'nara', theme:'遺跡・資料', desc:'東大寺の宝物を収めた倉庫。聖武天皇にゆかりのある品々や、シルクロードを通って伝わった品が残されている。', people:['shomu'], eras:['nara']},

  // ── 平安時代 ──
  {id:'heiankyo', word:'平安京', kana:'へいあんきょう', eraId:'heian', theme:'政治・制度', desc:'794年に桓武天皇（かんむてんのう）が京都に移した都。その後、長く日本の政治と文化の中心になった。', people:[], eras:['heian']},
  {id:'sekkan-seiji', word:'摂関政治', kana:'せっかんせいじ', eraId:'heian', theme:'政治・制度', desc:'藤原氏が、天皇が幼いときは摂政（せっしょう）、成人した後は関白（かんぱく）となって政治を行ったしくみ。', people:['michinaga'], eras:['heian']},
  {id:'kokufu-bunka', word:'国風文化', kana:'こくふうぶんか', eraId:'heian', theme:'文化・学問', desc:'遣唐使が止められた後、日本の風土や感情に合うように育った文化。かな文字の文学や大和絵（やまとえ）が生まれた。', people:['murasaki','seishonagon'], eras:['heian']},
  {id:'kana-moji', word:'かな文字', kana:'かなもじ', eraId:'heian', theme:'文化・学問', desc:'漢字をくずしたり、その一部を使ったりして作られた文字。日本語を書きやすくなり、女性の文学もさかんになった。', people:['murasaki','seishonagon'], eras:['heian']},
  {id:'genji-monogatari', word:'源氏物語', kana:'げんじものがたり', eraId:'heian', theme:'文化・学問', desc:'紫式部が書いた、光源氏（ひかるげんじ）を主人公とする長い物語。宮廷（きゅうてい）の貴族の生活や心の動きが描かれている。', people:['murasaki'], eras:['heian']},
  {id:'shoen', word:'荘園', kana:'しょうえん', eraId:'heian', theme:'くらし・社会', desc:'貴族や大きな寺社が持った私有地（しゆうち）。税を免除される荘園が増え、国の土地の制度は崩れていった。', people:[], eras:['heian','kamakura']},

  // ── 鎌倉時代 ──
  {id:'kamakura-bakufu', word:'鎌倉幕府', kana:'かまくらばくふ', eraId:'kamakura', theme:'政治・制度', desc:'源頼朝が鎌倉に開いた武士の政治の中心。頼朝は征夷大将軍（せいいたいしょうぐん）となり、武士による政治が始まった。', people:['yoritomo'], eras:['kamakura']},
  {id:'gokenin', word:'御家人', kana:'ごけにん', eraId:'kamakura', theme:'政治・制度', desc:'将軍と主従（しゅじゅう）の関係を結んだ武士。将軍から領地（りょうち）を保障される御恩（ごおん）を受け、戦いなどで奉公（ほうこう）した。', people:['yoritomo'], eras:['kamakura']},
  {id:'shugo-jito', word:'守護・地頭', kana:'しゅご・じとう', eraId:'kamakura', theme:'政治・制度', desc:'守護は国ごとに置かれて軍事や警察の仕事をし、地頭は荘園や公領（こうりょう）を管理して年貢（ねんぐ）を取り立てた。', people:['yoritomo'], eras:['kamakura']},
  {id:'goseibai-shikimoku', word:'御成敗式目', kana:'ごせいばいしきもく', eraId:'kamakura', theme:'政治・制度', desc:'北条泰時（ほうじょうやすとき）が定めた武士社会のきまり。領地の争いなどを裁くときの基準として使われた。', people:[], eras:['kamakura']},
  {id:'genko', word:'元寇', kana:'げんこう', eraId:'kamakura', theme:'戦争・平和', desc:'1274年と1281年に、元（げん）の軍が日本に攻めてきた出来事。幕府と御家人が戦い、暴風雨にも助けられて退けた。', people:['tokimune'], eras:['kamakura']},

  // ── 室町時代 ──
  {id:'muromachi-bakufu', word:'室町幕府', kana:'むろまちばくふ', eraId:'muromachi', theme:'政治・制度', desc:'足利尊氏が京都に開いた武士の政治の中心。尊氏は征夷大将軍となり、守護大名（しゅごだいみょう）の力を借りて政治を行った。', people:['takauji'], eras:['muromachi']},
  {id:'kinkaku', word:'金閣', kana:'きんかく', eraId:'muromachi', theme:'文化・学問', desc:'足利義満が京都の北山に建てた、金箔（きんぱく）でおおわれた三層の建物。貿易で得た富も背景にあった。', people:['yoshimitsu'], eras:['muromachi']},
  {id:'nichimin-boeki', word:'日明貿易', kana:'にちみんぼうえき', eraId:'muromachi', theme:'外交・交流', desc:'明（みん）との貿易。正式な貿易船であることを示す勘合（かんごう）という札を使い、銅銭（どうせん）や絹織物などを輸入した。', people:['yoshimitsu'], eras:['muromachi']},
  {id:'higashiyama-bunka', word:'東山文化', kana:'ひがしやまぶんか', eraId:'muromachi', theme:'文化・学問', desc:'足利義政の銀閣を中心に育った文化。茶の湯、生け花、書院造（しょいんづくり）、雪舟の水墨画（すいぼくが）などが今につながる。', people:['yoshimasa','sesshu'], eras:['muromachi']},
  {id:'onin-no-ran', word:'応仁の乱', kana:'おうにんのらん', eraId:'muromachi', theme:'戦争・平和', desc:'1467年から約11年間続いた戦い。将軍の後継ぎ争いに守護大名が加わり、京都が戦場となって戦国時代へ進んだ。', people:['yoshimasa'], eras:['muromachi','azuchi-momoyama']},

  // ── 安土桃山時代 ──
  {id:'rakuichi-rakuza', word:'楽市・楽座', kana:'らくいち・らくざ', eraId:'azuchi-momoyama', theme:'産業・交通', desc:'織田信長が進めた、商工業を自由に行える政策。座（ざ）の特権（とっけん）をなくし、城下町（じょうかまち）の発展を図った。', people:['nobunaga'], eras:['azuchi-momoyama']},
  {id:'nagashino', word:'長篠の戦い', kana:'ながしののたたかい', eraId:'azuchi-momoyama', theme:'戦争・平和', desc:'1575年の戦いで、織田信長と徳川家康の連合軍が鉄砲（てっぽう）を活用し、武田軍の騎馬隊（きばたい）を破った。', people:['nobunaga','ieyasu'], eras:['azuchi-momoyama']},
  {id:'nanban-boeki', word:'南蛮貿易', kana:'なんばんぼうえき', eraId:'azuchi-momoyama', theme:'外交・交流', desc:'ポルトガルやスペインの商人との貿易。鉄砲や火薬、生糸（きいと）などが輸入され、日本からは銀などが輸出された。', people:['nobunaga','hideyoshi'], eras:['azuchi-momoyama']},
  {id:'kirishitan', word:'キリスト教', kana:'きりすときょう', eraId:'azuchi-momoyama', theme:'文化・学問', desc:'1549年にザビエルが日本に伝えた宗教。南蛮貿易とともに広がったが、後の江戸幕府によって禁止された。', people:['xavier'], eras:['azuchi-momoyama','edo-politics']},
  {id:'taiko-kenchi', word:'太閤検地', kana:'たいこうけんち', eraId:'azuchi-momoyama', theme:'政治・制度', desc:'豊臣秀吉が全国の田畑（たはた）を測り、米の収穫量（しゅうかくりょう）を調べた調査。年貢を決める基準になった。', people:['hideyoshi'], eras:['azuchi-momoyama']},
  {id:'katanagari', word:'刀狩', kana:'かたながり', eraId:'azuchi-momoyama', theme:'政治・制度', desc:'豊臣秀吉が農民から刀や鉄砲などの武器を取り上げた政策。一揆（いっき）を防ぎ、兵農分離（へいのうぶんり）が進んだ。', people:['hideyoshi'], eras:['azuchi-momoyama','edo-politics']},

  // ── 江戸時代（政治） ──
  {id:'edo-bakufu', word:'江戸幕府', kana:'えどばくふ', eraId:'edo-politics', theme:'政治・制度', desc:'1603年に徳川家康が江戸に開いた武士の政治の中心。260年あまりの間、全国の政治を行った。', people:['ieyasu'], eras:['edo-politics']},
  {id:'bakuhan-taisei', word:'幕藩体制', kana:'ばくはんたいせい', eraId:'edo-politics', theme:'政治・制度', desc:'幕府と藩（はん）による政治のしくみ。大名が自分の領地を治めたが、幕府のきまりに従わなければならなかった。', people:['ieyasu','iemitsu'], eras:['edo-politics']},
  {id:'sankin-kotai', word:'参勤交代', kana:'さんきんこうたい', eraId:'edo-politics', theme:'政治・制度', desc:'大名が1年ごとに江戸と国元（くにもと）を往復する制度。徳川家光が制度として定め、大名には大きな費用がかかった。', people:['iemitsu'], eras:['edo-politics','edo-culture']},
  {id:'sakoku', word:'鎖国', kana:'さこく', eraId:'edo-politics', theme:'外交・交流', desc:'江戸幕府が外国との貿易や交流を制限した政策。長崎でオランダ・中国と、朝鮮や琉球（りゅうきゅう）とも窓口を持った。', people:['iemitsu'], eras:['edo-politics']},
  {id:'dejima', word:'出島', kana:'でじま', eraId:'edo-politics', theme:'外交・交流', desc:'長崎に造られた人工の島。オランダ商館（しょうかん）が置かれ、貿易や海外の情報を知る窓口になった。', people:['iemitsu'], eras:['edo-politics','edo-culture']},
  {id:'chosen-tsushinshi', word:'朝鮮通信使', kana:'ちょうせんつうしんし', eraId:'edo-politics', theme:'外交・交流', desc:'朝鮮から江戸へ送られた使節（しせつ）。将軍の交代を祝うなどし、両国の文化の交流にも役立った。', people:[], eras:['edo-politics']},

  // ── 江戸時代（産業・文化） ──
  {id:'gokaido', word:'五街道', kana:'ごかいどう', eraId:'edo-culture', theme:'産業・交通', desc:'江戸の日本橋を起点とする五つの主要な街道。東海道（とうかいどう）などに宿場（しゅくば）が整備され、人や物の移動がさかんになった。', people:[], eras:['edo-culture','edo-politics']},
  {id:'terakoya', word:'寺子屋', kana:'てらこや', eraId:'edo-culture', theme:'文化・学問', desc:'町人や農民の子どもが読み書きやそろばんを学んだ場所。庶民（しょみん）の間に教育が広がるきっかけになった。', people:[], eras:['edo-culture']},
  {id:'genroku-bunka', word:'元禄文化', kana:'げんろくぶんか', eraId:'edo-culture', theme:'文化・学問', desc:'17世紀末から18世紀初めに上方（かみがた）を中心に栄えた町人の文化。近松門左衛門の人形浄瑠璃（にんぎょうじょうるり）などが知られる。', people:['chikamatsu'], eras:['edo-culture']},
  {id:'ukiyoe', word:'浮世絵', kana:'うきよえ', eraId:'edo-culture', theme:'文化・学問', desc:'庶民の生活や各地の風景を描いた木版画（もくはんが）。歌川広重の『東海道五十三次（とうかいどうごじゅうさんつぎ）』などが有名である。', people:['hiroshige'], eras:['edo-culture']},
  {id:'kaitai-shinsho', word:'解体新書', kana:'かいたいしんしょ', eraId:'edo-culture', theme:'文化・学問', desc:'杉田玄白らがオランダの医学書を翻訳（ほんやく）して1774年に出した本。蘭学（らんがく）が発展するきっかけになった。', people:['genpaku'], eras:['edo-culture']},

  // ── 明治時代（国づくり） ──
  {id:'meiji-ishin', word:'明治維新', kana:'めいじいしん', eraId:'meiji-nation', theme:'人物・出来事', desc:'1868年に明治政府ができ、近代的な国づくりを進めた大きな変化。政治や社会のしくみが大きく改められた。', people:['takamori','toshimichi','takayoshi','meiji'], eras:['meiji-nation']},
  {id:'haihan-chiken', word:'廃藩置県', kana:'はいはんちけん', eraId:'meiji-nation', theme:'政治・制度', desc:'1871年に藩をなくして県を置いた改革。政府が役人を派遣（はけん）し、全国を統一して治められるようになった。', people:['toshimichi','takayoshi'], eras:['meiji-nation']},
  {id:'shimin-byodo', word:'四民平等', kana:'しみんびょうどう', eraId:'meiji-nation', theme:'くらし・社会', desc:'武士や農民などの身分の区別をなくし、仕事や住む場所を自由に選べるようにした。差別は完全にはなくならなかった。', people:[], eras:['meiji-nation']},
  {id:'gakusei', word:'学制', kana:'がくせい', eraId:'meiji-nation', theme:'文化・学問', desc:'1872年に出された、全国に小学校を造るための制度。6歳以上の男女が教育を受けることをめざした。', people:['fukuzawa'], eras:['meiji-nation']},
  {id:'jiyu-minken', word:'自由民権運動', kana:'じゆうみんけんうんどう', eraId:'meiji-nation', theme:'政治・制度', desc:'板垣退助らが、国会を開くことや憲法を作ること、国民の権利を認めることを求めた運動。', people:['itagaki','okuma'], eras:['meiji-nation']},
  {id:'dai-nippon-teikoku-kenpo', word:'大日本帝国憲法', kana:'だいにっぽんていこくけんぽう', eraId:'meiji-nation', theme:'政治・制度', desc:'1889年に発布（はっぷ）された憲法。天皇が主権（しゅけん）を持ち、帝国議会（ていこくぎかい）が開かれることになった。', people:['hirobumi','meiji'], eras:['meiji-nation']},

  // ── 明治時代（産業・外交） ──
  {id:'shokusan-kogyo', word:'殖産興業', kana:'しょくさんこうぎょう', eraId:'meiji-industry', theme:'産業・交通', desc:'政府が工場や鉄道などを造り、産業を育てようとした政策。富国強兵（ふこくきょうへい）をめざして進められた。', people:['toshimichi'], eras:['meiji-industry','meiji-nation']},
  {id:'tomioka-seishijo', word:'富岡製糸場', kana:'とみおかせいしじょう', eraId:'meiji-industry', theme:'産業・交通', desc:'1872年に群馬県に造られた官営（かんえい）の模範工場（もはんこうじょう）。機械で生糸を作り、輸出を増やすねらいがあった。', people:[], eras:['meiji-industry']},
  {id:'tetsudo', word:'鉄道', kana:'てつどう', eraId:'meiji-industry', theme:'産業・交通', desc:'1872年に新橋と横浜の間で初めて開通した。人や物を速く運べるようになり、産業の発展を助けた。', people:[], eras:['meiji-industry']},
  {id:'nisshin-senso', word:'日清戦争', kana:'にっしんせんそう', eraId:'meiji-industry', theme:'戦争・平和', desc:'1894年から1895年に、朝鮮をめぐって日本と清（しん）が戦った戦争。日本は下関条約（しものせきじょうやく）で台湾などを得た。', people:[], eras:['meiji-industry']},
  {id:'nichiro-senso', word:'日露戦争', kana:'にちろせんそう', eraId:'meiji-industry', theme:'戦争・平和', desc:'1904年から1905年に、満州（まんしゅう）や朝鮮をめぐって日本とロシアが戦った戦争。ポーツマス条約で講和（こうわ）した。', people:['togo','komura'], eras:['meiji-industry']},
  {id:'joyaku-kaisei', word:'条約改正', kana:'じょうやくかいせい', eraId:'meiji-industry', theme:'外交・交流', desc:'不平等条約を改める取り組み。陸奥宗光が領事裁判権（りょうじさいばんけん）をなくし、小村寿太郎が関税自主権（かんぜいじしゅけん）を回復した。', people:['mutsu','komura'], eras:['meiji-industry','meiji-nation']},

  // ── 大正・昭和時代（戦争まで） ──
  {id:'taisho-democracy', word:'大正デモクラシー', kana:'たいしょうでもくらしー', eraId:'taisho-showa-war', theme:'政治・制度', desc:'大正時代に民主主義（みんしゅしゅぎ）を求める動きが広がったこと。政党政治（せいとうせいじ）や普通選挙を求める運動が進んだ。', people:[], eras:['taisho-showa-war']},
  {id:'futsu-senkyo-ho', word:'普通選挙法', kana:'ふつうせんきょほう', eraId:'taisho-showa-war', theme:'政治・制度', desc:'1925年に定められた、納税額（のうぜいがく）に関係なく満25歳以上の男子が選挙できる法律。女性には選挙権がなかった。', people:[], eras:['taisho-showa-war','showa-postwar']},
  {id:'kanto-daishinsai', word:'関東大震災', kana:'かんとうだいしんさい', eraId:'taisho-showa-war', theme:'くらし・社会', desc:'1923年9月1日に起きた大きな地震と火災による災害。関東地方で多くの人が亡くなり、町は大きな被害を受けた。', people:[], eras:['taisho-showa-war']},
  {id:'manshu-jihen', word:'満州事変', kana:'まんしゅうじへん', eraId:'taisho-showa-war', theme:'戦争・平和', desc:'1931年に日本の関東軍（かんとうぐん）が満州を占領し、満州国を建てた出来事。日本は国際連盟（こくさいれんめい）を脱退した。', people:[], eras:['taisho-showa-war']},
  {id:'taiheiyo-senso', word:'太平洋戦争', kana:'たいへいようせんそう', eraId:'taisho-showa-war', theme:'戦争・平和', desc:'1941年に日本がアメリカやイギリスと戦い始めた戦争。アジアや太平洋の広い地域に広がり、1945年に日本は敗れた。', people:[], eras:['taisho-showa-war','showa-postwar']},
  {id:'genshi-bakudan', word:'原子爆弾', kana:'げんしばくだん', eraId:'taisho-showa-war', theme:'戦争・平和', desc:'1945年8月6日に広島、9日に長崎へ投下された爆弾。多くの人が亡くなり、放射線（ほうしゃせん）による被害も続いた。', people:[], eras:['taisho-showa-war','showa-postwar']},

  // ── 昭和時代（戦後） ──
  {id:'nihonkoku-kenpo', word:'日本国憲法', kana:'にっぽんこくけんぽう', eraId:'showa-postwar', theme:'政治・制度', desc:'1946年に公布（こうふ）され、翌年に施行（しこう）された憲法。国民主権、基本的人権の尊重、平和主義が柱である。', people:[], eras:['showa-postwar']},
  {id:'nochi-kaikaku', word:'農地改革', kana:'のうちかいかく', eraId:'showa-postwar', theme:'くらし・社会', desc:'政府が地主（じぬし）の土地を買い上げ、小作農（こさくのう）に売り渡した改革。自分の土地を持つ自作農が増えた。', people:[], eras:['showa-postwar']},
  {id:'san-francisco-joyaku', word:'サンフランシスコ平和条約', kana:'さんふらんしすこへいわじょうやく', eraId:'showa-postwar', theme:'外交・交流', desc:'1951年に結ばれ、翌年に日本が独立を回復した条約。ただし沖縄や小笠原（おがさわら）はアメリカの統治が続いた。', people:[], eras:['showa-postwar']},
  {id:'kodo-keizai-seicho', word:'高度経済成長', kana:'こうどけいざいせいちょう', eraId:'showa-postwar', theme:'産業・交通', desc:'1950年代後半から1970年代初めごろまで、日本の経済が急速に成長した時期。家電や自動車が家庭に広がった。', people:[], eras:['showa-postwar']},
  {id:'tokyo-olympic-1964', word:'東京オリンピック', kana:'とうきょうおりんぴっく', eraId:'showa-postwar', theme:'人物・出来事', desc:'1964年に東京で開かれた、アジアで初めてのオリンピック。東海道新幹線や高速道路も整備され、復興の象徴となった。', people:[], eras:['showa-postwar']},
  {id:'kogai', word:'公害', kana:'こうがい', eraId:'showa-postwar', theme:'くらし・社会', desc:'工場の排水（はいすい）や排気（はいき）などで、人の健康や自然が傷つけられること。水俣病（みなまたびょう）などが大きな問題になった。', people:[], eras:['showa-postwar','meiji-industry']}
];
