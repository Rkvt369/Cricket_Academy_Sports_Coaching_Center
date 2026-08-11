// Centralized Mock Database for Cricket Academy Template

const ACADEMY_MOCK_DATA = {
  // Logged-in Student Session Info
  studentProfile: {
    id: "STU-2026-894",
    name: "Arjun Kumar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    age: 14,
    gender: "Male",
    batch: "Under-15 A (Advanced)",
    program: "Youth Development Program",
    joiningDate: "12 Jan 2025",
    playingRole: "All-Rounder",
    battingStyle: "Right-hand Bat",
    bowlingStyle: "Right-arm Fast Medium",
    emergencyContact: "Mr. Kumar (Father) — +91 98765 43210",
    email: "arjun.kumar@academy.com",
    phone: "+91 98765 99999",
    address: "Flat 405, Green Meadows, Sector 12, Dwarka, New Delhi"
  },

  // Today's Notification Alerts
  notifications: [
    {
      id: 1,
      title: "U-15 Match Scheduled",
      desc: "Practice match vs St. Xavier's on Sat 15 Aug at 7:00 AM.",
      time: "2 hours ago",
      read: false,
      type: "match"
    },
    {
      id: 2,
      title: "Coach Feedback Added",
      desc: "Rahul Sharma left feedback for your Batting Session on 08 Aug.",
      time: "1 day ago",
      read: true,
      type: "feedback"
    },
    {
      id: 3,
      title: "Monthly Fees Received",
      desc: "Receipt #2026-081 for August enrollment fees is generated.",
      time: "3 days ago",
      read: true,
      type: "billing"
    }
  ],

  // Schedule Entries
  schedule: [
    {
      day: "Monday",
      time: "05:00 PM — 06:30 PM",
      activity: "Batting Net Session",
      coach: "Rahul Sharma",
      ground: "Nets Area 02",
      batch: "Under-15 A",
      status: "Scheduled"
    },
    {
      day: "Wednesday",
      time: "05:00 PM — 06:30 PM",
      activity: "Fast Bowling Specialization",
      coach: "Arjun Kumar (Coach)",
      ground: "Main Pitch Nets",
      batch: "Under-15 A",
      status: "Scheduled"
    },
    {
      day: "Friday",
      time: "05:00 PM — 06:30 PM",
      activity: "Fielding & Agility Drills",
      coach: "Vikram Patel",
      ground: "Fitness Ground",
      batch: "Under-15 A",
      status: "Scheduled"
    },
    {
      day: "Saturday",
      time: "07:00 AM — 10:00 AM",
      activity: "Internal Practice Match",
      coach: "Rahul Sharma",
      ground: "Academy Main Pitch",
      batch: "Under-15 A",
      status: "Upcoming"
    }
  ],

  // Attendance Records
  attendance: {
    overallPercentage: 92,
    presentCount: 23,
    absentCount: 2,
    totalSessions: 25,
    monthlyBreakdown: {
      labels: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      data: [90, 95, 88, 92, 96, 92]
    },
    history: [
      { date: "10 Aug 2026", time: "05:00 PM", activity: "Batting Nets", status: "Present" },
      { date: "08 Aug 2026", time: "05:00 PM", activity: "Bowling Nets", status: "Present" },
      { date: "05 Aug 2026", time: "05:00 PM", activity: "Agility Training", status: "Present" },
      { date: "03 Aug 2026", time: "05:00 PM", activity: "Batting Session", status: "Absent" },
      { date: "01 Aug 2026", time: "07:00 AM", activity: "Practice Match", status: "Present" },
      { date: "29 Jul 2026", time: "05:00 PM", activity: "Fielding Session", status: "Present" }
    ]
  },

  // Coach Feedback & Reviews
  feedback: [
    {
      id: 1,
      date: "08 Aug 2026",
      category: "Batting Technique",
      coach: "Rahul Sharma",
      rating: 8.5,
      comment: "Good improvement in front-foot movement against fast bowlers. Keep working on shot selection under pressure and avoid playing across the line early on.",
      skills: { batting: 82, bowling: 72, fielding: 90, fitness: 84 }
    },
    {
      id: 2,
      date: "29 Jul 2026",
      category: "Fielding & Agility",
      coach: "Vikram Patel",
      rating: 9.0,
      comment: "Outstanding diving catches today. Ground coverage has improved by 10%. Work on flat-throw accuracy from the deep boundary.",
      skills: { batting: 80, bowling: 72, fielding: 90, fitness: 82 }
    },
    {
      id: 3,
      date: "15 Jul 2026",
      category: "Bowling Performance",
      coach: "Arjun Kumar (Coach)",
      rating: 7.5,
      comment: "Pace is consistent, but line and length require tighter control. Make sure to release the ball at the highest peak of your jump.",
      skills: { batting: 78, bowling: 70, fielding: 88, fitness: 80 }
    }
  ],

  // Skill Metrics & Detailed Progress levels
  skills: [
    { name: "Batting", level: 82, change: "+4%", status: "On Track", coachNote: "Front foot drives are clean; work on pull shots." },
    { name: "Bowling", level: 72, change: "+2%", status: "Needs Work", coachNote: "Work on seam presentation and outswing line." },
    { name: "Fielding", level: 90, change: "+8%", status: "Excellent", coachNote: "Excellent reflexes and high catches." },
    { name: "Fitness", level: 84, change: "+5%", status: "On Track", coachNote: "Sprint timings improved. Core strength is solid." },
    { name: "Game Awareness", level: 78, change: "+3%", status: "On Track", coachNote: "Shows good tactical thinking in field placement." },
    { name: "Mental Strength", level: 80, change: "+6%", status: "Excellent", coachNote: "Maintains high confidence levels during pressure chases." }
  ],

  // Match / Trial Database
  matchesAndTrials: [
    {
      id: "MATCH-102",
      type: "Practice Match",
      title: "Under-15 vs St. Xavier's Academy",
      date: "15 AUG 2026",
      time: "07:00 AM",
      ground: "Academy Main Pitch",
      status: "Registered",
      extra: "White Kit"
    },
    {
      id: "TRIAL-201",
      type: "Selection Trial",
      title: "State U-15 Selection Trials",
      date: "24 AUG 2026",
      time: "09:00 AM",
      ground: "Ground 01 (Elite Nets)",
      status: "Registered",
      extra: "Colored Clothing required"
    },
    {
      id: "MATCH-101",
      type: "Tournament Match",
      title: "Delhi Club League: Elite Juniors vs City Challengers",
      date: "05 AUG 2026",
      time: "08:00 AM",
      ground: "Feroz Shah Kotla Ground",
      status: "Completed",
      extra: "Result: Elite Juniors won by 42 runs. Arjun: 32 runs off 18 balls & 2 wickets."
    }
  ],

  // Admin Overview Counters
  adminDashboard: {
    totalStudents: 154,
    activeBatches: 6,
    todaySessions: 4,
    attendanceAverage: 88,
    upcomingTrials: 3,
    recentEnquiries: [
      { name: "Rajesh Sen", parentName: "Anil Sen", age: 10, program: "Junior Cricket", date: "10 Aug 2026", status: "Pending" },
      { name: "Kabir Singh", parentName: "Harpreet Singh", age: 16, program: "Elite Cricket", date: "09 Aug 2026", status: "Contacted" },
      { name: "Samir Khan", parentName: "Aftab Khan", age: 12, program: "Youth Development", date: "08 Aug 2026", status: "Trial Scheduled" }
    ]
  }
};

// Expose data globally
window.ACADEMY_MOCK_DATA = ACADEMY_MOCK_DATA;
