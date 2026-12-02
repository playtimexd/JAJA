// zh-rainbow — 彩虹 (level 1). Pictures: ./art/zh-rainbow.js
import { P, Z, W, Q } from './art/kit.js';
import { pics } from './art/zh-rainbow.js';

export const book = {
  id: 'zh-rainbow',
  title: '彩虹',
  titleZh: Z('彩虹(cǎi hóng)'),
  emoji: '🌈',
  level: 1,
  minutes: 3,
  cover: pics[0],
  pages: [
    P(pics[1], '今天(jīn tiān)下(xià)大雨(dà yǔ)了(le)。小雨(xiǎo yǔ)和(hé)弟弟(dì di)趴(pā)在(zài)窗边(chuāng biān)，看着(kàn zhe)雨点(yǔ diǎn)落下来(luò xià lái)。'),
    P(pics[2], '弟弟(dì di)说(shuō)：“姐姐(jiě jie)，我(wǒ)想(xiǎng)去(qù)公园(gōng yuán)玩(wán)。”小雨(xiǎo yǔ)说(shuō)：“下雨(xià yǔ)了(le)，我们(wǒ men)去(qù)不了(bu liǎo)。”'),
    P(pics[3], '弟弟(dì di)很(hěn)不(bù)高兴(gāo xìng)，嘴巴(zuǐ ba)撅(juē)得(de)高高(gāo gāo)的(de)。小雨(xiǎo yǔ)拍拍(pāi pai)他(tā)说(shuō)：“我们(wǒ men)一起(yì qǐ)等(děng)雨(yǔ)停(tíng)吧(ba)。”'),
    P(pics[4], '他们(tā men)等(děng)呀(ya)等(děng)。过(guò)了(le)好久(hǎo jiǔ)，雨(yǔ)变(biàn)小(xiǎo)了(le)，云(yún)里(li)露出(lòu chū)了(le)太阳(tài yáng)。'),
    P(pics[5], '“看(kàn)！”弟弟(dì di)大叫(dà jiào)，“天上(tiān shang)有(yǒu)一座(yí zuò)彩色(cǎi sè)的(de)大桥(dà qiáo)！”小雨(xiǎo yǔ)说(shuō)：“那(nà)是(shì)彩虹(cǎi hóng)！”'),
    P(pics[6], '彩虹(cǎi hóng)有(yǒu)好多(hǎo duō)颜色(yán sè)。最(zuì)外面(wài mian)是(shì)红色(hóng sè)，然后(rán hòu)是(shì)橙色(chéng sè)、黄色(huáng sè)。'),
    P(pics[7], '再(zài)往(wǎng)里(lǐ)是(shì)绿色(lǜ sè)、青色(qīng sè)、蓝色(lán sè)，最(zuì)里面(lǐ mian)是(shì)紫色(zǐ sè)。弟弟(dì di)数了数(shǔ le shǔ)：“一共(yí gòng)七(qī)种(zhǒng)颜色(yán sè)！”'),
    P(pics[8], '弟弟(dì di)问(wèn)：“彩虹(cǎi hóng)的(de)尽头(jìn tóu)有(yǒu)什么(shén me)？”小雨(xiǎo yǔ)想了想(xiǎng le xiǎng)说(shuō)：“也许(yě xǔ)有(yǒu)一大堆(yí dà duī)糖果(táng guǒ)！”'),
    P(pics[9], '他们(tā men)跑(pǎo)到(dào)院子(yuàn zi)里(li)。弟弟(dì di)踩(cǎi)了(le)一脚(yì jiǎo)水(shuǐ)，水花(shuǐ huā)溅(jiàn)得(de)到处(dào chù)都(dōu)是(shì)。可是(kě shì)，彩虹(cǎi hóng)慢慢(màn màn)变淡(biàn dàn)，不见(bú jiàn)了(le)。'),
    P(pics[10], '回家(huí jiā)后(hòu)，小雨(xiǎo yǔ)用(yòng)彩笔(cǎi bǐ)画(huà)了(le)一条(yì tiáo)大(dà)彩虹(cǎi hóng)。她(tā)说(shuō)：“这(zhè)样(yàng)，我们(wǒ men)就(jiù)有(yǒu)一(yì)道(dào)不会(bú huì)消失(xiāo shī)的(de)彩虹(cǎi hóng)了(le)。”'),
  ],
  words: [
    W('彩虹(cǎi hóng)', '雨(yǔ)后(hòu)天上(tiān shang)的(de)彩色(cǎi sè)大桥(dà qiáo)。', '🌈'),
    W('雨点(yǔ diǎn)', '一(yì)滴(dī)一(yì)滴(dī)落(luò)下来(xià lái)的(de)水(shuǐ)。', '💧'),
    W('太阳(tài yáng)', '白天(bái tiān)天上(tiān shang)又(yòu)圆(yuán)又(yòu)亮(liàng)的(de)大(dà)火球(huǒ qiú)。', '☀️'),
    W('颜色(yán sè)', '红(hóng)、黄(huáng)、蓝(lán)、绿(lǜ)都(dōu)是(shì)颜色(yán sè)。', '🎨'),
    W('尽头(jìn tóu)', '路(lù)或(huò)桥(qiáo)最(zuì)后(hòu)的(de)那(nà)一头(yì tóu)。', '🏁'),
    W('彩笔(cǎi bǐ)', '可以(kě yǐ)画(huà)出(chū)很(hěn)多(duō)颜色(yán sè)的(de)笔(bǐ)。', '🖍️'),
  ],
  quiz: [
    Q('今天(jīn tiān)天气(tiān qì)怎么样(zěn me yàng)？', ['下大雨(xià dà yǔ)', '下大雪(xià dà xuě)', '大晴天(dà qíng tiān)'], 0),
    Q('弟弟(dì di)想(xiǎng)去(qù)哪里(nǎ li)玩(wán)？', ['公园(gōng yuán)', '学校(xué xiào)', '商店(shāng diàn)'], 0),
    Q('雨(yǔ)变小(biàn xiǎo)以后(yǐ hòu)，天上(tiān shang)出来(chū lái)了(le)什么(shén me)？', ['太阳(tài yáng)', '月亮(yuè liang)', '星星(xīng xing)'], 0),
    Q('彩虹(cǎi hóng)最(zuì)外面(wài mian)是(shì)什么(shén me)颜色(yán sè)？', ['红色(hóng sè)', '紫色(zǐ sè)', '绿色(lǜ sè)'], 0),
    Q('彩虹(cǎi hóng)一共(yí gòng)有(yǒu)几(jǐ)种(zhǒng)颜色(yán sè)？', ['七种(qī zhǒng)', '三种(sān zhǒng)', '十种(shí zhǒng)'], 0),
    Q('回家(huí jiā)以后(yǐ hòu)，小雨(xiǎo yǔ)做(zuò)了(le)什么(shén me)？', ['画(huà)了(le)一条(yì tiáo)彩虹(cǎi hóng)', '睡觉(shuì jiào)了(le)', '去(qù)公园(gōng yuán)了(le)'], 0),
  ],
};
