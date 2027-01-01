const cambridge = 'https://dictionary.cambridge.org/collocation/english/'
const sources = {
  verbs: ['British Council', 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/delexical-verbs-have-take-make-give-go-do'],
  grammar: ['Cambridge Dictionary', 'https://dictionary.cambridge.org/grammar/british-grammar/collocation_2'],
  consensus: ['Cambridge Dictionary', 'https://dictionary.cambridge.org/dictionary/english/consensus'],
  impact: ['Cambridge Dictionary', cambridge + 'impact'],
  evidence: ['Cambridge Dictionary', cambridge + 'evidence'],
  growth: ['Cambridge Dictionary', cambridge + 'growth'],
  challenge: ['Cambridge Dictionary', cambridge + 'challenge'],
  assumption: ['Cambridge Dictionary', cambridge + 'assumption'],
  burden: ['Cambridge Dictionary', cambridge + 'burden']
}

// Sources document usage. Translations, sample sentences and suggested bands are local.
const rows = [
  [5,"work","verbs","make a decision","đưa ra quyết định","We need to make a decision before the next team meeting."],
  [5,"health","verbs","make an appointment","đặt lịch hẹn","I called the clinic to make an appointment for Friday."],
  [5,"family","verbs","make a promise","hứa, đưa ra lời hứa","I only make a promise to my brother if I know I can keep it."],
  [5,"travel","verbs","make a plan","lập kế hoạch","Let's make a plan for the trip while the train times are fresh in our minds."],
  [5,"sports","verbs","go for a run","đi chạy bộ","I go for a run along the canal before breakfast on Sundays."],
  [5,"culture","verbs","give a speech","phát biểu trước mọi người","Our youngest volunteer will give a speech when the exhibition opens."],
  [5,"environment","grammar","heavy rain","mưa lớn","Heavy rain filled the water tank behind our house overnight."],
  [5,"education","challenge","big challenge","thử thách lớn","For me, asking the first question in class was a big challenge."],
  [6,"education","verbs","give a lecture","giảng bài hoặc thuyết giảng","An engineer came to give a lecture about designing accessible websites."],
  [6,"travel","verbs","make arrangements","thu xếp, sắp xếp","We had to make arrangements for a later train when the workshop ran over."],
  [6,"economy","growth","annual growth","tăng trưởng hằng năm","The report compares annual growth in ticket sales across three towns."],
  [6,"city","growth","rapid growth","sự tăng trưởng nhanh","Rapid growth in the number of flats has put pressure on local bus services."],
  [6,"environment","impact","negative impact","tác động tiêu cực","Residents described the negative impact of night traffic on their sleep."],
  [6,"culture","impact","lasting impact","ảnh hưởng lâu dài","Meeting the weavers had a lasting impact on the way I look at handmade clothes."],
  [6,"science","evidence","direct evidence","bằng chứng trực tiếp","The camera footage gave us direct evidence that birds used the new feeder."],
  [6,"work","challenge","considerable challenge","thách thức đáng kể","Moving the archive over a single weekend was a considerable challenge for our team."],
  [7,"argument","evidence","compelling evidence","bằng chứng có sức thuyết phục cao","The repeated measurements provided compelling evidence that the leak was getting worse."],
  [7,"academic","evidence","conflicting evidence","những bằng chứng trái ngược nhau","Two surveys offered conflicting evidence about why passengers avoided the evening bus."],
  [7,"science","evidence","insufficient evidence","bằng chứng chưa đủ","We found insufficient evidence to link the change in colour to water temperature."],
  [7,"work","consensus","reach a consensus","đạt được đồng thuận","It took two meetings to reach a consensus on which feature to build first."],
  [7,"society","consensus","growing consensus","sự đồng thuận ngày càng lớn","There is a growing consensus among residents that the crossing needs better lighting."],
  [7,"family","burden","financial burden","gánh nặng tài chính","Sharing a flat eased the financial burden of moving away from home."],
  [7,"economy","impact","adverse impact","tác động bất lợi","The shop owners expect the road closure to have an adverse impact on weekend sales."],
  [7,"trends","growth","accelerated growth","sự tăng trưởng với tốc độ ngày càng nhanh","The steeper curve after June shows accelerated growth in subscriptions."],
  [8,"academic","assumption","implicit assumption","giả định ngầm","The timetable rests on the implicit assumption that all passengers can use the stairs."],
  [8,"argument","assumption","dubious assumption","giả định có cơ sở đáng ngờ","Treating every download as a new reader relies on a dubious assumption about repeat users."],
  [8,"science","evidence","empirical evidence","bằng chứng dựa trên quan sát hoặc thực nghiệm","A month of classroom observations gave the team empirical evidence to compare with its predictions."],
  [8,"argument","evidence","irrefutable evidence","bằng chứng không thể bác bỏ","A single positive review hardly counts as irrefutable evidence that the course works for everyone."],
  [8,"society","burden","disproportionate burden","gánh nặng lớn bất tương xứng","A flat delivery fee places a disproportionate burden on households that can afford only small orders."],
  [8,"work","burden","cumulative burden","gánh nặng tích lũy","The review considered the cumulative burden of small reporting tasks on new staff."],
  [8,"technology","challenge","formidable challenge","thách thức rất khó vượt qua","Keeping the service available throughout the move proved a formidable challenge for the developers."],
  [8,"media","challenge","ethical challenge","thách thức về đạo đức","Publishing a personal story without exposing the source's identity posed an ethical challenge for the editor."]
]

export const referencedCollocations = rows.map(([band, topic, reference, term, meaning, example]) => ({
  id: 'collocation-' + term, pos: 'collocation', band, topic, term, meaning, example, source: sources[reference]
}))
