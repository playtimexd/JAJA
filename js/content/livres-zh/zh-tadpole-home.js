// zh-tadpole-home — 圆圆回家 (level 1). Pictures: ./art/zh-tadpole-home.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-tadpole-home.js';

export const book = {
  id: 'zh-tadpole-home',
  title: '圆圆回家',
  titleZh: Z('圆圆(yuán yuán)回家(huí jiā)'),
  emoji: '🐸',
  level: 1,
  minutes: 5,
  cover: pics[0],
  pages: [
    P(pics[1], '小池塘(xiǎo chí táng)里(li)住(zhù)着(zhe)一只(yì zhī)小蝌蚪(xiǎo kē dǒu)，名字(míng zi)叫(jiào)圆圆(yuán yuán)。她(tā)有(yǒu)一个(yí gè)大(dà)脑袋(nǎo dai)，一条(yì tiáo)小(xiǎo)尾巴(wěi ba)，最(zuì)爱(ài)和(hé)妈妈(mā ma)玩(wán)捉迷藏(zhuō mí cáng)。'),
    P(pics[2], '一天(yì tiān)，天上(tiān shang)下(xià)起(qǐ)了(le)大雨(dà yǔ)。池塘(chí táng)里(li)的(de)水(shuǐ)涨(zhǎng)得(de)很(hěn)高(gāo)，哗啦(huā lā)一声(yì shēng)，圆圆(yuán yuán)被(bèi)水(shuǐ)冲出(chōng chū)了(le)池塘(chí táng)！'),
    P(pics[3], '雨(yǔ)停(tíng)了(le)。圆圆(yuán yuán)发现(fā xiàn)自己(zì jǐ)在(zài)一个(yí gè)小(xiǎo)水坑(shuǐ kēng)里(li)，四周(sì zhōu)都(dōu)是(shì)大路(dà lù)。“这(zhè)是(shì)哪里(nǎ li)呀(ya)？妈妈(mā ma)，妈妈(mā ma)！”她(tā)哭(kū)了(le)。'),
    P(pics[4], '一只(yì zhī)小鸟(xiǎo niǎo)飞下来(fēi xià lái)问(wèn)：“小蝌蚪(xiǎo kē dǒu)，你(nǐ)怎么(zěn me)啦(la)？”圆圆(yuán yuán)说(shuō)：“我(wǒ)找不到(zhǎo bú dào)家(jiā)了(le)。”小鸟(xiǎo niǎo)说(shuō)：“我(wǒ)帮(bāng)你(nǐ)看看(kàn kan)！”'),
    P(pics[5], '小鸟(xiǎo niǎo)飞(fēi)得(de)高高(gāo gāo)的(de)，看了(kàn le)一圈(yì quān)，说(shuō)：“我(wǒ)看见(kàn jiàn)前面(qián mian)有(yǒu)一片(yí piàn)绿(lǜ)荷叶(hé yè)，你(nǐ)沿着(yán zhe)小水沟(xiǎo shuǐ gōu)往前(wǎng qián)游(yóu)吧(ba)。”'),
    P(pics[6], '圆圆(yuán yuán)沿着(yán zhe)小水沟(xiǎo shuǐ gōu)往前(wǎng qián)游(yóu)。游(yóu)呀(ya)游(yóu)，碰到(pèng dào)了(le)一只(yì zhī)小蜗牛(xiǎo wō niú)。蜗牛(wō niú)慢吞吞(màn tūn tūn)地(de)说(shuō)：“我(wǒ)听见(tīng jiàn)有(yǒu)‘呱呱(guā guā)’的(de)声音(shēng yīn)，在(zài)那边(nà biān)。”'),
    P(pics[7], '圆圆(yuán yuán)静静(jìng jìng)地(de)仔细(zǐ xì)听(tīng)。真(zhēn)的(de)有(yǒu)！“呱呱(guā guā)，呱呱(guā guā)”，那(nà)声音(shēng yīn)很(hěn)远(yuǎn)很(hěn)远(yuǎn)，却(què)很(hěn)熟悉(shú xī)。'),
    P(pics[8], '她(tā)朝着(cháo zhe)声音(shēng yīn)拼命(pīn mìng)地(de)游(yóu)。前面(qián mian)有(yǒu)一条(yì tiáo)长长(cháng cháng)的(de)水沟(shuǐ gōu)，小鸭子(xiǎo yā zi)看见(kàn jiàn)了(le)，说(shuō)：“上来(shàng lái)吧(ba)，我(wǒ)背(bēi)你(nǐ)过去(guò qù)！”'),
    P(pics[9], '小鸭子(xiǎo yā zi)把(bǎ)圆圆(yuán yuán)背(bēi)过(guò)了(le)小桥(xiǎo qiáo)。前面(qián mian)终于(zhōng yú)出现(chū xiàn)了(le)一个(yí gè)大池塘(dà chí táng)，一只(yì zhī)大青蛙(dà qīng wā)坐(zuò)在(zài)荷叶(hé yè)上(shang)，正(zhèng)在(zài)唱歌(chàng gē)。'),
    P(pics[10], '“妈妈(mā ma)！”圆圆(yuán yuán)大声(dà shēng)喊(hǎn)。青蛙(qīng wā)妈妈(mā ma)一下子(yí xià zi)跳进(tiào jìn)水(shuǐ)里(li)，把(bǎ)她(tā)紧紧(jǐn jǐn)抱住(bào zhù)：“我(wǒ)的(de)好(hǎo)孩子(hái zi)，你(nǐ)终于(zhōng yú)回家(huí jiā)了(le)！”'),
  ],
  words: [
    W('蝌蚪(kē dǒu)', '青蛙(qīng wā)的(de)宝宝(bǎo bao)，大(dà)脑袋(nǎo dai)，小(xiǎo)尾巴(wěi ba)。', '🐸'),
    W('池塘(chí táng)', '不(bú)太(tài)大(dà)的(de)水池(shuǐ chí)。', '🏞️'),
    W('水坑(shuǐ kēng)', '路(lù)上(shang)一(yì)小(xiǎo)块(kuài)积(jī)了(le)水(shuǐ)的(de)地方(dì fang)。', '💧'),
    W('蜗牛(wō niú)', '背(bēi)着(zhe)壳(ké)，走(zǒu)得(de)很(hěn)慢(màn)的(de)小(xiǎo)动物(dòng wù)。', '🐌'),
    W('熟悉(shú xī)', '很(hěn)久(jiǔ)以前(yǐ qián)就(jiù)认识(rèn shi)，一(yì)听(tīng)就(jiù)知道(zhī dào)。', '👂'),
    W('荷叶(hé yè)', '长(zhǎng)在(zài)池塘(chí táng)里(li)，圆圆(yuán yuán)的(de)大(dà)绿(lǜ)叶子(yè zi)。', '🍃'),
  ],
  quiz: [
    Q('小蝌蚪(xiǎo kē dǒu)叫(jiào)什么(shén me)名字(míng zi)？', ['圆圆(yuán yuán)', '点点(diǎn diǎn)', '亮亮(liàng liàng)'], 0),
    Q('圆圆(yuán yuán)是(shì)怎么(zěn me)离开(lí kāi)池塘(chí táng)的(de)？', ['被(bèi)大雨(dà yǔ)冲出去(chōng chū qù)了(le)', '自己(zì jǐ)跳(tiào)出去(chū qù)的(de)', '被(bèi)小鸟(xiǎo niǎo)叼走(diāo zǒu)了(le)'], 0),
    Q('谁(shuí)先(xiān)帮(bāng)圆圆(yuán yuán)看(kàn)路(lù)？', ['小鸟(xiǎo niǎo)', '小猫(xiǎo māo)', '小狗(xiǎo gǒu)'], 0),
    Q('蜗牛(wō niú)听见(tīng jiàn)了(le)什么(shén me)声音(shēng yīn)？', ['呱呱(guā guā)', '汪汪(wāng wāng)', '喵喵(miāo miāo)'], 0),
    Q('谁(shuí)背(bēi)圆圆(yuán yuán)过(guò)了(le)小桥(xiǎo qiáo)？', ['小鸭子(xiǎo yā zi)', '小兔(xiǎo tù)', '小猴(xiǎo hóu)'], 0),
    Q('圆圆(yuán yuán)找到(zhǎo dào)了(le)谁(shuí)？', ['青蛙(qīng wā)妈妈(mā ma)', '小鸟(xiǎo niǎo)妈妈(mā ma)', '鸭(yā)妈妈(mā ma)'], 0),
  ],
};
