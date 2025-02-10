'use client'
import { useState } from "react";
import * as persianTools from "@persian-tools/persian-tools";

export default function TakhminClient(){
    const [finalsTaraz, setFinalsTaraz] = useState(Array(21).fill(null).map(()=>({taraz:0, score:0})))
    const [konkourScores, setKonkourScores] = useState (Array(5).fill(null).map(()=>({score:0})))
    const [konkourAverage, setKonkourAverage] = useState(0)
    const [konkourTaraz, setKonkourTaraz] = useState(0)
    const [finalsAverageTaraz,setFinalsAverageTaraz] = useState({eleventh:0,
        average:0,
        twelfth:0
    })
    const [field, setField] = useState(0);
    const tarazList=[[ //تجربی
        //فارسی
        [0, 80, 166, 247, 333, 413, 499, 579, 665, 746, 832, 912, 998, 1078, 1164, 1250, 1330, 1416, 1497, 1583, 1663, 1749, 1829, 1915, 1996, 2082, 2162, 2248, 2328, 2414, 2495, 2580, 2661, 2747, 2827, 2913, 2999, 3079, 3165, 3246, 3332, 3412, 3498, 3578, 3664, 3745, 3830, 3911, 3997, 4077, 4163, 4244, 4329, 4410, 4496, 4582, 4662, 4775, 4946, 5011, 5129, 5209, 5311, 5494, 5515, 5756, 5901, 6261, 6448, 6690, 6921, 7210, 7420, 7806, 8138, 8557, 8852, 9453, 10241, 10928, 11481],
        //زیست
        [0, 66, 139, 212, 278, 351, 424, 490, 563, 629, 702, 774, 841, 913, 986, 1052, 1125, 1198, 1264, 1337, 1410, 1476, 1549, 1615, 1688, 1760, 1827, 1899, 1972, 2038, 2111, 2184, 2250, 2323, 2389, 2462, 2535, 2601, 2674, 2747, 2813, 2886, 2958, 3024, 3097, 3170, 3236, 3309, 3375, 3448, 3521, 3587, 3660, 3733, 3799, 3931, 3991, 4196, 4289, 4328, 4368, 4686, 4745, 4917, 4997, 5182, 5248, 5433, 5546, 5804, 5963, 6234, 6506, 6784, 7062, 7465, 7882, 8359, 8981, 9901, 10536],
        //دینی
        [0, 77, 148, 225, 302, 379, 457, 534, 604, 682, 759, 836, 914, 991, 1068, 1138, 1216, 1293, 1370, 1448, 1525, 1595, 1673, 1750, 1827, 1904, 1982, 2059, 2129, 2207, 2284, 2361, 2439, 2516, 2593, 2663, 2741, 2818, 2895, 2973, 3050, 3120, 3190, 3282, 3373, 3472, 3563, 3654, 3753, 3893, 4041, 4181, 4329, 4448, 4519, 4596, 4631, 4715, 4828, 4982, 5116, 5495, 5587, 5762, 5847, 6121, 6318, 6479, 6725, 6887, 7112, 7386, 7765, 8032, 8320, 8644, 9100, 9452, 10105, 10724, 11131],
        //شیمی
        [0, 72, 144, 225, 297, 369, 449, 522, 594, 674, 746, 819, 899, 971, 1043, 1124, 1196, 1268, 1348, 1421, 1493, 1573, 1645, 1717, 1790, 1870, 1942, 2014, 2095, 2167, 2239, 2319, 2392, 2464, 2544, 2616, 2689, 2769, 2841, 2913, 2994, 3066, 3138, 3218, 3291, 3363, 3443, 3515, 3587, 3668, 3740, 3812, 3892, 3965, 4037, 4109, 4165, 4334, 4382, 4406, 4430, 4567, 4719, 4960, 4984, 5128, 5233, 5281, 5377, 5594, 5634, 5947, 6124, 6396, 6693, 6998, 7343, 7713, 8266, 9021, 9807],
        //زبان
        [0, 69, 138, 206, 275, 344, 413, 482, 551, 619, 688, 757, 816, 885, 954, 1023, 1091, 1160, 1229, 1298, 1367, 1436, 1504, 1573, 1642, 1711, 1780, 1849, 1917, 1986, 2055, 2124, 2193, 2262, 2330, 2399, 2468, 2537, 2606, 2675, 2743, 2812, 2881, 2950, 3019, 3088, 3156, 3225, 3294, 3363, 3432, 3500, 3569, 3638, 3707, 3776, 3845, 3913, 3982, 4051, 4120, 4189, 4258, 4317, 4474, 4582, 4641, 4926, 5054, 5349, 5595, 5801, 5988, 6234, 6529, 6942, 7365, 8083, 8732, 9695, 10688],
        //ریاضی
        [0, 92, 185, 277, 370, 462, 555, 647, 740, 832, 925, 1017, 1121, 1214, 1306, 1399, 1491, 1584, 1676, 1769, 1861, 1954, 2046, 2139, 2231, 2324, 2428, 2520, 2613, 2705, 2798, 2890, 2983, 3075, 3168, 3260, 3353, 3445, 3538, 3642, 3734, 3827, 3919, 4012, 4104, 4197, 4289, 4382, 4474, 4566, 4659, 4751, 4844, 4948, 5040, 5133, 5225, 5318, 5410, 5503, 5595, 5688, 5827, 5988, 6046, 6139, 6254, 6428, 6555, 6751, 6971, 7133, 7399, 7618, 7769, 7988, 8127, 8520, 8890, 9399, 10231],
        //عربی
        [0, 77, 167, 244, 333, 410, 500, 590, 667, 756, 833, 923, 1000, 1090, 1179, 1256, 1346, 1423, 1513, 1590, 1679, 1769, 1846, 1936, 2013, 2103, 2179, 2269, 2346, 2436, 2526, 2603, 2692, 2769, 2859, 2936, 3026, 3115, 3192, 3282, 3359, 3449, 3526, 3615, 3705, 3782, 3872, 3949, 4038, 4115, 4205, 4282, 4397, 4513, 4641, 4756, 4872, 5000, 5115, 5231, 5295, 5449, 5462, 5590, 5718, 6000, 6218, 6333, 6462, 6564, 6705, 6885, 7090, 7346, 7500, 7795, 8167, 8526, 9090, 9526, 10449],
        //فیزیک
        [0, 103, 206, 308, 411, 514, 617, 720, 823, 925, 1028, 1131, 1234, 1337, 1440, 1555, 1658, 1761, 1864, 1967, 2069, 2172, 2275, 2378, 2481, 2584, 2686, 2789, 2892, 2995, 3098, 3226, 3368, 3509, 3535, 3573, 3599, 3638, 3702, 3753, 3817, 3882, 3997, 4100, 4216, 4319, 4409, 4422, 4486, 4550, 4614, 4640, 4679, 4717, 4756, 4871, 4974, 5064, 5154, 5244, 5334, 5476, 5527, 5540, 5591, 5771, 5925, 6067, 6170, 6350, 6452, 6722, 6864, 7069, 7237, 7519, 7699, 8162, 8625, 9216, 9807],
        //سلامت
        [0, 68, 169, 270, 372, 473, 541, 642, 743, 845, 912, 1014, 1115, 1216, 1318, 1385, 1486, 1588, 1689, 1791, 1858, 1959, 2061, 2162, 2230, 2331, 2432, 2534, 2635, 2703, 2804, 2905, 3007, 3074, 3176, 3277, 3378, 3480, 3547, 3649, 3750, 3851, 3919, 4020, 4122, 4223, 4324, 4392, 4493, 4730, 4865, 5000, 5034, 5405, 5507, 5709, 5912, 6047, 6216, 6453, 6689, 7095, 7264, 7601, 7703, 7939, 8108, 8378, 8649, 9020, 9088, 9527, 9730, 10000, 10203, 10507, 11149, 11791, 11892, 11993, 12027],
        //هویت
        [0, 45, 91, 182, 227, 273, 318, 409, 455, 500, 591, 636, 682, 773, 818, 864, 909, 1000, 1045, 1091, 1182, 1227, 1273, 1364, 1409, 1455, 1545, 1591, 1636, 1682, 1773, 1818, 1864, 1955, 2000, 2045, 2136, 2182, 2227, 2273, 2364, 2455, 2591, 2636, 2727, 2773, 2864, 3000, 3045, 3136, 3227, 3318, 3455, 3455, 3591, 3682, 3818, 4000, 4045, 4273, 4409, 4682, 4773, 4909, 5091, 5364, 5500, 5682, 5773, 6045, 6227, 6591, 6773, 7136, 7500, 7864, 8273, 8682, 9091, 9545, 10000],
        ],
        
        [ //ریاضی
        //فارسی
        [0, 91, 182, 274, 365, 456, 547, 638, 730, 821, 912, 1003, 1094, 1186, 1277, 1368, 1459, 1550, 1642, 1727, 1819, 1910, 2001, 2092, 2183, 2275, 2366, 2457, 2548, 2639, 2731, 2822, 2913, 3004, 3095, 3187, 3278, 3369, 3460, 3552, 3643, 3734, 3825, 3916, 4008, 4099, 4190, 4281, 4372, 4464, 4555, 4646, 4737, 4828, 4920, 5011, 5097, 5188, 5279, 5370, 5461, 5553, 5644, 5735, 5826, 6068, 6212, 6572, 6760, 7001, 7226, 7521, 7731, 8117, 8450, 8868, 9163, 9764, 10553, 11239, 11786],
        //دینی
        [0, 77, 155, 232, 302, 379, 457, 534, 611, 689, 766, 836, 914, 991, 1068, 1145, 1223, 1293, 1370, 1448, 1525, 1602, 1680, 1757, 1827, 1904, 1982, 2059, 2136, 2214, 2284, 2361, 2439, 2516, 2593, 2670, 2748, 2818, 2895, 2973, 3050, 3127, 3190, 3282, 3380, 3472, 3563, 3661, 3753, 3900, 4041, 4188, 4329, 4448, 4519, 4603, 4631, 4715, 4835, 4982, 5123, 5495, 5594, 5770, 5847, 6121, 6318, 6486, 6732, 6887, 7112, 7386, 7765, 8032, 8327, 8644, 9100, 9452, 10112, 10724, 11131],
        //شیمی
        [0, 96, 202, 298, 393, 489, 595, 691, 786, 893, 988, 1084, 1180, 1286, 1382, 1477, 1583, 1679, 1775, 1870, 1977, 2072, 2168, 2274, 2370, 2465, 2561, 2667, 2763, 2859, 2965, 3061, 3156, 3252, 3358, 3454, 3549, 3656, 3751, 3847, 3943, 4049, 4145, 4240, 4346, 4442, 4538, 4633, 4740, 4835, 4931, 5037, 5133, 5228, 5324, 5430, 5526, 5622, 5728, 5824, 5919, 6015, 6121, 6217, 6312, 6419, 6514, 6610, 6706, 6812, 6908, 7003, 7109, 7205, 7301, 7396, 7503, 7875, 8417, 9182, 10064],
        //فیزیک
        [0, 93, 186, 272, 365, 458, 551, 644, 730, 823, 916, 1009, 1102, 1187, 1280, 1373, 1466, 1559, 1645, 1738, 1831, 1924, 2017, 2103, 2196, 2289, 2382, 2475, 2561, 2654, 2747, 2840, 2933, 3019, 3112, 3205, 3298, 3391, 3476, 3569, 3662, 3755, 3848, 3934, 4027, 4120, 4213, 4306, 4392, 4485, 4578, 4671, 4764, 4850, 4943, 5036, 5129, 5222, 5308, 5401, 5494, 5587, 5680, 5765, 5858, 5951, 6044, 6137, 6223, 6316, 6409, 6502, 6595, 6681, 6860, 7132, 7325, 7783, 8240, 8841, 9428],
        //زبان
        [0, 69, 138, 206, 275, 344, 413, 482, 551, 619, 688, 757, 826, 895, 964, 1032, 1101, 1170, 1239, 1308, 1377, 1445, 1514, 1583, 1652, 1721, 1790, 1858, 1927, 1996, 2065, 2134, 2203, 2271, 2340, 2409, 2478, 2547, 2606, 2675, 2743, 2812, 2881, 2950, 3019, 3088, 3156, 3225, 3294, 3363, 3432, 3500, 3569, 3638, 3707, 3776, 3845, 3913, 3982, 4051, 4120, 4189, 4258, 4326, 4474, 4592, 4641, 4926, 5054, 5349, 5595, 5811, 5998, 6234, 6539, 6942, 7375, 8083, 8741, 9705, 10698],
        //حسابان
        [0, 132, 264, 396, 527, 659, 791, 923, 1055, 1197, 1329, 1460, 1592, 1724, 1856, 1988, 2120, 2252, 2383, 2515, 2647, 2779, 2911, 3043, 3174, 3316, 3448, 3580, 3712, 3844, 3976, 4108, 4239, 4371, 4503, 4635, 4767, 4899, 5030, 5162, 5294, 5426, 5568, 5700, 5832, 5963, 6095, 6227, 6359, 6491, 6623, 6755, 6886, 7018, 7150, 7282, 7414, 7546, 7688, 7819, 7951, 8083, 8215, 8347, 8479, 8611, 8742, 8874, 9006, 9138, 9270, 9402, 9533, 9665, 9797, 9939, 10071, 10203, 10335, 10467, 10598],
        //عربی
        [0, 90, 167, 256, 333, 423, 500, 590, 679, 756, 846, 923, 1013, 1090, 1179, 1256, 1346, 1436, 1513, 1603, 1679, 1769, 1846, 1936, 2026, 2103, 2192, 2269, 2359, 2436, 2526, 2615, 2692, 2782, 2859, 2949, 3026, 3115, 3192, 3282, 3372, 3449, 3538, 3615, 3705, 3782, 3872, 3962, 4038, 4128, 4205, 4295, 4397, 4526, 4641, 4756, 4885, 5000, 5115, 5244, 5295, 5449, 5462, 5590, 5718, 6013, 6231, 6333, 6474, 6577, 6718, 6897, 7103, 7359, 7500, 7808, 8167, 8538, 9090, 9538, 10449],
        //هندسه
        [0, 137, 258, 395, 533, 653, 790, 928, 1048, 1186, 1323, 1443, 1581, 1701, 1838, 1976, 2096, 2234, 2371, 2491, 2629, 2766, 2887, 3024, 3162, 3282, 3419, 3557, 3677, 3814, 3952, 4072, 4210, 4347, 4467, 4605, 4725, 4863, 5000, 5120, 5258, 5395, 5515, 5653, 5790, 5911, 6048, 6186, 6306, 6443, 6581, 6701, 6838, 6976, 7096, 7234, 7354, 7491, 7629, 7749, 7887, 8024, 8144, 8282, 8419, 8540, 8677, 8814, 8935, 9072, 9210, 9330, 9467, 9605, 9725, 9863, 10000, 10120, 10258, 10378, 10515],
        //گسسته
        [0, 122, 264, 385, 507, 649, 771, 892, 1034, 1156, 1278, 1420, 1542, 1663, 1785, 1927, 2049, 2170, 2312, 2434, 2556, 2698, 2819, 2941, 3083, 3205, 3327, 3469, 3590, 3712, 3854, 3976, 4097, 4219, 4361, 4483, 4604, 4746, 4868, 4990, 5132, 5254, 5375, 5517, 5639, 5761, 5903, 6024, 6146, 6288, 6410, 6531, 6653, 6795, 6917, 7039, 7181, 7302, 7424, 7566, 7688, 7809, 7951, 8073, 8195, 8337, 8458, 8580, 8722, 8844, 8966, 9108, 9229, 9351, 9473, 9615, 9736, 9858, 10000, 10122, 10243],
        //سلامت
        [0, 101, 203, 270, 372, 473, 574, 642, 743, 845, 946, 1047, 1115, 1216, 1318, 1419, 1520, 1588, 1689, 1791, 1892, 1959, 2061, 2162, 2264, 2365, 2432, 2534, 2635, 2736, 2804, 2905, 3007, 3108, 3209, 3277, 3378, 3480, 3581, 3649, 3750, 3851, 3953, 4054, 4122, 4223, 4324, 4426, 4527, 4764, 4865, 5000, 5068, 5405, 5541, 5743, 5912, 6081, 6216, 6453, 6689, 7095, 7297, 7601, 7703, 7939, 8142, 8378, 8682, 9054, 9122, 9527, 9730, 10000, 10236, 10507, 11182, 11791, 11926, 12027, 12061],
        //هویت
        [0, 91, 182, 273, 364, 500, 591, 682, 773, 864, 955, 1045, 1136, 1227, 1318, 1455, 1545, 1636, 1727, 1818, 1909, 2000, 2091, 2182, 2273, 2409, 2500, 2591, 2682, 2773, 2864, 2955, 3045, 3136, 3227, 3364, 3455, 3545, 3636, 3727, 3818, 3909, 4045, 4136, 4182, 4273, 4318, 4455, 4500, 4636, 4727, 4818, 4909, 4955, 5045, 5136, 5273, 5455, 5500, 5727, 5864, 6136, 6227, 6364, 6591, 6818, 6955, 7136, 7273, 7500, 7727, 8045, 8227, 8591, 8955, 9318, 9727, 10182, 10591, 11000, 11455],
    ]];
    const konkourTarazList = [3700,4800,6100,7400,8500,9800,10500,11300,12300,13500,14800]
    /*const rankList = [
        [1,20,70,90,190,220,650,1400,3000,5900,9900,14500,22500,33000,46000,60000,85000,110000,139000,190000],
        [1,5,10,20,35,60,100,250,400,700,1000,2000,3500,5000,7500,10000,18000,25000,39000,44000],
    ]*/
    const lessons = [[
        {
            title:"فارسی 3",
            coefficient:11.09,
        },{
            title:"زیست 3",
            coefficient:11.45,
        },{
            title:"دینی 3",
            coefficient:8.47,
        },{
            title:"شیمی 3",
            coefficient:9.44,
        },{
            title:"زبان 3",
            coefficient:6.05,
        },{
            title:"ریاضی 3",
            coefficient:6.55,
        },{
            title:"عربی 3",
            coefficient:4.64,
        },{
            title:"فیزیک 3",
            coefficient:5.9,
        },{
            title:"سلامت",
            coefficient:1.76,
        },{
            title:"هویت",
            coefficient:1.31,
        },{
            title:"فارسی 2",
            coefficient:5.27,
        },{
            title:"زیست 2",
            coefficient:5.72,
        },{
            title:"دینی 2",
            coefficient:4.24,
        },{
            title:"شیمی 2",
            coefficient:4.72,
        },{
            title:"زبان 2",
            coefficient:2.94,
        },{
            title:"ریاضی 2",
            coefficient:1.97,
        },{
            title:"عربی 2",
            coefficient:2.32,
        },{
            title:"فیزیک 2",
            coefficient:2.36,
        },{
            title:"انسان و محیط",
            coefficient:0.88,
        },{
            title:"تاریخ",
            coefficient:1.02,
        },{
            title:"زمین",
            coefficient:1.90,
        }
    ],
    [ // ریاضی
        {
            title:"فارسی 3",
            coefficient:11.09,
        },{
            title:"دینی 3",
            coefficient:8.47,
        },{
            title:"شیمی 3",
            coefficient:7.13,
        },{
            title:"فیزیک 3",
            coefficient:10.59,
        },{
            title:"زبان 3",
            coefficient:6.05,
        },{
            title:"حسابان 2",
            coefficient:7.47,
        },{
            title:"عربی 3",
            coefficient:4.64,
        },{
            title:"هندسه 3",
            coefficient:4.41,
        },{
            title:"گسسته",
            coefficient:3.73,
        },{
            title:"سلامت",
            coefficient:1.76,
        },{
            title:"هویت",
            coefficient:1.31,
        },{
            title:"فارسی 2",
            coefficient:5.27,
        },{
            title:"دینی 2",
            coefficient:4.24,
        },{
            title:"شیمی 2",
            coefficient:3.21,
        },{
            title:"فیزیک 2",
            coefficient:4.77,
        },{
            title:"زبان 2",
            coefficient:2.94,
        },{
            title:"حسابان 1",
            coefficient:3.36,
        },{
            title:"عربی 2",
            coefficient:2.33,
        },{
            title:"هندسه 2",
            coefficient:1.98,
        },{
            title:"زمین",
            coefficient:1.67,
        },{
            title:"آمار احتمال",
            coefficient:1.68,
        },{
            title:"انسان محیط",
            coefficient:0.88,
        },{
            title:"تاریخ",
            coefficient:1.02,
        }
    ]]
    const konkourSubjects = [
        {
            title:"زیست",
            coefficient:12,
        },{
            title:"فیزیک",
            coefficient:7,
        },{
            title:"شیمی",
            coefficient:9,
        },{
            title:"ریاضی",
            coefficient:7,
        },{
            title:"زمین",
            coefficient:1,
        }
    ]
    return(<div className="py-20 flex bg-slate-50 flex-col items-center gap-5">
        <h1 className="border-b-4 font-bold text-2xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">تخمین تراز و رتبه نهایی و کنکور 1404 با تاثیر قطعی معدل!</h1>
        <label>گروه آزمایشی: <select
        className="green-select"
        onChange={(e)=>{
            const value = Number(e.target.value)
            setField(value)
            setFinalsTaraz(Array(value===0?21:value===1?23:25).fill(null).map(()=>({taraz:0, score:0})))
        }}>
            <option value={0}>تجربی</option>
            <option value={1}>ریاضی</option>
            {/*<option value={2}>انسانی</option>*/}
        </select></label>

        <div className="flex flex-col gap-5 mx-4 lg:mx-32">
            <div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">
            <h2 className="border-b-4 text-2xl w-fit mx-auto my-5 font-bold border-indigo-400">نمرات امتحانات نهایی</h2>
            <div className="flex justify-evenly lg:justify-center gap-2 md:gap-8 flex-wrap">{ lessons[field].map((e,i)=>{

                return (<div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={"table-endivy-"+i}>
                    <h1 className="font-bold text-2xl border-b-4 pb-2">{e.title}</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {Math.round(finalsTaraz[i].taraz/100)*100}</p>
                        <input
                        className="focus:ring duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-none w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-sm"
                        placeholder="نمره درس"
                        onChange={(e)=>{
                            const index = field===0?i>19?i-11:i>9?i-10:i:field===1?i>20?i-12:i>10?i-10:i:i;
                            console.log(i)
                            const updatedFinalsTaraz = [...finalsTaraz];
                            const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value))
                            const tarazEndivy = input*4
                            const getTaraz = tarazList[field][index][tarazEndivy>=0?tarazEndivy:0]+1088
                            updatedFinalsTaraz[i] = {taraz:getTaraz, score:input};
                            setFinalsTaraz(updatedFinalsTaraz)
                            console.log(input,tarazEndivy,getTaraz,index,i)
                            console.log(finalsTaraz)
                            const twelfthTaraz = Math.floor(finalsTaraz.map((e,i)=>{return ((field===1 && i<11)||(field===0 && i<10))?e.taraz*lessons[field][i].coefficient/100:0}).reduce((prev,curr)=>{return prev+curr})/66.65)*100
                            const eleventhTaraz = Math.floor(finalsTaraz.map((e,i)=>{return ((field===1 && i>10)||(field===0 && i>9))?e.taraz*lessons[field][i].coefficient/100:0}).reduce((prev,curr)=>{return prev+curr})/33.35)*100
                            const averageTaraz =Math.round(twelfthTaraz*0.6665+eleventhTaraz*0.3335)
                            console.log(twelfthTaraz,eleventhTaraz,averageTaraz)
                            setFinalsAverageTaraz({
                                eleventh:eleventhTaraz,
                                average:averageTaraz,
                                twelfth:twelfthTaraz,
                            })
                        }}/>
                        <p className="text-red-600 text-sm">تاثیر در تراز کل: {Math.floor(finalsTaraz[i].taraz*lessons[field][i].coefficient/100)}</p>
                </div>)
                })}
            </div>
            <div className="flex gap-2 justify-evenly flex-wrap">
                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز دوازدهم</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverageTaraz.twelfth - 300} - {finalsAverageTaraz.twelfth + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return ((field===1 && i<11)||(field===0 && i<10))?e.score*lessons[field][i].coefficient:0}).reduce((prev,curr)=>{return prev+curr})/66.65*100)/100
                    }</p>
                </div>
                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز یازدهم</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverageTaraz.eleventh - 300} - {finalsAverageTaraz.eleventh + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return ((field===1 && i>10)||(field===0 && i>9))?e.score*lessons[field][i].coefficient:0}).reduce((prev,curr)=>{return prev+curr})/33.35*100)/100
                    }</p>
                </div>
                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز نهایی</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverageTaraz.average - 300} - {finalsAverageTaraz.average + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return e.score*lessons[field][i].coefficient}).reduce((prev,curr)=>{return prev+curr}))/100
                    }</p>
                </div>
            </div>
            </div>
            <div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">
            <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">تخمین تراز کنکور</h2>
            <div className="flex gap-6 sm:gap-2 justify-evenly flex-wrap">
                {
                    konkourSubjects.map((e,i)=>{
                        return (<div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={"table-endivy-"+i}>
                            <h1 className="font-bold text-2xl border-b-4 pb-2">{e.title}</h1>
                            <input
                            className="focus:ring duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-none w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-sm"
                            placeholder="نمره درس"
                            onChange={(e)=>{
                                const updatedKonkourScores = [...konkourScores];
                                const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value))
                                updatedKonkourScores[i] = {score:input};
                                setKonkourScores(updatedKonkourScores)
                                console.log(input,i,updatedKonkourScores)
                                const newKonkourAverage = Math.round(updatedKonkourScores.map((e,i)=>{return e.score*konkourSubjects[i].coefficient*100/36}).reduce((prev,curr)=>{return prev+curr}))/100
                                const newKonkourTaraz = Math.floor(((konkourTarazList[Math.floor(newKonkourAverage/10)+1]-konkourTarazList[Math.floor(newKonkourAverage/10)])*(konkourAverage%10/10)+konkourTarazList[Math.floor(konkourAverage/10)])/100)*100
                                setKonkourAverage(Math.round(updatedKonkourScores.map((e,i)=>{return e.score*konkourSubjects[i].coefficient*100/36}).reduce((prev,curr)=>{return prev+curr}))/100)
                                setKonkourTaraz(newKonkourTaraz)
                            }}/>
                        </div>)
                    })
                }
            </div>
            <div className="flex gap-6 sm:gap-2 justify-center flex-wrap">
                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-5 py-10">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز کنکور</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {konkourTaraz - 300} - {konkourTaraz + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">میانگین درصد: {
                        konkourAverage
                    }</p>
                </div>
            </div>
            </div>
            <div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">
            <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">نتیجه نهایی!</h2>
            
            <div className="flex gap-2 justify-evenly flex-wrap">
                <div className="flex flex-col items-center flex-1 mr-4 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز دوازدهم</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverageTaraz.twelfth - 300} - {finalsAverageTaraz.twelfth + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return ((field===1 && i<11)||(field===0 && i<10))?e.score*lessons[field][i].coefficient:0}).reduce((prev,curr)=>{return prev+curr})/66.65*100)/100
                    }</p>
                </div>
                <div className="flex flex-col items-center flex-1 ml-4 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز یازدهم</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverageTaraz.eleventh - 300} - {finalsAverageTaraz.eleventh + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return ((field===1 && i>10)||(field===0 && i>9))?e.score*lessons[field][i].coefficient:0}).reduce((prev,curr)=>{return prev+curr})/33.35*100)/100
                    }</p>
                </div>
            </div>
            <div className="flex gap-2 justify-evenly flex-wrap">
                <div className="flex flex-col items-center flex-1 mr-4 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز نهایی</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverageTaraz.average - 300} - {finalsAverageTaraz.average + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return e.score*lessons[field][i].coefficient}).reduce((prev,curr)=>{return prev+curr}))/100
                    }</p>
                </div>
                <div className="flex flex-col items-center flex-1 ml-4 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز کنکور</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {konkourTaraz - 300} - {konkourTaraz + 300}</p>
                    <p className="font-bold text-gray-500 text-xl">میانگین درصد: {
                        konkourAverage
                    }</p>
                </div>
            </div>
            <div className="flex gap-2 justify-evenly flex-wrap">
                <div className="flex flex-col items-center w-full mx-4 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز کل</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {konkourTaraz*0.4+finalsAverageTaraz.average*0.6 - 300} - {konkourTaraz*0.4+finalsAverageTaraz.average*0.6 + 300}</p>
                </div>
                <div className="flex flex-col items-center w-full mx-4 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در منطقه 2</h1>
                    <p className="font-bold text-gray-500 text-xl">رتبه: <span className="text-red-600">در حال احداث. فعلا از تراز لذت ببر!</span>{/*
                        rankList[0].reduce((prev,curr,currentIndex)=>{
                            const tarazIndex = (13500 - (konkourTaraz*0.4+finalsAverageTaraz.average*0.6))/500
                            console.log(tarazIndex)
                            if (tarazIndex<=currentIndex) return prev;
                            return prev;
                        })
                        */}</p>
                </div>
            </div>
            </div>
        </div>
        </div>)
}