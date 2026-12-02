// zh-birthday-gift — 送给小美的礼物 (level 1). Pictures: ./art/zh-birthday-gift.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-birthday-gift.js';

export const book = {
  id: 'zh-birthday-gift',
  title: '送给小美的礼物',
  titleZh: Z('送给(sòng gěi)小美(xiǎo měi)的(de)礼物(lǐ wù)'),
  emoji: '🎂',
  level: 1,
  minutes: 5,
  cover: pics[0],
  pages: [
    P(pics[1], '明天(míng tiān)是(shì)小美(xiǎo měi)的(de)生日(shēng rì)，她(tā)请(qǐng)小雨(xiǎo yǔ)来(lái)参加(cān jiā)生日会(shēng rì huì)。小雨(xiǎo yǔ)想(xiǎng)：我(wǒ)送(sòng)什么(shén me)礼物(lǐ wù)好(hǎo)呢(ne)？'),
    P(pics[2], '小雨(xiǎo yǔ)打开(dǎ kāi)自己(zì jǐ)的(de)小(xiǎo)钱包(qián bāo)，数了数(shǔ le shǔ)，只(zhǐ)有(yǒu)五块(wǔ kuài)钱(qián)。“五块钱(wǔ kuài qián)买(mǎi)不了(bu liǎo)大(dà)娃娃(wá wa)，”她(tā)叹着(tàn zhe)气(qì)说(shuō)。'),
    P(pics[3], '弟弟(dì di)说(shuō)：“姐姐(jiě jie)，你(nǐ)自己(zì jǐ)做(zuò)一个(yí gè)吧(ba)！”小雨(xiǎo yǔ)的(de)眼睛(yǎn jing)一亮(yí liàng)：“对(duì)呀(ya)！自己(zì jǐ)做(zuò)的(de)礼物(lǐ wù)，最(zuì)特别(tè bié)！”'),
    P(pics[4], '她(tā)找出(zhǎo chū)彩纸(cǎi zhǐ)、剪刀(jiǎn dāo)和(hé)胶水(jiāo shuǐ)，想(xiǎng)做(zuò)一张(yì zhāng)大大(dà dà)的(de)生日卡(shēng rì kǎ)。小美(xiǎo měi)最(zuì)喜欢(xǐ huan)小猫(xiǎo māo)，所以(suǒ yǐ)她(tā)要(yào)在(zài)卡片(kǎ piàn)上(shang)画(huà)一只(yì zhī)小猫(xiǎo māo)。'),
    P(pics[5], '可是(kě shì)，第一只(dì yī zhī)小猫(xiǎo māo)画(huà)得(de)太(tài)胖(pàng)了(le)，像(xiàng)个(gè)大(dà)球(qiú)；第二只(dì èr zhī)又(yòu)画(huà)歪(wāi)了(le)脖子(bó zi)。小雨(xiǎo yǔ)有点(yǒu diǎn)想(xiǎng)放弃(fàng qì)了(le)。'),
    P(pics[6], '弟弟(dì di)端来(duān lái)一杯(yì bēi)牛奶(niú nǎi)，说(shuō)：“姐姐(jiě jie)，你(nǐ)教过(jiāo guo)我(wǒ)，做事(zuò shì)不要(bú yào)怕(pà)错(cuò)，再来(zài lái)一次(yí cì)！”小雨(xiǎo yǔ)听了(tīng le)，笑着(xiào zhe)点点头(diǎn diǎn tóu)。'),
    P(pics[7], '第三只(dì sān zhī)小猫(xiǎo māo)画好(huà hǎo)了(le)！圆圆(yuán yuán)的(de)脸(liǎn)，尖尖(jiān jiān)的(de)耳朵(ěr duo)，还有(hái yǒu)长长(cháng cháng)的(de)胡子(hú zi)。小雨(xiǎo yǔ)又(yòu)剪(jiǎn)了(le)好多(hǎo duō)小(xiǎo)星星(xīng xing)，贴(tiē)在(zài)四周(sì zhōu)。'),
    P(pics[8], '第二天(dì èr tiān)，小雨(xiǎo yǔ)拿着(ná zhe)卡片(kǎ piàn)来到(lái dào)小美(xiǎo měi)家(jiā)。屋子(wū zi)里(li)挂满(guà mǎn)了(le)气球(qì qiú)，桌子(zhuō zi)上(shang)有(yǒu)一个(yí gè)大(dà)蛋糕(dàn gāo)，小刚(xiǎo gāng)已经(yǐ jīng)到(dào)了(le)。'),
    P(pics[9], '小美(xiǎo měi)打开(dǎ kāi)卡片(kǎ piàn)一看(yí kàn)，高兴(gāo xìng)得(de)跳(tiào)了(le)起来(qǐ lái)：“是(shì)我(wǒ)最(zuì)爱(ài)的(de)小猫(xiǎo māo)！谢谢(xiè xie)你(nǐ)，这(zhè)是(shì)我(wǒ)今天(jīn tiān)收到(shōu dào)的(de)最(zuì)好(hǎo)的(de)礼物(lǐ wù)！”'),
    P(pics[10], '大家(dà jiā)围着(wéi zhe)蛋糕(dàn gāo)，唱起(chàng qǐ)了(le)生日歌(shēng rì gē)。小美(xiǎo měi)闭上(bì shàng)眼睛(yǎn jing)许了(xǔ le)愿(yuàn)，一口气(yì kǒu qì)吹灭(chuī miè)了(le)蜡烛(là zhú)。小雨(xiǎo yǔ)心里(xīn li)暖暖(nuǎn nuǎn)的(de)：用心(yòng xīn)做(zuò)的(de)礼物(lǐ wù)，就(jiù)是(shì)最(zuì)好(hǎo)的(de)。'),
  ],
  words: [
    W('生日(shēng rì)', '一年(yì nián)里(li)你(nǐ)出生(chū shēng)的(de)那(nà)一天(yì tiān)。', '🎂'),
    W('礼物(lǐ wù)', '送(sòng)给(gěi)别人(bié rén)的(de)东西(dōng xi)。', '🎁'),
    W('卡片(kǎ piàn)', '小小(xiǎo xiǎo)的(de)硬(yìng)纸(zhǐ)，上面(shàng mian)可以(kě yǐ)画画(huà huà)写字(xiě zì)。', '💌'),
    W('特别(tè bié)', '和(hé)别的(bié de)不(bù)一样(yí yàng)。', '✨'),
    W('放弃(fàng qì)', '不(bù)想(xiǎng)再(zài)做(zuò)了(le)。', '🏳️'),
    W('蜡烛(là zhú)', '点(diǎn)着(zhe)了(le)有(yǒu)小小(xiǎo xiǎo)的(de)火(huǒ)，生日(shēng rì)蛋糕(dàn gāo)上(shang)常常(cháng cháng)有(yǒu)。', '🕯️'),
  ],
  quiz: [
    Q('谁(shuí)过(guò)生日(shēng rì)？', ['小美(xiǎo měi)', '小雨(xiǎo yǔ)', '小刚(xiǎo gāng)'], 0),
    Q('小雨(xiǎo yǔ)的(de)钱包(qián bāo)里(li)有(yǒu)多少(duō shao)钱(qián)？', ['五块(wǔ kuài)', '五十(wǔ shí)块(kuài)', '没有(méi yǒu)钱(qián)'], 0),
    Q('谁(shuí)想(xiǎng)出(chū)了(le)好(hǎo)主意(zhǔ yi)？', ['弟弟(dì di)', '妈妈(mā ma)', '小刚(xiǎo gāng)'], 0),
    Q('小雨(xiǎo yǔ)为什么(wèi shén me)要(yào)画(huà)小猫(xiǎo māo)？', ['小美(xiǎo měi)最(zuì)喜欢(xǐ huan)小猫(xiǎo māo)', '小雨(xiǎo yǔ)家(jiā)有(yǒu)小猫(xiǎo māo)', '弟弟(dì di)叫(jiào)她(tā)画(huà)'], 0),
    Q('小雨(xiǎo yǔ)画(huà)了(le)几(jǐ)只(zhī)小猫(xiǎo māo)才(cái)画好(huà hǎo)？', ['三只(sān zhī)', '一只(yì zhī)', '五只(wǔ zhī)'], 0),
    Q('小美(xiǎo měi)收到(shōu dào)礼物(lǐ wù)以后(yǐ hòu)怎么样(zěn me yàng)？', ['高兴(gāo xìng)得(de)跳(tiào)了(le)起来(qǐ lái)', '不(bù)高兴(gāo xìng)', '哭(kū)了(le)'], 0),
  ],
};
