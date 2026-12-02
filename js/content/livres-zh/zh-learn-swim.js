// zh-learn-swim — 小雨学游泳 (level 3). Pictures: ./art/zh-learn-swim.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-learn-swim.js';

export const book = {
  id: 'zh-learn-swim',
  title: '小雨学游泳',
  titleZh: Z('小雨(xiǎo yǔ)学(xué)游泳(yóu yǒng)'),
  emoji: '🏊',
  level: 3,
  minutes: 8,
  cover: pics[0],
  pages: [
    P(pics[1], '夏天(xià tiān)到(dào)了(le)，天气(tiān qì)热(rè)得(de)像(xiàng)一(yí)个(gè)大(dà)蒸笼(zhēng lóng)。小雨(xiǎo yǔ)的(de)好朋友(hǎo péng you)小美(xiǎo měi)和(hé)小刚(xiǎo gāng)都(dōu)会(huì)游泳(yóu yǒng)，他们(tā men)每(měi)个(gè)星期六(xīng qī liù)都(dōu)去(qù)社区(shè qū)游泳池(yóu yǒng chí)玩(wán)。小雨(xiǎo yǔ)只(zhǐ)能(néng)坐(zuò)在(zài)岸(àn)上(shang)看(kàn)，心里(xīn li)又(yòu)羡慕(xiàn mù)又(yòu)难过(nán guò)，因为(yīn wèi)她(tā)还(hái)不(bú)会(huì)游泳(yóu yǒng)。她(tā)好(hǎo)想(xiǎng)也(yě)跳(tiào)进(jìn)水(shuǐ)里(li)。'),
    P(pics[2], '爸爸(bà ba)笑(xiào)着(zhe)说(shuō)：“别(bié)怕(pà)，爸爸(bà ba)教(jiāo)你(nǐ)。”下(xià)个(gè)星期六(xīng qī liù)，小雨(xiǎo yǔ)穿(chuān)上(shàng)红色(hóng sè)的(de)游泳衣(yóu yǒng yī)，戴(dài)上(shàng)蓝色(lán sè)的(de)泳镜(yǒng jìng)，跟着(gēn zhe)爸爸(bà ba)来(lái)到(dào)了(le)游泳池(yóu yǒng chí)。里面(lǐ mian)到处(dào chù)都(dōu)是(shì)欢笑声(huān xiào shēng)。池水(chí shuǐ)蓝蓝(lán lán)的(de)，闪(shǎn)着(zhe)亮光(liàng guāng)，小雨(xiǎo yǔ)有点(yǒu diǎn)紧张(jǐn zhāng)，心(xīn)怦怦(pēng pēng)地(de)跳(tiào)。'),
    P(pics[3], '池边(chí biān)的(de)地砖(dì zhuān)被(bèi)太阳(tài yáng)晒(shài)得(de)暖暖(nuǎn nuǎn)的(de)。爸爸(bà ba)让(ràng)她(tā)先(xiān)坐(zuò)在(zài)池边(chí biān)，把(bǎ)脚(jiǎo)放(fàng)进(jìn)水(shuǐ)里(li)。“水(shuǐ)好(hǎo)凉(liáng)！”小雨(xiǎo yǔ)缩(suō)了(le)缩(suō)脚(jiǎo)，又(yòu)轻轻(qīng qīng)地(de)伸(shēn)了(le)进去(jìn qu)。爸爸(bà ba)说(shuō)：“慢慢(màn màn)来(lái)，先(xiān)让(ràng)身体(shēn tǐ)认识(rèn shi)一下(yí xià)水(shuǐ)，就(jiù)不(bú)会(huì)害怕(hài pà)了(le)。”小雨(xiǎo yǔ)点点头(diǎn diǎn tóu)，决定(jué dìng)再(zài)往(wǎng)前(qián)走(zǒu)一(yì)点(diǎn)。'),
    P(pics[4], '他们(tā men)慢慢(màn màn)走(zǒu)下(xià)台阶(tái jiē)，水(shuǐ)一点(yì diǎn)一点(yì diǎn)地(de)漫(màn)到(dào)小雨(xiǎo yǔ)的(de)肚子(dù zi)上(shang)。爸爸(bà ba)拉(lā)着(zhe)她(tā)的(de)两(liǎng)只(zhī)手(shǒu)，教(jiāo)她(tā)吸(xī)一(yì)口气(kǒu qì)，把(bǎ)脸(liǎn)埋(mái)进(jìn)水(shuǐ)里(li)，再(zài)慢慢(màn màn)地(de)吹(chuī)泡泡(pào pao)。小雨(xiǎo yǔ)吹(chuī)出(chū)了(le)一(yí)串(chuàn)大(dà)泡泡(pào pao)，自己(zì jǐ)先(xiān)笑(xiào)了(le)起来(qǐ lai)。'),
    P(pics[5], '接着(jiē zhe)，爸爸(bà ba)给(gěi)她(tā)一(yí)块(kuài)黄色(huáng sè)的(de)浮板(fú bǎn)，让(ràng)她(tā)抱(bào)着(zhe)，用(yòng)脚(jiǎo)一下(yí xià)一下(yí xià)地(de)打水(dǎ shuǐ)。可是(kě shì)小雨(xiǎo yǔ)的(de)腿(tuǐ)不(bù)听话(tīng huà)，一会儿(yí huì er)往(wǎng)左(zuǒ)歪(wāi)，一会儿(yí huì er)往(wǎng)右(yòu)歪(wāi)，还(hái)喝(hē)了(le)好(hǎo)几(jǐ)口(kǒu)水(shuǐ)，呛得(qiàng de)直(zhí)咳嗽(ké sou)。爸爸(bà ba)在(zài)一旁(yì páng)不停(bù tíng)地(de)鼓励(gǔ lì)她(tā)：“加油(jiā yóu)！”'),
    P(pics[6], '小雨(xiǎo yǔ)爬(pá)上(shàng)岸(àn)，难过(nán guò)地(de)说(shuō)：“我(wǒ)是(shì)不是(bú shì)太(tài)笨(bèn)了(le)？小美(xiǎo měi)一(yí)下子(xià zi)就(jiù)学会(xué huì)了(le)。”她(tā)低(dī)着(zhe)头(tóu)，眼圈(yǎn quān)红红(hóng hóng)的(de)。爸爸(bà ba)擦(cā)了(le)擦(cā)她(tā)脸(liǎn)上(shang)的(de)水(shuǐ)，说(shuō)：“你(nǐ)不(bú)笨(bèn)，每(měi)个(gè)人(rén)学(xué)得(de)快(kuài)慢(màn)不(bù)一样(yí yàng)。爸爸(bà ba)小时候(xiǎo shí hou)学(xué)了(le)整整(zhěng zhěng)一(yí)个(gè)夏天(xià tiān)呢(ne)。”'),
    P(pics[7], '弟弟(dì di)也(yě)来(lái)了(le)，他(tā)套(tào)着(zhe)黄色(huáng sè)的(de)小(xiǎo)鸭子(yā zi)泳圈(yǒng quān)，在(zài)水(shuǐ)里(li)扑腾(pū teng)得(de)水花(shuǐ huā)四溅(sì jiàn)，大声(dà shēng)喊(hǎn)：“姐姐(jiě jie)，你(nǐ)看(kàn)，我(wǒ)会(huì)游(yóu)！”小雨(xiǎo yǔ)看(kàn)着(zhe)弟弟(dì di)的(de)傻(shǎ)样子(yàng zi)，忍不住(rěn bu zhù)笑(xiào)了(le)。她(tā)想(xiǎng)：“弟弟(dì di)都(dōu)不(bú)怕(pà)，我(wǒ)也(yě)要(yào)再(zài)试(shì)一(yí)次(cì)！”她(tā)握紧(wò jǐn)了(le)小(xiǎo)拳头(quán tou)。'),
    P(pics[8], '这(zhè)一(yí)次(cì)，爸爸(bà ba)松开(sōng kāi)了(le)一(yì)只(zhī)手(shǒu)，又(yòu)松开(sōng kāi)了(le)另(lìng)一(yì)只(zhī)手(shǒu)，只(zhǐ)用(yòng)手(shǒu)托(tuō)着(zhe)小雨(xiǎo yǔ)的(de)肚子(dù zi)。“放松(fàng sōng)，肚子(dù zi)挺(tǐng)起来(qǐ lai)，身体(shēn tǐ)就(jiù)会(huì)浮(fú)在(zài)水(shuǐ)上(shang)。”小雨(xiǎo yǔ)深深(shēn shēn)地(de)吸(xī)了(le)一(yì)口气(kǒu qì)，身体(shēn tǐ)真(zhēn)的(de)轻轻(qīng qīng)地(de)浮(fú)了(le)起来(qǐ lai)，像(xiàng)一(yí)片(piàn)小(xiǎo)树叶(shù yè)！'),
    P(pics[9], '“我(wǒ)浮(fú)起来(qǐ lai)了(le)！爸爸(bà ba)，我(wǒ)浮(fú)起来(qǐ lai)了(le)！”小雨(xiǎo yǔ)高兴(gāo xìng)得(de)大叫(dà jiào)。她(tā)试着(shì zhe)蹬(dēng)蹬(dēng)腿(tuǐ)，划(huá)划(huá)手(shǒu)，竟然(jìng rán)向(xiàng)前(qián)游(yóu)出(chū)了(le)三(sān)米(mǐ)！小美(xiǎo měi)和(hé)小刚(xiǎo gāng)在(zài)池边(chí biān)拍(pāi)着(zhe)手(shǒu)为(wèi)她(tā)欢呼(huān hū)，连(lián)弟弟(dì di)也(yě)忘(wàng)了(le)玩(wán)泳圈(yǒng quān)，睁大(zhēng dà)了(le)眼睛(yǎn jing)。她(tā)觉得(jué de)自己(zì jǐ)像(xiàng)一(yì)条(tiáo)小(xiǎo)鱼(yú)。'),
    P(pics[10], '又(yòu)过(guò)了(le)几(jǐ)个(gè)星期(xīng qī)，小雨(xiǎo yǔ)终于(zhōng yú)学会(xué huì)了(le)自己(zì jǐ)游(yóu)一(yí)个(gè)来回(lái huí)。上岸(shàng àn)以后(yǐ hòu)，爸爸(bà ba)给(gěi)她(tā)裹(guǒ)上(shàng)了(le)大(dà)毛巾(máo jīn)，说(shuō)：“你(nǐ)看(kàn)，只要(zhǐ yào)不(bú)放弃(fàng qì)，再(zài)难(nán)的(de)事(shì)也(yě)能(néng)做(zuò)到(dào)。”小雨(xiǎo yǔ)抬(tái)头(tóu)看(kàn)着(zhe)蓝蓝(lán lán)的(de)天(tiān)，心里(xīn li)像(xiàng)喝(hē)了(le)冰(bīng)汽水(qì shuǐ)一样(yí yàng)甜(tián)。'),
  ],
  words: [
    W('游泳池(yóu yǒng chí)', '可以(kě yǐ)在(zài)里面(lǐ mian)游泳(yóu yǒng)的(de)大(dà)水池(shuǐ chí)。', '🏊'),
    W('泳镜(yǒng jìng)', '游泳(yóu yǒng)的(de)时候(shí hou)戴(dài)在(zài)眼睛(yǎn jing)上(shang)的(de)眼镜(yǎn jìng)。', '🥽'),
    W('浮板(fú bǎn)', '游泳(yóu yǒng)时(shí)抱(bào)着(zhe)的(de)板子(bǎn zi)，不会(bú huì)沉(chén)下去(xià qu)。', '🟨'),
    W('泳圈(yǒng quān)', '套(tào)在(zài)身上(shēn shang)的(de)圆(yuán)圈(quān)，能(néng)让(ràng)人(rén)浮(fú)在(zài)水(shuǐ)上(shang)。', '🛟'),
    W('羡慕(xiàn mù)', '看(kàn)见(jiàn)别人(bié ren)会(huì)做(zuò)，自己(zì jǐ)也(yě)很(hěn)想(xiǎng)会(huì)。', '🥺'),
    W('放松(fàng sōng)', '不(bù)紧张(jǐn zhāng)，让(ràng)身体(shēn tǐ)软(ruǎn)下来(xià lai)。', '😌'),
    W('放弃(fàng qì)', '不(bù)再(zài)坚持(jiān chí)，不(bù)做(zuò)了(le)。', '🏳️'),
    W('欢呼(huān hū)', '高兴(gāo xìng)地(de)大声(dà shēng)喊(hǎn)。', '🙌'),
  ],
  quiz: [
    Q('小雨(xiǎo yǔ)一(yì)开始(kāi shǐ)为什么(wèi shén me)只(zhǐ)能(néng)坐(zuò)在(zài)岸(àn)上(shang)？', ['她(tā)还(hái)不(bú)会(huì)游泳(yóu yǒng)', '她(tā)不(bù)喜欢(xǐ huan)水(shuǐ)', '游泳池(yóu yǒng chí)关门(guān mén)了(le)'], 0),
    Q('爸爸(bà ba)先(xiān)让(ràng)小雨(xiǎo yǔ)做(zuò)什么(shén me)？', ['把(bǎ)脚(jiǎo)放(fàng)进(jìn)水(shuǐ)里(li)', '跳(tiào)进(jìn)水(shuǐ)里(li)', '去(qù)游(yóu)三(sān)米(mǐ)'], 0),
    Q('小雨(xiǎo yǔ)抱(bào)着(zhe)什么(shén me)打水(dǎ shuǐ)？', ['黄色(huáng sè)的(de)浮板(fú bǎn)', '红色(hóng sè)的(de)皮球(pí qiú)', '小(xiǎo)鸭子(yā zi)泳圈(yǒng quān)'], 0),
    Q('小雨(xiǎo yǔ)觉得(jué de)自己(zì jǐ)笨(bèn)的(de)时候(shí hou)，爸爸(bà ba)怎么(zěn me)说(shuō)？', ['每(měi)个(gè)人(rén)学(xué)得(de)快(kuài)慢(màn)不(bù)一样(yí yàng)', '你(nǐ)就(jiù)是(shì)很(hěn)笨(bèn)', '我们(wǒ men)回家(huí jiā)吧(ba)'], 0),
    Q('谁(shuí)的(de)傻样子(shǎ yàng zi)让(ràng)小雨(xiǎo yǔ)忍不住(rěn bu zhù)笑(xiào)了(le)？', ['弟弟(dì di)', '小美(xiǎo měi)', '小刚(xiǎo gāng)'], 0),
    Q('爸爸(bà ba)说(shuō)，怎么(zěn me)才(cái)能(néng)浮(fú)在(zài)水(shuǐ)上(shang)？', ['放松(fàng sōng)，肚子(dù zi)挺(tǐng)起来(qǐ lai)', '用力(yòng lì)地(de)乱(luàn)踢(tī)', '闭(bì)上(shàng)眼睛(yǎn jing)不(bù)动(dòng)'], 0),
    Q('这(zhè)个(gè)故事(gù shi)告诉(gào su)我们(wǒ men)什么(shén me)？', ['不(bú)放弃(fàng qì)，慢慢(màn màn)就(jiù)能(néng)学会(xué huì)', '游泳(yóu yǒng)很(hěn)容易(róng yì)', '只(zhǐ)有(yǒu)大人(dà rén)才(cái)能(néng)学会(xué huì)'], 0),
  ],
};
