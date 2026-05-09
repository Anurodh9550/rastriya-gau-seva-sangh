"use client";

import { useEffect, useMemo, useState } from "react";
import { BarChart3, FileText, HeartHandshake, LayoutDashboard, LogOut, Mail, Settings, ShieldCheck, Users } from "lucide-react";

type DonationStatus = "pending" | "received" | "failed";
type ContactStatus = "new" | "in-progress" | "closed";

type Donation = {
  id: string;
  donor: string;
  amount: number;
  purpose: string;
  status: DonationStatus;
  date: string;
};

type ContactLead = {
  id: string;
  name: string;
  email: string;
  subject: string;
  status: ContactStatus;
};

type BlogPost = {
  id: string;
  title: string;
  author: string;
  publishDate: string;
  published: boolean;
};

type ObjectiveItem = {
  id: string;
  name: string;
  active: boolean;
};

type RegisteredUser = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  photoName: string;
  registeredAt: string;
};

type PanelTab = "dashboard" | "registrations" | "donations" | "contacts" | "blogs" | "objectives" | "settings";

const REGISTRATION_STORAGE_KEY = "rgss_registered_users";

const defaultDonations: Donation[] = [
  { id: "DN-1001", donor: "Rohit Sharma", amount: 5000, purpose: "Gau Ambulance", status: "received", date: "2026-05-08" },
  { id: "DN-1002", donor: "Priya Verma", amount: 1500, purpose: "Cow Feeding", status: "pending", date: "2026-05-09" },
  { id: "DN-1003", donor: "Ankit Singh", amount: 10000, purpose: "Gaushala Development", status: "received", date: "2026-05-09" },
];

const defaultContacts: ContactLead[] = [
  { id: "CT-201", name: "Vikram", email: "vikram@mail.com", subject: "Volunteer join request", status: "new" },
  { id: "CT-202", name: "Meera", email: "meera@mail.com", subject: "Cow ambulance emergency", status: "in-progress" },
  { id: "CT-203", name: "Rahul", email: "rahul@mail.com", subject: "Partnership inquiry", status: "closed" },
];

const defaultBlogs: BlogPost[] = [
  { id: "BL-1", title: "How Gau Seva Helps Rural Communities", author: "Admin", publishDate: "2026-05-12", published: true },
  { id: "BL-2", title: "Emergency Rescue Operations For Injured Cows", author: "RGS Team", publishDate: "2026-05-18", published: false },
];

const defaultObjectives: ObjectiveItem[] = [
  { id: "OBJ-1", name: "Gau Raksha Mission", active: true },
  { id: "OBJ-2", name: "Gau Ambulance Service", active: true },
  { id: "OBJ-3", name: "Cow Feeding Program", active: true },
  { id: "OBJ-4", name: "Gaushala Development", active: true },
  { id: "OBJ-5", name: "Become Gaurakshak", active: true },
];

export default function AdminPanelPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState<PanelTab>("dashboard");

  const [donations, setDonations] = useState<Donation[]>(defaultDonations);
  const [contacts, setContacts] = useState<ContactLead[]>(defaultContacts);
  const [blogs, setBlogs] = useState<BlogPost[]>(defaultBlogs);
  const [objectives, setObjectives] = useState<ObjectiveItem[]>(defaultObjectives);
  const [registrations, setRegistrations] = useState<RegisteredUser[]>([]);
  const [selectedRole, setSelectedRole] = useState("all");
  const [settingsSaved, setSettingsSaved] = useState(false);

  const totalDonation = useMemo(
    () => donations.filter((d) => d.status === "received").reduce((sum, d) => sum + d.amount, 0),
    [donations]
  );
  const registrationRoleCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of registrations) {
      counts[item.role] = (counts[item.role] ?? 0) + 1;
    }
    return counts;
  }, [registrations]);
  const availableRoles = useMemo(() => Object.keys(registrationRoleCounts), [registrationRoleCounts]);
  const filteredRegistrations = useMemo(
    () => registrations.filter((item) => selectedRole === "all" || item.role === selectedRole),
    [registrations, selectedRole]
  );

  useEffect(() => {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api";

    const loadRegistrations = async () => {
      try {
        const apiResponse = await fetch(`${apiBaseUrl}/registrations/?ordering=-registered_at`);
        if (apiResponse.ok) {
          const apiData = (await apiResponse.json()) as RegisteredUser[];
          setRegistrations(apiData);
          return;
        }

        const raw = window.localStorage.getItem(REGISTRATION_STORAGE_KEY);
        const parsed = raw ? (JSON.parse(raw) as RegisteredUser[]) : [];
        setRegistrations(parsed);
      } catch {
        try {
          const raw = window.localStorage.getItem(REGISTRATION_STORAGE_KEY);
          const parsed = raw ? (JSON.parse(raw) as RegisteredUser[]) : [];
          setRegistrations(parsed);
        } catch {
          setRegistrations([]);
        }
      }
    };

    void loadRegistrations();
    const reloadRegistrations = () => {
      void loadRegistrations();
    };
    window.addEventListener("rgss-registration-updated", reloadRegistrations);
    window.addEventListener("storage", reloadRegistrations);

    return () => {
      window.removeEventListener("rgss-registration-updated", reloadRegistrations);
      window.removeEventListener("storage", reloadRegistrations);
    };
  }, []);

  const handleLogin = (formData: FormData) => {
    const username = String(formData.get("username") ?? "");
    const password = String(formData.get("password") ?? "");

    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
      setLoginError("");
      return;
    }
    setLoginError("Invalid credentials. Demo login: admin / admin123");
  };

  if (!isLoggedIn) {
    return (
      <section className="mx-auto max-w-md px-6 py-20">
        <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
          <h1 className="text-3xl font-extrabold text-[#111]">RGSS Admin Panel</h1>
          <p className="mt-2 text-sm text-gray-600">Login to manage donations, contacts, blogs and objectives.</p>

          <form
            action={(formData) => handleLogin(formData)}
            className="mt-8 space-y-4"
          >
            <input
              name="username"
              placeholder="Username"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[var(--color-accent)]"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[var(--color-accent)]"
              required
            />
            {loginError && <p className="text-sm text-red-600">{loginError}</p>}
            <button className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 font-bold text-white hover:bg-[var(--color-primary-dark)] transition">
              Login
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="grid gap-5 md:grid-cols-[250px_1fr]">
        <aside className="rounded-3xl border border-[var(--color-border)] bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.08)]">
          <p className="px-3 text-sm font-semibold text-gray-500">Admin Menu</p>
          <nav className="mt-3 space-y-1">
            <SidebarButton icon={<LayoutDashboard size={18} />} label="Dashboard" active={tab === "dashboard"} onClick={() => setTab("dashboard")} />
            <SidebarButton icon={<Users size={18} />} label="Registrations" active={tab === "registrations"} onClick={() => setTab("registrations")} />
            <SidebarButton icon={<HeartHandshake size={18} />} label="Donations" active={tab === "donations"} onClick={() => setTab("donations")} />
            <SidebarButton icon={<Mail size={18} />} label="Contacts" active={tab === "contacts"} onClick={() => setTab("contacts")} />
            <SidebarButton icon={<FileText size={18} />} label="Blogs" active={tab === "blogs"} onClick={() => setTab("blogs")} />
            <SidebarButton icon={<ShieldCheck size={18} />} label="Objectives" active={tab === "objectives"} onClick={() => setTab("objectives")} />
            <SidebarButton icon={<Settings size={18} />} label="Settings" active={tab === "settings"} onClick={() => setTab("settings")} />
          </nav>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            <LogOut size={16} />
            Logout
          </button>
        </aside>

        <main className="rounded-3xl border border-[var(--color-border)] bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.08)] md:p-6">
          {tab === "dashboard" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Dashboard</h2>
              <p className="mt-1 text-sm text-gray-600">Quick overview of activity in the website.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Received" value={`Rs. ${totalDonation.toLocaleString("en-IN")}`} icon={<BarChart3 size={18} />} />
                <StatCard title="Total Registrations" value={String(registrations.length)} icon={<Users size={18} />} />
                <StatCard title="Donations" value={String(donations.length)} icon={<HeartHandshake size={18} />} />
                <StatCard title="Contact Leads" value={String(contacts.length)} icon={<Mail size={18} />} />
              </div>

              <h3 className="mt-8 text-lg font-bold text-[#111]">Recent Donations</h3>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                      <th className="py-3">ID</th>
                      <th>Donor</th>
                      <th>Purpose</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((d) => (
                      <tr key={d.id} className="border-b border-gray-100">
                        <td className="py-3">{d.id}</td>
                        <td>{d.donor}</td>
                        <td>{d.purpose}</td>
                        <td>Rs. {d.amount.toLocaleString("en-IN")}</td>
                        <td className="capitalize">{d.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "registrations" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Registered Users</h2>
              <p className="mt-1 text-sm text-gray-600">See how many users registered and for which role.</p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Registered" value={String(registrations.length)} icon={<Users size={18} />} />
                {availableRoles.slice(0, 3).map((role) => (
                  <StatCard key={role} title={role} value={String(registrationRoleCounts[role])} icon={<ShieldCheck size={18} />} />
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <label className="text-sm font-semibold text-gray-700">Filter by role:</label>
                <select
                  value={selectedRole}
                  onChange={(event) => setSelectedRole(event.target.value)}
                  className="rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none"
                >
                  <option value="all">All Roles</option>
                  {availableRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[800px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                      <th className="py-3">Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Photo</th>
                      <th>Registered At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRegistrations.length === 0 ? (
                      <tr>
                        <td className="py-5 text-gray-500" colSpan={6}>
                          No registration records found for selected role.
                        </td>
                      </tr>
                    ) : (
                      filteredRegistrations.map((entry) => (
                        <tr key={entry.id} className="border-b border-gray-100">
                          <td className="py-3 font-semibold text-[#111]">{entry.fullName}</td>
                          <td>{entry.email}</td>
                          <td>{entry.phone}</td>
                          <td>{entry.role}</td>
                          <td>{entry.photoName || "-"}</td>
                          <td>{new Date(entry.registeredAt).toLocaleString("en-IN")}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "donations" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Manage Donations</h2>
              <p className="mt-1 text-sm text-gray-600">Update payment status quickly.</p>
              <div className="mt-4 space-y-3">
                {donations.map((d) => (
                  <div key={d.id} className="grid gap-3 rounded-2xl border border-gray-200 p-4 md:grid-cols-[1fr_150px] md:items-center">
                    <div>
                      <p className="font-bold text-[#111]">{d.donor} - Rs. {d.amount.toLocaleString("en-IN")}</p>
                      <p className="text-sm text-gray-600">{d.id} | {d.purpose} | {d.date}</p>
                    </div>
                    <select
                      value={d.status}
                      onChange={(event) =>
                        setDonations((prev) =>
                          prev.map((item) => (item.id === d.id ? { ...item, status: event.target.value as DonationStatus } : item))
                        )
                      }
                      className="rounded-xl border border-gray-200 px-3 py-2 outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="received">Received</option>
                      <option value="failed">Failed</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "contacts" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Manage Contacts</h2>
              <p className="mt-1 text-sm text-gray-600">Track lead response workflow.</p>
              <div className="mt-4 space-y-3">
                {contacts.map((lead) => (
                  <div key={lead.id} className="grid gap-3 rounded-2xl border border-gray-200 p-4 md:grid-cols-[1fr_150px] md:items-center">
                    <div>
                      <p className="font-bold text-[#111]">{lead.name} ({lead.email})</p>
                      <p className="text-sm text-gray-600">{lead.subject}</p>
                    </div>
                    <select
                      value={lead.status}
                      onChange={(event) =>
                        setContacts((prev) =>
                          prev.map((item) => (item.id === lead.id ? { ...item, status: event.target.value as ContactStatus } : item))
                        )
                      }
                      className="rounded-xl border border-gray-200 px-3 py-2 outline-none"
                    >
                      <option value="new">New</option>
                      <option value="in-progress">In Progress</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "blogs" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Manage Blogs</h2>
              <p className="mt-1 text-sm text-gray-600">Control publish state for blog cards.</p>
              <div className="mt-4 space-y-3">
                {blogs.map((blog) => (
                  <div key={blog.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 p-4">
                    <div>
                      <p className="font-bold text-[#111]">{blog.title}</p>
                      <p className="text-sm text-gray-600">{blog.author} | {blog.publishDate}</p>
                    </div>
                    <button
                      onClick={() => setBlogs((prev) => prev.map((b) => (b.id === blog.id ? { ...b, published: !b.published } : b)))}
                      className={`rounded-xl px-4 py-2 text-sm font-semibold text-white ${
                        blog.published ? "bg-green-600 hover:bg-green-700" : "bg-gray-600 hover:bg-gray-700"
                      }`}
                    >
                      {blog.published ? "Published" : "Draft"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "objectives" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Manage Objectives</h2>
              <p className="mt-1 text-sm text-gray-600">Enable or disable objective visibility state.</p>
              <div className="mt-4 space-y-3">
                {objectives.map((objective) => (
                  <div key={objective.id} className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">
                    <p className="font-semibold text-[#111]">{objective.name}</p>
                    <button
                      onClick={() =>
                        setObjectives((prev) =>
                          prev.map((item) => (item.id === objective.id ? { ...item, active: !item.active } : item))
                        )
                      }
                      className={`rounded-xl px-4 py-2 text-sm font-semibold text-white ${
                        objective.active ? "bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)]" : "bg-gray-500 hover:bg-gray-600"
                      }`}
                    >
                      {objective.active ? "Active" : "Disabled"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#111]">Settings</h2>
              <p className="mt-1 text-sm text-gray-600">Basic admin configuration for site controls.</p>
              <form
                className="mt-5 space-y-4 max-w-xl"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSettingsSaved(true);
                  setTimeout(() => setSettingsSaved(false), 2500);
                }}
              >
                <div>
                  <label className="mb-1 block text-sm font-semibold">Support Email</label>
                  <input className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none" defaultValue="rgsshq@gmail.com" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Support Phone</label>
                  <input className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none" defaultValue="+91 9211472800" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Default Currency</label>
                  <select className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none" defaultValue="INR">
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                  </select>
                </div>
                <button className="rounded-xl bg-[var(--color-accent)] px-6 py-3 font-bold text-white hover:bg-[var(--color-accent-hover)]">
                  Save Settings
                </button>
                {settingsSaved && <p className="text-sm font-semibold text-green-700">Settings saved successfully.</p>}
              </form>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}

function SidebarButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
        active ? "bg-[var(--color-primary)] text-white" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-[#fafafa] p-4">
      <div className="flex items-center justify-between text-gray-500">
        <p className="text-xs font-semibold uppercase tracking-wide">{title}</p>
        {icon}
      </div>
      <p className="mt-2 text-2xl font-extrabold text-[#111]">{value}</p>
    </div>
  );
}
