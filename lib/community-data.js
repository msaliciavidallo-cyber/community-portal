const STORAGE_KEY = "community_portal_data";

const initialData = {
  students: [
    {
      id: "STU-001",
      studentId: "2026-0001",
      firstName: "Alex",
      lastName: "Santos",
      email: "alex@example.com",
      course: "BSIT",
      yearLevel: "3rd Year",
      section: "A",
      contactNumber: "",
      address: "",
      profilePicture: "",
      status: "Active",
    },
  ],

  announcements: [],

  events: [],

  registrations: [],

  attendance: [],

  notifications: [],

  activityLogs: [],

  settings: {
    schoolName: "Community Portal",
    schoolYear: "2026-2027",
    semester: "First Semester",
    maintenanceMode: false,
  },
};

export function getCommunityData() {
  if (typeof window === "undefined") {
    return initialData;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));

      return initialData;
    }

    return {
      ...initialData,
      ...JSON.parse(stored),
    };
  } catch (error) {
    console.error("Failed to load community data:", error);
    return initialData;
  }
}

export function saveCommunityData(data) {
  if (typeof window === "undefined") return false;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    return true;
  } catch (error) {
    console.error("Failed to save community data:", error);
    return false;
  }
}

export function updateStudent(studentId, updates) {
  const data = getCommunityData();

  const studentIndex = data.students.findIndex(
    (student) => student.id === studentId,
  );

  if (studentIndex === -1) {
    return false;
  }

  data.students[studentIndex] = {
    ...data.students[studentIndex],
    ...updates,
  };

  return saveCommunityData(data);
}

export function getStudent(studentId) {
  const data = getCommunityData();

  return data.students.find((student) => student.id === studentId) || null;
}
