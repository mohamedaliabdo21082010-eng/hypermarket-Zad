// ================= 1. قاعدة البيانات الكاملة بالصور الحقيقية =================
const productsData = [
    // --- قسم الألبان والبيض ---
    { id: 1, category: "dairy", title: "حليب جهينة كامل الدسم 1 لتر", price: 46, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 2, category: "dairy", title: "حليب جهينة خالي الدسم 1 لتر", price: 46, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80" },
    { id: 3, category: "dairy", title: "حليب جهينة نصف دسم 1 لتر", price: 46, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 4, category: "dairy", title: "حليب جهينة كامل الدسم 1.5 لتر", price: 68, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 5, category: "dairy", title: "حليب جهينة بالشوكولاتة 200 مل", price: 15, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80" },
    { id: 6, category: "dairy", title: "حليب جهينة بالفراولة 200 مل", price: 15, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&q=80" },
    { id: 7, category: "dairy", title: "حليب المراعي كامل الدسم 1 لتر", price: 47, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 8, category: "dairy", title: "حليب المراعي شوكولاتة 200 مل", price: 15.50, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80" },
    { id: 9, category: "dairy", title: "حليب لمار خالي من اللاكتوز 1 لتر", price: 58, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80" },
    { id: 10, category: "dairy", title: "حليب بخيرة كامل الدسم 1 لتر", price: 45, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 11, category: "dairy", title: "حليب عبور لاند كامل الدسم 1 لتر", price: 44, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 12, category: "dairy", title: "حليب دينا فارمز طازج 850 مل", price: 48, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80" },
    { id: 13, category: "dairy", title: "حليب لاكتيل كامل الدسم 1 لتر", price: 45, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 14, category: "dairy", title: "حليب بيتي كامل الدسم 1 لتر", price: 44, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 15, category: "dairy", title: "حليب لوز غير محلى لمار 1 لتر", price: 115, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80" },
    { id: 16, category: "dairy", title: "حليب صويا ألبرو 1 لتر", price: 165, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 17, category: "dairy", title: "حليب مكثف محلى نستله 395 جم", price: 95, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 18, category: "dairy", title: "حليب بودرة نيدو 900 جم", price: 365, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 19, category: "dairy", title: "زبادي جهينة طبيعي 105 جم", price: 8, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 20, category: "dairy", title: "زبادي المراعي لايت 105 جم", price: 9, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 21, category: "dairy", title: "زبادي دانون طبيعي 105 جم", price: 8, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 22, category: "dairy", title: "زبادي أكتيفيا للهضم 105 جم", price: 10, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 23, category: "dairy", title: "زبادي يوناني جهينة سادة 180 جم", price: 46, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 24, category: "dairy", title: "زبادي يوناني دانون فواكه 160 جم", price: 46, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 25, category: "dairy", title: "دانيت شوكولاتة 90 جم", price: 12, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80" },
    { id: 26, category: "dairy", title: "زبادو جهينة فراولة 440 جم", price: 33, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 27, category: "dairy", title: "حليب رايب جهينة طبيعي 440 جم", price: 32, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 28, category: "dairy", title: "جبنة دومتي فيتا سادة 500 جم", price: 42, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 29, category: "dairy", title: "جبنة دومتي إسطنبولي 500 جم", price: 44, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 30, category: "dairy", title: "جبنة عبور لاند فيتا 500 جم", price: 42, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 31, category: "dairy", title: "جبنة رودس فيتا 500 جم", price: 40, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 32, category: "dairy", title: "جبنة مثلثات لافاش كيري 16 قطعة", price: 86, image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&q=80" },
    { id: 33, category: "dairy", title: "جبنة مثلثات بريزيدون 16 قطعة", price: 84, image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&q=80" },
    { id: 34, category: "dairy", title: "جبنة مربعات كيري 12 قطعة", price: 92, image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&q=80" },
    { id: 35, category: "dairy", title: "جبنة كريمي كيري 200 جم", price: 95, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 36, category: "dairy", title: "جبنة كريمي بوك 240 جم", price: 115, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 37, category: "dairy", title: "جبنة موتزاريلا مبشورة الحمد 400 جم", price: 115, image: "https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=400&q=80" },
    { id: 38, category: "dairy", title: "جبنة موتزاريلا مبشورة دومتي 300 جم", price: 95, image: "https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=400&q=80" },
    { id: 39, category: "dairy", title: "جبنة شيدر شرائح برجر كرافت 200 جم", price: 110, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 40, category: "dairy", title: "جبنة رومي بطارخ قديمة 250 جم", price: 75, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 41, category: "dairy", title: "جبنة حلوم للشوي 250 جم", price: 115, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80" },
    { id: 42, category: "dairy", title: "لبنة تركي بريزيدون 180 جم", price: 68, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 43, category: "dairy", title: "زبدة طبيعية لورباك 200 جم", price: 145, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80" },
    { id: 44, category: "dairy", title: "زبدة طبيعية بريزيدون 200 جم", price: 135, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80" },
    { id: 45, category: "dairy", title: "سمنة بلدي فيرن 700 جم", price: 340, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80" },
    { id: 46, category: "dairy", title: "قشطة بلدي طازجة 250 جم", price: 65, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80" },
    { id: 47, category: "dairy", title: "كريمة طهي جهينة 200 مل", price: 48, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { id: 48, category: "dairy", title: "بيض أبيض مزارع 30 بيضة", price: 155, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&q=80" },
    { id: 49, category: "dairy", title: "بيض أحمر مزارع 30 بيضة", price: 162, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&q=80" },
    { id: 50, category: "dairy", title: "بيض بلدي 30 بيضة", price: 175, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&q=80" },

    // --- قسم البقالة والزيوت ---
    { id: 51, category: "grocery", title: "أرز الضحى مصري فاخر 1 كجم", price: 36, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80" },
    { id: 52, category: "grocery", title: "أرز الضحى مصري فاخر 5 كجم", price: 175, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80" },
    { id: 53, category: "grocery", title: "أرز بسمتي هندي أبو كاس 1 كجم", price: 115, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80" },
    { id: 54, category: "grocery", title: "مكرونة الملكة سباجيتي 400 جم", price: 17, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    { id: 55, category: "grocery", title: "مكرونة الملكة عائلي 1 كجم", price: 42.50, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    { id: 56, category: "grocery", title: "مكرونة حواء فرن 400 جم", price: 16.50, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    { id: 57, category: "grocery", title: "مكرونة إيطاليانو بيني 400 جم", price: 27, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    { id: 58, category: "grocery", title: "مكرونة ريجينا لازانيا 400 جم", price: 52, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    { id: 59, category: "grocery", title: "إندومي نودلز دجاج 70 جم", price: 10, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80" },
    { id: 60, category: "grocery", title: "كيلوجز نودلز خضار 70 جم", price: 10, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80" },
    { id: 61, category: "grocery", title: "عدس أصفر الضحى 500 جم", price: 38, image: "https://images.unsplash.com/photo-1585996847241-341964c7de12?w=400&q=80" },
    { id: 62, category: "grocery", title: "فول تدميس الضحى 500 جم", price: 34, image: "https://images.unsplash.com/photo-1585996847241-341964c7de12?w=400&q=80" },
    { id: 63, category: "grocery", title: "لوبيا بلدي الضحى 500 جم", price: 48, image: "https://images.unsplash.com/photo-1585996847241-341964c7de12?w=400&q=80" },
    { id: 64, category: "grocery", title: "دقيق فاخر الضحى 1 كجم", price: 26, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80" },
    { id: 65, category: "grocery", title: "سكر أبيض ناعم الأسرة 1 كجم", price: 36, image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=400&q=80" },
    { id: 66, category: "grocery", title: "ملح طعام ناعم الخير 700 جم", price: 6, image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=400&q=80" },
    { id: 67, category: "grocery", title: "بيكنج باودر دريم 16 جم", price: 5, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80" },
    { id: 68, category: "grocery", title: "كاكاو خام دريم 100 جم", price: 48, image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&q=80" },
    { id: 69, category: "grocery", title: "زيت عباد الشمس كريستال 800 مل", price: 72, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80" },
    { id: 70, category: "grocery", title: "زيت عباد الشمس كريستال 1.6 لتر", price: 140, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80" },
    { id: 71, category: "grocery", title: "زيت ذرة عافية 1.6 لتر", price: 158, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80" },
    { id: 72, category: "grocery", title: "زيت زيتون بكر وادي فود 500 مل", price: 275, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80" },
    { id: 73, category: "grocery", title: "سمن نباتي روابي 700 جم", price: 74, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80" },
    { id: 74, category: "grocery", title: "سمن نباتي جنة 1.5 كجم", price: 152, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80" },
    { id: 75, category: "grocery", title: "صلصة طماطم هاينز 300 جم", price: 28, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 76, category: "grocery", title: "كاتشب طماطم هاينز 340 جم", price: 58, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 77, category: "grocery", title: "مايونيز هاينز 390 جم", price: 78, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 78, category: "grocery", title: "مرقة دجاج ماجي 12 مكعب", price: 23, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80" },
    { id: 79, category: "grocery", title: "فلفل أسود مطحون الضحى 50 جم", price: 38, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80" },
    { id: 80, category: "grocery", title: "بهارات مشكلة الضحى 50 جم", price: 24, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80" },
    { id: 81, category: "grocery", title: "تونة صن شاين قطع 185 جم", price: 73, image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400&q=80" },
    { id: 82, category: "grocery", title: "فول مدمس هارفست 400 جم", price: 22, image: "https://images.unsplash.com/photo-1585996847241-341964c7de12?w=400&q=80" },
    { id: 83, category: "grocery", title: "ذرة حلوة معلبة هارفست 340 جم", price: 48, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&q=80" },
    { id: 84, category: "grocery", title: "عسل نحل برسيم امتنان 500 جم", price: 170, image: "https://images.unsplash.com/photo-1587049352847-4d2b1b1c2e1b?w=400&q=80" },
    { id: 85, category: "grocery", title: "طحينة الرشيدي الميزان 480 جم", price: 102, image: "https://images.unsplash.com/photo-1585996847241-341964c7de12?w=400&q=80" },
    { id: 86, category: "grocery", title: "مربى فراولة فيتراك 850 جم", price: 92, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 87, category: "grocery", title: "نوتيلا 350 جم", price: 195, image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&q=80" },
    { id: 88, category: "grocery", title: "شاي ليبتون ناعم 250 جم", price: 68, image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&q=80" },
    { id: 89, category: "grocery", title: "شاي العروسة ناعم 250 جم", price: 65, image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&q=80" },
    { id: 90, category: "grocery", title: "نسكافيه كلاسيك 100 جم", price: 145, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=400&q=80" },
    { id: 91, category: "grocery", title: "نسكافيه جولد 100 جم", price: 225, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=400&q=80" },
    { id: 92, category: "grocery", title: "بن أبو عوف محوج 200 جم", price: 130, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=400&q=80" },

    // --- قسم اللحوم والدواجن ---
    { id: 93, category: "meat", title: "فرخة كاملة طازجة 1200 جم", price: 145, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 94, category: "meat", title: "فرخة كاملة طازجة 1400 جم", price: 168, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 95, category: "meat", title: "صدور دجاج فيليه 1 كجم", price: 235, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 96, category: "meat", title: "شيش طاووق دجاج متبل 1 كجم", price: 225, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 97, category: "meat", title: "وراك دجاج طازجة 1 كجم", price: 135, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 98, category: "meat", title: "دبابيس دجاج طازجة 1 كجم", price: 155, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 99, category: "meat", title: "أجنحة دجاج طازجة 1 كجم", price: 95, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 100, category: "meat", title: "كبد وقوانص دجاج 500 جم", price: 65, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 101, category: "meat", title: "شاورما دجاج مقطعة 500 جم", price: 122, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80" },
    { id: 102, category: "meat", title: "بط كامل مجمد 2.5 كجم", price: 340, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80" },

    // --- قسم العناية الشخصية ---
    { id: 103, category: "care", title: "شامبو هيد آند شولدرز 400 مل", price: 185, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&q=80" },
    { id: 104, category: "care", title: "معجون أسنان سيجنال 120 جم", price: 45, image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=400&q=80" },
    { id: 105, category: "care", title: "صابون سائل ديتول 500 مل", price: 95, image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80" },
    { id: 106, category: "care", title: "مناديل ورقية فاين 5 علب", price: 60, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80" }
];

const categoriesData = [
    { id: "all", nameAr: "الكل", nameEn: "All", icon: "🏪" },
    { id: "dairy", nameAr: "الألبان والبيض", nameEn: "Dairy & Eggs", icon: "🥛" },
    { id: "grocery", nameAr: "البقالة والزيوت", nameEn: "Groceries & Oils", icon: "🛒" },
    { id: "meat", nameAr: "اللحوم والدواجن", nameEn: "Meats & Poultry", icon: "🥩" },
    { id: "care", nameAr: "العناية والمنظفات", nameEn: "Personal Care", icon: "🧴" }
];

// ================= 2. المتغيرات الأساسية =================
let cart = JSON.parse(localStorage.getItem('zad_cart')) || [];
let currentLang = localStorage.getItem('zad_lang') || 'ar';
let currentCategory = 'all';

const productsGrid = document.getElementById('products-grid');
const categoriesGrid = document.getElementById('categories-grid');
const searchInput = document.getElementById('search-input');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartBadge = document.getElementById('cart-badge');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartSummary = document.getElementById('cart-summary');
const checkoutModal = document.getElementById('checkout-modal');

// ================= 3. شاشة الترحيب =================
window.addEventListener('load', () => {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if (splash) splash.classList.add('hide');
    }, 2000);
});

// ================= 4. تهيئة التطبيق =================
function init() {
    renderCategories();
    renderProducts();
    updateCartUI();
    applyLanguage();
    loadCheckoutData();
}

// ================= 5. عرض الأقسام =================
function renderCategories()
function renderCategories() {
    categoriesGrid.innerHTML = '';
    categoriesData.forEach(cat => {
        const div = document.createElement('div');
        div.className = `category-card ${currentCategory === cat.id ? 'active' : ''}`;
        div.innerHTML = `<span class="category-icon">${cat.icon}</span>
                         <span>${currentLang === 'ar' ? cat.nameAr : cat.nameEn}</span>`;
        div.onclick = () => {
            currentCategory = cat.id;
            renderCategories();
            renderProducts();
            document.querySelector('.products-grid').scrollIntoView({behavior: 'smooth'});
        };
        categoriesGrid.appendChild(div);
    });
}

// ================= 6. عرض المنتجات =================
function renderProducts(searchQuery = "") {
    productsGrid.innerHTML = '';
    let filtered = productsData;
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (searchQuery) {
        filtered = filtered.filter(p => p.title.includes(searchQuery));
    }

    if(filtered.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 20px;">لا توجد منتجات مطابقة</p>`;
        return;
    }

    filtered.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${prod.image}" alt="${prod.title}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80'">
            <div>
                <div class="product-title">${prod.title}</div>
                <div class="product-price">${prod.price} EGP</div>
            </div>
            <button class="add-to-cart" onclick="addToCart(${prod.id})">إضافة للسلة 🛒</button>
        `;
        productsGrid.appendChild(div);
    });
}

// ================= 7. السلة =================
window.addToCart = function(id) {
    const product = productsData.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    saveCart();
    updateCartUI();
    
    cartBadge.style.transform = 'scale(1.5)';
    setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
}

function updateCartUI() {
    localStorage.setItem('zad_cart', JSON.stringify(cart));
    let total = 0;
    let count = 0;
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        emptyCartMsg.style.display = 'block';
        cartSummary.style.display = 'none';
    } else {
        emptyCartMsg.style.display = 'none';
        cartSummary.style.display = 'block';
        
        cart.forEach((item, index) => {
            total += item.price * item.qty;
            count += item.qty;
            
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${item.image}" style="width: 50px; height: 50px; border-radius: 8px; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80'">
                    <div>
                        <h4 style="font-size: 14px;">${item.title}</h4>
                        <p style="color: var(--primary-color); font-weight: bold; font-size: 14px;">${item.price} EGP</p>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="changeQty(${index}, -1)" class="icon-btn" style="padding: 2px 8px;">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)" class="icon-btn" style="padding: 2px 8px;">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });
    }
    
    cartTotalEl.innerText = `${total.toFixed(2)} EGP`;
    cartBadge.innerText = count;
}

window.changeQty = function(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('zad_cart', JSON.stringify(cart));
}

// ================= 8. السيرش والتنقل =================
searchInput.addEventListener('input', (e) => {
    renderProducts(e.target.value);
});

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.target).classList.add('active');
    };
});

// ================= 9. إتمام الطلب والنافذة (Modal) =================
const checkoutBtn = document.getElementById('checkout-btn');
const cancelCheckoutBtn = document.getElementById('cancel-checkout');
const confirmCheckoutBtn = document.getElementById('confirm-checkout');

// فتح النافذة
if(checkoutBtn) {
    checkoutBtn.onclick = () => {
        if(cart.length === 0) return;
        checkoutModal.classList.add('active');
    };
}

// قفل النافذة
if(cancelCheckoutBtn) {
    cancelCheckoutBtn.onclick = () => {
        checkoutModal.classList.remove('active');
    };
}

// تحميل البيانات المحفوظة أول ما التطبيق يفتح
function loadCheckoutData() {
    if(document.getElementById('checkout-name')) {
        document.getElementById('checkout-name').value = localStorage.getItem('zad_name') || '';
        document.getElementById('checkout-phone').value = localStorage.getItem('zad_phone') || '';
        document.getElementById('checkout-address').value = localStorage.getItem('zad_address') || '';
        document.getElementById('checkout-building').value = localStorage.getItem('zad_building') || '';
        document.getElementById('checkout-floor').value = localStorage.getItem('zad_floor') || '';
    }
}

// تأكيد الطلب (حفظ البيانات وإرسال الواتساب)
if(confirmCheckoutBtn) {
    confirmCheckoutBtn.onclick = () => {
        const name = document.getElementById('checkout-name').value.trim();
        const phone = document.getElementById('checkout-phone').value.trim();
        const address = document.getElementById('checkout-address').value.trim();
        const building = document.getElementById('checkout-building').value.trim();
        const floor = document.getElementById('checkout-floor').value.trim();

        if (!name || !phone || !address) {
            alert("برجاء ملء الاسم، رقم الموبايل، والعنوان على الأقل.");
            return;
        }

        // حفظ البيانات عشان المرة الجاية
        localStorage.setItem('zad_name', name);
        localStorage.setItem('zad_phone', phone);
        localStorage.setItem('zad_address', address);
        localStorage.setItem('zad_building', building);
        localStorage.setItem('zad_floor', floor);

        // تجهيز رسالة الواتساب
        let message = `*طلب جديد من هايبر ماركت زاد* 🛒\n\n`;
        message += `👤 *الاسم:* ${name}\n`;
        message += `📞 *الموبايل:* ${phone}\n`;
        message += `📍 *العنوان:* ${address}\n`;
        message += `🏢 *رقم العمارة:* ${building}\n`;
        message += `🏠 *المرحلة / الدور:* ${floor}\n\n`;
        
        message += `*تفاصيل الطلب:*\n`;
        cart.forEach(item => {
            message += `- ${item.title} (عدد: ${item.qty}) = ${item.price * item.qty} EGP\n`;
        });
        
        message += `\n*الإجمالي:* ${cartTotalEl.innerText}`;
        
        // إرسال الواتساب
        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/201096348075?text=${encoded}`, '_blank');
        
        // قفل النافذة
        checkoutModal.classList.remove('active');
    };
}

// ================= 10. الإعدادات واللغة والوضع الليلي =================
const themeToggles = [document.getElementById('theme-toggle'), document.getElementById('theme-toggle-settings')];
const langToggles = [document.getElementById('lang-toggle'), document.getElementById('lang-toggle-settings')];

themeToggles.forEach(btn => {
    if(btn) btn.onclick = () => {
        document.body.classList.toggle('dark-mode');
        document.body.classList.toggle('light-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggles.forEach(b => { if(b) b.innerText = isDark ? '🌙' : '☀️'; });
    };
});

langToggles.forEach(btn => {
    if(btn) btn.onclick = () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('zad_lang', currentLang);
        applyLanguage();
        renderCategories();
    };
});

function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    document.querySelectorAll('[data-ar]').forEach(el => {
        el.innerText = currentLang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
    
    langToggles.forEach(b => { if(b) b.innerText = currentLang === 'ar' ? 'EN' : 'عربي'; });
}

// ================= 11. تحميل التطبيق (PWA) =================
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
});

const installBtn = document.getElementById('install-app-btn');
if(installBtn) {
    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) {
            alert("التطبيق مثبت بالفعل أو المتصفح لا يدعم التثبيت التلقائي. يمكنك إضافة الصفحة إلى الشاشة الرئيسية من إعدادات المتصفح.");
            return;
        }
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            alert("تم تثبيت التطبيق بنجاح! 🎉");
        }
        deferredPrompt = null;
    });
}

// ================= بدء التشغيل =================
init();
