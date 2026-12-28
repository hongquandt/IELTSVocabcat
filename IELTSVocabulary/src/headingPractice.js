// Original fictional passages. Paragraph, sentence and option indices start at zero.
export const headingPractice = [
  {
    id: 'walking-school',
    level: 0,
    title: 'The walking school bus',
    focus: 'Tìm vấn đề chung mà các ví dụ trong đoạn cùng giải quyết.',
    headings: [
      'Making the stops easy to recognise',
      'The cost of hiring a school bus',
      'Sharing the morning duty',
      'A short journey with a practical obstacle',
      'An unexpected friendship between age groups',
      'Why the most direct route was rejected',
      'Helping parents read the timetable',
      'A rule for dealing with delays'
    ],
    paragraphs: [
      [
        'At Brook Lane School, many children arrived by car even though their homes were less than a kilometre away.',
        'A survey found that most parents were happy with the distance.',
        'Their difficulty was finding an adult who could accompany a child across two busy roads before work.'
      ],
      [
        'One father suggested that a single pair of adults could take several families’ children to school together.',
        'Parents drew up a timetable that gave each household a turn at leading the group.',
        'A family working an early shift could exchange its turn with a neighbour.'
      ],
      [
        'The most direct path ran past a bakery with a narrow strip of pavement.',
        'When two children stopped to tie their shoes, the rest of the group had to step into the road.',
        'The parents therefore chose a slightly longer route with room for everyone to stop safely.'
      ],
      [
        'Younger pupils sometimes waited at the wrong garden gate because they could not read house numbers.',
        'The school gave each meeting place a different animal sign.',
        'A matching picture on each child’s card showed which sign to look for.'
      ],
      [
        'Waiting for late arrivals at every stop soon put the group behind schedule.',
        'The walkers now leave each stop at the advertised minute.',
        'Parents who miss the group must make their own arrangements to get their children to school.'
      ],
      [
        'Teachers had expected to see less traffic outside the gates.',
        'What surprised them was the sight of eleven-year-olds looking for their youngest walking companions in the playground.',
        'Friendships formed on the morning walk had crossed the usual boundaries between school years.'
      ]
    ],
    questions: [
      { answer: 3, line: 2,
        why: 'Khoảng cách rất ngắn. Trở ngại thực sự là trẻ thiếu người đi cùng qua đường.' },
      { answer: 2, line: 1,
        why: 'Điểm chung của lịch phân công và việc đổi ca là chia trách nhiệm giữa các gia đình.' },
      { answer: 5, line: 2,
        why: 'Việc thiếu chỗ đứng cho cả nhóm giải thích quyết định đi đường vòng.' },
      { answer: 0, line: 1,
        why: 'Biển hình con vật và hình tương ứng trên thẻ giúp trẻ nhận ra đúng điểm đón.' },
      { answer: 7, line: 1,
        why: 'Đoạn nêu cách xử lý khi một gia đình đến muộn, gồm giờ rời điểm và trách nhiệm đưa trẻ đi học.' },
      { answer: 4, line: 2,
        why: 'Điều gây bất ngờ là tình bạn giữa học sinh khác tuổi kéo dài cả ngoài giờ đi bộ.' }
    ]
  },
  {
    id: 'market-crates',
    level: 0,
    title: 'A box that comes back',
    focus: 'Theo dõi chức năng của từng thay đổi trong một quy trình.',
    headings: [
      'Putting unused space to work',
      'Removing the need to find the original seller',
      'Separating boxes according to their contents',
      'An incentive to return empty containers',
      'A new source of wood for boxes',
      'Waste at the end of a single trip',
      'A benefit for a different group of workers',
      'A simple way to separate damaged boxes'
    ],
    paragraphs: [
      [
        'Every Friday the square filled with wooden boxes of fruit and vegetables.',
        'Once the stalls closed, the cleaning team took away a truckload of empty boxes.',
        'Most were still strong enough to carry a full load, yet their useful life had lasted just one journey.'
      ],
      [
        'Traders agreed to add a small deposit to the price of each full box.',
        'Customers got the deposit back when they brought the empty box to the market.',
        'Even shoppers who came only once a month began to save their boxes.'
      ],
      [
        'A customer might buy apples from a stall that was absent the following week.',
        'At first this meant taking the empty box home again.',
        'Under a new agreement, any participating trader now accepts a box carrying the market stamp.'
      ],
      [
        'Traders had little time to inspect every box as they loaded their vans.',
        'Staff at the entrance began attaching a red tag to boxes that needed repair and a green one to those ready for use.',
        'The two colours could be seen from several metres away.'
      ],
      [
        'A van delivered flowers from a nursery each morning and returned to the countryside almost empty.',
        'The driver offered to use the spare space to carry boxes back to nearby farms.',
        'The service fitted into the existing delivery round.'
      ],
      [
        'The market manager first asked traders and customers what they thought of the scheme.',
        'Then the cleaning team asked to be included in the review.',
        'With fewer boxes blocking the paths, its members could finish sweeping well before the evening buses arrived.'
      ]
    ],
    questions: [
      { answer: 5, line: 2,
        why: 'Đoạn nhấn mạnh thùng còn dùng tốt nhưng bị vứt bỏ ngay sau một chuyến.' },
      { answer: 3, line: 1,
        why: 'Khoản tiền được hoàn khiến người mua có lý do mang thùng trở lại.' },
      { answer: 1, line: 2,
        why: 'Thay vì đi tìm đúng quầy đã bán hàng, khách có thể trả thùng tại bất kỳ quầy tham gia nào.' },
      { answer: 7, line: 1,
        why: 'Hai màu thẻ giúp phân loại thùng cần sửa trước khi chất hàng.' },
      { answer: 0, line: 1,
        why: 'Khoảng trống trong xe chiều về được tận dụng để chở thùng.' },
      { answer: 6, line: 2,
        why: 'Người dọn chợ được lợi vì đường đi thông thoáng hơn, dù họ không tham gia mua bán.' }
    ]
  },
  {
    id: 'book-hospital',
    level: 0,
    title: 'Inside a book hospital',
    focus: 'Nhận diện ý chính khi đoạn văn dẫn bằng một vật cụ thể.',
    headings: [
      'The popularity of illustrated adventure stories',
      'Deciding which patients come first',
      'Passing skills to the next team',
      'Temporary access to a text under repair',
      'Learning on objects of little value',
      'Finding a common cause of damage',
      'Making permanent replacements for missing books',
      'A record of what has been done'
    ],
    paragraphs: [
      [
        'A torn adventure story and a damaged atlas arrived at the school’s book hospital on the same morning.',
        'The atlas was needed for a geography class the next day, while nobody had reserved the story.',
        'The pupils in charge placed urgent requests at the front of the repair queue.'
      ],
      [
        'A new volunteer rarely touches a library book on the first day.',
        'Instead, the librarian hands out old advertising leaflets on which to practise making neat folds.',
        'Only after a volunteer can line up the edges accurately does work on the collection begin.'
      ],
      [
        'Each damaged volume travels through the workshop with a small paper slip.',
        'Pupils enter the date and a description of every repair on the slip.',
        'If a cover comes loose again, the next volunteer can check which method was used before.'
      ],
      [
        'A class sometimes needs a particular chapter while the book is still on the workbench.',
        'The librarian provides a temporary copy of the relevant pages for classroom use.',
        'The class returns the sheets as soon as the repaired volume arrives.'
      ],
      [
        'Several large books came in with scratches at exactly the same height on their covers.',
        'The volunteers traced them all to the bottom shelf of a trolley.',
        'A screw sticking out of the side had been catching each book as it was lifted out.'
      ],
      [
        'The oldest volunteers leave the school in June.',
        'For the final month each works alongside a younger pupil who will take over in September.',
        'By the last week the younger pupils carry out the repairs while their partners watch.'
      ]
    ],
    questions: [
      { answer: 1, line: 2,
        why: 'Hai cuốn sách minh họa tiêu chí xếp thứ tự ưu tiên theo nhu cầu sử dụng.' },
      { answer: 4, line: 1,
        why: 'Tờ quảng cáo cũ là vật liệu luyện tay trước khi học sinh được sửa sách thật.' },
      { answer: 7, line: 1,
        why: 'Phiếu đi theo sách lưu lại từng thao tác và ngày thực hiện để người sau tra cứu.' },
      { answer: 3, line: 1,
        why: 'Bản chụp tạm thời giúp lớp học tiếp tục đọc khi cuốn sách đang được sửa.' },
      { answer: 5, line: 2,
        why: 'Nhiều bìa sách cùng hỏng ở một vị trí dẫn đến việc tìm ra con vít nhô ra.' },
      { answer: 2, line: 1,
        why: 'Các buổi làm việc theo cặp giúp nhóm cũ truyền kinh nghiệm trước khi rời trường.' }
    ]
  },
  {
    id: 'reef-model',
    level: 1,
    title: 'A coastline on the classroom floor',
    focus: 'Phân biệt mục đích của mô hình với các bước chế tạo.',
    headings: [
      'Giving depth a physical form',
      'Why accurate proportions made the banks easy to see',
      'Using local knowledge to fill a gap',
      'A change in the way pupils explained decisions',
      'A difficulty with reading flat charts',
      'A deliberate departure from scale',
      'Why the smallest boats ran aground',
      'A test that required a new route'
    ],
    paragraphs: [
      [
        'When coastal pilots visited a school in Port Lyle, they brought charts marked with hundreds of depth measurements.',
        'Pupils could point out the deepest sounding and read the depth at the harbour entrance.',
        'Asked to describe the shape of the seabed between these points, however, most could offer little more than a guess.'
      ],
      [
        'The class traced each line of equal depth on to a separate sheet of cardboard and cut along it.',
        'Stacking the sheets in order produced a landscape of ridges and hollows that pupils could explore with their fingers.',
        'A narrow channel between two banks became immediately apparent.'
      ],
      [
        'At the scale chosen for the width of the bay, the highest bank would have risen less than a millimetre above its surroundings.',
        'A faithful model would have felt almost flat.',
        'The class multiplied vertical distances by twenty and placed a warning about the exaggeration beside the model.'
      ],
      [
        'The official chart ended a short way inside the river mouth.',
        'Members of a rowing club supplied their own depth readings for the stretch between that point and the clubhouse.',
        'Pupils used the figures to build a detachable extension in a different colour.'
      ],
      [
        'For the final exercise the pilots removed the model and distributed clean copies of the chart.',
        'The familiar landing stage was marked as closed.',
        'Each pupil had to plot a course to a different landing place while keeping a vessel of a specified draught clear of the banks.'
      ],
      [
        'Compared with an exercise at the start of term, the number of correct routes rose only slightly.',
        'The striking difference lay in the reasons pupils gave for their choices.',
        'Where they had previously quoted isolated numbers, they now described how a continuous ridge blocked a seemingly direct approach.'
      ]
    ],
    questions: [
      { answer: 4, line: 2,
        why: 'Học sinh đọc được từng con số nhưng chưa hình dung được hình dạng đáy biển giữa các điểm đo.' },
      { answer: 0, line: 1,
        why: 'Ghép các lớp bìa biến đường đồng độ sâu trên giấy thành bề mặt có thể sờ được.' },
      { answer: 5, line: 2,
        why: 'Nhóm chủ động phóng đại chiều đứng vì tỷ lệ chính xác khiến mô hình gần như phẳng.' },
      { answer: 2, line: 1,
        why: 'Thông tin của người chèo thuyền bổ sung phần thiếu trên hải đồ. Đó là lý do có đoạn tháo rời được.' },
      { answer: 7, line: 2,
        why: 'Cầu tàu bị đóng trong đề bài buộc học sinh vận dụng kiến thức vào hành trình chưa tập.' },
      { answer: 3, line: 2,
        why: 'Số đáp án đúng ít thay đổi, nhưng cách lý giải chuyển từ điểm riêng lẻ sang hình dạng cả dải đáy biển.' }
    ]
  },
  {
    id: 'food-labels',
    level: 1,
    title: 'A date on a jar',
    focus: 'Theo dõi sự khác biệt giữa cách hiểu, lựa chọn và hành vi thực tế.',
    headings: [
      'Extending the design beyond the main label',
      'A demand for an alternative response',
      'The expense of replacing printing equipment',
      'Different meanings attached to the same words',
      'Why stated intentions needed checking',
      'A comparison of four different print sizes',
      'Isolating the effect of the wording',
      'An unexpected use for photographs'
    ],
    paragraphs: [
      [
        'In interviews outside a grocery store, shoppers were shown a jar bearing a date beside the words ‘at its best’.',
        'Some interpreted the date as the last day on which the producer expected the flavour to be ideal, while others believed it was a strict deadline for using the contents.',
        'All had read exactly the same label.'
      ],
      [
        'To investigate the disagreement, a design team photographed a single jar and produced four versions of the image.',
        'The date stayed in the same position and the type remained the same size.',
        'Only the phrase accompanying the date varied, allowing the designers to attribute differences in interpretation to the words themselves.'
      ],
      [
        'In the first round, participants had to choose between keeping the jar and throwing it away.',
        'Several objected that they would first ask someone what the label meant.',
        'At their request, the next questionnaire included a third option for those who wanted more information before deciding.'
      ],
      [
        'The designers were wary of treating a tick on a form as a reliable guide to conduct in a kitchen.',
        'Someone prepared to read a label carefully during an interview might barely glance at it when putting away groceries.',
        'The team therefore arranged a second phase in volunteers’ homes.'
      ],
      [
        'Volunteers took a photograph of each cupboard shelf so that researchers could identify the products being discussed.',
        'When the pictures arrived, a detail unrelated to the inventory caught the team’s attention.',
        'In many kitchens the jars stood with their labels facing the wall, placing even the clearest wording out of sight.'
      ],
      [
        'The producer retained the phrase that had caused the least confusion in interviews.',
        'It also printed the date and phrase on the lid, where both could be read from above.',
        'The revised packaging was sent back to the households for a further trial.'
      ]
    ],
    questions: [
      { answer: 3, line: 1,
        why: 'Hai cách diễn giải đối lập của người mua là trọng tâm, dù họ đọc cùng một dòng.' },
      { answer: 6, line: 2,
        why: 'Giữ nguyên cỡ chữ, vị trí và hình ảnh giúp tách riêng tác động của cách viết.' },
      { answer: 1, line: 2,
        why: 'Người tham gia yêu cầu thêm phương án vì hai lựa chọn có sẵn không phản ánh sự phân vân.' },
      { answer: 4, line: 1,
        why: 'Ví dụ về thời gian đọc ở nhà cho thấy trả lời trong khảo sát có thể khác việc làm thật.' },
      { answer: 7, line: 2,
        why: 'Ảnh ban đầu dùng để nhận diện sản phẩm, sau đó lại làm lộ việc che khuất nhãn.' },
      { answer: 0, line: 1,
        why: 'Đưa thông tin lên nắp là thay đổi vị trí hiển thị để người dùng đọc được từ trên xuống.' }
    ]
  },
  {
    id: 'choir-distance',
    level: 1,
    title: 'A choir in separate rooms',
    focus: 'Theo dõi chuỗi nguyên nhân và cách thay đổi phương pháp tập.',
    headings: [
      'Individual weaknesses become easier to hear',
      'Choosing a single singer to replace the choir',
      'An opportunity created by an interruption',
      'Replacing mutual adjustment with a fixed guide',
      'Why following one another failed',
      'A shortage of suitable rehearsal rooms',
      'Retaining part of the experiment',
      'A loss that had little to do with music'
    ],
    paragraphs: [
      [
        'A burst pipe closed the rehearsal hall just as the Northbank choir was preparing a new programme.',
        'The conductor proposed meeting by video until repairs were complete.',
        'For members who had moved away and missed singing with their old friends, the disruption offered a chance to rejoin the group.'
      ],
      [
        'At the first online rehearsal the conductor asked everyone to listen to the other voices and adjust accordingly.',
        'A note sung in one house reached the others a fraction of a beat late.',
        'As each singer slowed down to match a delayed sound, the group fell further and further out of step.'
      ],
      [
        'For the next session the pianist recorded an accompaniment preceded by four sharp clicks.',
        'Each member sang to the same recording with the other microphones muted.',
        'The conductor could invite a single voice to be heard while everyone else continued privately.'
      ],
      [
        'A questionnaire asked members what they missed most about meeting at the hall.',
        'The commonest answer concerned the conversations that used to take place while chairs were being arranged and coats collected.',
        'The choir began opening its video call fifteen minutes early for informal exchanges.'
      ],
      [
        'Members submitted separate recordings so that a volunteer could combine them for a concert.',
        'Listening to each part in isolation, the conductor noticed uncertain endings that the sound of stronger neighbours had previously concealed.',
        'Short recordings of the troublesome bars were sent back with suggestions for practice.'
      ],
      [
        'Once the hall reopened, members voted to resume singing together in person.',
        'They were less willing to abandon the individual feedback they had received at home.',
        'The new timetable combines a weekly meeting in the hall with an optional recording session between rehearsals.'
      ]
    ],
    questions: [
      { answer: 2, line: 2,
        why: 'Việc đóng sảnh tạo cơ hội thử kết nối với ca viên đã chuyển đi xa.' },
      { answer: 4, line: 2,
        why: 'Mỗi người điều chỉnh theo âm thanh đến muộn nên cả nhóm càng lệch nhịp.' },
      { answer: 3, line: 1,
        why: 'Bản thu chung thay thế việc nghe và điều chỉnh theo nhau trong lúc hát.' },
      { answer: 7, line: 1,
        why: 'Ca viên nhớ những cuộc trò chuyện ngoài giờ hát hơn là phần luyện thanh.' },
      { answer: 0, line: 1,
        why: 'Khi nghe từng bản thu riêng, nhạc trưởng phát hiện lỗi vốn bị cả nhóm che lấp.' },
      { answer: 6, line: 2,
        why: 'Khi sảnh mở lại, nhóm giữ khâu gửi bản thu riêng nhưng quay về hát chung trực tiếp.' }
    ]
  },
  {
    id: 'flood-ledgers',
    level: 2,
    title: 'The height of a flood',
    focus: 'Theo dõi sự thay đổi của mốc chuẩn và độ tin cậy của tư liệu.',
    headings: [
      'The problem of events between observations',
      'A different question the records can answer',
      'Making uncertainty visible to the reader',
      'Evidence for a steady rise in annual rainfall',
      'A comparison that appears straightforward',
      'Why the town decided to replace its bridge',
      'Recovering a missing correction from an unlikely source',
      'A reference point that moved'
    ],
    paragraphs: [
      [
        'For almost a century the bridge keepers at Dunmere entered the height of the river at noon in a succession of leather-bound ledgers.',
        'Entries were expressed in feet and inches throughout, even after neighbouring towns adopted a different system.',
        'To anyone wishing to rank the great floods of the period, the task might seem to involve little more than arranging the largest figures in descending order.'
      ],
      [
        'Among the bills for routine maintenance, a historian found a payment for moving the measuring staff from a crumbling pier to a sound one upstream.',
        'A sketch accompanying the bill showed the bottom of the new staff considerably higher than the old one.',
        'Identical readings on either side of the move would consequently have represented different water levels.'
      ],
      [
        'The bill gave no precise indication of the vertical distance between the two positions.',
        'An album assembled by a visitor to the town, however, contained photographs of both staffs against the same stretch of stonework.',
        'By counting courses of masonry of known thickness in these holiday pictures, the historian was able to estimate the adjustment that the accounts had failed to specify.'
      ],
      [
        'Correcting the scale did nothing to alter the fact that the keeper made a single entry each day.',
        'A newspaper described water entering a riverside inn at midnight and retreating before breakfast, an episode barely apparent in the ledger.',
        'A series of midday observations could thus miss the very peaks on which a ranking of floods would depend.'
      ],
      [
        'In preparing a public exhibition, the historian resisted a suggestion that all the figures should be joined by a single unbroken line.',
        'Periods for which the position of the staff was in doubt were represented by shaded bands covering a range of plausible heights.',
        'A printed key distinguished these estimates from verified readings and explained why some stretches of the graph were dotted.'
      ],
      [
        'The ledgers have proved more useful to a group interested in how long the riverside meadows remained inaccessible than to those seeking the greatest instantaneous height.',
        'A persistent run of high midday readings leaves a much clearer trace than a brief surge at night.',
        'The researchers now count consecutive days above the level of the meadow gate wherever the scale is known.'
      ]
    ],
    questions: [
      { answer: 4, line: 2,
        why: 'Đoạn nêu sức hấp dẫn ban đầu của việc xếp hạng lũ bằng con số có sẵn, trước khi xét các vấn đề ở đoạn sau.' },
      { answer: 7, line: 2,
        why: 'Vạch số không đã đổi vị trí theo chiều cao, làm thay đổi ý nghĩa cùng một con số.' },
      { answer: 6, line: 2,
        why: 'Hai tấm hình lưu niệm cung cấp thước đo để ước lượng độ chênh mà hóa đơn không ghi.' },
      { answer: 0, line: 2,
        why: 'Mốc đo cố định giữa trưa có thể bỏ qua đỉnh lũ. Hiệu chỉnh độ cao thước không giải quyết được khoảng trống thời gian.' },
      { answer: 2, line: 2,
        why: 'Tác giả dùng dải giá trị và quy ước nét đứt để người đọc nhận ra phần nào chỉ là ước tính.' },
      { answer: 1, line: 2,
        why: 'Tư liệu yếu ở việc xếp hạng đỉnh lũ nhưng hữu ích để nghiên cứu các chuỗi ngày nước cao kéo dài.' }
    ]
  },
  {
    id: 'translation-stage',
    level: 2,
    title: 'When a play changes languages',
    focus: 'Phân biệt mục tiêu, hạn chế và hệ quả của các lựa chọn dịch thuật.',
    headings: [
      'Reconstructing the layout of the original theatre',
      'Preserving a distinction without a direct equivalent',
      'Competing ideas of fidelity',
      'Why a successful solution might have a short life',
      'A constraint imposed by physical action',
      'Using disagreement as a dramatic resource',
      'Settling a dispute by majority vote',
      'An apparent failure with a different cause'
    ],
    paragraphs: [
      [
        'When a touring company commissioned a new translation of a comedy, the editor and the director both insisted that it should be faithful to the original.',
        'For the editor this meant preserving the images through which the characters expressed themselves.',
        'For the director the test was whether the audience laughed, hesitated or fell silent at the same moments as an audience hearing the original.'
      ],
      [
        'In one scene a servant has precisely the time it takes a guest to cross the stage to deliver a warning.',
        'The first translation was elegant on paper, but the guest had reached the door while the servant was still halfway through the sentence.',
        'The translator had to compress the warning to fit a movement whose duration was fixed by the staging.'
      ],
      [
        'The source language offered the playwright a choice between two forms of address, one formal and one familiar.',
        'The language of the production supplied only a single pronoun for both.',
        'By having a character abandon an elaborate title and use a first name instead, the translator made the same abrupt shift in intimacy audible to the audience.'
      ],
      [
        'At a preview, a joke about an inheritance passed without a laugh and the director pencilled a question mark beside the translation.',
        'A recording showed that a tray of glasses had fallen at the very instant the crucial word was spoken.',
        'When the actor delayed this piece of business until the next line, the unchanged joke was greeted with laughter.'
      ],
      [
        'Two translators consulted about a letter read aloud in the final act disagreed over whether its concluding phrase was an apology or a threat.',
        'The director decided against settling the matter by a vote.',
        'Instead, one character reads the words with evident relief while another repeats them in alarm, allowing the rival interpretations to drive the ensuing argument.'
      ],
      [
        'The most enthusiastic response of the evening came when a character imitated the distinctive greeting of a current radio presenter.',
        'The reference neatly replaced an allusion to a public figure familiar to the original audience.',
        'Aware that the broadcast might soon be forgotten, the translator left a note advising future companies to find a contemporary substitute.'
      ]
    ],
    questions: [
      { answer: 2, line: 2,
        why: 'Hai bên cùng muốn trung thành với nguyên tác nhưng khác nhau về điều cần giữ lại.' },
      { answer: 4, line: 2,
        why: 'Thời gian diễn viên đi qua sân khấu đặt ra giới hạn cho độ dài lời thoại.' },
      { answer: 1, line: 2,
        why: 'Sự chuyển từ trang trọng sang thân mật được giữ bằng cách gọi tên thay cho thay đổi đại từ.' },
      { answer: 7, line: 2,
        why: 'Khi giữ nguyên lời dịch và thay đổi động tác, khán giả cười trở lại. Dấu hiệu ban đầu đã dẫn tới chẩn đoán sai.' },
      { answer: 5, line: 2,
        why: 'Nhóm không chọn một trong hai cách đọc bức thư mà biến bất đồng thành xung đột giữa các nhân vật.' },
      { answer: 3, line: 2,
        why: 'Hiệu quả của câu đùa phụ thuộc vào sự quen thuộc với một chương trình có thể sớm bị quên.' }
    ]
  },
  {
    id: 'museum-replicas',
    level: 2,
    title: 'What does a replica preserve?',
    focus: 'Xác định cách tác giả đổi tiêu chí đánh giá qua từng đoạn.',
    headings: [
      'Avoiding confusion between observation and reconstruction',
      'Testing an interpretation against a second collection',
      'Two aims that require different copies',
      'Selecting a more valuable original for display',
      'Proving that storage caused the wear',
      'When visual accuracy proves insufficient',
      'A revealing departure from the maker’s intentions',
      'Documenting changes to a research instrument'
    ],
    paragraphs: [
      [
        'Visitors to a maritime museum were invited to compare a photograph of a carved wooden handle with one of a resin copy.',
        'Almost nobody could say which photograph showed the original.',
        'Yet the retired boat builders who picked up the reproduction immediately objected that something so light would have felt quite different in the hand.'
      ],
      [
        'For a demonstration of carving technique the curator wanted a handle with the balance of the original.',
        'For visitors who had difficulty lifting objects, the education officer wished to retain the lightness of the first model.',
        'The workshop responded by making two otherwise identical versions, one with a concealed metal insert and one without.'
      ],
      [
        'The weighted model was intended to illustrate how the tool rested in the palm during a particular stroke.',
        'Left to themselves, however, several visitors turned it round and gripped a narrow section that the demonstrator had ignored.',
        'Their unprompted choice drew attention to an area of wear on the original and suggested an alternative way in which the tool might once have been held.'
      ],
      [
        'A single worn patch might equally have resulted from years of storage against a rough surface.',
        'To assess the proposed grip, the curator asked a neighbouring museum to examine its own handles without being told where the first patch lay.',
        'The recurrence of wear in the corresponding position on several independently stored tools strengthened the case for a shared working practice.'
      ],
      [
        'When the display was rewritten, the curator placed a photograph of the worn wood beside a drawing of a hand holding the replica.',
        'The caption beneath the photograph specified what could be seen on the surviving object.',
        'The drawing was labelled as one possible interpretation, so that visitors could distinguish the physical trace from the action inferred from it.'
      ],
      [
        'Over several years the workshop altered the position of the metal insert twice and experimented with a rougher surface.',
        'An account of a visitor’s grip would be difficult to interpret without knowing which version that visitor had handled.',
        'The museum now keeps dated specifications for each replica and links them to the observations made with it.'
      ]
    ],
    questions: [
      { answer: 5, line: 2,
        why: 'Bản sao giống hệt trên ảnh nhưng khác cảm giác cầm. Sự khác biệt này là giới hạn của độ chính xác thị giác.' },
      { answer: 2, line: 2,
        why: 'Tái tạo cảm giác cân bằng và giữ tay cầm nhẹ để dễ nhấc đòi hỏi hai phiên bản riêng.' },
      { answer: 6, line: 2,
        why: 'Khách vô tình cầm đúng vùng đã mòn, gợi ý một công dụng nghiên cứu ngoài mục tiêu ban đầu của bản sao.' },
      { answer: 1, line: 2,
        why: 'Nhóm tìm dấu mòn tương tự ở bộ sưu tập độc lập để xem giả thuyết về cách cầm có đứng vững không.' },
      { answer: 0, line: 2,
        why: 'Cách trình bày tách dấu mòn nhìn thấy trên hiện vật khỏi tư thế bàn tay do người nghiên cứu suy ra.' },
      { answer: 7, line: 2,
        why: 'Bản sao được dùng để nghiên cứu nên từng lần thay đổi cấu tạo cần được lưu lại để đối chiếu về sau.' }
    ]
  }
]
