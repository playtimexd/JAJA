// zh-animal-games — 动物运动会 (level 1). Pictures: ./art/zh-animal-games.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-animal-games.js';

export const book = {
  id: 'zh-animal-games',
  title: '动物运动会',
  titleZh: Z('动物(dòng wù)运动会(yùn dòng huì)'),
  emoji: '🏅',
  level: 1,
  minutes: 5,
  cover: pics[0],
  pages: [
    P(pics[1], '今天(jīn tiān)是(shì)森林(sēn lín)里(li)的(de)动物(dòng wù)运动会(yùn dòng huì)！大家(dà jiā)都(dōu)穿(chuān)上(shàng)了(le)漂亮(piào liang)的(de)运动服(yùn dòng fú)，小鸟(xiǎo niǎo)在(zài)天上(tiān shang)唱歌(chàng gē)，真(zhēn)热闹(rè nao)。'),
    P(pics[2], '第一个(dì yī gè)比赛(bǐ sài)是(shì)赛跑(sài pǎo)。“预备(yù bèi)，开始(kāi shǐ)！”小兔(xiǎo tù)像(xiàng)一阵(yí zhèn)风(fēng)一样(yí yàng)冲(chōng)了(le)出去(chū qù)，第一个(dì yī gè)跑到(pǎo dào)了(le)终点(zhōng diǎn)。'),
    P(pics[3], '小牛(xiǎo niú)跑(pǎo)得(de)最(zuì)慢(màn)，他(tā)是(shì)最后(zuì hòu)一名(yì míng)。小牛(xiǎo niú)低着头(dī zhe tóu)说(shuō)：“我(wǒ)什么(shén me)都(dōu)不行(bù xíng)……”'),
    P(pics[4], '第二个(dì èr gè)比赛(bǐ sài)是(shì)爬树(pá shù)。小猴(xiǎo hóu)“嗖嗖嗖(sōu sōu sōu)”地(de)爬(pá)到(dào)了(le)树顶(shù dǐng)，摘下(zhāi xià)一个(yí gè)大(dà)桃子(táo zi)。小牛(xiǎo niú)连(lián)树(shù)都(dōu)爬不上去(pá bú shàng qù)。'),
    P(pics[5], '第三个(dì sān gè)比赛(bǐ sài)是(shì)跳远(tiào yuǎn)。青蛙(qīng wā)“扑通(pū tōng)”一跳(yí tiào)，跳得(tiào de)最(zuì)远(yuǎn)。小牛(xiǎo niú)跳(tiào)了(le)一下(yí xià)，只(zhǐ)跳(tiào)了(le)一小步(yì xiǎo bù)。'),
    P(pics[6], '小牛(xiǎo niú)难过(nán guò)地(de)坐(zuò)在(zài)树(shù)下(xià)。熊猫(xióng māo)走过来(zǒu guò lái)，递给(dì gěi)他(tā)一瓶(yì píng)水(shuǐ)：“喝(hē)点(diǎn)水(shuǐ)吧(ba)，别(bié)难过(nán guò)。”'),
    P(pics[7], '最后(zuì hòu)一个(yí gè)比赛(bǐ sài)是(shì)拔河(bá hé)。两边(liǎng biān)各(gè)有(yǒu)五个(wǔ gè)小动物(xiǎo dòng wù)，用力(yòng lì)拉(lā)一根(yì gēn)大(dà)绳子(shéng zi)。左边(zuǒ bian)的(de)队(duì)快要(kuài yào)输(shū)了(le)！'),
    P(pics[8], '小牛(xiǎo niú)跑过去(pǎo guò qù)，抓住(zhuā zhù)绳子(shéng zi)，使劲(shǐ jìn)一拉(yì lā)。“嘿哟(hēi yō)！嘿哟(hēi yō)！”大家(dà jiā)跟着(gēn zhe)他(tā)一起(yì qǐ)喊(hǎn)，绳子(shéng zi)慢慢(màn màn)往(wǎng)这边(zhè biān)移(yí)。'),
    P(pics[9], '“我们(wǒ men)赢(yíng)啦(la)！”大家(dà jiā)把(bǎ)小牛(xiǎo niú)高高(gāo gāo)地(de)举(jǔ)了(le)起来(qǐ lái)。小兔(xiǎo tù)说(shuō)：“你(nǐ)的(de)力气(lì qi)最(zuì)大(dà)，真(zhēn)了不起(liǎo bu qǐ)！”'),
    P(pics[10], '小牛(xiǎo niú)笑(xiào)了(le)。他(tā)明白(míng bai)了(le)：每(měi)个(gè)小动物(xiǎo dòng wù)都(dōu)有(yǒu)自己(zì jǐ)的(de)本领(běn lǐng)，只是(zhǐ shì)不(bù)一样(yí yàng)。大家(dà jiā)都(dōu)得到(dé dào)了(le)一朵(yì duǒ)小红花(xiǎo hóng huā)。'),
  ],
  words: [
    W('运动会(yùn dòng huì)', '大家(dà jiā)一起(yì qǐ)比赛(bǐ sài)跑步(pǎo bù)、跳高(tiào gāo)的(de)大会(dà huì)。', '🏅'),
    W('比赛(bǐ sài)', '看(kàn)谁(shuí)做(zuò)得(de)又(yòu)快(kuài)又(yòu)好(hǎo)。', '🏁'),
    W('终点(zhōng diǎn)', '比赛(bǐ sài)跑(pǎo)到(dào)的(de)最后(zuì hòu)那(nà)个(gè)地方(dì fang)。', '🚩'),
    W('拔河(bá hé)', '两队(liǎng duì)人(rén)拉(lā)一根(yì gēn)绳子(shéng zi)，比(bǐ)谁(shuí)的(de)力气(lì qi)大(dà)。', '🪢'),
    W('力气(lì qi)', '搬(bān)东西(dōng xi)、拉(lā)东西(dōng xi)用(yòng)的(de)劲(jìn)儿(ér)。', '💪'),
    W('本领(běn lǐng)', '自己(zì jǐ)会(huì)做(zuò)的(de)好(hǎo)事(shì)情(qing)。', '⭐'),
  ],
  quiz: [
    Q('第一个(dì yī gè)比赛(bǐ sài)是(shì)什么(shén me)？', ['赛跑(sài pǎo)', '爬树(pá shù)', '拔河(bá hé)'], 0),
    Q('爬树(pá shù)比赛(bǐ sài)谁(shuí)最(zuì)快(kuài)？', ['小猴(xiǎo hóu)', '小牛(xiǎo niú)', '小兔(xiǎo tù)'], 0),
    Q('谁(shuí)跳(tiào)得(de)最(zuì)远(yuǎn)？', ['青蛙(qīng wā)', '熊猫(xióng māo)', '小猴(xiǎo hóu)'], 0),
    Q('谁(shuí)给(gěi)小牛(xiǎo niú)送(sòng)来(lái)了(le)一瓶(yì píng)水(shuǐ)？', ['熊猫(xióng māo)', '小兔(xiǎo tù)', '青蛙(qīng wā)'], 0),
    Q('拔河(bá hé)比赛(bǐ sài)里(li)，谁(shuí)帮(bāng)大家(dà jiā)赢(yíng)了(le)？', ['小牛(xiǎo niú)', '小鸟(xiǎo niǎo)', '小猴(xiǎo hóu)'], 0),
    Q('小牛(xiǎo niú)明白(míng bai)了(le)什么(shén me)？', ['每个(měi gè)人(rén)都(dōu)有(yǒu)自己(zì jǐ)的(de)本领(běn lǐng)', '跑得(pǎo de)快(kuài)才(cái)最(zuì)好(hǎo)', '不(bú)要(yào)比赛(bǐ sài)'], 0),
  ],
};
