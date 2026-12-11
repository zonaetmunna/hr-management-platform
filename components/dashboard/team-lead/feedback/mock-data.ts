export const feedbackToTeam = [
  {
    id: "1",
    recipient: "John Smith",
    position: "Senior Developer",
    date: "2023-07-01",
    content:
      "Great job on the new authentication system. Your code was clean, well-documented, and delivered on time. I especially appreciated how you handled the edge cases we discussed.",
    status: "Delivered",
    type: "Positive",
  },
  {
    id: "2",
    recipient: "Emily Johnson",
    position: "Frontend Developer",
    date: "2023-06-28",
    content:
      "Your work on the UI components has been solid, but I'd like to see more attention to accessibility standards. Let's schedule some time to review the WCAG guidelines together.",
    status: "Delivered",
    type: "Constructive",
  },
  {
    id: "3",
    recipient: "Michael Davis",
    position: "Backend Developer",
    date: "2023-06-25",
    content:
      "I've noticed your API documentation could use improvement. Please ensure all endpoints are properly documented with examples and error responses for better team collaboration.",
    status: "Delivered",
    type: "Constructive",
  },
  {
    id: "4",
    recipient: "Sarah Wilson",
    position: "UI/UX Designer",
    date: "2023-06-20",
    content:
      "The latest design system components you created are excellent - they're consistent, intuitive, and address all the requirements. The team has already mentioned how much easier they are to implement.",
    status: "Delivered",
    type: "Positive",
  },
  {
    id: "5",
    recipient: "Robert Martinez",
    position: "Junior Developer",
    date: "2023-06-15",
    content: "Draft feedback about code organization and naming conventions.",
    status: "Draft",
    type: "Constructive",
  },
]

export const feedbackFromTeam = [
  {
    id: "6",
    sender: "John Smith",
    position: "Senior Developer",
    date: "2023-06-30",
    content:
      "I appreciate the autonomy you give me on projects while still providing guidance when needed. Our weekly check-ins have been very valuable for staying aligned.",
    type: "Positive",
  },
  {
    id: "7",
    sender: "Emily Johnson",
    position: "Frontend Developer",
    date: "2023-06-27",
    content:
      "Sometimes our sprint planning meetings run longer than necessary. Could we try a more structured agenda to make them more efficient?",
    type: "Constructive",
  },
  {
    id: "8",
    sender: "Team",
    position: "Anonymous Feedback",
    date: "2023-06-22",
    content:
      "The new project management process is working well, but we'd appreciate more notice when deadlines change. It can be difficult to adjust our schedules on short notice.",
    type: "Constructive",
  },
]

export const pendingFeedback = [
  {
    id: "9",
    recipient: "Sarah Wilson",
    position: "UI/UX Designer",
    dueDate: "2023-07-10",
    type: "Regular Performance Feedback",
  },
  {
    id: "10",
    recipient: "Michael Davis",
    position: "Backend Developer",
    dueDate: "2023-07-15",
    type: "Project Completion Review",
  },
]
