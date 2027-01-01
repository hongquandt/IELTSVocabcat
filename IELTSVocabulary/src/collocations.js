import { referencedCollocations } from './referencedCollocations.js'

// Original examples. Bands are suggested practice levels.
const byBand = {
  5: [
    ["environment","save energy","tiết kiệm năng lượng","We switch off the hallway lights during the day to save energy."],
    ["education","do homework","làm bài tập về nhà","I used to do homework at the kitchen table while my dad cooked dinner."],
    ["technology","charge a phone","sạc điện thoại","There's a socket by the window where you can charge a phone."],
    ["health","get some rest","nghỉ ngơi một chút","After a busy week, I stayed home on Saturday to get some rest."],
    ["transportation","catch a bus","bắt xe buýt","I leave home at seven to catch a bus to the office."],
    ["family","spend time together","dành thời gian bên nhau","Sunday lunch gives my family a chance to spend time together."],
    ["music","play the guitar","chơi đàn ghi-ta","My brother taught me to play the guitar using three simple chords."],
    ["sports","score a goal","ghi bàn thắng","I finally managed to score a goal in the last minute of the match."],
    ["work","take a break","nghỉ giải lao","I take a break after lunch and walk round the block."],
    ["travel","book a room","đặt phòng","We called the guesthouse to book a room with a river view."],
    ["food","set the table","dọn bàn ăn trước bữa","I set the table while my sister finishes making the soup."],
    ["crime","break the law","vi phạm pháp luật","The story follows a driver who is tempted to break the law to save time."],
    ["economy","save money","tiết kiệm tiền","I bring lunch from home to save money during my internship."],
    ["city","busy street","đường phố đông đúc","Our flat is on a busy street just behind the station."],
    ["media","watch the news","xem tin tức","My parents watch the news together after dinner."],
    ["culture","celebrate a festival","tổ chức hoặc tham gia mừng lễ hội","Each spring, families come home to celebrate a festival by the river."],
    ["society","make friends","kết bạn","Joining a walking group helped me make friends in a new city."],
    ["science","do an experiment","làm một thí nghiệm","We used two pots of beans to do an experiment on plant growth."],
    ["academic","take notes","ghi chép","I take notes by hand when someone explains a new idea."],
    ["trends","go up in price","tăng giá","Fresh berries tend to go up in price when the season ends."],
    ["argument","give a reason","đưa ra lý do","When I suggest changing a design, I try to give a reason for each change."]
  ],
  6: [
    ["environment","reduce waste","giảm lượng chất thải","The café started selling smaller portions to reduce waste."],
    ["education","make steady progress","tiến bộ đều đặn","Short daily conversations helped me make steady progress in English."],
    ["technology","back up files","sao lưu tệp","I back up files before I install a major update on my laptop."],
    ["health","follow a balanced diet","duy trì chế độ ăn cân bằng","Planning meals in advance helps me follow a balanced diet."],
    ["transportation","heavy traffic","giao thông đông đúc","Heavy traffic near the bridge adds ten minutes to my commute."],
    ["family","close bond","mối gắn bó thân thiết","My cousin and I developed a close bond during the summers we spent together."],
    ["music","live performance","buổi biểu diễn trực tiếp","Hearing the audience sing along was my favourite part of the live performance."],
    ["sports","regular exercise","việc tập thể dục đều đặn","Cycling to the station is how I fit regular exercise into my week."],
    ["work","meet a deadline","hoàn thành đúng hạn","We agreed to test the smallest change first so we could meet a deadline."],
    ["travel","travel light","mang ít hành lý","I travel light on weekend trips so I can walk straight from the station."],
    ["food","fresh produce","rau củ quả tươi","The market sells fresh produce from farms just outside town."],
    ["crime","report a crime","trình báo một vụ phạm tội","The leaflet explains where residents can report a crime."],
    ["economy","earn a living","kiếm sống","Several families in the village earn a living by selling pottery."],
    ["city","provide affordable housing","cung cấp nhà ở vừa túi tiền","The city plans to provide affordable housing near the new tram line."],
    ["media","reliable source","nguồn tin đáng tin cậy","I look for a reliable source before sharing a surprising headline."],
    ["culture","local custom","phong tục địa phương","Leaving a small gift for the host is a local custom my aunt explained to me."],
    ["society","raise awareness","nâng cao nhận thức","The students made posters to raise awareness of barriers faced by wheelchair users."],
    ["science","collect data","thu thập dữ liệu","The volunteers collect data on the number of birds that visit each feeder."],
    ["academic","reach a conclusion","đi đến kết luận","We needed a second interview before we could reach a conclusion."],
    ["trends","steady increase","mức tăng đều đặn","The chart shows a steady increase in weekday bus journeys."],
    ["argument","support a claim","đưa bằng chứng để củng cố một nhận định","One striking example may be too little to support a claim about an entire city."]
  ],
  7: [
    ["environment","curb emissions","kiềm chế lượng khí thải","The city is testing electric delivery vans to curb emissions in the centre."],
    ["education","bridge the gap","thu hẹp khoảng cách","My internship helped me bridge the gap between classroom exercises and working software."],
    ["technology","address a vulnerability","xử lý một điểm yếu về bảo mật","The team released an update to address a vulnerability in the old app."],
    ["health","access to care","khả năng tiếp cận dịch vụ chăm sóc sức khỏe","A weekly bus to the clinic improved access to care for villagers."],
    ["transportation","ease congestion","giảm ùn tắc","The school changed its opening time to ease congestion at the junction."],
    ["family","share the responsibility","cùng gánh vác trách nhiệm","My brothers and I share the responsibility for looking after our grandfather."],
    ["music","strike a chord","chạm đến cảm xúc, tạo sự đồng cảm","Lyrics about leaving home often strike a chord with students living abroad."],
    ["sports","build endurance","tăng sức bền","Our coach introduced longer, slower runs to help us build endurance."],
    ["work","constructive feedback","góp ý mang tính xây dựng","My mentor gave me constructive feedback on how to explain a bug clearly."],
    ["travel","an influx of visitors","một lượng lớn du khách đổ về","Extra ferries were needed to cope with an influx of visitors during the festival."],
    ["food","meet nutritional needs","đáp ứng nhu cầu dinh dưỡng","The school worked with families to design lunches that meet nutritional needs within a tight budget."],
    ["crime","deter crime","ngăn ngừa tội phạm bằng biện pháp răn đe","Residents proposed better street lighting as one way to deter crime."],
    ["economy","erode purchasing power","làm suy giảm sức mua","Even modest price rises can erode purchasing power when wages stay the same."],
    ["city","tackle urban sprawl","kiểm soát tình trạng đô thị lan rộng tràn lan","The council plans to tackle urban sprawl by building homes on unused industrial land."],
    ["media","shape public opinion","định hình dư luận","The photos chosen for a front page can shape public opinion about an event."],
    ["culture","preserve cultural heritage","gìn giữ di sản văn hóa","Recording folk songs is one way to preserve cultural heritage."],
    ["society","promote social inclusion","thúc đẩy sự hòa nhập xã hội","The library runs free conversation groups to promote social inclusion."],
    ["science","test a hypothesis","kiểm định một giả thuyết","The researchers used a second group of seedlings to test a hypothesis about light."],
    ["academic","draw a distinction","phân biệt rõ hai khái niệm","In my report I draw a distinction between signing up for a course and completing it."],
    ["trends","sharp decline","sự sụt giảm mạnh","The graph shows a sharp decline in ticket sales after the festival ended."],
    ["argument","weigh the evidence","cân nhắc các bằng chứng","We should weigh the evidence from both surveys before recommending a change."]
  ],
  8: [
    ["environment","irreversible damage","tổn hại không thể khắc phục","The report warns that draining the wetland could cause irreversible damage to its habitat."],
    ["education","attainment gap","khoảng cách về kết quả học tập","The tutors tracked whether extra lessons narrowed the attainment gap between the two groups."],
    ["technology","backward compatibility","khả năng tương thích ngược","We kept backward compatibility so older devices could still read the new files."],
    ["health","continuity of care","tính liên tục trong chăm sóc sức khỏe","Sharing appointment notes helped the two clinics maintain continuity of care."],
    ["transportation","latent demand","nhu cầu tiềm ẩn","Full buses on the new evening route revealed latent demand for late-night travel."],
    ["family","intergenerational mobility","sự dịch chuyển vị thế kinh tế hoặc xã hội giữa các thế hệ","The study used income records from parents and children to examine intergenerational mobility."],
    ["music","intricate harmonies","những bè hòa âm phức tạp, tinh tế","The choir rehearsed in small groups until everyone could hear the intricate harmonies."],
    ["sports","marginal gains","những cải thiện nhỏ có thể tích lũy thành lợi thế","The cycling team looked for marginal gains in everything from clothing to cornering technique."],
    ["work","delegate authority","phân quyền ra quyết định","As the studio grew, its founder had to delegate authority to the team leaders."],
    ["travel","seasonal fluctuations","những biến động theo mùa","The hotel adjusts its staffing levels to match seasonal fluctuations in demand."],
    ["food","trace contaminants","chất gây ô nhiễm hiện diện với lượng rất nhỏ","The laboratory checked the flour samples for trace contaminants."],
    ["crime","circumstantial evidence","bằng chứng gián tiếp","The missing key was a piece of circumstantial evidence in the detective novel."],
    ["economy","fiscal constraints","những hạn chế về ngân sách công","The council had to redesign the project to fit within its fiscal constraints."],
    ["city","competing demands","những nhu cầu cạnh tranh với nhau","The planners had to balance competing demands for housing, parks and parking spaces."],
    ["media","editorial discretion","quyền tự quyết về biên tập","The station gives producers editorial discretion over which interviews to broadcast."],
    ["culture","collective memory","ký ức tập thể","Songs passed down at family gatherings keep the old harbour alive in the town's collective memory."],
    ["society","systemic inequality","bất bình đẳng mang tính hệ thống","The interviews explore how school admission rules can reinforce systemic inequality."],
    ["science","confounding variable","biến gây nhiễu","The researchers treated room temperature as a possible confounding variable in the experiment."],
    ["academic","scrutinise the methodology","xem xét kỹ phương pháp nghiên cứu","Before citing the survey, I wanted to scrutinise the methodology behind its results."],
    ["trends","pronounced disparity","sự chênh lệch rõ rệt","The chart reveals a pronounced disparity in internet access between urban and rural households."],
    ["argument","a qualified endorsement","sự ủng hộ có kèm điều kiện hoặc bảo lưu","The review offered a qualified endorsement of the scheme, provided that costs were monitored."]
  ]
}

export const collocations = Object.entries(byBand).flatMap(([level, rows]) =>
  rows.map(([topic, term, meaning, example]) => ({
    id: 'collocation-' + term, topic, band: Number(level), term, meaning, example, pos: 'collocation'
  }))
).concat(referencedCollocations).sort((a, b) => a.band - b.band)
