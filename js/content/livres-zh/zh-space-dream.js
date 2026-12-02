// zh-space-dream — 太空梦 (level 3). Pictures: ./art/zh-space-dream.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-space-dream.js';

export const book = {
  id: 'zh-space-dream',
  title: '太空梦',
  titleZh: Z('太空梦(tài kōng mèng)'),
  emoji: '🚀',
  level: 3,
  minutes: 8,
  cover: pics[0],
  pages: [
    P(pics[1], '夜晚(yè wǎn)，小雨(xiǎo yǔ)趴(pā)在(zài)窗台(chuāng tái)上(shang)，望着(wàng zhe)天上(tiān shang)又(yòu)亮(liàng)又(yòu)多(duō)的(de)星星(xīng xing)。妈妈(mā ma)给(gěi)她(tā)盖好(gài hǎo)了(le)被子(bèi zi)，轻声(qīng shēng)说(shuō)：“该(gāi)睡觉(shuì jiào)了(le)，明天(míng tiān)还(hái)要(yào)上学(shàng xué)呢(ne)。”小雨(xiǎo yǔ)闭(bì)上(shàng)眼睛(yǎn jing)，心里(xīn li)想(xiǎng)着(zhe)：“要是(yào shi)我(wǒ)能(néng)飞(fēi)到(dào)星星(xīng xing)那里(nà li)去(qù)，该(gāi)多(duō)好(hǎo)啊(a)！”'),
    P(pics[2], '不(bù)知(zhī)过(guò)了(le)多(duō)久(jiǔ)，小雨(xiǎo yǔ)忽然(hū rán)发现(fā xiàn)自己(zì jǐ)穿(chuān)着(zhe)一(yì)身(shēn)白色(bái sè)的(de)宇航服(yǔ háng fú)，站(zhàn)在(zài)一(yì)枚(méi)高高(gāo gāo)的(de)火箭(huǒ jiàn)前面(qián mian)。头盔(tóu kuī)里(li)传来(chuán lái)指挥(zhǐ huī)中心(zhōng xīn)的(de)声音(shēng yīn)：“小雨(xiǎo yǔ)宇航员(yǔ háng yuán)，准备(zhǔn bèi)好(hǎo)了(le)吗(ma)？”她(tā)用力(yòng lì)地(de)点(diǎn)了(le)点(diǎn)头(tóu)。'),
    P(pics[3], '“十(shí)、九(jiǔ)、八(bā)……三(sān)、二(èr)、一(yī)，点火(diǎn huǒ)！”火箭(huǒ jiàn)底下(dǐ xia)喷出(pēn chū)了(le)橙红色(chéng hóng sè)的(de)大(dà)火焰(huǒ yàn)，整个(zhěng gè)地面(dì miàn)都(dōu)在(zài)抖(dǒu)。小雨(xiǎo yǔ)被(bèi)紧紧(jǐn jǐn)压(yā)在(zài)座位(zuò wèi)上(shang)，眼前(yǎn qián)的(de)云朵(yún duǒ)嗖(sōu)地(de)一(yí)下(xià)从(cóng)窗外(chuāng wài)掠过(lüè guò)，天空(tiān kōng)变成(biàn chéng)了(le)深蓝色(shēn lán sè)，又(yòu)变成(biàn chéng)了(le)黑色(hēi sè)。'),
    P(pics[4], '火箭(huǒ jiàn)安静(ān jìng)了(le)下来(xià lai)，小雨(xiǎo yǔ)解开(jiě kāi)安全带(ān quán dài)，身体(shēn tǐ)竟然(jìng rán)轻轻(qīng qīng)地(de)飘(piāo)了(le)起来(qǐ lai)！这里(zhè li)没有(méi yǒu)重力(zhòng lì)，她(tā)的(de)头发(tóu fa)像(xiàng)海草(hǎi cǎo)一样(yí yàng)四处(sì chù)飘(piāo)，勺子(sháo zi)和(hé)笔(bǐ)也(yě)都(dōu)悬(xuán)在(zài)空中(kōng zhōng)。小雨(xiǎo yǔ)翻(fān)了(le)一(yí)个(gè)跟头(gēn tou)，哈哈(hā hā)大笑(dà xiào)：“我(wǒ)会(huì)飞(fēi)啦(la)！”'),
    P(pics[5], '飞船(fēi chuán)慢慢(màn màn)地(de)降落(jiàng luò)在(zài)月球(yuè qiú)上(shang)。小雨(xiǎo yǔ)打开(dǎ kāi)舱门(cāng mén)，小心(xiǎo xīn)地(de)迈出(mài chū)第一步(dì yī bù)，在(zài)灰色(huī sè)的(de)月球(yuè qiú)土地(tǔ dì)上(shang)留下(liú xià)了(le)一(yí)个(gè)大大(dà dà)的(de)脚印(jiǎo yìn)。月球(yuè qiú)上(shang)的(de)重力(zhòng lì)很(hěn)小(xiǎo)，她(tā)轻轻(qīng qīng)一(yí)跳(tiào)，就(jiù)跳(tiào)得(de)比(bǐ)房子(fáng zi)还(hái)高(gāo)，远处(yuǎn chù)的(de)大(dà)坑(kēng)里(li)闪(shǎn)着(zhe)银色(yín sè)的(de)光(guāng)。'),
    P(pics[6], '忽然(hū rán)，一(yí)块(kuài)大(dà)石头(shí tou)后面(hòu mian)探出(tàn chū)了(le)一(yí)个(gè)圆圆(yuán yuán)的(de)小(xiǎo)脑袋(nǎo dai)，它(tā)有(yǒu)三(sān)只(zhī)眼睛(yǎn jing)，皮肤(pí fū)是(shì)淡(dàn)紫色(zǐ sè)的(de)。小雨(xiǎo yǔ)吓(xià)了(le)一(yí)跳(tiào)，可是(kě shì)那(nà)个(gè)小家伙(xiǎo jiā huo)比(bǐ)她(tā)更(gèng)害怕(hài pà)，抱(bào)着(zhe)脑袋(nǎo dai)直(zhí)发抖(fā dǒu)。小雨(xiǎo yǔ)学(xué)着(zhe)地球(dì qiú)上(shang)的(de)样子(yàng zi)，笑(xiào)着(zhe)挥(huī)了(le)挥(huī)手(shǒu)：“你好(nǐ hǎo)！”'),
    P(pics[7], '小家伙(xiǎo jiā huo)慢慢(màn màn)地(de)走(zǒu)了(le)出来(chū lai)，也(yě)学(xué)着(zhe)挥(huī)手(shǒu)，嘴(zuǐ)里(li)发出(fā chū)“叮(dīng)叮(dīng)叮(dīng)”的(de)声音(shēng yīn)。虽然(suī rán)听(tīng)不(bù)懂(dǒng)它(tā)的(de)话(huà)，小雨(xiǎo yǔ)还是(hái shi)明白(míng bai)了(le)：它(tā)叫(jiào)“叮叮(dīng ding)”，是(shì)月球(yuè qiú)上(shang)唯一(wéi yī)的(de)居民(jū mín)，一个人(yí gè rén)住(zhù)了(le)好(hǎo)多(duō)年(nián)，从来(cóng lái)没有(méi yǒu)人(rén)来(lái)看(kàn)过(guò)它(tā)。'),
    P(pics[8], '小雨(xiǎo yǔ)从(cóng)口袋(kǒu dai)里(li)掏出(tāo chū)一(yì)包(bāo)星星(xīng xing)形(xíng)的(de)饼干(bǐng gān)，分(fēn)给(gěi)叮叮(dīng ding)。叮叮(dīng ding)尝(cháng)了(le)一(yì)口(kǒu)，三(sān)只(zhī)眼睛(yǎn jing)一下子(yí xià zi)都(dōu)亮(liàng)了(le)起来(qǐ lai)。它(tā)也(yě)送(sòng)给(gěi)小雨(xiǎo yǔ)一(yì)颗(kē)会(huì)发光(fā guāng)的(de)月亮石(yuè liang shí)，说(shuō)是(shì)友谊(yǒu yì)的(de)礼物(lǐ wù)。他们(tā men)手拉手(shǒu lā shǒu)，在(zài)月球(yuè qiú)上(shang)蹦蹦跳跳(bèng bèng tiào tiào)，玩(wán)了(le)好久(hǎo jiǔ)。'),
    P(pics[9], '回去(huí qù)的(de)时候(shí hou)，小雨(xiǎo yǔ)透过(tòu guò)飞船(fēi chuán)的(de)小(xiǎo)窗户(chuāng hu)，看见(kàn jiàn)了(le)地球(dì qiú)。它(tā)是(shì)一(yí)个(gè)蓝色(lán sè)的(de)大(dà)圆球(yuán qiú)，上面(shàng mian)裹(guǒ)着(zhe)白色(bái sè)的(de)云(yún)，美(měi)得(de)像(xiàng)一(yì)颗(kē)宝石(bǎo shí)。“原来(yuán lái)我们(wǒ men)的(de)家(jiā)这么(zhè me)漂亮(piào liang)！”她(tā)在(zài)心里(xīn li)说(shuō)，“我(wǒ)要(yào)好好(hǎo hǎo)爱护(ài hù)它(tā)。”'),
    P(pics[10], '“小雨(xiǎo yǔ)，起床(qǐ chuáng)啦(la)！”妈妈(mā ma)拉开(lā kāi)了(le)窗帘(chuāng lián)，明亮(míng liàng)的(de)阳光(yáng guāng)照(zhào)了(le)进来(jìn lai)。小雨(xiǎo yǔ)揉(róu)了(le)揉(róu)眼睛(yǎn jing)，原来(yuán lái)是(shì)一(yì)场(chǎng)梦(mèng)。可是(kě shì)她(tā)摸(mō)了(le)摸(mō)枕头(zhěn tou)下面(xià mian)，咦(yí)，有(yǒu)一(yì)点(diǎn)淡淡(dàn dàn)的(de)光(guāng)正(zhèng)从(cóng)枕头(zhěn tou)底下(dǐ xia)透出来(tòu chū lai)。小雨(xiǎo yǔ)笑(xiào)了(le)，也许(yě xǔ)，那(nà)不(bù)只(zhǐ)是(shì)梦(mèng)呢(ne)。'),
  ],
  words: [
    W('宇航员(yǔ háng yuán)', '坐(zuò)火箭(huǒ jiàn)飞(fēi)到(dào)太空(tài kōng)去(qù)的(de)人(rén)。', '🧑‍🚀'),
    W('火箭(huǒ jiàn)', '喷(pēn)着(zhe)火(huǒ)，能(néng)飞(fēi)到(dào)天上(tiān shang)很(hěn)高(gāo)的(de)地方(dì fang)。', '🚀'),
    W('重力(zhòng lì)', '把(bǎ)东西(dōng xi)往(wǎng)下(xià)拉(lā)的(de)力气(lì qi)。', '⬇️'),
    W('月球(yuè qiú)', '绕着(rào zhe)地球(dì qiú)转(zhuàn)的(de)大(dà)石球(shí qiú)，晚上(wǎn shang)我们(wǒ men)能(néng)看(kàn)到(dào)它(tā)。', '🌕'),
    W('居民(jū mín)', '住(zhù)在(zài)一(yí)个(gè)地方(dì fang)的(de)人(rén)。', '🏠'),
    W('友谊(yǒu yì)', '朋友(péng you)之间(zhī jiān)好(hǎo)的(de)感情(gǎn qíng)。', '🤝'),
    W('地球(dì qiú)', '我们(wǒ men)生活(shēng huó)的(de)蓝色(lán sè)星球(xīng qiú)。', '🌍'),
    W('爱护(ài hù)', '好好(hǎo hǎo)地(de)保护(bǎo hù)，不(bù)让(ràng)它(tā)坏(huài)。', '💚'),
  ],
  quiz: [
    Q('小雨(xiǎo yǔ)睡觉(shuì jiào)前(qián)在(zài)看(kàn)什么(shén me)？', ['天上(tiān shang)的(de)星星(xīng xing)', '电视(diàn shì)', '一(yì)本(běn)书(shū)'], 0),
    Q('小雨(xiǎo yǔ)在(zài)梦(mèng)里(li)穿(chuān)着(zhe)什么(shén me)？', ['白色(bái sè)的(de)宇航服(yǔ háng fú)', '红色(hóng sè)的(de)雨衣(yǔ yī)', '蓝色(lán sè)的(de)游泳衣(yóu yǒng yī)'], 0),
    Q('在(zài)太空(tài kōng)里(li)，小雨(xiǎo yǔ)为什么(wèi shén me)会(huì)飘(piāo)起来(qǐ lai)？', ['那里(nà li)没有(méi yǒu)重力(zhòng lì)', '她(tā)用(yòng)了(le)绳子(shéng zi)', '风(fēng)很(hěn)大(dà)'], 0),
    Q('月球(yuè qiú)上(shang)的(de)小(xiǎo)家伙(jiā huo)有(yǒu)几(jǐ)只(zhī)眼睛(yǎn jing)？', ['三(sān)只(zhī)', '一(yì)只(zhī)', '两(liǎng)只(zhī)'], 0),
    Q('小雨(xiǎo yǔ)给(gěi)叮叮(dīng ding)吃(chī)了(le)什么(shén me)？', ['星星(xīng xing)形(xíng)的(de)饼干(bǐng gān)', '一(yí)个(gè)苹果(píng guǒ)', '一(yì)块(kuài)面包(miàn bāo)'], 0),
    Q('叮叮(dīng ding)为什么(wèi shén me)会(huì)很(hěn)高兴(gāo xìng)？', ['它(tā)一(yí)个(gè)人(rén)住(zhù)了(le)很(hěn)久(jiǔ)，终于(zhōng yú)有(yǒu)了(le)朋友(péng you)', '它(tā)想(xiǎng)去(qù)地球(dì qiú)', '它(tā)得(dé)到(dào)了(le)一(yì)辆(liàng)飞船(fēi chuán)'], 0),
    Q('小雨(xiǎo yǔ)从(cóng)太空(tài kōng)看(kàn)到(dào)地球(dì qiú)以后(yǐ hòu)，心里(xīn li)想(xiǎng)什么(shén me)？', ['要(yào)好好(hǎo hǎo)爱护(ài hù)我们(wǒ men)的(de)家(jiā)', '地球(dì qiú)太(tài)小(xiǎo)了(le)', '再(zài)也(yě)不(bù)想(xiǎng)回家(huí jiā)了(le)'], 0),
  ],
};
