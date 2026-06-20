import { useParams, useNavigate } from 'react-router-dom'
import '../App.css'

const courses = [
  {
    id: 1,
    title: "Front-End Developer Pro",
    desc: "Complete front-end development with HTML, CSS, JS, React & 5 real projects",
    price: "₹3999",
    oldPrice: "₹7999",
    img: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800",
    duration: "4 Months",
    level: "Zero to Hero",
    rating: 4.9,
    students: "22,534",
    instructor: "Rohit Sharma",
    topics: ["HTML5 & CSS3", "JavaScript ES6+", "React.js + Hooks", "Redux Toolkit", "Tailwind CSS", "5 Portfolio Projects"]
  },
  {
    id: 2,
    title: "CSS Mastery Course",
    desc: "Master modern CSS with Flexbox, Grid, Animations & Tailwind",
    price: "₹1999",
    oldPrice: "₹3999",
    img: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
    duration: "2 Months",
    level: "Beginner to Advanced",
    rating: 4.8,
    students: "18,245",
    instructor: "Priya Desai",
    topics: ["CSS Fundamentals", "Flexbox & Grid", "CSS Animations", "Responsive Design", "Tailwind CSS", "SASS/SCSS"]
  },
  {
    id: 3,
    title: "Java Complete Course",
    desc: "Core Java to Spring Boot - Complete placement ready course",
    price: "₹4999",
    oldPrice: "₹9999",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
    duration: "6 Months",
    level: "Zero to Pro",
    rating: 4.9,
    students: "16,723",
    instructor: "Amit Verma",
    topics: ["Core Java & OOPs", "Collections Framework", "Multithreading", "JDBC & Hibernate", "Spring Boot", "DSA with Java"]
  },
  {
    id: 4,
    title: "Backend Developer Pro",
    desc: "Build scalable backends with Node.js, Express & MongoDB",
    price: "₹4499",
    oldPrice: "₹8999",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
    duration: "4 Months",
    level: "Intermediate",
    rating: 4.8,
    students: "14,356",
    instructor: "Vikram Singh",
    topics: ["Node.js Fundamentals", "Express.js Framework", "MongoDB & Mongoose", "REST API Design", "JWT Authentication", "Deployment"]
  },
  {
    id: 5,
    title: "AI & Machine Learning",
    desc: "Learn AI/ML from scratch with Python, TensorFlow & ChatGPT",
    price: "₹5999",
    oldPrice: "₹11999",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    duration: "6 Months",
    level: "Beginner to Advanced",
    rating: 4.9,
    students: "19,845",
    instructor: "Dr. Neha Gupta",
    topics: ["Python for AI", "Machine Learning", "Deep Learning", "Neural Networks", "NLP & ChatGPT", "3 AI Projects"]
  },
  {
    id: 6,
    title: "Cyber Security Expert",
    desc: "Become ethical hacker - Network Security, Pentesting, CEH Prep",
    price: "₹6999",
    oldPrice: "₹13999",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
    duration: "5 Months",
    level: "Intermediate to Pro",
    rating: 4.8,
    students: "11,234",
    instructor: "Rajesh Kumar",
    topics: ["Network Security", "Ethical Hacking", "Penetration Testing", "Kali Linux Tools", "Web App Security", "CEH Certification Prep"]
  },
  {
    id: 7,
    title: "Full Stack MERN",
    desc: "Complete MERN Stack with 3 major projects",
    price: "₹5499",
    oldPrice: "₹10999",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    duration: "6 Months",
    level: "Zero to Hero",
    rating: 4.9,
    students: "25,123",
    instructor: "Ankit Patel",
    topics: ["MongoDB Database", "Express.js Backend", "React.js Frontend", "Node.js Runtime", "Authentication", "3 Full Stack Projects"]
  },
  {
    id: 8,
    title: "Spoken English Mastery",
    desc: "Speak fluent English confidently in 90 days with practical methods",
    price: "₹1499",
    oldPrice: "₹2999",
    img: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800",
    duration: "90 Days",
    level: "Beginner to Advanced",
    rating: 4.9,
    students: "25,234",
    instructor: "Prof. Sarah Johnson",
    topics: ["Grammar Fundamentals", "Daily Conversation Practice", "Accent & Pronunciation", "Interview English", "Business Communication", "Live Speaking Sessions"]
  },
  {
    id: 9,
    title: "Hindi Pro Course",
    desc: "शुद्ध हिंदी बोलना, लिखना और पढ़ना सीखें",
    price: "₹999",
    oldPrice: "₹1999",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800",
    duration: "60 Days",
    level: "All Levels",
    rating: 4.8,
    students: "14,856",
    instructor: "डॉ. राजेश शर्मा",
    topics: ["हिंदी व्याकरण", "शुद्ध उच्चारण", "निबंध लेखन", "पत्र लेखन", "साहित्य परिचय", "संभाषण कौशल"]
  },
  {
    id: 10,
    title: "Marathi Language Expert",
    desc: "मराठी भाषा उत्तम प्रकारे शिका - व्याकरण ते साहित्य",
    price: "₹999",
    oldPrice: "₹1999",
    img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
    duration: "60 Days",
    level: "All Levels",
    rating: 4.9,
    students: "9,623",
    instructor: "प्रा. संजय पाटील",
    topics: ["मराठी व्याकरण", "शुद्धलेखन", "निबंध व पत्रलेखन", "संत साहित्य", "संभाषण कौशल्य", "बोलीभाषा परिचय"]
  },
  {
    id: 11,
    title: "French for Beginners",
    desc: "Learn French from A1 to B2 level with native pronunciation",
    price: "₹2999",
    oldPrice: "₹5999",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    duration: "120 Days",
    level: "A1 to B2",
    rating: 4.7,
    students: "7,345",
    instructor: "Marie Dubois",
    topics: ["French Alphabets & Sounds", "Basic Grammar & Verbs", "Daily Conversations", "French Culture", "DELF Exam Prep", "Native Speaker Practice"]
  },
  {
    id: 12,
    title: "Spanish Language Pro",
    desc: "Master Spanish speaking, reading & writing",
    price: "₹2999",
    oldPrice: "₹5999",
    img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800",
    duration: "120 Days",
    level: "A1 to B2",
    rating: 4.8,
    students: "8,123",
    instructor: "Carlos Rodriguez",
    topics: ["Spanish Basics & Pronunciation", "Grammar & Tenses", "Vocabulary Building", "Conversation Practice", "DELE Exam Prep", "Latin Culture"]
  }
]

function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = courses.find(c => c.id === parseInt(id))

  if (!course) return <div className="page"><h1>Course Not Found</h1></div>

  return (
    <div className="page">
      <button onClick={() => navigate('/courses')} className="btn-back">← All Courses</button>
      
      <div className="detail-wrapper">
        <div className="detail-hero">
          <img src={course.img} alt={course.title} />
          <div className="discount-badge">50% OFF</div>
        </div>
        
        <div className="detail-content">
          <div className="detail-header">
            <h1>{course.title}</h1>
            <div className="rating">
              <span>⭐ {course.rating}</span>
              <span>({course.students} students)</span>
            </div>
          </div>
          
          <p className="description">{course.desc}</p>
          <p className="instructor">By <span>{course.instructor}</span></p>

          <div className="stats-grid">
            <div className="stat">
              <span>Duration</span>
              <strong>{course.duration}</strong>
            </div>
            <div className="stat">
              <span>Level</span>
              <strong>{course.level}</strong>
            </div>
            <div className="stat">
              <span>Certificate</span>
              <strong>Yes ✓</strong>
            </div>
          </div>

          <h3 className="section-h3">What You'll Learn</h3>
          <ul className="learn-list">
            {course.topics.map((topic, i) => (
              <li key={i}>{topic}</li>
            ))}
          </ul>

          <div className="price-box">
            <div>
              <span className="price-now">{course.price}</span>
              <span className="price-old">{course.oldPrice}</span>
            </div>
            <button className="btn-enroll">Start Learning</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetails