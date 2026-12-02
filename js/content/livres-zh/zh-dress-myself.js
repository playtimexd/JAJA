// zh-dress-myself — 我会自己穿衣服 (level 1). Pictures: ./art/zh-dress-myself.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-dress-myself.js';

export const book = {
  id: 'zh-dress-myself',
  title: '我会自己穿衣服',
  titleZh: Z('我(wǒ)会(huì)自己(zì jǐ)穿(chuān)衣服(yī fu)'),
  emoji: '👕',
  level: 1,
  minutes: 3,
  cover: pics[0],
  pages: [
    P(pics[1], '早上(zǎo shang)，天(tiān)亮(liàng)了(le)，弟弟(dì di)醒(xǐng)了(le)。他(tā)说(shuō)：“妈妈(mā ma)，今天(jīn tiān)我(wǒ)要(yào)自己(zì jǐ)穿(chuān)衣服(yī fu)！”'),
    P(pics[2], '妈妈(mā ma)笑(xiào)着(zhe)说(shuō)：“好(hǎo)呀(ya)！你(nǐ)先(xiān)穿(chuān)裤子(kù zi)吧(ba)。”弟弟(dì di)坐(zuò)在(zài)床(chuáng)上(shang)，把(bǎ)腿(tuǐ)伸进去(shēn jìn qù)。'),
    P(pics[3], '弟弟(dì di)拿起(ná qǐ)一件(yí jiàn)红(hóng)衣服(yī fu)，往(wǎng)头(tóu)上(shang)一套(yí tào)。咦(yí)，头(tóu)怎么(zěn me)出(chū)不(bù)来(lái)了(le)？'),
    P(pics[4], '他(tā)用力(yòng lì)一钻(yì zuān)，头(tóu)出来(chū lái)了(le)！可是(kě shì)，衣服(yī fu)上(shang)的(de)小熊(xiǎo xióng)图案(tú àn)跑(pǎo)到(dào)后背(hòu bèi)去(qù)了(le)。'),
    P(pics[5], '妈妈(mā ma)哈哈(hā hā)大笑(dà xiào)：“衣服(yī fu)穿反(chuān fǎn)啦(la)！有(yǒu)小熊(xiǎo xióng)的(de)一面(yí miàn)要(yào)穿(chuān)在(zài)前面(qián mian)。”'),
    P(pics[6], '弟弟(dì di)脱(tuō)下来(xià lái)，再(zài)穿(chuān)一次(yí cì)。这一次(zhè yí cì)，小熊(xiǎo xióng)在(zài)前面(qián mian)，对(duì)他(tā)笑(xiào)呢(ne)！'),
    P(pics[7], '接着(jiē zhe)穿(chuān)袜子(wà zi)。弟弟(dì di)用(yòng)两(liǎng)只(zhī)手(shǒu)拉(lā)呀(ya)拉(lā)，袜子(wà zi)终于(zhōng yú)套(tào)上(shàng)了(le)脚(jiǎo)。'),
    P(pics[8], '最后(zuì hòu)是(shì)鞋子(xié zi)。弟弟(dì di)穿好(chuān hǎo)了(le)，低头(dī tóu)一看(yí kàn)：“哎呀(āi yā)，左(zuǒ)脚(jiǎo)和(hé)右(yòu)脚(jiǎo)穿错(chuān cuò)了(le)！”'),
    P(pics[9], '他(tā)把(bǎ)鞋子(xié zi)换(huàn)过来(guò lái)，两(liǎng)只(zhī)鞋(xié)面对面(miàn duì miàn)，像(xiàng)一对(yí duì)好朋友(hǎo péng you)在(zài)说话(shuō huà)。'),
    P(pics[10], '弟弟(dì di)站(zhàn)在(zài)镜子(jìng zi)前(qián)，神气(shén qi)地(de)说(shuō)：“姐姐(jiě jie)，妈妈(mā ma)，你们(nǐ men)看(kàn)！我(wǒ)会(huì)自己(zì jǐ)穿(chuān)衣服(yī fu)啦(la)！”'),
  ],
  words: [
    W('衣服(yī fu)', '穿(chuān)在(zài)身上(shēn shang)的(de)东西(dōng xi)。', '👕'),
    W('裤子(kù zi)', '穿(chuān)在(zài)腿(tuǐ)上(shang)的(de)。', '👖'),
    W('袜子(wà zi)', '穿(chuān)在(zài)脚(jiǎo)上(shang)，在(zài)鞋子(xié zi)里面(lǐ miàn)。', '🧦'),
    W('鞋子(xié zi)', '穿(chuān)在(zài)袜子(wà zi)外面(wài mian)，可以(kě yǐ)走路(zǒu lù)。', '👟'),
    W('穿反(chuān fǎn)', '前面(qián mian)穿到(chuān dào)后面(hòu mian)去(qù)了(le)。', '🔄'),
    W('镜子(jìng zi)', '可以(kě yǐ)看见(kàn jiàn)自己(zì jǐ)的(de)东西(dōng xi)。', '🪞'),
  ],
  quiz: [
    Q('弟弟(dì di)今天(jīn tiān)想(xiǎng)自己(zì jǐ)做(zuò)什么(shén me)？', ['穿(chuān)衣服(yī fu)', '吃(chī)饭(fàn)', '洗(xǐ)澡(zǎo)'], 0),
    Q('弟弟(dì di)先(xiān)穿(chuān)了(le)什么(shén me)？', ['裤子(kù zi)', '帽子(mào zi)', '鞋子(xié zi)'], 0),
    Q('衣服(yī fu)上(shang)的(de)图案(tú àn)是(shì)什么(shén me)？', ['小熊(xiǎo xióng)', '小猫(xiǎo māo)', '小鱼(xiǎo yú)'], 0),
    Q('妈妈(mā ma)为什么(wèi shén me)笑(xiào)？', ['弟弟(dì di)把(bǎ)衣服(yī fu)穿反(chuān fǎn)了(le)', '弟弟(dì di)没有(méi yǒu)穿(chuān)衣服(yī fu)', '弟弟(dì di)穿(chuān)了(le)姐姐(jiě jie)的(de)衣服(yī fu)'], 0),
    Q('鞋子(xié zi)哪里(nǎ li)穿错(chuān cuò)了(le)？', ['左(zuǒ)右(yòu)脚(jiǎo)穿反(chuān fǎn)了(le)', '穿(chuān)在(zài)手(shǒu)上(shang)了(le)', '鞋子(xié zi)太(tài)大(dà)了(le)'], 0),
    Q('最后(zuì hòu)，弟弟(dì di)说(shuō)什么(shén me)？', ['我(wǒ)会(huì)自己(zì jǐ)穿(chuān)衣服(yī fu)啦(la)', '我(wǒ)不(bù)想(xiǎng)穿(chuān)衣服(yī fu)', '妈妈(mā ma)，帮(bāng)我(wǒ)穿(chuān)'], 0),
  ],
};
