// zh-grandma-trip — 去奶奶家 (level 2). Pictures: ./art/zh-grandma-trip.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-grandma-trip.js';

export const book = {
  id: 'zh-grandma-trip',
  title: '去奶奶家',
  titleZh: Z('去(qù)奶奶(nǎi nai)家(jiā)'),
  emoji: '🚆',
  level: 2,
  minutes: 7,
  cover: pics[0],
  pages: [
    P(pics[1], '暑假(shǔ jià)到(dào)了(le)，小雨(xiǎo yǔ)一家(yì jiā)要(yào)坐(zuò)火车(huǒ chē)去(qù)奶奶(nǎi nai)家(jiā)。天(tiān)还(hái)没(méi)亮(liàng)，妈妈(mā ma)就(jiù)把(bǎ)他们(tā men)叫醒(jiào xǐng)了(le)。小雨(xiǎo yǔ)揉着(róu zhe)眼睛(yǎn jing)，拖着(tuō zhe)小(xiǎo)箱子(xiāng zi)，兴奋(xīng fèn)得(de)一点(yì diǎn)也(yě)不(bù)困(kùn)。'),
    P(pics[2], '火车站(huǒ chē zhàn)里(li)人(rén)真(zhēn)多(duō)，大(dà)喇叭(lǎ ba)里(li)不停(bù tíng)地(de)广播(guǎng bō)。爸爸(bà ba)牵(qiān)着(zhe)弟弟(dì di)，妈妈(mā ma)拉(lā)着(zhe)小雨(xiǎo yǔ)，他们(tā men)找到(zhǎo dào)了(le)自己(zì jǐ)的(de)车厢(chē xiāng)。一列(yí liè)长长(cháng cháng)的(de)绿色(lǜ sè)火车(huǒ chē)停(tíng)在(zài)那里(nà li)。'),
    P(pics[3], '火车(huǒ chē)“况且(kuàng qiě)况且(kuàng qiě)”地(de)开动(kāi dòng)了(le)。小雨(xiǎo yǔ)靠(kào)在(zài)窗边(chuāng biān)，看(kàn)房子(fáng zi)、田野(tián yě)和(hé)小河(xiǎo hé)一个(yí gè)一个(yí gè)往后(wǎng hòu)退(tuì)。弟弟(dì di)说(shuō)：“姐姐(jiě jie)，是不是(shì bu shì)大地(dà dì)在(zài)跑(pǎo)呀(ya)？”'),
    P(pics[4], '小雨(xiǎo yǔ)笑(xiào)着(zhe)说(shuō)：“不是(bú shì)大地(dà dì)在(zài)跑(pǎo)，是(shì)我们(wǒ men)的(de)火车(huǒ chē)在(zài)跑(pǎo)。”妈妈(mā ma)拿出(ná chū)苹果(píng guǒ)和(hé)小(xiǎo)面包(miàn bāo)，他们(tā men)一边(yì biān)吃(chī)，一边(yì biān)数(shǔ)着(zhe)窗外(chuāng wài)的(de)牛(niú)和(hé)羊(yáng)，数(shǔ)了(le)好久(hǎo jiǔ)。'),
    P(pics[5], '坐(zuò)了(le)很(hěn)长(cháng)很(hěn)长(cháng)的(de)时间(shí jiān)，弟弟(dì di)靠(kào)在(zài)妈妈(mā ma)身上(shēn shang)睡着(shuì zháo)了(le)。小雨(xiǎo yǔ)也(yě)有点(yǒu diǎn)困(kùn)，听着(tīng zhe)火车(huǒ chē)轮子(lún zi)的(de)声音(shēng yīn)，慢慢(màn màn)地(de)闭上(bì shàng)了(le)眼睛(yǎn jing)。'),
    P(pics[6], '“各位(gè wèi)旅客(lǚ kè)，终点站(zhōng diǎn zhàn)到(dào)了(le)！”小雨(xiǎo yǔ)一下子(yí xià zi)醒(xǐng)了(le)。透过(tòu guò)窗户(chuāng hu)，她(tā)看见(kàn jiàn)站台(zhàn tái)上(shang)，奶奶(nǎi nai)正(zhèng)踮(diǎn)着(zhe)脚(jiǎo)，使劲(shǐ jìn)地(de)朝(cháo)这边(zhè biān)挥手(huī shǒu)。'),
    P(pics[7], '“奶奶(nǎi nai)！”小雨(xiǎo yǔ)和(hé)弟弟(dì di)像(xiàng)两(liǎng)只(zhī)小鸟(xiǎo niǎo)一样(yí yàng)扑了(pū le)过去(guò qù)。奶奶(nǎi nai)抱着(bào zhe)他们(tā men)，笑(xiào)得(de)眼睛(yǎn jing)都(dōu)眯成(mī chéng)了(le)一条(yì tiáo)缝(fèng)：“哎呀(āi yā)，我(wǒ)的(de)小宝贝(xiǎo bǎo bèi)们(men)又(yòu)长高(zhǎng gāo)了(le)！”'),
    P(pics[8], '奶奶(nǎi nai)家(jiā)在(zài)一个(yí gè)小(xiǎo)村子(cūn zi)里(li)。院子(yuàn zi)里(li)有(yǒu)一棵(yì kē)老(lǎo)枣树(zǎo shù)，几只(jǐ zhī)小鸡(xiǎo jī)在(zài)地上(dì shang)啄(zhuó)米(mǐ)。奶奶(nǎi nai)做(zuò)了(le)一大桌(yí dà zhuō)好吃(hǎo chī)的(de)：红烧肉(hóng shāo ròu)、炒鸡蛋(chǎo jī dàn)，还有(hái yǒu)小雨(xiǎo yǔ)最(zuì)爱(ài)吃(chī)的(de)西红柿(xī hóng shì)面条(miàn tiáo)。'),
    P(pics[9], '晚上(wǎn shang)，奶奶(nǎi nai)带(dài)他们(tā men)到(dào)院子(yuàn zi)里(li)乘凉(chéng liáng)。天上(tiān shang)的(de)星星(xīng xing)又(yòu)多(duō)又(yòu)亮(liàng)，比(bǐ)城里(chéng li)的(de)多得多(duō de duō)。奶奶(nǎi nai)指着(zhǐ zhe)天空(tiān kōng)，给(gěi)他们(tā men)讲(jiǎng)牛郎(niú láng)织女(zhī nǚ)的(de)故事(gù shi)。'),
    P(pics[10], '小雨(xiǎo yǔ)躺(tǎng)在(zài)奶奶(nǎi nai)身边(shēn biān)，闻着(wén zhe)被子(bèi zi)上(shang)阳光(yáng guāng)的(de)香味(xiāng wèi)，小声(xiǎo shēng)说(shuō)：“奶奶(nǎi nai)，我(wǒ)喜欢(xǐ huan)来(lái)您(nín)家(jiā)。”奶奶(nǎi nai)轻轻(qīng qīng)地(de)拍着(pāi zhe)她(tā)：“奶奶(nǎi nai)也(yě)喜欢(xǐ huan)你们(nǐ men)来(lái)，快(kuài)睡(shuì)吧(ba)。”'),
  ],
  words: [
    W('火车(huǒ chē)', '在(zài)铁路(tiě lù)上(shang)跑(pǎo)的(de)长长(cháng cháng)的(de)车(chē)。', '🚆'),
    W('火车站(huǒ chē zhàn)', '坐(zuò)火车(huǒ chē)的(de)地方(dì fang)。', '🚉'),
    W('田野(tián yě)', '村子(cūn zi)外面(wài mian)，种(zhòng)着(zhe)庄稼(zhuāng jia)的(de)大片(dà piàn)土地(tǔ dì)。', '🌾'),
    W('村子(cūn zi)', '在(zài)乡下(xiāng xia)，很(hěn)多(duō)人家(rén jiā)住(zhù)在(zài)一起(yì qǐ)的(de)地方(dì fang)。', '🏡'),
    W('乘凉(chéng liáng)', '夏天(xià tiān)晚上(wǎn shang)，坐(zuò)在(zài)外面(wài mian)吹(chuī)风(fēng)，很(hěn)舒服(shū fu)。', '🌙'),
    W('星星(xīng xing)', '夜里(yè li)天空(tiān kōng)中(zhōng)一(yì)闪(shǎn)一(yì)闪(shǎn)的(de)小(xiǎo)亮点(liàng diǎn)。', '⭐'),
  ],
  quiz: [
    Q('小雨(xiǎo yǔ)一家(yì jiā)坐(zuò)什么(shén me)去(qù)奶奶(nǎi nai)家(jiā)？', ['火车(huǒ chē)', '飞机(fēi jī)', '轮船(lún chuán)'], 0),
    Q('弟弟(dì di)为什么(wèi shén me)问(wèn)“大地(dà dì)在(zài)跑(pǎo)”？', ['因为(yīn wèi)他(tā)看见(kàn jiàn)窗外(chuāng wài)的(de)东西(dōng xi)往后(wǎng hòu)退(tuì)', '因为(yīn wèi)地震(dì zhèn)了(le)', '因为(yīn wèi)他(tā)睡着(shuì zháo)了(le)'], 0),
    Q('在(zài)火车(huǒ chē)上(shang)，他们(tā men)一边(yì biān)吃(chī)东西(dōng xi)，一边(yì biān)做(zuò)什么(shén me)？', ['数(shǔ)窗外(chuāng wài)的(de)牛(niú)和(hé)羊(yáng)', '看(kàn)电视(diàn shì)', '玩(wán)游戏(yóu xì)'], 0),
    Q('谁(shuí)在(zài)站台(zhàn tái)上(shang)等(děng)着(zhe)他们(tā men)？', ['奶奶(nǎi nai)', '外婆(wài pó)', '老师(lǎo shī)'], 0),
    Q('奶奶(nǎi nai)家(jiā)的(de)院子(yuàn zi)里(li)有(yǒu)什么(shén me)？', ['枣树(zǎo shù)和(hé)小鸡(xiǎo jī)', '游泳池(yóu yǒng chí)', '大(dà)商店(shāng diàn)'], 0),
    Q('晚上(wǎn shang)，奶奶(nǎi nai)给(gěi)他们(tā men)做(zuò)了(le)什么(shén me)？', ['讲(jiǎng)故事(gù shi)', '带(dài)他们(tā men)去(qù)游泳(yóu yǒng)', '教(jiāo)他们(tā men)写字(xiě zì)'], 0),
  ],
};
