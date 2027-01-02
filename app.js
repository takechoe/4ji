
/* 四字熟語|読み|意味|注意 。50語ずつで1グループ。 */
var DATA = `起死回生|きしかいせい|死にかけた状態から立ち直らせること
喜色満面|きしょくまんめん|顔じゅうに喜びがあふれること
意気消沈|いきしょうちん|元気をなくして、しょんぼりすること
付和雷同|ふわらいどう|自分の考えがなく、人の意見にすぐ賛成すること
千差万別|せんさばんべつ|さまざまなちがいがあること
三寒四温|さんかんしおん|寒い日が三日、暖かい日が四日ほどくり返すこと
一念発起|いちねんほっき|あることをやりとげようと決心すること
四六時中|しろくじちゅう|一日中。いつも
二束三文|にそくさんもん|数が多くても値段がとても安いこと
自画自賛|じがじさん|自分で自分をほめること
切磋琢磨|せっさたくま|たがいにはげまし合って、みがき合うこと
呉越同舟|ごえつどうしゅう|仲の悪い者どうしが、同じ場所にいること
他力本願|たりきほんがん|他人の力をあてにすること
自業自得|じごうじとく|自分の行いのむくいを自分で受けること
十人十色|じゅうにんといろ|人の考えや好みは、それぞれちがうこと
明鏡止水|めいきょうしすい|心にくもりがなく、すみきっていること
二律背反|にりつはいはん|二つのことがぶつかり合い、両立しないこと
機会均等|きかいきんとう|だれにでも同じように機会があたえられること
枝葉末節|しようまっせつ|大事でない細かいこと
一日千秋|いちじつせんしゅう|とても待ち遠しいこと
一期一会|いちごいちえ|一生に一度だけの出会いを大切にすること
日進月歩|にっしんげっぽ|たえず進歩すること
一朝一夕|いっちょういっせき|ほんのわずかな期間
森羅万象|しんらばんしょう|この世のすべてのもの
古今東西|ここんとうざい|昔から今まで、あらゆる場所
一喜一憂|いっきいちゆう|様子が変わるたびに喜んだり心配したりすること
正真正銘|しょうしんしょうめい|うそいつわりがなく、本物であること
海千山千|うみせんやません|経験を積んで、ずるがしこくなっていること
適材適所|てきざいてきしょ|その人の能力に合った役目につけること
我田引水|がでんいんすい|自分の都合のよいように言ったりしたりすること
意味深長|いみしんちょう|言葉のうらに深い意味があること|「慎重」ではない
自問自答|じもんじとう|自分で問いかけ、自分で答えること
臨機応変|りんきおうへん|その場の様子に合わせて、適切に対応すること|「臨気」ではない
三日坊主|みっかぼうず|あきやすくて長続きしないこと
天変地異|てんぺんちい|地震や大雨など、自然界の異変
半信半疑|はんしんはんぎ|信じる気持ちと、うたがう気持ちが半分ずつあること
流言飛語|りゅうげんひご|根も葉もないうわさ
温故知新|おんこちしん|昔のことを調べて、新しい考えを得ること|「温古」ではない
以心伝心|いしんでんしん|言葉にしなくても心が通じること|「意心」ではない
公明正大|こうめいせいだい|かくしごとがなく、正しくて堂々としていること
一刀両断|いっとうりょうだん|物事を思い切ってすばやく処理すること
電光石火|でんこうせっか|動きがとてもすばやいこと
異口同音|いくどうおん|多くの人が口をそろえて同じことを言うこと|「異句」ではない
言語道断|ごんごどうだん|言葉で言えないほど、ひどいこと
単刀直入|たんとうちょくにゅう|前置きなしに、いきなり本題に入ること|「短刀」ではない
独断専行|どくだんせんこう|自分だけの判断で、勝手に行うこと
単純明快|たんじゅんめいかい|わかりやすく、はっきりしていること
一石二鳥|いっせきにちょう|一つのことをして、二つの得をすること
完全無欠|かんぜんむけつ|欠点や不足がまったくないこと|「無決」ではない
品行方正|ひんこうほうせい|行いがきちんとしていて正しいこと
急転直下|きゅうてんちょっか|様子が急に変わって、解決に向かうこと
牛飲馬食|ぎゅういんばしょく|むやみにたくさん飲んだり食べたりすること
大同小異|だいどうしょうい|細かいちがいはあるが、ほぼ同じであること
心機一転|しんきいってん|あるきっかけで、気持ちがすっかり変わること|「心気」ではない
絶体絶命|ぜったいぜつめい|追いつめられて、どうにもならないこと|「絶対」ではなく「絶体」
有名無実|ゆうめいむじつ|名ばかりで、中身がないこと
右往左往|うおうさおう|あわてて、あちこち動き回ること
顔面蒼白|がんめんそうはく|おそれやおどろきで、顔が青白くなること
一意専心|いちいせんしん|ひたすら一つのことに心を集中すること
危機一髪|ききいっぱつ|あと少しで危ないことになる状態|「一発」ではなく「一髪」
一網打尽|いちもうだじん|悪い仲間などを一度に全部とらえること
千載一遇|せんざいいちぐう|めったにないよい機会|「遇」は人偏の「偶」ではない
一触即発|いっしょくそくはつ|ちょっとしたきっかけで大事件になりそうな様子
一挙両得|いっきょりょうとく|一つの行いで二つの利益を得ること
終始一貫|しゅうしいっかん|始めから終わりまで、考えや態度が変わらないこと
表裏一体|ひょうりいったい|二つのものが切りはなせない関係にあること
二者択一|にしゃたくいつ|二つのうち、どちらか一つを選ぶこと
一挙一動|いっきょいちどう|一つ一つの動作やふるまい
一心不乱|いっしんふらん|一つのことに集中して、ほかに心を乱されないこと
千変万化|せんぺんばんか|場面に応じて、さまざまに変化すること
七転八倒|しちてんばっとう|苦しみのあまり転げ回ること
五里霧中|ごりむちゅう|どうしたらよいか見当がつかないこと|「夢中」ではなく「霧中」
四面楚歌|しめんそか|まわりがすべて敵で、味方がいないこと
朝三暮四|ちょうさんぼし|目先のちがいにとらわれ、結局は同じだと気づかないこと
花鳥風月|かちょうふうげつ|自然の美しい風景
竜頭蛇尾|りゅうとうだび|始めは勢いがよいが、終わりはふるわないこと
鶏口牛後|けいこうぎゅうご|大きな集団の下にいるより、小さな集団の長になるほうがよいこと
馬耳東風|ばじとうふう|人の意見を聞き流すこと
虎視眈々|こしたんたん|機会をじっとねらっている様子
蛍雪之功|けいせつのこう|苦労して勉学にはげんだ成果
獅子奮迅|ししふんじん|ものすごい勢いで活やくすること
猪突猛進|ちょとつもうしん|向こう見ずに、まっすぐ突き進むこと
三位一体|さんみいったい|三つのものが一つに結びつくこと
興味津々|きょうみしんしん|興味がつきないこと
意気投合|いきとうごう|たがいの気持ちがぴったり合うこと
疑心暗鬼|ぎしんあんき|うたがい出すと、何でもあやしく思えること
縦横無尽|じゅうおうむじん|思う存分に行動すること
無我夢中|むがむちゅう|我を忘れて、一つのことに熱中すること|こちらは「夢中」
悪戦苦闘|あくせんくとう|苦しい中で必死に努力すること
優柔不断|ゆうじゅうふだん|ぐずぐずして、なかなか決められないこと
一生懸命|いっしょうけんめい|命がけで物事に打ちこむこと|もとは「一所懸命」
一長一短|いっちょういったん|長所もあれば短所もあること
一進一退|いっしんいったい|進んだりもどったりすること
一部始終|いちぶしじゅう|始めから終わりまでのすべて
一目瞭然|いちもくりょうぜん|一目見ただけではっきりわかること
一騎当千|いっきとうせん|一人で千人の敵を相手にできるほど強いこと
一世一代|いっせいちだい|一生にただ一度のこと
再三再四|さいさんさいし|何度もくり返して
四苦八苦|しくはっく|非常に苦労すること
四方八方|しほうはっぽう|あらゆる方向
四角四面|しかくしめん|まじめすぎて、かたくるしいこと
七転八起|しちてんはっき|何度失敗しても立ち上がること
八方美人|はっぽうびじん|だれからもよく思われようとふるまう人
九死一生|きゅうしいっしょう|ほとんど助からないところを、かろうじて助かること
十中八九|じゅっちゅうはっく|ほとんど。おおかた
百発百中|ひゃっぱつひゃくちゅう|ねらいや予想がすべて当たること
百戦錬磨|ひゃくせんれんま|多くの経験できたえられていること
千客万来|せんきゃくばんらい|多くの客が次々に来ること
暗中模索|あんちゅうもさく|手がかりのないまま、いろいろやってみること|「模」は木偏
意気揚々|いきようよう|得意で元気いっぱいな様子
因果応報|いんがおうほう|行いのよしあしに応じたむくいがあること
右顧左眄|うこさべん|まわりを気にして、なかなか決められないこと
有為転変|ういてんぺん|世の中は常に移り変わるということ
紆余曲折|うよきょくせつ|こみ入った事情があって、あれこれ変わること
栄枯盛衰|えいこせいすい|栄えたりおとろえたりすること
温厚篤実|おんこうとくじつ|おだやかで、まじめで情が深いこと
音信不通|おんしんふつう|便りや連絡がまったくないこと
開口一番|かいこういちばん|口を開いて最初に
外柔内剛|がいじゅうないごう|見かけはやさしいが、心はしっかりしていること
一日一善|いちにちいちぜん|一日に一つ、よい行いをすること
画竜点睛|がりょうてんせい|物事を完成させる最後の大事な仕上げ|「睛」は目偏（ひとみ）
感慨無量|かんがいむりょう|身にしみて深く感じること
起承転結|きしょうてんけつ|文章や話の組み立ての順序
奇想天外|きそうてんがい|ふつうでは思いつかないほど変わっていること
喜怒哀楽|きどあいらく|喜び、いかり、悲しみ、楽しみなどの感情
旧態依然|きゅうたいいぜん|昔のままで進歩がないこと|「以前」ではない
驚天動地|きょうてんどうち|世間をひどくおどろかせること
玉石混交|ぎょくせきこんこう|すぐれたものと、おとったものが入りまじること
空前絶後|くうぜんぜつご|過去にもなく、これからもないと思われること
群雄割拠|ぐんゆうかっきょ|多くの実力者が勢力を争うこと
軽挙妄動|けいきょもうどう|深く考えずに軽はずみに行動すること
厚顔無恥|こうがんむち|ずうずうしくて、恥を知らないこと|「無知」ではない
公平無私|こうへいむし|自分の利益を考えず、公平であること
孤軍奮闘|こぐんふんとう|助けのない中で、一人でがんばること
五分五分|ごぶごぶ|力などに差がないこと
再起不能|さいきふのう|ふたたび立ち直れないこと
才色兼備|さいしょくけんび|すぐれた才能と美しい姿の両方をそなえること
山紫水明|さんしすいめい|山や川の景色が美しいこと
自給自足|じきゅうじそく|必要なものを自分で作ってまかなうこと
自由自在|じゆうじざい|思いのままにできること
自暴自棄|じぼうじき|やけになること
時代錯誤|じだいさくご|時代に合わない古い考えややり方
質実剛健|しつじつごうけん|かざりけがなく、まじめで、たくましいこと
弱肉強食|じゃくにくきょうしょく|強いものが弱いものをえじきにして栄えること
十年一日|じゅうねんいちじつ|長い間、少しも変わらないこと
主客転倒|しゅかくてんとう|大事なことと、そうでないことが逆になること
取捨選択|しゅしゃせんたく|必要なものを選び、不要なものをすてること
首尾一貫|しゅびいっかん|始めから終わりまで、すじが通っていること
順風満帆|じゅんぷうまんぱん|物事がすべて順調に進むこと
初志貫徹|しょしかんてつ|最初に決めた志を最後までつらぬくこと
支離滅裂|しりめつれつ|ばらばらで、まとまりがないこと
神出鬼没|しんしゅつきぼつ|どこにでも現れたり消えたりすること
真剣勝負|しんけんしょうぶ|本気で勝ち負けを争うこと
針小棒大|しんしょうぼうだい|小さなことを大げさに言うこと
新進気鋭|しんしんきえい|新しく現れて、勢いがさかんなこと
晴耕雨読|せいこううどく|晴れた日は畑仕事、雨の日は読書をする暮らし
清廉潔白|せいれんけっぱく|心が清く、やましいところがないこと
誠心誠意|せいしんせいい|まごころをこめること
正々堂々|せいせいどうどう|態度が正しくて立派なこと
青天白日|せいてんはくじつ|うたがいが晴れて、無実だとわかること
前代未聞|ぜんだいみもん|今までに聞いたことがないようなこと
前途多難|ぜんとたなん|行く先に多くの困難があること
前途洋々|ぜんとようよう|将来が大きく開けて、希望に満ちていること
前人未到|ぜんじんみとう|今までだれも行きついたことがないこと
先見之明|せんけんのめい|先のことを見通す力
戦々恐々|せんせんきょうきょう|びくびくと、おそれる様子
相思相愛|そうしそうあい|たがいに愛し合っていること
率先垂範|そっせんすいはん|自分が先に立って手本を示すこと
大器晩成|たいきばんせい|大人物は、ゆっくり時間をかけて成長すること
大義名分|たいぎめいぶん|行動のもとになる正しい理由
大胆不敵|だいたんふてき|度胸があって、何もおそれないこと
大言壮語|たいげんそうご|できそうもない大きなことを言うこと
昼夜兼行|ちゅうやけんこう|昼も夜も休まずに行うこと
朝令暮改|ちょうれいぼかい|命令や方針がすぐに変わって、あてにならないこと
直情径行|ちょくじょうけいこう|思ったとおりに、そのまま行動すること
徹頭徹尾|てっとうてつび|最初から最後まで
天衣無縫|てんいむほう|かざりけがなく、自然であること
当意即妙|とういそくみょう|その場に合わせて、すばやく気のきいた対応をすること
東奔西走|とうほんせいそう|あちこち忙しくかけ回ること
同工異曲|どうこういきょく|見かけはちがうが、中身はほとんど同じこと
独立独歩|どくりつどっぽ|人にたよらず、自分の信じる道を進むこと
内憂外患|ないゆうがいかん|内にも外にも心配ごとがあること
南船北馬|なんせんほくば|あちこち旅をして回ること
二人三脚|ににんさんきゃく|二人が力を合わせて物事を行うこと
破顔一笑|はがんいっしょう|顔をほころばせて、にっこり笑うこと
博学多才|はくがくたさい|知識が広く、才能が豊かなこと
波乱万丈|はらんばんじょう|変化がはげしく、劇的であること
美辞麗句|びじれいく|うわべをかざった美しい言葉
百鬼夜行|ひゃっきやこう|多くの悪人がわがもの顔にふるまうこと
風光明媚|ふうこうめいび|自然の景色が美しいこと
不言実行|ふげんじっこう|あれこれ言わずに、やるべきことを行うこと
不即不離|ふそくふり|つきすぎず、はなれすぎない関係
一問一答|いちもんいっとう|一つの質問に一つずつ答えること
不眠不休|ふみんふきゅう|眠らず休まずに、物事をすること
粉骨砕身|ふんこつさいしん|力の限りをつくすこと
平身低頭|へいしんていとう|体を低くして、ひたすらあやまること
片言隻語|へんげんせきご|ほんの短い言葉
暴飲暴食|ぼういんぼうしょく|度をこして飲んだり食べたりすること
傍若無人|ぼうじゃくぶじん|まわりを気にせず、勝手にふるまうこと
抱腹絶倒|ほうふくぜっとう|腹をかかえて大笑いすること
本末転倒|ほんまつてんとう|大事なことと、つまらないことを取りちがえること
満場一致|まんじょういっち|その場の全員の意見が同じになること
満身創痍|まんしんそうい|体じゅう傷だらけであること
無味乾燥|むみかんそう|おもしろみも味わいもないこと
無理難題|むりなんだい|とてもできないような要求
無病息災|むびょうそくさい|病気をせず、健康であること
明朗快活|めいろうかいかつ|明るくて、はきはきしていること
名実一体|めいじついったい|評判と中身が一致していること
面目躍如|めんもくやくじょ|その人らしさや評価が、いきいきと表れること
門外不出|もんがいふしゅつ|大切にして、外に持ち出さないこと
問答無用|もんどうむよう|話し合う必要がないこと
唯一無二|ゆいいつむに|ただ一つだけで、ほかにないこと
勇猛果敢|ゆうもうかかん|勇ましくて、決断力があること
悠々自適|ゆうゆうじてき|のんびりと、思いのままに暮らすこと
有言実行|ゆうげんじっこう|言ったことを必ず実行すること
油断大敵|ゆだんたいてき|気をゆるめることが、失敗のもとになること
用意周到|よういしゅうとう|準備が行き届いて、ぬかりがないこと
羊頭狗肉|ようとうくにく|見かけは立派だが、中身がともなわないこと
理路整然|りろせいぜん|話や考えのすじ道が通っていること
離合集散|りごうしゅうさん|はなれたり集まったりすること
利害得失|りがいとくしつ|利益と損失
老若男女|ろうにゃくなんにょ|年れいや性別に関係なく、すべての人
和気藹々|わきあいあい|なごやかで、楽しい雰囲気
和洋折衷|わようせっちゅう|日本風と西洋風をうまく取り合わせること
和魂洋才|わこんようさい|日本の精神を保ちながら、西洋の学問を取り入れること
質疑応答|しつぎおうとう|質問することと、それに答えること
安全第一|あんぜんだいいち|何よりも安全を大切にすること
威風堂々|いふうどうどう|おごそかで、立派な様子
隠忍自重|いんにんじちょう|がまんして、軽はずみな行動をしないこと
雲散霧消|うんさんむしょう|あとかたもなく消えてなくなること
依怙贔屓|えこひいき|気に入った人だけを特にかわいがること
岡目八目|おかめはちもく|当事者より、そばで見る人のほうがよくわかること
快刀乱麻|かいとうらんま|こみ入った問題を、あざやかに解決すること
勧善懲悪|かんぜんちょうあく|よい行いをすすめ、悪い行いをこらしめること
閑話休題|かんわきゅうだい|それはさておき、と話を本すじにもどす言葉
気宇壮大|きうそうだい|心構えや考えが大きくて立派なこと
九牛一毛|きゅうぎゅういちもう|多くの中の、ごくわずかな部分
議論百出|ぎろんひゃくしゅつ|さまざまな意見がたくさん出ること
金科玉条|きんかぎょくじょう|いちばん大切にして守る決まり
故事来歴|こじらいれき|物事の古くからのいわれや歴史
山海珍味|さんかいちんみ|山や海でとれた、めずらしいごちそう
色即是空|しきそくぜくう|形あるすべてのものは、実体がないという教え
杓子定規|しゃくしじょうぎ|決まりにこだわり、融通がきかないこと
熟慮断行|じゅくりょだんこう|よく考えたうえで、思い切って行うこと
笑止千万|しょうしせんばん|ひどくばかばかしいこと
信賞必罰|しんしょうひつばつ|手がらには賞を、罪には罰を必ず与えること
人事不省|じんじふせい|意識を失うこと
酔生夢死|すいせいむし|何もせず、ぼんやりと一生を終えること
青天霹靂|せいてんへきれき|突然起こる、思いがけない出来事|「晴天」ではなく「青天」
千軍万馬|せんぐんばんば|多くの経験を積んでいること
即断即決|そくだんそっけつ|その場ですぐに判断して決めること
泰然自若|たいぜんじじゃく|落ち着いていて、少しも動じないこと
多事多難|たじたなん|事件や困難が多いこと
多種多様|たしゅたよう|種類や様子がさまざまであること
知行合一|ちこうごういつ|知ることと行うことは一つであるという考え
一心一意|いっしんいちい|一つのことに心を集中すること
天真爛漫|てんしんらんまん|かざりけがなく、無邪気なこと
天下泰平|てんかたいへい|世の中がよく治まって平和なこと
同床異夢|どうしょういむ|同じ仲間でも、考えがちがうこと
八面六臂|はちめんろっぴ|一人で何人分もの働きをすること
無為徒食|むいとしょく|何もしないで、ただ食べて暮らすこと
一心同体|いっしんどうたい|二人以上が、心も体も一つのように結びつくこと
一刻千金|いっこくせんきん|わずかな時間が、とても大切で価値があること
四捨五入|ししゃごにゅう|四以下は切り捨て、五以上は切り上げる計算
春夏秋冬|しゅんかしゅうとう|四つの季節。一年中
試行錯誤|しこうさくご|失敗をくり返しながら、方法を見つけていくこと
事実無根|じじつむこん|事実にもとづいていないこと
言行一致|げんこういっち|言うことと行うことが同じであること
公私混同|こうしこんどう|仕事のことと個人のことを区別しないこと
孤立無援|こりつむえん|ひとりぼっちで、助けがないこと
才気煥発|さいきかんぱつ|すぐれた頭の働きが、外にあらわれること
三々五々|さんさんごご|少人数ずつ、ばらばらに行き来する様子
自己満足|じこまんぞく|自分だけで満足すること
諸行無常|しょぎょうむじょう|この世のすべては、移り変わるということ
人海戦術|じんかいせんじゅつ|多くの人を使って、物事をやりとげる方法
人跡未踏|じんせきみとう|まだ人が足をふみ入れたことがないこと
青息吐息|あおいきといき|非常に困って、ため息をつく様子
全身全霊|ぜんしんぜんれい|体と心のすべて
先手必勝|せんてひっしょう|先に仕かけたほうが必ず勝つこと
創意工夫|そういくふう|新しいことを考え出して、工夫すること
速戦即決|そくせんそっけつ|一気に勝負をつけること
適者生存|てきしゃせいぞん|環境に合ったものだけが生き残ること
東西南北|とうざいなんぼく|四つの方角。あらゆる方向
日常茶飯|にちじょうさはん|ごくありふれたこと
博覧強記|はくらんきょうき|広く本を読み、よく覚えていること
百花繚乱|ひゃっかりょうらん|多くのすぐれた人や物が、一度に現れること
不老不死|ふろうふし|いつまでも年をとらず、死なないこと
平穏無事|へいおんぶじ|変わったこともなく、おだやかなこと
明々白々|めいめいはくはく|うたがいようがないほど、はっきりしていること
自力更生|じりきこうせい|他人にたよらず、自分の力で立ち直ること
意志薄弱|いしはくじゃく|意志が弱く、がまんや決断ができないこと
優勝劣敗|ゆうしょうれっぱい|すぐれたものが勝ち、おとったものが負けること
空理空論|くうりくうろん|現実に合わない、役に立たない理屈
半死半生|はんしはんしょう|死にかかっている状態
本領発揮|ほんりょうはっき|持っている力を十分に出すこと
一致団結|いっちだんけつ|多くの人が心を一つにして協力すること
時期尚早|じきしょうそう|それを行うには、まだ早すぎること|「早尚」ではなく「尚早」
自然淘汰|しぜんとうた|環境に合わないものが、自然にほろびていくこと
不老長寿|ふろうちょうじゅ|年をとらず、長生きすること
少数精鋭|しょうすうせいえい|人数は少ないが、すぐれた者がそろっていること`;
var Q = DATA.split("\n").map(function (l, i) {
  var p = l.split("|");
  return { t: p[0], rd: p[1], m: p[2], c: p[3] || "", g: Math.floor(i / 50) + 1 };
});
// プリントの第2問（写真の問題・解答に対応）。空欄位置は0始まり。
var PRINT_DATA = `前代未聞|ぜんだいみもん|今までに聞いたこともない珍しいこと|1|チ
大同小異|だいどうしょうい|細かい点では違うが、大体は同じであること|2|カ
単刀直入|たんとうちょくにゅう|遠回しにせず、話の中心にふれること|0|ツ
適材適所|てきざいてきしょ|適当な人をふさわしい所に配置すること|1|シ
七転八倒|しちてんばっとう|とても苦しむ様子|1|オ
枝葉末節|しようまっせつ|ものごとのあまり大切でない部分|1|サ
針小棒大|しんしょうぼうだい|おおげさに言うこと|3|タ
千差万別|せんさばんべつ|いろいろと違っていること|2|ア
二束三文|にそくさんもん|数は多くても値段は非常に安いこと|1|イ
日進月歩|にっしんげっぽ|休みなく、目に見えて進歩すること|1|ス
馬耳東風|ばじとうふう|心にとめず、聞き流すこと|2|キ
付和雷同|ふわらいどう|確かな考えがなく、人の意見に賛成すること|0|セ
有名無実|ゆうめいむじつ|名ばかりで、その実質のないこと|2|ウ
用意周到|よういしゅうとう|準備がゆきとどいていること|2|テ
臨機応変|りんきおうへん|その場に合った適切なやり方をとること|1|ク
異口同音|いくどうおん|全員が口をそろえて同じことを言うこと|1|ケ
一日千秋|いちじつせんしゅう|待ち遠しいこと|3|エ
我田引水|がでんいんすい|自分の都合のよいようにとりはからうこと|0|ソ
五里霧中|ごりむちゅう|ものごとの事情がはっきりわからないこと|1|ト
自業自得|じごうじとく|自分でしたことの報いを受けること|1|コ`;
var PRINT_G = 7;
PRINT_DATA.split("\n").forEach(function (l) {
  var p = l.split("|");
  Q.push({ t: p[0], rd: p[1], m: p[2], c: "", g: PRINT_G, fixedHole: +p[3], choice: p[4] });
});
var N = Q.length, GRADES = [];
// 漢字ドリルの小学1〜6年、EX、追加プリントの解答に含まれる字。
var HOLE_KANJI = new Set(Array.from("一丁七万三上下不世両並中丸主久乗九乱乳乾予争事二互五井亡交京人仁今介仏仕他付代令以仮仲件任休会伝似位低住佐体何余作使例供依価便係保信修俳俵倉個倍候借値偉停健側備傷傾働像億優元兄兆先光児党入全八公六共兵具典兼内円冊再冒写冬冷処出刀分切刊列初判別利到制刷券刻則前副割創劇力功加助努励労効勇勉動務勝勢勤勧包化北区医十千午半卒協南単博印危卵厚原厳去参友反収取受口古句叫可台史右号司各合同名后向君否含吸吹告周味呼命和品員唱商問善喜営器四回因団困囲図固国園土圧在地坂均垂型城域基埼堂報場塩境墓増壁士声売変夏夕外多夜夢大天太夫央失奈奏奥奮女好妹妻姉始委姿婦媛子字存孝季学孫宅宇守安完宗官宙定宝実客宣室宮害家容宿寄密富寒察寸寺対専射将尊尋導小少就尺尽局居届屋展属層山岐岡岩岸島崎川州巣工左巨差己巻市布希師席帯帰帳常幅幕干平年幸幹幼庁広序底店府度座庫庭康延建弁式弓引弟弱張強当形影役往径待律後徒従得復微徳心必志忘忙応忠快念怖思急性恩息悩悪悲情想意愛感態慎慣憲成我戦戸戻所手才打払扱批承技投抗折抜抵担招拝拠拡拾持指挙捕捨授採探接推提握揮援損撃操支改放政故救敗教散敬数整敵文料断新方旅族旗日旧早明易昔星映春昨昭是昼時晩普景晴暇暑暖暗暮暴曜曲更書最月有服朗望朝期木未末本札机材村束条来東松板林枚果枝枯染柱査栃栄校株根格案桜梅梨械棒森植検業極楽構様標模権横樹橋機欠次欲歌歓止正武歩歯歴死残段殺母毎毒比毛氏民気水氷永求汚池決汽沈沖河油治沿泉法波泣注泳洋洗活派流浅浮浴海消涙液深混添清済減温測港湖湯満源準滋漁演漢潔潟潮激濁火灯灰災炭点無然焼煙照熊熟熱燃燥爆父片版牛牧物特犬犯状独狭獲率玉王珍班現球理生産用田由申男町画界畑留略番異疑疲病痛発登白百的皆皇皮皿益盛盟目直相省看県真眠眼着瞬矢知短石砂研破確磁示礼社祈祖祝神票祭禁福私秋科秒秘移程税種穀積穴究空突窓立章童端競竹笑笛第筆等筋答策算管箱節範築簡米粉精糖糸系紀約紅納純紙級素細紹終組経結給統絵絶絹継続綿総緑線編練縄縦縮績繁織罪置署羊美群義羽翌習老考者耐耕耳聖聞職肉肥肩育肺胃背胸能脈脳腕腸腹臓臣臨自至興舌舎舞航船良色花芸芽若苦英茨茶草荒荷菓菜落葉著蒸蔵薬虫蚕血衆行術街衛衣表裁装裏補製複西要見規視覚覧親観角解触言計討訓記訪設許訳証評詞試詩話詳誇誌認誕語誠誤説読課調談論諸講謝識警議護谷豆豊象貝負財貧貨販責貯貴買貸費貿賀賃資賛賞賢質贈赤走起足距路踏身車軍転軽較輪輸辞農辺込迎近返迫述迷追退送逃逆途通速造連週進遅遊運過道達違遠適選遺避郡部郵郷都配酒酸釈里重野量金針鈍鉄鉱銀銅銭鋭鋼録鏡長門閉開間関閣阜阪防降限陛院除陸険陽隊階際障隣集雑離難雨雪雲電需震青静非面革音頂順預領頭頼題額顔願類風飛食飯飲飼飾養館首香馬駅験驚骨高魚鮮鳥鳴鹿麦黄黒鼻"));
Q.forEach(function (q) { if (GRADES.indexOf(q.g) < 0) GRADES.push(q.g); });
function range(g) { if (g === PRINT_G) return "20問"; return ((g - 1) * 50 + 1) + "〜" + Math.min(g * 50, N); }

/* 漢字ドリルと同じサイトで公開しても記録がまざらないように、キー名を分ける。 */
var K_PROG = "yoji4ji-progress-v1", K_STAT = "yoji4ji-stats-v1", K_OPT = "yoji4ji-opts-v1";
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var $ = function (id) { return document.getElementById(id); };
function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

var S = null, ST = lsGet(K_STAT) || {};
function save() { lsSet(K_PROG, S); }
function saveStats() { lsSet(K_STAT, ST); }
function stat(t) {
  var s = ST[t];
  return (s && typeof s.r === "number" && typeof s.w === "number")
    ? { r: s.r, w: s.w, h: String(s.h || ""), u: s.u || 0, f: s.f === 1 || s.f === -1 ? s.f : 0 }
    : { r: 0, w: 0, h: "", u: 0, f: 0 };
}
function record(i, ok) {
  var s = stat(Q[i].t), prev = { u: s.u, h: s.h, f: s.f };
  if (!ok) s.f = 1;
  else if (s.f === 0) s.f = isWeak(i) ? 1 : -1;
  if (ok) s.r++; else s.w++;
  s.h = (s.h + (ok ? "1" : "0")).slice(-6);
  s.u = 0; ST[Q[i].t] = s; saveStats();
  return prev;
}
function level(i) {
  var s = stat(Q[i].t), n = s.r + s.w;
  if (!n) return "new";
  var acc = s.r / n;
  if (acc < 0.6) return "low";
  if (n >= 2 && acc >= 0.85) return "high";
  return "mid";
}
function lastWrong(i) { return stat(Q[i].t).h.slice(-1) === "0"; }
function autoWeak(i) { return level(i) === "low" || lastWrong(i); }
function isWeak(i) {
  var f = stat(Q[i].t).f;
  return f === 1 || (f !== -1 && autoWeak(i));
}
function setWeakFlag(i, flag) {
  if (!Number.isInteger(i) || i < 0 || i >= N || ![-1, 0, 1].includes(flag)) return;
  var t = Q[i].t, s = stat(t);
  s.f = flag;
  if (!s.r && !s.w && !s.u && !s.f) delete ST[t]; else ST[t] = s;
  saveStats();
}
function weakKey(i) { var s = stat(Q[i].t), n = s.r + s.w; return (n ? s.r / n : 0.55) - (lastWrong(i) ? 0.01 : 0); }
function candidates(filter, grades) {
  var out = [];
  for (var i = 0; i < N; i++) {
    if (grades.indexOf(Q[i].g) < 0) continue;
    if (filter === "all" || (filter === "weak" && isWeak(i))) out.push(i);
  }
  return out;
}
function shuffle(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
/* 「々」と、同じ字が見えてしまうマスを除く。旧保存コードの検証にも使う。 */
function baseHoles(t) {
  var a = Array.from(t), all = [], once = [];
  a.forEach(function (c, i) {
    if (c === "々") return;
    all.push(i);
    if (a.indexOf(c) === a.lastIndexOf(c)) once.push(i);
  });
  return once.length ? once : all;
}
/* 学習範囲内の字だけを空欄にする。 */
function holes(t) {
  var a = Array.from(t);
  return baseHoles(t).filter(function (i) { return HOLE_KANJI.has(a[i]); });
}
function questionHoles(q) { return Number.isInteger(q.fixedHole) ? [q.fixedHole] : holes(q.t); }
function pickHoles(order) {
  var h = {};
  order.forEach(function (i) { var p = questionHoles(Q[i]); h[i] = p[Math.floor(Math.random() * p.length)]; });
  return h;
}
function show(name) {
  ["start", "quiz", "result", "stats"].forEach(function (v) { $("v-" + v).hidden = v !== name; });
  window.scrollTo(0, 0);
}

/* はじめの画面 */
function renderGradeBoxes(want) {
  $("grade-seg").innerHTML = GRADES.map(function (g) {
    return '<input type="checkbox" name="grade" id="gr-' + g + '" value="' + g + '"' + (want.indexOf(g) >= 0 ? " checked" : "") + '><label for="gr-' + g + '">' + (g === PRINT_G ? "プリント" : g) + "<small>" + range(g) + "</small></label>";
  }).join("");
  each('input[name="grade"]', function (el) { el.onchange = refreshStart; });
}
function selGrades() {
  return Array.prototype.map.call(document.querySelectorAll('input[name="grade"]:checked'), function (el) { return +el.value; });
}
function curOpts() {
  return {
    filter: document.querySelector('input[name="filter"]:checked').value,
    limit: +$("o-limit").value, grades: selGrades()
  };
}
function loadOpts() {
  var o = lsGet(K_OPT) || {}, want = GRADES;
  var f = $(o.filter === "weak" ? "f-weak" : "f-all"); f.checked = true;
  if (["0", "10", "20", "30", "50", "100"].indexOf(String(o.limit)) >= 0) $("o-limit").value = String(o.limit);
  if (Array.isArray(o.grades) && o.grades.length) want = o.grades;
  renderGradeBoxes(want);
}
function refreshStart() {
  var gs = selGrades(), cnt = {};
  ["all", "weak"].forEach(function (k) {
    cnt[k] = candidates(k, gs).length;
    $("c-" + k).textContent = cnt[k] + "語";
    $("f-" + k).disabled = cnt[k] === 0;
  });
  var sel = document.querySelector('input[name="filter"]:checked');
  if (!sel || sel.disabled) $("f-all").checked = true;
  var o = curOpts(), n = cnt[o.filter];
  if (o.limit > 0 && n > o.limit) n = o.limit;
  var msg = gs.length ? n + "問" : "はんいを1つ以上えらんでください。";
  if (gs.length && !Object.keys(ST).length) msg += "（「にがてな語」は、やったあとに使えます）";
  $("st-msg").textContent = msg;
  $("b-start").disabled = n === 0;
}
function loadSaved() {
  var s = lsGet(K_PROG);
  return valid(s) ? s : null;
}
function valid(s, legacy) {
  var idx = function (i) { return Number.isInteger(i) && i >= 0 && i < N; };
  return !!s && Array.isArray(s.order) && s.order.length > 0 && s.order.every(idx) &&
    Array.isArray(s.wrong) && s.wrong.every(idx) && Array.isArray(s.unl) && s.unl.every(idx) &&
    Array.isArray(s.hist) && s.hist.every(function (h) { return h && idx(h.i); }) &&
    Number.isInteger(s.pos) && s.pos >= 0 && s.pos <= s.order.length && Number.isInteger(s.round) && Number.isInteger(s.base) &&
    !!s.hole && (legacy || s.rev === 2 || !s.order.some(function (i) { return [119, 192, 255].includes(i); })) &&
    s.order.every(function (i) { return (legacy ? baseHoles(Q[i].t) : questionHoles(Q[i])).indexOf(s.hole[i]) >= 0; });
}
function home() {
  loadOpts();
  var saved = loadSaved();
  var canResume = !!saved && (saved.pos < saved.order.length || saved.wrong.length > 0);
  var inProgress = canResume && saved.pos < saved.order.length;
  $("b-resume").hidden = !canResume;
  $("b-start").className = inProgress ? "btn ghost" : "btn";
  $("b-start").textContent = inProgress ? "新しくはじめる" : "はじめる";
  $("b-resume").className = inProgress ? "btn" : "btn ghost";
  if (canResume) $("b-resume").textContent = inProgress ? "つづきから（" + (saved.pos + 1) + " / " + saved.order.length + "問目）" : "前回の結果を見る";
  refreshStart();
  show("start");
}

/* 出題 */
function start(order, round, firstCorrect, base) {
  S = { rev: 2, order: order, pos: 0, wrong: [], hist: [], unl: [], round: round, firstCorrect: firstCorrect, revealed: false, base: base, hole: pickHoles(order), ink: [] };
  save(); render();
}
function newGame(o) {
  var order = candidates(o.filter, o.grades);
  shuffle(order);
  if (o.limit > 0) order = order.slice(0, o.limit);
  if (order.length) start(order, 1, null, order.length);
}
function streakInfo(hist) {
  var current = 0, best = 0;
  hist.forEach(function (h) { current = h.c && !h.u ? current + 1 : 0; best = Math.max(best, current); });
  return { current: current, best: best };
}
function render() {
  if (S.pos >= S.order.length) return renderResult();
  show("quiz");
  var idx = S.order[S.pos], q = Q[idx], hole = S.hole[idx], chars = Array.from(q.t), ans = chars[hole];
  var n = streakInfo(S.hist).current;
  $("q-streak").hidden = n < 2;
  $("q-streak").textContent = n + "問連続正解！";
  var hintStage = Number.isInteger(S.hintStage) ? S.hintStage : 0;
  $("q-yomi").hidden = !(S.revealed || hintStage >= 1);
  $("q-yomi").textContent = (S.revealed || hintStage >= 1) ? "よみがな：" + q.rd : "";
  $("q-four").innerHTML = chars.map(function (c, i) {
    if (i !== hole) return '<div class="sq">' + c + "</div>";
    return S.revealed ? '<div class="sq shown">' + c + "</div>" : '<div class="sq hole" aria-label="空欄"></div>';
  }).join("");
  $("q-mean").hidden = !(S.revealed || hintStage >= 2);
  $("q-mean").innerHTML = "<b>ことばの意味</b>" + (S.revealed ? q.m : q.m.split(ans).join("□"));
  $("b-hint").hidden = S.revealed || hintStage >= 1;
  $("b-hint-mean").hidden = S.revealed || hintStage !== 1;
  $("q-warn").hidden = !q.c;
  $("q-warn").innerHTML = "<b>注意</b>" + q.c;
  setupInk();
  $("ink-tools").hidden = S.revealed;
  $("model-answer").hidden = !S.revealed;
  $("model-squares").innerHTML = S.revealed ? '<div class="sq" id="stroke-model"></div>' : "";
  $("stroke-replay").hidden = true;
  $("stroke-status").textContent = "";
  if (S.revealed) showStrokeModel(ans);
  $("q-pos").textContent = (S.pos + 1) + " / " + S.order.length;
  $("q-round").textContent = "No." + (idx + 1) + (S.round > 1 ? "・やり直し " + (S.round - 1) + "回目" : "");
  $("q-bar").style.width = (S.pos / S.order.length * 100) + "%";
  $("q-bar-wrap").setAttribute("aria-valuemax", S.order.length);
  $("q-bar-wrap").setAttribute("aria-valuenow", S.pos);
  $("q-ans").hidden = !S.revealed;
  $("b-reveal").hidden = S.revealed;
  $("b-auto-judge").hidden = S.revealed;
  $("b-auto-next").hidden = !(S.revealed && typeof S.autoCorrect === "boolean");
  $("judge").hidden = S.revealed && typeof S.autoCorrect === "boolean";
  $("auto-judge-feedback").textContent = S.autoResult || "";
  $("b-undo").disabled = S.hist.length === 0;
}
// お手本は KanjiVG の画順で一画ずつ描画する。
var strokeModelToken = 0;
function showStrokeModel(c) {
  var token = ++strokeModelToken, box = $("stroke-model"), status = $("stroke-status");
  if (!box) return;
  box.textContent = c;
  status.textContent = "書き順を読み込み中…";
  strokePaths(c).then(function(paths) {
    if (token !== strokeModelToken || !box.isConnected || !S || !S.revealed) return;
    renderStrokeModel(box,paths,c+" の書き順",{duration:450,gap:100});
    status.textContent = paths.length + "画";
    $("stroke-replay").hidden = false;
    $("stroke-replay").onclick = function() { showStrokeModel(c); };
  }).catch(function() {
    if (box.isConnected) status.textContent = "書き順を取得できませんでした。";
  });
}
async function autoJudge() {
  if(!S||S.revealed)return;
  var game=S,pos=S.pos,idx=S.order[pos],char=Array.from(Q[idx].t)[S.hole[idx]];
  var ink=(S.ink||[]).map(function(st){return st.map(function(p){return p.slice();});});
  var btn=$("b-auto-judge"),fb=$("auto-judge-feedback");btn.disabled=true;fb.textContent="判定中…";
  try{
    if(!ink.length || !ink.some(function(st){return st.length;})){S.autoCorrect=false;S.autoResult="× 書いていません。";S.revealed=true;save();render();$("q-ans").scrollIntoView({block:"nearest",behavior:"smooth"});return;}
    var paths=await strokeSamples(char);
    if(S!==game||S.pos!==pos||S.revealed)return;
    if(JSON.stringify(ink)!==JSON.stringify(S.ink||[])){fb.textContent="筆跡が変わりました。もう一度判定してください。";return;}
    var result=ink.length?compareInk(ink,paths):{ok:false,message:"書いていません。"};
    S.autoCorrect=!!result.ok;S.autoResult=result.ok?"○ 正解！":"× "+result.message;S.revealed=true;save();render();
    $("q-ans").scrollIntoView({block:"nearest",behavior:"smooth"});
  }catch(e){if(S===game&&S.pos===pos)fb.textContent="自動判定できませんでした："+(e&&e.message?e.message:"通信エラー");}
  finally{btn.disabled=false;}
}
function setupInk() {
  var box = $("q-squares");
  S.ink = S.ink || [];
  box.innerHTML = '<div class="sq ink-pad"><canvas width="600" height="600" aria-label="手書きマス"></canvas></div>';
  var pad = box.querySelector(".ink-pad");
  var canvas = pad.querySelector("canvas");
  drawInk(canvas, S.ink);
  if (S.revealed && typeof S.autoCorrect === "boolean") {
    var judge = document.createElement("span");
    judge.className = "ink-judge " + (S.autoCorrect ? "ok" : "ng");
    judge.textContent = S.autoCorrect ? "○" : "×";
    judge.setAttribute("aria-label", S.autoCorrect ? "正解" : "不正解");
    pad.appendChild(judge);
  }
  if (S.revealed) return;
  bindInkPad(canvas,function(){return S.ink;},null,save);
}
function reveal() { S.revealed = true; delete S.autoCorrect; delete S.autoResult; save(); render(); $("q-ans").scrollIntoView({ block: "nearest", behavior: "smooth" }); }
function next() { S.revealed = false; S.hintStage = 0; S.ink = []; save(); render(); }
function answer(correct) {
  delete S.autoCorrect; delete S.autoResult;
  var idx = S.order[S.pos];
  S.hist.push({ i: idx, c: correct, prev: record(idx, correct) });
  if (!correct) S.wrong.push(idx);
  S.pos++;
  next();
}
function undo() {
  if (!S.hist.length) return;
  var last = S.hist.pop(), t = Q[last.i].t, s = stat(t);
  if (last.u) { s.u = last.prev || 0; S.unl.pop(); }
  else {
    if (last.c) s.r = Math.max(0, s.r - 1); else { s.w = Math.max(0, s.w - 1); S.wrong.pop(); }
    s.h = last.prev.h; s.u = last.prev.u;
    if (typeof last.prev.f === "number") s.f = last.prev.f;
  }
  if (s.r + s.w === 0 && !s.u && !s.f) delete ST[t]; else ST[t] = s;
  saveStats();
  if (S.pos >= S.order.length && S.round === 1) S.firstCorrect = null;
  S.pos--;
  next();
}

/* 結果 */
function tile(i, cls) {
  var chars = Array.from(Q[i].t), h = S.hole[i];
  return '<div class="tile' + cls + '"><b>' + chars.map(function (c, k) { return k === h ? "<mark>" + c + "</mark>" : c; }).join("") + "</b><small>" + Q[i].rd + "</small></div>";
}
function renderResult() {
  var unl = S.unl.length, counted = S.order.length - unl, right = counted - S.wrong.length;
  if (S.round === 1 && S.firstCorrect === null) { S.firstCorrect = right; save(); }
  show("result");
  var best = streakInfo(S.hist).best;
  $("r-streak").hidden = best < 2;
  $("r-streak").textContent = "今回の最高 " + best + "問連続正解！";
  $("r-title").textContent = S.round === 1 ? "最終結果（" + S.base + "問）" : "やり直し " + (S.round - 1) + "回目の結果";
  $("r-num").textContent = right;
  $("r-sub").textContent = counted
    ? counted + "問中 " + right + "問 正解（" + Math.round(right / counted * 100) + "%）" + (unl ? "　採点対象外 " + unl + "問" : "")
    : "採点対象の問題はありませんでした";
  $("r-tag").hidden = !(counted > 0 && S.wrong.length === 0);
  $("r-tag").textContent = unl ? "採点対象は全問正解" : "全問正解";
  $("r-first").hidden = !(S.round > 1 && S.firstCorrect !== null);
  $("r-first").textContent = "1回目の点数：" + S.firstCorrect + "点 / " + S.base + "問";
  $("r-wrongbox").hidden = !S.wrong.length;
  $("r-wrongtitle").textContent = "まちがえた四字熟語（" + S.wrong.length + "問）";
  $("b-retry").textContent = "まちがえた" + S.wrong.length + "問だけをもう一度";
  $("r-tiles").innerHTML = S.wrong.map(function (i) { return tile(i, ""); }).join("");
  $("r-unlbox").hidden = !unl;
  $("r-unltitle").textContent = "採点対象外の記録（" + unl + "問）";
  $("r-unltiles").innerHTML = S.unl.map(function (i) { return tile(i, " excluded"); }).join("");
  $("b-restart").className = S.wrong.length ? "btn ghost" : "btn";
}

/* 正解率 */
var detailI = -1, clearArm = false, clearTimer = null, statsGrade = 0;
var LVNAME = { new: "まだ", low: "にがて", mid: "ふつう", high: "とくい" };
function gradeRow(g, label) {
  var cnt = { new: 0, low: 0, mid: 0, high: 0 }, r = 0, w = 0, tot = 0;
  for (var i = 0; i < N; i++) {
    if (g && Q[i].g !== g) continue;
    tot++; cnt[level(i)]++;
    var s = stat(Q[i].t); r += s.r; w += s.w;
  }
  var pct = (r + w) ? "正解率 " + Math.round(r / (r + w) * 100) + "%（" + (r + w) + "回）" : "まだ記録なし";
  var seg = function (k) { return '<i class="b-' + k + '" style="width:' + (cnt[k] / tot * 100) + '%"></i>'; };
  return '<button type="button" class="grow" data-g="' + g + '" aria-pressed="' + (g === statsGrade) + '">' +
    '<span class="gh"><b>' + label + "</b><span>" + tot + "語・" + pct + "</span></span>" +
    '<span class="gbar" aria-hidden="true">' + ["high", "mid", "low", "new"].map(seg).join("") + "</span>" +
    '<span class="gn">とくい ' + cnt.high + "・ふつう " + cnt.mid + "・にがて " + cnt.low + "・まだ " + cnt.new + "</span></button>";
}
function renderStats() {
  $("s-grades").innerHTML = gradeRow(0, "全部") + GRADES.map(function (g) { return gradeRow(g, g === PRINT_G ? "プリント" : "No." + range(g)); }).join("");
  var idx = [];
  for (var i = 0; i < N; i++) if (!statsGrade || Q[i].g === statsGrade) idx.push(i);
  if (document.querySelector('input[name="sort"]:checked').value === "low") {
    var key = function (i) { var s = stat(Q[i].t); return (s.r + s.w) ? weakKey(i) : 9; };
    idx.sort(function (a, b) { return key(a) - key(b) || a - b; });
  }
  $("s-grid").innerHTML = idx.map(function (k) {
    var q = Q[k], s = stat(q.t), n = s.r + s.w, lv = level(k);
    return '<button type="button" class="gt lv-' + lv + '" data-i="' + k + '"><b>' + q.t + "</b><small>" + (n ? s.r + "/" + n : "まだ") + (isWeak(k) ? "・苦手" : "") + "</small></button>";
  }).join("");
  showDetail(detailI);
  $("b-stats-clear").textContent = clearArm ? "もう一度おすと、記録がすべて消えます" : "記録を消す";
}
function showDetail(i) {
  var box = $("s-detail");
  detailI = i;
  box.hidden = i < 0;
  if (i < 0) return;
  var q = Q[i], s = stat(q.t), n = s.r + s.w;
  var rec = s.h.split("").map(function (c) { return c === "1" ? "○" : "×"; }).join(" ");
  box.innerHTML = "<h2>" + q.t + "（" + q.rd + "）</h2><p>" + q.m + "</p>" +
    "<p>" + LVNAME[level(i)] + (n ? "：" + n + "回中 " + s.r + "回 正解" : "") + "</p>" +
    (rec ? '<p class="note">さいごの結果（古い順）：' + rec + "</p>" : "") +
    '<label class="weak-check"><input type="checkbox" data-weak' + (isWeak(i) ? ' checked' : '') + '>苦手</label>' +
    '<p class="note">間違えると自動でチェックが付きます。手動でも変更できます。</p>';
}
function openStats() { detailI = -1; clearArm = false; renderStats(); show("stats"); }

/* 保存コード */
function encode(o) {
  return encodeSaveCode("Y4-", o);
}
function decode(t) {
  try {
    t = String(t).trim();
    var o = decodeSaveCode("Y4-", t);
    if (!o || (o.s && !valid(o.s, true))) return null;
    var st = {};
    Q.forEach(function (q) {
      var v = o.st && o.st[q.t];
      if (v && Number.isInteger(v.r) && Number.isInteger(v.w) && v.r >= 0 && v.w >= 0)
        st[q.t] = { r: v.r, w: v.w, h: String(v.h || "").replace(/[^01]/g, "").slice(-6), u: Number.isInteger(v.u) ? v.u : 0, f: v.f === 1 || v.f === -1 ? v.f : 0 };
    });
    return { s: o.s && valid(o.s) ? o.s : null, st: st };
  } catch (e) { return null; }
}

/* ボタン */
$("b-start").onclick = function () {
  var prev = loadSaved();
  if (prev && prev.pos < prev.order.length && !window.confirm("途中のテストを新しいテストに置きかえますか？")) return;
  lsSet(K_OPT, curOpts()); newGame(curOpts());
};
$("b-resume").onclick = function () { var s = loadSaved(); if (s) { S = s; render(); } };
each('input[name="filter"]', function (el) { el.onchange = refreshStart; });
$("o-limit").onchange = refreshStart;
$("gr-all").onclick = function () { each('input[name="grade"]', function (el) { el.checked = true; }); refreshStart(); };
$("gr-none").onclick = function () { each('input[name="grade"]', function (el) { el.checked = false; }); refreshStart(); };
$("ink-clear").onclick = function () { S.ink = []; save(); setupInk(); };
$("ink-undo").onclick = function () { S.ink.pop(); save(); setupInk(); };
$("b-hint").onclick = function () { if (S && !S.revealed) { S.hintStage = 1; save(); render(); } };
$("b-hint-mean").onclick = function () { if (S && !S.revealed && S.hintStage === 1) { S.hintStage = 2; save(); render(); } };
$("b-reveal").onclick = reveal;
$("b-auto-judge").onclick = autoJudge;
$("b-auto-next").onclick = function(){ if(S && S.revealed && typeof S.autoCorrect === "boolean") answer(S.autoCorrect); };
$("b-ok").onclick = function () { answer(true); };
$("b-ng").onclick = function () { answer(false); };
$("b-undo").onclick = undo;
$("b-home").onclick = home;
$("b-restart").onclick = home;
$("b-retry").onclick = function () { start(shuffle(S.wrong.slice()), S.round + 1, S.firstCorrect, S.base); };
$("b-stats").onclick = openStats;
$("b-stats2").onclick = openStats;
$("b-stats-back").onclick = home;
$("s-grades").onclick = function (e) { var b = e.target.closest("button[data-g]"); if (b) { statsGrade = +b.getAttribute("data-g"); detailI = -1; renderStats(); } };
$("s-grid").onclick = function (e) {
  var b = e.target.closest("button[data-i]");
  if (b) { showDetail(+b.getAttribute("data-i")); $("s-detail").scrollIntoView({ block: "nearest" }); }
};
$("s-detail").onchange = function (e) {
  if (!e.target.matches("input[data-weak]") || detailI < 0) return;
  setWeakFlag(detailI, e.target.checked ? 1 : -1);
  renderStats();
  var selected = $("s-detail").querySelector('[data-weak]');
  if (selected) selected.focus();
};
each('input[name="sort"]', function (el) { el.onchange = renderStats; });
$("b-stats-clear").onclick = function () {
  if (!clearArm) {
    clearArm = true;
    clearTimeout(clearTimer);
    clearTimer = setTimeout(function () { clearArm = false; if (!$("v-stats").hidden) renderStats(); }, 5000);
  } else {
    clearArm = false; ST = {}; saveStats(); detailI = -1;
  }
  renderStats();
};
$("sv-make").onclick = function () {
  var s = loadSaved(), box = $("sv-code"), msg = $("sv-msg");
  if (!s && !Object.keys(ST).length) { msg.textContent = "まだ保存する記録がありません。"; return; }
  box.value = encode({ s: s, st: ST });
  box.focus(); box.select();
  var manual = function () { msg.textContent = "コードを選択しました。コピーして残してください。"; };
  try { navigator.clipboard.writeText(box.value).then(function () { msg.textContent = "コピーしました。"; }, manual); } catch (e) { manual(); }
};
$("sv-load").onclick = function () {
  var j = decode($("sv-code").value);
  if (!j) { $("sv-msg").textContent = "コードが正しくありません。全体をそのままはってください。"; return; }
  ST = j.st; saveStats();
  if (j.s) { S = j.s; save(); render(); }
  else { home(); $("sv-msg").textContent = "記録を読みこみました。"; }
};
home();
