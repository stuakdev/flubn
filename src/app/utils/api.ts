/**
 * Mock API Client for FLUBN Frontend (Client-Side Only)
 * Intercepts calls that normally go to Supabase Edge Functions
 * and handles them using localStorage for dynamic persistence.
 */
import {
  MOCK_INFLUENCERS,
  MOCK_BLOG_POSTS,
  MOCK_TESTIMONIALS_DATA,
  MOCK_COLLABORATIONS,
  MOCK_ADMIN_USERS,
  MOCK_RATINGS
} from "../data/mock-seeded-data";

// Helper to safely access localStorage on the client
function getStorageItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const val = localStorage.getItem(key);
  if (!val) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function setStorageItem<T>(key: string, val: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(val));
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export async function signup(data: {
  email: string;
  password: string;
  name: string;
  role: string;
  profileData?: any;
}) {
  const users = getStorageItem<any[]>("flubn_admin_users", MOCK_ADMIN_USERS);
  const exists = users.some(u => u.email.toLowerCase() === data.email.toLowerCase());
  if (exists) {
    return { error: "An account with this email already exists. Please log in instead." };
  }

  const userId = `user_${Date.now()}`;
  const newUser = {
    id: userId,
    name: data.name,
    email: data.email.toLowerCase(),
    role: data.role,
    status: "active",
    joinDate: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    plan: data.role === "brand" ? "Free" : undefined,
    ...data.profileData
  };

  users.unshift(newUser);
  setStorageItem("flubn_admin_users", users);

  // If registering as influencer, add to influencers list
  if (data.role === "influencer") {
    const influencers = getStorageItem<any[]>("flubn_influencers", MOCK_INFLUENCERS);
    influencers.push({
      id: userId,
      name: data.name,
      photo: data.profileData?.profilePicture || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
      bio: data.profileData?.bio || "New influencer on Flubn",
      category: data.profileData?.category || "Fashion",
      location: data.profileData?.location || "Mumbai, India",
      followers: 10000,
      ratePerPost: 5000,
      gender: data.profileData?.gender || "Female",
      platforms: ["Instagram"],
      platformFollowers: { Instagram: 10000 },
      email: data.email.toLowerCase(),
      phone: data.profileData?.phone || "",
      status: "active",
      username: data.profileData?.username || data.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      ...data.profileData
    });
    setStorageItem("flubn_influencers", influencers);
  }

  const mockSession = {
    access_token: `mock_access_token_${userId}`,
    refresh_token: `mock_refresh_token_${userId}`,
    expires_in: 3600
  };

  return { user: newUser, session: mockSession };
}

export async function login(data: { email: string; password: string }) {
  const users = getStorageItem<any[]>("flubn_admin_users", MOCK_ADMIN_USERS);
  const matchedUser = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());

  // Default mock login details for convenience (admin accounts etc.)
  if (data.email.toLowerCase() === "admin@flubn.com" && data.password === "admin123") {
    const adminUser = {
      id: "admin_1",
      name: "Admin User",
      email: "admin@flubn.com",
      role: "admin",
      status: "active"
    };
    return { user: adminUser, session: { access_token: "mock_admin_token", refresh_token: "mock_refresh_admin" } };
  }

  if (!matchedUser) {
    throw new Error("Invalid email or password. Please check your credentials.");
  }

  const mockSession = {
    access_token: `mock_access_token_${matchedUser.id}`,
    refresh_token: `mock_refresh_token_${matchedUser.id}`
  };

  return { user: matchedUser, session: mockSession };
}

export async function getProfile() {
  if (typeof window === "undefined") return null;
  const sessionUser = localStorage.getItem("flubn_user");
  if (!sessionUser) return null;
  return JSON.parse(sessionUser);
}

export async function updateProfile(updates: any) {
  if (typeof window === "undefined") return null;
  const sessionUser = localStorage.getItem("flubn_user");
  if (!sessionUser) return null;
  const user = JSON.parse(sessionUser);
  const updatedUser = { ...user, ...updates };
  setStorageItem("flubn_user", updatedUser);

  // Sync back to flubn_admin_users
  const users = getStorageItem<any[]>("flubn_admin_users", MOCK_ADMIN_USERS);
  const idx = users.findIndex(u => u.id === user.id);
  if (idx !== -1) {
    users[idx] = { ...users[idx], ...updates };
    setStorageItem("flubn_admin_users", users);
  }

  // Sync back to flubn_influencers if role is influencer
  if (user.role === "influencer") {
    const influencers = getStorageItem<any[]>("flubn_influencers", MOCK_INFLUENCERS);
    const infIdx = influencers.findIndex(i => i.id === user.id);
    if (infIdx !== -1) {
      influencers[infIdx] = { ...influencers[infIdx], ...updates };
      setStorageItem("flubn_influencers", influencers);
    }
  }

  return updatedUser;
}

// ── User Account Management ──────────────────────────────────────────────────

export async function changePassword(currentPassword: string, newPassword: string) {
  return { success: true };
}

export async function deleteAccount(reason: string, notes?: string) {
  const user = await getProfile();
  if (user) {
    // Remove from users list
    const users = getStorageItem<any[]>("flubn_admin_users", MOCK_ADMIN_USERS);
    setStorageItem("flubn_admin_users", users.filter(u => u.id !== user.id));

    // Remove from influencers list
    if (user.role === "influencer") {
      const influencers = getStorageItem<any[]>("flubn_influencers", MOCK_INFLUENCERS);
      setStorageItem("flubn_influencers", influencers.filter(i => i.id !== user.id));
    }
  }
  return { success: true };
}

// ── Influencers ─────────────────────────────────────────────────────────────

export async function getInfluencers() {
  return getStorageItem<any[]>("flubn_influencers", MOCK_INFLUENCERS);
}

export async function getInfluencer(id: string) {
  const influencers = await getInfluencers();
  return influencers.find(i => i.id === id) || null;
}

export async function saveInfluencer(data: any) {
  const influencers = await getInfluencers();
  const idx = influencers.findIndex(i => i.id === data.id);
  if (idx !== -1) {
    influencers[idx] = { ...influencers[idx], ...data };
  } else {
    influencers.push(data);
  }
  setStorageItem("flubn_influencers", influencers);
  return data;
}

export async function updateInfluencer(id: string, updates: any) {
  const influencers = await getInfluencers();
  const idx = influencers.findIndex(i => i.id === id);
  if (idx === -1) throw new Error("Influencer not found");
  influencers[idx] = { ...influencers[idx], ...updates };
  setStorageItem("flubn_influencers", influencers);
  return influencers[idx];
}

export async function deleteInfluencer(id: string) {
  const influencers = await getInfluencers();
  setStorageItem("flubn_influencers", influencers.filter(i => i.id !== id));
  return { success: true };
}

// ── Collaborations ───────────────────────────────────────────────────────────

export async function getCollaborations(filters?: { brandId?: string; influencerId?: string }) {
  const collabs = getStorageItem<any[]>("flubn_collaborations", MOCK_COLLABORATIONS);
  let filtered = collabs;
  if (filters?.brandId) {
    filtered = filtered.filter(c => c.brandId === filters.brandId);
  }
  if (filters?.influencerId) {
    filtered = filtered.filter(c => c.influencerId === filters.influencerId);
  }
  return filtered;
}

export async function createCollaboration(data: any) {
  const collabs = getStorageItem<any[]>("flubn_collaborations", MOCK_COLLABORATIONS);
  const newCollab = {
    id: `collab_${Date.now()}`,
    status: "pending",
    contactShareStatus: "none",
    negotiationRound: 0,
    chatMessages: [],
    ...data
  };
  collabs.unshift(newCollab);
  setStorageItem("flubn_collaborations", collabs);
  return newCollab;
}

export async function updateCollaboration(id: string, updates: any) {
  const collabs = getStorageItem<any[]>("flubn_collaborations", MOCK_COLLABORATIONS);
  const idx = collabs.findIndex(c => c.id === id);
  if (idx === -1) throw new Error("Collaboration not found");
  collabs[idx] = { ...collabs[idx], ...updates };
  setStorageItem("flubn_collaborations", collabs);
  return collabs[idx];
}

export async function sendCollabMessage(collaborationId: string, message: any) {
  const collabs = getStorageItem<any[]>("flubn_collaborations", MOCK_COLLABORATIONS);
  const idx = collabs.findIndex(c => c.id === collaborationId);
  if (idx === -1) throw new Error("Collaboration not found");

  const newMsg = {
    id: `msg_${Date.now()}`,
    timestamp: new Date().toISOString(),
    ...message
  };

  collabs[idx].chatMessages = [...(collabs[idx].chatMessages || []), newMsg];
  setStorageItem("flubn_collaborations", collabs);
  return newMsg;
}

export async function saveAllCollaborations(collaborations: any[]) {
  setStorageItem("flubn_collaborations", collaborations);
  return { success: true };
}

// ── Admin Users ──────────────────────────────────────────────────────────────

export async function getAdminUsers() {
  return getStorageItem<any[]>("flubn_admin_users", MOCK_ADMIN_USERS);
}

export async function updateAdminUser(id: string, updates: any) {
  const users = await getAdminUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) throw new Error("User not found");
  users[idx] = { ...users[idx], ...updates };
  setStorageItem("flubn_admin_users", users);
  return users[idx];
}

export async function addAdminUser(user: any) {
  const users = await getAdminUsers();
  const newUser = { id: `user_${Date.now()}`, joinDate: new Date().toISOString(), ...user };
  users.unshift(newUser);
  setStorageItem("flubn_admin_users", users);
  return newUser;
}

export async function removeAdminUser(id: string) {
  const users = await getAdminUsers();
  setStorageItem("flubn_admin_users", users.filter(u => u.id !== id));
  return { success: true };
}

// ── Blog Posts ──────────────────────────────────────────────────────────────

export async function getBlogPosts() {
  return getStorageItem<any[]>("flubn_blog_posts", MOCK_BLOG_POSTS);
}

export async function createBlogPost(data: any) {
  const posts = await getBlogPosts();
  const newPost = { id: `post_${Date.now()}`, date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }), ...data };
  posts.unshift(newPost);
  setStorageItem("flubn_blog_posts", posts);
  return newPost;
}

export async function updateBlogPost(id: string, updates: any) {
  const posts = await getBlogPosts();
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) throw new Error("Blog post not found");
  posts[idx] = { ...posts[idx], ...updates };
  setStorageItem("flubn_blog_posts", posts);
  return posts[idx];
}

export async function deleteBlogPost(id: string) {
  const posts = await getBlogPosts();
  setStorageItem("flubn_blog_posts", posts.filter(p => p.id !== id));
  return { success: true };
}

export async function saveAllBlogPosts(posts: any[]) {
  setStorageItem("flubn_blog_posts", posts);
  return { success: true };
}

// ── Brand Verification ──────────────────────────────────────────────────────

export async function getVerifications() {
  return getStorageItem<any[]>("flubn_verifications", []);
}

export async function getVerification(brandId: string) {
  const verifications = await getVerifications();
  return verifications.find(v => v.brandId === brandId) || null;
}

export async function submitVerification(data: any) {
  const verifications = await getVerifications();
  const newVerify = { ...data, submittedAt: new Date().toISOString(), status: "pending" };
  verifications.push(newVerify);
  setStorageItem("flubn_verifications", verifications);
  return newVerify;
}

export async function approveVerification(brandId: string, adminName: string, adminNotes?: string) {
  const verifications = await getVerifications();
  const idx = verifications.findIndex(v => v.brandId === brandId);
  if (idx === -1) throw new Error("Verification record not found");
  verifications[idx] = {
    ...verifications[idx],
    status: "verified",
    verifiedAt: new Date().toISOString(),
    verifiedBy: adminName,
    adminNotes
  };
  setStorageItem("flubn_verifications", verifications);
  return verifications[idx];
}

export async function rejectVerification(brandId: string, reason: string) {
  const verifications = await getVerifications();
  const idx = verifications.findIndex(v => v.brandId === brandId);
  if (idx === -1) throw new Error("Verification record not found");
  verifications[idx] = {
    ...verifications[idx],
    status: "rejected",
    rejectedAt: new Date().toISOString(),
    rejectionReason: reason
  };
  setStorageItem("flubn_verifications", verifications);
  return verifications[idx];
}

export async function saveAllVerifications(verifications: any[]) {
  setStorageItem("flubn_verifications", verifications);
  return { success: true };
}

// ── Subscription ─────────────────────────────────────────────────────────────

export async function getBrandPlan(userId: string) {
  return getStorageItem<any>(`flubn_brand_plan_${userId}`, { name: "Pro", isPaid: true });
}

export async function saveBrandPlan(userId: string, planData: any) {
  setStorageItem(`flubn_brand_plan_${userId}`, planData);
  return planData;
}

export async function getMessageUsage(userId: string) {
  const today = new Date().toISOString().split("T")[0];
  return { count: getStorageItem<number>(`flubn_msg_usage_${userId}_${today}`, 0) };
}

export async function incrementMessageUsage(userId: string) {
  const today = new Date().toISOString().split("T")[0];
  const count = getStorageItem<number>(`flubn_msg_usage_${userId}_${today}`, 0) + 1;
  setStorageItem(`flubn_msg_usage_${userId}_${today}`, count);
  return { count };
}

// ── Settings ────────────────────────────────────────────────────────────────

export async function getSettings(key: string) {
  return getStorageItem<any>(`flubn_settings_${key}`, null);
}

export async function saveSettings(key: string, data: any) {
  setStorageItem(`flubn_settings_${key}`, data);
  return data;
}

// ── Generic Data ─────────────────────────────────────────────────────────────

export async function getData(key: string) {
  if (key === "ratings") {
    return getStorageItem<any[]>("flubn_ratings", MOCK_RATINGS);
  }
  return getStorageItem<any>(`flubn_data_${key}`, null);
}

export async function saveData(key: string, data: any) {
  if (key === "ratings") {
    setStorageItem("flubn_ratings", data);
  } else {
    setStorageItem(`flubn_data_${key}`, data);
  }
  return { success: true };
}

// ── Statistics ───────────────────────────────────────────────────────────────

export async function getStats() {
  const influencers = await getInfluencers();
  const collaborations = await getCollaborations();
  const users = await getAdminUsers();

  return {
    totalInfluencers: influencers.length,
    verifiedInfluencers: influencers.filter(i => i.isVerified).length,
    totalBrands: users.filter(u => u.role === "brand").length,
    totalCollaborations: collaborations.length,
    activeCollaborations: collaborations.filter(c => c.status === "accepted").length
  };
}

// ── Admin Password Change (server-side mock) ──────────────────────────────────

export async function changeAdminPassword(currentPassword: string, newPassword: string) {
  return { success: true };
}

// ── Seed ─────────────────────────────────────────────────────────────────────

export async function seedData(data: any) {
  return { success: true, message: "Mock seeded" };
}

export async function forceSeedData(data: any) {
  return { success: true, message: "Mock force seeded" };
}

export async function cleanupMockData() {
  return { success: true };
}

// ── IP Tracking ────────────────────────────────────────────────────────────

export async function getIPRecords() {
  return getStorageItem<any[]>("flubn_ip_records", []);
}

export async function saveIPRecords(records: any[]) {
  setStorageItem("flubn_ip_records", records);
  return { success: true };
}

export async function getIPSettings() {
  return getStorageItem<any>("flubn_ip_settings", { maxFreeAccountsPerIP: 2, enableIPTracking: true, autoBlockAfterLimit: true });
}

export async function saveIPSettings(settings: any) {
  setStorageItem("flubn_ip_settings", settings);
  return settings;
}

// ── Billing ─────────────────────────────────────────────────────────────────

export async function getBillingHistory(userId: string) {
  return getStorageItem<any[]>(`flubn_billing_${userId}`, [
    { id: "b1", amount: 5999, date: "May 1, 2026", plan: "Pro Plan", status: "Paid" },
    { id: "b2", amount: 5999, date: "June 1, 2026", plan: "Pro Plan", status: "Paid" }
  ]);
}

export async function addBillingEntry(userId: string, entry: any) {
  const history = await getBillingHistory(userId);
  history.unshift(entry);
  setStorageItem(`flubn_billing_${userId}`, history);
  return history;
}

// ── Ratings ──────────────────────────────────────────────────────────────────

export async function getRatings() {
  return getStorageItem<any[]>("flubn_ratings", MOCK_RATINGS);
}

export async function saveRatings(ratings: any[]) {
  setStorageItem("flubn_ratings", ratings);
  return { success: true };
}

// ── Inquiries ────────────────────────────────────────────────────────────────

export async function getInquiries() {
  return getStorageItem<any[]>("flubn_inquiries", []);
}

export async function submitInquiry(data: any) {
  const inquiries = await getInquiries();
  const newInquiry = { id: `inq_${Date.now()}`, submittedAt: new Date().toISOString(), status: "new", ...data };
  inquiries.unshift(newInquiry);
  setStorageItem("flubn_inquiries", inquiries);
  return { success: true };
}

export async function saveInquiries(inquiries: any[]) {
  setStorageItem("flubn_inquiries", inquiries);
  return { success: true };
}

// ── Deletion Requests ────────────────────────────────────────────────────────

export async function getDeletionRequests() {
  return getStorageItem<any[]>("flubn_deletion_requests", []);
}

export async function submitDeletionRequest(data: any) {
  const requests = await getDeletionRequests();
  const newRequest = { id: `del_${Date.now()}`, requestDate: new Date().toISOString(), status: "pending", ...data };
  requests.unshift(newRequest);
  setStorageItem("flubn_deletion_requests", requests);
  return { success: true };
}

export async function saveDeletionRequests(requests: any[]) {
  setStorageItem("flubn_deletion_requests", requests);
  return { success: true };
}

// ── Trust Badges ─────────────────────────────────────────────────────────────

export async function getTrustBadges() {
  return getStorageItem<any>("flubn_trust_badges", null);
}

export async function saveTrustBadges(badges: any) {
  setStorageItem("flubn_trust_badges", badges);
  return { success: true };
}

// ── Favorites ────────────────────────────────────────────────────────────────

export async function getFavorites(userId: string) {
  return getStorageItem<any[]>(`flubn_favorites_${userId}`, []);
}

export async function saveFavorites(userId: string, favorites: any[]) {
  setStorageItem(`flubn_favorites_${userId}`, favorites);
  return { success: true };
}

// ── Email ────────────────────────────────────────────────────────────────────

export async function sendEmailViaEdgeFunction(data: any) {
  console.log("[Mock Email Sent]", data);
  return { success: true, messageId: `mock_email_${Date.now()}` };
}

export async function sendBulkEmail(data: any) {
  console.log("[Mock Bulk Email Sent]", data);
  return { success: true, sent: data.recipients?.length || 0, failed: 0 };
}

// ── Dashboard Layout ──────────────────────────────────────────────────────────

export async function getDashboardLayout(dashboardType: string) {
  return getStorageItem<any>(`flubn_layout_${dashboardType}`, null);
}

export async function saveDashboardLayout(dashboardType: string, order: string[]) {
  setStorageItem(`flubn_layout_${dashboardType}`, { order, updatedAt: new Date().toISOString() });
  return { success: true };
}