export type PortalRole = "student" | "admin" | "super-admin";

export interface Announcement {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  status: "Published" | "Draft";
}

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  status: "Upcoming" | "Completed";
}

export interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  year: string;
  status: "Active" | "Inactive";
}

export interface PortalDatabase {
  announcements: Announcement[];
  events: CampusEvent[];
  students: Student[];
}

export const STORAGE_KEY = "community-portal-database";

export const demoAnnouncements: Announcement[] = [
  {
    id: "ANN-001",
    title: "Welcome to the Community Portal",
    description:
      "Welcome to the official digital community space of SorSU Bulan Campus. Stay informed about campus updates and activities.",
    category: "General",
    date: "December 13, 2026",
    status: "Published",
  },
  {
    id: "ANN-002",
    title: "Student Organization Activities",
    description:
      "Student organizations are encouraged to share their upcoming activities and programs with the campus community.",
    category: "Student Affairs",
    date: "December 14, 2026",
    status: "Published",
  },
  {
    id: "ANN-003",
    title: "Campus Information Update",
    description:
      "Check the Community Portal regularly for important campus information and announcements.",
    category: "Campus Updates",
    date: "December 15, 2026",
    status: "Published",
  },
];

export const demoEvents: CampusEvent[] = [
  {
    id: "EVT-001",
    title: "Campus Community Gathering",
    description:
      "A campus gathering that encourages student participation and community engagement.",
    category: "Community",
    date: "December 20, 2026",
    location: "SorSU Bulan Campus",
    status: "Upcoming",
  },
  {
    id: "EVT-002",
    title: "Student Organization Fair",
    description:
      "Discover student organizations and learn about their programs and activities.",
    category: "Student Activities",
    date: "January 15, 2027",
    location: "Campus Activity Area",
    status: "Upcoming",
  },
  {
    id: "EVT-003",
    title: "Technology Awareness Program",
    description:
      "A student-focused program about technology, innovation, and digital responsibility.",
    category: "Academic",
    date: "January 22, 2027",
    location: "Campus Auditorium",
    status: "Upcoming",
  },
];

export const demoStudents: Student[] = [
  {
    id: "2026-001",
    name: "Juan Dela Cruz",
    email: "juan@student.demo",
    course: "BS Information Technology",
    year: "3rd Year",
    status: "Active",
  },
  {
    id: "2026-002",
    name: "Maria Santos",
    email: "maria@student.demo",
    course: "BS Information Systems",
    year: "2nd Year",
    status: "Active",
  },
  {
    id: "2026-003",
    name: "Pedro Reyes",
    email: "pedro@student.demo",
    course: "BS Computer Science",
    year: "1st Year",
    status: "Active",
  },
];

export const demoUsers = [
  ...demoStudents.map((student) => ({
    ...student,
    role: "student",
  })),
  {
    id: "ADMIN-001",
    name: "Maria Santos",
    email: "admin@demo.com",
    role: "admin",
  },
  {
    id: "SUPER-001",
    name: "System Administrator",
    email: "superadmin@demo.com",
    role: "super-admin",
  },
];

export const initialDatabase: PortalDatabase = {
  announcements: demoAnnouncements,
  events: demoEvents,
  students: demoStudents,
};

export function getDatabase(): PortalDatabase {
  if (typeof window === "undefined") {
    return initialDatabase;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      return JSON.parse(saved) as PortalDatabase;
    }
  } catch (error) {
    console.error("Unable to read demo database:", error);
  }

  return initialDatabase;
}

export function saveDatabase(database: PortalDatabase): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(database));

  window.dispatchEvent(new CustomEvent("portal-database-updated"));
}

export function resetDatabase(): void {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEY);

  window.dispatchEvent(new CustomEvent("portal-database-updated"));
}
