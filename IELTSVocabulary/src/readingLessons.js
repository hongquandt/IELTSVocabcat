import { factPractice } from './factPractice.js'
import { headingPractice } from './headingPractice.js'

// Keep question positions stable because saved attempts refer to them by index.
const byLevel = (a, b) => a.level - b.level
export const factLessons = [
  {
    id: 'tool-library',
    level: 0,
    title: 'A library of things',
    focus: 'Phân biệt điều bài viết nói rõ với điều bạn tự suy ra.',
    paragraphs: [
      [
        'When the Westford library asked residents what they struggled to find at home, the most frequent answer was space.',
        'Several people mentioned tools that spent years in cupboards between one job and the next.',
        'The library responded by starting a collection of objects that people could borrow alongside books.',
        'Every item in the initial collection was donated free of charge by a local household, although a grant later allowed the library to buy sewing machines.'
      ],
      [
        'Anyone with a current library card can reserve an object online.',
        'For the first loan, the borrower must collect the object in person at the library so that a volunteer can demonstrate its use.',
        'The demonstration is included in the service.',
        'Unlike the books, which can be kept for three weeks, all the objects must be brought back within seven days.'
      ],
      [
        'The staff expected electric drills to be the most popular items.',
        'Yet the booking records for the first six months showed that carpet cleaners had been borrowed more often than anything else.',
        'Staff subsequently ordered two more cleaners.',
        'A nearby college has offered to provide volunteers for a series of repair evenings.'
      ],
      [
        'In an end-of-year survey, over half of the respondents said that borrowing an object had saved them the expense of buying one.',
        'Some also described meeting neighbours while waiting at the collection desk.',
        'The library asked about financial savings and social contact, but collected no data on the amount of space people had actually freed up at home.'
      ]
    ],
    questions: [
      { prompt: 'The library purchased some of the objects in its original collection.', answer: 'False', evidence: [0, 3],
        why: '“Every item” và “donated free of charge” xác nhận toàn bộ đồ ban đầu đều được tặng. Máy may chỉ được mua về sau.' },
      { prompt: 'A first-time borrower has to go to the library to pick up the object.', answer: 'True', evidence: [1, 1],
        why: '“In person” yêu cầu có mặt trực tiếp. Đặt trước qua mạng và đến nhận đồ là hai bước khác nhau.' },
      { prompt: 'Books and objects have the same loan period.', answer: 'False', evidence: [1, 3],
        why: 'Sách được giữ ba tuần, đồ vật chỉ bảy ngày. Hai con số khác nhau trực tiếp bác bỏ “the same”.' },
      { prompt: 'During the first half-year, carpet cleaners were borrowed more frequently than drills.', answer: 'True', evidence: [2, 1],
        why: '“More often than anything else” bao gồm cả máy khoan. Câu trước chỉ nói về dự đoán của nhân viên.' },
      { prompt: 'The college volunteers have previous experience of repairing electrical equipment.', answer: 'Not Given', evidence: [2, 3],
        why: 'Trường đề nghị cử tình nguyện viên. Bài không cho biết họ từng sửa thiết bị điện hay chưa. Tên hoạt động chưa đủ để xác định kinh nghiệm.' },
      { prompt: 'Most people who saved money also gained extra storage space at home.', answer: 'Not Given', evidence: [3, 2],
        why: 'Khảo sát có kết quả về tiền, còn diện tích được giải phóng chưa được đo. Thiếu dữ liệu không đồng nghĩa với việc không ai có thêm chỗ trống.' }
    ]
  },
  {
    id: 'night-buses',
    level: 1,
    title: 'Measuring the night bus trial',
    focus: 'Đối chiếu mốc thời gian, nhóm so sánh và đơn vị đo.',
    paragraphs: [
      [
        'The council in Bellhaven had long received requests for buses after midnight.',
        'A new fund finally enabled it to extend the operating hours of two routes for twelve weekends.',
        'One served the waterfront entertainment district and the other linked the central station to a hospital.',
        'The council published the routes together with a map of suggested stops, which it revised after a public meeting.'
      ],
      [
        'For the first four weekends passengers travelled free of charge.',
        'For the remaining eight they paid the ordinary daytime fare, with no additional fee for travelling at night.',
        'The launch coincided with a waterfront festival that ended just as fares were introduced.',
        'The analysts therefore cautioned against attributing the subsequent fall in passenger numbers entirely to the introduction of fares.'
      ],
      [
        'Ticket machines recorded each boarding, including those made by passengers changing from one route to the other.',
        'The reported figure of 4,800 for the whole trial consequently referred to journeys on individual buses, not to the number of different people carried.',
        'Although the waterfront service recorded more boardings in total, the hospital service carried more passengers per departure.',
        'This distinction mattered because buses ran twice as frequently on the waterfront route.'
      ],
      [
        'To investigate who depended on the service, interviewers spoke to passengers on the final two weekends.',
        'Of those interviewed on the hospital route, nearly two thirds said that they were returning from work.',
        'The interviews took place only on buses leaving the central station.',
        'For this reason the researchers advised against applying this proportion to passengers travelling in the opposite direction.'
      ],
      [
        'In its report the council recommended extending the trial through winter.',
        'Officials wanted to see whether the demand observed on mild autumn nights would persist in colder weather.',
        'A decision on permanent funding was postponed until these additional observations could be considered.'
      ]
    ],
    questions: [
      { prompt: 'Hospital employees were the first people to request buses after midnight.', answer: 'Not Given', evidence: [0, 0],
        why: 'Có đề nghị mở tuyến đêm từ lâu, nhưng bài không xác định ai đề nghị đầu tiên. Việc một tuyến tới bệnh viện chưa chứng minh nguồn gốc đề nghị.' },
      { prompt: 'Once charging began, a night trip cost the same as a daytime trip.', answer: 'True', evidence: [1, 1],
        why: '“Ordinary daytime fare” và “no additional fee” kết hợp lại có nghĩa là giá ban ngày và ban đêm bằng nhau.' },
      { prompt: 'A majority of festival visitors used the free bus service.', answer: 'Not Given', evidence: [1, 2],
        why: 'Thời gian lễ hội trùng với giai đoạn miễn phí. Bài không cho biết tỷ lệ khách lễ hội đã đi xe buýt, nên chưa thể kết luận “a majority”.' },
      { prompt: 'The figure of 4,800 counted each passenger only once, even if they changed buses.', answer: 'False', evidence: [2, 1],
        why: 'Báo cáo đếm lượt lên xe. Câu ngay trước xác nhận một lần đổi xe tạo thêm một lượt, trái với “only once”.' },
      { prompt: 'On average, an individual departure on the hospital route attracted more passengers than one on the waterfront route.', answer: 'True', evidence: [2, 2],
        why: '“Per departure” tương đương tính trên mỗi chuyến. Tuyến ven biển chỉ cao hơn khi cộng tổng lượt của tất cả các chuyến.' },
      { prompt: 'The interview sample covered passengers travelling in both directions on the hospital route.', answer: 'False', evidence: [3, 2],
        why: '“Only” giới hạn mẫu ở chiều rời nhà ga trung tâm. Chiều ngược lại bị loại khỏi mẫu nên “both directions” sai.' }
    ]
  },
  {
    id: 'orchard',
    level: 2,
    title: 'What counts as a visit?',
    focus: 'Tách quan sát khỏi diễn giải và kiểm tra phạm vi kết luận.',
    paragraphs: [
      [
        'When orchard managers in the Elwin valley began keeping strips of wild flowers between their apple trees, they hoped to attract insects to the blossom.',
        'A research team set out to examine the effect by comparing twelve orchards with flower strips and twelve without.',
        'Each orchard in the first group was paired with one growing the same variety of apple at a similar altitude.',
        'The owners had already chosen how to manage the ground between their trees before the researchers approached them.'
      ],
      [
        'Earlier surveys in the valley had counted every insect that landed on a blossom.',
        'For the new study, a landing qualified as a visit only if the insect made contact with the parts of the flower involved in pollen transfer.',
        'The distinction had practical consequences.',
        'A large beetle could spend several minutes on a petal and still contribute nothing to the final count, whereas the briefest contact by a small fly might qualify.'
      ],
      [
        'Cameras were installed on a sample of branches in each orchard.',
        'To reduce the risk of expectations influencing the results, the team cropped the recordings so that the ground beneath the trees was invisible.',
        'The students who classified the recordings were given no details about the management of the orchard from which each clip came.',
        'Where two students disagreed, a third viewed the clip independently before a decision was made.'
      ],
      [
        'During the first week of flowering, the orchards with strips received substantially more qualifying visits per hundred blossoms.',
        'In the second week, the difference between the two groups narrowed to a level the team could not distinguish from random variation.',
        'Rain had fallen across the valley between the two observation periods.',
        'The team was unable to separate the influence of rainfall from that of changes in the number of wild flowers in bloom.'
      ],
      [
        'For the growers, the ultimate question was whether the additional visits would translate into a larger harvest.',
        'Counting the apples remaining on each branch at harvest time would have provided a misleading answer because growers routinely removed young fruit to allow the rest to reach a marketable size.',
        'The team therefore counted developing fruit shortly before this thinning took place.',
        'The proportion of blossoms that had developed into fruit by then was similar in both groups, despite the earlier contrast in visits.'
      ],
      [
        'The team proposed following individual trees over several seasons.',
        'Such a study would allow the researchers to investigate whether differences between years were greater than those between neighbouring orchards within a single year.'
      ]
    ],
    questions: [
      { prompt: 'The researchers decided which owners should plant flower strips.', answer: 'False', evidence: [0, 3],
        why: 'Các chủ vườn đã tự quyết định trước khi nhóm nghiên cứu liên hệ. Ghép cặp để so sánh khác với việc phân công trồng hoa.' },
      { prompt: 'Under the new definition, a short visit could be counted even when a longer one was excluded.', answer: 'True', evidence: [1, 3],
        why: 'Con ruồi chỉ chạm thoáng qua vẫn có thể được tính, còn bọ đậu lâu trên cánh hoa có thể bị loại. Tiêu chí là vị trí tiếp xúc.' },
      { prompt: 'Students with experience of orchard work were more likely to agree in their classifications.', answer: 'Not Given', evidence: [2, 3],
        why: 'Bài giải thích cách xử lý bất đồng nhưng không so sánh mức độ đồng thuận theo kinh nghiệm làm vườn.' },
      { prompt: 'The study established that rain was the reason the difference in visit rates became smaller.', answer: 'False', evidence: [3, 3],
        why: 'Nhận định nói nghiên cứu đã xác lập nguyên nhân. Nghiên cứu lại không tách được tác động của mưa khỏi biến động số hoa. Việc trời có mưa là dữ kiện đúng nhưng chưa đủ cho kết luận đó.' },
      { prompt: 'The researchers measured early fruit development before growers removed some of the young apples.', answer: 'True', evidence: [4, 2],
        why: '“This thinning” chỉ việc tỉa bớt quả non ở câu trước. “Shortly before” cho biết phép đếm diễn ra trước khi tỉa.' },
      { prompt: 'The owners agreed to pay for the proposed longer study.', answer: 'Not Given', evidence: [5, 0],
        why: 'Theo dõi nhiều mùa là đề xuất của nhóm nghiên cứu. Bài chưa nêu nguồn tài trợ hay cam kết của chủ vườn.' }
    ]
  },
  ...factPractice
].sort(byLevel)

export const headingLessons = [
  {
    id: 'repair',
    level: 0,
    title: 'The repair evenings',
    focus: 'Tách ý bao quát của đoạn khỏi một ví dụ nổi bật.',
    headings: [
      'A new way to measure success',
      'Turning a queue into a classroom',
      'A lesson in bicycle maintenance',
      'A problem beyond the price of spare parts',
      'Making room for people with limited time',
      'The high cost of obtaining the right part'
    ],
    paragraphs: [
      [
        'At first, members of a neighbourhood repair club assumed that people threw things away because replacing a broken part was too expensive.',
        'But a survey at the local recycling centre suggested a different obstacle.',
        'Many visitors had already bought the right part, sometimes for just a few coins.',
        'What stopped them was the fear of damaging the object further when they tried to fit it.'
      ],
      [
        'At the first evening session, visitors left their possessions on a table and waited while volunteers worked through the pile.',
        'Within an hour the queue stretched out of the door.',
        'The volunteers then invited groups of visitors with similar problems to gather round a single table.',
        'As one bicycle owner learnt to adjust a brake, five others watched and then tried the same procedure on their own bikes.'
      ],
      [
        'Even with this arrangement, some residents found it difficult to attend an entire session.',
        'A parent collecting a child from an evening class might have only twenty minutes to spare.',
        'The club introduced short appointments that could be booked in advance, and reserved the first few places each week for quick jobs.',
        'This gave visitors a reliable idea of when they could leave.'
      ],
      [
        'The original monthly report listed the number of objects restored to working order.',
        'A visitor who went home with an unfinished repair counted for nothing, even if she had learnt enough to complete it later.',
        'The club now contacts participants a month after each event to ask what they have managed to mend on their own.',
        'Its annual report gives these independent repairs as much prominence as the work done at the club.'
      ]
    ],
    questions: [
      { answer: 3, line: 3, why: 'Đầu đoạn nêu giả thuyết về chi phí, cuối đoạn mới tiết lộ rào cản thực sự là sự e ngại. Người dân đã mua được linh kiện.' },
      { answer: 1, line: 2, why: 'Cách giải quyết hàng người chờ là biến một lần sửa thành buổi học nhóm. Chiếc xe đạp chỉ minh họa cho phương pháp này.' },
      { answer: 4, line: 2, why: 'Phụ huynh bận rộn là một ví dụ. Ý chính nằm ở cách tổ chức các lịch hẹn ngắn để nhiều người tham gia được.' },
      { answer: 0, line: 3, why: 'Đoạn so sánh báo cáo cũ và mới. Khả năng tự sửa đồ sau buổi học đã trở thành một thước đo thành công.' }
    ]
  },
  {
    id: 'sound-map',
    level: 1,
    title: 'Mapping the sound of a city',
    focus: 'Nhận ra ý chính được diễn đạt bằng từ đồng nghĩa.',
    headings: [
      'When two listeners disagree',
      'How market opening hours changed with the seasons',
      'Keeping different seasons comparable',
      'A discovery that changed the original question',
      'The limits of a single number',
      'From observation to a change in street design',
      'Measuring the distance that market noise travels'
    ],
    paragraphs: [
      [
        'City engineers had long used a map showing the average sound level on each street.',
        'For identifying districts where residents were exposed to very loud traffic, the map was useful.',
        'Yet a fountain and a row of delivery vans could produce identical readings while creating quite different experiences for a person sitting nearby.',
        'The figures could indicate how much sound reached a bench, but said little about what it was like to sit there.'
      ],
      [
        'A team of students initially planned to record how far the noise of the central market travelled.',
        'On an early walk they noticed that even within the market the sounds of voices seemed to disappear wherever a refrigeration unit was running.',
        'As a result, their investigation shifted from the distance travelled by a sound to the conditions under which one sound concealed another.',
        'They began to record which sounds could be heard together at a series of fixed points.'
      ],
      [
        'When volunteers described these recordings, one might label a particular sound as music while another called it an alarm.',
        'Rather than asking a supervisor to select the correct description, the team retained both labels.',
        'The map displayed the proportion of listeners who had chosen each term.',
        'In this way, the uncertainty of identification became visible to anyone using the map.'
      ],
      [
        'The market was busier in summer, when stalls also stayed open later.',
        'A recording made just before closing in July would therefore capture a different stage of the city’s daily routine from one made just before closing in January.',
        'To avoid confusing a change in the hour with a change in the season, the students returned to each site at precisely the same clock time throughout the year.'
      ],
      [
        'The recordings eventually attracted the attention of the team responsible for rebuilding the market entrance.',
        'One section of pavement was wide enough for seats, but nearby machinery made conversation difficult.',
        'The planners shifted the proposed seating behind a low wall identified on the map as a barrier to the machinery noise.',
        'They also left a gap facing the stalls so that customers could still hear the traders calling out.'
      ]
    ],
    questions: [
      { answer: 4, line: 3, why: 'Cùng một số đo âm lượng có thể tương ứng với hai trải nghiệm khác nhau. Ví dụ đài phun nước cho thấy giới hạn của một chỉ số duy nhất.' },
      { answer: 3, line: 2, why: 'Cụm “shifted from … to …” cho thấy một quan sát tình cờ đã đổi hướng nghiên cứu từ khoảng cách sang hiện tượng âm thanh bị che lấp.' },
      { answer: 0, line: 1, why: 'Việc giữ lại cả hai nhãn giải quyết bất đồng giữa người nghe. Âm nhạc và chuông báo chỉ là ví dụ minh họa.' },
      { answer: 2, line: 2, why: 'Giờ đóng cửa thay đổi theo mùa. Cố định giờ thu âm giúp so sánh các mùa trên cùng một cơ sở.' },
      { answer: 5, line: 2, why: 'Bản đồ được dùng để chuyển vị trí ghế và bố trí khoảng trống. Hai chi tiết cùng cho thấy kết quả nghiên cứu đã tác động tới thiết kế.' }
    ]
  },
  {
    id: 'archives',
    level: 2,
    title: 'Reading between the entries',
    focus: 'Theo dõi sự chuyển hướng lập luận và loại tiêu đề chỉ đúng một phần.',
    headings: [
      'An alternative explanation for a sudden decline',
      'A partnership that broadened access to the records',
      'The danger of treating silence as evidence',
      'The rise of a neighbouring port at Maren’s expense',
      'The unexpected value of apparently identical copies',
      'A change in what qualified for inclusion',
      'A question the surviving documents cannot settle',
      'Tracking the relocation of local firms'
    ],
    paragraphs: [
      [
        'Historians trying to reconstruct the working lives of women in the port of Maren once relied heavily on the town’s annual trade directories.',
        'Few women appeared in the earliest volumes, and the temptation was to conclude that few had run businesses.',
        'Yet several women who signed leases for workshops in those very years are absent from the directories.',
        'A missing entry, it became clear, could tell the historian as much about the compiler as about the person being sought.'
      ],
      [
        'For decades the publishers had invited any resident willing to pay a small fee to submit a name and occupation.',
        'From the middle of the century, however, an entry was reserved for those whose premises had a separate entrance from the street.',
        'The subscription fee remained unchanged.',
        'A dressmaker receiving customers in her kitchen might thus vanish from one edition to the next while continuing to serve exactly the same clientele.'
      ],
      [
        'A further puzzle was the abrupt fall in the number of entries for boat builders ten years later.',
        'A contemporary newspaper attributed this to competition from a neighbouring port, an account repeated in several local histories.',
        'An examination of the addresses, however, revealed that most of the missing yards had reappeared under the heading of marine engineering.',
        'Much of the apparent contraction could therefore be accounted for by a shift in terminology.'
      ],
      [
        'The archive held as many as six copies of certain editions.',
        'Since the printed pages were indistinguishable, it was once proposed that a single example of each should be retained.',
        'Before the decision was taken, a librarian noticed faint pencil marks in a volume that had belonged to a delivery firm.',
        'These turned out to be corrections to business addresses, while another copy contained dates on which particular shops had closed.',
        'Each volume preserved a distinct layer of information supplied by its users.'
      ],
      [
        'For a long time these annotations could be consulted only by visitors able to travel to Maren.',
        'The archive then joined forces with a navigation museum whose volunteers had experience in photographing fragile paper.',
        'The archive supplied descriptions and the museum produced images in which even the faintest notes could be enlarged.',
        'The resulting collection is freely searchable from outside the town, and descendants living abroad have begun to contribute identifications.'
      ],
      [
        'The new material makes it possible to trace the movement of many businesses from one address to another.',
        'What remains elusive is the distribution of authority within each enterprise.',
        'A name printed above the door might belong to the person who negotiated contracts or to a relative who simply owned the building.',
        'Neither the printed lists nor the handwritten additions consistently distinguish between these roles, so estimates of how many firms women actually controlled must remain provisional.'
      ]
    ],
    questions: [
      { answer: 2, line: 3, why: 'Hợp đồng thuê xưởng cho thấy có người kinh doanh dù tên họ vắng trong danh bạ. “Silence” ở đây là khoảng trống của hồ sơ.' },
      { answer: 5, line: 1, why: 'Tiêu chuẩn được ghi tên chuyển từ đóng phí sang có lối vào riêng. Người thợ may minh họa hệ quả của thay đổi này.' },
      { answer: 0, line: 3, why: 'Câu chuyện cạnh tranh bị thách thức bởi bằng chứng cùng địa chỉ xuất hiện dưới tên ngành khác. Số liệu giảm có thể xuất phát từ cách phân loại.' },
      { answer: 4, line: 4, why: 'Nội dung in giống nhau, nhưng ghi chú bằng bút chì của từng người dùng bổ sung thông tin riêng. Đề xuất loại bản trùng chỉ là bối cảnh.' },
      { answer: 1, line: 3, why: 'Kho lưu trữ và bảo tàng kết hợp chuyên môn để người ở xa cũng tra cứu được. Việc phóng to ảnh là phương tiện thực hiện.' },
      { answer: 6, line: 3, why: 'Đoạn mở đầu bằng điều có thể xác định rồi chuyển sang điều còn bỏ ngỏ. Hồ sơ chưa đủ để biết ai thực sự điều hành doanh nghiệp.' }
    ]
  },
  ...headingPractice
].sort(byLevel)
