// zh-spring-festival — 过春节 (level 2). Pictures: ./art/zh-spring-festival.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-spring-festival.js';

export const book = {
  id: 'zh-spring-festival',
  title: '过春节',
  titleZh: Z('过(guò)春节(chūn jié)'),
  emoji: '🧧',
  level: 2,
  minutes: 7,
  cover: pics[0],
  pages: [
    P(pics[1], '春节(chūn jié)快(kuài)到(dào)了(le)，家里(jiā li)打扫(dǎ sǎo)得(de)干干净净(gān gān jìng jìng)。爸爸(bà ba)拿出(ná chū)两条(liǎng tiáo)红红(hóng hóng)的(de)春联(chūn lián)，说(shuō)：“小雨(xiǎo yǔ)，弟弟(dì di)，来(lái)帮(bāng)爸爸(bà ba)贴(tiē)春联(chūn lián)吧(ba)！”两个(liǎng gè)孩子(hái zi)高兴(gāo xìng)地(de)跑(pǎo)了(le)过来(guò lái)。'),
    P(pics[2], '爸爸(bà ba)站(zhàn)在(zài)凳子(dèng zi)上(shang)，小雨(xiǎo yǔ)在(zài)下面(xià mian)帮(bāng)他(tā)扶(fú)着(zhe)。弟弟(dì di)抱(bào)着(zhe)一个(yí gè)大大(dà dà)的(de)“福(fú)”字(zì)，说(shuō)：“我(wǒ)来(lái)贴(tiē)！我(wǒ)来(lái)贴(tiē)！”他(tā)一下子(yí xià zi)就(jiù)把(bǎ)福字(fú zì)贴(tiē)在(zài)了(le)门(mén)上(shang)。'),
    P(pics[3], '妈妈(mā ma)走出来(zǒu chū lái)一看(yí kàn)，笑(xiào)得(de)直不起(zhí bu qǐ)腰(yāo)：“哎呀(āi yā)，福字(fú zì)贴倒(tiē dào)了(le)！”小雨(xiǎo yǔ)说(shuō)：“倒(dào)了(le)也(yě)好(hǎo)呀(ya)，福(fú)倒(dào)了(le)，就(jiù)是(shì)福(fú)到(dào)了(le)！”大家(dà jiā)都(dōu)哈哈(hā hā)大笑(dà xiào)。'),
    P(pics[4], '大年(dà nián)初一(chū yī)的(de)早上(zǎo shang)，小雨(xiǎo yǔ)一睁眼(yì zhēng yǎn)就(jiù)跳下(tiào xià)了(le)床(chuáng)。她(tā)穿上(chuān shàng)新(xīn)衣服(yī fu)，和(hé)弟弟(dì di)一起(yì qǐ)跑(pǎo)到(dào)爸爸(bà ba)妈妈(mā ma)面前(miàn qián)，大声(dà shēng)说(shuō)：“爸爸(bà ba)，妈妈(mā ma)，新年(xīn nián)快乐(kuài lè)！”'),
    P(pics[5], '爸爸(bà ba)妈妈(mā ma)笑(xiào)着(zhe)说(shuō)：“新年(xīn nián)快乐(kuài lè)！”然后(rán hòu)，他们(tā men)一人(yì rén)给(gěi)了(le)孩子(hái zi)一个(yí gè)红包(hóng bāo)。红包(hóng bāo)鼓鼓(gǔ gǔ)的(de)，小雨(xiǎo yǔ)摸(mō)了(le)摸(mō)，心里(xīn li)美滋滋(měi zī zī)的(de)。'),
    P(pics[6], '吃(chī)完(wán)早饭(zǎo fàn)，一家人(yì jiā rén)去(qù)爷爷(yé ye)奶奶(nǎi nai)家(jiā)拜年(bài nián)。爷爷(yé ye)奶奶(nǎi nai)早就(zǎo jiù)站(zhàn)在(zài)门口(mén kǒu)等(děng)着(zhe)了(le)。小雨(xiǎo yǔ)和(hé)弟弟(dì di)鞠(jū)了(le)一个(yí gè)躬(gōng)，说(shuō)：“爷爷(yé ye)，奶奶(nǎi nai)，祝(zhù)您(nín)们(men)身体(shēn tǐ)健康(jiàn kāng)！”'),
    P(pics[7], '爷爷(yé ye)奶奶(nǎi nai)也(yě)给(gěi)了(le)红包(hóng bāo)，还(hái)拿出(ná chū)好多(hǎo duō)好吃(hǎo chī)的(de)：花生(huā shēng)、糖果(táng guǒ)、年糕(nián gāo)。弟弟(dì di)吃(chī)得(de)满(mǎn)嘴(zuǐ)都(dōu)是(shì)糖(táng)，奶奶(nǎi nai)笑(xiào)着(zhe)用(yòng)手帕(shǒu pà)给(gěi)他(tā)擦(cā)了(le)擦(cā)嘴(zuǐ)。'),
    P(pics[8], '下午(xià wǔ)，大家(dà jiā)去(qù)街上(jiē shang)看(kàn)舞狮(wǔ shī)。咚咚锵(dōng dōng qiāng)，咚咚锵(dōng dōng qiāng)！一只(yì zhī)大(dà)红狮子(hóng shī zi)眨(zhǎ)着(zhe)大(dà)眼睛(yǎn jing)，摇(yáo)着(zhe)大(dà)脑袋(nǎo dai)。弟弟(dì di)又(yòu)高兴(gāo xìng)又(yòu)有点(yǒu diǎn)害怕(hài pà)，紧紧(jǐn jǐn)拉(lā)着(zhe)姐姐(jiě jie)的(de)手(shǒu)。'),
    P(pics[9], '晚上(wǎn shang)，天空(tiān kōng)中(zhōng)开出(kāi chū)了(le)一朵(yì duǒ)又(yòu)一朵(yì duǒ)五颜六色(wǔ yán liù sè)的(de)烟花(yān huā)。红(hóng)的(de)，黄(huáng)的(de)，绿(lǜ)的(de)，像(xiàng)大(dà)花朵(huā duǒ)一样(yí yàng)。小雨(xiǎo yǔ)抬(tái)着(zhe)头(tóu)，眼睛(yǎn jing)里(li)全(quán)是(shì)亮晶晶(liàng jīng jīng)的(de)光(guāng)。'),
    P(pics[10], '回到(huí dào)家(jiā)，小雨(xiǎo yǔ)把(bǎ)红包(hóng bāo)放进(fàng jìn)小(xiǎo)盒子(hé zi)里(li)，对(duì)妈妈(mā ma)说(shuō)：“今年(jīn nián)的(de)春节(chūn jié)是(shì)我(wǒ)最(zuì)开心(kāi xīn)的(de)一个(yí gè)春节(chūn jié)！”妈妈(mā ma)亲(qīn)了(le)亲(qīn)她(tā)：“明年(míng nián)，我们(wǒ men)还(hái)要(yào)一起(yì qǐ)过(guò)！”'),
  ],
  words: [
    W('春节(chūn jié)', '中国(zhōng guó)最(zuì)大(dà)的(de)节日(jié rì)，也(yě)叫(jiào)过年(guò nián)。', '🧧'),
    W('春联(chūn lián)', '过年(guò nián)时(shí)贴(tiē)在(zài)门(mén)两(liǎng)边(biān)的(de)红(hóng)纸(zhǐ)。', '📜'),
    W('红包(hóng bāo)', '里面(lǐ miàn)装(zhuāng)着(zhe)钱(qián)，是(shì)大人(dà rén)送(sòng)给(gěi)孩子(hái zi)的(de)新年(xīn nián)礼物(lǐ wù)。', '🧧'),
    W('拜年(bài nián)', '新年(xīn nián)去(qù)看(kàn)亲戚(qīn qi)朋友(péng you)，说(shuō)好听(hǎo tīng)的(de)话(huà)。', '🙏'),
    W('舞狮(wǔ shī)', '两(liǎng)个(gè)人(rén)扮(bàn)成(chéng)大(dà)狮子(shī zi)跳舞(tiào wǔ)。', '🦁'),
    W('烟花(yān huā)', '在(zài)夜空(yè kōng)里(li)开(kāi)出(chū)彩色(cǎi sè)的(de)花(huā)。', '🎆'),
  ],
  quiz: [
    Q('爸爸(bà ba)叫(jiào)孩子(hái zi)们(men)一起(yì qǐ)做(zuò)什么(shén me)？', ['贴(tiē)春联(chūn lián)', '包(bāo)饺子(jiǎo zi)', '放(fàng)烟花(yān huā)'], 0),
    Q('福(fú)字(zì)为什么(wèi shén me)是(shì)倒(dào)着(zhe)的(de)也(yě)很(hěn)好(hǎo)？', ['福(fú)倒(dào)了(le)，就(jiù)是(shì)福(fú)到(dào)了(le)', '倒(dào)着(zhe)更(gèng)好看(hǎo kàn)', '因为(yīn wèi)门(mén)太(tài)小(xiǎo)'], 0),
    Q('大年(dà nián)初一(chū yī)早上(zǎo shang)，小雨(xiǎo yǔ)对(duì)爸爸(bà ba)妈妈(mā ma)说(shuō)了(le)什么(shén me)？', ['新年(xīn nián)快乐(kuài lè)', '我(wǒ)要(yào)睡觉(shuì jiào)', '我(wǒ)饿(è)了(le)'], 0),
    Q('一家人(yì jiā rén)去(qù)哪里(nǎ li)拜年(bài nián)？', ['爷爷(yé ye)奶奶(nǎi nai)家(jiā)', '学校(xué xiào)', '外婆(wài pó)家(jiā)'], 0),
    Q('下午(xià wǔ)，大家(dà jiā)在(zài)街上(jiē shang)看(kàn)到(dào)了(le)什么(shén me)？', ['舞狮(wǔ shī)', '龙舟(lóng zhōu)', '冰球(bīng qiú)'], 0),
    Q('弟弟(dì di)看(kàn)舞狮(wǔ shī)的(de)时候(shí hou)，心情(xīn qíng)怎么样(zěn me yàng)？', ['又(yòu)高兴(gāo xìng)又(yòu)有点(yǒu diǎn)害怕(hài pà)', '很(hěn)生气(shēng qì)', '想(xiǎng)睡觉(shuì jiào)'], 0),
    Q('晚上(wǎn shang)天空(tiān kōng)里(li)有(yǒu)什么(shén me)？', ['烟花(yān huā)', '雪花(xuě huā)', '气球(qì qiú)'], 0),
  ],
};
