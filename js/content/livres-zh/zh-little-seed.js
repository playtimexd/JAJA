// zh-little-seed — 小种子 (level 1). Pictures: ./art/zh-little-seed.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-little-seed.js';

export const book = {
  id: 'zh-little-seed',
  title: '小种子',
  titleZh: Z('小(xiǎo)种子(zhǒng zi)'),
  emoji: '🌱',
  level: 1,
  minutes: 3,
  cover: pics[0],
  pages: [
    P(pics[1], '妈妈(mā ma)给(gěi)小雨(xiǎo yǔ)一(yí)粒(lì)小(xiǎo)种子(zhǒng zi)。种子(zhǒng zi)又(yòu)小(xiǎo)又(yòu)黑(hēi)，像(xiàng)一(yì)颗(kē)小(xiǎo)豆子(dòu zi)。'),
    P(pics[2], '小雨(xiǎo yǔ)说(shuō)：“我(wǒ)要(yào)把(bǎ)它(tā)种(zhòng)在(zài)花盆(huā pén)里(li)。”她(tā)用(yòng)小(xiǎo)手(shǒu)挖(wā)了(le)一个(yí gè)小(xiǎo)坑(kēng)。'),
    P(pics[3], '她(tā)把(bǎ)种子(zhǒng zi)放(fàng)进(jìn)坑(kēng)里(li)，盖(gài)上(shàng)一点(yì diǎn)土(tǔ)。“睡(shuì)吧(ba)，小(xiǎo)种子(zhǒng zi)，好好(hǎo hǎo)睡(shuì)一觉(yí jiào)！”'),
    P(pics[4], '每天(měi tiān)，小雨(xiǎo yǔ)都(dōu)给(gěi)种子(zhǒng zi)浇(jiāo)水(shuǐ)。太阳(tài yáng)公公(gōng gong)也(yě)来(lái)看(kàn)它(tā)，笑(xiào)得(de)暖洋洋(nuǎn yáng yáng)的(de)。'),
    P(pics[5], '一天(yì tiān)，两天(liǎng tiān)，三天(sān tiān)……什么(shén me)也(yě)没有(méi yǒu)。小雨(xiǎo yǔ)着急(zháo jí)地(de)问(wèn)：“种子(zhǒng zi)，你(nǐ)怎么(zěn me)还(hái)不(bù)醒(xǐng)呀(ya)？”'),
    P(pics[6], '下雨(xià yǔ)了(le)。雨点(yǔ diǎn)落(luò)在(zài)花盆(huā pén)上(shang)，沙沙沙(shā shā shā)，沙沙沙(shā shā shā)。好像(hǎo xiàng)在(zài)唱歌(chàng gē)哄(hǒng)种子(zhǒng zi)。'),
    P(pics[7], '有(yǒu)一天(yì tiān)早上(zǎo shang)，小雨(xiǎo yǔ)大叫(dà jiào)：“快(kuài)来(lái)看(kàn)！”土(tǔ)里(li)钻(zuān)出(chū)了(le)一点(yì diǎn)绿芽(lǜ yá)。'),
    P(pics[8], '小芽(xiǎo yá)一天(yì tiān)比(bǐ)一天(yì tiān)高(gāo)。它(tā)长出(zhǎng chū)了(le)绿(lǜ)叶子(yè zi)，长得(zhǎng de)和(hé)小雨(xiǎo yǔ)的(de)手(shǒu)一样(yí yàng)高(gāo)。'),
    P(pics[9], '夏天(xià tiān)到(dào)了(le)，小芽(xiǎo yá)开出(kāi chū)了(le)一朵(yì duǒ)大大(dà dà)的(de)黄花(huáng huā)！小蜜蜂(xiǎo mì fēng)嗡嗡(wēng wēng)地(de)飞来(fēi lái)了(le)。'),
    P(pics[10], '原来(yuán lái)，小种子(xiǎo zhǒng zi)变成(biàn chéng)了(le)一朵(yì duǒ)向日葵(xiàng rì kuí)！小雨(xiǎo yǔ)把(bǎ)它(tā)送(sòng)给(gěi)妈妈(mā ma)，妈妈(mā ma)笑(xiào)了(le)。'),
  ],
  words: [
    W('种子(zhǒng zi)', '种(zhòng)在(zài)土(tǔ)里(li)，会(huì)长(zhǎng)大(dà)的(de)小(xiǎo)东西(dōng xi)。', '🌰'),
    W('花盆(huā pén)', '种(zhòng)花(huā)的(de)盆子(pén zi)。', '🪴'),
    W('浇水(jiāo shuǐ)', '给(gěi)花(huā)草(cǎo)喝(hē)水(shuǐ)。', '💧'),
    W('绿芽(lǜ yá)', '刚(gāng)长(zhǎng)出来(chū lái)的(de)小(xiǎo)绿(lǜ)苗(miáo)。', '🌱'),
    W('蜜蜂(mì fēng)', '会(huì)飞(fēi)，会(huì)采(cǎi)花蜜(huā mì)的(de)小(xiǎo)虫(chóng)。', '🐝'),
    W('向日葵(xiàng rì kuí)', '大大(dà dà)的(de)黄花(huáng huā)，总(zǒng)看(kàn)着(zhe)太阳(tài yáng)。', '🌻'),
  ],
  quiz: [
    Q('谁(shuí)给(gěi)了(le)小雨(xiǎo yǔ)种子(zhǒng zi)？', ['妈妈(mā ma)', '弟弟(dì di)', '外婆(wài pó)'], 0),
    Q('小雨(xiǎo yǔ)把(bǎ)种子(zhǒng zi)种(zhòng)在(zài)哪里(nǎ li)？', ['花盆(huā pén)里(li)', '书包(shū bāo)里(li)', '水(shuǐ)里(li)'], 0),
    Q('小雨(xiǎo yǔ)每天(měi tiān)做(zuò)什么(shén me)？', ['给(gěi)种子(zhǒng zi)浇水(jiāo shuǐ)', '给(gěi)种子(zhǒng zi)唱歌(chàng gē)', '把(bǎ)种子(zhǒng zi)拿(ná)出来(chū lái)'], 0),
    Q('谁(shuí)来(lái)哄(hǒng)种子(zhǒng zi)睡觉(shuì jiào)？', ['雨点(yǔ diǎn)', '小鸟(xiǎo niǎo)', '月亮(yuè liang)'], 0),
    Q('种子(zhǒng zi)最后(zuì hòu)变成(biàn chéng)了(le)什么(shén me)？', ['向日葵(xiàng rì kuí)', '红(hóng)苹果(píng guǒ)', '小(xiǎo)白兔(bái tù)'], 0),
    Q('小雨(xiǎo yǔ)把(bǎ)花(huā)送(sòng)给(gěi)谁(shuí)？', ['妈妈(mā ma)', '老师(lǎo shī)', '小狗(xiǎo gǒu)'], 0),
  ],
};
