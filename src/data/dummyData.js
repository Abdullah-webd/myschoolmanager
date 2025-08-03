export const users = {
  student: {
    id: 1,
    username: 'student',
    role: 'student',
    name: 'John Doe',
    email: 'john.doe@school.edu',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    class: 'Grade 10A'
  },
  teacher: {
    id: 2,
    username: 'teacher',
    role: 'teacher',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@school.edu',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Mathematics'
  },
  school: {
    id: 3,
    username: 'school',
    role: 'admin',
    name: 'Michael Smith',
    email: 'michael.smith@school.edu',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    title: 'Principal'
  }
};

export const conversations = [
  {
    id: 1,
    participants: ['John Doe', 'Sarah Johnson'],
    participantIds: [1, 2],
    lastMessage: 'Thanks for the homework reminder!',
    timestamp: '2025-01-14T10:30:00Z',
    unread: true,
    messages: [
      {
        id: 1,
        senderId: 2,
        senderName: 'Sarah Johnson',
        content: 'Hi John, don\'t forget about the math assignment due tomorrow.',
        timestamp: '2025-01-14T09:15:00Z',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 2,
        senderId: 1,
        senderName: 'John Doe',
        content: 'Thanks for the reminder, Mrs. Johnson! I\'ll make sure to submit it on time.',
        timestamp: '2025-01-14T09:45:00Z',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 3,
        senderId: 2,
        senderName: 'Sarah Johnson',
        content: 'Great! Let me know if you need any help with the problems.',
        timestamp: '2025-01-14T10:00:00Z',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 4,
        senderId: 1,
        senderName: 'John Doe',
        content: 'Thanks for the homework reminder!',
        timestamp: '2025-01-14T10:30:00Z',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
      }
    ]
  },
  {
    id: 2,
    participants: ['John Doe', 'Michael Smith'],
    participantIds: [1, 3],
    lastMessage: 'Your grades look excellent this semester!',
    timestamp: '2025-01-13T15:20:00Z',
    unread: false,
    messages: [
      {
        id: 1,
        senderId: 3,
        senderName: 'Michael Smith',
        content: 'Hi John, I wanted to congratulate you on your excellent performance this semester.',
        timestamp: '2025-01-13T14:30:00Z',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 2,
        senderId: 1,
        senderName: 'John Doe',
        content: 'Thank you, Mr. Smith! I\'ve been working really hard.',
        timestamp: '2025-01-13T15:00:00Z',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 3,
        senderId: 3,
        senderName: 'Michael Smith',
        content: 'Your grades look excellent this semester!',
        timestamp: '2025-01-13T15:20:00Z',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
      }
    ]
  },
  {
    id: 3,
    participants: ['Sarah Johnson', 'Michael Smith'],
    participantIds: [2, 3],
    lastMessage: 'I\'ll prepare the report for next week.',
    timestamp: '2025-01-12T11:45:00Z',
    unread: true,
    messages: [
      {
        id: 1,
        senderId: 3,
        senderName: 'Michael Smith',
        content: 'Sarah, could you prepare the quarterly progress report for the math department?',
        timestamp: '2025-01-12T10:30:00Z',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 2,
        senderId: 2,
        senderName: 'Sarah Johnson',
        content: 'Of course! When do you need it by?',
        timestamp: '2025-01-12T11:00:00Z',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 3,
        senderId: 3,
        senderName: 'Michael Smith',
        content: 'Next Friday would be perfect. Thanks!',
        timestamp: '2025-01-12T11:30:00Z',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        id: 4,
        senderId: 2,
        senderName: 'Sarah Johnson',
        content: 'I\'ll prepare the report for next week.',
        timestamp: '2025-01-12T11:45:00Z',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
      }
    ]
  }
];

export const notifications = {
  student: [
    {
      id: 1,
      type: 'assignment',
      title: 'New Assignment Posted',
      message: 'Mathematics homework due tomorrow',
      timestamp: '2025-01-14T08:00:00Z',
      read: false,
      icon: '📚'
    },
    {
      id: 2,
      type: 'grade',
      title: 'Grade Updated',
      message: 'Your Science quiz grade has been posted',
      timestamp: '2025-01-13T16:30:00Z',
      read: false,
      icon: '📊'
    },
    {
      id: 3,
      type: 'event',
      title: 'School Event',
      message: 'Science Fair next Friday at 2 PM',
      timestamp: '2025-01-12T12:00:00Z',
      read: true,
      icon: '🎪'
    },
    {
      id: 4,
      type: 'message',
      title: 'New Message',
      message: 'Message from Mrs. Johnson',
      timestamp: '2025-01-12T09:15:00Z',
      read: true,
      icon: '💬'
    }
  ],
  teacher: [
    {
      id: 1,
      type: 'meeting',
      title: 'Staff Meeting',
      message: 'Weekly staff meeting at 3 PM today',
      timestamp: '2025-01-14T07:00:00Z',
      read: false,
      icon: '👥'
    },
    {
      id: 2,
      type: 'submission',
      title: 'Assignment Submissions',
      message: '5 new homework submissions to review',
      timestamp: '2025-01-13T18:00:00Z',
      read: false,
      icon: '📝'
    },
    {
      id: 3,
      type: 'reminder',
      title: 'Grade Deadline',
      message: 'Quarterly grades due by Friday',
      timestamp: '2025-01-12T15:00:00Z',
      read: true,
      icon: '⏰'
    }
  ],
  admin: [
    {
      id: 1,
      type: 'report',
      title: 'Monthly Report',
      message: 'Monthly attendance report is ready',
      timestamp: '2025-01-14T06:00:00Z',
      read: false,
      icon: '📋'
    },
    {
      id: 2,
      type: 'budget',
      title: 'Budget Update',
      message: 'Q1 budget review meeting scheduled',
      timestamp: '2025-01-13T14:00:00Z',
      read: false,
      icon: '💰'
    },
    {
      id: 3,
      type: 'staff',
      title: 'New Staff Member',
      message: 'New teacher joining the Math department',
      timestamp: '2025-01-12T10:00:00Z',
      read: true,
      icon: '👨‍🏫'
    }
  ]
};

export const courseData = [
  {
    id: 1,
    title: "Introduction to Biology",
    type: "video",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Learn the basics of biology with this detailed video course.",
    teacher: "Mrs. Jane Doe"
  },
  {
    id: 2,
    title: "English Essay Writing Guide",
    type: "pdf",
    url: "https://example.com/essay-guide.pdf",
    description: "Step-by-step guide to writing a great essay.",
    teacher: "Mr. John Smith"
  }
];