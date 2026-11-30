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
        categoriesGr
