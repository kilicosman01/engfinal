const weeksDataPart2 = [
    {
        weekId: 8,
        title: "Hafta 8: Emir Kipleri ve Zamirler",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Emir Kipleri (Imperatives):</strong>
            Fiil ile başlar: <em>Open the door.</em> (Kapıyı aç).
            Olumsuz: <em>Don't talk.</em> (Konuşma).
            Öneri: <em>Let's go.</em> (Hadi gidelim).
          </li>
          <li><strong>Nesne Zamirleri (Object Pronouns):</strong>
            I -> Me (Beni/Bana)
            You -> You
            He -> Him
            She -> Her
            It -> It
            We -> Us
            They -> Them
          </li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'Open the window!' cümlesinin olumsuzu nedir?", options: ["Not open the window.", "No open the window.", "Don't open the window.", "Open not the window."], answer: "Don't open the window.", hint: "Emir cümleleri 'Don't' ile olumsuz yapılır." },
            { question: "'I love Ali.' cümlesinde Ali yerine hangisi gelebilir?", options: ["He", "Him", "His", "She"], answer: "Him", hint: "Fiilden sonra nesne zamiri (Object Pronoun) kullanılır." },
            { question: "'Let's ___ football.' boşluğa hangisi gelir?", options: ["play", "plays", "playing", "to play"], answer: "play", hint: "Let's yapısından sonra fiil yalın gelir." },
            { question: "'Be quiet!' ne demektir?", options: ["Hızlı ol", "Sessiz ol", "Dikkatli ol", "Mutlu ol"], answer: "Sessiz ol", hint: "Gültü yapma." },
            { question: "'Don't ___ !' (Gitme)", options: ["go", "come", "wait", "stay"], answer: "go", hint: "Gitmek." },
            { question: "'She hates ___.' (O, bizden nefret eder)", options: ["we", "our", "us", "ours"], answer: "us", hint: "Biz (Nesne hali)." },
            { question: "'Listen to ___!' (Beni dinle)", options: ["I", "my", "me", "mine"], answer: "me", hint: "Ben (Nesne hali)." },
            { question: "Emir cümlesi hangisidir?", options: ["You sit down.", "Sit down.", "Sitting down.", "To sit down."], answer: "Sit down.", hint: "Özne kullanılmaz, fiille başlar." },
            { question: "'Don't worry.' ne demektir?", options: ["Acele etme.", "Endişelenme.", "Konuşma.", "Gülme."], answer: "Endişelenme.", hint: "Rahat ol." },
            { question: "'Give it to ___.' (Onu onlara ver)", options: ["they", "them", "their", "theirs"], answer: "them", hint: "Onlar (Nesne hali)." },
            { question: "'Let's not ___ TV.' (Hadi TV izlemeyelim)", options: ["watch", "watching", "watches", "watched"], answer: "watch", hint: "Fiil yalın kalır." },
            { question: "'Can you help ___?' (Ona yardım edebilir misin? - Kadın)", options: ["she", "he", "her", "him"], answer: "her", hint: "Kadınlar için nesne zamiri." },
            { question: "Uyarı levhasında 'Stop' yazıyorsa ne yapmalısınız?", options: ["Hızlanmalı", "Durmalı", "Park etmeli", "Dönmeli"], answer: "Durmalı", hint: "Durmak." },
            { question: "'Look at ___!' (Ona bak! - Erkek)", options: ["he", "him", "his", "it"], answer: "him", hint: "Erkekler için nesne zamiri." },
            { question: "'Don't be ___.' (Geç kalma)", options: ["late", "time", "early", "fast"], answer: "late", hint: "Geç." },
            { question: "'Please ___ in.' (Lütfen içeri girin)", options: ["come", "go", "get", "take"], answer: "come", hint: "Gelmek." },
            { question: "'I like cats but I don't like ___.' (Köpekleri sevmem - they)", options: ["they", "them", "their", "it"], answer: "them", hint: "Çoğul bir nesnenin yerini tutuyor." },
            { question: "'Be careful!' ne demektir?", options: ["Dikkatli ol!", "Sessiz ol!", "Hızlı ol!", "Kibar ol!"], answer: "Dikkatli ol!", hint: "Tehlike anında söylenir." },
            { question: "'Wait for ___.' (Bizi bekle)", options: ["we", "us", "our", "ours"], answer: "us", hint: "Biz (Nesne)." },
            { question: "Olumlu emir cümlesi nasıl başlar?", options: ["Özne ile", "Don't ile", "Fiil ile", "Soru eki ile"], answer: "Fiil ile", hint: "İngilizcede gizli özne 'You' vardır ama yazılmaz." }
        ]
    },
    {
        weekId: 9,
        title: "Hafta 9: Can / Can't ve Hobiler",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Can / Can't:</strong>
            Yetenek: <em>I can swim.</em>
            İzin: <em>Can I go out?</em>
            Olasılık: <em>It can be cold.</em>
          </li>
          <li><strong>Fiiler (Like/Love/Hate + V-ing):</strong>
            Like (Sevmek), Love (Çok sevmek), Hate (Nefret etmek).
            Bu fiillerden sonra gelen eylem -ing eki alır.
            <em>I like reading. She hates cooking.</em>
          </li>
          <li><strong>Hobiler:</strong> Play tennis, Take photos, Surf the net.</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'I ___ swim.' (Yüzebilirim)", options: ["can", "do", "am", "have"], answer: "can", hint: "Yetenek bildirir." },
            { question: "'She ___ not speak German.' (Konuşamaz)", options: ["can", "is", "does", "cannot"], answer: "can", hint: "Olumsuzluk 'can not' veya 'can't' ile yapılır." },
            { question: "'Can you play guitar?' sorusuna olumlu cevap veriniz.", options: ["Yes, I do.", "Yes, I am.", "Yes, I can.", "Yes, I have."], answer: "Yes, I can.", hint: "Soru Can ile sorulduğu için cevap Can iledir." },
            { question: "'I love ___ books.'", options: ["read", "reading", "reads", "to read"], answer: "reading", hint: "Love fiilinden sonra -ing gelir." },
            { question: "'He hates ___ early.'", options: ["get up", "getting up", "gets up", "got up"], answer: "getting up", hint: "Hate fiilinden sonra -ing gelir." },
            { question: "'Can I ___ in?' (İçeri girebilir miyim?)", options: ["come", "coming", "comes", "came"], answer: "come", hint: "Can'den sonra fiil yalın gelir." },
            { question: "'They like ___ football.'", options: ["play", "playing", "plays", "played"], answer: "playing", hint: "Like + V-ing kuralı." },
            { question: "'A bird can ___.' (Kuş ne yapabilir?)", options: ["drive", "read", "fly", "cook"], answer: "fly", hint: "Uçmak." },
            { question: "'She can ___ well.' (O iyi dans edebilir)", options: ["dance", "dancing", "dances", "to dance"], answer: "dance", hint: "Yalın hal." },
            { question: "'I don't like ___.' (Alışverişi sevmem)", options: ["shop", "shopping", "shops", "shopped"], answer: "shopping", hint: "Like + V-ing." },
            { question: "'Take photos' ne demektir?", options: ["Resim çizmek", "Fotoğraf çekmek", "Fotoğraf almak", "Resme bakmak"], answer: "Fotoğraf çekmek", hint: "Kamera ile yapılır." },
            { question: "'Can you help me?' ne demektir?", options: ["Sana yardım edebilir miyim?", "Bana yardım edebilir misin?", "Nereye gidiyorsun?", "Ne yapıyorsun?"], answer: "Bana yardım edebilir misin?", hint: "Yardım isteği." },
            { question: "Hangisi bir hobidir?", options: ["Sleep", "Work", "Play chess", "Cry"], answer: "Play chess", hint: "Satranç oynamak." },
            { question: "'We ___ go to the party.' (Gidebiliriz)", options: ["can", "do", "are", "have"], answer: "can", hint: "İzin/Olasılık." },
            { question: "'Do you like ___ TV?'", options: ["watch", "watching", "watches", "watched"], answer: "watching", hint: "Like + V-ing." },
            { question: "'I can't ___ you.' (Seni duyamıyorum)", options: ["hear", "listen", "see", "speak"], answer: "hear", hint: "Duymak." },
            { question: "Balık ne yapabilir?", options: ["Walk", "Run", "Swim", "Talk"], answer: "Swim", hint: "Yüzmek." },
            { question: "'Surf the internet' ne demektir?", options: ["İnternette gezinmek", "İnterneti kapatmak", "Bilgisayar almak", "Oyun oynamak"], answer: "İnternette gezinmek", hint: "Sörf yapmak teriminden gelir." },
            { question: "Yetenek (Ability) bildiren cümle hangisidir?", options: ["I have a car.", "I am tall.", "I can play piano.", "I love you."], answer: "I can play piano.", hint: "Bir şeyi yapabilme becerisi." },
            { question: "'Can' fiilinin olumsuzu hangisidir?", options: ["Don't can", "Can't", "Doesn't can", "Not can"], answer: "Can't", hint: "Cannot kısaltması." }
        ]
    },
    {
        weekId: 10,
        title: "Hafta 10: Zaman, Tarih ve Sıra Sayıları",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Aylar (Months):</strong> January, February, March, April, May, June...</li>
          <li><strong>Sıra Sayıları (Ordinal Numbers):</strong> 1st (First), 2nd (Second), 3rd (Third). Diğerleri genellikle -th alır (4th - Fourth).</li>
          <li><strong>Tarih (Dates):</strong> 1990 -> Nineteen ninety. 2005 -> Two thousand and five.</li>
          <li><strong>Saatler (Time):</strong>
            Tam: O'clock.
            Buçuk: Half past.
            Çeyrek geçe: Quarter past.
            Çeyrek kala: Quarter to.
          </li>
        </ul>
      </div>
    `,
        questions: [
            { question: "Yılın ilk ayı hangisidir?", options: ["January", "February", "June", "July"], answer: "January", hint: "Ocak." },
            { question: "Mart ayı hangisidir?", options: ["May", "March", "Monday", "April"], answer: "March", hint: "3. ay." },
            { question: "Sıra sayısı olarak 'Birinci' nedir?", options: ["One", "Oneth", "First", "Once"], answer: "First", hint: "1st." },
            { question: "Sıra sayısı olarak 'İkinci' nedir?", options: ["Two", "Second", "Twoth", "Twice"], answer: "Second", hint: "2nd." },
            { question: "Sıra sayısı olarak 'Üçüncü' nedir?", options: ["Three", "Third", "Threeth", "Thrice"], answer: "Third", hint: "3rd." },
            { question: "12:00 (Öğlen) nasıl söylenir?", options: ["Midnight", "Noon", "Evening", "Morning"], answer: "Noon", hint: "Öğle vakti." },
            { question: "Saat 3:00 nasıl söylenir?", options: ["Three o'clock", "Third o'clock", "Three hours", "Three clock"], answer: "Three o'clock", hint: "Tam saatlerde o'clock kullanılır." },
            { question: "Saat 2:30 nasıl söylenir?", options: ["Half to two", "Half past two", "Two thirty", "Half two"], answer: "Half past two", hint: "Buçuk geçe." },
            { question: "Saat 10:15 nasıl söylenir?", options: ["Quarter to ten", "Quarter past ten", "Ten fifteen", "Ten quarter"], answer: "Quarter past ten", hint: "Çeyrek geçe." },
            { question: "Saat 4:45 (Beşe çeyrek var) nasıl söylenir?", options: ["Quarter past four", "Quarter to five", "Four forty-five", "Quarter five"], answer: "Quarter to five", hint: "Bir sonraki saate çeyrek kala." },
            { question: "1995 yılı nasıl okunur?", options: ["One nine nine five", "Nineteen ninety-five", "One thousand...", "Ninety five"], answer: "Nineteen ninety-five", hint: "İkiye bölünerek okunur (19-95)." },
            { question: "2010 yılı nasıl okunur?", options: ["Two thousand ten", "Twenty ten", "İkisi de doğru", "Hiçbiri"], answer: "İkisi de doğru", hint: "Hem 2000+10 hem de 20-10 şeklinde okunabilir." },
            { question: "August hangi aydır?", options: ["Ağustos", "Eylül", "Ekim", "Aralık"], answer: "Ağustos", hint: "Yaz mevsimi ayı." },
            { question: "September hangi aydır?", options: ["Ekim", "Kasım", "Eylül", "Ağustos"], answer: "Eylül", hint: "Sonbaharın başlangıcı." },
            { question: "Hangi ay 28 veya 29 çeker?", options: ["January", "February", "March", "April"], answer: "February", hint: "Şubat." },
            { question: "Cumhuriyet Bayramı (29th October) hangi aydadır?", options: ["October", "November", "December", "September"], answer: "October", hint: "Ekim." },
            { question: "Sıra sayısı '12th' nasıl okunur?", options: ["Twelveth", "Twelfth", "Twelve", "Twelves"], answer: "Twelfth", hint: "v harfi f'ye dönüşür." },
            { question: "'Spring' hangi mevsimdir?", options: ["Yaz", "Kış", "İlkbahar", "Sonbahar"], answer: "İlkbahar", hint: "Çiçeklerin açtığı mevsim." },
            { question: "'Winter' hangi mevsimdir?", options: ["Yaz", "Kış", "Sonbahar", "İlkbahar"], answer: "Kış", hint: "Kar yağar." },
            { question: "'Date' ne demektir?", options: ["Saat", "Tarih", "Yıl", "Ay"], answer: "Tarih", hint: "Takvim günü." }
        ]
    },
    {
        weekId: 11,
        title: "Hafta 11: Şimdiki Zaman",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Present Continuous Tense (Şimdiki Zaman):</strong>
            <br>Özne + am/is/are + Fiil-ing.
            <br>Olumlu: <em>I am sleeping.</em>
            <br>Olumsuz: <em>She isn't eating.</em>
            <br>Soru: <em>Are you coming?</em>
          </li>
          <li><strong>Seyahat Fiilleri:</strong> Pack a suitcase (Bavul hazırlamak), Buy tickets, Stay in a hotel.</li>
          <li><strong>Simple vs Continuous:</strong>
            Simple: Genelde yapılan (Every day).
            Continuous: Şu an yapılan (Now).
          </li>
        </ul>
      </div>
    `,
        questions: [
            { question: "Şu an ne yapıyorsun? 'I ___ English.'", options: ["study", "am studying", "studies", "studied"], answer: "am studying", hint: "Şimdiki zaman yapısı." },
            { question: "'Listen! The baby ___.' (Bebek ağlıyor)", options: ["cries", "is crying", "cry", "cried"], answer: "is crying", hint: "'Listen!' şu anı işaret eder." },
            { question: "'They ___ TV at the moment.'", options: ["are watching", "watch", "watches", "watched"], answer: "are watching", hint: "'At the moment' (Şu anda) zarfı." },
            { question: "'She ___ not working today.'", options: ["do", "does", "is", "are"], answer: "is", hint: "Şimdiki zaman olumsuzu (is not)." },
            { question: "'___ you listening to me?'", options: ["Do", "Are", "Is", "Have"], answer: "Are", hint: "You öznesi ile şimdiki zaman sorusu." },
            { question: "'Pack a suitcase' ne demektir?", options: ["Bilet almak", "Bavul hazırlamak", "Otele gitmek", "Uçağa binmek"], answer: "Bavul hazırlamak", hint: "Eşyaları çantaya koymak." },
            { question: "'Book a ticket' ne demektir?", options: ["Kitap okumak", "Bilet ayırtmak/almak", "Bilet satmak", "Kitap yazmak"], answer: "Bilet ayırtmak/almak", hint: "Book burada fiil olarak rezervasyon yapmak anlamındadır." },
            { question: "'Where are you ___?' (Nereye gidiyorsun?)", options: ["go", "goes", "going", "gone"], answer: "going", hint: "Am/is/are + V-ing." },
            { question: "'He is ___ a shower.'", options: ["have", "has", "having", "had"], answer: "having", hint: "-e düşer, -ing gelir." },
            { question: "'Look! It is ___.' (Kar yağıyor)", options: ["snow", "snows", "snowing", "snowed"], answer: "snowing", hint: "Look! şu anı gösterir." },
            { question: "Şimdiki zamanda 'Dance' fiili nasıl olur?", options: ["Danceing", "Dancing", "Dances", "Danced"], answer: "Dancing", hint: "Sondaki -e düşer." },
            { question: "'We are ___ in a hotel.'", options: ["stay", "stays", "staying", "stayed"], answer: "staying", hint: "Kalmak fiili." },
            { question: "Hangi zaman zarfı şimdiki zamanla kullanılır?", options: ["Yesterday", "Every day", "Now", "Last week"], answer: "Now", hint: "Şimdi." },
            { question: "'What is he doing?' sorusunun cevabı ne olabilir?", options: ["He works everyday.", "He is sleeping.", "He liked it.", "He is a doctor."], answer: "He is sleeping.", hint: "Sorudaki zaman ile cevap uyumlu olmalı." },
            { question: "'Sit' (Oturmak) fiili şimdiki zamanda nasıl yazılır?", options: ["Siting", "Sitting", "Sits", "Sat"], answer: "Sitting", hint: "Son harf çiftlenir (t -> tt)." },
            { question: "'Arrive' ne demektir?", options: ["Ayrılmak", "Varmak", "Uçmak", "Gezmek"], answer: "Varmak", hint: "Bir yere ulaşmak." },
            { question: "'I am not ___.' (Gülmüyorum)", options: ["laugh", "laughing", "laughs", "laughed"], answer: "laughing", hint: "Gülmek fiili -ing alır." },
            { question: "'Are they coming?' sorusuna olumsuz cevap verin.", options: ["Yes, they do.", "No, they don't.", "No, they aren't.", "Yes, they is."], answer: "No, they aren't.", hint: "Soruda 'are' kullanılmış." },
            { question: "'Buy souvenirs' ne demektir?", options: ["Bilet almak", "Hediyelik eşya almak", "Yemek almak", "Fotoğraf çekmek"], answer: "Hediyelik eşya almak", hint: "Hatıra eşyaları." },
            { question: "'Run' fiili şimdiki zamanda nasıl olur?", options: ["Runing", "Running", "Runs", "Ran"], answer: "Running", hint: "Çift n." }
        ]
    },
    {
        weekId: 12,
        title: "Hafta 12: Var/Yok ve Yer Edatları",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>There is / There are:</strong>
            Tekil: <em>There is a car.</em>
            Çoğul: <em>There are two cars.</em>
            Olumsuz: <em>There isn't a car.</em>
          </li>
          <li><strong>Some / Any:</strong>
            Some: Olumlu cümlelerde (There are some books).
            Any: Olumsuz ve sorularda (Are there any books?).
          </li>
          <li><strong>Yer Edatları:</strong> In (İçinde), On (Üstünde), Under (Altında), Next to (Bitişiğinde), Between (Arasında), In front of (Önünde), Behind (Arkasında).</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'There ___ a book on the table.' (Bir kitap var)", options: ["is", "are", "am", "be"], answer: "is", hint: "Tekil nesne." },
            { question: "'There ___ five students in the class.'", options: ["is", "are", "am", "was"], answer: "are", hint: "Çoğul nesne." },
            { question: "'Is there ___ milk?' (Soru)", options: ["some", "a", "any", "the"], answer: "any", hint: "Soru cümlelerinde 'hiç' anlamında." },
            { question: "'There aren't ___ pictures on the wall.' (Olumsuz)", options: ["some", "any", "a", "an"], answer: "any", hint: "Olumsuz cümlelerde." },
            { question: "'I have ___ money.' (Olumlu - Biraz)", options: ["any", "some", "a", "an"], answer: "some", hint: "Olumlu cümle, sayılamayan isim." },
            { question: "Masanın 'üstünde' demek için hangi edat kullanılır?", options: ["In", "On", "Under", "At"], answer: "On", hint: "Temas ederek üstünde." },
            { question: "Kutunun 'içinde' demek için hangi edat kullanılır?", options: ["In", "On", "Next to", "Behind"], answer: "In", hint: "İçinde." },
            { question: "'Under' ne demektir?", options: ["Üstünde", "Altında", "Yanında", "Önünde"], answer: "Altında", hint: "Aşağısında." },
            { question: "'Next to' ne demektir?", options: ["Uzağında", "Bitişiğinde/Yanında", "Arkada", "Önde"], answer: "Bitişiğinde/Yanında", hint: "Temas edecek kadar yakın." },
            { question: "'Between' ne demektir?", options: ["Arasında", "Ortasında", "Kenarında", "Dışında"], answer: "Arasında", hint: "İki şeyin ortası." },
            { question: "'Behind' ne demektir?", options: ["Önünde", "Arkasında", "Yanında", "İçinde"], answer: "Arkasında", hint: "Görünmeyen taraf." },
            { question: "'In front of' ne demektir?", options: ["Arkasında", "Önünde", "Altında", "Üstünde"], answer: "Önünde", hint: "Ön cephede." },
            { question: "'There is ___ apple.' (Bir elma)", options: ["a", "an", "some", "any"], answer: "an", hint: "Sesli harfle başlıyor." },
            { question: "Olumlu cümlede sayılabilen çoğul isimlerle hangisi kullanılır?", options: ["A", "An", "Some", "Any"], answer: "Some", hint: "Birkaç." },
            { question: "'Are there any cinemas?' sorusuna olumsuz cevap.", options: ["No, there isn't.", "No, there aren't.", "No, there don't.", "No, they aren't."], answer: "No, there aren't.", hint: "Soruda 'Are there' var." },
            { question: "'The cat is ___ the desk.' (Masanın altında)", options: ["on", "in", "under", "over"], answer: "under", hint: "Altında." },
            { question: "'There is ___ water in the glass.'", options: ["a", "many", "some", "any"], answer: "some", hint: "Su sayılamaz, olumlu cümle." },
            { question: "'Shelf' (Raf) kelimesinin çoğulu nedir?", options: ["Shelfs", "Shelves", "Shelfes", "Shelvies"], answer: "Shelves", hint: "f -> v değişimi." },
            { question: "Hangi edat 'Specific point' (Belirli bir nokta) için kullanılır?", options: ["In", "On", "At", "To"], answer: "At", hint: "At the door, at home." },
            { question: "'Is there a TV?' sorusuna olumlu cevap.", options: ["Yes, there are.", "Yes, there is.", "Yes, it is.", "Yes, is there."], answer: "Yes, there is.", hint: "Sorunun yapısına uygun cevap." }
        ]
    },
    {
        weekId: 13,
        title: "Hafta 13: Geçmiş Zaman (Düzenli)",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Past Simple (To Be):</strong>
            Am/Is -> Was (I was happy).
            Are -> Were (They were happy).
          </li>
          <li><strong>Düzenli Fiiller (Regular Verbs):</strong>
            Fiilin sonuna <strong>-ed</strong> takısı gelir.
            <em>Play -> Played, Watch -> Watched.</em>
            Olumsuz: <em>Didn't play.</em> (Fiil yalına döner).
          </li>
          <li><strong>Zaman Zarfları:</strong> Yesterday (Dün), Last year (Geçen yıl), ... ago (Önce).</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'I ___ at home yesterday.'", options: ["am", "is", "was", "were"], answer: "was", hint: "Am fiilinin geçmiş hali." },
            { question: "'They ___ happy last night.'", options: ["was", "were", "are", "did"], answer: "were", hint: "Are fiilinin geçmiş hali." },
            { question: "'She ___ tennis yesterday.' (Oynadı)", options: ["play", "played", "plays", "playing"], answer: "played", hint: "Düzenli fiil -ed alır." },
            { question: "'We ___ TV last weekend.' (İzledik)", options: ["watch", "watched", "watching", "watches"], answer: "watched", hint: "Düzenli fiil." },
            { question: "'He didn't ___ to the party.' (Gelmedi)", options: ["come", "came", "coming", "comes"], answer: "come", hint: "Didn't kullanıldığında fiil yalın kalır." },
            { question: "'Were you at school?' - 'Yes, I ___.'", options: ["was", "were", "am", "did"], answer: "was", hint: "Short answer: Yes, I was." },
            { question: "'Yesterday' ne demektir?", options: ["Bugün", "Yarın", "Dün", "Geçen hafta"], answer: "Dün", hint: "Geçmiş zaman zarfı." },
            { question: "'Last year' ne demektir?", options: ["Gelecek yıl", "Geçen yıl", "Bu yıl", "Son yıl"], answer: "Geçen yıl", hint: "Geçmiş." },
            { question: "'Two days ago' ne demektir?", options: ["İki gün sonra", "İki gün önce", "İki gün", "İkinci gün"], answer: "İki gün önce", hint: "Ago = Önce." },
            { question: "'Study' fiilinin geçmiş zaman hali nedir?", options: ["Studyed", "Studied", "Studies", "Studyd"], answer: "Studied", hint: "y -> ied dönüşümü." },
            { question: "'Stop' fiilinin geçmiş zaman hali nedir?", options: ["Stoped", "Stopped", "Stoppd", "Stops"], answer: "Stopped", hint: "Sondaki p çiftlenir." },
            { question: "'Did she ___ the car?' (Arabayı yıkadı mı?)", options: ["wash", "washed", "washes", "washing"], answer: "wash", hint: "Soru cümlesinde fiil yalın." },
            { question: "'Like' fiilinin geçmiş hali nedir?", options: ["Liked", "Likeds", "Likeed", "Liking"], answer: "Liked", hint: "Sadece -d eklenir çünkü e ile bitiyor." },
            { question: "Geçmiş zamanda olumsuzluk eki nedir (Fiiller için)?", options: ["Don't", "Doesn't", "Didn't", "Wasn't"], answer: "Didn't", hint: "Did not." },
            { question: "'Was she a doctor?' - 'No, she ___.'", options: ["weren't", "didn't", "isn't", "wasn't"], answer: "wasn't", hint: "Was not." },
            { question: "'It ___ raining yesterday.'", options: ["is", "was", "were", "did"], answer: "was", hint: "It öznesi was alır." },
            { question: "'They ___ visit us.' (Bizi ziyaret etmediler)", options: ["didn't", "don't", "not", "weren't"], answer: "didn't", hint: "Geçmiş zaman olumsuz." },
            { question: "'Work' geçmiş zaman hali?", options: ["Work", "Worked", "Working", "Works"], answer: "Worked", hint: "Düzenli fiil." },
            { question: "Hangisi geçmiş zaman zarfıdır?", options: ["Now", "Tomorrow", "Last night", "Next week"], answer: "Last night", hint: "Dün gece." },
            { question: "'Cry' geçmiş zaman hali?", options: ["Cryed", "Cried", "Crys", "Crying"], answer: "Cried", hint: "y düşer ied gelir." }
        ]
    },
    {
        weekId: 14,
        title: "Hafta 14: Geçmiş Zaman (Düzensiz)",
        notesHtml: `
      <div class="note-section">
        <h3>Dersin İçeriği</h3>
        <ul>
          <li><strong>Düzensiz Fiiller (Irregular Verbs):</strong>
            Fiillerin 2. halleri tamamen değişir.
            Go -> Went
            Get -> Got
            Have -> Had
            Do -> Did
            Buy -> Bought
            See -> Saw
            Eat -> Ate
            Come -> Came
          </li>
          <li><strong>Fiil Öbekleri:</strong> Go out (Dışarı çıkmak), Get up (Kalkmak).</li>
        </ul>
      </div>
    `,
        questions: [
            { question: "'Go' fiilinin 2. hali (Geçmiş) nedir?", options: ["Goed", "Gone", "Went", "Goes"], answer: "Went", hint: "Tamamen değişir." },
            { question: "'Have' fiilinin 2. hali nedir?", options: ["Haved", "Has", "Had", "Haven"], answer: "Had", hint: "Sahip olmak fiilinin geçmişi." },
            { question: "'See' (Görmek) fiilinin 2. hali nedir?", options: ["Seed", "Saw", "Seen", "Sees"], answer: "Saw", hint: "Gördü." },
            { question: "'Buy' (Satın almak) fiilinin 2. hali nedir?", options: ["Buyed", "Bought", "Boot", "Buys"], answer: "Bought", hint: "Okunuşu 'bot' gibidir." },
            { question: "'Eat' (Yemek) fiilinin 2. hali nedir?", options: ["Eated", "Ate", "Eaten", "Eats"], answer: "Ate", hint: "8 (Eight) gibi okunur." },
            { question: "'Come' (Gelmek) fiilinin 2. hali nedir?", options: ["Comed", "Came", "Coming", "Comes"], answer: "Came", hint: "o -> a değişimi." },
            { question: "'Do' fiilinin 2. hali nedir?", options: ["Doed", "Does", "Did", "Done"], answer: "Did", hint: "Yaptı." },
            { question: "'Get' fiilinin 2. hali nedir?", options: ["Geted", "Got", "Getting", "Gets"], answer: "Got", hint: "e -> o değişimi." },
            { question: "'I ___ to the cinema yesterday.' (Gittim)", options: ["go", "goed", "went", "gone"], answer: "went", hint: "Go -> Went." },
            { question: "'We ___ a new car.' (Satın aldık)", options: ["buyed", "bought", "buys", "buying"], answer: "bought", hint: "Buy -> Bought." },
            { question: "'She ___ breakfast at 7.' (Yaptı/Yedi)", options: ["have", "has", "had", "haved"], answer: "had", hint: "Have -> Had." },
            { question: "'Make' (Yapmak) fiilinin 2. hali nedir?", options: ["Maked", "Made", "Makes", "Making"], answer: "Made", hint: "k -> d değişimi." },
            { question: "'Drink' (İçmek) fiilinin 2. hali nedir?", options: ["Drinked", "Drank", "Drunk", "Drinks"], answer: "Drank", hint: "i -> a değişimi." },
            { question: "'Write' (Yazmak) fiilinin 2. hali nedir?", options: ["Writed", "Wrote", "Written", "Writes"], answer: "Wrote", hint: "i -> o değişimi." },
            { question: "'Read' (Okumak) fiilinin 2. hali nasıldır?", options: ["Readed", "Read (Red diye okunur)", "Road", "Reads"], answer: "Read (Red diye okunur)", hint: "Yazılışı aynı, okunuşu farklıdır." },
            { question: "'Meet' (Buluşmak) fiilinin 2. hali nedir?", options: ["Meeted", "Met", "Meeting", "Meets"], answer: "Met", hint: "Tek e." },
            { question: "'Did you ___ him?' (Onu gördün mü?)", options: ["saw", "see", "seen", "seeing"], answer: "see", hint: "Soru cümlesinde fiil yalın kalır." },
            { question: "'I didn't ___ anywhere.' (Hiçbir yere gitmedim)", options: ["go", "went", "gone", "going"], answer: "go", hint: "Didn't + Yalın fiil." },
            { question: "'Speak' (Konuşmak) fiilinin 2. hali nedir?", options: ["Speaked", "Spoke", "Spoken", "Speaks"], answer: "Spoke", hint: "ea -> o değişimi." },
            { question: "'Take' (Almak) fiilinin 2. hali nedir?", options: ["Taked", "Took", "Taken", "Takes"], answer: "Took", hint: "a -> oo değişimi." }
        ]
    }
];

// End of Part 2
