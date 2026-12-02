// zh-kitten-fishing — 咪咪钓鱼 (level 1). Pictures: ./art/zh-kitten-fishing.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-kitten-fishing.js';

export const book = {
  id: 'zh-kitten-fishing',
  title: '咪咪钓鱼',
  titleZh: Z('咪咪(mī mī)钓鱼(diào yú)'),
  emoji: '🎣',
  level: 1,
  minutes: 5,
  cover: pics[0],
  pages: [
    P(pics[1], '小猫(xiǎo māo)咪咪(mī mī)最(zuì)爱(ài)吃(chī)鱼(yú)。今天(jīn tiān)早上(zǎo shang)，她(tā)扛(káng)着(zhe)小(xiǎo)鱼竿(yú gān)，提(tí)着(zhe)小(xiǎo)桶(tǒng)，高高兴兴(gāo gāo xìng xìng)地(de)来到(lái dào)河边(hé biān)。'),
    P(pics[2], '咪咪(mī mī)把(bǎ)鱼线(yú xiàn)扔(rēng)进(jìn)河(hé)里(li)，坐(zuò)在(zài)石头(shí tou)上(shang)等(děng)呀(ya)等(děng)。突然(tū rán)，鱼竿(yú gān)往(wǎng)下(xià)一沉(yì chén)，她(tā)用力(yòng lì)一拉(yì lā)！'),
    P(pics[3], '咦(yí)？钓(diào)上来(shàng lái)的(de)不是(bú shì)鱼(yú)，是(shì)一只(yì zhī)旧(jiù)靴子(xuē zi)！靴子(xuē zi)里(li)还(hái)有(yǒu)水(shuǐ)呢(ne)。咪咪(mī mī)皱着(zhòu zhe)眉头(méi tóu)说(shuō)：“真(zhēn)没意思(méi yì si)，我(wǒ)要(yào)吃(chī)鱼(yú)！”'),
    P(pics[4], '她(tā)又(yòu)把(bǎ)鱼线(yú xiàn)扔(rēng)了(le)出去(chū qù)。这一次(zhè yí cì)，钓(diào)上来(shàng lái)的(de)是(shì)一根(yì gēn)烂(làn)树枝(shù zhī)。小猫(xiǎo māo)叹(tàn)了(le)口(kǒu)气(qì)：“怎么(zěn me)还是(hái shi)没有(méi yǒu)鱼(yú)呀(ya)？”'),
    P(pics[5], '这时(zhè shí)，一只(yì zhī)小鸭子(xiǎo yā zi)游过来(yóu guò lái)说(shuō)：“咪咪(mī mī)，你(nǐ)太(tài)吵(chǎo)了(le)，鱼(yú)都(dōu)被(bèi)你(nǐ)吓跑(xià pǎo)了(le)！钓鱼(diào yú)要(yào)安静(ān jìng)，要(yào)有(yǒu)耐心(nài xīn)。”'),
    P(pics[6], '咪咪(mī mī)红着(hóng zhe)脸(liǎn)，闭上(bì shàng)了(le)嘴(zuǐ)。她(tā)静静(jìng jìng)地(de)坐着(zuò zhe)，看(kàn)云(yún)从(cóng)天上(tiān shang)飘过(piāo guò)，听(tīng)风(fēng)在(zài)树叶(shù yè)里(li)唱歌(chàng gē)。'),
    P(pics[7], '不知(bù zhī)过(guò)了(le)多久(duō jiǔ)，鱼竿(yú gān)轻轻(qīng qīng)动(dòng)了(le)一下(yí xià)。咪咪(mī mī)屏住(bǐng zhù)呼吸(hū xī)，慢慢(màn màn)地(de)把(bǎ)鱼线(yú xiàn)拉(lā)了(le)上来(shàng lái)。'),
    P(pics[8], '啊(à)，是(shì)一条(yì tiáo)又(yòu)大(dà)又(yòu)肥(féi)的(de)红(hóng)鲤鱼(lǐ yú)！鱼(yú)在(zài)桶(tǒng)里(li)“啪啪(pā pā)”地(de)跳(tiào)，亮晶晶(liàng jīng jīng)的(de)鳞片(lín piàn)闪着(shǎn zhe)光(guāng)。'),
    P(pics[9], '咪咪(mī mī)把(bǎ)鱼(yú)带(dài)回家(huí jiā)。她(tā)想了想(xiǎng le xiǎng)，请(qǐng)小鸭子(xiǎo yā zi)和(hé)小狗(xiǎo gǒu)来(lái)吃(chī)饭(fàn)：“这条(zhè tiáo)鱼(yú)太(tài)大(dà)了(le)，我(wǒ)一个人(yí gè rén)吃不完(chī bu wán)！”'),
    P(pics[10], '晚上(wǎn shang)，三个(sān gè)好朋友(hǎo péng you)围着(wéi zhe)桌子(zhuō zi)，喝着(hē zhe)香喷喷(xiāng pēn pēn)的(de)鱼汤(yú tāng)。咪咪(mī mī)笑着(xiào zhe)说(shuō)：“原来(yuán lái)，有(yǒu)耐心(nài xīn)的(de)人(rén)，才(cái)能(néng)钓到(diào dào)大鱼(dà yú)。”'),
  ],
  words: [
    W('鱼竿(yú gān)', '钓鱼(diào yú)用(yòng)的(de)长(cháng)棍子(gùn zi)。', '🎣'),
    W('靴子(xuē zi)', '长长(cháng cháng)的(de)鞋(xié)，下雨(xià yǔ)天(tiān)穿(chuān)。', '👢'),
    W('安静(ān jìng)', '不(bù)吵(chǎo)，没有(méi yǒu)声音(shēng yīn)。', '🤫'),
    W('耐心(nài xīn)', '不(bù)着急(zháo jí)，肯(kěn)慢慢(màn màn)等(děng)。', '⏳'),
    W('鲤鱼(lǐ yú)', '住(zhù)在(zài)河(hé)里(li)的(de)大(dà)鱼(yú)，身上(shēn shang)有(yǒu)亮亮(liàng liàng)的(de)鳞片(lín piàn)。', '🐟'),
    W('鱼汤(yú tāng)', '用(yòng)鱼(yú)煮(zhǔ)的(de)汤(tāng)，很(hěn)香(xiāng)。', '🍲'),
  ],
  quiz: [
    Q('咪咪(mī mī)最(zuì)爱(ài)吃(chī)什么(shén me)？', ['鱼(yú)', '肉(ròu)', '面包(miàn bāo)'], 0),
    Q('咪咪(mī mī)第一次(dì yí cì)钓(diào)上来(shàng lái)的(de)是(shì)什么(shén me)？', ['旧(jiù)靴子(xuē zi)', '树枝(shù zhī)', '大(dà)鱼(yú)'], 0),
    Q('谁(shuí)告诉(gào su)咪咪(mī mī)要(yào)安静(ān jìng)？', ['小鸭子(xiǎo yā zi)', '小狗(xiǎo gǒu)', '小鸟(xiǎo niǎo)'], 0),
    Q('咪咪(mī mī)后来(hòu lái)怎么(zěn me)做(zuò)了(le)？', ['安静(ān jìng)地(de)坐着(zuò zhe)等(děng)', '大声(dà shēng)唱歌(chàng gē)', '回家(huí jiā)睡觉(shuì jiào)'], 0),
    Q('最后(zuì hòu)咪咪(mī mī)钓到(diào dào)了(le)什么(shén me)？', ['一条(yì tiáo)红(hóng)鲤鱼(lǐ yú)', '一(yì)只(zhī)小虾(xiǎo xiā)', '一个(yí gè)球(qiú)'], 0),
    Q('咪咪(mī mī)为什么(wèi shén me)请(qǐng)朋友(péng you)吃(chī)饭(fàn)？', ['鱼(yú)太(tài)大(dà)，她(tā)一个人(yí gè rén)吃不完(chī bu wán)', '朋友(péng you)没(méi)有(yǒu)饭(fàn)吃(chī)', '今天(jīn tiān)是(shì)她(tā)的(de)生日(shēng rì)'], 0),
  ],
};
