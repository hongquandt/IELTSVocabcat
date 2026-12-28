// Original fictional passages. Paragraph, sentence and option indices start at zero.
export const factPractice = [
  {
    id: 'seed-desk',
    level: 0,
    title: 'Seeds across the counter',
    focus: 'Nhận ra điều kiện bắt buộc và lời khuyến khích.',
    paragraphs: [
      [
        'The idea for a seed exchange came from a group of tenants who grew vegetables on their balconies.',
        'They approached the parks department, which offered them a desk in the glasshouse at Hill Park.',
        'The desk opened in March, a month later than planned.'
      ],
      [
        'To obtain seeds, visitors write their postcode in a book and choose up to three packets per visit.',
        'There is no charge, even for people who live outside the district.',
        'A drawing on the front of each packet shows how much room the plant will need.'
      ],
      [
        'At the end of the growing season, gardeners are encouraged to bring back seeds from their strongest plants.',
        'Returning seeds is entirely voluntary.',
        'Those who do so are asked to write the month of collection on the envelope.'
      ],
      [
        'In the first season, beans accounted for almost half of the packets taken.',
        'Tomatoes came second, just ahead of lettuce.',
        'At a tasting event in September, gardeners brought dishes made with all three crops.'
      ],
      [
        'For the winter, the desk has moved indoors to the entrance hall of the park office.',
        'A volunteer now gives a short talk there every Saturday on storing seeds in a small flat.',
        'Copies of the notes are available at the desk throughout the week.'
      ]
    ],
    questions: [
      { prompt: 'People living in rented homes suggested the scheme.', answer: 'True', evidence: [0, 0],
        why: '“Tenants” là những người thuê nhà. Chính nhóm này đưa ra ý tưởng.' },
      { prompt: 'The organisers met their original opening date.', answer: 'False', evidence: [0, 2],
        why: '“A month later” cho thấy họ mở muộn một tháng.' },
      { prompt: 'Visitors from other districts have to pay for seeds.', answer: 'False', evidence: [1, 1],
        why: 'Cụm “even for” xác nhận cả người ngoài khu vực cũng được miễn phí.' },
      { prompt: 'Local schoolchildren drew the pictures on the packets.', answer: 'Not Given', evidence: [1, 2],
        why: 'Bài giải thích nội dung hình vẽ nhưng không nêu người vẽ.' },
      { prompt: 'Everyone who takes seeds is obliged to supply some in return.', answer: 'False', evidence: [2, 1],
        why: '“Entirely voluntary” trái với nghĩa bắt buộc của “obliged”.' },
      { prompt: 'The desk asks donors to indicate when they gathered the seeds.', answer: 'True', evidence: [2, 2],
        why: 'Ghi tháng thu hạt chính là cung cấp thông tin về thời điểm thu.' },
      { prompt: 'More packets of tomato seeds were taken than packets of lettuce seeds.', answer: 'True', evidence: [3, 1],
        why: '“Just ahead of” cho biết cà chua nhỉnh hơn xà lách về số gói được lấy.' },
      { prompt: 'The bean dishes were the most popular at the tasting event.', answer: 'Not Given', evidence: [3, 2],
        why: 'Thứ hạng trước đó tính theo gói hạt. Không có xếp hạng món ăn tại buổi nếm thử.' },
      { prompt: 'The same volunteer also gives talks at other parks.', answer: 'Not Given', evidence: [4, 1],
        why: 'Đoạn chỉ nêu buổi nói chuyện ở văn phòng công viên này, chưa có lịch ở nơi khác.' },
      { prompt: 'The notes can be collected on days other than Saturday.', answer: 'True', evidence: [4, 2],
        why: 'Tài liệu có cả tuần nên không cần đợi đến buổi nói chuyện thứ Bảy.' }
    ]
  },
  {
    id: 'costume-room',
    level: 0,
    title: 'A second life for stage clothes',
    focus: 'Đọc kỹ các ngoại lệ, thời hạn và nhóm đối tượng.',
    paragraphs: [
      [
        'For twenty years the Strand Theatre stored its costumes in a warehouse by the canal.',
        'When the lease expired, a college offered the theatre half of its former gymnasium.',
        'The other half became a dance studio.'
      ],
      [
        'Before the move, staff photographed every costume except those already on loan.',
        'They took one picture of the entire garment and another of the label inside it.',
        'The resulting catalogue allows a search by colour or period.'
      ],
      [
        'Local drama groups can borrow clothes for a fortnight at a time.',
        'Although the theatre lends most items without a fee, it charges a small sum for handmade hats.',
        'The money goes towards the cost of cleaning them.'
      ],
      [
        'The college runs a weekly workshop where students make temporary alterations for borrowers.',
        'A long skirt, for example, can be shortened without cutting away any cloth.',
        'Students remove the extra stitches when the costume comes back.'
      ],
      [
        'Some garments are too fragile to lend.',
        'The oldest of these, a silk coat, is on display in a glass case in the college entrance hall.',
        'A nearby screen shows an actor wearing the coat in a production filmed decades ago.'
      ]
    ],
    questions: [
      { prompt: 'The theatre owned the land beside the warehouse.', answer: 'Not Given', evidence: [0, 0],
        why: 'Thông tin về việc thuê kho chưa xác định ai sở hữu phần đất bên cạnh.' },
      { prompt: 'The new storage space occupies part of a building once used for sport.', answer: 'True', evidence: [0, 1],
        why: '“Half of its former gymnasium” là một phần nhà tập thể thao cũ.' },
      { prompt: 'Every costume was photographed before the move, including those out on loan.', answer: 'False', evidence: [1, 0],
        why: '“Except” loại trừ những bộ đang cho mượn, trái với “including”.' },
      { prompt: 'Users of the catalogue can look for clothes from a particular historical era.', answer: 'True', evidence: [1, 2],
        why: '“Period” trong danh mục trang phục là thời kỳ, tương ứng với “historical era”.' },
      { prompt: 'The normal loan period for a drama group is one week.', answer: 'False', evidence: [2, 0],
        why: '“A fortnight” là hai tuần, gấp đôi thời hạn trong nhận định.' },
      { prompt: 'Income from lending hats is used exclusively to buy new fabric.', answer: 'False', evidence: [2, 2],
        why: 'Ít nhất một phần tiền được dùng để vệ sinh mũ nên không thể chỉ dùng mua vải.' },
      { prompt: 'Students receive course credits for attending the workshop.', answer: 'Not Given', evidence: [3, 0],
        why: 'Đoạn có tần suất và công việc của sinh viên nhưng không đề cập tín chỉ.' },
      { prompt: 'The students undo their alterations after the garments are returned.', answer: 'True', evidence: [3, 2],
        why: 'Tháo những mũi khâu thêm là cách hoàn tác chỉnh sửa tạm thời.' },
      { prompt: 'The condition of certain clothes prevents people from borrowing them.', answer: 'True', evidence: [4, 0],
        why: '“Too fragile to lend” nghĩa là quá dễ hỏng nên không thể cho mượn.' },
      { prompt: 'The actor in the recording later taught at the college.', answer: 'Not Given', evidence: [4, 2],
        why: 'Đoạn kể về vai diễn trong phim tư liệu, không cho biết công việc về sau của diễn viên.' }
    ]
  },
  {
    id: 'island-mail',
    level: 0,
    title: 'Post for the outer islands',
    focus: 'Phân biệt thứ tự các chặng và phạm vi của từ “only”.',
    paragraphs: [
      [
        'Until last spring, mail for the three outer islands travelled on passenger ferries.',
        'Large parcels were frequently left on the quay because the baskets of letters took up all available space, even when the ferry was well below its weight limit.',
        'The postal service now hires a fishing boat to carry parcels separately.'
      ],
      [
        'The boat leaves the mainland at dawn every Tuesday and Friday.',
        'Its first stop is always Little Rock, the island furthest from the mainland.',
        'The skipper decides the order of the other two stops according to the wind.'
      ],
      [
        'On Little Rock a shopkeeper signs for the entire delivery and keeps the parcels behind the counter.',
        'Residents collect them during shop hours by showing a card bearing their address.',
        'On the other islands, there is no shop collection service and postal workers take parcels directly to each house.'
      ],
      [
        'The boat also carries outgoing parcels.',
        'These must be booked by noon on the day before sailing, although payment can wait until the boat arrives.',
        'The price depends on weight alone, regardless of the island of origin.'
      ],
      [
        'In winter the harbour office posts a notice at each landing stage if a sailing is cancelled.',
        'It also sends a text message to registered users.',
        'Registration is open to both permanent residents and visitors.'
      ]
    ],
    questions: [
      { prompt: 'The ferries had reached their weight limit whenever large parcels were left on the quay.', answer: 'False', evidence: [0, 1],
        why: 'Giỏ thư chiếm hết chỗ ngay cả khi phà còn dư tải trọng. Chính diện tích trống mới là yếu tố giới hạn.' },
      { prompt: 'A vessel designed for fishing now transports packages.', answer: 'True', evidence: [0, 2],
        why: '“Fishing boat” được thuê để chở bưu kiện riêng.' },
      { prompt: 'The boat visits the most distant island before the others.', answer: 'True', evidence: [1, 1],
        why: '“First stop” kết hợp với “furthest” xác nhận thứ tự này.' },
      { prompt: 'The skipper grew up on one of the islands.', answer: 'Not Given', evidence: [1, 2],
        why: 'Quyền chọn lộ trình không cho biết thuyền trưởng lớn lên ở đâu.' },
      { prompt: 'The shopkeeper receives a monthly payment for handling parcels.', answer: 'Not Given', evidence: [2, 0],
        why: 'Bài nêu nhiệm vụ nhận và giữ hàng, không nêu thù lao.' },
      { prompt: 'All three islands operate a collection service at a shop.', answer: 'False', evidence: [2, 2],
        why: 'Hai đảo còn lại giao tận nhà, nên cách nhận tại cửa hàng không áp dụng cho cả ba.' },
      { prompt: 'A sender can reserve space before paying.', answer: 'True', evidence: [3, 1],
        why: 'Hạn đặt chỗ là hôm trước nhưng có thể thanh toán khi tàu đến.' },
      { prompt: 'Identical parcels cost more to send from Little Rock than from the other islands.', answer: 'False', evidence: [3, 2],
        why: '“Regardless of the island” loại trừ chênh lệch do nơi gửi khi trọng lượng giống nhau.' },
      { prompt: 'Most people who register prefer text messages to printed notices.', answer: 'Not Given', evidence: [4, 1],
        why: 'Có hai kênh thông báo nhưng không có khảo sát sở thích của người đăng ký.' },
      { prompt: 'People on a short visit can sign up for alerts.', answer: 'True', evidence: [4, 2],
        why: '“Visitors” nằm trong nhóm được đăng ký, kể cả khi không thường trú.' }
    ]
  },
  {
    id: 'rooftop-cinema',
    level: 0,
    title: 'Cinema above the market',
    focus: 'Theo dõi thay đổi từ buổi chiếu thử đến lịch chính thức.',
    paragraphs: [
      [
        'When traders suggested showing films on the roof of East Market, the council agreed to a single trial evening.',
        'Tickets for that evening were distributed by the traders themselves.',
        'Every ticket had been claimed by the end of the first day.'
      ],
      [
        'The organisers had placed the screen against the western wall.',
        'As the sun went down, light from an office opposite fell across the screen.',
        'For all subsequent shows they moved the screen to the eastern wall and kept the starting time unchanged.'
      ],
      [
        'The regular programme features a different film every Thursday in summer.',
        'Traders select half of the films and the remaining titles are chosen by public vote.',
        'Each voter can nominate just one film, using a form at the market entrance.'
      ],
      [
        'To keep noise down for neighbours, the cinema supplies wireless headphones to everyone in the audience.',
        'A second channel carries a spoken description of the action.',
        'Viewers can switch between channels at any point in the film.'
      ],
      [
        'In wet weather, the film is shown at the scheduled time that evening in the covered market hall downstairs.',
        'Ticket holders keep their original seats by number, since the indoor chairs are laid out in exactly the same pattern.',
        'Warm drinks are sold near the indoor entrance.'
      ]
    ],
    questions: [
      { prompt: 'The council initially authorised just one screening evening.', answer: 'True', evidence: [0, 0],
        why: '“A single trial evening” giới hạn sự đồng ý ban đầu ở một tối.' },
      { prompt: 'Everybody who obtained a ticket attended the trial.', answer: 'Not Given', evidence: [0, 2],
        why: 'Nhận hết vé không cho biết có ai bỏ buổi chiếu hay không.' },
      { prompt: 'To avoid the light problem, the organisers began the later shows at a different time.', answer: 'False', evidence: [1, 2],
        why: 'Họ đổi tường đặt màn chiếu và giữ nguyên giờ bắt đầu.' },
      { prompt: 'Moving the screen increased the number of seats available.', answer: 'Not Given', evidence: [1, 2],
        why: 'Vị trí mới được nêu rõ, còn sức chứa trước và sau khi chuyển chưa được so sánh.' },
      { prompt: 'Members of the public decide half of the regular programme.', answer: 'True', evidence: [2, 1],
        why: 'Tiểu thương chọn một nửa, nửa còn lại do công chúng bỏ phiếu.' },
      { prompt: 'A voter may put forward several titles.', answer: 'False', evidence: [2, 2],
        why: '“One film” giới hạn mỗi người ở một đề cử.' },
      { prompt: 'Concern for people living nearby influenced the choice of sound equipment.', answer: 'True', evidence: [3, 0],
        why: 'Giảm tiếng ồn cho hàng xóm là mục đích của việc dùng tai nghe.' },
      { prompt: 'Viewers need not stay on the channel they selected at the start.', answer: 'True', evidence: [3, 2],
        why: '“At any point” cho phép đổi kênh ngay trong lúc xem.' },
      { prompt: 'Rain causes the organisers to postpone the film until another day.', answer: 'False', evidence: [4, 0],
        why: 'Khi trời mưa, phim vẫn chiếu trong sảnh có mái ở tầng dưới.' },
      { prompt: 'Drinks cost less indoors than on the roof.', answer: 'Not Given', evidence: [4, 2],
        why: 'Chỉ biết nơi bán đồ uống trong nhà, không có hai mức giá để so sánh.' }
    ]
  },
  {
    id: 'cooler-walks',
    level: 1,
    title: 'Choosing a cooler route',
    focus: 'Đối chiếu dự đoán, số đo và cảm nhận của người tham gia.',
    paragraphs: [
      [
        'During a week of hot weather, a walking club asked members to suggest a pleasant route from the station to the law courts.',
        'The two most popular suggestions were a walk along the canal and a route through the old quarter.',
        'Although the canal path looked longer on the city map, a surveyor found the two routes to be equal in length.'
      ],
      [
        'To compare the routes, thirty volunteers each made both journeys on consecutive afternoons.',
        'Half started with the canal, while the rest began in the old quarter.',
        'Participants were asked to walk at their usual pace, even if this meant losing sight of the person ahead.'
      ],
      [
        'Each volunteer carried a small thermometer in a white case attached to a shoulder strap.',
        'The instruments logged air temperature once a minute.',
        'A separate group of observers noted which sections of pavement were in shade as the walkers passed.'
      ],
      [
        'The mean air temperature along the canal was slightly lower than in the old quarter.',
        'Yet twenty-two of the thirty walkers rated the old quarter as the more comfortable of the two.',
        'Several mentioned the deep shade cast by balconies above the narrow streets.'
      ],
      [
        'For its new map the club abandoned the idea of assigning a single comfort score to each street.',
        'Instead it printed the extent of shade alongside the temperature readings.',
        'Since all walks took place after lunch, the map explicitly restricts its guidance to the afternoon.'
      ]
    ],
    questions: [
      { prompt: 'The canal was the preferred option among club members over sixty.', answer: 'Not Given', evidence: [0, 1],
        why: 'Có hai lựa chọn phổ biến nhưng không có kết quả tách theo tuổi.' },
      { prompt: 'The apparent difference in distance disappeared when the routes were measured.', answer: 'True', evidence: [0, 2],
        why: 'Bản đồ gây cảm giác khác nhau, còn đo thực tế cho kết quả bằng nhau.' },
      { prompt: 'The organisers recruited a separate group of walkers for each route, with no overlap.', answer: 'False', evidence: [1, 0],
        why: 'Cả 30 người đều đi cả hai tuyến, nên hai nhóm không thể tách biệt.' },
      { prompt: 'Volunteers were required to keep up with the walker in front.', answer: 'False', evidence: [1, 2],
        why: 'Chỉ dẫn cho phép đi theo tốc độ riêng dù không còn thấy người phía trước.' },
      { prompt: 'The white cases were made from recycled plastic.', answer: 'Not Given', evidence: [2, 0],
        why: 'Có màu và vị trí hộp, thiếu thông tin về vật liệu.' },
      { prompt: 'A separate set of people recorded the shade on the paths used by the volunteers.', answer: 'True', evidence: [2, 2],
        why: 'Một nhóm quan sát viên riêng ghi nhận phần vỉa hè nằm trong bóng râm.' },
      { prompt: 'Most participants felt more comfortable on the route with the higher average air temperature.', answer: 'True', evidence: [3, 1],
        why: '22 trên 30 người chọn khu phố cổ, nơi có nhiệt độ trung bình cao hơn theo câu trước.' },
      { prompt: 'The walkers who mentioned balconies had all taken the canal route first.', answer: 'Not Given', evidence: [3, 2],
        why: 'Có nhận xét về ban công nhưng không có thông tin ghép từng nhận xét với thứ tự đi.' },
      { prompt: 'The final map combined shade and temperature into one rating.', answer: 'False', evidence: [4, 1],
        why: 'Bản đồ đặt hai thông tin cạnh nhau sau khi bỏ ý định gộp thành một điểm.' },
      { prompt: 'The club limits its advice to the part of the day in which observations were made.', answer: 'True', evidence: [4, 2],
        why: 'Tất cả chuyến đi diễn ra sau bữa trưa và hướng dẫn chỉ áp dụng cho buổi chiều.' }
    ]
  },
  {
    id: 'bread-orders',
    level: 1,
    title: 'How much bread is left?',
    focus: 'Phân biệt số lượng tuyệt đối, tỷ lệ và đơn vị tính.',
    paragraphs: [
      [
        'A bakery cooperative wanted to reduce the amount of bread left at closing time without disappointing people who shopped late.',
        'Of its fourteen branches, nine volunteered for a trial.',
        'Only the six branches that volunteered and had ovens of matching capacity were selected, so that each could bake batches of a similar size.'
      ],
      [
        'For four weeks the six shops followed their usual schedules, baking the entire daily supply before opening.',
        'During the next four weeks they held back a fifth of the dough each morning.',
        'At two in the afternoon each manager estimated how much of this reserve to bake, using the number of loaves sold so far.'
      ],
      [
        'At closing time staff counted unsold loaves before giving them to a food project.',
        'The cooperative also wanted a record of unmet demand.',
        'Whenever a shopper asked for an unavailable loaf, the cashier entered a mark against that variety, even if the shopper bought a substitute.'
      ],
      [
        'Across the six shops the number of unsold loaves fell from 480 in the first period to 300 in the second.',
        'Over the same periods the total number of loaves baked fell from 12,000 to 10,000.',
        'Thus the share left over declined from four per cent to three per cent.'
      ],
      [
        'Requests for unavailable varieties rose at two branches and fell at the other four.',
        'The report gave no combined total for these requests.',
        'Before changing the schedules permanently, the cooperative invited evening customers to discuss the choice of bread on offer.'
      ]
    ],
    questions: [
      { prompt: 'Every branch that offered to participate was accepted.', answer: 'False', evidence: [0, 2],
        why: 'Chín cửa hàng đăng ký nhưng chỉ sáu cửa hàng đủ điều kiện được chọn.' },
      { prompt: 'The choice of branches took account of the size of their ovens.', answer: 'True', evidence: [0, 2],
        why: 'Cụm “ovens of the same capacity” cho biết dung tích lò là tiêu chí chọn.' },
      { prompt: 'In the second phase, twenty per cent of the dough was initially set aside.', answer: 'True', evidence: [1, 1],
        why: '“A fifth” là một phần năm, bằng 20%.' },
      { prompt: 'Managers who had been in the job longest made the most accurate estimates.', answer: 'Not Given', evidence: [1, 2],
        why: 'Bài chỉ cho biết cơ sở dự tính, không so sánh độ chính xác theo thâm niên.' },
      { prompt: 'Donated loaves were excluded from the closing count.', answer: 'False', evidence: [2, 0],
        why: 'Bánh được đếm trước khi đem tặng nên vẫn nằm trong số tồn cuối ngày.' },
      { prompt: 'A sale could be recorded alongside a request the shop was unable to meet.', answer: 'True', evidence: [2, 2],
        why: 'Khách mua loại thay thế vẫn được ghi nhận là đã hỏi một loại hết hàng.' },
      { prompt: 'The cooperative produced the same number of loaves in both periods at the six shops.', answer: 'False', evidence: [3, 1],
        why: 'Sản lượng giảm từ 12.000 xuống 10.000 ổ.' },
      { prompt: 'The proportion left unsold fell by one percentage point.', answer: 'True', evidence: [3, 2],
        why: 'Từ 4% xuống 3% là giảm một điểm phần trăm. Mức giảm tương đối là (4 − 3) / 4 = 25%.' },
      { prompt: 'Across all six shops combined, fewer requests went unmet in the second period.', answer: 'Not Given', evidence: [4, 0],
        why: 'Biết có bốn nơi giảm và hai nơi tăng nhưng thiếu độ lớn từng thay đổi để tính tổng.' },
      { prompt: 'The evening customers wanted a wider selection of wholemeal bread.', answer: 'Not Given', evidence: [4, 2],
        why: 'Lời mời thảo luận không cho biết khách đã đề xuất loại bánh nào.' }
    ]
  },
  {
    id: 'river-cameras',
    level: 1,
    title: 'Counting crossings after dark',
    focus: 'Xác định đơn vị được đếm và lý do loại dữ liệu.',
    paragraphs: [
      [
        'A field club set up cameras at the entrances to ten tunnels beneath a ring road to find out how often animals used them at night.',
        'Earlier searches for tracks had been restricted to the muddy tunnels, where prints were easiest to see.',
        'The new survey included tunnels with concrete floors as well as those with mud.'
      ],
      [
        'A camera was fitted at each end of every tunnel.',
        'For the first three nights a technician walked through the tunnels carrying a clock with a luminous face.',
        'Comparing the images of the clock with the times printed on them revealed that two cameras were running several minutes fast.'
      ],
      [
        'After correcting the times, the team paired an image of an animal entering with one of a similar animal emerging at the far end within five minutes.',
        'An entry without a corresponding exit was labelled an approach and omitted from the crossing count.',
        'The team kept a separate file of these approaches.'
      ],
      [
        'By the end of the month the team had identified 214 crossings.',
        'As no attempt was made to recognise individual animals, a single fox travelling back and forth could account for several records.',
        'The club deliberately described its result as a measure of traffic through the tunnels.'
      ],
      [
        'On nights when both cameras worked throughout, the busiest tunnel was the one nearest the allotments.',
        'Four nights of footage from that site were excluded because one camera lost power before dawn.',
        'The club has requested spare batteries for a survey planned for spring.'
      ]
    ],
    questions: [
      { prompt: 'The cameras covered a wider range of floor surfaces than the earlier searches had focused on.', answer: 'True', evidence: [0, 2],
        why: 'Trước đây trọng tâm là đường hầm bùn. Khảo sát mới bao gồm cả nền bê tông.' },
      { prompt: 'The concrete tunnels were built more recently than the muddy ones.', answer: 'Not Given', evidence: [0, 2],
        why: 'Chất liệu mặt nền không cho biết năm xây dựng.' },
      { prompt: 'Each tunnel was monitored from one end only.', answer: 'False', evidence: [1, 0],
        why: '“At each end” nghĩa là ở cả hai đầu.' },
      { prompt: 'The clock exercise identified errors in some of the time stamps.', answer: 'True', evidence: [1, 2],
        why: 'Hai máy ghi thời gian nhanh hơn vài phút so với đồng hồ đối chiếu.' },
      { prompt: 'An animal seen entering but never seen leaving contributed to the crossing total.', answer: 'False', evidence: [2, 1],
        why: 'Lượt chỉ có hình đi vào bị xếp vào nhóm tiếp cận và loại khỏi số lượt đi xuyên qua.' },
      { prompt: 'The team later used the file of approaches to train new volunteers.', answer: 'Not Given', evidence: [2, 2],
        why: 'Có lưu tệp riêng nhưng chưa nói tệp được dùng để đào tạo hay không.' },
      { prompt: 'The figure of 214 represents 214 distinct animals identified by the team.', answer: 'False', evidence: [3, 1],
        why: 'Nhóm không nhận dạng từng con. Một con đi nhiều lần có thể tạo nhiều bản ghi.' },
      { prompt: 'The club used the count to describe the level of movement through the tunnels.', answer: 'True', evidence: [3, 2],
        why: '“Traffic” trong ngữ cảnh này chỉ lưu lượng qua đường hầm.' },
      { prompt: 'Gardeners at the allotments regularly left food for foxes.', answer: 'Not Given', evidence: [4, 0],
        why: 'Vị trí gần khu vườn chưa cho biết người làm vườn có cho cáo ăn hay không.' },
      { prompt: 'Equipment failure caused the team to discard data from some nights at the busiest site.', answer: 'True', evidence: [4, 1],
        why: 'Máy mất nguồn trước bình minh khiến dữ liệu bốn đêm ở đó bị loại.' }
    ]
  },
  {
    id: 'subtitles',
    level: 1,
    title: 'Reading while listening',
    focus: 'Tách kết quả của từng bài kiểm tra và từng nhóm người học.',
    paragraphs: [
      [
        'A language centre wanted to know whether subtitles helped learners follow short radio plays presented as videos.',
        'It recruited eighty adults from its intermediate classes.',
        'Beginners had taken part in an earlier pilot, but none were admitted to the main experiment.'
      ],
      [
        'The centre produced two versions of the same play using identical sound and pictures.',
        'One displayed the dialogue in the foreign language being learnt, without any translation, while the other had no written text.',
        'A computer assigned forty learners to each version by drawing names at random.'
      ],
      [
        'Immediately afterwards, everyone answered twelve questions about the sequence of events.',
        'Participants then heard isolated lines from the play and had to identify the speaker.',
        'Neither test provided access to pictures or subtitles.'
      ],
      [
        'On the plot test, learners who had seen written dialogue averaged ten correct answers, compared with eight for the other group.',
        'On the voice task the groups obtained exactly the same mean score.',
        'Individual results varied widely in both groups.'
      ],
      [
        'A fortnight later, the centre invited participants back to retell the story in their own words.',
        'Only a quarter of the original group returned.',
        'The tutors decided against comparing long-term recall because so many participants were missing.'
      ]
    ],
    questions: [
      { prompt: 'The main experiment included learners at the lowest level.', answer: 'False', evidence: [0, 2],
        why: 'Người mới học chỉ tham gia thử nghiệm sơ bộ và bị loại khỏi đợt chính.' },
      { prompt: 'Most of the eighty adults had studied another foreign language before joining the centre.', answer: 'Not Given', evidence: [0, 1],
        why: 'Trình độ hiện tại chưa cho biết lịch sử học một ngoại ngữ khác.' },
      { prompt: 'The subtitles translated the dialogue into the learners’ native languages.', answer: 'False', evidence: [1, 1],
        why: 'Phụ đề dùng chính ngôn ngữ đang học thay vì dịch sang tiếng mẹ đẻ.' },
      { prompt: 'Chance determined which version a learner saw.', answer: 'True', evidence: [1, 2],
        why: '“At random” mô tả phân nhóm ngẫu nhiên.' },
      { prompt: 'The task involving recognition of voices came after the questions on the plot.', answer: 'True', evidence: [2, 1],
        why: '“Then” đặt bài nhận diện người nói sau phần hỏi về trình tự sự kiện.' },
      { prompt: 'Learners could consult the subtitles while answering the first set of questions.', answer: 'False', evidence: [2, 2],
        why: '“Neither test” loại trừ khả năng xem phụ đề ở cả hai phần.' },
      { prompt: 'At least one learner answered all twelve plot questions correctly.', answer: 'Not Given', evidence: [3, 0],
        why: 'Điểm trung bình 10 và 8 không cho biết điểm cao nhất có đạt 12 hay không.' },
      { prompt: 'The advantage observed on the plot test did not extend to the average score on the voice task.', answer: 'True', evidence: [3, 1],
        why: 'Ở phần nhận diện người nói, hai điểm trung bình bằng nhau.' },
      { prompt: 'A change in working hours prevented most of the absentees from returning.', answer: 'Not Given', evidence: [4, 1],
        why: 'Tỷ lệ quay lại thấp nhưng lý do vắng mặt chưa được nêu.' },
      { prompt: 'The tutors used the follow-up session to draw a comparison of long-term memory between the groups.', answer: 'False', evidence: [4, 2],
        why: '“Decided against comparing” nghĩa là quyết định không thực hiện phép so sánh đó.' }
    ]
  },
  {
    id: 'pottery-trade',
    level: 2,
    title: 'The travels of a clay jar',
    focus: 'Phân biệt nguồn nguyên liệu, nơi chế tác và nơi tìm thấy hiện vật.',
    paragraphs: [
      [
        'The excavation of a hillside settlement yielded hundreds of fragments of a distinctive grey pottery previously known to the excavators only from a village on the coast.',
        'The first account of the discovery described a flourishing trade in finished vessels between coastal potters and inland households.',
        'That interpretation rested entirely on a resemblance in decoration, particularly a band of interlocking triangles below the rim.'
      ],
      [
        'A later investigation compared the mineral content of the fragments with clay samples collected around both settlements.',
        'Of the sixty pieces tested, only forty contained a mineral combination found in the coastal deposits and absent from every inland sample.',
        'The remaining twenty were compatible with either source and were left unclassified.'
      ],
      [
        'Even for the more distinctive pieces, establishing the likely origin of the raw material did little to locate the potter.',
        'A ledger from the period records shipments of unworked clay to the interior, although the destinations are given only as districts.',
        'A coastal mineral signature could therefore be consistent with manufacture well away from the sea.'
      ],
      [
        'A further complication arose when two pieces originally catalogued as parts of separate jars were found to fit together.',
        'By matching broken edges throughout the sample, the team reduced its estimate of the minimum number of vessels represented.',
        'It retained the fragment counts in the chemical tables because those counts described the material actually analysed.'
      ],
      [
        'The strongest evidence for local production would be a kiln containing distorted examples of the same ware, discarded in the course of firing.',
        'No such kiln has yet been located in the excavated area.',
        'Since that area covers only a narrow strip of the settlement, the authors explicitly leave open the possibility of local production.'
      ]
    ],
    questions: [
      { prompt: 'The initial case for trade in complete pots was based solely on a visual feature.', answer: 'True', evidence: [0, 2],
        why: '“Rested entirely” giới hạn căn cứ ở sự giống nhau về hoa văn.' },
      { prompt: 'The triangular design had a religious significance for the coastal communities.', answer: 'Not Given', evidence: [0, 2],
        why: 'Vị trí và hình dạng họa tiết được mô tả nhưng không có thông tin về ý nghĩa tín ngưỡng.' },
      { prompt: 'All the tested fragments could be linked exclusively to the coastal deposits.', answer: 'False', evidence: [1, 1],
        why: 'Chỉ 40 trong 60 mảnh có tổ hợp phân biệt được hai nguồn đã lấy mẫu. Hai mươi mảnh còn lại phù hợp cả hai.' },
      { prompt: 'The investigators assigned the twenty ambiguous pieces to the hillside settlement.', answer: 'False', evidence: [1, 2],
        why: '“Left unclassified” nghĩa là không gán nhóm cho 20 mảnh đó.' },
      { prompt: 'The hillside settlement was one of the places that actually received clay listed in the ledger.', answer: 'Not Given', evidence: [2, 1],
        why: 'Sổ chỉ ghi đơn vị vùng, chưa xác nhận lô nào tới đúng khu định cư này.' },
      { prompt: 'The researchers allowed for the possibility that inland potters had worked with clay from the coast.', answer: 'True', evidence: [2, 2],
        why: 'Đất mang dấu hiệu khoáng chất ven biển vẫn có thể được tạo hình sâu trong đất liền.' },
      { prompt: 'Physical joins led to a downward revision of the estimated minimum number of pots.', answer: 'True', evidence: [3, 1],
        why: 'Việc ráp mép vỡ khiến nhóm hạ ước tính số bình tối thiểu.' },
      { prompt: 'After the pieces were matched, the team removed fragment counts from the chemical tables.', answer: 'False', evidence: [3, 2],
        why: '“Retained” là giữ lại số mảnh trong bảng phân tích.' },
      { prompt: 'An undiscovered kiln lies beneath the northern edge of the settlement.', answer: 'Not Given', evidence: [4, 1],
        why: 'Chưa tìm thấy lò trong phần đã khai quật không xác nhận hay bác bỏ vị trí cụ thể ở phía bắc.' },
      { prompt: 'The authors rule out the manufacture of grey pottery at the hillside site.', answer: 'False', evidence: [4, 2],
        why: '“Leave open” nghĩa là vẫn để ngỏ khả năng sản xuất tại chỗ, trái với “rule out”.' }
    ]
  },
  {
    id: 'manuscript-dates',
    level: 2,
    title: 'A notebook with two dates',
    focus: 'Tách niên đại vật liệu khỏi thời điểm viết và thời điểm sửa.',
    paragraphs: [
      [
        'On acquiring a notebook of unpublished travel accounts, a university library entered it in its catalogue under the year 1842.',
        'This was the date stamped in gold on the binding.',
        'A reader subsequently drew attention to a passage describing a bridge whose opening, according to the town records, took place in 1846.'
      ],
      [
        'Before attempting to date the handwriting, a conservator examined the construction of the volume.',
        'The holes left by an earlier set of stitches ran across the paper at an angle quite different from that of the present thread.',
        'She concluded that the pages had once been bound in a different arrangement.'
      ],
      [
        'A watermark present on most sheets, but absent from the final three, identified a mill whose earliest surviving order for paper with that design dates from 1839.',
        'The mill had been operating for decades by then, and its records for the preceding five years are missing.',
        'The librarian accordingly declined to treat 1839 as the earliest possible date of manufacture.'
      ],
      [
        'Under magnification, the reference to the bridge proved to be an addition squeezed into the space between two lines.',
        'Where the letters touched the original text, the ink of the addition lay on top.',
        'This established the sequence in which the two passages had been written but gave no indication of the interval between them.'
      ],
      [
        'In the revised catalogue the binding and the handwritten entries now have separate descriptive fields.',
        'A search for 1842 still retrieves the notebook, but the accompanying note warns against dating the entire narrative by its cover.',
        'The library has invited readers to identify other places mentioned in the text.'
      ]
    ],
    questions: [
      { prompt: 'The library originally used a date visible on the cover to classify the notebook.', answer: 'True', evidence: [0, 1],
        why: 'Năm ghi trên bìa chính là mốc được dùng khi lập danh mục ban đầu.' },
      { prompt: 'The reader who spotted the reference to the bridge was a university employee.', answer: 'Not Given', evidence: [0, 2],
        why: 'Người phát hiện được gọi là độc giả, chưa rõ họ làm việc ở đâu.' },
      { prompt: 'The earlier stitching was done with red thread.', answer: 'Not Given', evidence: [1, 1],
        why: 'Các lỗ kim cho biết góc đường khâu, không cho biết màu chỉ cũ.' },
      { prompt: 'The conservator concluded that the pages had always been bound as they are today.', answer: 'False', evidence: [1, 2],
        why: 'Nhận định của chuyên gia là các trang từng được đóng theo cách khác.' },
      { prompt: 'The design appeared on every sheet of the notebook.', answer: 'False', evidence: [2, 0],
        why: '“Absent from the final three” nêu rõ ba tờ cuối không mang dấu này. Chỉ cần một ngoại lệ để bác bỏ “every”.' },
      { prompt: 'The librarian considered it possible that paper bearing the design had been made before 1839.', answer: 'True', evidence: [2, 2],
        why: 'Thủ thư không lấy 1839 làm giới hạn sớm nhất vì hồ sơ các năm trước bị thiếu.' },
      { prompt: 'The description of the bridge was inserted into an existing passage.', answer: 'True', evidence: [3, 0],
        why: '“An addition” nằm giữa hai dòng văn bản đã có.' },
      { prompt: 'The ink examination established how much time had elapsed between the two acts of writing.', answer: 'False', evidence: [3, 2],
        why: 'Chỉ biết thứ tự trước sau, không xác định được khoảng thời gian.' },
      { prompt: 'The notebook can still be found by searching for the year originally assigned to it.', answer: 'True', evidence: [4, 1],
        why: 'Tra năm 1842 vẫn trả về cuốn sổ dù chú thích đã thay đổi.' },
      { prompt: 'Readers have already identified every place mentioned in the notebook.', answer: 'Not Given', evidence: [4, 2],
        why: 'Lời mời nhận diện địa danh không cho biết kết quả phản hồi.' }
    ]
  },
  {
    id: 'water-meters',
    level: 2,
    title: 'The apparent savings of a water trial',
    focus: 'Tìm mẫu số, nhóm đối chứng và giới hạn suy luận nhân quả.',
    paragraphs: [
      [
        'When a housing association offered tenants a display showing their daily water use, it received applications from almost twice as many households as it could accommodate.',
        'A random draw gave every applicant an equal chance of receiving a display immediately, with everyone else waiting six months.',
        'All comparisons in the first report were confined to these two groups of applicants.'
      ],
      [
        'Every flat already had a meter which sent readings to the association each night.',
        'The new device made these figures visible in the kitchen and, on request, expressed consumption in terms of the number of buckets it would take to hold that quantity of water.',
        'It provided no information about prices or costs.'
      ],
      [
        'For the first month the average daily volume per flat fell by eight per cent in the immediate group and by five per cent in the waiting group, each relative to its own previous month.',
        'The authors stressed that an eight per cent fall could not in its entirety be attributed to the display.',
        'Even households still awaiting installation had reduced their use.'
      ],
      [
        'An inspection later revealed that a number of flats in both groups had been empty for part of the observation period.',
        'When the analysts excluded those flats, the gap between the two percentage reductions shrank but did not disappear.',
        'The revised estimates were published alongside the original ones.'
      ],
      [
        'At the end of six months the association installed displays in the remaining participating flats, as promised.',
        'A second report described use over the following winter.',
        'Without a group of participating households still waiting for a display, the authors could no longer repeat the original comparison.'
      ]
    ],
    questions: [
      { prompt: 'Priority was given to applicants with the highest previous consumption.', answer: 'False', evidence: [0, 1],
        why: 'Việc nhận thiết bị sớm do bốc thăm quyết định, không xếp hạng theo mức sử dụng.' },
      { prompt: 'Households that did not apply were outside the scope of the first comparisons.', answer: 'True', evidence: [0, 2],
        why: 'Cả hai nhóm được so sánh đều gồm người đã đăng ký.' },
      { prompt: 'More users chose to see the figures in buckets than in the original units.', answer: 'Not Given', evidence: [1, 1],
        why: 'Có tùy chọn quy đổi nhưng không có tỷ lệ người chọn từng cách hiển thị.' },
      { prompt: 'The display included a breakdown of the cost of the water used.', answer: 'False', evidence: [1, 2],
        why: 'Không có thông tin giá hay chi phí trên thiết bị.' },
      { prompt: 'The two percentage reductions were calculated using different groups’ own earlier figures.', answer: 'True', evidence: [2, 0],
        why: 'Mỗi nhóm dùng tháng trước của chính nhóm đó làm mốc.' },
      { prompt: 'In the first month the immediate group saved more litres per flat than the waiting group did.', answer: 'Not Given', evidence: [2, 0],
        why: 'Thiếu số lít ban đầu của từng nhóm. Tỷ lệ giảm lớn hơn chưa đủ để so sánh lượng nước giảm tuyệt đối.' },
      { prompt: 'The report credited the device with the full decline observed in the immediate group.', answer: 'False', evidence: [2, 1],
        why: '“Could not in its entirety” trực tiếp bác bỏ việc quy toàn bộ mức giảm cho thiết bị.' },
      { prompt: 'Removing temporarily vacant properties brought the two percentage changes closer together.', answer: 'True', evidence: [3, 1],
        why: '“Shrank” cho thấy chênh lệch thu hẹp dù chưa về 0.' },
      { prompt: 'The published results allowed readers to consult both versions of the estimates.', answer: 'True', evidence: [3, 2],
        why: '“Alongside” nghĩa là cả số liệu ban đầu và số liệu điều chỉnh cùng xuất hiện.' },
      { prompt: 'A particularly mild winter reduced the need for water in participating flats.', answer: 'Not Given', evidence: [4, 1],
        why: 'Đoạn xác định mùa quan sát, không nêu thời tiết hay ảnh hưởng của nhiệt độ.' }
    ]
  },
  {
    id: 'memory-maps',
    level: 2,
    title: 'What survives a change of viewpoint?',
    focus: 'Phân biệt kết quả theo từng phép đo và giả thuyết chưa được kiểm tra.',
    paragraphs: [
      [
        'To investigate how people remember an unfamiliar district, a team built a virtual town with a river, a railway and a grid of narrow streets.',
        'It deliberately omitted street names so that participants could not solve the navigation tasks by memorising a sequence of verbal labels.',
        'Each junction nevertheless had a distinctive feature, such as a mural or a fountain.'
      ],
      [
        'One group explored the town by choosing its own turns at successive junctions.',
        'Each member of a second group watched a recording of a particular explorer’s journey, including every pause and wrong turning.',
        'Within each pair, exposure to the scenery was therefore identical in duration, although responsibility for choosing a route differed.'
      ],
      [
        'For the first test, participants started at the point where their journey had begun and attempted to reproduce it.',
        'On average, the explorers made fewer wrong turns but took longer to complete the task than the observers.',
        'Several paused for long periods at junctions where they had previously made an error.'
      ],
      [
        'The second test required everyone to approach a familiar square from a street they had never used and point towards the station.',
        'This time the mean angular error was smaller among the observers.',
        'The ranking of the groups on accuracy thus depended on which task the researchers considered.'
      ],
      [
        'It was tempting to suggest that observers had spent their spare attention constructing a mental map of the whole district.',
        'The experiment, however, included no measure of how attention was distributed during the journeys.',
        'To examine this possibility the team proposed recording eye movements in a future study.'
      ]
    ],
    questions: [
      { prompt: 'Street names were included to help participants remember a verbal sequence.', answer: 'False', evidence: [0, 1],
        why: 'Các tên đường được chủ động bỏ đi để tránh chiến lược này.' },
      { prompt: 'The fountain was more memorable to participants than the mural.', answer: 'Not Given', evidence: [0, 2],
        why: 'Cả hai là ví dụ về điểm mốc, chưa có phép so sánh mức dễ nhớ.' },
      { prompt: 'The recorded journeys preserved the mistakes made by the explorers.', answer: 'True', evidence: [1, 1],
        why: '“Every … wrong turning” nghĩa là các lần rẽ sai vẫn xuất hiện trong bản ghi.' },
      { prompt: 'In each pair the active explorer spent more time viewing the town than the observer did.', answer: 'False', evidence: [1, 2],
        why: 'Thời lượng quan sát trong từng cặp bằng nhau, dù vai trò khác nhau.' },
      { prompt: 'On the reproduction task the explorers’ greater accuracy came with a longer average completion time.', answer: 'True', evidence: [2, 1],
        why: 'Nhóm chủ động trung bình rẽ sai ít hơn nhưng mất nhiều thời gian hơn.' },
      { prompt: 'Participants who paused reported feeling anxious about making the same mistake.', answer: 'Not Given', evidence: [2, 2],
        why: 'Hành vi dừng được quan sát, còn cảm giác lo âu hay lời tự thuật không được nêu.' },
      { prompt: 'Observers were more accurate on average when asked to indicate a direction from an unfamiliar approach.', answer: 'True', evidence: [3, 1],
        why: 'Sai số góc trung bình nhỏ hơn nghĩa là chỉ hướng chính xác hơn trong nhiệm vụ thứ hai.' },
      { prompt: 'One group led on accuracy in both tests.', answer: 'False', evidence: [3, 2],
        why: 'Thứ hạng đổi theo nhiệm vụ. Nhóm chủ động dẫn ở bài đầu, nhóm quan sát dẫn ở bài sau.' },
      { prompt: 'The experiment directly measured how participants allocated their attention during exploration.', answer: 'False', evidence: [4, 1],
        why: 'Cụm “no measure” xác nhận thí nghiệm thiếu phép đo đó.' },
      { prompt: 'The proposed study will recruit the same individuals as the original experiment.', answer: 'Not Given', evidence: [4, 2],
        why: 'Đề xuất nêu phương pháp theo dõi mắt, chưa nêu danh sách người tham gia.' }
    ]
  }
]
