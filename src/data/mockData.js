/* ============================================
   ABTalks Mock Data
   ============================================
   Import what you need:
     import { student, days, streakData } from '../../data/mockData';
   
   No backend needed — judges see realistic data.
   ============================================ */

// ---- Student Profile ----
export const student = {
  id: "stu_001",
  name: "Arjun Mehta",
  username: "arjun-codes",
  avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=Arjun",
  email: "arjun.mehta@college.edu",
  githubUsername: "arjun-codes",
  linkedinUrl: "https://linkedin.com/in/arjun-mehta",
  college: "VIT Vellore",
  branch: "Computer Science",
  year: "3rd Year",
  track: "Full-Stack Web Development",
  joinDate: "2026-07-01",
  bio: "Aspiring full-stack dev. Building one project at a time. 🚀",
};

// Edge case: student with empty/incomplete profile
export const studentEmpty = {
  id: "stu_002",
  name: "New User",
  username: "newuser",
  avatarUrl: "",
  email: "",
  githubUsername: "",
  linkedinUrl: "",
  college: "",
  branch: "",
  year: "",
  track: "",
  joinDate: "2026-08-09",
  bio: "",
};

// ---- Challenge Configuration ----
export const challengeConfig = {
  totalDays: 60,
  startDate: "2026-07-01",
  endDate: "2026-08-29",
  tracks: [
    "Full-Stack Web Development",
    "Mobile App Development",
    "Data Science & ML",
    "DevOps & Cloud",
    "Competitive Programming",
  ],
  currentTrack: "Full-Stack Web Development",
};

// ---- Streak Data ----
export const streakData = {
  currentStreak: 4,
  longestStreak: 7,       // Days 1-7 before the missed Day 8
  lastActiveDate: "2026-08-08",
  totalActiveDays: 34,
};

// Edge case: brand-new user with no streak
export const streakDataFirstDay = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  totalActiveDays: 0,
};

// ---- Helper to generate day data ----
function generateDays() {
  const days = [];

  for (let i = 1; i <= 60; i++) {
    let status;
    let githubUrl = "";
    let linkedinUrl = "";
    let completedAt = null;
    let title = "";
    let description = "";

    if (i <= 11 && i !== 8) {
      // Completed days (skip day 8 — it was missed)
      status = "completed";
      githubUrl = `https://github.com/arjun-codes/abt-day${i}`;
      linkedinUrl = `https://linkedin.com/posts/arjun-mehta-day${i}`;
      completedAt = `2026-07-${String(i).padStart(2, "0")}T18:30:00Z`;
    } else if (i === 8) {
      // Missed day
      status = "missed";
    } else if (i === 12) {
      // Today's challenge
      status = "today";
    } else {
      // Future / locked days
      status = "locked";
    }

    // Realistic task titles and descriptions
    const taskMap = {
      1: {
        title: "Environment Setup",
        description:
          "Set up your development environment. Install Node.js, VS Code, Git, and create your first GitHub repository for the challenge.",
      },
      2: {
        title: "HTML Foundations",
        description:
          "Build a personal profile page using semantic HTML5. Focus on proper heading hierarchy and accessibility.",
      },
      3: {
        title: "CSS Box Model",
        description:
          "Style your profile page. Master the box model, flexbox basics, and responsive units (rem, em, %).",
      },
      4: {
        title: "Responsive Design",
        description:
          "Make your profile fully responsive. Use media queries, mobile-first approach, and test at 390px width.",
      },
      5: {
        title: "JavaScript Basics",
        description:
          "Add interactivity: a dark mode toggle, form validation, and dynamic content loading using vanilla JS.",
      },
      6: {
        title: "DOM Manipulation",
        description:
          "Build a to-do list app with add, delete, and filter functionality. Practice event listeners and DOM updates.",
      },
      7: {
        title: "API Integration",
        description:
          "Fetch data from a public API and display it in a card layout. Handle loading states and errors gracefully.",
      },
      8: {
        title: "Git & GitHub Deep Dive",
        description:
          "Learn branching, pull requests, and merge conflicts. Contribute to a classmate's repository.",
      },
      9: {
        title: "React Fundamentals",
        description:
          "Build your first React app. Understand components, JSX, props, and the component lifecycle.",
      },
      10: {
        title: "State Management",
        description:
          "Add useState and useEffect to your React app. Build a weather dashboard with real-time updates.",
      },
      11: {
        title: "React Router",
        description:
          "Add multi-page navigation to your React app. Implement nested routes and URL parameters.",
      },
      12: {
        title: "Build a REST API",
        description:
          "Build a REST API with clean routes, validation, and error handling. Push your work to GitHub and share your progress.",
      },
      13: {
        title: "Styling in React",
        description:
          "Explore CSS Modules and styled-components. Refactor your app with a consistent design system.",
      },
    };

    const task = taskMap[i] || {
      title: `Day ${i} Challenge`,
      description: `Complete the Day ${i} challenge task. Build something meaningful and push your code to GitHub.`,
    };

    days.push({
      dayNumber: i,
      title: task.title,
      description: task.description,
      status,
      githubUrl,
      linkedinUrl,
      completedAt,
    });
  }

  return days;
}

export const days = generateDays();

// ---- Achievements / Badges ----
export const achievements = [
  {
    id: "ach_001",
    title: "First Commit",
    description: "Completed your first day of the challenge",
    icon: "🎯",
    earnedAt: "2026-07-01T18:30:00Z",
    isEarned: true,
  },
  {
    id: "ach_002",
    title: "7-Day Streak",
    description: "Maintained a 7-day coding streak",
    icon: "🔥",
    earnedAt: "2026-07-07T18:30:00Z",
    isEarned: true,
  },
  {
    id: "ach_003",
    title: "Comeback Kid",
    description: "Resumed after missing a day",
    icon: "💪",
    earnedAt: "2026-07-09T18:30:00Z",
    isEarned: true,
  },
  {
    id: "ach_004",
    title: "Double Digits",
    description: "Completed 10 days of the challenge",
    icon: "🔟",
    earnedAt: "2026-07-10T18:30:00Z",
    isEarned: true,
  },
  {
    id: "ach_005",
    title: "Halfway There",
    description: "Completed 30 days of the challenge",
    icon: "⭐",
    earnedAt: null,
    isEarned: false,
  },
  {
    id: "ach_006",
    title: "Consistent Coder",
    description: "Maintained a 14-day streak",
    icon: "💎",
    earnedAt: null,
    isEarned: false,
  },
  {
    id: "ach_007",
    title: "Finisher",
    description: "Completed all 60 days",
    icon: "🏆",
    earnedAt: null,
    isEarned: false,
  },
  {
    id: "ach_008",
    title: "Social Butterfly",
    description: "Shared all completions on LinkedIn",
    icon: "🦋",
    earnedAt: null,
    isEarned: false,
  },
];

// ---- Quick Stats (derived, but useful) ----
// completedDays = currentDay = 12  (progress counted by current day position in the challenge)
// completionPercentage = currentDay / totalDays = 12/60 = 20%
export const stats = {
  completedDays: 12,
  missedDays: 1,
  currentDay: 12,
  completionPercentage: Math.round((12 / 60) * 100), // 20%
  remainingDays: 48,
};
