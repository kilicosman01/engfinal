const weeksDataPart1 = [
    {
        weekId: 1,
        title: "Hafta 1: Giriş ve Tanışma",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <p>Bu hata temel tanışma, selamlaşma, 'to be' fiili, sayılar ve alfabe konularını kapsar.</p>
        <ul>
          <li><strong>Selamlaşma:</strong> Hello, Hi (Merhaba), Good morning (Günaydın), Good afternoon (Tünaydın).</li>
          <li><strong>Tanışma:</strong> "My name is...", "I am...", "Nice to meet you" (Tanıştığımıza memnun oldum).</li>
          <li><strong>To Be (Am/Is/Are):</strong>
             I am (Ben), You are (Sen/Siz), He is (O-Erkek), She is (O-Kadın), It is (O-Cansız/Hayvan), We are (Biz), They are (Onlar).
          </li>
          <li><strong>Sayılar (Numbers):</strong> 0 (Zero/Oh), 1 (One), 2 (Two), 3 (Three)... 11 (Eleven), 12 (Twelve), 20 (Twenty).</li>
          <li><strong>Alfabe:</strong> İngilizce harflerin okunuşu. How do you spell...? (Nasıl hecelersin?)</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "Sabah saatlerinde söylenen selamlaşma hangisidir?", options: ["Good evening", "Good night", "Good morning", "Good afternoon"], answer: "Good morning", hint: "'Morning' sabah demektir." },
            { question: "'I ___ a student.' boşluğa hangisi gelir?", options: ["is", "are", "am", "be"], answer: "am", hint: "'I' öznesi ile her zaman 'am' kullanılır." },
            { question: "Hangisi bir vedalaşma ifadesidir?", options: ["Hello", "Hi", "Goodbye", "Nice to meet you"], answer: "Goodbye", hint: "Ayrılırken söylenir." },
            { question: "'He ___ my brother.' boşluğa hangisi gelir?", options: ["am", "are", "is", "be"], answer: "is", hint: "Tekil üçüncü şahıslar (He/She/It) için 'is' kullanılır." },
            { question: "12 sayısının İngilizcesi nedir?", options: ["Twelve", "Twenty", "Two", "Eleven"], answer: "Twelve", hint: "11'den sonra gelir." },
            { question: "'Nice to meet you' ne demektir?", options: ["Adın ne?", "Nasılsın?", "Tanıştığımıza memnun oldum", "Görüşürüz"], answer: "Tanıştığımıza memnun oldum", hint: "Tanışma esnasında söylenir." },
            { question: "'They ___ happy.' boşluğa hangisi gelir?", options: ["am", "is", "are", "be"], answer: "are", hint: "Çoğul özneler (We/You/They) için 'are' kullanılır." },
            { question: "Haftanın ilk iş günü hangisidir?", options: ["Sunday", "Friday", "Monday", "Saturday"], answer: "Monday", hint: "Pazartesi." },
            { question: "'How do you ___ your name?' (Adını nasıl hecelersin?)", options: ["say", "spell", "speak", "tell"], answer: "spell", hint: "Harf harf söylemek anlamına gelen kelime." },
            { question: "'It ___ a cat.' boşluğa hangisi gelir?", options: ["am", "are", "is", "be"], answer: "is", hint: "Cansız varlıklar ve hayvanlar için 'is' kullanılır." },
            { question: "Hangisi 'Salı' günüdür?", options: ["Tuesday", "Thursday", "Wednesday", "Sunday"], answer: "Tuesday", hint: "Monday'den sonra gelir." },
            { question: "20 sayısının İngilizcesi nedir?", options: ["Twelve", "Twenty", "Thirty", "Ten"], answer: "Twenty", hint: "2 ile başlar, 'ty' ile biter." },
            { question: "'We ___ friends.' boşluğa hangisi gelir?", options: ["am", "is", "be", "are"], answer: "are", hint: "'Biz' anlamına gelen özne çoğuldur." },
            { question: "'How are you?' sorusunun cevabı ne olabilir?", options: ["I am fine", "My name is John", "I am a student", "It is a catch"], answer: "I am fine", hint: "Hal hatır sorulmaktadır." },
            { question: "'Three' hangi sayıdır?", options: ["2", "3", "4", "5"], answer: "3", hint: "Two'dan sonra gelir." },
            { question: "Resmi bir tanışmada 'How do you do?' denildiğinde cevap ne olur?", options: ["I am fine", "How do you do?", "Goodbye", "Yes please"], answer: "How do you do?", hint: "Bu kalıbın cevabı kendisinin tekrarıdır." },
            { question: "'She ___ not a teacher.' (O öğretmen değil) cümlesini tamamlayın.", options: ["is", "are", "am", "be"], answer: "is", hint: "'She' öznesi 'is' alır." },
            { question: "Hangisi sesli (vowel) bir harftir?", options: ["B", "C", "A", "D"], answer: "A", hint: "A, E, I, O, U sesli harflerdir." },
            { question: "'You ___ late.' boşluğa hangisi gelir?", options: ["is", "am", "are", "be"], answer: "are", hint: "'You' öznesi tekil de olsa çoğul da olsa 'are' alır." },
            { question: "Çarşamba günü hangisidir?", options: ["Tuesday", "Wednesday", "Thursday", "Friday"], answer: "Wednesday", hint: "Haftanın ortasındaki gün." }
        ]
    },
    {
        weekId: 2,
        title: "Hafta 2: Telefon, Ülkeler ve Sorular",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Telefon Numaraları:</strong> "Oh" sıfır demektir. Numaralar tek tek okunur.</li>
          <li><strong>Ülkeler ve Milliyetler:</strong> Country (Ülke) -> Nationality (Milliyet). Örn: Turkey -> Turkish, Germany -> German.</li>
          <li><strong>Soru Kelimeleri (Wh- Questions):</strong>
            <ul>
                <li><strong>Who:</strong> Kim</li>
                <li><strong>What:</strong> Ne</li>
                <li><strong>Where:</strong> Nerede / Nereden</li>
                <li><strong>How:</strong> Nasıl</li>
                <li><strong>How old:</strong> Kaç yaşında</li>
            </ul>
          </li>
        </ul>
      </div>
    `,
        questions: [
            { question: "Almanya'nın (Germany) milliyeti nedir?", options: ["Gerland", "German", "Germanyan", "Germanish"], answer: "German", hint: "Sonuna genellikle sadece -n veya -an gelir." },
            { question: "'Where are you ___?' boşluğa ne gelmelidir?", options: ["from", "of", "in", "at"], answer: "from", hint: "Nereli olduğunu sorarken kullanılan kalıp." },
            { question: "0555... diye başlayan bir numarayı okurken 0 nasıl söylenir?", options: ["Zero", "Nil", "Oh", "None"], answer: "Oh", hint: "Genellikle harf olan O gibi okunur." },
            { question: "'___ is that man?' - 'He is my father.' Boşluğa ne gelir?", options: ["What", "Where", "Who", "How"], answer: "Who", hint: "Kişi sorulmaktadır (Kim)." },
            { question: "İtalya'nın (Italy) milliyeti nedir?", options: ["Italy", "Italian", "Italish", "Italese"], answer: "Italian", hint: "Sonu -ian ile biter." },
            { question: "'___ old are you?' boşluğa ne gelir?", options: ["What", "Who", "How", "When"], answer: "How", hint: "Yaş sorarken kullanılan kalıp." },
            { question: "Fransa'nın (France) milliyeti nedir?", options: ["Francish", "French", "Francian", "Frank"], answer: "French", hint: "Düzensiz bir değişim gösterir, 'Fren...' ile başlar." },
            { question: "'Are you Turkish?' sorusuna olumlu cevap veriniz.", options: ["Yes, I do.", "Yes, I am.", "Yes, I have.", "Yes, is it."], answer: "Yes, I am.", hint: "Soru 'Are you' ile sorulduğu için cevap 'I am' ile verilir." },
            { question: "Japonya'nın (Japan) milliyeti nedir?", options: ["Japanese", "Japanish", "Japanian", "Japan"], answer: "Japanese", hint: "Asya ülkelerinde sık görülen -ese eki." },
            { question: "'___ is your name?' boşluğa ne gelir?", options: ["Who", "What", "How", "Where"], answer: "What", hint: "İsim (nesne/kavram) sorulmaktadır." },
            { question: "Telefon numarasında çift rakam (örn: 77) nasıl okunur?", options: ["Two seven", "Double seven", "Seven seven", "Twin seven"], answer: "Double seven", hint: "Çift anlamına gelen 'Double' kullanılır." },
            { question: "Mısır (Egypt) ülkesinin milliyeti nedir?", options: ["Egyptish", "Egyptian", "Egyptese", "Egypter"], answer: "Egyptian", hint: "-ian eki alır." },
            { question: "'Where is London?' sorusuna cevap veriniz.", options: ["It is in England.", "He is in England.", "They are in England.", "I am in England."], answer: "It is in England.", hint: "London bir şehir olduğu için 'It' öznesi kullanılır." },
            { question: "'___ is your phone number?'", options: ["Who", "Where", "What", "How"], answer: "What", hint: "Numara bir bilgidir, 'Ne' sorusu sorulur." },
            { question: "İspanya'nın (Spain) milliyeti nedir?", options: ["Spainish", "Spanish", "Spainer", "Spanese"], answer: "Spanish", hint: "'Spin' diye okunmaz, 'Span...' ile başlar." },
            { question: "'How do you spell it?' ne demektir?", options: ["Bunu nasıl hecelersin?", "Bunu nasıl söylersin?", "Adın ne?", "Nasıl gidiyor?"], answer: "Bunu nasıl hecelersin?", hint: "Yazılışını sormak." },
            { question: "Brezilya'nın (Brazil) dili nedir?", options: ["Brazilian", "Spanish", "Portuguese", "English"], answer: "Portuguese", hint: "Brezilya'da Portekizce konuşulur." },
            { question: "'___ is she?' - 'She is in the garden.'", options: ["Who", "What", "Where", "How"], answer: "Where", hint: "Yer sorulmaktadır." },
            { question: "Amerikalı (American) hangi ülkedendir?", options: ["The UK", "The USA", "UAE", "USSR"], answer: "The USA", hint: "United States of America." },
            { question: "E-posta adresindeki '.' işareti nasıl okunur?", options: ["Point", "Dot", "Full stop", "Period"], answer: "Dot", hint: "İnternet ve teknoloji terimlerinde nokta." }
        ]
    },
    {
        weekId: 3,
        title: "Hafta 3: Tekil/Çoğul ve İşaret Sıfatları",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>A / An:</strong> İsim sessizle başlıyorsa 'a' (a car), sesliyle başlıyorsa 'an' (an apple). Okunuş önemlidir (an hour).</li>
          <li><strong>Tekil/Çoğul (Singular/Plural):</strong> Genelde -s takısı (books). Sonu -ch, -sh, -x ile bitenler -es (boxes). Düzensizler: Man-Men, Woman-Women, Child-Children, Person-People.</li>
          <li><strong>This / That:</strong> Tekil nesneler. This (Bu-Yakın), That (Şu/O-Uzak).</li>
          <li><strong>These / Those:</strong> Çoğul nesneler. These (Bunlar-Yakın), Those (Şunlar/Onlar-Uzak).</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'Apple' kelimesinin başına ne gelir?", options: ["a", "an", "two", "the"], answer: "an", hint: "Sesli harfle başlar." },
            { question: "'University' kelimesinin başına ne gelir?", options: ["a", "an", "one", "zero"], answer: "a", hint: "Okunuşu 'yu' ile başladığı için sessiz kabul edilir." },
            { question: "'Book' kelimesinin çoğulu nedir?", options: ["Bookes", "Books", "Bookies", "Beek"], answer: "Books", hint: "Düzenli bir isimdir, sadece -s alır." },
            { question: "'Watch' (Saat) kelimesinin çoğulu nedir?", options: ["Watchs", "Watches", "Watchies", "Watchz"], answer: "Watches", hint: "Sonu -ch ile bittiği için -es alır." },
            { question: "'Child' kelimesinin çoğulu nedir?", options: ["Childs", "Children", "Childes", "Childies"], answer: "Children", hint: "Düzensiz bir çoğuldur." },
            { question: "'Man' kelimesinin çoğulu nedir?", options: ["Mans", "Men", "Manes", "Mens"], answer: "Men", hint: "Sesli harf değişimi olur (a -> e)." },
            { question: "Yakındaki tek bir nesneyi gösterirken hangisi kullanılır?", options: ["This", "That", "These", "Those"], answer: "This", hint: "Yakın ve tekil." },
            { question: "Uzaktaki birden çok nesneyi gösterirken hangisi kullanılır?", options: ["This", "That", "These", "Those"], answer: "Those", hint: "Uzak ve çoğul." },
            { question: "'___ is a book' (Yakın)", options: ["This", "These", "Those", "They"], answer: "This", hint: "Tekil bir kitap ve yakın." },
            { question: "'___ are my friends' (Uzak)", options: ["This", "That", "Those", "It"], answer: "Those", hint: "Çoğul ve uzak." },
            { question: "'Dictionary' kelimesinin çoğulu nedir?", options: ["Dictionarys", "Dictionaries", "Dictionaryes", "Dictionariez"], answer: "Dictionaries", hint: "-y ile bitenlerde y düşer, -ies gelir." },
            { question: "'Hour' (Saat) kelimesinin başına ne gelir?", options: ["a", "an", "the", "one"], answer: "an", hint: "H harfi okunmaz, sesli ile başlar." },
            { question: "Hangisi düzensiz çoğuldur?", options: ["Car", "Bus", "Mouse", "Day"], answer: "Mouse", hint: "Çoğulu 'Mice' olur." },
            { question: "'Are ___ your keys?' (Yakın)", options: ["this", "that", "these", "it"], answer: "These", hint: "Anahtarlar çoğul olduğu için." },
            { question: "'Person' kelimesinin çoğulu nedir?", options: ["Persons", "People", "Peoples", "Persones"], answer: "People", hint: "Tamamen değişen bir kelimedir." },
            { question: "'Box' kelimesinin çoğulu nedir?", options: ["Boxs", "Boxies", "Boxes", "Boxen"], answer: "Boxes", hint: "-x ile bitenler -es alır." },
            { question: "'That ___ a car.' boşluğa hangisi gelir?", options: ["is", "are", "am", "be"], answer: "is", hint: "'That' tekil olduğu için." },
            { question: "'Those ___ birds.' boşluğa hangisi gelir?", options: ["is", "are", "am", "was"], answer: "are", hint: "'Those' çoğul olduğu için." },
            { question: "Hangisi doğrudur?", options: ["A identification card", "An identification card", "A ID card", "An ID card"], answer: "An ID card", hint: "ID 'ay-di' diye okunduğu için 'an' alır." },
            { question: "'Woman' kelimesinin çoğulu nedir?", options: ["Womans", "Women", "Wimen", "Wemans"], answer: "Women", hint: "Man -> Men kuralına benzer." }
        ]
    },
    {
        weekId: 4,
        title: "Hafta 4: İyelik ve Aile",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>İyelik Sıfatları (Possessive Adjectives):</strong> My, Your, His (Erkek), Her (Kadın), Its (Cansız), Our, Their.</li>
          <li><strong>Possessive 's:</strong> Ali's car (Ali'nin arabası). Çoğullarda sadece kesme işareti: Students' books.</li>
          <li><strong>Aile Üyeleri:</strong> Parents (Anne-Baba), Husband (Koca), Wife (Karı), Son (Oğul), Daughter (Kız evlat), Uncle (Amca/Dayı), Aunt (Hala/Teyze), Nephew (Erkek yeğen), Niece (Kız yeğen).</li>
          <li><strong>Sıfatlar:</strong> Sıfatlar isimden önce gelir. 'A big car' (Büyük bir araba). Cinsiyete veya çoğula göre değişmezler.</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'Benim adım Ali' derken boşluğa ne gelir? '___ name is Ali.'", options: ["I", "My", "Me", "Mine"], answer: "My", hint: "Benim anlamına gelen iyelik sıfatı." },
            { question: "'Ali'nin kitabı' demek için hangisi kullanılır?", options: ["Ali book", "Ali's book", "Alis book", "Book of Ali"], answer: "Ali's book", hint: "'s takısı sahiplik bildirir." },
            { question: "Annenin kız kardeşi (Mother's sister) senin neyindir?", options: ["Uncle", "Granny", "Aunt", "Cousin"], answer: "Aunt", hint: "Teyze." },
            { question: "Dayının oğlu (Uncle's son) senin neyindir?", options: ["Brother", "Cousin", "Nephew", "Son"], answer: "Cousin", hint: "Kuzen." },
            { question: "'She is my sister. ___ name is Ayşe.'", options: ["His", "Your", "Her", "My"], answer: "Her", hint: "Kadınlar için 'Onun'." },
            { question: "'We are students. ___ school is big.'", options: ["Them", "Their", "Us", "Our"], answer: "Our", hint: "Bizim okulumuz." },
            { question: "'He is a ___ boy.' (Akıllı bir çocuk)", options: ["smart", "smarts", "smart's", "smarter"], answer: "smart", hint: "Sıfatlar ek almaz." },
            { question: "'Parents' ne demektir?", options: ["Akrabalar", "Anne ve Baba", "Kardeşler", "Bebekler"], answer: "Anne ve Baba", hint: "Ebeveyn." },
            { question: "'Grandfather' kimdir?", options: ["Büyükbaba", "Büyükanne", "Amca", "Baba"], answer: "Büyükbaba", hint: "Dede." },
            { question: "Erkek yeğen nedir?", options: ["Niece", "Cousin", "Nephew", "Son"], answer: "Nephew", hint: "Niece kız, Nephew erkek." },
            { question: "'They are teachers. ___ names are John and Mary.'", options: ["Their", "They", "We", "His"], answer: "Their", hint: "Onların isimleri." },
            { question: "'The dog is hungry. ___ food is here.'", options: ["It", "His", "Its", "It's"], answer: "Its", hint: "Hayvanlar için iyelik sıfatı (kesme işaretsiz)." },
            { question: "Kız evlat ne demektir?", options: ["Son", "Child", "Daughter", "Girl"], answer: "Daughter", hint: "Son'ın zıttı." },
            { question: "Hangisi bir renktir?", options: ["Purple", "Happy", "Tall", "Slow"], answer: "Purple", hint: "Mor." },
            { question: "'My father's father' kimdir?", options: ["Uncle", "Grandfather", "Brother", "Great father"], answer: "Grandfather", hint: "Babanın babası." },
            { question: "'Students___ books.' (Öğrencilerin kitapları - Çoğul)", options: ["Student's", "Students's", "Students'", "Student"], answer: "Students'", hint: "Sonu s ile biten çoğul kelimelerde sadece kesme işareti konur." },
            { question: "Hüzünlü/Üzgün anlamına gelen sıfat hangisidir?", options: ["Happy", "Sad", "Funny", "Great"], answer: "Sad", hint: "Mutlunun zıttı." },
            { question: "Hangisi 'Koca' (Eş) demektir?", options: ["Wife", "Man", "Husband", "Father"], answer: "Husband", hint: "Wife kelimesinin eşi." },
            { question: "'Fast' (Hızlı) sıfatının zıttı nedir?", options: ["Slow", "Quick", "Hard", "Easy"], answer: "Slow", hint: "Yavaş." },
            { question: "'It is a ___ car.' (Kırmızı)", options: ["red", "reds", "rad", "read"], answer: "red", hint: "Renk ismi." }
        ]
    },
    {
        weekId: 5,
        title: "Hafta 5: Geniş Zaman ve Yiyecekler",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Öğünler:</strong> Breakfast (Kahvaltı), Lunch (Öğle yemeği), Dinner (Akşam yemeği).</li>
          <li><strong>Yiyecekler:</strong> Cheese, Olive, Bread, Egg, Tea, Coffee, Chicken, Meat, Fish, Vegetables (Sebze), Fruit (Meyve).</li>
          <li><strong>Present Simple Tense (Olumlu):</strong>
             I/You/We/They -> Fiil yalın (I drink tea).
             He/She/It -> Fiil -s takısı alır (He drinks tea).
             Have -> Has olur (She has breakfast).
          </li>
          <li><strong>Present Simple (Olumsuz):</strong>
             I/You/We/They -> Don't (I don't like).
             He/She/It -> Doesn't (She doesn't like).
          </li>
        </ul>
      </div>
    `,
        questions: [
            { question: "Kahvaltıda ne yersin? 'I ___ cheese for breakfast.'", options: ["have", "has", "haves", "having"], answer: "have", hint: "'I' öznesi ile 'have' kullanılır." },
            { question: "'She ___ coffee.' (O kahve sever/içer)", options: ["like", "likes", "liking", "to like"], answer: "likes", hint: "Tekil şahıslarda fiil -s alır." },
            { question: "Akşam yemeği hangisidir?", options: ["Breakfast", "Lunch", "Dinner", "Snack"], answer: "Dinner", hint: "Günün son ana öğünü." },
            { question: "Hangisi bir sebzedir?", options: ["Apple", "Banana", "Carrot", "Chicken"], answer: "Carrot", hint: "Havuç." },
            { question: "'They ___ not eat meat.' boşluğa hangisi gelir?", options: ["do", "does", "are", "is"], answer: "do", hint: "Olumsuzluk eki 'do not' (don't)." },
            { question: "'He ___ breakfast at 8 o'clock.'", options: ["have", "has", "haves", "eat"], answer: "has", hint: "He/She/It özneleri için 'have' -> 'has' olur." },
            { question: "'We ___ like fish.' (Biz balık sevmeyiz)", options: ["doesn't", "don't", "arent", "not"], answer: "don't", hint: "We öznesi 'don't' alır." },
            { question: "Hangisi içilebilir?", options: ["Bread", "Cheese", "Juice", "Potato"], answer: "Juice", hint: "Meyve suyu." },
            { question: "'Ali ___ in a bank.' (Ali bir bankada çalışır)", options: ["work", "works", "working", "worker"], answer: "works", hint: "Ali (He) olduğu için -s takısı." },
            { question: "Yumurta İngilizcede nedir?", options: ["Egg", "Ege", "Agg", "Ig"], answer: "Egg", hint: "Kahvaltının vazgeçilmezi." },
            { question: "'My cat ___ milk.' (Kedim sütü sever)", options: ["like", "likes", "likse", "love"], answer: "likes", hint: "Kedi (It) olduğu için -s alır." },
            { question: "'I ___ not live in Istanbul.'", options: ["does", "do", "am", "are"], answer: "do", hint: "Geniş zaman olumsuzluk." },
            { question: "'Sandwich' kelimesinin Türkçe karşılığı nedir?", options: ["Sandviç", "Çorba", "Salata", "Pilav"], answer: "Sandviç", hint: "Benzer okunur." },
            { question: "'They ___ to school every day.'", options: ["go", "goes", "going", "gos"], answer: "go", hint: "They öznesi ile fiil yalın kalır." },
            { question: "'She ___ TV in the evenings.'", options: ["watch", "watches", "watchs", "watching"], answer: "watches", hint: "-ch ile biten fiiller -es alır." },
            { question: "'Butter' ne demektir?", options: ["Peynir", "Zeytin", "Tereyağı", "Bal"], answer: "Tereyağı", hint: "Ekmeğe sürülür, sarıdır." },
            { question: "'I ___ English.' (Ben İngilizce çalışırım/öğrenirim)", options: ["study", "studies", "studys", "studying"], answer: "study", hint: "I öznesi ile fiil değişmez." },
            { question: "'He ___ not drink tea.'", options: ["do", "does", "is", "has"], answer: "does", hint: "He öznesi olumsuzda 'does not' alır." },
            { question: "Öğle yemeği hangisidir?", options: ["Breakfast", "Brunch", "Lunch", "Dinner"], answer: "Lunch", hint: "Öğlen yenir." },
            { question: "'Rice' ne demektir?", options: ["Ekmek", "Pirinç/Pilav", "Makarna", "Patates"], answer: "Pirinç/Pilav", hint: "Beyaz taneli yiyecek." }
        ]
    },
    {
        weekId: 6,
        title: "Hafta 6: Meslekler ve Sıklık Zarfları",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Meslekler:</strong> Teacher (Öğretmen), Doctor, Nurse (Hemşire), Engineer (Mühendis), Waiter (Garson), Retired (Emekli).</li>
          <li><strong>Geniş Zaman Soruları:</strong>
            Do you...? (Yes, I do / No, I don't).
            Does he...? (Yes, he does / No, he doesn't).
          </li>
          <li><strong>Sıklık Zarfları (Adverbs of Frequency):</strong>
            Always (Her zaman), Usually (Genellikle), Often (Sık sık), Sometimes (Bazen), Never (Asla).
            <br>Konumu: Özneden sonra, fiilden önce. (I <em>always</em> get up early). 'To be' fiilinden sonra gelir (He <em>is always</em> late).
          </li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'What do you ___?' (Mesleğin ne?/Ne iş yaparsın?)", options: ["make", "do", "work", "job"], answer: "do", hint: "Meslek sorma kalıbı." },
            { question: "Hastanede çalışan ve hastalara bakan kişi kimdir (Doktor hariç)?", options: ["Teacher", "Engineer", "Nurse", "Pilot"], answer: "Nurse", hint: "Hemşire." },
            { question: "'___ you like chocolate?' boşluğa ne gelir?", options: ["Does", "Do", "Are", "Is"], answer: "Do", hint: "'You' öznesi ile soru soruluyor." },
            { question: "'___ he work in a bank?' boşluğa ne gelir?", options: ["Do", "Does", "Is", "Are"], answer: "Does", hint: "'He' öznesi ile geniş zaman sorusu." },
            { question: "Restoranda yemek servisi yapan erkek çalışan?", options: ["Waitress", "Waiter", "Chef", "Cook"], answer: "Waiter", hint: "Erkek garson." },
            { question: "'I ___ get up early.' (Ben <strong>her zaman</strong> erken kalkarım)", options: ["never", "sometimes", "always", "rarely"], answer: "always", hint: "Süreklilik bildiren zarf." },
            { question: "'She is ___ late.' (O <strong>asla</strong> geç kalmaz)", options: ["always", "usually", "never", "ever"], answer: "never", hint: "Olumsuzluk anlamı katan zarf." },
            { question: "'Retired' ne demektir?", options: ["Çalışan", "İşsiz", "Emekli", "Öğrenci"], answer: "Emekli", hint: "Artık çalışmayan yaşlı kişiler için kullanılır." },
            { question: "'Does she speak French?' sorusunun olumsuz cevabı nedir?", options: ["No, she do not.", "No, she doesn't.", "No, she isn't.", "No, she don't."], answer: "No, she doesn't.", hint: "Does ile sorulan sorunun cevabı does/doesn't içerir." },
            { question: "Sıklık zarfları cümlede nereye gelir (To be hariç)?", options: ["Fiilden sonra", "Cümlenin en sonunda", "Özneden sonra, fiilden önce", "Cümlenin en başında"], answer: "Özneden sonra, fiilden önce", hint: "I [zarf] go..." },
            { question: "'Engineer' ne demektir?", options: ["Mimar", "Mühendis", "Doktor", "Şoför"], answer: "Mühendis", hint: "Teknik işler yapan kişi." },
            { question: "'We ___ go to the cinema.' (Bazen)", options: ["always", "never", "sometimes", "usually"], answer: "sometimes", hint: "Ara sıra." },
            { question: "'___ they live in Berlin?'", options: ["Does", "Do", "Are", "Is"], answer: "Do", hint: "They öznesi için soru eki." },
            { question: "'I never ___ cigarettes.' (Sigara içmem)", options: ["smoke", "smokes", "smoking", "to smoke"], answer: "smoke", hint: "I öznesi ile fiil yalın." },
            { question: "Diş hekimi İngilizce nedir?", options: ["Doctor", "Dentist", "Vet", "Nurse"], answer: "Dentist", hint: "Dişlere bakar." },
            { question: "'Job' kelimesinin eş anlamlısı olabilir?", options: ["Work", "Hobby", "Game", "Sleep"], answer: "Work", hint: "İş/Meslek." },
            { question: "'Waitress' kime denir?", options: ["Erkek Garson", "Kadın Garson", "Ahçı", "Müşteri"], answer: "Kadın Garson", hint: "-ess eki kadın olduğunu belirtir." },
            { question: "'How often' sorusu neyi sorar?", options: ["Ne zaman", "Nerede", "Ne sıklıkla", "Nasıl"], answer: "Ne sıklıkla", hint: "Sıklık zarflarını cevap olarak ister." },
            { question: "Hangisi 'Genellikle' demektir?", options: ["Never", "Rarely", "Usually", "Once"], answer: "Usually", hint: "Olayın çoğu zaman yapıldığını belirtir." },
            { question: "'He doesn't ___ football.'", options: ["play", "plays", "playing", "player"], answer: "play", hint: "Doesn't yapısından sonra fiil yalın hale döner." }
        ]
    },
    {
        weekId: 7,
        title: "Hafta 7: Günlük Rutin ve Film Türleri",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Günlük Rutin (Typical Day):</strong>
             Get up (Kalkmak), Have breakfast, Go to work, Have lunch, Finish work, Go home, Have dinner, Watch TV, Go to bed (Yatmak).
          </li>
          <li><strong>Soru Sıralaması (Word Order):</strong>
             [Soru Kelimesi] + [Yardımcı Fiil] + [Özne] + [Fiil] ... ?
             Örn: <em>What time do you get up?</em>
          </li>
          <li><strong>Film Türleri:</strong> Action (Aksiyon), Comedy (Komedi), Horror (Korku), Drama, Science-fiction (Bilim kurgu), Animation (Animasyon), Western (Kovboy).</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'I ___ up at 7 o'clock.' boşluğa ne gelir?", options: ["go", "get", "stand", "wake"], answer: "get", hint: "Yataktan kalkmak eylemi 'get up'." },
            { question: "Soru sıralaması hangisinde doğrudur?", options: ["Where you go?", "Where do you go?", "Where go you?", "You go where?"], answer: "Where do you go?", hint: "Soru Kelimesi + Yardımcı Fiil + Özne + Fiil." },
            { question: "Gülmek için hangi filmi izlersiniz?", options: ["Horror", "Drama", "Comedy", "Action"], answer: "Comedy", hint: "Komedi." },
            { question: "'Science-fiction' ne tür bir filmdir?", options: ["Korku", "Bilim Kurgu", "Belgesel", "Romantik"], answer: "Bilim Kurgu", hint: "Uzay, gelecek, teknoloji." },
            { question: "'What time ___ she have lunch?'", options: ["do", "does", "is", "has"], answer: "does", hint: "She öznesi için yardımcı fiil." },
            { question: "Korku filmi ingilizcesi nedir?", options: ["Fear film", "Horror film", "Scary movie", "Dark film"], answer: "Horror film", hint: "Tür adı olarak 'Horror' kullanılır." },
            { question: "'Go to bed' ne demektir?", options: ["Eve gitmek", "Yatağa gitmek / Uyumak", "İşe gitmek", "Dışarı çıkmak"], answer: "Yatağa gitmek / Uyumak", hint: "Günün son aktivitesi." },
            { question: "'Example: When / you / sleep ?' cümlesini kurunuz.", options: ["When you sleep do?", "When do you sleep?", "When sleep you?", "Do you sleep when?"], answer: "When do you sleep?", hint: "WH + Do + Özne + Fiil." },
            { question: "'Western' filmleri ne hakkındadır?", options: ["Uzaylılar", "Kovboylar", "Aşıklar", "Canavarlar"], answer: "Kovboylar", hint: "Vahşi batı." },
            { question: "'Have a shower' ne demektir?", options: ["Kahvaltı yapmak", "Duş almak", "Uyumak", "Yürümek"], answer: "Duş almak", hint: "Banyo yapmak." },
            { question: "'Why ___ you tired?' (Neden yorgunsun?)", options: ["do", "does", "are", "is"], answer: "are", hint: "Sıfat olduğu için 'to be' (are) kullanılır." },
            { question: "'Animation' filmleri kime yöneliktir genelde?", options: ["Sadece yetişkinlere", "Çocuklara ve aileye", "Askerlere", "Doktorlara"], answer: "Çocuklara ve aileye", hint: "Çizgi filmler." },
            { question: "'Work' kelimesi ile hangi fiil kullanılır? '___ work' (İşi bitirmek)", options: ["End", "Stop", "Finish", "Close"], answer: "Finish", hint: "Mesainin bitmesi." },
            { question: "'What kind of films do you like?' ne demektir?", options: ["Hangi tür filmleri seversin?", "Filmleri sever misin?", "Ne zaman film izlersin?", "Sinemaya gider misin?"], answer: "Hangi tür filmleri seversin?", hint: "Kind of = Tür/Çeşit." },
            { question: "'Who do you live ___?' boşluğa ne gelir?", options: ["at", "on", "with", "by"], answer: "with", hint: "Kiminle? (With whom / Who ... with)." },
            { question: "Sabah yapılan eylem hangisidir?", options: ["Have dinner", "Go to bed", "Have breakfast", "Watch evening news"], answer: "Have breakfast", hint: "Kahvaltı." },
            { question: "'Musical' film türü nasıldır?", options: ["Sessiz", "Şarkılı ve danslı", "Siyah beyaz", "Korkunç"], answer: "Şarkılı ve danslı", hint: "Müzikal." },
            { question: "'Make dinner' ne demektir?", options: ["Yemek yemek", "Yemek yapmak", "Yemek sipariş etmek", "Yemeği dökmek"], answer: "Yemek yapmak", hint: "Hazırlamak anlamında." },
            { question: "Hangi soru kalıbı saat sorar?", options: ["What time", "Where", "How", "Who"], answer: "What time", hint: "Saat kaçta." },
            { question: "'Interesting' sıfatının anlamı nedir?", options: ["Sıkıcı", "İlginç", "Kötü", "Uzun"], answer: "İlginç", hint: "Dikkat çekici." }
        ]
    }
];

// End of Part 1
