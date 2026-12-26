(() => {
  const TENSE_DATA_URL = "https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/TA@b7fde26e54d7b6993dd95c0bdccf290737d4ff59/questions_data.json";
  const PREP_DATA_URL = "https://cdn.jsdelivr.net/gh/mailrobotman093-cmyk/TA@352ff0b6371f50c5aca274882e48d160fd869f9c/prepositions_50.json";

  const MODE_CONFIG = {
    tense: {
      id: "tense",
      title: "📘 Luyện tập 12 Thì Tiếng Anh",
      subtitle: "Kho 1200 câu (đủ 12 thì)",
      dataUrl: TENSE_DATA_URL,
      inputPlaceholder: "Nhập dạng đúng của động từ...",
      breakdownLabel: "📈 Thành thạo từng thì",
      questionCountOptions: [10, 20, 30, 40, 50, 100, 200, 300, 400, 500],
      defaultCount: 50
    },
    prepositions: {
      id: "prepositions",
      title: "📍 Luyện tập Giới từ đơn (Prepositions)",
      subtitle: "Bộ đề 50 câu luyện giới từ đơn tiếng Anh",
      dataUrl: PREP_DATA_URL,
      inputPlaceholder: "",
      breakdownLabel: "📈 Thành thạo theo nhóm giới từ",
      questionCountOptions: [10, 20, 30, 40, 50],
      defaultCount: 50
    }
  };

  const MCQ_MODE_CONFIG = {
    digital: {
      id: "digital",
      title: "💻 Công nghệ số và ứng dụng",
      subtitle: "Ngẫu nhiên 50 câu từ file ngân hàng câu hỏi (.txt)"
    },
    elearning: {
      id: "elearning",
      title: "🌐 Tổng quan Internet và E-learning",
      subtitle: "Ngẫu nhiên 50 câu từ file ngân hàng câu hỏi (.txt)"
    }
  };

  /* === [MODULE: THPT_EXAM_402] Dữ liệu đề thi Mã 402 (từ de-thi-402.json) === */
  const THPT_EXAM_402_DATA = {
    meta: {
      bo_giao_duc: "BỘ GIÁO DỤC VÀ ĐÀO TẠO",
      ten_ky_thi: "ĐỀ THI THỬ TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG",
      mon_thi: "Môn thi: TIẾNG ANH",
      thoi_gian: "60 phút, không kể thời gian phát đề",
      ma_de: "402",
      so_cau: 50
    },
    sections: [
      {
        section_id: 1,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the sentence that best completes each of the following exchanges.",
        passage: null,
        questions: [
          { id: 1, stem: "Minh and Lan are discussing ways to save electricity.\n- Minh: \"I believe we should turn off electrical appliances when not in use.\"\n- Lan: \"__________. It helps reduce monthly bills and protect the environment.\"", options: { A: "I completely agree with you", B: "I don't think that's necessary", C: "No, thank you very much", D: "You're welcome" }, answer: "A", why: { A: "Đúng vì câu sau của Lan bổ sung lợi ích để ủng hộ ý kiến của Minh.", B: "Sai vì thể hiện sự không đồng ý, mâu thuẫn với vế sau.", C: "Sai vì dùng để từ chối lời mời/đề nghị.", D: "Sai vì dùng để đáp lại lời cảm ơn." }, evidence: "I completely agree with you." },
          { id: 2, stem: "David is talking to Sarah after class.\n- David: \"Would you like to join our study group this Saturday?\"\n- Sarah: \"__________.\"", options: { A: "Never mind", B: "Yes, I do", C: "Congratulations!", D: "Yes, I'd love to" }, answer: "D", why: { A: "Sai vì đáp lại lời xin lỗi/không hài lòng nhẹ.", B: "Sai vì không dùng cho lời mời Would you like to.", C: "Sai vì dùng chúc mừng.", D: "Đúng vì nhận lời mời lịch sự." }, evidence: "Would you like to + V? -> Yes, I'd love to." }
        ]
      },
      {
        section_id: 2,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of stress in each of the following questions.",
        passage: null,
        questions: [
          { id: 3, stem: "Choose the word that differs from the other three in the position of primary stress.", options: { A: "dangerous", B: "popular", C: "expensive", D: "chemical" }, answer: "C", why: { A: "Sai: /ˈdeɪndʒərəs/ (âm 1).", B: "Sai: /ˈpɒpjələ(r)/ (âm 1).", C: "Đúng: /ɪkˈspensɪv/ (âm 2).", D: "Sai: /ˈkemɪkl/ (âm 1)." }, evidence: "C khác trọng âm." },
          { id: 4, stem: "Choose the word that differs from the other three in the position of primary stress.", options: { A: "decide", B: "listen", C: "arrive", D: "enjoy" }, answer: "B", why: { A: "Sai: /dɪˈsaɪd/ (âm 2).", B: "Đúng: /ˈlɪsn/ (âm 1).", C: "Sai: /əˈraɪv/ (âm 2).", D: "Sai: /ɪnˈdʒɔɪ/ (âm 2)." }, evidence: "B khác trọng âm." }
        ]
      },
      {
        section_id: 3,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation in each of the following questions.",
        passage: null,
        questions: [
          { id: 5, stem: "Choose the word whose underlined part differs from the other three in pronunciation.", options: { A: "t<u>ea</u>m", B: "br<u>ea</u>d", C: "h<u>ea</u>d", D: "d<u>ea</u>d" }, answer: "A", why: { A: "Đúng: /iː/.", B: "Sai: /e/.", C: "Sai: /e/.", D: "Sai: /e/." }, evidence: "ea: /iː/ vs /e/." },
          { id: 6, stem: "Choose the word whose underlined part differs from the other three in pronunciation.", options: { A: "<u>c</u>ook", B: "<u>c</u>ake", C: "<u>c</u>old", D: "<u>c</u>ity" }, answer: "D", why: { A: "Sai: /k/.", B: "Sai: /k/.", C: "Sai: /k/.", D: "Đúng: /s/." }, evidence: "c trước i đọc /s/." }
        ]
      },
      {
        section_id: 4,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the word CLOSEST in meaning to the underlined word in each of the following questions.",
        passage: null,
        questions: [
          { id: 7, stem: "Regular exercise is <u>essential</u> for maintaining both physical and mental health.", options: { A: "harmful", B: "necessary", C: "optional", D: "boring" }, answer: "B", why: { A: "Sai: có hại.", B: "Đúng: essential = necessary.", C: "Sai: tùy chọn.", D: "Sai: nhàm chán." }, evidence: "essential = necessary." },
          { id: 8, stem: "More households now prefer to <u>purchase</u> fresh vegetables directly from local farmers.", options: { A: "buy", B: "borrow", C: "cook", D: "waste" }, answer: "A", why: { A: "Đúng: purchase = buy.", B: "Sai: mượn.", C: "Sai: nấu.", D: "Sai: lãng phí." }, evidence: "purchase = buy." }
        ]
      },
      {
        section_id: 5,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the word(s) OPPOSITE in meaning to the underlined word(s) in each of the following questions.",
        passage: null,
        questions: [
          { id: 9, stem: "Instead of answering directly, the manager <u>beat around the bush</u> when asked about the upcoming layoffs.", options: { A: "delayed his reply", B: "avoided the topic", C: "changed the subject", D: "got straight to the point" }, answer: "D", why: { A: "Sai: trì hoãn.", B: "Sai: né tránh.", C: "Sai: đổi chủ đề.", D: "Đúng: trái nghĩa với nói vòng vo." }, evidence: "beat around the bush <-> get straight to the point." },
          { id: 10, stem: "During the long summer drought, clean drinking water became <u>scarce</u> in several rural communities.", options: { A: "rare", B: "plentiful", C: "dirty", D: "costly" }, answer: "B", why: { A: "Sai: đồng nghĩa scarce.", B: "Đúng: plentiful trái nghĩa scarce.", C: "Sai: bẩn.", D: "Sai: đắt." }, evidence: "scarce <-> plentiful." }
        ]
      },
      {
        section_id: 6,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the best answer to each of the following questions.",
        passage: null,
        questions: [
          { id: 11, stem: "Mount Fansipan is __________ mountain in Vietnam.", options: { A: "higher than", B: "highest", C: "the highest", D: "higher" }, answer: "C", why: { A: "Sai: so sánh hơn.", B: "Sai: thiếu mạo từ the.", C: "Đúng: so sánh nhất.", D: "Sai: so sánh hơn." }, evidence: "the + adj-est + N + in..." },
          { id: 12, stem: "We will start the meeting __________.", options: { A: "as soon as the director arrives", B: "until the director will arrive", C: "as soon as the director arrived", D: "after the director had arrived" }, answer: "A", why: { A: "Đúng: phối hợp thì tương lai - hiện tại đơn.", B: "Sai: không dùng will sau until.", C: "Sai: quá khứ đơn.", D: "Sai: quá khứ hoàn thành." }, evidence: "as soon as + S + V(HTĐ)." },
          { id: 13, stem: "A free workshop was organised at the community centre, __________ teenagers useful digital skills.", options: { A: "teach", B: "taught", C: "to teaching", D: "teaching" }, answer: "D", why: { A: "Sai: thiếu liên từ.", B: "Sai: bị động.", C: "Sai: ngữ pháp.", D: "Đúng: rút gọn mệnh đề chủ động V-ing." }, evidence: "..., teaching teenagers..." },
          { id: 14, stem: "The stadium was packed with thousands of excited __________ cheering for the national football team.", options: { A: "viewers", B: "spectators", C: "passengers", D: "customers" }, answer: "B", why: { A: "Sai: khán giả truyền hình.", B: "Đúng: khán giả sân vận động.", C: "Sai: hành khách.", D: "Sai: khách hàng." }, evidence: "spectators = khán giả trực tiếp." },
          { id: 15, stem: "Although she had never competed internationally before, Mai turned out to be a real __________ and won the gold medal.", options: { A: "cold fish", B: "wet blanket", C: "dark horse", D: "black sheep" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: nhân tố bí ẩn bứt phá.", D: "Sai." }, evidence: "dark horse." },
          { id: 16, stem: "After finishing her homework, Hoa usually has __________ dinner with her family at 7 p.m.", options: { A: "a", B: "an", C: "the", D: "Ø (no article)" }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng: tên bữa ăn không dùng mạo từ." }, evidence: "have dinner." },
          { id: 17, stem: "My sister is very proud __________ her daughter for winning the regional science prize.", options: { A: "in", B: "at", C: "of", D: "for" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: be proud of.", D: "Sai." }, evidence: "be proud of sb." },
          { id: 18, stem: "I clearly remember __________ the front door before leaving for the airport this morning.", options: { A: "locking", B: "to lock", C: "lock", D: "locked" }, answer: "A", why: { A: "Đúng: nhớ đã làm gì.", B: "Sai: nhớ phải làm gì.", C: "Sai.", D: "Sai." }, evidence: "remember + V-ing." },
          { id: 19, stem: "Your parents are planning a trip to Da Nang, __________?", options: { A: "are they", B: "don't they", C: "aren't they", D: "didn't they" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: câu hỏi đuôi phủ định.", D: "Sai." }, evidence: "are planning -> aren't they?" },
          { id: 20, stem: "When the young violinist finished her solo performance, the entire audience __________ into thunderous applause.", options: { A: "escaped", B: "erupted", C: "expanded", D: "emerged" }, answer: "B", why: { A: "Sai.", B: "Đúng: erupt into applause.", C: "Sai.", D: "Sai." }, evidence: "erupt into applause." },
          { id: 21, stem: "She checked her essay carefully so that she wouldn't __________ any spelling mistakes.", options: { A: "do", B: "take", C: "make", D: "put" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: make mistakes.", D: "Sai." }, evidence: "make a mistake." },
          { id: 22, stem: "Phong __________ dinner when the lights suddenly went out.", options: { A: "cooks", B: "is cooking", C: "has cooked", D: "was cooking" }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng: quá khứ tiếp diễn bị cắt ngang." }, evidence: "was cooking when..." },
          { id: 23, stem: "The classroom windows __________ by the students every Friday afternoon.", options: { A: "clean", B: "cleaned", C: "are cleaned", D: "are cleaning" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: bị động hiện tại đơn.", D: "Sai." }, evidence: "are cleaned by..." },
          { id: 24, stem: "Because it was raining heavily outside, the school had to __________ the outdoor sports festival until next week.", options: { A: "put off", B: "take off", C: "get over", D: "turn down" }, answer: "A", why: { A: "Đúng: hoãn lại.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "put off = postpone." },
          { id: 25, stem: "Scientists are working hard to find a __________ solution to plastic waste in the ocean.", options: { A: "sustain", B: "sustainable", C: "sustainability", D: "sustainably" }, answer: "B", why: { A: "Sai.", B: "Đúng: tính từ bổ nghĩa solution.", C: "Sai.", D: "Sai." }, evidence: "sustainable solution." }
        ]
      },
      {
        section_id: 7,
        instruction: "Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the correct word or phrase that best fits each of the numbered blanks from 26 to 30.",
        passage: {
          paragraphs: [
            "As cities grow taller and more crowded, green spaces are becoming increasingly valuable. Many city planners now recognize that parks offer far more than just a pretty view. (26) ________, a small neighbourhood park can act as a social hub where residents of different ages meet, exercise, and relax. During busy weekdays, office workers often spend their lunch breaks under shady trees to escape the noise of traffic. At weekends, families gather on open lawns for picnics, children's games, and community festivals. Some developers view small parks as a waste of land. In (27) ________, a well-designed park can transform the atmosphere of an entire neighbourhood and raise nearby property values.",
            "Beyond their social appeal, urban parks also bring environmental benefits (28) ________ directly improve public health. Trees and plants absorb harmful gases, produce fresh oxygen, and help lower street temperatures during scorching summer months. Furthermore, studies show that spending time in nature reduces stress levels and boosts concentration. Even a brief walk around a local pond can lift a person's mood after a tiring day. However, creating (29) ________ green area inside a dense city requires careful planning and strong funding. Governments must balance the demand for new housing against the need to (30) ________ natural spaces for future generations."
          ],
          source: "Original passage drafted for practice"
        },
        questions: [
          { id: 26, stem: "Choose the correct word or phrase for blank (26).", options: { A: "Because", B: "In contrast", C: "For example", D: "However" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: nêu ví dụ minh họa.", D: "Sai." }, evidence: "For example, a small neighbourhood park..." },
          { id: 27, stem: "Choose the correct word for blank (27).", options: { A: "return", B: "common", C: "practice", D: "order" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: in practice (trên thực tế).", D: "Sai." }, evidence: "In practice..." },
          { id: 28, stem: "Choose the correct relative pronoun for blank (28).", options: { A: "who", B: "whom", C: "whose", D: "which" }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng: thay thế danh từ chỉ vật." }, evidence: "benefits which directly improve..." },
          { id: 29, stem: "Choose the correct word for blank (29).", options: { A: "another", B: "many", C: "several", D: "few" }, answer: "A", why: { A: "Đúng: another + N đếm được số ít.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "another green area." },
          { id: 30, stem: "Choose the correct word for blank (30).", options: { A: "interrupt", B: "preserve", C: "abandon", D: "consume" }, answer: "B", why: { A: "Sai.", B: "Đúng: bảo tồn không gian tự nhiên.", C: "Sai.", D: "Sai." }, evidence: "preserve natural spaces." }
        ]
      },
      {
        section_id: 8,
        instruction: "Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the best answer to each of the following questions from 31 to 35.",
        passage: {
          paragraphs: [
            "Every year, households around the world throw away huge amounts of food that is still perfectly safe to eat. While many people focus on turning off lights or driving less to protect the planet, they often overlook how seriously wasted food harms the environment. Producing food takes vast quantities of water, land, and energy, so throwing it in the bin means all those resources are wasted too.",
            "When leftovers are dumped in landfills, they break down without oxygen and release methane, a powerful gas that speeds up climate change. Even a single bag of forgotten vegetables contributes to this growing problem. Once food reaches the rubbish dump, it loses its chance to feed people and instead <b>accelerates</b> global warming.",
            "Fortunately, most household waste comes from simple everyday habits rather than big mistakes. Many shoppers buy too much fresh produce during weekly sales because the prices look attractive. Others put extra groceries at the back of the fridge and forget about <b>them</b> until they go bad. Confusion over date labels also causes trouble, since many buyers throw away items immediately after a \"best before\" date, even though they remain safe to eat for days.",
            "Making a few small changes can cut household waste dramatically. Planning meals before going to the supermarket helps people buy only what they actually need. Storing fruits and vegetables properly keeps them fresh for much longer, and freezing extra portions allows busy families to enjoy quick homemade meals later in the week.",
            "In short, fighting food waste does not require expensive equipment or complicated rules. By paying closer attention to what we buy, store, and cook, every household can save money and take meaningful action to care for the Earth."
          ],
          source: "Original passage drafted for practice"
        },
        questions: [
          { id: 31, stem: "What is the passage mainly about?", options: { A: "Practical ways to grow organic vegetables at home", B: "The causes, environmental impact, and prevention of food waste", C: "How supermarkets set prices for fresh produce", D: "Why landfills should be replaced by recycling centres" }, answer: "B", why: { A: "Sai.", B: "Đúng: bao quát nguyên nhân, tác hại và giải pháp.", C: "Sai.", D: "Sai." }, evidence: "Toàn bài 1–5." },
          { id: 32, stem: "The word <b>accelerates</b> in paragraph 2 is closest in meaning to __________.", options: { A: "speeds up", B: "slows down", C: "measures", D: "prevents" }, answer: "A", why: { A: "Đúng: speeds up.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "speeds up climate change." },
          { id: 33, stem: "The word <b>them</b> in paragraph 3 refers to __________.", options: { A: "big mistakes", B: "weekly sales", C: "date labels", D: "extra groceries" }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng: extra groceries." }, evidence: "put extra groceries... forget about them." },
          { id: 34, stem: "According to paragraph 4, what helps shoppers buy only what they really need?", options: { A: "Freezing extra portions of cooked food", B: "Checking the back of the fridge twice a day", C: "Planning meals before going to the supermarket", D: "Shopping exclusively during weekly sales" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: lên kế hoạch bữa ăn.", D: "Sai." }, evidence: "Planning meals before going to the supermarket..." },
          { id: 35, stem: "Which of the following is NOT true, according to the passage?", options: { A: "Producing food requires significant amounts of water, land, and energy.", B: "Items past their \"best before\" date always become unsafe to eat immediately.", C: "Food left in landfills releases methane as it breaks down without oxygen.", D: "Freezing leftover portions helps busy families save time on meals later." }, answer: "B", why: { A: "Sai (đúng bài).", B: "Đúng (sai với bài: vẫn ăn được nhiều ngày).", C: "Sai (đúng bài).", D: "Sai (đúng bài)." }, evidence: "remain safe to eat for days." }
        ]
      },
      {
        section_id: 9,
        instruction: "Read the following passage and mark the letter A, B, C, or D on your answer sheet to indicate the best answer to each of the following questions from 36 to 42.",
        passage: {
          paragraphs: [
            "In recent years, the traditional five-day workweek has come under close examination. Across several industries, employers have begun testing a four-day schedule in which employees keep their usual salaries. Supporters say <b>it</b> boosts worker satisfaction and reduces stress, pointing to trial periods when staff took fewer sick days. Beyond improving well-being, advocates claim this shorter week encourages experienced employees to stay longer with their companies.",
            "However, critics warn that reducing working days may not suit every sector. In fields such as healthcare, retail, and manufacturing, businesses rely on constant physical presence to serve customers or keep production lines running. Employers in these industries fear that compressing five days of duties into four could lower service quality or force companies to hire extra staff, raising operating costs. Even in office settings, some researchers admit that the early improvements seen in short trials might fade over time once employees become accustomed to the new routine. A <b>notable</b> concern is that longer daily hours—such as ten-hour shifts—could actually leave working parents more exhausted when picking up children from school.",
            "From a psychological perspective, the impact of a shorter workweek depends heavily on how workers use their extra day off. Several psychologists suggest that an additional rest day allows adults to catch up on sleep, exercise regularly, and spend quality time with family. On the other hand, if managers fail to cut unnecessary meetings and outdated tasks, simply shortening the week can <b>intensify</b> workplace pressure rather than relieve it. Employees may feel forced to rush through deadlines, sacrificing accuracy and creativity in order to finish everything by Thursday evening.",
            "Ultimately, whether a four-day schedule succeeds is unlikely to have a single answer. While knowledge-based firms with flexible deadlines often report smooth transitions, labour-intensive businesses face far steeper obstacles. As economists note, the real goal may not be cutting hours everywhere at once, but redesigning work itself so that productivity is measured by results rather than time spent at a desk."
          ],
          source: "Original passage drafted for practice"
        },
        questions: [
          { id: 36, stem: "What is the passage mainly about?", options: { A: "Practical tips for working parents who have ten-hour shifts", B: "The historical reasons why businesses created the five-day workweek", C: "Proof that every industry should immediately cut working hours", D: "Different perspectives on the benefits and challenges of a four-day workweek" }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng." }, evidence: "Đoạn 1–4." },
          { id: 37, stem: "The word <b>it</b> in paragraph 1 refers to __________.", options: { A: "the traditional five-day workweek", B: "a four-day schedule", C: "worker satisfaction", D: "a trial period" }, answer: "B", why: { A: "Sai.", B: "Đúng: a four-day schedule.", C: "Sai.", D: "Sai." }, evidence: "testing a four-day schedule... Supporters say it..." },
          { id: 38, stem: "The word <b>notable</b> in paragraph 2 is closest in meaning to __________.", options: { A: "minor", B: "secret", C: "significant", D: "sudden" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: significant.", D: "Sai." }, evidence: "A notable concern." },
          { id: 39, stem: "According to paragraph 2, why might a four-day workweek raise operating costs in certain industries?", options: { A: "Businesses may need to employ additional workers to maintain service.", B: "Employees often refuse to work during ten-hour daily shifts.", C: "Companies may have to offer higher salaries to office managers.", D: "Pilot programmes usually require expensive new technology." }, answer: "A", why: { A: "Đúng: hire extra staff.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "force companies to hire extra staff." },
          { id: 40, stem: "Which of the following is NOT true, according to the passage?", options: { A: "Trial periods of a four-day schedule saw employees take fewer sick days.", B: "Healthcare and retail depend heavily on staff being physically present.", C: "Rushing to meet deadlines can harm both accuracy and creativity at work.", D: "Early positive results from short trials are guaranteed to last permanently." }, answer: "D", why: { A: "Sai (đúng bài).", B: "Sai (đúng bài).", C: "Sai (đúng bài).", D: "Đúng (sai với bài: might fade over time)." }, evidence: "might fade over time." },
          { id: 41, stem: "The word <b>intensify</b> in paragraph 3 is closest in meaning to __________.", options: { A: "explain", B: "avoid", C: "increase", D: "share" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng: increase.", D: "Sai." }, evidence: "intensify workplace pressure." },
          { id: 42, stem: "Which of the following can be inferred from the passage?", options: { A: "A single universal work schedule is unlikely to work equally well for every type of business.", B: "Working parents always perform better on ten-hour shifts than on eight-hour shifts.", C: "Removing all meetings will automatically double productivity in manufacturing plants.", D: "Employees who work four days a week never experience stress or burnout." }, answer: "A", why: { A: "Đúng: suy ra từ đoạn 2 và 4.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "unlikely to have a single answer." }
        ]
      },
      {
        section_id: 10,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the sentence that best combines each pair of sentences in the following questions.",
        passage: null,
        questions: [
          { id: 43, stem: "You should read the instructions carefully. You mustn't assemble the machine before then.", options: { A: "Hardly had you assembled the machine when you read the instructions carefully.", B: "Were you to read the instructions carefully, you would assemble the machine.", C: "Only after you have assembled the machine should you read the instructions carefully.", D: "Not until you have read the instructions carefully should you assemble the machine." }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng: đảo ngữ Not until." }, evidence: "Not until... should you..." },
          { id: 44, stem: "Huy doesn't have enough savings. He can't afford a new laptop.", options: { A: "If Huy had enough savings, he will afford a new laptop.", B: "If Huy had enough savings, he could afford a new laptop.", C: "If Huy has enough savings, he can afford a new laptop.", D: "If Huy had enough savings, he couldn't afford a new laptop." }, answer: "B", why: { A: "Sai.", B: "Đúng: câu điều kiện loại 2.", C: "Sai.", D: "Sai." }, evidence: "If Huy had enough savings, he could..." }
        ]
      },
      {
        section_id: 11,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the underlined part that needs correction in each of the following questions.",
        passage: null,
        questions: [
          { id: 45, stem: "Many of <u>the athletes</u> forgot to bring <u>his</u> water bottles to the morning <u>training session</u> <u>yesterday</u>.", options: { A: "the athletes", B: "his", C: "training session", D: "yesterday" }, answer: "B", why: { A: "Sai.", B: "Đúng (lỗi): sửa his -> their.", C: "Sai.", D: "Sai." }, evidence: "his -> their." },
          { id: 46, stem: "Our club <u>visits</u> the local history museum and <u>took</u> lots of photos <u>there</u> <u>last month</u>.", options: { A: "visits", B: "took", C: "there", D: "last month" }, answer: "A", why: { A: "Đúng (lỗi): sửa visits -> visited.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "visits -> visited." },
          { id: 47, stem: "The <u>newly</u> appointed director earned deep <u>respect</u> by maintaining a <u>considerable</u> attitude towards every <u>junior</u> staff member.", options: { A: "newly", B: "respect", C: "considerable", D: "junior" }, answer: "C", why: { A: "Sai.", B: "Sai.", C: "Đúng (lỗi): sửa considerable -> considerate.", D: "Sai." }, evidence: "considerable -> considerate." }
        ]
      },
      {
        section_id: 12,
        instruction: "Mark the letter A, B, C, or D on your answer sheet to indicate the sentence that is closest in meaning to each of the following questions.",
        passage: null,
        questions: [
          { id: 48, stem: "Tuan last visited his hometown three years ago.", options: { A: "Tuan has visited his hometown for three years.", B: "Tuan started visiting his hometown three years ago.", C: "Tuan didn't visit his hometown three years ago.", D: "Tuan hasn't visited his hometown for three years." }, answer: "D", why: { A: "Sai.", B: "Sai.", C: "Sai.", D: "Đúng: hasn't visited for three years." }, evidence: "last visited... ago <-> hasn't V3 for..." },
          { id: 49, stem: "\"I have completed the project,\" Anna said.", options: { A: "Anna said that she had completed the project.", B: "Anna said that I had completed the project.", C: "Anna said that she completed the project.", D: "Anna said that I have completed the project." }, answer: "A", why: { A: "Đúng: lùi thì + đổi đại từ.", B: "Sai.", C: "Sai.", D: "Sai." }, evidence: "she had completed." },
          { id: 50, stem: "It is possible that she will arrive late for the concert.", options: { A: "She must arrive late for the concert.", B: "She might arrive late for the concert.", C: "She can't arrive late for the concert.", D: "She shouldn't arrive late for the concert." }, answer: "B", why: { A: "Sai.", B: "Đúng: might diễn tả khả năng.", C: "Sai.", D: "Sai." }, evidence: "It is possible that -> might." }
        ]
      }
    ]
  };

  let currentMode = null;
  let isMcqMode = false;
  let isExamMode = false; // [MODULE: THPT_EXAM_402]
  let helpUsageCount = 0; // Tổng số lần sử dụng trợ giúp (dịch)
  let QUESTIONS = [];
  let SESSION_SIZE = 50;
  let ACTIVE_QUESTIONS = [];
  let started = false, submitted = false, isPaused = false;
  let startTimestamp = null, endTimestamp = null;
  let timerInterval = null, elapsedSeconds = 0;
  let useCountdown = false, countdownTotalSec = 0, remainingSec = 0;
  let dictionaryCache = {};
  let firstMissingId = null;

  const ALL_TENSES = [
    "Present Simple","Present Continuous","Present Perfect","Present Perfect Continuous",
    "Past Simple","Past Continuous","Past Perfect","Past Perfect Continuous",
    "Future Simple","Future Continuous","Future Perfect","Future Perfect Continuous"
  ];

  const headerTitle = document.getElementById('headerTitle');
  const headerSubtitle = document.getElementById('headerSubtitle');
  const btnBackMode = document.getElementById('btnBackMode');
  const modeSelectorScreen = document.getElementById('modeSelectorScreen');
  const btnChooseTense = document.getElementById('btnChooseTense');
  const btnChoosePrep = document.getElementById('btnChoosePrep');
  const btnChooseDigital = document.getElementById('btnChooseDigital');
  const btnChooseElearning = document.getElementById('btnChooseElearning');
  const btnChooseThptExam = document.getElementById('btnChooseThptExam'); // [MODULE: THPT_EXAM_402]
  const btnExportPdf = document.getElementById('btnExportPdf'); // [MODULE: THPT_EXAM_402]
  const helpUsageCountEl = document.getElementById('helpUsageCount');

  const mcqUploadScreen = document.getElementById('mcqUploadScreen');
  const mcqUploadTitle = document.getElementById('mcqUploadTitle');
  const mcqFileInput = document.getElementById('mcqFileInput');
  const mcqUploadStatus = document.getElementById('mcqUploadStatus');
  const englishOnlyStats = document.getElementById('englishOnlyStats');

  const container = document.getElementById('questionsContainer');
  const setupPanel = document.getElementById('setupPanel');
  const controlsBar = document.getElementById('controlsBar');
  const btnStart = document.getElementById('btnStart');
  const btnSubmit = document.getElementById('btnSubmit');
  const btnApplySetup = document.getElementById('btnApplySetup');
  const footer = document.getElementById('footer');
  const incompleteModal = document.getElementById('incompleteModal');
  const summarySection = document.getElementById('summarySection');
  const sessionInfo = document.getElementById('sessionInfo');
  const numQuestionsSel = document.getElementById('numQuestions');
  const useCountdownChk = document.getElementById('useCountdown');
  const countdownMinutesInp = document.getElementById('countdownMinutes');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const scrollBottomBtn = document.getElementById('scrollBottomBtn');
  const vocabPopup = document.getElementById('vocabPopup');
  const breakdownTitle = document.getElementById('breakdownTitle');

  const hourglassBubble = document.getElementById('hourglassBubble');
  const timerText = document.getElementById('timerText');
  const progressBubble = document.getElementById('progressBubble');
  const calendarPopup = document.getElementById('calendarPopup');
  const calendarGrid = document.getElementById('calendarGrid');
  const calSummaryText = document.getElementById('calSummaryText');

  function updateHelpCounterDisplay() {
    if (helpUsageCountEl) helpUsageCountEl.textContent = String(helpUsageCount);
  }

  /* === [MODULE: THPT_EXAM_402] Khởi tạo & render đề thi chuẩn Bộ GD&ĐT === */
  function selectThptExamMode() {
    currentMode = 'thpt_402';
    isMcqMode = false;
    isExamMode = true;
    helpUsageCount = 0;
    updateHelpCounterDisplay();

    started = false;
    submitted = false;
    isPaused = false;
    clearInterval(timerInterval);

    const meta = THPT_EXAM_402_DATA.meta;
    ACTIVE_QUESTIONS = THPT_EXAM_402_DATA.sections.flatMap((sec, sIdx) =>
      sec.questions.map((q, qIdx) => ({
        ...q,
        displayNum: q.id,
        sectionId: sec.section_id || sIdx + 1,
        sectionInstruction: sec.instruction,
        sectionPassage: qIdx === 0 ? sec.passage : null
      }))
    );
    SESSION_SIZE = ACTIVE_QUESTIONS.length;

    useCountdown = true;
    countdownTotalSec = 60 * 60; // Đếm ngược 60 phút
    remainingSec = countdownTotalSec;

    headerTitle.textContent = `📝 ${meta.ten_ky_thi}`;
    headerSubtitle.textContent = `${meta.mon_thi} • Mã đề ${meta.ma_de} • ${meta.thoi_gian}`;
    btnBackMode.style.display = 'inline-flex';
    modeSelectorScreen.style.display = 'none';
    setupPanel.style.display = 'none';
    mcqUploadScreen.style.display = 'none';
    sessionInfo.style.display = 'none';
    summarySection.classList.remove('show');
    englishOnlyStats.style.display = 'none';
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');

    renderThptExamSheet();
    buildCalendarGrid();
    updateProgress();

    container.style.display = 'block';
    controlsBar.style.display = 'flex';
    btnStart.disabled = false;
    btnStart.style.display = 'inline-flex';
    footer.style.display = 'flex';
    btnSubmit.disabled = false;
    btnSubmit.textContent = 'Nộp bài';
    if (btnExportPdf) btnExportPdf.style.display = 'inline-flex';
    updateScrollButtons();
  }

  function wrapExamWordsForTranslate(htmlText) {
    const holder = document.createElement('div');
    holder.innerHTML = htmlText;
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.nodeValue.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (/^\s+$/.test(part) || !part) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const clean = part.replace(/[^A-Za-z'-]/g, '');
            if (clean.length >= 2) {
              const span = document.createElement('span');
              span.className = 'word';
              span.dataset.word = clean;
              span.textContent = part;
              frag.appendChild(span);
            } else {
              frag.appendChild(document.createTextNode(part));
            }
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE && !node.closest('input, label')) {
        Array.from(node.childNodes).forEach(walk);
      }
    };
    walk(holder);
    return holder.innerHTML;
  }

  function renderThptExamSheet() {
    const meta = THPT_EXAM_402_DATA.meta;
    const sectionsHtml = THPT_EXAM_402_DATA.sections.map(sec => {
      let passageHtml = '';
      if (sec.passage && Array.isArray(sec.passage.paragraphs)) {
        const paras = sec.passage.paragraphs.map(p => `<p>${wrapExamWordsForTranslate(p)}</p>`).join('');
        passageHtml = `
          <div class="exam-passage-box">
            ${paras}
            <div class="exam-passage-source">${sec.passage.source || ''}</div>
          </div>
        `;
      }

      const qsHtml = sec.questions.map(q => {
        const optHtml = ['A', 'B', 'C', 'D'].map(letter => `
          <label class="mcq-option" id="opt-lbl-${q.id}-${letter}">
            <input type="radio" name="exam-${q.id}" value="${letter}" data-qid="${q.id}">
            <span><strong>${letter}.</strong> ${wrapExamWordsForTranslate(q.options[letter] || '')}</span>
          </label>
        `).join('');

        const whyItems = ['A', 'B', 'C', 'D'].map(letter =>
          `<li><strong>${letter}:</strong> ${q.why?.[letter] || ''}</li>`
        ).join('');

        return `
          <div class="exam-question-item" id="q-${q.id}">
            <div class="q-num">Question ${q.id}</div>
            <div class="exam-stem">${wrapExamWordsForTranslate(q.stem)}</div>
            <div class="exam-options-grid">${optHtml}</div>
            <div class="feedback" id="fb-${q.id}"></div>
            <div class="exam-why-box" id="why-${q.id}">
              <strong>Đáp án đúng: ${q.answer}</strong>
              <ul>${whyItems}</ul>
              ${q.evidence ? `<div><em>Căn cứ:</em> ${q.evidence}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');

      return `
        <section class="exam-section-block">
          <div class="exam-section-instruction">${sec.instruction}</div>
          ${passageHtml}
          ${qsHtml}
        </section>
      `;
    }).join('');

    container.innerHTML = `
      <article class="exam-paper-sheet">
        <div class="exam-header-grid">
          <div class="exam-header-left">
            <div><strong>${meta.bo_giao_duc}</strong></div>
            <div><u>ĐỀ THI CHÍNH THỨC (THAM KHẢO)</u></div>
          </div>
          <div class="exam-header-right">
            <div><strong>${meta.ten_ky_thi}</strong></div>
            <div>${meta.mon_thi}</div>
            <div>Thời gian làm bài: ${meta.thoi_gian}</div>
            <div class="exam-code-box">Mã đề thi ${meta.ma_de}</div>
          </div>
        </div>
        ${sectionsHtml}
      </article>
    `;

    container.querySelectorAll('input[type="radio"]').forEach(r => {
      r.addEventListener('change', updateProgress);
    });

    // Tái sử dụng tính năng dịch double-click cho phần luyện đề thi
    container.querySelectorAll('.word').forEach(el => {
      el.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        helpUsageCount += 1;
        updateHelpCounterDisplay();
        showVocabPopup(el.dataset.word, e.pageX, e.pageY);
      });
    });
  }

  function exportExamPdfOnly() {
    document.body.classList.add('printing-exam-only');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-exam-only'), 500);
  }
  /* === [END MODULE: THPT_EXAM_402] === */

  function populateCountOptions(cfg) {
    const maxAvailable = QUESTIONS.length || cfg.defaultCount;
    const validOpts = cfg.questionCountOptions.filter(n => n <= maxAvailable);
    const finalOpts = validOpts.length ? validOpts : [maxAvailable];
    numQuestionsSel.innerHTML = finalOpts.map(n => {
      const sel = n === Math.min(cfg.defaultCount, maxAvailable) ? ' selected' : '';
      return `<option value="${n}"${sel}>${n} câu</option>`;
    }).join('');
  }

  function getItemTopic(q) {
    return q.category || q.tense || "General";
  }

  function parseQuestionsPayload(rawText) {
    let cleaned = rawText.trim();
    cleaned = cleaned.replace(/^(?:const|let|var)\s+QUESTIONS\s*=\s*/i, '');
    cleaned = cleaned.replace(/;\s*$/, '').trim();
    cleaned = cleaned.replace(/,\s*([\]}])/g, '$1');

    try {
      return JSON.parse(cleaned);
    } catch (jsonErr) {
      const parsed = (new Function('return (' + cleaned + ');'))();
      if (!Array.isArray(parsed)) throw new Error('Dữ liệu không phải là một mảng hợp lệ.');
      return parsed;
    }
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function parseMcqTxt(rawText) {
    const normalized = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    const blocks = normalized.split(/(?=^Câu\s+\d+\s*[:.])/gm);
    const parsed = [];

    blocks.forEach(block => {
      const trimmed = block.trim();
      if (!trimmed) return;
      const lines = trimmed.split('\n').map(l => l.trim()).filter(Boolean);
      if (lines.length < 3) return;

      const headerMatch = lines[0].match(/^Câu\s+(\d+)\s*[:.]\s*(.+)$/i);
      if (!headerMatch) return;

      const origId = parseInt(headerMatch[1], 10);
      let questionText = headerMatch[2].trim();
      const options = {};
      let answerLetter = '';
      let readingQuestion = true;

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const ansMatch = line.match(/^Đáp\s*án\s*[:.]\s*([a-d])/i);
        if (ansMatch) {
          answerLetter = ansMatch[1].toLowerCase();
          readingQuestion = false;
          continue;
        }
        const optMatch = line.match(/^([a-d])[.)]\s*(.+)$/i);
        if (optMatch) {
          options[optMatch[1].toLowerCase()] = optMatch[2].trim();
          readingQuestion = false;
          continue;
        }
        if (readingQuestion) {
          questionText += ' ' + line;
        }
      }

      const optKeys = ['a', 'b', 'c', 'd'].filter(k => options[k] !== undefined);
      if (optKeys.length >= 2 && answerLetter && options[answerLetter] !== undefined) {
        parsed.push({
          id: origId,
          question: questionText,
          options: optKeys.map(k => ({ origKey: k, text: options[k] })),
          correctOrigKey: answerLetter
        });
      }
    });

    return parsed;
  }

  function selectMcqMode(modeKey) {
    const cfg = MCQ_MODE_CONFIG[modeKey];
    if (!cfg) return;

    currentMode = modeKey;
    isMcqMode = true;
    isExamMode = false;
    if (btnExportPdf) btnExportPdf.style.display = 'none';
    QUESTIONS = [];
    ACTIVE_QUESTIONS = [];
    started = false;
    submitted = false;
    isPaused = false;
    clearInterval(timerInterval);

    headerTitle.textContent = cfg.title;
    headerSubtitle.textContent = cfg.subtitle;
    btnBackMode.style.display = 'inline-flex';
    modeSelectorScreen.style.display = 'none';
    setupPanel.style.display = 'none';
    sessionInfo.style.display = 'none';
    controlsBar.style.display = 'none';
    container.style.display = 'none';
    footer.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');
    englishOnlyStats.style.display = 'none';
    updateScrollButtons();

    mcqUploadTitle.textContent = `Tải lên ngân hàng câu hỏi (.txt) – ${cfg.title}`;
    mcqFileInput.value = '';
    mcqUploadStatus.className = 'upload-status';
    mcqUploadStatus.textContent = 'Chưa có file nào được chọn.';
    mcqUploadScreen.style.display = 'block';
  }

  mcqFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseMcqTxt(text);
      if (!parsed.length) {
        mcqUploadStatus.className = 'upload-status err';
        mcqUploadStatus.textContent = 'Không tìm thấy câu hỏi hợp lệ. Vui lòng kiểm tra lại định dạng file .txt.';
        controlsBar.style.display = 'none';
        btnStart.disabled = true;
        return;
      }

      QUESTIONS = parsed;
      SESSION_SIZE = Math.min(50, QUESTIONS.length);
      const picked = shuffleArray(QUESTIONS).slice(0, SESSION_SIZE);
      const displayLabels = ['a', 'b', 'c', 'd'];

      ACTIVE_QUESTIONS = picked.map((q, idx) => {
        const shuffledOpts = shuffleArray(q.options).map((opt, oIdx) => ({
          label: displayLabels[oIdx] || String(oIdx + 1),
          text: opt.text,
          isCorrect: opt.origKey === q.correctOrigKey
        }));
        return {
          id: idx + 1,
          origId: q.id,
          displayNum: idx + 1,
          question: q.question,
          options: shuffledOpts
        };
      });

      mcqUploadStatus.className = 'upload-status ok';
      mcqUploadStatus.textContent = `Đã đọc ${QUESTIONS.length} câu hỏi. Sẵn sàng làm ngẫu nhiên ${SESSION_SIZE} câu (đã xáo trộn đáp án).`;

      useCountdown = false;
      countdownTotalSec = 0;
      remainingSec = 0;

      renderMcqQuestions();
      buildCalendarGrid();
      updateProgress();

      container.style.display = 'block';
      controlsBar.style.display = 'flex';
      btnStart.disabled = false;
      btnStart.style.display = 'inline-flex';
    };
    reader.readAsText(file, 'utf-8');
  });

  function renderMcqQuestions() {
    container.innerHTML = '';
    ACTIVE_QUESTIONS.forEach(q => {
      const card = document.createElement('div');
      card.className = 'question-card';
      card.id = `q-${q.id}`;
      const optsHtml = q.options.map((opt, i) => `
        <label class="mcq-option" id="opt-lbl-${q.id}-${i}">
          <input type="radio" name="mcq-${q.id}" value="${opt.label}" data-qid="${q.id}">
          <span><strong>${opt.label}.</strong> ${opt.text}</span>
        </label>
      `).join('');
      card.innerHTML = `
        <div class="q-num">Câu ${q.displayNum} <span style="color:var(--muted);font-weight:400">(gốc #${q.origId})</span></div>
        <div class="q-sentence">${q.question}</div>
        <div class="mcq-options">${optsHtml}</div>
        <div class="feedback" id="fb-${q.id}"></div>
      `;
      container.appendChild(card);
    });
    container.querySelectorAll('input[type="radio"]').forEach(r => {
      r.addEventListener('change', updateProgress);
    });
  }

  async function selectMode(modeKey) {
    const cfg = MODE_CONFIG[modeKey];
    if (!cfg) return;

    currentMode = modeKey;
    isMcqMode = false;
    isExamMode = false;
    if (btnExportPdf) btnExportPdf.style.display = 'none';
    mcqUploadScreen.style.display = 'none';
    englishOnlyStats.style.display = 'block';
    QUESTIONS = [];
    ACTIVE_QUESTIONS = [];
    started = false;
    submitted = false;
    isPaused = false;
    clearInterval(timerInterval);

    headerTitle.textContent = cfg.title;
    headerSubtitle.textContent = cfg.subtitle;
    breakdownTitle.textContent = cfg.breakdownLabel;
    btnBackMode.style.display = 'inline-flex';
    modeSelectorScreen.style.display = 'none';

    setupPanel.style.display = 'flex';
    sessionInfo.style.display = 'block';
    sessionInfo.textContent = 'Đang tải kho câu hỏi, vui lòng chờ...';
    controlsBar.style.display = 'flex';
    btnApplySetup.disabled = true;
    btnApplySetup.textContent = 'Đang tải dữ liệu...';
    btnStart.disabled = true;
    btnStart.style.display = 'inline-flex';
    container.style.display = 'block';
    container.innerHTML = '<p style="text-align:center;color:var(--muted);padding:2rem 1rem;">Hãy chọn số câu và nhấn <strong>Tạo đề</strong> để bắt đầu.</p>';
    footer.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');
    updateScrollButtons();

    try {
      const response = await fetch(cfg.dataUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rawText = await response.text();
      const data = parseQuestionsPayload(rawText);
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('Danh sách câu hỏi trống.');
      }
      QUESTIONS = data;
      populateCountOptions(cfg);
      btnApplySetup.disabled = false;
      btnApplySetup.textContent = 'Tạo đề';
      sessionInfo.textContent = `Chọn số câu và nhấn “Tạo đề”`;
    } catch (err) {
      console.error('Lỗi tải dữ liệu câu hỏi:', err);
      btnApplySetup.textContent = 'Lỗi tải dữ liệu';
      sessionInfo.textContent = 'Không thể tải hoặc parse file câu hỏi.';
    }
  }

  btnChooseTense.addEventListener('click', () => selectMode('tense'));
  btnChoosePrep.addEventListener('click', () => selectMode('prepositions'));
  btnChooseDigital.addEventListener('click', () => selectMcqMode('digital'));
  btnChooseElearning.addEventListener('click', () => selectMcqMode('elearning'));
  btnChooseThptExam?.addEventListener('click', selectThptExamMode);
  btnExportPdf?.addEventListener('click', exportExamPdfOnly);

  btnBackMode.addEventListener('click', () => {
    clearInterval(timerInterval);
    currentMode = null;
    isMcqMode = false;
    isExamMode = false;
    if (btnExportPdf) btnExportPdf.style.display = 'none';
    started = false;
    submitted = false;
    isPaused = false;
    headerTitle.textContent = '📘 Trung tâm Luyện tập Ngữ pháp Tiếng Anh';
    headerSubtitle.textContent = 'Chọn chế độ luyện tập: Thì (Tense) hoặc Giới từ (Prepositions)';
    btnBackMode.style.display = 'none';
    setupPanel.style.display = 'none';
    mcqUploadScreen.style.display = 'none';
    sessionInfo.style.display = 'none';
    controlsBar.style.display = 'none';
    container.style.display = 'none';
    footer.style.display = 'none';
    summarySection.classList.remove('show');
    hourglassBubble.classList.remove('show', 'paused', 'warning');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');
    updateScrollButtons();
    modeSelectorScreen.style.display = 'block';
  });

  useCountdownChk.addEventListener('change', () => {
    countdownMinutesInp.disabled = !useCountdownChk.checked;
  });

  btnApplySetup.addEventListener('click', () => {
    if (!QUESTIONS.length) {
      alert('Dữ liệu câu hỏi chưa sẵn sàng!');
      return;
    }
    SESSION_SIZE = Math.min(parseInt(numQuestionsSel.value, 10) || 50, QUESTIONS.length);
    useCountdown = useCountdownChk.checked;
    countdownTotalSec = useCountdown ? Math.max(1, parseInt(countdownMinutesInp.value, 10) || 15) * 60 : 0;
    remainingSec = countdownTotalSec;

    selectRandomQuestions();
    renderQuestions();
    buildCalendarGrid();

    setupPanel.style.display = 'none';
    sessionInfo.style.display = 'none';
    sessionInfo.textContent = '';

    btnStart.disabled = false;
    btnStart.style.display = 'inline-flex';
    updateProgress();
  });

  function selectRandomQuestions() {
    if (currentMode === 'tense') {
      const byTense = {};
      ALL_TENSES.forEach(t => byTense[t] = []);
      QUESTIONS.forEach(q => { if (byTense[q.tense]) byTense[q.tense].push(q); });
      const selected = [];
      const usedIds = new Set();
      const perTense = Math.max(1, Math.floor(SESSION_SIZE / 12));
      ALL_TENSES.forEach(t => {
        const pool = byTense[t].filter(q => !usedIds.has(q.id));
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const take = Math.min(perTense, pool.length);
        for (let k = 0; k < take; k++) {
          selected.push(pool[k]);
          usedIds.add(pool[k].id);
        }
      });
      const remaining = QUESTIONS.filter(q => !usedIds.has(q.id));
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      while (selected.length < SESSION_SIZE && remaining.length) selected.push(remaining.pop());
      for (let i = selected.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selected[i], selected[j]] = [selected[j], selected[i]];
      }
      ACTIVE_QUESTIONS = selected.slice(0, SESSION_SIZE);
    } else {
      const pool = [...QUESTIONS];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      ACTIVE_QUESTIONS = pool.slice(0, SESSION_SIZE);
    }
    ACTIVE_QUESTIONS.forEach((q, idx) => q.displayNum = idx + 1);
  }

  function renderQuestions() {
    const cfg = MODE_CONFIG[currentMode] || MODE_CONFIG.tense;
    container.innerHTML = '';
    ACTIVE_QUESTIONS.forEach(q => {
      const card = document.createElement('div');
      card.className = 'question-card';
      card.id = `q-${q.id}`;
      const wordsHtml = q.sentence.split(/(\s+)/).map(token => {
        if (/_{2,}/.test(token)) return '<span class="blank">______</span>';
        if (/^\s+$/.test(token)) return token;
        const clean = token.replace(/[.,!?;:'"()]/g, '');
        if (!clean) return token;
        return `<span class="word" data-word="${clean}">${token}</span>`;
      }).join('');
      const multiHint = q.blanks > 1
        ? `<div class="hint">💡 Nhiều chỗ trống → nhập cách nhau bởi dấu phẩy (vd: had, finished)</div>` : '';
      card.innerHTML = `
        <div class="q-num">Câu ${q.displayNum} <span style="color:var(--muted);font-weight:400">(gốc #${q.id})</span></div>
        <div class="q-sentence">${wordsHtml}</div>
        <div class="vi-meaning" id="vi-${q.id}"></div>
        <div class="input-wrap">
          <input type="text" class="answer-input" id="input-${q.id}"
                 placeholder="${cfg.inputPlaceholder}" autocomplete="off" spellcheck="false">
          ${multiHint}
        </div>
        <div class="feedback" id="fb-${q.id}"></div>
      `;
      container.appendChild(card);
    });
    document.querySelectorAll('.answer-input').forEach(inp => {
      inp.addEventListener('input', updateProgress);
    });
    container.querySelectorAll('.word').forEach(el => {
      el.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        helpUsageCount += 1;
        updateHelpCounterDisplay();
        showVocabPopup(el.dataset.word, e.pageX, e.pageY);
      });
    });
  }

  function buildCalendarGrid() {
    calendarGrid.innerHTML = '';
    ACTIVE_QUESTIONS.forEach(q => {
      const cell = document.createElement('div');
      cell.className = 'cal-cell';
      cell.id = `cal-cell-${q.id}`;
      cell.textContent = q.displayNum;
      cell.addEventListener('click', (e) => {
        e.stopPropagation();
        calendarPopup.classList.remove('show');
        const targetCard = document.getElementById(`q-${q.id}`);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            const inp = document.getElementById(`input-${q.id}`);
            if (inp && !submitted) inp.focus();
          }, 350);
        }
      });
      calendarGrid.appendChild(cell);
    });
  }

  progressBubble.addEventListener('click', (e) => {
    e.stopPropagation();
    calendarPopup.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!vocabPopup.contains(e.target)) vocabPopup.classList.remove('show');
    if (!calendarPopup.contains(e.target) && !progressBubble.contains(e.target)) {
      calendarPopup.classList.remove('show');
    }
  });

  const translationCache = {};

  async function translateToVi(text) {
    const cleanText = (text || '').trim();
    if (!cleanText) return '';
    if (translationCache[cleanText]) return translationCache[cleanText];

    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanText)}&langpair=en|vi`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('translate failed');
      const json = await res.json();
      const translated = json?.responseData?.translatedText || '';

      if (!translated || /MYMEMORY WARNING/i.test(translated)) {
        return '';
      }
      translationCache[cleanText] = translated;
      return translated;
    } catch (_) {
      return '';
    }
  }

  async function showVocabPopup(word, x, y) {
    const w = word.toLowerCase().replace(/[^a-z'-]/g, '');
    if (!w || w.length < 2) return;

    vocabPopup.innerHTML = '<div style="padding:0.5rem">Đang tra từ và dịch tiếng Việt...</div>';
    vocabPopup.classList.add('show');

    let left = x - 150;
    if (left < 10) left = 10;
    if (left + 300 > window.innerWidth - 10) left = window.innerWidth - 310;
    vocabPopup.style.left = left + 'px';
    vocabPopup.style.top = (y + 12) + 'px';

    try {
      let data = dictionaryCache[w];
      if (!data) {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w)}`);
        if (!res.ok) throw new Error('not found');
        data = await res.json();
        dictionaryCache[w] = data;
      }

      const entry = Array.isArray(data) ? data[0] : data;
      const phonetic = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text) || '';
      const meanings = entry.meanings || [];

      let pos = '';
      let definition = '';
      let ex = '';
      let note = '';

      if (meanings.length) {
        pos = meanings[0].partOfSpeech || '';
        definition = (meanings[0].definitions && meanings[0].definitions[0]?.definition) || '';
        ex = (meanings[0].definitions && meanings[0].definitions[0]?.example) || '';
        if (!ex && meanings[0].synonyms && meanings[0].synonyms.length) {
          note = 'Đồng nghĩa: ' + meanings[0].synonyms.slice(0, 4).join(', ');
        }
      }

      const [viDefinition, viExample] = await Promise.all([
        definition ? translateToVi(definition) : Promise.resolve(''),
        ex ? translateToVi(ex) : Promise.resolve('')
      ]);

      const exampleHtml = ex
        ? `<div class="vp-note">Ví dụ: ${ex}${viExample ? `<br><strong>Dịch:</strong> ${viExample}` : ''}</div>`
        : '';

      vocabPopup.innerHTML = `
        <div class="vp-word">${entry.word || w}</div>
        <div class="vp-phonetic">${phonetic}</div>
        ${pos ? `<span class="vp-pos">${pos}</span>` : ''}
        ${viDefinition ? `<div class="vp-vi">🇻🇳 ${viDefinition}</div>` : ''}
        <div class="vp-meaning" style="color:#475569;font-size:0.84rem;">🇬🇧 ${definition || 'Không tìm thấy định nghĩa.'}</div>
        ${exampleHtml}
        ${note ? `<div class="vp-note">${note}</div>` : ''}
        <div style="margin-top:0.4rem;font-size:0.75rem;color:#94a3b8">Trợ giúp đã dùng: ${helpUsageCount} • Click ngoài để đóng</div>
      `;
    } catch (err) {
      const directVi = await translateToVi(w);
      vocabPopup.innerHTML = `
        <div class="vp-word">${w}</div>
        ${directVi ? `<div class="vp-vi">🇻🇳 ${directVi}</div>` : '<div class="vp-meaning">Không tìm thấy hoặc lỗi mạng.</div>'}
        <div style="margin-top:0.4rem;font-size:0.75rem;color:#94a3b8">Trợ giúp đã dùng: ${helpUsageCount} • Click ngoài để đóng</div>
      `;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(Math.abs(sec)));
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${m}:${ss}`;
  }

  function formatFullDuration(sec) {
    const s = Math.max(0, Math.floor(Math.abs(sec)));
    const mins = (s / 60).toFixed(2);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    const clock = h > 0 ? `${h.toString().padStart(2, '0')}:${m}:${ss}` : `${m}:${ss}`;
    return `${mins} phút (${clock})`;
  }

  hourglassBubble.addEventListener('click', () => {
    if (!started || submitted) return;
    isPaused = !isPaused;
    hourglassBubble.classList.toggle('paused', isPaused);
  });

  function startTimer() {
    startTimestamp = new Date();
    elapsedSeconds = 0;
    isPaused = false;
    remainingSec = countdownTotalSec;

    btnStart.style.display = 'none';
    controlsBar.style.display = 'none';
    if (isMcqMode) {
      mcqUploadScreen.style.display = 'none';
    }

    hourglassBubble.classList.add('show');
    hourglassBubble.classList.remove('paused', 'warning');
    progressBubble.classList.add('show');
    footer.style.display = 'flex';

    timerText.textContent = useCountdown ? formatMMSS(remainingSec) : '00:00';

    timerInterval = setInterval(() => {
      if (isPaused) return;

      elapsedSeconds++;
      if (useCountdown) {
        remainingSec = Math.max(0, countdownTotalSec - elapsedSeconds);
        timerText.textContent = formatMMSS(remainingSec);
        if (remainingSec <= 60 || remainingSec / countdownTotalSec <= 0.1) {
          hourglassBubble.classList.add('warning');
        } else {
          hourglassBubble.classList.remove('warning');
        }
        if (remainingSec <= 0) {
          clearInterval(timerInterval);
          alert('⏰ Hết thời gian! Bài sẽ được nộp tự động.');
          doSubmit(true);
        }
      } else {
        timerText.textContent = formatMMSS(elapsedSeconds);
        hourglassBubble.classList.remove('warning');
      }
    }, 1000);
  }

  function updateProgress() {
    let filled = 0;
    ACTIVE_QUESTIONS.forEach(q => {
      let hasVal = false;
      if (isExamMode) {
        hasVal = !!document.querySelector(`input[name="exam-${q.id}"]:checked`);
      } else if (isMcqMode) {
        hasVal = !!document.querySelector(`input[name="mcq-${q.id}"]:checked`);
      } else {
        const inp = document.getElementById(`input-${q.id}`);
        hasVal = !!(inp && inp.value.trim());
      }
      const calCell = document.getElementById(`cal-cell-${q.id}`);
      if (hasVal) filled++;
      if (calCell) {
        calCell.classList.toggle('done', hasVal);
      }
    });
    const label = `${filled}/${SESSION_SIZE}`;
    progressBubble.textContent = label;
    calSummaryText.textContent = label;
  }

  function normalize(str) {
    return str.toLowerCase().replace(/['’]/g, "'").replace(/\s+/g, ' ').trim();
  }
  function expandContractions(s) {
    const map = {
      "don't":"do not","doesn't":"does not","won't":"will not","can't":"cannot",
      "isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not",
      "hasn't":"has not","haven't":"have not","hadn't":"had not","didn't":"did not",
      "couldn't":"could not","wouldn't":"would not","shouldn't":"should not"
    };
    let out = s;
    Object.keys(map).forEach(k => { out = out.replace(new RegExp('\\b'+k+'\\b','gi'), map[k]); });
    return out;
  }
  function getAcceptableAnswers(raw) {
    const alts = raw.split('/').map(a => a.trim());
    const results = new Set();
    alts.forEach(alt => {
      if (alt.includes('...')) {
        const parts = alt.split('...').map(p => p.trim()).filter(Boolean);
        if (parts.length === 2) {
          results.add(normalize(parts[0]+' '+parts[1]));
          results.add(normalize(parts[0]+', '+parts[1]));
        }
      } else results.add(normalize(alt));
    });
    return [...results].flatMap(r => [r, expandContractions(r)]);
  }
  function levenshtein(a, b) {
    const m=a.length, n=b.length;
    const dp = Array.from({length:m+1},()=>new Array(n+1).fill(0));
    for(let i=0;i<=m;i++) dp[i][0]=i;
    for(let j=0;j<=n;j++) dp[0][j]=j;
    for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)
      dp[i][j] = a[i-1]===b[j-1] ? dp[i-1][j-1] : 1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
    return dp[m][n];
  }
  function checkAnswer(userVal, correctRaw) {
    const user = normalize(userVal);
    if (!user) return {correct:false, isTypo:false, closest:null};
    const userExp = normalize(expandContractions(user));
    const userNoComma = normalize(userExp.replace(/,/g,' '));
    const acceptables = getAcceptableAnswers(correctRaw);
    for (const a of acceptables) {
      if (a===user || a===userExp || a===userNoComma || normalize(a.replace(/,/g,' '))===userNoComma)
        return {correct:true, isTypo:false, closest:a};
    }
    let bestDist=Infinity, bestAns=null;
    for (const a of acceptables) {
      const d = levenshtein(userNoComma, normalize(a.replace(/,/g,' ')));
      if (d < bestDist) { bestDist=d; bestAns=a; }
    }
    if (bestDist <= 2 && bestAns && Math.abs(userNoComma.length - bestAns.length) <= 3)
      return {correct:false, isTypo:true, closest:bestAns, distance:bestDist};
    return {correct:false, isTypo:false, closest:bestAns};
  }
  function detectUserTense(userInput) {
    const a = normalize(expandContractions(userInput));
    if (/will have been/.test(a)) return "Future Perfect Continuous";
    if (/will have \w+/.test(a) && !/been/.test(a)) return "Future Perfect";
    if (/will be \w+ing/.test(a)) return "Future Continuous";
    if (/^will |^will not /.test(a)) return "Future Simple";
    if (/had been/.test(a)) return "Past Perfect Continuous";
    if (/ had \w+/.test(a) && !/been/.test(a)) return "Past Perfect";
    if (/(have|has) been/.test(a)) return "Present Perfect Continuous";
    if (/(have|has) \w+/.test(a) && !/been/.test(a)) return "Present Perfect";
    if (/(was|were) \w+ing/.test(a)) return "Past Continuous";
    if (/(am|is|are) \w+ing/.test(a)) return "Present Continuous";
    if (/did not|didn't|ed$|went|saw|took|made|came|left|bought|sold|built|flew|spoke|wrote|read|felt|sent|chose|lost|drove|caught|broke|won|met|drew|drank|ran|found|put|told|kept|began|became|heard|forgot|hurt|sang|swam|stood|spent|wore|grew|knew|gave|brought/.test(a))
      return "Past Simple";
    return "Present Simple";
  }
  const TENSE_TIME = {
    "Present Simple":"present","Present Continuous":"present","Present Perfect":"present","Present Perfect Continuous":"present",
    "Past Simple":"past","Past Continuous":"past","Past Perfect":"past","Past Perfect Continuous":"past",
    "Future Simple":"future","Future Continuous":"future","Future Perfect":"future","Future Perfect Continuous":"future"
  };
  function evaluateSeverity(userInput, correctTopic, correctAnswer, isTypo) {
    if (!userInput || !userInput.trim())
      return {level:"very", label:"Rất nghiêm trọng", reason:"Bỏ trống đáp án."};
    if (isTypo)
      return {level:"mild", label:"Nhẹ (lỗi chính tả)", reason:`Gần đúng. Có lẽ bạn muốn viết “${correctAnswer}”.`};
    if (currentMode === 'prepositions') {
      return { level:"moderate", label:"Trung bình", reason:`Chưa đúng giới từ trong ngữ cảnh này.` };
    }
    const userTense = detectUserTense(userInput);
    if (userTense === correctTopic)
      return {level:"mild", label:"Nhẹ", reason:`Cùng thì ${correctTopic} nhưng hình thức chưa chính xác.`};
    const ct = TENSE_TIME[correctTopic], ut = TENSE_TIME[userTense];
    if (ct === ut) return {level:"moderate", label:"Trung bình", reason:`Cùng khung thời gian (${ct}) nhưng sai loại thì.`};
    return {level:"serious", label:"Nghiêm trọng", reason:`Cần ${correctTopic}, bạn dùng ${userTense}.`};
  }

  function getMissing() {
    return ACTIVE_QUESTIONS.filter(q => {
      if (isExamMode) return !document.querySelector(`input[name="exam-${q.id}"]:checked`);
      if (isMcqMode) return !document.querySelector(`input[name="mcq-${q.id}"]:checked`);
      const inp = document.getElementById(`input-${q.id}`);
      return !inp || !inp.value.trim();
    });
  }

  function doSubmit(skipCheck=false) {
    if (!started) { alert('Vui lòng nhấn Bắt đầu làm bài trước!'); return; }
    if (submitted) return;
    const missing = getMissing();
    if (missing.length && !skipCheck) {
      document.getElementById('missingCount').textContent = missing.length;
      document.getElementById('missingList').innerHTML = missing.slice(0,15)
        .map(q => `<li>Câu ${q.displayNum} (gốc #${isMcqMode ? q.origId : q.id})</li>`).join('') +
        (missing.length>15 ? `<li>... và ${missing.length-15} câu khác</li>` : '');
      incompleteModal.classList.add('show');
      firstMissingId = missing[0]?.id;
      return;
    }
    submitted = true;
    isPaused = false;
    endTimestamp = new Date();
    clearInterval(timerInterval);

    hourglassBubble.classList.remove('show', 'paused');
    progressBubble.classList.remove('show');
    calendarPopup.classList.remove('show');

    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Đã nộp bài';

    let correctCount = 0, doneCount = 0;

    if (isExamMode) {
      ACTIVE_QUESTIONS.forEach(q => {
        const card = document.getElementById(`q-${q.id}`);
        const fb = document.getElementById(`fb-${q.id}`);
        const whyBox = document.getElementById(`why-${q.id}`);
        const selectedInput = document.querySelector(`input[name="exam-${q.id}"]:checked`);
        const chosen = selectedInput ? selectedInput.value : '';

        card.querySelectorAll('input[type="radio"]').forEach(r => r.disabled = true);
        ['A', 'B', 'C', 'D'].forEach(letter => {
          const lbl = document.getElementById(`opt-lbl-${q.id}-${letter}`);
          if (!lbl) return;
          if (letter === q.answer) lbl.classList.add('correct-choice');
          else if (letter === chosen) lbl.classList.add('wrong-choice');
        });

        if (chosen) doneCount++;
        if (chosen === q.answer) {
          correctCount++;
          card.classList.add('correct');
          fb.className = 'feedback show correct-fb';
          fb.innerHTML = `✓ Chính xác! Đáp án: <strong>${q.answer}</strong>`;
        } else {
          card.classList.add('incorrect');
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `${chosen ? '✗ Sai.' : 'Chưa làm.'} Đáp án đúng: <span class="correct-ans">${q.answer}</span>`;
        }
        if (whyBox) whyBox.classList.add('show');
      });
    } else if (isMcqMode) {
      ACTIVE_QUESTIONS.forEach(q => {
        const card = document.getElementById(`q-${q.id}`);
        const fb = document.getElementById(`fb-${q.id}`);
        const selectedInput = document.querySelector(`input[name="mcq-${q.id}"]:checked`);
        const chosenLabel = selectedInput ? selectedInput.value : '';
        const correctOpt = q.options.find(o => o.isCorrect);

        card.querySelectorAll('input[type="radio"]').forEach(r => r.disabled = true);
        q.options.forEach((opt, i) => {
          const lbl = document.getElementById(`opt-lbl-${q.id}-${i}`);
          if (!lbl) return;
          if (opt.isCorrect) lbl.classList.add('correct-choice');
          else if (opt.label === chosenLabel) lbl.classList.add('wrong-choice');
        });

        if (chosenLabel) doneCount++;
        if (chosenLabel && correctOpt && chosenLabel === correctOpt.label) {
          correctCount++;
          card.classList.add('correct');
          fb.className = 'feedback show correct-fb';
          fb.innerHTML = `✓ Chính xác! Đáp án: <strong>${correctOpt.label}. ${correctOpt.text}</strong>`;
        } else {
          card.classList.add('incorrect');
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `${chosenLabel ? '✗ Sai.' : 'Chưa làm.'} Đáp án đúng: <span class="correct-ans">${correctOpt ? correctOpt.label + '. ' + correctOpt.text : ''}</span>`;
        }
      });
    } else {
      const topicLabel = currentMode === 'prepositions' ? 'Nhóm' : 'Thì';
      const topicStats={}, severityCount={mild:0,moderate:0,serious:0,very:0};
      ACTIVE_QUESTIONS.forEach(q => {
        const topic = getItemTopic(q);
        const inp = document.getElementById(`input-${q.id}`);
        const fb = document.getElementById(`fb-${q.id}`);
        const card = document.getElementById(`q-${q.id}`);
        const viEl = document.getElementById(`vi-${q.id}`);
        const userVal = inp?.value.trim() || '';
        const isDone = !!userVal;
        if (isDone) doneCount++;
        if (!topicStats[topic]) topicStats[topic]={correct:0,total:0};
        if (isDone) topicStats[topic].total++;
        if (viEl) {
          viEl.textContent = '🇻🇳 ' + (q.vi || 'Chưa có bản dịch.');
          viEl.classList.add('show');
        }
        if (!isDone) {
          card.classList.add('incorrect');
          if (inp) inp.classList.add('incorrect');
          severityCount.very++;
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `Chưa làm. Đáp án: <span class="correct-ans">${q.answer}</span>`;
          return;
        }
        const result = checkAnswer(userVal, q.answer);
        if (result.correct) {
          correctCount++;
          topicStats[topic].correct++;
          card.classList.add('correct');
          inp.classList.add('correct');
          fb.className = 'feedback show correct-fb';
          fb.innerHTML = `✓ Đúng! <strong>${topicLabel}:</strong> ${topic}`;
        } else {
          card.classList.add('incorrect');
          inp.classList.add('incorrect');
          const sev = evaluateSeverity(userVal, topic, q.answer, result.isTypo);
          severityCount[sev.level]++;
          fb.className = 'feedback show incorrect-fb';
          fb.innerHTML = `✗ Sai. Đáp án đúng: <span class="correct-ans">${q.answer}</span><br><small>${sev.reason}</small>`;
        }
      });

      const sevLabels = {mild:{t:'Nhẹ',c:'#ca8a04'},moderate:{t:'Trung bình',c:'#ea580c'},
                         serious:{t:'Nghiêm trọng',c:'#dc2626'},very:{t:'Rất nghiêm trọng',c:'#7f1d1d'}};
      let sevHtml = '';
      ['mild','moderate','serious','very'].forEach(k => {
        if (severityCount[k]>0)
          sevHtml += `<div class="stat-box"><div class="label" style="color:${sevLabels[k].c}">${sevLabels[k].t}</div><div class="value">${severityCount[k]}</div></div>`;
      });
      document.getElementById('severityStats').innerHTML = sevHtml || '<p style="grid-column:1/-1;text-align:center;color:var(--success)">Không có lỗi! 🎉</p>';

      const topicHtml = Object.entries(topicStats).filter(([,v])=>v.total>0)
        .sort((a,b)=>b[1].total-a[1].total)
        .map(([t,v]) => {
          const p = Math.round(v.correct/v.total*100);
          return `<div class="tense-item"><span>${t} (${v.correct}/${v.total})</span>
            <div style="display:flex;align-items:center;gap:0.5rem">
              <div class="bar-mini"><div class="bar-mini-fill" style="width:${p}%"></div></div>
              <strong>${p}%</strong></div></div>`;
        }).join('');
      document.getElementById('tenseStats').innerHTML = topicHtml || '<p>Chưa có dữ liệu</p>';
    }

    const percent = SESSION_SIZE > 0 ? Math.round((correctCount / SESSION_SIZE) * 1000) / 10 : 0;
    const score10 = SESSION_SIZE > 0 ? Math.round((correctCount / SESSION_SIZE) * 100) / 10 : 0;
    const grade = getGrade(score10);

    const divisor = doneCount > 0 ? doneCount : SESSION_SIZE;
    const avgSec = divisor > 0 ? (elapsedSeconds / divisor) : 0;
    const avgText = avgSec >= 60
      ? `${Math.floor(avgSec / 60)}p ${Math.round(avgSec % 60)}s`
      : `${avgSec.toFixed(1)}s`;

    document.getElementById('gradeDisplay').textContent = `${grade.letter} (${grade.gpa})`;
    document.getElementById('gradeDisplay').className = 'grade ' + grade.letter[0];
    document.getElementById('gradeDesc').textContent = grade.desc;
    document.getElementById('startTime').textContent = startTimestamp.toLocaleString('vi-VN');
    document.getElementById('endTime').textContent = endTimestamp.toLocaleString('vi-VN');
    document.getElementById('totalTime').textContent = formatFullDuration(elapsedSeconds);
    document.getElementById('avgTimePerQuestion').textContent = `${avgText}/câu`;
    document.getElementById('score10Display').textContent = score10.toFixed(1);
    document.getElementById('gpaDisplay').textContent = grade.gpa;
    document.getElementById('totalDone').textContent = doneCount;
    document.getElementById('totalCorrect').textContent = correctCount;
    document.getElementById('totalWrong').textContent = doneCount - correctCount;
    document.getElementById('percent').textContent = percent + '%';
    updateHelpCounterDisplay();

    summarySection.classList.add('show');
    summarySection.scrollIntoView({behavior:'smooth'});
    incompleteModal.classList.remove('show');

    updateScrollButtons();
  }

  function getGrade(score10) {
    if (score10 >= 9.0) return { letter: 'A',  gpa: '4.0', desc: 'Xuất sắc (9,0 – 10,0)' };
    if (score10 >= 8.0) return { letter: 'B+', gpa: '3.5', desc: 'Khá giỏi (8,0 – 8,9)' };
    if (score10 >= 7.0) return { letter: 'B',  gpa: '3.0', desc: 'Khá (7,0 – 7,9)' };
    if (score10 >= 6.5) return { letter: 'C+', gpa: '2.5', desc: 'Trung bình khá (6,5 – 6,9)' };
    if (score10 >= 5.5) return { letter: 'C',  gpa: '2.0', desc: 'Trung bình (5,5 – 6,4)' };
    if (score10 >= 5.0) return { letter: 'D+', gpa: '1.5', desc: 'Trung bình yếu (5,0 – 5,4)' };
    if (score10 >= 4.0) return { letter: 'D',  gpa: '1.0', desc: 'Đạt (4,0 – 4,9)' };
    return { letter: 'F', gpa: '0.0', desc: 'Không đạt (Dưới 4,0)' };
  }

  function updateScrollButtons() {
    if (!submitted) {
      scrollTopBtn.classList.remove('show');
      scrollBottomBtn.classList.remove('show');
      return;
    }
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (y < 180) {
      scrollTopBtn.classList.remove('show');
      scrollBottomBtn.classList.add('show');
    } else if (y > max - 250) {
      scrollBottomBtn.classList.remove('show');
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.add('show');
      scrollBottomBtn.classList.remove('show');
    }
  }
  scrollTopBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  scrollBottomBtn.addEventListener('click', () => window.scrollTo({top:document.documentElement.scrollHeight, behavior:'smooth'}));
  window.addEventListener('scroll', updateScrollButtons, {passive:true});

  btnStart.addEventListener('click', () => {
    if (started || !ACTIVE_QUESTIONS.length) return;
    started = true;
    startTimer();
    updateProgress();
    if (!isMcqMode && !isExamMode) {
      document.querySelector('.answer-input')?.focus();
    }
  });
  btnSubmit.addEventListener('click', () => doSubmit(false));
  document.getElementById('btnGoToMissing').addEventListener('click', () => {
    incompleteModal.classList.remove('show');
    if (firstMissingId) {
      document.getElementById(`q-${firstMissingId}`)?.scrollIntoView({behavior:'smooth', block:'center'});
      setTimeout(() => {
        if (!isMcqMode && !isExamMode) document.getElementById(`input-${firstMissingId}`)?.focus();
      }, 400);
    }
  });
  document.getElementById('btnSkipSubmit').addEventListener('click', () => doSubmit(true));
  document.getElementById('btnCancelModal').addEventListener('click', () => incompleteModal.classList.remove('show'));
})();
