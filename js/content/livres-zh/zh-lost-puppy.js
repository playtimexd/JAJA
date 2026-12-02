// zh-lost-puppy — 迷路的小狗 (level 3). Pictures: ./art/zh-lost-puppy.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-lost-puppy.js';

export const book = {
  id: 'zh-lost-puppy',
  title: '迷路的小狗',
  titleZh: Z('迷路(mí lù)的(de)小狗(xiǎo gǒu)'),
  emoji: '🐶',
  level: 3,
  minutes: 8,
  cover: pics[0],
  pages: [
    P(pics[1], '星期天(xīng qī tiān)的(de)下午(xià wǔ)，阳光(yáng guāng)暖洋洋(nuǎn yáng yáng)的(de)，小雨(xiǎo yǔ)和(hé)弟弟(dì di)在(zài)公园(gōng yuán)里(li)玩(wán)皮球(pí qiú)。公园(gōng yuán)里(li)有(yǒu)散步(sàn bù)的(de)老人(lǎo rén)，也(yě)有(yǒu)骑车(qí chē)的(de)小朋友(xiǎo péng you)，热闹(rè nao)极了(jí le)。皮球(pí qiú)忽然(hū rán)滚(gǔn)进(jìn)了(le)草丛(cǎo cóng)，弟弟(dì di)跑(pǎo)去(qù)捡(jiǎn)，一(yí)下子(xià zi)大叫(dà jiào)起来(qǐ lai)：“姐姐(jiě jie)，快(kuài)来(lái)看(kàn)！”'),
    P(pics[2], '草丛(cǎo cóng)里(li)缩(suō)着(zhe)一(yì)只(zhī)小狗(xiǎo gǒu)，毛(máo)湿漉漉(shī lù lù)的(de)，身上(shēn shang)沾(zhān)满(mǎn)了(le)泥巴(ní ba)。它(tā)的(de)脖子(bó zi)上(shang)挂(guà)着(zhe)一(yí)个(gè)红色(hóng sè)的(de)小(xiǎo)项圈(xiàng quān)，可是(kě shì)项圈(xiàng quān)上(shang)没有(méi yǒu)名字(míng zi)。小狗(xiǎo gǒu)看(kàn)见(jiàn)他们(tā men)，害怕(hài pà)得(de)发抖(fā dǒu)，用(yòng)湿湿(shī shī)的(de)黑眼睛(hēi yǎn jing)望(wàng)着(zhe)他们(tā men)。'),
    P(pics[3], '小雨(xiǎo yǔ)慢慢(màn màn)地(de)蹲(dūn)下来(xià lai)，轻声(qīng shēng)说(shuō)：“别(bié)怕(pà)，我们(wǒ men)不(bú)会(huì)伤害(shāng hài)你(nǐ)。”她(tā)伸出(shēn chū)手(shǒu)，让(ràng)小狗(xiǎo gǒu)闻(wén)了(le)闻(wén)。过(guò)了(le)一会儿(yí huì er)，小狗(xiǎo gǒu)终于(zhōng yú)走(zǒu)了(le)出来(chū lai)，用(yòng)舌头(shé tou)舔(tiǎn)了(le)舔(tiǎn)她(tā)的(de)手心(shǒu xīn)，尾巴(wěi ba)也(yě)轻轻(qīng qīng)地(de)摇(yáo)了(le)起来(qǐ lai)，好像(hǎo xiàng)在(zài)说(shuō)谢谢(xiè xie)。'),
    P(pics[4], '“它(tā)一定(yí dìng)是(shì)迷路(mí lù)了(le)。”弟弟(dì di)着急(zháo jí)地(de)说(shuō)，“它(tā)的(de)主人(zhǔ rén)一定(yí dìng)在(zài)到处(dào chù)找(zhǎo)它(tā)！”小雨(xiǎo yǔ)点点头(diǎn diǎn tóu)，从(cóng)书包(shū bāo)里(li)拿出(ná chū)了(le)半块(bàn kuài)面包(miàn bāo)，掰(bāi)成(chéng)小(xiǎo)块(kuài)喂(wèi)给(gěi)它(tā)。小狗(xiǎo gǒu)吃得(chī de)又(yòu)快(kuài)又(yòu)香(xiāng)，肚子(dù zi)咕咕(gū gū)地(de)叫(jiào)，一看(yí kàn)就(jiù)是(shì)饿坏(è huài)了(le)。'),
    P(pics[5], '他们(tā men)用(yòng)外套(wài tào)把(bǎ)小狗(xiǎo gǒu)裹(guǒ)了(le)起来(qǐ lai)，先(xiān)去(qù)问(wèn)公园(gōng yuán)里(li)的(de)人(rén)：“请问(qǐng wèn)这(zhè)是(shì)您(nín)的(de)小狗(xiǎo gǒu)吗(ma)？”卖(mài)冰棍(bīng gùn)的(de)叔叔(shū shu)摇摇头(yáo yáo tóu)，遛狗(liù gǒu)的(de)阿姨(ā yí)也(yě)摇摇头(yáo yáo tóu)。大家(dà jiā)都(dōu)说(shuō)：“我们(wǒ men)从来(cóng lái)没有(méi yǒu)见过(jiàn guo)这(zhè)只(zhī)小狗(xiǎo gǒu)。”小雨(xiǎo yǔ)心里(xīn li)有点(yǒu diǎn)着急(zháo jí)。'),
    P(pics[6], '天(tiān)渐渐(jiàn jiàn)黑(hēi)了(le)，公园(gōng yuán)里(li)的(de)人(rén)越来越(yuè lái yuè)少(shǎo)。小雨(xiǎo yǔ)有点(yǒu diǎn)发愁(fā chóu)：“要是(yào shi)找(zhǎo)不到(bú dào)主人(zhǔ rén)，怎么办(zěn me bàn)呢(ne)？”爸爸(bà ba)来(lái)接(jiē)他们(tā men)了(le)，小狗(xiǎo gǒu)靠(kào)在(zài)她(tā)的(de)腿(tuǐ)边(biān)，一(yí)动(dòng)也(yě)不(bú)动(dòng)。他(tā)看(kàn)了(le)看(kàn)小狗(xiǎo gǒu)，笑(xiào)着(zhe)说(shuō)：“我们(wǒ men)先(xiān)带(dài)它(tā)回家(huí jiā)洗(xǐ)个(gè)澡(zǎo)，再(zài)想(xiǎng)办法(bàn fǎ)。”'),
    P(pics[7], '洗(xǐ)完(wán)澡(zǎo)，小狗(xiǎo gǒu)变(biàn)成(chéng)了(le)一(yì)只(zhī)雪白(xuě bái)的(de)小狗(xiǎo gǒu)，只有(zhǐ yǒu)耳朵(ěr duo)是(shì)棕色(zōng sè)的(de)。弟弟(dì di)给(gěi)它(tā)起(qǐ)了(le)一(yí)个(gè)名字(míng zi)，叫(jiào)“豆豆(dòu dou)”。小雨(xiǎo yǔ)和(hé)弟弟(dì di)一起(yì qǐ)动手(dòng shǒu)做(zuò)了(le)一(yì)张(zhāng)寻狗(xún gǒu)启事(qǐ shì)，画(huà)上(shàng)了(le)豆豆(dòu dou)的(de)样子(yàng zi)，还(hái)写(xiě)上(shàng)了(le)爸爸(bà ba)的(de)电话(diàn huà)号码(hào mǎ)。'),
    P(pics[8], '第二天(dì èr tiān)一早(yì zǎo)，他们(tā men)把(bǎ)启事(qǐ shì)贴(tiē)在(zài)公园(gōng yuán)门口(mén kǒu)的(de)树(shù)上(shang)和(hé)小区(xiǎo qū)的(de)告示栏(gào shì lán)里(li)。豆豆(dòu dou)坐(zuò)在(zài)小雨(xiǎo yǔ)脚边(jiǎo biān)，乖乖(guāi guāi)地(de)等(děng)着(zhe)。弟弟(dì di)数(shǔ)了(le)数(shǔ)，一共(yí gòng)贴(tiē)了(le)八(bā)张(zhāng)，他(tā)拍拍手(pāi pāi shǒu)说(shuō)：“这(zhè)下(xià)主人(zhǔ rén)一定(yí dìng)能(néng)看(kàn)见(jiàn)了(le)！”'),
    P(pics[9], '下午(xià wǔ)，爸爸(bà ba)的(de)手机(shǒu jī)响(xiǎng)了(le)。电话(diàn huà)那(nà)头(tóu)是(shì)一(yí)位(wèi)老奶奶(lǎo nǎi nai)，她(tā)的(de)声音(shēng yīn)在(zài)发抖(fā dǒu)：“请问(qǐng wèn)……你们(nǐ men)是(shì)不是(bú shì)捡(jiǎn)到(dào)了(le)一(yì)只(zhī)耳朵(ěr duo)是(shì)棕色(zōng sè)的(de)小狗(xiǎo gǒu)？那(nà)是(shì)我(wǒ)的(de)豆豆(dòu dou)！昨天(zuó tiān)我(wǒ)带(dài)它(tā)散步(sàn bù)，它(tā)被(bèi)一(yí)阵(zhèn)大(dà)风(fēng)吓跑(xià pǎo)了(le)。”'),
    P(pics[10], '不(bù)一会儿(yí huì er)，一(yí)位(wèi)白发(bái fà)老奶奶(lǎo nǎi nai)就(jiù)匆匆(cōng cōng)地(de)赶(gǎn)来(lái)了(le)。豆豆(dòu dou)一(yí)看见(kàn jiàn)她(tā)，就(jiù)飞快(fēi kuài)地(de)扑(pū)了(le)过去(guò qu)，高兴(gāo xìng)得(de)汪汪(wāng wāng)直(zhí)叫(jiào)。老奶奶(lǎo nǎi nai)抱(bào)着(zhe)豆豆(dòu dou)，眼睛(yǎn jing)红(hóng)了(le)，她(tā)一(yí)遍(biàn)又(yòu)一(yí)遍(biàn)地(de)说(shuō)：“谢谢(xiè xie)你们(nǐ men)，你们(nǐ men)真(zhēn)是(shì)好(hǎo)孩子(hái zi)！”'),
    P(pics[11], '老奶奶(lǎo nǎi nai)从(cóng)包(bāo)里(li)拿出(ná chū)一(yí)袋(dài)自己(zì jǐ)烤(kǎo)的(de)饼干(bǐng gān)，塞(sāi)到(dào)小雨(xiǎo yǔ)和(hé)弟弟(dì di)的(de)手里(shǒu li)。豆豆(dòu dou)在(zài)她(tā)怀里(huái li)，回过(huí guò)头(tóu)来(lái)，依依不舍(yī yī bù shě)地(de)看(kàn)了(le)他们(tā men)好(hǎo)几(jǐ)眼(yǎn)。小雨(xiǎo yǔ)挥(huī)着(zhe)手(shǒu)说(shuō)：“再见(zài jiàn)，豆豆(dòu dou)！”夕阳(xī yáng)下(xià)，她(tā)的(de)心里(xīn li)暖暖(nuǎn nuǎn)的(de)，原来(yuán lái)帮助(bāng zhù)别人(bié ren)，自己(zì jǐ)也(yě)会(huì)这么(zhè me)快乐(kuài lè)。'),
  ],
  words: [
    W('迷路(mí lù)', '不(bù)知道(zhī dào)路(lù)在(zài)哪里(nǎ li)，找(zhǎo)不到(bú dào)回家(huí jiā)的(de)路(lù)。', '🧭'),
    W('项圈(xiàng quān)', '戴(dài)在(zài)小狗(xiǎo gǒu)脖子(bó zi)上(shang)的(de)圈(quān)。', '🔴'),
    W('主人(zhǔ rén)', '养(yǎng)小狗(xiǎo gǒu)、照顾(zhào gù)它(tā)的(de)人(rén)。', '🧑'),
    W('启事(qǐ shì)', '贴(tiē)在(zài)外面(wài mian)，告诉(gào su)大家(dà jiā)一(yí)件(jiàn)事(shì)的(de)纸(zhǐ)。', '📄'),
    W('发抖(fā dǒu)', '因为(yīn wèi)冷(lěng)或者(huò zhě)害怕(hài pà)，身体(shēn tǐ)一(yì)直(zhí)在(zài)动(dòng)。', '🥶'),
    W('散步(sàn bù)', '慢慢(màn màn)地(de)走(zǒu)一(yì)走(zǒu)。', '🚶'),
    W('依依不舍(yī yī bù shě)', '很(hěn)不想(bù xiǎng)离开(lí kāi)。', '🥹'),
    W('帮助(bāng zhù)', '在(zài)别人(bié ren)需要(xū yào)的(de)时候(shí hou)，帮(bāng)他(tā)做(zuò)事(shì)。', '🤝'),
  ],
  quiz: [
    Q('弟弟(dì di)在(zài)哪里(nǎ li)发现(fā xiàn)了(le)小狗(xiǎo gǒu)？', ['公园(gōng yuán)的(de)草丛(cǎo cóng)里(li)', '学校(xué xiào)门口(mén kǒu)', '家里(jiā li)'], 0),
    Q('小狗(xiǎo gǒu)的(de)脖子(bó zi)上(shang)戴(dài)着(zhe)什么(shén me)？', ['红色(hóng sè)的(de)项圈(xiàng quān)', '蓝色(lán sè)的(de)围巾(wéi jīn)', '黄色(huáng sè)的(de)铃铛(líng dang)'], 0),
    Q('小雨(xiǎo yǔ)用(yòng)什么(shén me)喂(wèi)小狗(xiǎo gǒu)？', ['面包(miàn bāo)', '牛奶(niú nǎi)', '骨头(gǔ tou)'], 0),
    Q('公园(gōng yuán)里(li)的(de)人(rén)认识(rèn shi)这(zhè)只(zhī)小狗(xiǎo gǒu)吗(ma)？', ['谁(shuí)也(yě)不(bú)认识(rèn shi)', '卖(mài)冰棍(bīng gùn)的(de)叔叔(shū shu)认识(rèn shi)', '遛狗(liù gǒu)的(de)阿姨(ā yí)认识(rèn shi)'], 0),
    Q('弟弟(dì di)给(gěi)小狗(xiǎo gǒu)起(qǐ)了(le)什么(shén me)名字(míng zi)？', ['豆豆(dòu dou)', '球球(qiú qiu)', '毛毛(máo mao)'], 0),
    Q('老奶奶(lǎo nǎi nai)怎么(zěn me)知道(zhī dào)小狗(xiǎo gǒu)在(zài)他们(tā men)那里(nà li)？', ['她(tā)看(kàn)到(dào)了(le)启事(qǐ shì)', '小狗(xiǎo gǒu)自己(zì jǐ)跑(pǎo)回(huí)去(qù)了(le)', '警察(jǐng chá)告诉(gào su)她(tā)的(de)'], 0),
    Q('小雨(xiǎo yǔ)最后(zuì hòu)明白(míng bai)了(le)什么(shén me)？', ['帮助(bāng zhù)别人(bié ren)，自己(zì jǐ)也(yě)很(hěn)快乐(kuài lè)', '小狗(xiǎo gǒu)不(bù)能(néng)摸(mō)', '公园(gōng yuán)里(li)不(bù)能(néng)玩(wán)球(qiú)'], 0),
  ],
};
