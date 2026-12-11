export const tickets = [
  {
    id: "TIC-1001",
    title: "Unable to access payroll system",
    department: "IT Support",
    status: "In Progress",
    priority: "High",
    createdAt: "2023-06-25T10:30:00Z",
    updatedAt: "2023-06-26T14:20:00Z",
    description:
      "I cannot log into the payroll system since yesterday. I've tried resetting my password but still getting an error message.",
    messages: [
      {
        user: "John Smith (IT Support)",
        timestamp: "2023-06-26T14:20:00Z",
        content:
          "We're investigating this issue. It appears to be a system-wide problem affecting several users. We'll update you soon.",
      },
    ],
  },
  {
    id: "TIC-998",
    title: "Request for new monitor",
    department: "Facilities",
    status: "Pending",
    priority: "Medium",
    createdAt: "2023-06-20T09:15:00Z",
    updatedAt: "2023-06-21T11:45:00Z",
    description: "My current monitor has dead pixels in the corner. I would like to request a replacement.",
    messages: [
      {
        user: "Maria Rodriguez (Facilities)",
        timestamp: "2023-06-21T11:45:00Z",
        content:
          "We've received your request. Please fill out the equipment request form attached and we'll process your request.",
      },
    ],
  },
  {
    id: "TIC-982",
    title: "Question about health benefits",
    department: "HR",
    status: "Resolved",
    priority: "Normal",
    createdAt: "2023-06-15T13:45:00Z",
    updatedAt: "2023-06-17T10:30:00Z",
    description:
      "I have questions about vision coverage in our health plan. Can someone explain what's covered?",
    messages: [
      {
        user: "Emily Johnson (HR)",
        timestamp: "2023-06-16T09:20:00Z",
        content:
          "Vision coverage includes one eye exam per year and $150 allowance for frames or contacts. Would you like me to send you the full benefits document?",
      },
      {
        user: "You",
        timestamp: "2023-06-16T10:15:00Z",
        content: "Yes, please send the full document. Also, do we have any in-network providers nearby?",
      },
      {
        user: "Emily Johnson (HR)",
        timestamp: "2023-06-17T10:30:00Z",
        content:
          "I've attached the full benefits document and a list of in-network providers within 5 miles of the office. Let me know if you have any other questions!",
      },
    ],
  },
]

export type Ticket = (typeof tickets)[number]

export const activeTickets = tickets.filter((t) => t.status !== "Resolved")
export const resolvedTickets = tickets.filter((t) => t.status === "Resolved")
