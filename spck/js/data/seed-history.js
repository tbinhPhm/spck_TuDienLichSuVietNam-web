// Bộ dữ liệu lịch sử Việt Nam mẫu chất lượng cao
// Dùng để tự động khởi tạo (seed) lên Cloud Firestore hoặc chạy trong chế độ Mock/LocalStorage

export const SEED_HISTORY_DATA = [
  {
    id: "ngo-quyen-bach-dang-938",
    title: "Ngô Quyền và Chiến Thắng Bạch Đằng Năm 938",
    type: "battle",
    era: "Thời kỳ Độc lập Tự chủ",
    yearRange: "Năm 938",
    summary: "Chiến thắng lẫy lừng trên sông Bạch Đằng chấm dứt hơn 1.000 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ lâu dài cho dân tộc Việt Nam.",
    content: `Vào mùa đông năm 938, đoàn thuyền chiến của quân Nam Hán do Lưu Hoằng Tháo chỉ huy ồ ạt kéo sang xâm lược nước ta theo đường biển tiến vào sông Bạch Đằng.

Ngô Quyền đã sáng suốt nhận định địa thế hiểm trở và quy luật thủy triều lên xuống của dòng sông Bạch Đằng. Ông cho quân sĩ đẵn hàng ngàn cây gỗ lim vót nhọn, bịt sắt cắm chìm dưới lòng sông ở những vị trí hiểm yếu. Khi thủy triều dâng cao che khuất bãi cọc, Ngô Quyền cử các thuyền nhẹ ra khiêu chiến, giả vờ thua chạy để nhử địch vào sâu trong trận địa mai phục.

Đúng lúc thủy triều rút mạnh, quân ta dốc toàn lực phản công từ hai bên bờ và các nhánh sông. Thuyền chiến nặng nề của giặc tháo chạy xô phải bãi cọc nhọn bị thủng và chìm vô số. Hoằng Tháo tử trận tại chỗ, quân Nam Hán hoàn toàn tan vỡ. 

Chiến thắng Bạch Đằng năm 938 được ghi nhận là một trong những chiến công oanh liệt nhất trong lịch sử dựng nước và giữ nước của dân tộc ta, chính thức chấm dứt hơn 10 thế kỷ đô hộ của phong kiến phương Bắc.`,
    historicalSignificance: "Chấm dứt hoàn toàn ách thống trị hơn một ngàn năm của các triều đại phong kiến phương Bắc, đặt nền móng vững chắc cho nền độc lập dân tộc.",
    thumbnail: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
    tags: ["Ngô Quyền", "Bạch Đằng", "Nam Hán", "Chiến thắng lịch sử", "Thủy chiến"],
    sources: ["Đại Việt Sử Ký Toàn Thư", "Khâm Định Việt Sử Thông Giám Cương Mục"],
    featured: true
  },
  {
    id: "hai-ba-trung-khoi-nghia",
    title: "Khởi Nghĩa Hai Bà Trưng (Năm 40 - 43)",
    type: "event",
    era: "Thời kỳ Bắc thuộc & Khởi nghĩa",
    yearRange: "Năm 40 - 43",
    summary: "Cuộc khởi nghĩa vũ trang đầu tiên của nhân dân Âu Lạc chống lại ách đô hộ của nhà Đông Hán, khẳng định sức mạnh và khí phách của phụ nữ Việt Nam.",
    content: `Trước ách áp bức bóc lột hà khắc và chính sách đồng hóa tàn bạo của thái thú Tô Định nhà Đông Hán, cùng với mối thù chồng là Thi Sách bị sát hại, mùa xuân năm 40 (sau Công nguyên), Trưng Trắc cùng em gái là Trưng Nhị đã phất cờ khởi nghĩa tại cửa sông Hát (Hát Môn, Hà Nội ngày nay).

Lời thề xuất quân vang vọng non sông:
'Một xin rửa sạch nước thù,
Hai xin đem lại nghiệp xưa họ Hùng,
Ba kẻo oan ức lòng chồng,
Bốn xin vẹn vẹn sở công lênh này.'

Cuộc khởi nghĩa nhanh chóng nhận được sự hưởng ứng nồng nhiệt của các Lạc hầu, Lạc tướng và nhân dân khắp 65 huyện thành. Thái thú Tô Định hoảng loạn phải cắt tóc cạo râu lẩn trốn về nước. Đất nước giành lại quyền tự chủ, Trưng Trắc được tôn làm Trưng Vương, đóng đô tại Mê Linh.`,
    historicalSignificance: "Trận đánh thức tỉnh lòng tự tôn dân tộc, chứng minh bản lĩnh kiên cường bất khuất của dân tộc Việt Nam ngay từ thuở đầu dựng nước.",
    thumbnail: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    tags: ["Hai Bà Trưng", "Trưng Trắc", "Trưng Nhị", "Mê Linh", "Khởi nghĩa"],
    sources: ["Đại Việt Sử Ký Toàn Thư", "Hậu Hán Thư"],
    featured: true
  },
  {
    id: "ly-thai-to-doi-do-thang-long",
    title: "Lý Thái Tổ và Chiếu Dời Đô Về Thăng Long 1010",
    type: "event",
    era: "Triều Lý (1009 - 1225)",
    yearRange: "Năm 1010",
    summary: "Vua Lý Thái Tổ ban Chiếu dời đô, chuyển kinh đô từ Hoa Lư về thành Đại La (Thăng Long), mở ra thời kỳ hưng thịnh bậc nhất của văn hiến Đại Việt.",
    content: `Năm 1009, Lý Công Uẩn lên ngôi hoàng đế, sáng lập triều đại nhà Lý. Nhận thấy kinh đô Hoa Lư (Ninh Bình) tuy hiểm trở nhưng chật hẹp, khó mở mang phát triển kinh tế và bang giao lâu dài, năm Canh Tuất (1010), ông đã viết áng văn bất hủ 'Chiếu dời đô'.

Chiếu nhấn mạnh: Đại La là chốn trung tâm trời đất, có thế rồng cuộn hổ ngồi, đúng ngôi nam bắc đông tây, lại tiện hướng nhìn sông tựa núi. Địa thế rộng mà bằng, đất đai cao mà thoáng, muôn vật tốt tươi phồn thịnh, thật là chốn hội tụ trọng yếu của bốn phương, là kinh đô bậc nhất của đế vương muôn đời.

Mùa thu năm 1010, khi đoàn thuyền vua vừa cập bến dưới chân thành Đại La, bỗng có rồng vàng bay lượn lên trời. Vua mừng rỡ, đổi tên thành là Thăng Long (Rồng bay lên). Quyết định này đặt nền tảng thịnh trị cho ngàn năm văn hiến của thủ đô Hà Nội ngày nay.`,
    historicalSignificance: "Mở đầu kỷ nguyên phục hưng văn hóa, giáo dục và quốc phòng Đại Việt, định vị kinh đô Thăng Long trường tồn qua các thời đại.",
    thumbnail: "https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&w=800&q=80",
    tags: ["Lý Thái Tổ", "Lý Công Uẩn", "Chiếu dời đô", "Thăng Long", "Hà Nội", "Nhà Lý"],
    sources: ["Đại Việt Sử Ký Toàn Thư"],
    featured: true
  },
  {
    id: "ly-thuong-kiet-nam-quoc-son-ha",
    title: "Thái Úy Lý Thường Kiệt và Bản Tuyên Ngôn 'Nam Quốc Sơn Hà'",
    type: "person",
    era: "Triều Lý (1009 - 1225)",
    yearRange: "1019 - 1105",
    summary: "Nhà quân sự, chính trị kiệt xuất thời Lý, người chủ động đánh phủ đầu phá tan âm mưu xâm lược của nhà Tống và cho ra đời bản tuyên ngôn độc lập đầu tiên.",
    content: `Lý Thường Kiệt (1019 - 1105) tên thật là Ngô Tuấn, quê ở Thăng Long. Ông là đại danh tướng phụng sự ba đời vua Lý (Thái Tông, Thánh Tông, Nhân Tông).

Khi nhà Tống chuẩn bị lực lượng xâm lược Đại Việt, Lý Thường Kiệt chủ trương: 'Ngồi yên đợi giặc không bằng đem quân ra trước để chặn mũi nhọn của giặc'. Năm 1075, ông chỉ huy cuộc tiến công thần tốc sang đất Tống phá hủy các căn cứ tiếp tế Khâm Châu, Liêm Châu, Ung Châu rồi chủ động rút về lập phòng tuyến sông Như Nguyệt (sông Cầu).

Năm 1077, quân Tống kéo sang bị chặn đứng trước chiến lũy sông Như Nguyệt. Giữa đêm khuya thanh vắng, trong đền thờ thần Trương Hống, Trương Hát vang lên bài thơ thần rền vang như sấm dậy:
'Nam quốc sơn hà Nam đế cư,
Tiệt nhiên định phận tại thiên thư.
Như hà nghịch lỗ lai xâm phạm,
Nhữ đẳng hành khan thủ bại hư.'

Bài thơ đã làm nức lòng tướng sĩ Đại Việt và làm lung lay ý chí quân xâm lược, buộc quân Tống phải chấp nhận giảng hòa rút quân về nước.`,
    historicalSignificance: "'Nam quốc sơn hà' được tôn vinh là bản Tuyên ngôn Độc lập đầu tiên của nước Việt Nam, khẳng định chủ quyền lãnh thổ bất khả xâm phạm.",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    tags: ["Lý Thường Kiệt", "Nam quốc sơn hà", "Như Nguyệt", "Kháng chiến chống Tống"],
    sources: ["Đại Việt Sử Ký Toàn Thư", "Việt Điện U Linh Tập"],
    featured: true
  },
  {
    id: "tran-hung-dao-ba-lan-thang-nguyen",
    title: "Hưng Đạo Đại Vương Trần Quốc Tuấn và Ba Lần Chiến Thắng Mông - Nguyên",
    type: "person",
    era: "Triều Trần (1225 - 1400)",
    yearRange: "1228 - 1300",
    summary: "Vị anh hùng dân tộc vĩ đại, thống soái tối cao lãnh đạo quân dân Đại Việt 3 lần quét sạch đạo quân Nguyên Mông hung bạo nhất thế giới thế kỷ XIII.",
    content: `Trần Hưng Đạo (Trần Quốc Tuấn) là thiên tài quân sự kiệt xuất của dân tộc Việt Nam và thế giới. Khi vó ngựa Mông Cổ san bằng từ Á sang Âu, hai lần xâm lược Đại Việt vào năm 1285 và 1288 đều bị vó ngựa và ý chí sắt đá của quân dân nhà Trần đập tan.

Trong cuộc kháng chiến lần hai, trước sức ép nghìn cân treo sợi tóc, vua Trần Nhân Tông ướm hỏi ý, ông khẳng khái đáp: 'Nếu bệ hạ muốn hàng, xin hãy chém đầu thần trước đã!'. Ông viết 'Hịch tướng sĩ' khơi dậy hào khí Đông A quật khởi trong toàn quân.

Tại Hội nghị Diên Hồng, các bô lão đồng thanh hô vang 'Đánh!'. Quân dân ta đồng lòng khắc lên tay hai chữ 'Sát Thát'. Đến năm 1288, bằng trận mai phục bãi cọc lừng danh trên sông Bạch Đằng lần thứ ba, quân ta bắt sống toàn bộ tướng giặc Ô Mã Nhi, Phàn Tiếp, chôn vùi hoàn toàn đạo thủy binh Mông - Nguyên.`,
    historicalSignificance: "Bảo vệ vững chắc nền độc lập Đại Việt, đập tan huyền thoại bách chiến bách thắng của đế quốc Mông Cổ hùng mạnh nhất thế giới lúc bấy giờ.",
    thumbnail: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&w=800&q=80",
    tags: ["Trần Hưng Đạo", "Trần Quốc Tuấn", "Bạch Đằng 1288", "Hào khí Đông A", "Nhà Trần"],
    sources: ["Đại Việt Sử Ký Toàn Thư", "Nguyên Sử"],
    featured: true
  },
  {
    id: "khoi-nghia-lam-son-le-loi",
    title: "Lê Lợi và Cuộc Khởi Nghĩa Lam Sơn Toàn Thắng (1418 - 1427)",
    type: "event",
    era: "Triều Lê Sơ (1428 - 1527)",
    yearRange: "1418 - 1427",
    summary: "Mười năm nếm mật nằm gai từ vùng núi Lam Sơn, Bình Định Vương Lê Lợi cùng Nguyễn Trãi đã quét sạch ách thống trị tàn bạo của giặc Minh.",
    content: `Năm 1407, nhà Minh đem quân đô hộ nước ta, thi hành chính sách bóc lột dã man, bắt phu đào vàng, tìm ngọc trai, thiêu hủy sách vở văn hóa Đại Việt.

Năm 1418, tại vùng đất Lam Sơn (Thanh Hóa), Lê Lợi cùng 18 nghĩa sĩ thân tín tổ chức Hội thề Lũng Nhai, dựng cờ khởi nghĩa xưng là Bình Định Vương. Trải qua những năm tháng đầu vô cùng gian nan thiếu thốn, có lúc phải ăn củ rừng, giết cả ngựa chiến để nuôi quân, nghĩa quân kiên cường giữ vững ý chí.

Nhờ đường lối chiến lược tài tình của Lê Lợi và tư tưởng 'nhân nghĩa', 'đánh vào lòng người' (tâm công) của quân sư Nguyễn Trãi, nghĩa quân từng bước chuyển từ phòng ngự sang tổng phản công. Các chiến thắng Tốt Động - Chúc Động và đỉnh cao là trận Chi Lăng - Xương Giang chém đầu tướng Liễu Thăng đã bức hàng Vương Thông tại thành Đông Quan năm 1427. Lê Lợi còn cấp ngựa, cấp thuyền cho hàng vạn tù binh giặc về nước, thể hiện tinh thần nhân đạo sáng ngời.`,
    historicalSignificance: "Khôi phục nền độc lập sau 20 năm đô hộ nghiệt ngã của nhà Minh, lập ra triều đại Hậu Lê phồn vinh và hoàn chỉnh nhất trong lịch sử phong kiến Việt Nam.",
    thumbnail: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    tags: ["Lê Lợi", "Nguyễn Trãi", "Khởi nghĩa Lam Sơn", "Bình Ngô Đại Cáo", "Nhà Lê"],
    sources: ["Lam Sơn Thực Lục", "Đại Việt Sử Ký Toàn Thư"],
    featured: true
  },
  {
    id: "quang-trung-dai-pha-quan-thanh",
    title: "Hoàng Đế Quang Trung và Chiến Dịch Ngọc Hồi - Đống Đa 1789",
    type: "battle",
    era: "Triều Tây Sơn (1778 - 1802)",
    yearRange: "Năm 1789",
    summary: "Cuộc hành quân thần tốc vô tiền khoáng hậu quét sạch 29 vạn quân Mãn Thanh xâm lược chỉ trong 5 ngày đêm Tết Kỷ Dậu 1789.",
    content: `Cuối năm 1788, vua Lê Chiêu Thống rước 29 vạn quân Mãn Thanh do Tổng đốc Tôn Sĩ Nghị chỉ huy sang xâm chiếm nước ta, chiếm đóng Thăng Long.

Ngày 25 tháng Chạp năm Mậu Thân (1788), tại núi Bân (Huế), Nguyễn Huệ chính thức làm lễ đăng quang hoàng đế, lấy niên hiệu Quang Trung rồi chỉ huy đại quân thần tốc tiến ra Bắc. Lời hịch xuất quân của vua rực lửa căm thù và niềm tin tất thắng:
'Đánh cho để dài tóc,
Đánh cho để đen răng,
Đánh cho nó chích luân bất phản,
Đánh cho nó phiến giáp bất hoàn,
Đánh cho sử tri Nam quốc anh hùng chi hữu chủ!'

Bằng chiến thuật thần tốc, bí mật và lối đánh hiệp đồng táo bạo, rạng sáng mùng 5 Tết Kỷ Dậu (1789), nghĩa quân Tây Sơn công phá đồn Ngọc Hồi và Khương Thượng - Đống Đa. Thái thú Sầm Nghi Đống thắt cổ tự tử, Tôn Sĩ Nghị hoảng hốt vứt cả ấn tín ngựa không kịp đóng yên tháo chạy qua cầu phao sông Hồng. Trưa mùng 5 Tết, Hoàng đế Quang Trung ngự trên lưng voi chiến, áo bào sạm đen khói súng, tiến vào thành Thăng Long trong tiếng reo hò dậy đất của muôn dân.`,
    historicalSignificance: "Một trong những đỉnh cao chói lọi nhất về nghệ thuật hành quân thần tốc và chiến tranh nhân dân trong lịch sử quân sự thế giới.",
    thumbnail: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    tags: ["Quang Trung", "Nguyễn Huệ", "Ngọc Hồi", "Đống Đa", "Quân Mãn Thanh", "Tây Sơn"],
    sources: ["Hoàng Lê Nhất Thống Chí", "Đại Nam Chính Biên Liệt Truyện"],
    featured: true
  },
  {
    id: "ho-chi-minh-tuyen-ngon-doc-lap-1945",
    title: "Chủ Tịch Hồ Chí Minh và Bản Tuyên Ngôn Độc Lập 1945",
    type: "event",
    era: "Thời đại Cận - Hiện đại",
    yearRange: "Ngày 02/09/1945",
    summary: "Ngày khai sinh ra nước Việt Nam Dân chủ Cộng hòa, mở ra một kỷ nguyên mới - kỷ nguyên độc lập, tự do và chủ nghĩa xã hội.",
    content: `Sau thắng lợi vang dội của cuộc Cách mạng Tháng Tám năm 1945 lật đổ ách thống trị gần một thế kỷ của thực dân Pháp và hàng nghìn năm của chế độ phong kiến, ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình lịch sử (Hà Nội), Chủ tịch Hồ Chí Minh đã thay mặt Chính phủ lâm thời đọc bản Tuyên ngôn Độc lập.

Mở đầu bản tuyên ngôn, Người trích dẫn những chân lý bất hủ trong Tuyên ngôn Độc lập 1776 của nước Mỹ và Tuyên ngôn Nhân quyền và Dân quyền 1789 của Cách mạng Pháp, khẳng định: 'Tất cả mọi người sinh ra đều có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc.'

Bản tuyên ngôn kết luận đanh thép: 'Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy!'`,
    historicalSignificance: "Xóa bỏ vĩnh viễn chế độ thực dân phong kiến trên đất nước ta, đưa nhân dân Việt Nam từ thân phận nô lệ trở thành người làm chủ đất nước.",
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    tags: ["Hồ Chí Minh", "Tuyên ngôn Độc lập", "Cách mạng Tháng Tám", "Quảng trường Ba Đình", "1945"],
    sources: ["Văn kiện Đảng Toàn tập", "Hồ Chí Minh Toàn tập"],
    featured: true
  },
  {
    id: "chien-thang-dien-bien-phu-1954",
    title: "Chiến Thắng Điện Biên Phủ 'Lừng Lẫy Năm Châu, Chấn Động Địa Cầu' (1954)",
    type: "battle",
    era: "Thời đại Cận - Hiện đại",
    yearRange: "Năm 1954",
    summary: "Chiến công hiển hách của quân và dân ta đập tan tập đoàn cứ điểm quân sự mạnh nhất Đông Dương của thực dân Pháp sau 56 ngày đêm khoét núi ngủ hầm.",
    content: `Cuối năm 1953, thực dân Pháp với sự viện trợ quân sự tối đa của đế quốc Mỹ đã xây dựng Điện Biên Phủ thành một tập đoàn cứ điểm quân sự khổng lồ kiên cố bậc nhất Đông Dương gồm 49 cứ điểm chia làm 3 phân khu, được ca ngợi là 'pháo đài bất khả xâm phạm'.

Dưới sự chỉ huy sáng suốt của Đại tướng Tổng tư lệnh Võ Nguyên Giáp, Bộ Tổng chỉ huy đã quyết đoán chuyển phương châm tác chiến từ 'đánh nhanh, thắng nhanh' sang 'đánh chắc, tiến chắc'. Toàn dân toàn quân dồn sức kéo pháo qua đèo lội suối, đào hàng trăm cây số chiến hào siết chặt vòng vây lòng chảo Mường Thanh.

Sau 56 ngày đêm 'khoét núi, ngủ hầm, mưa dầm, cơm vắt, máu trộn bùn non', chiều ngày 7/5/1954, lá cờ 'Quyết chiến, Quyết thắng' của quân ta tung bay trên nóc hầm tướng De Castries. Toàn bộ cơ quan chỉ huy của địch bị bắt sống, chiến dịch toàn thắng.`,
    historicalSignificance: "Đập tan hoàn toàn kế hoạch quân sự Nava, buộc chính phủ Pháp phải ký kết Hiệp định Giơ-ne-vơ chấm dứt chiến tranh xâm lược, mở đường giải phóng hoàn toàn miền Bắc.",
    thumbnail: "https://images.unsplash.com/photo-1569974498991-d3c12a504f95?auto=format&fit=crop&w=800&q=80",
    tags: ["Điện Biên Phủ", "Võ Nguyên Giáp", "1954", "Kháng chiến chống Pháp", "Mường Thanh"],
    sources: ["Lịch sử Quân đội Nhân dân Việt Nam", "Điện Biên Phủ - Điểm hẹn lịch sử"],
    featured: true
  },
  {
    id: "dinh-bo-linh-van-thang-vuong",
    title: "Đinh Tiên Hoàng - Dẹp Loạn 12 Sứ Quân, Định Đô Hoa Lư",
    type: "person",
    era: "Thời kỳ Độc lập Tự chủ",
    yearRange: "924 - 979",
    summary: "Người anh hùng cờ lau tập trận, thống nhất giang sơn sau thời kỳ loạn lạc, xưng đế và đặt tên nước là Đại Cồ Việt.",
    content: `Sau khi Ngô Quyền qua đời (năm 944), triều đình rối ren, đất nước rơi vào cảnh cát cứ phân tranh của 12 sứ quân, nhân dân chịu cảnh lầm than loạn lạc.

Tại vùng đất Gia Viễn (Ninh Bình), Đinh Bộ Lĩnh từ thuở nhỏ chăn trâu cùng lũ trẻ lấy bông lau làm cờ tập trận đã bộc lộ chí khí đế vương. Lớn lên, nhờ tài năng quân sự và uy đức phi thường, ông dấy binh từ động Hoa Lư, đánh đâu thắng đó, được tôn xưng là 'Vạn Thắng Vương'.

Đến năm 968, Đinh Bộ Lĩnh hoàn thành sự nghiệp dẹp loạn 12 sứ quân, thống nhất non sông về một mối. Ông lên ngôi hoàng đế (Đinh Tiên Hoàng), đặt quốc hiệu là Đại Cồ Việt, định đô tại Hoa Lư hiểm trở, đúc tiền đồng 'Thái Bình hưng bảo' - đồng tiền đầu tiên của nền tài chính nước Việt độc lập.`,
    historicalSignificance: "Chấm dứt nạn cát cứ, củng cố nền độc lập và thể chế quân chủ tập quyền, khẳng định nước Nam ngang hàng với các hoàng đế phương Bắc.",
    thumbnail: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
    tags: ["Đinh Bộ Lĩnh", "Đinh Tiên Hoàng", "Hoa Lư", "Đại Cồ Việt", "12 sứ quân"],
    sources: ["Đại Việt Sử Ký Toàn Thư"],
    featured: false
  },
  {
    id: "quan-the-di-tich-co-do-hue",
    title: "Quần Thể Di Tích Cố Đô Huế - Di Sản Văn Hóa Thế Giới",
    type: "monument",
    era: "Triều Nguyễn (1802 - 1945)",
    yearRange: "1802 - 1945",
    summary: "Trung tâm văn hóa, chính trị của triều đại phong kiến cuối cùng của Việt Nam với hệ thống kiến trúc cung điện, lăng tẩm và Nhã nhạc cung đình đặc sắc.",
    content: `Năm 1802, vua Gia Long thống nhất đất nước từ Nam chí Bắc, định đô tại Phú Xuân (Huế) và khởi công xây dựng Kinh thành Huế bên bờ sông Hương thơ mộng.

Kinh thành Huế là sự kết hợp nhuần nhuyễn giữa kiến trúc truyền thống phương Đông, thuyết phong thủy địa lý cổ truyền và kỹ thuật công sự phòng thủ Vauban phương Tây. Quần thể bao gồm Kinh Thành, Hoàng Thành và Tử Cấm Thành, cùng hệ thống lăng tẩm các vị vua triều Nguyễn (Lăng Gia Long, Minh Mạng, Tự Đức, Khải Định...) hòa quyện tuyệt đối với thiên nhiên non nước.

Năm 1993, Quần thể di tích Cố đô Huế đã vinh dự trở thành Di sản Văn hóa Thế giới đầu tiên của Việt Nam được UNESCO công nhận. Đến năm 2003, Nhã nhạc Cung đình Huế tiếp tục được công nhận là Kiệt tác Di sản Phi vật thể của nhân loại.`,
    historicalSignificance: "Di sản vô giá lưu giữ dấu ấn vàng son của nền kiến trúc, lễ nghi và mỹ thuật cung đình triều Nguyễn, biểu tượng văn hiến trường tồn của dân tộc.",
    thumbnail: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80",
    tags: ["Cố đô Huế", "Nhà Nguyễn", "UNESCO", "Hoàng Thành", "Sông Hương", "Di tích"],
    sources: ["Đại Nam Thực Lục", "Hồ sơ Di sản UNESCO"],
    featured: false
  },
  {
    id: "chien-dich-ho-chi-minh-1975",
    title: "Đại Thắng Mùa Xuân 1975 và Chiến Dịch Hồ Chí Minh Lịch Sử",
    type: "battle",
    era: "Thời đại Cận - Hiện đại",
    yearRange: "Tháng 4/1975",
    summary: "Đỉnh cao của cuộc Tổng tiến công mùa Xuân 1975, giải phóng hoàn toàn miền Nam, thống nhất đất nước, non sông thu về một mối.",
    content: `Thực hiện quyết tâm chiến lược của Bộ Chính trị Trung ương Đảng: 'Nắm vững thời cơ, giải phóng miền Nam trong năm 1975', sau các thắng lợi vang dội tại Tây Nguyên, Huế, Đà Nẵng, ngày 26 tháng 4 năm 1975, Chiến dịch Hồ Chí Minh lịch sử bắt đầu nổ súng.

Năm cánh quân chủ lực hùng hậu của Quân đội nhân dân Việt Nam đồng loạt tiến công vào sào huyệt cuối cùng của chính quyền Sài Gòn. Với tinh thần 'Thần tốc, thần tốc hơn nữa; táo bạo, táo bạo hơn nữa', các mũi tiến công nhanh chóng đè bẹp sự kháng cự của địch.

Đúng 11 giờ 30 phút ngày 30 tháng 4 năm 1975, xe tăng số hiệu 390 và 843 húc đổ cổng sắt Dinh Độc Lập. Lá cờ Mặt trận Dân tộc Giải phóng miền Nam Việt Nam kiêu hãnh tung bay trên nóc Dinh. Tổng thống Dương Văn Minh tuyên bố đầu hàng không điều kiện. Đất nước hoàn toàn sạch bóng quân xâm lược, giang sơn thống nhất trọn vẹn.`,
    historicalSignificance: "Kết thúc thắng lợi 21 năm kháng chiến chống Mỹ cứu nước và 30 năm chiến tranh giải phóng dân tộc, mở ra kỷ nguyên mới của nước Việt Nam hòa bình, thống nhất.",
    thumbnail: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    tags: ["Chiến dịch Hồ Chí Minh", "30 tháng 4", "1975", "Giải phóng miền Nam", "Dinh Độc Lập"],
    sources: ["Tổng kết Cuộc kháng chiến chống Mỹ cứu nước", "Lịch sử Quân sự Việt Nam"],
    featured: true
  }
];
