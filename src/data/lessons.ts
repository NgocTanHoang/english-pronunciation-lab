import { Lesson } from '../types';

export const LESSONS_DATA: Lesson[] = [
  // ==================== LEVEL 0: FOUNDATIONS ====================
  {
    id: 'lesson-0-foundations',
    level: 0,
    levelTitle: 'Level 0 — Foundations',
    title: 'Why English Spelling and Sounds Are Different',
    titleVn: 'Bản chất âm thanh tiếng Anh: Chữ viết (Letter) vs Âm thanh (Sound)',
    description: 'Understand the fundamental difference between letters and phonemes, graphemes, and why IPA is the ultimate tool for pronunciation.',
    descriptionVn: 'Hiểu rõ tại sao tiếng Anh viết một đằng đọc một nẻo, phân biệt Letter vs Phoneme, và tại sao IPA là chìa khóa giải mã phát âm chuẩn.',
    durationMin: 12,
    category: 'foundations',
    tags: ['IPA', 'Phoneme', 'Grapheme', 'Foundations'],
    objectives: [
      'Hiểu rõ sự khác biệt giữa Chữ cái (Letter - 26 chữ) và Âm thanh (Sound/Phoneme - 44 âm)',
      'Biết tại sao cùng một chữ viết có thể phát ra nhiều âm khác nhau (e.g. chữ "a" trong cat, father, about)',
      'Nắm vững khái niệm Bảng ký hiệu ngữ âm quốc tế (IPA) và quy ước gạch chéo / /',
      'Loại bỏ tư duy "đoán mò cách đọc bằng mắt" của người học tiếng Anh',
    ],
    sections: [
      {
        id: 'sec-0-1',
        title: '1. Chữ cái (Letter) vs Âm vị (Phoneme)',
        type: 'explanation',
        contentMarkdown: `Trong tiếng Việt, chữ viết khá gần với âm thanh (chữ nào đọc chữ nấy). Nhưng trong **tiếng Anh**, chỉ có **26 chữ cái (Letters)** nhưng lại có tới **44 âm thanh (Phonemes)**.

* **Letter (Chữ cái):** Là ký tự nhìn thấy được bằng mắt (A, B, C... Z).
* **Phoneme (Âm vị):** Là đơn vị âm thanh nhỏ nhất tạo nên sự khác biệt về nghĩa giữa các từ (ví dụ: /p/, /b/, /iː/, /ɪ/).
* **Grapheme (Chữ biểu âm):** Là chữ cái hoặc tổ hợp chữ cái đại diện cho 1 âm (ví dụ: chữ "sh", "ti", "ch" đều có thể đại diện cho âm /ʃ/).

**Ví dụ kinh điển:**
Từ **"cat"** có 3 chữ cái (c-a-t) và 3 âm thanh (/k-æ-t/).
Nhưng từ **"knight"** có 6 chữ cái (k-n-i-g-h-t) nhưng chỉ có đúng **3 âm thanh** (/n-aɪ-t/)! Chữ "k" và "gh" là chữ câm (silent letters).`,
        keyPoints: [
          '26 chữ cái viết nhưng có 44 âm thanh phát âm.',
          'Không bao giờ dựa vào chữ cái để đoán cách đọc chuẩn.',
          'IPA (International Phonetic Alphabet) là công cụ duy nhất thể hiện chính xác 100% cách đọc.',
        ],
      },
      {
        id: 'sec-0-2',
        title: '2. Vì sao tiếng Anh viết một đằng đọc một nẻo?',
        type: 'explanation',
        contentMarkdown: `Có 3 lý do lịch sử chính:
1. **The Great Vowel Shift (Cuộc dịch chuyển nguyên âm lớn - thế kỷ 15-18):** Cách phát âm các nguyên âm tiếng Anh thay đổi hoàn toàn, nhưng chữ viết đã được cố định từ trước bởi máy in.
2. **Từ mượn phong phú:** Tiếng Anh mượn từ tiếng Pháp (chef -> /ʃef/), tiếng Latinh, tiếng Hy Lạp (chemistry -> /ˈkem.ɪ.stri/), tiếng Đức, v.v.
3. **Hiện tượng Chữ Câm (Silent Letters):** Những âm từng được phát âm trong quá khứ như "k" trong knee, "b" trong debt, "w" trong write... nay đã biến mất trong giọng nói nhưng vẫn được giữ nguyên trên mặt chữ.`,
      },
    ],
    quiz: [
      {
        id: 'q-0-1',
        type: 'multiple-choice',
        difficulty: 1,
        prompt: 'How many letters vs phonemes are there in modern standard English?',
        promptVn: 'Có bao nhiêu chữ cái và bao nhiêu âm vị trong tiếng Anh tiêu chuẩn?',
        options: [
          { id: 'opt-1', text: '26 letters, 26 sounds', isCorrect: false },
          { id: 'opt-2', text: '26 letters, 44 phonemes', isCorrect: true, explanation: 'Chính xác! 26 chữ cái tạo ra 44 âm vị ngữ âm.' },
          { id: 'opt-3', text: '44 letters, 26 sounds', isCorrect: false },
          { id: 'opt-4', text: '24 letters, 48 sounds', isCorrect: false },
        ],
        correctExplanation: 'Tiếng Anh có 26 chữ cái (bảng chữ cái alphabet) nhưng có 44 âm vị (20 nguyên âm và 24 phụ âm).',
        categoryTag: 'foundations',
      },
      {
        id: 'q-0-2',
        type: 'multiple-choice',
        difficulty: 2,
        prompt: 'How many phonemes (sounds) are there in the word "knight"?',
        promptVn: 'Từ "knight" có bao nhiêu âm vị (âm thanh)?',
        options: [
          { id: 'opt-1', text: '6 sounds (/k/, /n/, /ɪ/, /ɡ/, /h/, /t/)', isCorrect: false },
          { id: 'opt-2', text: '3 sounds (/n/, /aɪ/, /t/)', isCorrect: true, explanation: 'Chính xác! "k" và "gh" là chữ câm, "igh" phát âm thành /aɪ/.' },
          { id: 'opt-3', text: '4 sounds (/n/, /aɪ/, /ɡ/, /t/)', isCorrect: false },
          { id: 'opt-4', text: '5 sounds', isCorrect: false },
        ],
        correctExplanation: 'Từ "knight" phiên âm là /naɪt/, gồm 3 âm: /n/, /aɪ/, và /t/.',
        categoryTag: 'foundations',
      },
    ],
  },

  // ==================== LEVEL 1: IPA BASICS & VOICING ====================
  {
    id: 'lesson-1-ipa-basics',
    level: 1,
    levelTitle: 'Level 1 — IPA Basics',
    title: 'The Anatomy of IPA: Vowels, Consonants & Voicing',
    titleVn: 'Giải mã bản đồ IPA: Phân loại Nguyên âm, Phụ âm & Độ rung thanh quản',
    description: 'Master the 3 pillars of phonetics: Vowels vs Consonants, and the crucial concept of Voiced vs Voiceless vibrations.',
    descriptionVn: 'Nắm vững 3 trụ cột ngữ âm: Nguyên âm vs Phụ âm, và khái niệm sống còn: Âm hữu thanh (Voiced) vs Vô thanh (Voiceless).',
    durationMin: 15,
    category: 'foundations',
    tags: ['IPA', 'Voiced', 'Voiceless', 'Vowels', 'Consonants'],
    objectives: [
      'Phân biệt rõ ràng Nguyên âm (Vowels - luồng hơi thông suốt) và Phụ âm (Consonants - có cản trở luồng hơi)',
      'Hiểu rõ cơ chế Rung dây thanh quản (Voiced) và Bật hơi không rung (Voiceless)',
      'Học cách kiểm tra độ rung thanh quản bằng 2 ngón tay đặt lên thanh quản (Adam\'s apple)',
    ],
    sections: [
      {
        id: 'sec-1-1',
        title: '1. Vowels vs Consonants',
        type: 'explanation',
        contentMarkdown: `* **Vowels (Nguyên âm - 20 âm):** Luồng hơi đi từ phổi qua thanh quản thoát ra ngoài **hoàn toàn tự do, không bị bất kỳ bộ phận nào (môi, răng, lưỡi) chặn kín lại**. Mọi nguyên âm đều là **Voiced (Hữu thanh)**.
  * *Monophthongs (Nguyên âm đơn - 12 âm):* Âm giữ nguyên khẩu hình từ đầu đến cuối (/iː/, /ɪ/, /e/, /æ/, /ɑː/, /ɒ/, /ɔː/, /ʊ/, /uː/, /ʌ/, /ɜː/, /ə/).
  * *Diphthongs (Nguyên âm đôi - 8 âm):* Có sự chuyển dịch (glide) mượt mà từ âm này sang âm kia (/eɪ/, /aɪ/, /ɔɪ/, /aʊ/, /əʊ/, /ɪə/, /eə/, /ʊə/).

* **Consonants (Phụ âm - 24 âm):** Luồng hơi bị **cản trở một phần hoặc toàn bộ** bởi môi, răng, lợi hoặc ngạc mềm.`,
      },
      {
        id: 'sec-1-2',
        title: '2. Voiced vs Voiceless (Hữu thanh vs Vô thanh)',
        type: 'explanation',
        contentMarkdown: `Đây là khái niệm **QUAN TRỌNG NHẤT** quyết định 80% độ tự nhiên và là nền tảng của các quy tắc phát âm đuôi -s/-es và -ed!

* **Voiced (Hữu thanh):** Dây thanh quản (Vocal cords) rung lên khi phát âm.
  * Thử nghiệm: Đặt ngón tay lên cổ họng và phát âm /z/, /b/, /d/, /ɡ/, /v/, /ð/, /m/, /n/, /l/, /r/. Bạn sẽ thấy cổ họng rung rè rè rõ rệt!
* **Voiceless (Vô thanh):** Dây thanh quản mở rộng, không rung. Âm thanh chỉ là **luồng hơi gió thuần túy**.
  * Thử nghiệm: Đặt ngón tay lên cổ họng và phát âm /s/, /p/, /t/, /k/, /f/, /θ/, /ʃ/, /tʃ/, /h/. Cổ họng hoàn toàn đứng yên, chỉ có hơi thổi ra!`,
        keyPoints: [
          'Tất cả 20 nguyên âm đều là Voiced (Hữu thanh).',
          'Phụ âm chia làm các cặp bài trùng: /p/ vô thanh - /b/ hữu thanh, /t/ vô thanh - /d/ hữu thanh, /k/ vô thanh - /ɡ/ hữu thanh, /f/ vô thanh - /v/ hữu thanh, /s/ vô thanh - /z/ hữu thanh, /θ/ vô thanh - /ð/ hữu thanh, /tʃ/ vô thanh - /dʒ/ hữu thanh.',
        ],
      },
    ],
    quiz: [
      {
        id: 'q-1-1',
        type: 'multiple-choice',
        difficulty: 1,
        prompt: 'Are all English vowels voiced or voiceless?',
        promptVn: 'Tất cả các nguyên âm trong tiếng Anh là hữu thanh (voiced) hay vô thanh (voiceless)?',
        options: [
          { id: 'opt-1', text: 'All vowels are Voiced (Hữu thanh - dây thanh quản rung)', isCorrect: true, explanation: 'Chính xác! 100% nguyên âm tiếng Anh đều làm rung dây thanh quản.' },
          { id: 'opt-2', text: 'All vowels are Voiceless (Vô thanh)', isCorrect: false },
          { id: 'opt-3', text: 'Some are voiced and some are voiceless', isCorrect: false },
        ],
        correctExplanation: 'Mọi nguyên âm trong tiếng Anh đều là âm hữu thanh (Voiced).',
        categoryTag: 'foundations',
      },
      {
        id: 'q-1-2',
        type: 'multiple-choice',
        difficulty: 2,
        prompt: 'Which pair of consonants consists of [Voiceless] and [Voiced] counterparts sharing the same mouth position?',
        promptVn: 'Cặp phụ âm nào dưới đây có cùng khẩu hình miệng nhưng một âm Vô thanh và một âm Hữu thanh?',
        options: [
          { id: 'opt-1', text: '/s/ (Voiceless) and /z/ (Voiced)', isCorrect: true, explanation: 'Chính xác! Cả /s/ và /z/ đều dùng đầu lưỡi gần nướu trên, /s/ không rung còn /z/ rung họng.' },
          { id: 'opt-2', text: '/p/ and /k/', isCorrect: false },
          { id: 'opt-3', text: '/m/ and /n/', isCorrect: false },
          { id: 'opt-4', text: '/t/ and /s/', isCorrect: false },
        ],
        correctExplanation: '/s/ và /z/ là một cặp bài trùng (minimal consonant pair) có cùng vị trí phát âm (alveolar fricative).',
        categoryTag: 'foundations',
      },
    ],
  },

  // ==================== LEVEL 2: VOWEL SYSTEM ====================
  {
    id: 'lesson-2-vowel-system',
    level: 2,
    levelTitle: 'Level 2 — Vowel System',
    title: 'Mastering English Vowels & Diphthongs',
    titleVn: 'Làm chủ 12 Nguyên âm đơn & 8 Nguyên âm đôi',
    description: 'Learn tongue height, tongue backness, lip rounding, and vowel length differences.',
    descriptionVn: 'Học vị trí độ cao lưỡi, độ lùi của lưỡi, độ tròn môi và độ dài nguyên âm.',
    durationMin: 20,
    category: 'vowels',
    tags: ['Vowels', 'Monophthongs', 'Diphthongs', 'Schwa'],
    objectives: [
      'Phân biệt cặp nguyên âm dài /iː/, /uː/, /ɑː/, /ɔː/, /ɜː/ vs nguyên âm ngắn /ɪ/, /ʊ/, /æ/, /ɒ/, /ʌ/, /e/, /ə/',
      'Thành thạo âm /æ/ (a bẹt) và không nhầm với /e/',
      'Hiểu rõ âm Schwa /ə/ - nguyên âm xuất hiện nhiều nhất trong tiếng Anh',
    ],
    sections: [
      {
        id: 'sec-2-1',
        title: '1. Cặp âm kinh điển: /iː/ dài vs /ɪ/ ngắn',
        type: 'explanation',
        contentMarkdown: `* **/iː/ (Long e):** Mép môi kéo căng như đang cười, nâng cao đầu lưỡi, kéo dài âm. Ví dụ: *sheep, see, feel, reach*.
* **/ɪ/ (Short i):** Cơ hàm và môi thả lỏng hoàn toàn, lưỡi hơi lùi về sau, phát âm ngắn và dứt khoát lai giữa "i" và "ê". Ví dụ: *ship, sit, fill, rich*.

⚠️ **Cảnh báo lỗi người Việt:** Nếu đọc "Please sit down" bằng âm /iː/ căng dài sẽ nghe giống "seat", hoặc ngược lại "I want to leave" đọc thành "live" sẽ làm sai lệch nghĩa hoàn toàn!`,
      },
      {
        id: 'sec-2-2',
        title: '2. Âm /æ/ (a bẹt) vs /e/ ngắn',
        type: 'explanation',
        contentMarkdown: `* **/e/:** Mở miệng vừa phải, ngắn gọn: *bed, men, pen, head*.
* **/æ/:** Hạ quai hàm thấp tối đa, khóe miệng kéo căng sang 2 bên như đang ngáp hoặc cười lớn, lưỡi nằm bẹt sát sàn miệng: *bad, man, pan, cat*.

Thử so sánh:
* "He is a **bad** man" (/bæd mæn/) vs "He is in **bed**" (/bed/).`,
      },
    ],
    quiz: [
      {
        id: 'q-2-1',
        type: 'minimal-pair-choice',
        difficulty: 2,
        prompt: 'Listen to the target word: "sheep". Which IPA transcription is correct?',
        promptVn: 'Từ "sheep" có phiên âm IPA chuẩn nào?',
        options: [
          { id: 'opt-1', text: '/ʃiːp/ (Long e)', isCorrect: true, explanation: 'Chính xác! sheep mang nguyên âm dài /iː/.' },
          { id: 'opt-2', text: '/ʃɪp/ (Short i)', isCorrect: false },
          { id: 'opt-3', text: '/ʃep/', isCorrect: false },
        ],
        correctExplanation: 'Sheep có phiên âm /ʃiːp/, còn ship có phiên âm /ʃɪp/.',
        categoryTag: 'vowels',
      },
    ],
  },

  // ==================== LEVEL 5: FINAL SOUNDS MASTERY ====================
  {
    id: 'lesson-5-final-sounds',
    level: 5,
    levelTitle: 'Level 5 — Final Sounds',
    title: 'Ending Consonants: Stop Dropping Final Sounds',
    titleVn: 'Chữa triệt để lỗi "Nuốt âm cuối" của người Việt',
    description: 'Master final /t/, /d/, /k/, /g/, /p/, /b/, /s/, /z/, /ʃ/, /tʃ/, /dʒ/, and Dark L /ɫ/.',
    descriptionVn: 'Khắc phục hoàn toàn thói quen bỏ âm cuối hoặc thêm dấu tiếng Việt vào phụ âm kết thúc.',
    durationMin: 18,
    category: 'final-sounds',
    tags: ['Final Sounds', 'Consonant Clusters', 'Ending Sounds'],
    objectives: [
      'Hiểu tại sao tiếng Việt không có phụ âm cuối bật hơi hoặc xát, dẫn đến thói quen "nuốt âm"',
      'Luyện bật dứt khoát âm cuối /t/, /d/, /k/, /ɡ/, /p/, /b/',
      'Luyện xì âm cuối /s/, /z/, /ʃ/, /tʃ/, /dʒ/ mà không chèn thêm nguyên âm thừa',
    ],
    sections: [
      {
        id: 'sec-5-1',
        title: '1. Vì sao người Việt hay bỏ âm cuối?',
        type: 'explanation',
        contentMarkdown: `Trong tiếng Việt, các phụ âm cuối (như c, p, t, m, n, ng) là **âm khép (unreleased stops)** - tức là bạn ngậm miệng lại và không bật luồng hơi ra ngoài (ví dụ: từ "mát", "bắt").

Nhưng trong **tiếng Anh**, phụ âm cuối là **bộ phận nhận diện từ quan trọng nhất**:
* Không có âm cuối, các từ sau sẽ nghe giống hệt nhau:
  * **ca...** -> Có thể là **cat** (/kæt/), **cap** (/kæp/), **cab** (/kæb/), **cad** (/kæd/), **cash** (/kæʃ/), **catch** (/kætʃ/)!
* Người bản xứ dựa vào âm cuối để hiểu từ. Nếu bạn nuốt âm cuối, họ sẽ không thể nhận diện được bạn đang nói từ nào.`,
        keyPoints: [
          'Không bao giờ nuốt âm cuối!',
          'Âm vô thanh (/t/, /k/, /p/, /s/) phải bật hoặc xì hơi sắc nét.',
          'Âm hữu thanh (/d/, /ɡ/, /b/, /z/) phải rung thanh quản nhẹ trước khi ngắt âm.',
        ],
      },
    ],
    quiz: [
      {
        id: 'q-5-1',
        type: 'identify-final-sound',
        difficulty: 2,
        prompt: 'What is the final consonant sound in the word "breathe"?',
        promptVn: 'Âm cuối cùng trong từ "breathe" là âm gì?',
        options: [
          { id: 'opt-1', text: '/ð/ (Voiced TH sound)', isCorrect: true, explanation: 'Chính xác! breathe kết thúc bằng /ð/ rung thanh quản. (Khác với danh từ breath /breθ/).' },
          { id: 'opt-2', text: '/θ/ (Voiceless TH sound)', isCorrect: false },
          { id: 'opt-3', text: '/t/', isCorrect: false },
          { id: 'opt-4', text: 'No final sound (silent e)', isCorrect: false },
        ],
        correctExplanation: 'Động từ "breathe" có phiên âm /briːð/, kết thúc bằng âm hữu thanh /ð/.',
        categoryTag: 'final-sounds',
      },
      {
        id: 'q-5-2',
        type: 'multiple-choice',
        difficulty: 3,
        prompt: 'If you say /kæ/ without pronouncing the final sound, what word will the native listener likely confuse?',
        promptVn: 'Nếu bạn phát âm /kæ/ mà bỏ quên âm cuối, người nghe bản xứ sẽ bị nhầm lẫn giữa những từ nào?',
        options: [
          { id: 'opt-1', text: 'Cat, Cap, Cab, Cash, Catch', isCorrect: true, explanation: 'Chính xác! Tất cả các từ này đều bắt đầu bằng /kæ/ và chỉ khác nhau ở âm cuối.' },
          { id: 'opt-2', text: 'Car and Cart only', isCorrect: false },
          { id: 'opt-3', text: 'Cut and Cup', isCorrect: false },
        ],
        correctExplanation: 'Bỏ âm cuối làm mất hoàn toàn khả năng phân biệt từ trong tiếng Anh.',
        categoryTag: 'final-sounds',
      },
    ],
  },

  // ==================== LEVEL 6: -S/-ES & -ED RULES ====================
  {
    id: 'lesson-6-rules-s-ed',
    level: 6,
    levelTitle: 'Level 6 — Morpho-phonemic Rules',
    title: 'The Unbreakable Rules of -s/-es and -ed Endings',
    titleVn: 'Quy tắc phát âm đuôi -s/-es và -ed chuẩn 100%',
    description: 'Learn the scientific phonetic logic behind /s/, /z/, /ɪz/ and /t/, /d/, /ɪd/.',
    descriptionVn: 'Hiểu bản chất ngữ âm học (voicing assimilation) thay vì chỉ học vẹt công thức.',
    durationMin: 22,
    category: 'rules',
    tags: ['-s / -es', '-ed', 'Morphology', 'Grammar Pronunciation'],
    objectives: [
      'Nắm vững 3 cách phát âm đuôi -s/-es: /s/, /z/, /ɪz/',
      'Nắm vững 3 cách phát âm đuôi -ed: /t/, /d/, /ɪd/',
      'Hiểu rõ nguyên lý dựa trên ÂM CUỐI CỦA TỪ GỐC, KHÔNG DỰA VÀO CHỮ CÁI!',
    ],
    sections: [
      {
        id: 'sec-6-1',
        title: '1. Quy tắc phát âm đuôi -S / -ES (/s/, /z/, /ɪz/)',
        type: 'rule-breakdown',
        contentMarkdown: `Dựa vào **âm thanh cuối cùng của từ gốc (base word)**:

1. **Phát âm là /ɪz/**: Khi từ gốc kết thúc bằng **âm xát/âm rít (Sibilant sounds)**: /s/, /z/, /ʃ/, /ʒ/, /tʃ/, /dʒ/.
   * *Ví dụ:* watches (/ˈwɒtʃ.ɪz/), kisses (/ˈkɪs.ɪz/), boxes (/ˈbɒks.ɪz/), changes (/ˈtʃeɪn.dʒɪz/).
2. **Phát âm là /s/**: Khi từ gốc kết thúc bằng **phụ âm VÔ THANH (Voiceless)** (trừ sibilants): /p/, /t/, /k/, /f/, /θ/.
   * *Ví dụ:* cats (/kæts/), books (/bʊks/), cups (/kʌps/), laughs (/lɑːfs/), months (/mʌnθs/).
3. **Phát âm là /z/**: Khi từ gốc kết thúc bằng **âm HỮU THANH (Voiced)** (tất cả nguyên âm + các phụ âm /b, d, ɡ, v, ð, m, n, ŋ, l, r/).
   * *Ví dụ:* dogs (/dɒɡz/), plays (/pleɪz/), bags (/bæɡz/), rooms (/ruːmz/), cars (/kɑːz/).`,
        keyPoints: [
          'Quy tắc vô thanh đi với vô thanh (/s/), hữu thanh đi với hữu thanh (/z/).',
          'Sibilants tạo thêm một âm tiết mới /ɪz/.',
        ],
      },
      {
        id: 'sec-6-2',
        title: '2. Quy tắc phát âm đuôi -ED (/t/, /d/, /ɪd/)',
        type: 'rule-breakdown',
        contentMarkdown: `1. **Phát âm là /ɪd/**: Khi từ gốc kết thúc bằng âm **/t/** hoặc **/d/**.
   * *Ví dụ:* wanted (/ˈwɒn.tɪd/), needed (/ˈniː.dɪd/), decided (/dɪˈsaɪ.dɪd/).
2. **Phát âm là /t/**: Khi từ gốc kết thúc bằng **phụ âm VÔ THANH** (trừ /t/): /p/, /k/, /f/, /s/, /ʃ/, /tʃ/, /θ/.
   * *Ví dụ:* worked (/wɜːkt/), washed (/wɒʃt/), watched (/wɒtʃt/), laughed (/lɑːft/), kissed (/kɪst/).
3. **Phát âm là /d/**: Khi từ gốc kết thúc bằng **âm HỮU THANH** (trừ /d/): tất cả nguyên âm + /b, ɡ, v, ð, z, ʒ, dʒ, m, n, ŋ, l, r/.
   * *Ví dụ:* played (/pleɪd/), cleaned (/kliːnd/), lived (/lɪvd/), loved (/lʌvd/), opened (/ˈəʊ.pənd/).`,
      },
    ],
    quiz: [
      {
        id: 'q-6-1',
        type: 'classify-ending',
        difficulty: 2,
        prompt: 'How is the "-ed" pronounced in the word "watched"?',
        promptVn: 'Đuôi "-ed" trong từ "watched" được phát âm như thế nào?',
        options: [
          { id: 'opt-1', text: '/t/ (vì từ gốc "watch" kết thúc bằng âm vô thanh /tʃ/)', isCorrect: true, explanation: 'Chính xác! /tʃ/ là âm vô thanh nên -ed biến thành /t/ -> /wɒtʃt/.' },
          { id: 'opt-2', text: '/d/', isCorrect: false },
          { id: 'opt-3', text: '/ɪd/ (đọc là oát-chịt)', isCorrect: false },
        ],
        correctExplanation: 'Từ "watch" kết thúc bằng /tʃ/ vô thanh, do đó "watched" phát âm là /wɒtʃt/.',
        categoryTag: 'ed-rules',
      },
      {
        id: 'q-6-2',
        type: 'classify-ending',
        difficulty: 2,
        prompt: 'How is the "-s" pronounced in the word "dogs"?',
        promptVn: 'Đuôi "-s" trong từ "dogs" được phát âm là gì?',
        options: [
          { id: 'opt-1', text: '/z/ (vì "dog" kết thúc bằng âm hữu thanh /ɡ/)', isCorrect: true, explanation: 'Chính xác! /ɡ/ là âm hữu thanh nên đuôi -s đọc là /z/ -> /dɒɡz/.' },
          { id: 'opt-2', text: '/s/', isCorrect: false },
          { id: 'opt-3', text: '/ɪz/', isCorrect: false },
        ],
        correctExplanation: 'Âm /ɡ/ trong "dog" là hữu thanh, nên đuôi -s phát âm là /z/.',
        categoryTag: 's-es-rules',
      },
    ],
  },

  // ==================== LEVEL 7: WORD STRESS & SYLLABLES ====================
  {
    id: 'lesson-7-word-stress',
    level: 7,
    levelTitle: 'Level 7 — Word Stress & Syllables',
    title: 'Word Stress, Syllable Anatomy & The Schwa',
    titleVn: 'Trọng âm từ, Cấu trúc âm tiết & Vùng tối Schwa',
    description: 'Learn primary stress, secondary stress, shifting stress across word families, and vowel reduction.',
    descriptionVn: 'Học cách nhấn đúng trọng âm chính, trọng âm phụ, sự dịch chuyển trọng âm và giảm nguyên âm.',
    durationMin: 20,
    category: 'stress',
    tags: ['Word Stress', 'Syllables', 'Schwa', 'Stress Shift'],
    objectives: [
      'Hiểu rõ 3 đặc trưng của âm tiết có trọng âm: Cao hơn (Higher pitch), To hơn (Louder), Dài hơn (Longer)',
      'Phân tích hiện tượng Stress Shift trong các họ từ (PHOtograph -> phoTOGraphy -> photoGRAPHic)',
      'Luyện tập nhận diện âm tiết không mang trọng âm bị biến thành âm Schwa /ə/',
    ],
    sections: [
      {
        id: 'sec-7-1',
        title: '1. Ba yếu tố của một âm tiết có trọng âm (Stressed Syllable)',
        type: 'explanation',
        contentMarkdown: `Âm tiết mang trọng âm chính (Primary Stress ˈ) có 3 đặc điểm nổi bật:
1. **PITCH (Cao độ):** Giọng bạn sẽ lên cao hơn ở âm tiết đó.
2. **LENGTH (Độ dài):** Nguyên âm được kéo dài hơn bình thường.
3. **LOUDNESS & CLARITY (Độ to & Rõ):** Nguyên âm được phát âm rõ ràng, chuẩn xác theo IPA.

Ngược lại, các âm tiết **KHÔNG mang trọng âm** sẽ bị:
* Hạ thấp giọng, đọc nhanh lướt qua.
* **Vowel Reduction (Giảm nguyên âm):** Hầu hết nguyên âm biến thành âm **Schwa /ə/** hoặc /ɪ/.`,
      },
      {
        id: 'sec-7-2',
        title: '2. Hiện tượng Stress Shift trong họ từ',
        type: 'explanation',
        contentMarkdown: `Hãy xem trọng âm nhảy nhót như thế nào:
* **PHO-to-graph** (/ˈfəʊ.tə.ɡrɑːf/) -> Nhấn âm 1
* **pho-TOG-ra-phy** (/fəˈtɒɡ.rə.fi/) -> Nhấn âm 2
* **pho-to-GRAPH-ic** (/ˌfəʊ.təˈɡræf.ɪk/) -> Nhấn âm 3!

Khi trọng âm di chuyển, các nguyên âm xung quanh cũng đổi màu âm theo (từ nguyên âm rõ biến thành schwa /ə/ và ngược lại).`,
      },
    ],
    quiz: [
      {
        id: 'q-7-1',
        type: 'identify-stress',
        difficulty: 2,
        prompt: 'Which syllable carries the primary stress in the word "development"?',
        promptVn: 'Âm tiết nào mang trọng âm chính trong từ "development"?',
        options: [
          { id: 'opt-1', text: '1st syllable (DE-vel-op-ment)', isCorrect: false },
          { id: 'opt-2', text: '2nd syllable (de-VEL-op-ment)', isCorrect: true, explanation: 'Chính xác! Trọng âm rơi vào VEL (/dɪˈvel.əp.mənt/).' },
          { id: 'opt-3', text: '3rd syllable (de-vel-OP-ment)', isCorrect: false },
          { id: 'opt-4', text: '4th syllable (de-vel-op-MENT)', isCorrect: false },
        ],
        correctExplanation: 'Development có trọng âm ở âm tiết thứ hai: /dɪˈvel.əp.mənt/.',
        categoryTag: 'word-stress',
      },
    ],
  },

  // ==================== LEVEL 8: CONNECTED SPEECH ====================
  {
    id: 'lesson-8-connected-speech',
    level: 8,
    levelTitle: 'Level 8 — Connected Speech',
    title: 'Connected Speech: Linking, Assimilation & Elision',
    titleVn: 'Nối âm, Đồng hóa âm & Nuốt âm trong giao tiếp thực tế',
    description: 'Master consonant-to-vowel linking, vowel-to-vowel glides, intrusive /r/, assimilation, and elision.',
    descriptionVn: 'Học cách nối âm mượt mà như người bản xứ, giải mã lý do tại sao người bản xứ nói nhanh mà bạn nghe không kịp.',
    durationMin: 25,
    category: 'connected-speech',
    tags: ['Linking', 'Assimilation', 'Elision', 'Connected Speech'],
    objectives: [
      'Nối phụ âm sang nguyên âm (Consonant-to-Vowel) thành thạo',
      'Thêm âm lướt /w/ và /j/ khi 2 nguyên âm gặp nhau',
      'Nhận biết hiện tượng nuốt âm (Elision) và đồng hóa âm (Assimilation: did you -> /dɪdʒuː/)',
    ],
    sections: [
      {
        id: 'sec-8-1',
        title: '1. Nối phụ âm sang nguyên âm (C-to-V Linking)',
        type: 'explanation',
        contentMarkdown: `Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm:
* **"Pick it up"** -> Đọc liền thành: **"pi - ki - tup"** (/pɪ.kɪ.tʌp/).
* **"Hold on"** -> Đọc liền thành: **"hol - don"** (/həʊl.dɒn/).
* **"An apple"** -> Đọc liền thành: **"a - napple"** (/ə ˈnæp.əl/).`,
      },
      {
        id: 'sec-8-2',
        title: '2. Nối 2 nguyên âm (V-to-V Linking)',
        type: 'explanation',
        contentMarkdown: `Để tránh khựng giọng khi 2 nguyên âm đứng cạnh nhau:
* **Chèn âm /w/:** Sau nguyên âm tròn môi (/uː/, /oʊ/, /aʊ/):
  * "go out" -> "go - **w** - out"
  * "you are" -> "you - **w** - are"
* **Chèn âm /j/ (y):** Sau nguyên âm dẹt miệng (/iː/, /eɪ/, /aɪ/):
  * "I see it" -> "I see - **y** - it"
  * "they are" -> "they - **y** - are"`,
      },
    ],
    quiz: [
      {
        id: 'q-8-1',
        type: 'multiple-choice',
        difficulty: 2,
        prompt: 'How is the phrase "pick it up" naturally pronounced in connected speech?',
        promptVn: 'Cụm từ "pick it up" được phát âm tự nhiên như thế nào trong connected speech?',
        options: [
          { id: 'opt-1', text: 'Three separated disconnected words [pick] [it] [up]', isCorrect: false },
          { id: 'opt-2', text: 'Linked smoothly as [pi-ki-tup] /pɪ.kɪ.tʌp/', isCorrect: true, explanation: 'Chính xác! Phụ âm cuối nối sang nguyên âm kế tiếp liền mạch.' },
          { id: 'opt-3', text: '[pi-it-up]', isCorrect: false },
        ],
        correctExplanation: 'C-to-V linking biến "pick it up" thành chuỗi âm thanh liên tục /pɪ.kɪ.tʌp/.',
        categoryTag: 'connected-speech',
      },
    ],
  },

  // ==================== LEVEL 9: WEAK FORMS ====================
  {
    id: 'lesson-9-weak-forms',
    level: 9,
    levelTitle: 'Level 9 — Weak Forms',
    title: 'Strong Forms vs Weak Forms of Function Words',
    titleVn: 'Dạng mạnh (Strong Form) vs Dạng yếu (Weak Form) của từ chức năng',
    description: 'Learn why words like to, for, and, of, can, have, was are almost never stressed in sentences.',
    descriptionVn: 'Học cách làm nhẹ các từ chức năng để câu nói có nhịp điệu dồn dập tự nhiên kiểu Anh-Mỹ.',
    durationMin: 18,
    category: 'connected-speech',
    tags: ['Weak Forms', 'Function Words', 'Schwa', 'Sentence Rhythm'],
    objectives: [
      'Phân biệt Từ nội dung (Content Words - mang nghĩa chính) và Từ chức năng (Function Words - ngữ pháp)',
      'Thành thạo dạng weak form của "to" (/tə/), "for" (/fə/), "and" (/ən/), "can" (/kən/), "of" (/əv/)',
      'Hiểu rõ sự khác biệt giữa câu khẳng định "I can go" (/aɪ kən ɡəʊ/) và phủ định "I can\'t go" (/aɪ kɑːnt ɡəʊ/)',
    ],
    sections: [
      {
        id: 'sec-9-1',
        title: '1. Content Words vs Function Words',
        type: 'explanation',
        contentMarkdown: `* **Content Words (Từ nội dung):** Danh từ, Động từ chính, Tính từ, Trạng từ. Luôn được nhấn mạnh và giữ nguyên âm rõ ràng.
* **Function Words (Từ chức năng):** Giới từ (to, for, at, from), Trợ động từ (can, have, do, was), Liên từ (and, but), Đại từ (them, you). Trong câu nói bình thường, **95% các từ này chuyển sang Dạng yếu (Weak Form) với âm Schwa /ə/**.

Ví dụ:
* Viết: "I **want** **to** **go** **to** the **park**."
* Đọc: "I **WANT** tə **GO** tə ðə **PARK**." (Chỉ có WANT, GO, PARK được nhấn).`,
      },
    ],
    quiz: [
      {
        id: 'q-9-1',
        type: 'multiple-choice',
        difficulty: 2,
        prompt: 'In the affirmative sentence "I can swim fast", how should the word "can" be pronounced?',
        promptVn: 'Trong câu khẳng định "I can swim fast", từ "can" nên được phát âm như thế nào?',
        options: [
          { id: 'opt-1', text: 'Weak form: /kən/ (không nhấn, lướt nhanh)', isCorrect: true, explanation: 'Chính xác! "can" khẳng định đọc là /kən/. Chỉ "can\'t" mới đọc nhấn mạnh.' },
          { id: 'opt-2', text: 'Strong form: /kæn/ (nhấn mạnh to)', isCorrect: false },
          { id: 'opt-3', text: '/kɑːn/', isCorrect: false },
        ],
        correctExplanation: 'Trong câu khẳng định, "can" ở dạng weak form /kən/ để nhường trọng âm cho động từ chính "swim".',
        categoryTag: 'weak-forms',
      },
    ],
  },

  // ==================== LEVEL 10: SENTENCE STRESS & INTONATION ====================
  {
    id: 'lesson-10-intonation-rhythm',
    level: 10,
    levelTitle: 'Level 10 — Sentence Rhythm & Intonation',
    title: 'Stress-Timed Rhythm & Pitch Contours',
    titleVn: 'Nhịp điệu ngôn ngữ (Stress-Timed Rhythm) & Ngữ điệu câu (Intonation)',
    description: 'Master falling, rising, and fall-rise pitch contours, contrastive stress, and musicality.',
    descriptionVn: 'Làm chủ nhịp điệu gõ nhịp theo trọng âm, các đường cao độ ngữ điệu và biểu cảm tự nhiên.',
    durationMin: 22,
    category: 'intonation',
    tags: ['Intonation', 'Sentence Stress', 'Rhythm', 'Pitch Contour'],
    objectives: [
      'Hiểu bản chất Stress-Timed (đo khoảng cách giữa các trọng âm) của tiếng Anh khác với Syllable-Timed của tiếng Việt',
      'Thành thạo Ngữ điệu xuống giọng (Falling Intonation ↘) cho câu trần thuật và Wh-questions',
      'Thành thạo Ngữ điệu lên giọng (Rising Intonation ↗) cho Yes/No questions và ngạc nhiên',
    ],
    sections: [
      {
        id: 'sec-10-1',
        title: '1. Tiếng Anh là ngôn ngữ Stress-Timed',
        type: 'explanation',
        contentMarkdown: `* **Tiếng Việt là Syllable-Timed:** Mỗi âm tiết chiếm thời lượng ngang nhau (tích - tắc - tích - tắc).
* **Tiếng Anh là Stress-Timed:** Thời gian trôi đi phụ thuộc vào số lượng **ÂM TIẾT CÓ TRỌNG ÂM (Beats)**, không phụ thuộc vào số lượng từ!

Hãy so sánh thời gian đọc 2 câu sau (cả 2 câu đều mất khoảng 2 giây để đọc):
1. **BIRDS** **EAT** **WORMS**. (3 từ, 3 trọng âm)
2. The **BIRDS** will have been **EAT**-ing the **WORMS**. (8 từ, nhưng vẫn chỉ có 3 trọng âm chính BIRDS - EAT - WORMS!)

Các từ phụ "will have been", "the" bị nén lại cực nhanh để giữ nguyên nhịp đập!`,
      },
      {
        id: 'sec-10-2',
        title: '2. Ba đường ngữ điệu cơ bản (Pitch Contours)',
        type: 'explanation',
        contentMarkdown: `1. **Falling Intonation (Xuống giọng ↘):** Cuối câu hạ tông giọng xuống trầm.
   * *Câu trần thuật:* I live in London. ↘
   * *Câu hỏi Wh-question:* Where is your hotel? ↘
2. **Rising Intonation (Lên giọng ↗):** Cuối câu vút cao giọng lên.
   * *Câu hỏi Yes/No:* Are you ready? ↗
   * *Nghi vấn / Ngạc nhiên:* Really? ↗
3. **Fall-Rise Intonation (Xuống rồi Lên ↘↗):** Biểu thị do dự, chưa chắc chắn hoặc đồng ý một phần.
   * *Ví dụ:* Well, I suppose so... ↘↗`,
      },
    ],
    quiz: [
      {
        id: 'q-10-1',
        type: 'multiple-choice',
        difficulty: 2,
        prompt: 'What intonation pattern is standard for the Wh-question: "Where did you buy this jacket?"',
        promptVn: 'Câu hỏi Wh-question: "Where did you buy this jacket?" thường mang ngữ điệu nào ở cuối câu?',
        options: [
          { id: 'opt-1', text: 'Falling Intonation ↘ (Hạ giọng ở âm cuối)', isCorrect: true, explanation: 'Chính xác! Câu hỏi Wh-question dùng ngữ điệu đi xuống ↘.' },
          { id: 'opt-2', text: 'Rising Intonation ↗ (Lên giọng vút cao)', isCorrect: false },
          { id: 'opt-3', text: 'Flat monotone (Bằng phẳng không đổi)', isCorrect: false },
        ],
        correctExplanation: 'Khác với câu hỏi Yes/No (lên giọng ↗), câu hỏi có từ để hỏi Wh-questions luôn dùng ngữ điệu đi xuống (Falling ↘).',
        categoryTag: 'intonation',
      },
    ],
  },
];
