export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
}

export const CATEGORIES = ["AI", "Mobile", "Laptop", "Software", "Startup", "Hardware"];

export const mockNews: NewsArticle[] = [
  {
    id: "1",
    title: "Google ra mắt mô hình AI mới vượt trội hơn các đối thủ",
    excerpt: "Mô hình ngôn ngữ lớn mới của Google hứa hẹn sẽ thay đổi cách chúng ta tương tác với các ứng dụng hàng ngày, với khả năng suy luận mạnh mẽ hơn.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800&h=500",
    category: "AI",
    author: "Nguyễn Văn A",
    publishedAt: "2026-06-08T08:00:00Z",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Apple công bố iPhone 17 với thiết kế hoàn toàn mới",
    excerpt: "Mẫu iPhone mới loại bỏ hoàn toàn cổng sạc vật lý và có thiết kế mỏng nhẹ không tưởng, đi kèm với cụm camera vô hình.",
    imageUrl: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800&h=500",
    category: "Mobile",
    author: "Trần Thị B",
    publishedAt: "2026-06-07T14:30:00Z",
    readTime: "8 min read"
  },
  {
    id: "3",
    title: "Sự kiện WWDC 2026: Những công bố phần mềm đáng chú ý",
    excerpt: "Hàng loạt tính năng mới trên iOS, macOS được giới thiệu, tập trung mạnh vào tối ưu hóa hiệu năng và quyền riêng tư của người dùng.",
    imageUrl: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&q=80&w=800&h=500",
    category: "Software",
    author: "Lê Văn C",
    publishedAt: "2026-06-06T10:15:00Z",
    readTime: "6 min read"
  },
  {
    id: "4",
    title: "Laptop gaming mỏng nhất thế giới vừa được trình làng",
    excerpt: "Được trang bị chip xử lý thế hệ mới nhất và card đồ họa siêu mạnh, mẫu laptop này đang làm điên đảo cộng đồng game thủ.",
    imageUrl: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800&h=500",
    category: "Laptop",
    author: "Phạm D",
    publishedAt: "2026-06-05T09:00:00Z",
    readTime: "4 min read"
  },
  {
    id: "5",
    title: "Startup công nghệ Việt gọi vốn thành công 50 triệu USD",
    excerpt: "Công ty chuyên về giải pháp nhà thông minh AI vừa công bố vòng gọi vốn Series B thành công rực rỡ từ các quỹ đầu tư lớn.",
    imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&q=80&w=800&h=500",
    category: "Startup",
    author: "Hoàng E",
    publishedAt: "2026-06-04T16:45:00Z",
    readTime: "7 min read"
  },
  {
    id: "6",
    title: "Cuộc đua chip AI: Nvidia gặp đối thủ nặng ký mới",
    excerpt: "Một công ty khởi nghiệp phần cứng vừa công bố nguyên mẫu chip AI có hiệu năng vượt trội và tiết kiệm điện năng hơn 50%.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=500",
    category: "Hardware",
    author: "Nguyễn Văn A",
    publishedAt: "2026-06-03T11:20:00Z",
    readTime: "9 min read"
  }
];
