// zh-bear-moves — 小熊搬家 (level 1). Pictures: ./art/zh-bear-moves.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-bear-moves.js';

export const book = {
  id: 'zh-bear-moves',
  title: '小熊搬家',
  titleZh: Z('小熊(xiǎo xióng)搬家(bān jiā)'),
  emoji: '🐻',
  level: 1,
  minutes: 4,
  cover: pics[0],
  pages: [
    P(pics[1], '小熊(xiǎo xióng)住(zhù)在(zài)山洞(shān dòng)里(li)。他(tā)长大(zhǎng dà)了(le)，山洞(shān dòng)变(biàn)得(de)太(tài)小(xiǎo)了(le)，头(tóu)都(dōu)碰(pèng)到(dào)了(le)房顶(fáng dǐng)。'),
    P(pics[2], '小熊(xiǎo xióng)说(shuō)：“我(wǒ)要(yào)搬家(bān jiā)！我(wǒ)要(yào)找(zhǎo)一个(yí gè)大(dà)一点(yì diǎn)的(de)新家(xīn jiā)。”他(tā)背(bēi)起(qǐ)小(xiǎo)书包(shū bāo)出发(chū fā)了(le)。'),
    P(pics[3], '他(tā)走(zǒu)呀(ya)走(zǒu)，看见(kàn jiàn)一棵(yì kē)大树(dà shù)。树(shù)上(shang)有(yǒu)一个(yí gè)洞(dòng)，小松鼠(xiǎo sōng shǔ)说(shuō)：“这(zhè)是(shì)我(wǒ)家(jiā)！”'),
    P(pics[4], '他(tā)又(yòu)走(zǒu)到(dào)河边(hé biān)，看见(kàn jiàn)一个(yí gè)小(xiǎo)木屋(mù wū)。小白兔(xiǎo bái tù)探出(tàn chū)头(tóu)说(shuō)：“这里(zhè li)住(zhù)满(mǎn)了(le)，对不起(duì bu qǐ)！”'),
    P(pics[5], '天(tiān)快(kuài)黑(hēi)了(le)，小熊(xiǎo xióng)又(yòu)累(lèi)又(yòu)饿(è)。他(tā)坐(zuò)在(zài)大(dà)石头(shí tou)上(shang)，难过(nán guò)地(de)叹(tàn)了(le)口(kǒu)气(qì)。'),
    P(pics[6], '小松鼠(xiǎo sōng shǔ)和(hé)小白兔(xiǎo bái tù)跑来(pǎo lái)了(le)。“别(bié)难过(nán guò)，山(shān)那边(nà biān)有(yǒu)一块(yí kuài)空地(kòng dì)，很(hěn)大(dà)很(hěn)大(dà)！”'),
    P(pics[7], '大家(dà jiā)一起(yì qǐ)来到(lái dào)空地(kòng dì)上(shang)。这里(zhè li)有(yǒu)花(huā)，有(yǒu)草(cǎo)，还(hái)有(yǒu)一棵(yì kē)大树(dà shù)。小熊(xiǎo xióng)高兴(gāo xìng)地(de)说(shuō)：“我(wǒ)喜欢(xǐ huan)这里(zhè li)！”'),
    P(pics[8], '小松鼠(xiǎo sōng shǔ)搬(bān)木头(mù tou)，小白兔(xiǎo bái tù)搬(bān)石头(shí tou)，小熊(xiǎo xióng)用(yòng)大(dà)手(shǒu)一拍(yì pāi)，钉子(dīng zi)就(jiù)钉(dìng)好(hǎo)了(le)。'),
    P(pics[9], '一座(yí zuò)新(xīn)房子(fáng zi)盖(gài)好(hǎo)了(le)！房子(fáng zi)又(yòu)大(dà)又(yòu)亮(liàng)。小熊(xiǎo xióng)把(bǎ)他(tā)的(de)小床(xiǎo chuáng)和(hé)蜂蜜罐(fēng mì guàn)搬进去(bān jìn qù)了(le)。'),
    P(pics[10], '晚上(wǎn shang)，小熊(xiǎo xióng)请(qǐng)朋友(péng you)们(men)吃(chī)蜂蜜(fēng mì)。“谢谢(xiè xie)你们(nǐ men)！”他(tā)说(shuō)，“有(yǒu)朋友(péng you)的(de)地方(dì fang)，就(jiù)是(shì)家(jiā)。”'),
  ],
  words: [
    W('搬家(bān jiā)', '从(cóng)这个(zhè ge)家(jiā)搬(bān)到(dào)别(bié)的(de)家(jiā)去(qù)住(zhù)。', '📦'),
    W('山洞(shān dòng)', '山(shān)里(li)的(de)大(dà)洞(dòng)，小熊(xiǎo xióng)住(zhù)在(zài)里面(lǐ miàn)。', '🏔️'),
    W('空地(kòng dì)', '没有(méi yǒu)房子(fáng zi)的(de)地方(dì fang)。', '🌿'),
    W('木头(mù tou)', '树(shù)做(zuò)成(chéng)的(de)，可以(kě yǐ)盖(gài)房子(fáng zi)。', '🪵'),
    W('蜂蜜(fēng mì)', '甜甜(tián tián)的(de)，是(shì)蜜蜂(mì fēng)做(zuò)的(de)。', '🍯'),
    W('朋友(péng you)', '和(hé)你(nǐ)一起(yì qǐ)玩(wán)的(de)好(hǎo)伙伴(huǒ bàn)。', '🤝'),
  ],
  quiz: [
    Q('小熊(xiǎo xióng)为什么(wèi shén me)要(yào)搬家(bān jiā)？', ['山洞(shān dòng)太(tài)小(xiǎo)了(le)', '山洞(shān dòng)太(tài)冷(lěng)了(le)', '山洞(shān dòng)里(li)有(yǒu)虫子(chóng zi)'], 0),
    Q('谁(shuí)住(zhù)在(zài)大树(dà shù)上(shang)？', ['小松鼠(xiǎo sōng shǔ)', '小白兔(xiǎo bái tù)', '小鸟(xiǎo niǎo)'], 0),
    Q('小熊(xiǎo xióng)坐(zuò)在(zài)石头(shí tou)上(shang)的(de)时候(shí hou)，心里(xīn li)怎么样(zěn me yàng)？', ['很(hěn)难过(nán guò)', '很(hěn)生气(shēng qì)', '很(hěn)开心(kāi xīn)'], 0),
    Q('新(xīn)家(jiā)在(zài)哪里(nǎ li)？', ['山(shān)那边(nà biān)的(de)空地(kòng dì)上(shang)', '河(hé)里(li)', '大树(dà shù)上(shang)'], 0),
    Q('谁(shuí)帮(bāng)小熊(xiǎo xióng)盖(gài)房子(fáng zi)？', ['小松鼠(xiǎo sōng shǔ)和(hé)小白兔(xiǎo bái tù)', '小鸟(xiǎo niǎo)和(hé)小鱼(xiǎo yú)', '没有(méi yǒu)人(rén)'], 0),
    Q('晚上(wǎn shang)，小熊(xiǎo xióng)请(qǐng)朋友(péng you)吃(chī)什么(shén me)？', ['蜂蜜(fēng mì)', '饺子(jiǎo zi)', '苹果(píng guǒ)'], 0),
  ],
};
